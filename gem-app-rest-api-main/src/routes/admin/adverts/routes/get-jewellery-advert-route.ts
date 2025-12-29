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
import { eq, inArray } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { AdvertApprovalStatus, AdvertFilePurpose } from '@/types/enums.d';
import { JewelleryAdvertErrorResponseCodes } from '@/routes/viewer/jewellery-adverts/error-response-codes';
import { adminProtected, clerkEnforced, clerkValidate } from '@/middleware';

export function setupGetJewelleryAdvertRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'get',
        path: '/admin/jewellery-adverts/{advertId}',
        tags: [OpenAPITags.ADMIN],
        operationId: 'getJewelleryAdvertAsAdmin',
        middleware: [clerkValidate, clerkEnforced, adminProtected],
        request: {
            params: z
                .object({
                    advertId: z.string()
                })
                .strict()
        },
        responses: {
            200: {
                description: 'advert data',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                id: z.string(),
                                title: z.string(),
                                price: z.number(),
                                type: z.string(),
                                thumbnails: z.array(
                                    z.object({
                                        fileId: z.string()
                                    })
                                ),
                                certificates: z.array(
                                    z.object({
                                        fileId: z.string(),
                                        fileName: z.string().optional()
                                    })
                                ),
                                status: z.enum(AdvertApprovalStatus)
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
        const { jewelleryAdvertTable, fileTable, storeTable } = dbTables;

        try {
            const params = c.req.valid('param');
            const clerkUserId = c.get('clerkUserId');

            const advert = await drizzleDB.query.jewelleryAdvertTable.findFirst(
                {
                    where: eq(jewelleryAdvertTable.id, params.advertId),
                    with: {
                        files: true
                    }
                }
            );

            if (advert) {
                if (advert.status === AdvertApprovalStatus.PENDING) {
                    const store = await drizzleDB.query.storeTable.findFirst({
                        where: eq(storeTable.id, advert.storeId)
                    });

                    if (!store) {
                        throw new Error('store not found');
                    }

                    if (store.ownerId !== clerkUserId) {
                        // Pending adverts are only visible to the store owner
                        return c.json(
                            {
                                code: JewelleryAdvertErrorResponseCodes.ADVERT_NOT_FOUND,
                                message: 'advert for this id is not found'
                            },
                            StatusCodes.NOT_FOUND
                        );
                    }
                }

                //getting certificate fileIds as a string[]
                const certificateIds = advert.files
                    .filter(
                        (file) =>
                            file.purpose === AdvertFilePurpose.CERTIFICATION
                    )
                    .map((file) => file.fileId);

                // querying DB for all cert files, since we need file name
                const certFiles = await drizzleDB.query.fileTable.findMany({
                    where: inArray(fileTable.id, certificateIds)
                });

                //getting thumbnails ready for response
                const thumbnails = advert.files
                    .filter(
                        (file) =>
                            file.purpose === AdvertFilePurpose.ADVERT_IMAGE
                    )
                    .map((file) => ({
                        fileId: file.fileId
                    }));

                //getting certs ready for response
                const certRes = certFiles.map((file) => ({
                    fileId: file.id,
                    fileName: file.fileName
                }));

                return c.json(
                    {
                        data: {
                            id: advert.id,
                            title: advert.title,
                            price: advert.price,
                            type: 'JEWELLERY',
                            status: advert.status,
                            thumbnails: thumbnails,
                            certificates: certRes
                        }
                    },
                    StatusCodes.OK
                );
            } else {
                return c.json(
                    {
                        code: JewelleryAdvertErrorResponseCodes.ADVERT_NOT_FOUND,
                        message: 'advert for this id is not found'
                    },
                    StatusCodes.NOT_FOUND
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
