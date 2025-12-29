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
import { AdvertFilePurpose } from '@/types/enums.d';

export function setupUpdateJewelleryAdvertRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/seller/jewellery-adverts/{advertId}',
        middleware: [clerkValidate, clerkEnforced],
        tags: [OpenAPITags.SELLER_JEWELLERY_ADVERTS],
        operationId: 'updateJewelleryAdvert',
        request: {
            params: z
                .object({
                    advertId: z.string()
                })
                .strict(),
            body: {
                description: 'advert info',
                content: {
                    'application/json': {
                        schema: z.object({
                            title: z.string(),
                            description: z.string(),
                            price: z.number().positive(),
                            thumbnails: z.array(
                                z.object({
                                    fileId: z.uuid()
                                })
                            ),
                            certifications: z
                                .array(
                                    z.object({
                                        fileId: z.uuid()
                                    })
                                )
                                .optional()
                        })
                    }
                }
            }
        },
        responses: {
            200: {
                description: 'advert updated',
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
        const { jewelleryAdvertTable, jewelleryAdvertFileTable } = dbTables;

        try {
            const params = c.req.valid('param');
            const data = c.req.valid('json');
            const clerkUserId = c.get('clerkUserId');

            // Check if store exists for the user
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

            // Check if the advert exists and belongs to the user's store
            const existingAdvert =
                await drizzleDB.query.jewelleryAdvertTable.findFirst({
                    where: and(
                        eq(jewelleryAdvertTable.id, params.advertId),
                        eq(jewelleryAdvertTable.storeId, existingStore.id)
                    )
                });

            if (!existingAdvert) {
                return c.json(
                    {
                        code: SellerJewelleryAdvertErrorResponseCodes.ADVERT_NOT_FOUND,
                        message:
                            'advert not found or does not belong to your store'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            // Update the advert
            await drizzleDB
                .update(jewelleryAdvertTable)
                .set({
                    title: data.title,
                    description: data.description,
                    price: data.price
                })
                .where(eq(jewelleryAdvertTable.id, params.advertId));

            // Delete existing files for this advert
            await drizzleDB
                .delete(jewelleryAdvertFileTable)
                .where(
                    eq(
                        jewelleryAdvertFileTable.jewelleryAdvertId,
                        params.advertId
                    )
                );

            // Insert new files
            const fileInserts = [
                ...data.thumbnails.map((thumbnail) =>
                    drizzleDB.insert(jewelleryAdvertFileTable).values({
                        fileId: thumbnail.fileId,
                        jewelleryAdvertId: params.advertId,
                        purpose: AdvertFilePurpose.ADVERT_IMAGE
                    })
                ),
                ...(data.certifications
                    ? data.certifications.map((cert) =>
                          drizzleDB.insert(jewelleryAdvertFileTable).values({
                              fileId: cert.fileId,
                              jewelleryAdvertId: params.advertId,
                              purpose: AdvertFilePurpose.CERTIFICATION
                          })
                      )
                    : [])
            ];

            if (fileInserts.length > 0) {
                // @ts-expect-error see: https://github.com/drizzle-team/drizzle-orm/issues/1292
                await drizzleDB.batch(fileInserts);
            }

            // Trigger workflow to sync with typesense
            await c.env.WORKFLOWS_JEWELLERY_ADVERT_SYNC_WORKFLOW.create({
                params: {
                    id: params.advertId
                }
            });

            return c.json(
                {
                    data: {
                        id: params.advertId
                    }
                },
                StatusCodes.OK
            );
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
