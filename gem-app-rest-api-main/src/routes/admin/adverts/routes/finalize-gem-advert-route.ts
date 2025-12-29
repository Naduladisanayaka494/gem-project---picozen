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

export function setupFinalizeAdvertRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/admin/gem-adverts/{advertId}/finalize',
        tags: [OpenAPITags.ADMIN],
        operationId: 'finalizeAdvert',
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
                        schema: z.union([
                            z.object({
                                approve: z.literal(true)
                            }),
                            z.object({
                                approve: z.literal(false),
                                reason: z.string()
                            })
                        ])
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
        const { gemAdvertTable } = dbTables;

        try {
            const qData = c.req.valid('param');
            const data = c.req.valid('json');

            const res = await drizzleDB.query.gemAdvertTable.findFirst({
                where: eq(dbTables.gemAdvertTable.id, qData.advertId)
            });

            if (!res) {
                return c.json(
                    {
                        code: ErrorResponseCodes.ADVERT_NOT_FOUND,
                        message: 'advert does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            if (res.status !== AdvertApprovalStatus.PENDING) {
                return c.json(
                    {
                        code: ErrorResponseCodes.ADVERT_ALREADY_FINALIZED,
                        message: 'advert is already finalized'
                    },
                    StatusCodes.CONFLICT
                );
            }

            if (data.approve) {
                const updateRes = await drizzleDB
                    .update(gemAdvertTable)
                    .set({
                        status: AdvertApprovalStatus.APPROVED
                    })
                    .where(
                        and(
                            eq(gemAdvertTable.id, qData.advertId),
                            eq(
                                gemAdvertTable.status,
                                AdvertApprovalStatus.PENDING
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
            } else {
                const updateRes = await drizzleDB
                    .update(gemAdvertTable)
                    .set({
                        status: AdvertApprovalStatus.REJECTED,
                        rejectReason: data.reason
                    })
                    .where(
                        and(
                            eq(gemAdvertTable.id, qData.advertId),
                            eq(
                                gemAdvertTable.status,
                                AdvertApprovalStatus.PENDING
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
                    await c.env.WORKFLOWS_GEM_ADVERT_SYNC_WORKFLOW.create({
                        params: {
                            id: qData.advertId
                        }
                    });

                    return c.json(
                        {
                            data: {
                                success: true
                            }
                        },
                        StatusCodes.OK
                    );
                }
            }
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
