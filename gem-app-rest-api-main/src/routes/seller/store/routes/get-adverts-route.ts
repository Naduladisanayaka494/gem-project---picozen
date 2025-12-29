import { createRoute } from '@hono/zod-openapi';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { z } from 'zod';
import {
    _400Describe,
    _401Describe,
    _404Describe,
    _500Describe,
    OpenAPITags,
    response2xxSchemaWrapper
} from '@/openapi';
import { AdvertApprovalStatus } from '@/types/enums.d';
import { and, count, desc, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { getHonoInstance } from '@/hono';
import { StoresErrorResponseCodes } from '@/routes/seller/store/error-response-codes';

const RESULT_PER_PAGE = 20;

const booleanZod = z.preprocess((val) => {
    if (val === 'false' || val === '0') return false;
    if (val === 'true' || val === '1') return true;
    return val; // allow normal coercion for booleans and undefined
}, z.boolean().optional().default(false));

export function setupGetMyStoreAdvertsRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'get',
        operationId: 'getStoreAdverts',
        path: '/seller/store/adverts',
        tags: [OpenAPITags.SELLER_STORE],
        middleware: [clerkValidate, clerkEnforced],
        request: {
            query: z.object({
                pendingOnly: booleanZod,
                page: z.coerce.number().positive().min(1).default(1),
                category: z.enum(['gems', 'jewellery']).default('gems')
            })
        },
        responses: {
            200: {
                description: 'store found',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                pagination: z.object({
                                    page: z.number(),
                                    totalPages: z.number(),
                                    hasMore: z.boolean()
                                }),
                                adverts: z.array(
                                    z.object({
                                        id: z.string(),
                                        title: z.string(),
                                        price: z.number(),
                                        type: z.string(),
                                        thumbnailImageFileId: z
                                            .string()
                                            .optional(),
                                        status: z.enum(AdvertApprovalStatus)
                                    })
                                )
                            })
                        )
                    }
                }
            },
            400: _400Describe,
            401: _401Describe,
            404: _404Describe,
            500: _500Describe
        }
    });
    app.openapi(spec, async (c) => {
        const { log, drizzleDB, dbTables } = c.env;

        try {
            const qData = c.req.valid('query');
            const clerkUserId = c.get('clerkUserId');

            const store = await drizzleDB.query.storeTable.findFirst({
                where: eq(dbTables.storeTable.ownerId, clerkUserId)
            });

            if (store) {
                if (qData.category === 'gems') {
                    const dbRes = await drizzleDB.batch([
                        drizzleDB.query.gemAdvertTable.findMany({
                            where: and(
                                eq(dbTables.gemAdvertTable.storeId, store.id),
                                qData.pendingOnly
                                    ? eq(
                                          dbTables.gemAdvertTable.status,
                                          AdvertApprovalStatus.PENDING
                                      )
                                    : undefined
                            ),
                            limit: RESULT_PER_PAGE,
                            offset: RESULT_PER_PAGE * (qData.page - 1),
                            orderBy: desc(dbTables.gemAdvertTable.createdAt),
                            with: {
                                files: true
                            }
                        }),
                        drizzleDB
                            .select({
                                count: count(dbTables.gemAdvertTable.id)
                            })
                            .from(dbTables.gemAdvertTable)
                            .where(
                                eq(dbTables.gemAdvertTable.storeId, store.id)
                            )
                    ]);

                    const totalAdverts = dbRes[1][0].count;
                    const totalPages = Math.ceil(
                        totalAdverts / RESULT_PER_PAGE
                    );

                    const resData = dbRes[0].map((advert) => ({
                        id: advert.id,
                        title: advert.title,
                        price: advert.price,
                        type: 'EMERALD', //TODO change later
                        thumbnailImageFileId:
                            advert.files[0]?.fileId || undefined,
                        status: advert.status
                    }));

                    return c.json(
                        {
                            data: {
                                adverts: resData,
                                pagination: {
                                    page: qData.page,
                                    totalPages: totalPages,
                                    hasMore: qData.page < totalPages
                                }
                            }
                        },
                        StatusCodes.OK
                    );
                } else {
                    const dbRes = await drizzleDB.batch([
                        drizzleDB.query.jewelleryAdvertTable.findMany({
                            where: and(
                                eq(
                                    dbTables.jewelleryAdvertTable.storeId,
                                    store.id
                                ),
                                qData.pendingOnly
                                    ? eq(
                                          dbTables.jewelleryAdvertTable.status,
                                          AdvertApprovalStatus.PENDING
                                      )
                                    : undefined
                            ),
                            limit: RESULT_PER_PAGE,
                            offset: RESULT_PER_PAGE * (qData.page - 1),
                            orderBy: desc(
                                dbTables.jewelleryAdvertTable.createdAt
                            ),
                            with: {
                                files: true
                            }
                        }),
                        drizzleDB
                            .select({
                                count: count(dbTables.jewelleryAdvertTable.id)
                            })
                            .from(dbTables.jewelleryAdvertTable)
                            .where(
                                eq(
                                    dbTables.jewelleryAdvertTable.storeId,
                                    store.id
                                )
                            )
                    ]);

                    const totalAdverts = dbRes[1][0].count;
                    const totalPages = Math.ceil(
                        totalAdverts / RESULT_PER_PAGE
                    );

                    const resData = dbRes[0].map((advert) => ({
                        id: advert.id,
                        title: advert.title,
                        price: advert.price,
                        type: 'NECKLACE', //TODO change later
                        thumbnailImageFileId:
                            advert.files[0]?.fileId || undefined,
                        status: advert.status
                    }));

                    return c.json(
                        {
                            data: {
                                adverts: resData,
                                pagination: {
                                    page: qData.page,
                                    totalPages: totalPages,
                                    hasMore: qData.page < totalPages
                                }
                            }
                        },
                        200
                    );
                }
            } else {
                return c.json(
                    {
                        code: StoresErrorResponseCodes.STORE_NOT_FOUND,
                        message: 'store for that ID or user does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            }
        } catch (e) {
            log.withError(e).info('unknown server error...');
            return c.json(
                {
                    message: 'unknown server error'
                },
                StatusCodes.INTERNAL_SERVER_ERROR
            );
        }
    });
}
