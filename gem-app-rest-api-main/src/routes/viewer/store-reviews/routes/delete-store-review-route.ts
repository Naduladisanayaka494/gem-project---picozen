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
import { CountryCode } from '@/types/enums.d';
import { StoreReviewsErrorResponseCodes } from '@/routes/viewer/store-reviews/error-response-codes';

export function setupDeleteStoreReviewRoute() {
    const app = getHonoInstance();
    const spec = createRoute({
        method: 'delete',
        path: '/viewer/stores/{storeId}/reviews',
        tags: [OpenAPITags.VIEWER_STORE_REVIEWS],
        operationId: 'deleteStoreReview',
        middleware: [clerkValidate, clerkEnforced],
        request: {
            params: z
                .object({
                    storeId: z.string()
                })
                .strict()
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

            const clerkUserId = c.get('clerkUserId');

            const res = await drizzleDB
                .delete(storeReviewTable)
                .where(
                    and(
                        eq(storeReviewTable.storeId, queryData.storeId),
                        eq(storeTable.ownerId, clerkUserId)
                    )
                )
                .returning();

            if (res.length === 0) {
                return c.json(
                    {
                        code: StoreReviewsErrorResponseCodes.REVIEW_NOT_FOUND,
                        message: 'review does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            const review = res[0];

            return c.json(
                {
                    data: review
                },
                StatusCodes.OK
            );
        } catch (e) {
            log.withError(e).info('get review failed...');
            return c.json(
                {
                    message: 'unknown server error'
                },
                StatusCodes.INTERNAL_SERVER_ERROR
            );
        }
    });
}
