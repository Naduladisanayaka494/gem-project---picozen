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
import { UserRole } from '@/types/enums.d';
import { eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { getHonoInstance } from '@/hono';

export function setupMyInfoRoute() {
    const app = getHonoInstance();
    const spec = createRoute({
        method: 'get',
        operationId: 'getMyInfo',
        path: '/me',
        tags: [OpenAPITags.ME],
        middleware: [clerkValidate, clerkEnforced],
        responses: {
            200: {
                description: 'user info',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                name: z.string(),
                                email: z.string(),
                                role: z.enum(UserRole),
                                hasStore: z.boolean(),
                                store: z
                                    .object({
                                        publicContactInfoEnabled: z.boolean(),
                                        postAdvertisementsEnabled: z.boolean(),
                                        offersEnabled: z.boolean()
                                    })
                                    .optional()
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
        const { userTable, storeTable } = dbTables;

        try {
            const clerkUserId = c.get('clerkUserId');

            const user = await drizzleDB.query.userTable.findFirst({
                where: eq(userTable.id, clerkUserId)
            });

            if (!user) {
                throw new Error('user not found. unreachable state');
            }

            const existingStore = await drizzleDB.query.storeTable.findFirst({
                where: eq(storeTable.ownerId, clerkUserId)
            });

            return c.json(
                {
                    data: {
                        name: user.name,
                        email: user.email,
                        role: user.role,
                        hasStore: !!existingStore,
                        store: existingStore
                            ? {
                                  publicContactInfoEnabled:
                                      existingStore.publicContactInfoEnabled,
                                  postAdvertisementsEnabled:
                                      existingStore.postAdvertisementsEnabled,
                                  offersEnabled: existingStore.offersEnabled
                              }
                            : null
                    }
                },
                StatusCodes.OK
            );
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
