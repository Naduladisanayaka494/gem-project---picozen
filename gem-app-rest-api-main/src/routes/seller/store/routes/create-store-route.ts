import { createRoute } from '@hono/zod-openapi';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { z } from 'zod';
import {
    _400Describe,
    _401Describe,
    _500Describe,
    OpenAPITags,
    response2xxSchemaWrapper
} from '@/openapi';
import { CountryCode, StoreFilePurpose } from '@/types/enums.d';
import { eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { v4 as uuid } from 'uuid';
import { getHonoInstance } from '@/hono';
import { StoresErrorResponseCodes } from '@/routes/seller/store/error-response-codes';

export function setupCreateStoreRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'post',
        path: '/seller/store',
        tags: [OpenAPITags.SELLER_STORE],
        middleware: [clerkValidate, clerkEnforced],
        request: {
            body: {
                description: 'store info',
                content: {
                    'application/json': {
                        schema: z.object({
                            title: z.string(),
                            description: z.string(),
                            phone: z.string(),
                            country: z.enum(CountryCode),
                            // ---
                            logoFileId: z.string(),
                            bannerFileId: z.string()
                        })
                    }
                }
            }
        },
        responses: {
            201: {
                description: 'store created',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                id: z.string(),
                                title: z.string(),
                                description: z.string(),
                                phone: z.string(),
                                country: z.enum(CountryCode),
                                logoFileId: z.string(),
                                bannerFileId: z.string()
                            })
                        )
                    }
                }
            },
            400: _400Describe,
            401: _401Describe,
            500: _500Describe
        }
    });

    app.openapi(spec, async (c) => {
        const { log, drizzleDB, dbTables } = c.env;
        const { storeTable, storeFileTable } = dbTables;

        try {
            const data = c.req.valid('json');

            const clerkUserId = c.get('clerkUserId');

            const existingStore = await drizzleDB.query.storeTable.findFirst({
                where: eq(dbTables.storeTable.ownerId, clerkUserId)
            });

            if (existingStore) {
                return c.json(
                    {
                        code: StoresErrorResponseCodes.STORE_ALREADY_EXISTS,
                        message: 'store for this user already exists'
                    },
                    StatusCodes.BAD_REQUEST
                );
            }

            const storeId = uuid();

            const res = await drizzleDB.batch([
                drizzleDB
                    .insert(dbTables.storeTable)
                    .values({
                        id: storeId,
                        ownerId: clerkUserId,
                        title: data.title,
                        description: data.description,
                        phone: data.phone,
                        country: data.country
                    })
                    .returning({
                        id: storeTable.id,
                        title: storeTable.title,
                        description: storeTable.description,
                        phone: storeTable.phone,
                        country: storeTable.country
                    }),
                drizzleDB
                    .insert(storeFileTable)
                    .values({
                        fileId: data.logoFileId,
                        storeId: storeId,
                        purpose: StoreFilePurpose.LOGO
                    })
                    .onConflictDoUpdate({
                        target: [
                            storeFileTable.fileId,
                            storeFileTable.storeId,
                            storeFileTable.purpose
                        ],
                        set: {
                            fileId: data.logoFileId,
                            storeId: storeId,
                            purpose: StoreFilePurpose.LOGO
                        }
                    })
                    .returning(),
                drizzleDB
                    .insert(storeFileTable)
                    .values({
                        fileId: data.bannerFileId,
                        storeId: storeId,
                        purpose: StoreFilePurpose.BANNER
                    })
                    .onConflictDoUpdate({
                        target: [
                            storeFileTable.fileId,
                            storeFileTable.storeId,
                            storeFileTable.purpose
                        ],
                        set: {
                            fileId: data.bannerFileId,
                            storeId: storeId,
                            purpose: StoreFilePurpose.BANNER
                        }
                    })
                    .returning()
            ]);

            const store = res[0][0];

            await c.env.WORKFLOWS_STORE_SYNC_WORKFLOW.create({
                params: {
                    id: store.id
                }
            });

            return c.json(
                {
                    data: {
                        ...store,
                        logoFileId: res[1][0].fileId,
                        bannerFileId: res[2][0].fileId
                    }
                },
                StatusCodes.CREATED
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
