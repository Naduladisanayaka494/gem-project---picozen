import { getHonoInstance } from '@/hono';
import { createRoute } from '@hono/zod-openapi';
import {
    _400Describe,
    _401Describe,
    _404Describe,
    _500Describe,
    OpenAPITags,
    response2xxSchemaWrapper
} from '@/openapi';
import { clerkValidate, clerkEnforced, adminProtected } from '@/middleware';
import { z } from 'zod';
import { and, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';

enum ErrorResponseCodes {
    STORE_NOT_FOUND = 'store_not_found'
}

export function setupUpdateStorePermissionsRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/admin/stores/{storeId}/permissions',
        tags: [OpenAPITags.ADMIN],
        operationId: 'updateStorePermissions',
        middleware: [clerkValidate, clerkEnforced, adminProtected],
        request: {
            params: z
                .object({
                    storeId: z.string()
                })
                .strict(),
            body: {
                description: 'store permission',
                content: {
                    'application/json': {
                        schema: z.object({
                            publicContactInfoEnabled: z.boolean(),
                            postAdvertisementsEnabled: z.boolean(),
                            offersEnabled: z.boolean()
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
            500: _500Describe
        }
    });

    app.openapi(spec, async (c) => {
        const { log, drizzleDB, dbTables } = c.env;
        const { storeTable } = dbTables;

        try {
            const queryData = c.req.valid('param');
            const data = c.req.valid('json');

            const res = await drizzleDB
                .update(storeTable)
                .set({
                    publicContactInfoEnabled: data.publicContactInfoEnabled,
                    postAdvertisementsEnabled: data.postAdvertisementsEnabled,
                    offersEnabled: data.offersEnabled
                })
                .where(and(eq(storeTable.id, queryData.storeId)))
                .returning();

            const store = res[0];

            if (!store) {
                return c.json(
                    {
                        code: ErrorResponseCodes.STORE_NOT_FOUND,
                        message: 'store does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            return c.json(
                {
                    data: {
                        success: true
                    }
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
