import { createRoute } from '@hono/zod-openapi';
import { adminProtected, clerkEnforced, clerkValidate } from '@/middleware';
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

const RESULT_PER_PAGE = 20;

export function setupGetPendingAdvertsRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'get',
        operationId: 'getPendingAdvertsAsAdmin',
        path: '/admin/pending-adverts',
        tags: [OpenAPITags.ADMIN],
        middleware: [clerkValidate, clerkEnforced, adminProtected],
        request: {
            query: z.object({
                page: z.coerce.number().positive().min(1).default(1),
                category: z.enum(['gems', 'jewellery']).default('gems'),
                storeId: z.string().optional()
            })
        },
        responses: {
            200: {
                description: 'adverts',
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
        const { gemAdvertTable, jewelleryAdvertTable } = dbTables;

        try {
            const qData = c.req.valid('query');

            if (qData.category === 'gems') {
                const dbRes = await drizzleDB.batch([
                    drizzleDB.query.gemAdvertTable.findMany({
                        where: and(
                            eq(
                                gemAdvertTable.status,
                                AdvertApprovalStatus.PENDING
                            ),
                            qData.storeId
                                ? eq(gemAdvertTable.storeId, qData.storeId)
                                : undefined
                        ),
                        limit: RESULT_PER_PAGE,
                        offset: RESULT_PER_PAGE * (qData.page - 1),
                        orderBy: desc(gemAdvertTable.updatedAt),
                        with: {
                            files: true
                        }
                    }),
                    drizzleDB
                        .select({ count: count(gemAdvertTable.id) })
                        .from(gemAdvertTable)
                        .where(
                            and(
                                eq(
                                    gemAdvertTable.status,
                                    AdvertApprovalStatus.PENDING
                                ),
                                qData.storeId
                                    ? eq(gemAdvertTable.storeId, qData.storeId)
                                    : undefined
                            )
                        )
                ]);

                const totalAdverts = dbRes[1][0].count;
                const totalPages = Math.ceil(totalAdverts / RESULT_PER_PAGE);

                const resData = dbRes[0].map((advert) => ({
                    id: advert.id,
                    title: advert.title,
                    price: advert.price,
                    type: 'EMERALD', //TODO change later
                    thumbnailImageFileId: advert.files[0]?.fileId || undefined,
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
                                jewelleryAdvertTable.status,
                                AdvertApprovalStatus.PENDING
                            ),
                            qData.storeId
                                ? eq(
                                      jewelleryAdvertTable.storeId,
                                      qData.storeId
                                  )
                                : undefined
                        ),
                        limit: RESULT_PER_PAGE,
                        offset: RESULT_PER_PAGE * (qData.page - 1),
                        orderBy: desc(jewelleryAdvertTable.updatedAt),
                        with: {
                            files: true
                        }
                    }),
                    drizzleDB
                        .select({ count: count(jewelleryAdvertTable.id) })
                        .from(jewelleryAdvertTable)
                        .where(
                            and(
                                eq(
                                    jewelleryAdvertTable.status,
                                    AdvertApprovalStatus.PENDING
                                ),
                                qData.storeId
                                    ? eq(
                                          jewelleryAdvertTable.storeId,
                                          qData.storeId
                                      )
                                    : undefined
                            )
                        )
                ]);

                const totalAdverts = dbRes[1][0].count;
                const totalPages = Math.ceil(totalAdverts / RESULT_PER_PAGE);

                const resData = dbRes[0].map((advert) => ({
                    id: advert.id,
                    title: advert.title,
                    price: advert.price,
                    type: 'EMERALD', //TODO change later
                    thumbnailImageFileId: advert.files[0]?.fileId || undefined,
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
