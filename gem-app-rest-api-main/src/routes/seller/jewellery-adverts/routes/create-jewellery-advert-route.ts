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
import { eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { SellerJewelleryAdvertErrorResponseCodes } from '@/routes/seller/jewellery-adverts/error-response-codes';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { AdvertFilePurpose } from '@/types/enums.d';
import { v4 as uuid } from 'uuid';

export function setupCreateJewelleryAdvertRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'post',
        path: '/seller/jewellery-adverts',
        middleware: [clerkValidate, clerkEnforced],
        tags: [OpenAPITags.SELLER_JEWELLERY_ADVERTS],
        operationId: 'createJewelleryAdvertAsSeller',
        request: {
            body: {
                description: 'advert info',
                content: {
                    'application/json': {
                        schema: z.object({
                            title: z.string(),
                            description: z.string(),
                            price: z.number().positive(),
                            thumbnails: z
                                .array(
                                    z.object({
                                        fileId: z.uuid()
                                    })
                                )
                                .max(5),
                            certifications: z
                                .array(
                                    z.object({
                                        fileId: z.uuid()
                                    })
                                )
                                .max(5)
                                .optional()
                        })
                    }
                }
            }
        },
        responses: {
            201: {
                description: 'advert submitted',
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
            const data = c.req.valid('json');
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

            const advertId = uuid();

            const res = await drizzleDB.batch([
                drizzleDB
                    .insert(jewelleryAdvertTable)
                    .values({
                        id: advertId,
                        storeId: existingStore.id,
                        title: data.title,
                        description: data.description,
                        price: data.price
                    })
                    .returning(),
                ...data.thumbnails.map((thumbnail) =>
                    drizzleDB.insert(jewelleryAdvertFileTable).values({
                        fileId: thumbnail.fileId,
                        jewelleryAdvertId: advertId,
                        purpose: AdvertFilePurpose.ADVERT_IMAGE
                    })
                ),
                ...(data.certifications
                    ? data.certifications.map((cert) =>
                          drizzleDB.insert(jewelleryAdvertFileTable).values({
                              fileId: cert.fileId,
                              jewelleryAdvertId: advertId,
                              purpose: AdvertFilePurpose.CERTIFICATION
                          })
                      )
                    : [])
            ]);

            const insertedAdvert = res[0][0];

            await c.env.WORKFLOWS_JEWELLERY_ADVERT_SYNC_WORKFLOW.create({
                params: {
                    id: advertId
                }
            });

            return c.json(
                {
                    data: {
                        id: insertedAdvert.id
                    }
                },
                StatusCodes.CREATED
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
