import { getHonoInstance } from '@/hono';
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
import { and, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { v4 as uuid } from 'uuid';
import { CountryCode } from '@/types/enums.d';
import { StoreReviewsErrorResponseCodes } from '@/routes/viewer/store-reviews/error-response-codes';

export function setupAddStoreReviewRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/viewer/stores/{storeId}/reviews',
        tags: [OpenAPITags.VIEWER_STORE_REVIEWS],
        operationId: 'upsertStoreReview',
        middleware: [clerkValidate, clerkEnforced],
        request: {
            params: z
                .object({
                    storeId: z.string()
                })
                .strict(),
            body: {
                description: 'review info',
                content: {
                    'application/json': {
                        schema: z.object({
                            rating: z.number().min(1).max(5)
                        })
                    }
                }
            }
        },
        responses: {
            200: {
                description: 'created store review',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                id: z.string(),
                                title: z.string(),
                                description: z.string(),
                                phone: z.string(),
                                country: z.enum(CountryCode)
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
        const { storeTable, storeReviewTable } = dbTables;

        try {
            const queryData = c.req.valid('param');
            const data = c.req.valid('json');

            const clerkUserId = c.get('clerkUserId');

            const existingStore = await drizzleDB.query.storeTable.findFirst({
                where: and(
                    eq(storeTable.id, queryData.storeId),
                    eq(storeTable.ownerId, clerkUserId)
                )
            });

            if (!existingStore) {
                return c.json(
                    {
                        code: StoreReviewsErrorResponseCodes.STORE_NOT_FOUND,
                        message: 'store does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            const res = await drizzleDB
                .insert(storeReviewTable)
                .values({
                    id: uuid(),
                    userId: clerkUserId,
                    storeId: queryData.storeId,
                    rating: data.rating
                })
                .onConflictDoUpdate({
                    target: [storeReviewTable.userId, storeReviewTable.storeId],
                    set: {
                        rating: data.rating
                    }
                })
                .returning({
                    id: storeReviewTable.id,
                    userId: storeReviewTable.userId,
                    storeId: storeReviewTable.storeId,
                    rating: storeReviewTable.rating
                });

            const store = res[0];

            return c.json(
                {
                    data: store
                },
                StatusCodes.OK
            );
        } catch (e) {
            log.withError(e).info('review creation failed...');
            return c.json(
                {
                    message: 'unknown server error'
                },
                StatusCodes.INTERNAL_SERVER_ERROR
            );
        }
    });
}
