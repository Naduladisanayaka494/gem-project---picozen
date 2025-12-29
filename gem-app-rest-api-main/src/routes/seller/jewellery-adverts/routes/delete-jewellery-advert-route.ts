import { getHonoInstance } from '@/hono';
import { createRoute } from '@hono/zod-openapi';
import { z } from 'zod';
import {
    _400Describe,
    _401Describe,
    _404Describe,
    _500Describe,
    OpenAPITags,
    response2xxSchemaWrapper
} from '@/openapi';
import { and, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { SellerJewelleryAdvertErrorResponseCodes } from '@/routes/seller/jewellery-adverts/error-response-codes';
import { clerkEnforced, clerkValidate } from '@/middleware';

export function setupDeleteJewelleryAdvertRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'delete',
        path: '/seller/jewellery-adverts/{advertId}',
        middleware: [clerkValidate, clerkEnforced],
        tags: [OpenAPITags.SELLER_JEWELLERY_ADVERTS],
        operationId: 'deleteJewelleryAdvertAsSeller',
        request: {
            params: z
                .object({
                    advertId: z.string()
                })
                .strict()
        },
        responses: {
            200: {
                description: 'advert deleted',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                id: z.string()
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
        const { jewelleryAdvertTable } = dbTables;

        try {
            const qData = c.req.valid('param');
            const clerkUserId = c.get('clerkUserId');

            const existingStore = await drizzleDB.query.storeTable.findFirst({
                where: eq(dbTables.storeTable.ownerId, clerkUserId)
            });

            if (!existingStore) {
                return c.json(
                    {
                        code: SellerJewelleryAdvertErrorResponseCodes.STORE_NOT_FOUND,
                        message: 'store for this user not found'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            const deletedAdvert = await drizzleDB
                .delete(jewelleryAdvertTable)
                .where(
                    and(
                        eq(jewelleryAdvertTable.storeId, existingStore.id),
                        eq(jewelleryAdvertTable.id, qData.advertId)
                    )
                )
                .returning();

            if (deletedAdvert) {
                return c.json(
                    {
                        data: {
                            id: qData.advertId
                        }
                    },
                    StatusCodes.OK
                );
            } else {
                return c.json(
                    {
                        code: SellerJewelleryAdvertErrorResponseCodes.ADVERT_NOT_FOUND,
                        message: 'advert is not found'
                    },
                    StatusCodes.NOT_FOUND
                );
            }
        } catch (e) {
            log.withError(e).info('unknown server error..');
            return c.json(
                {
                    message: 'unknown server error'
                },
                StatusCodes.INTERNAL_SERVER_ERROR
            );
        }
    });
}
