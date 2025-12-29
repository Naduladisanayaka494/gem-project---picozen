import { getHonoInstance } from '@/hono';
import { createRoute } from '@hono/zod-openapi';
import {
    _400Describe,
    _401Describe,
    _404Describe,
    _409Describe,
    _500Describe,
    OpenAPITags,
    response2xxSchemaWrapper
} from '@/openapi';
import { clerkValidate, clerkEnforced, adminProtected } from '@/middleware';
import { z } from 'zod';
import { and, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { AdvertApprovalStatus } from '@/types/enums.d';

enum ErrorResponseCodes {
    ADVERT_NOT_FOUND = 'advert_not_found',
    ADVERT_ALREADY_FINALIZED = 'advert_already_finalized'
}

export function setupJewelleryAdvertFeaturedRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/admin/jewellery-adverts/{advertId}/featured',
        tags: [OpenAPITags.ADMIN],
        operationId: 'featuredJewelleryAdvert',
        middleware: [clerkValidate, clerkEnforced, adminProtected],
        request: {
            params: z
                .object({
                    advertId: z.string()
                })
                .strict(),
            body: {
                description: 'approval status',
                content: {
                    'application/json': {
                        schema: z.object({
                            featured: z.boolean()
                        })
                    }
                }
            }
        },
        responses: {
            200: {
                description: 'applied',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                success: z.boolean()
                            })
                        )
                    }
                }
            },
            400: _400Describe,
            401: _401Describe,
            404: _404Describe,
            409: _409Describe,
            500: _500Describe
        }
    });

    app.openapi(spec, async (c) => {
        const { log, drizzleDB, dbTables } = c.env;
        const { jewelleryAdvertTable } = dbTables;

        try {
            const qData = c.req.valid('param');
            const data = c.req.valid('json');

            const updateRes = await drizzleDB
                .update(jewelleryAdvertTable)
                .set({
                    isFeatured: data.featured
                })
                .where(
                    and(
                        eq(jewelleryAdvertTable.id, qData.advertId),
                        eq(
                            jewelleryAdvertTable.status,
                            AdvertApprovalStatus.APPROVED
                        )
                    )
                )
                .returning();

            if (updateRes.length === 0) {
                return c.json(
                    {
                        code: ErrorResponseCodes.ADVERT_NOT_FOUND,
                        message: 'advert does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            } else {
                return c.json(
                    {
                        data: {
                            success: true
                        }
                    },
                    StatusCodes.OK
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
