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
import { CountryCode, StoreFilePurpose } from '@/types/enums.d';
import { eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { getHonoInstance } from '@/hono';
import { StoresErrorResponseCodes } from '@/routes/seller/store/error-response-codes';
import { storeFileTable } from '@/db/schema';

export function setupUpdateStoreRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/seller/store',
        tags: [OpenAPITags.SELLER_STORE],
        middleware: [clerkValidate, clerkEnforced],
        request: {
            body: {
                description: 'store update info',
                content: {
                    'application/json': {
                        schema: z
                            .object({
                                title: z.string().optional(),
                                description: z.string().optional(),
                                phone: z.string().optional(),
                                country: z.enum(CountryCode).optional(),
                                // ---
                                logoFileId: z.string().optional(),
                                bannerFileId: z.string().optional()
                            })
                            .refine(
                                (obj) =>
                                    Object.values(obj).some(
                                        (v) => v !== undefined
                                    ),
                                {
                                    message:
                                        'At least one field must be provided'
                                }
                            )
                    }
                }
            }
        },
        responses: {
            200: {
                description: 'store updated',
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
            404: _404Describe,
            500: _500Describe
        }
    });

    app.openapi(spec, async (c) => {
        const { log, drizzleDB, dbTables } = c.env;
        const { storeTable } = dbTables;

        try {
            const data = c.req.valid('json');
            const clerkUserId = c.get('clerkUserId');

            const existingStore = await drizzleDB.query.storeTable.findFirst({
                where: eq(storeTable.ownerId, clerkUserId)
            });

            if (!existingStore) {
                return c.json(
                    {
                        code: StoresErrorResponseCodes.STORE_NOT_FOUND,
                        message: 'store does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            const images = await drizzleDB.query.storeFileTable.findMany({
                where: eq(storeFileTable.storeId, existingStore.id)
            });

            const logoFile = images?.find(
                (i) => i.purpose === StoreFilePurpose.LOGO
            );

            const bannerFile = images?.find(
                (i) => i.purpose === StoreFilePurpose.BANNER
            );

            const returner = {
                title: existingStore.title,
                description: existingStore.description,
                phone: existingStore.phone,
                country: existingStore.country,
                logoFileId: logoFile?.fileId || '',
                bannerFileId: bannerFile?.fileId || ''
            };

            if (data.title || data.description || data.country || data.phone) {
                const storeUpdateRes = await drizzleDB
                    .update(storeTable)
                    .set({
                        title: data.title,
                        description: data.description,
                        phone: data.phone,
                        country: data.country
                    })
                    .where(eq(storeTable.ownerId, clerkUserId))
                    .returning();

                if (storeUpdateRes) {
                    returner.title = storeUpdateRes[0].title;
                    returner.description = storeUpdateRes[0].description;
                    returner.phone = storeUpdateRes[0].phone;
                    returner.country = storeUpdateRes[0].country;
                } else {
                    return c.json(
                        {
                            code: StoresErrorResponseCodes.STORE_NOT_FOUND,
                            message: 'store does not exist'
                        },
                        StatusCodes.NOT_FOUND
                    );
                }
            }

            if (data.logoFileId) {
                const logoUpdateRes = await drizzleDB
                    .insert(storeFileTable)
                    .values({
                        fileId: data.logoFileId,
                        storeId: existingStore.id,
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
                            storeId: existingStore.id,
                            purpose: StoreFilePurpose.LOGO
                        }
                    })
                    .returning();

                if (logoUpdateRes) {
                    returner.logoFileId = logoUpdateRes[0].fileId;
                }
            }

            if (data.bannerFileId) {
                const bannerUpdateRes = await drizzleDB
                    .insert(storeFileTable)
                    .values({
                        fileId: data.bannerFileId,
                        storeId: existingStore.id,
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
                            storeId: existingStore.id,
                            purpose: StoreFilePurpose.BANNER
                        }
                    })
                    .returning();

                if (bannerUpdateRes) {
                    returner.bannerFileId = bannerUpdateRes[0].fileId;
                }
            }

            await c.env.WORKFLOWS_STORE_SYNC_WORKFLOW.create({
                params: {
                    id: existingStore.id
                }
            });

            return c.json(
                {
                    data: returner
                },
                StatusCodes.OK
            );
        } catch (e) {
            log.withError(e).info('unknown server error...');
            return c.json(
                {
                    message: 'unknown server error'
                },
                500
            );
        }
    });
}
