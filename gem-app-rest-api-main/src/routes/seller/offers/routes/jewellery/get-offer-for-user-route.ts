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
import { and, ne, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { OfferErrorResponseCodes } from '@/routes/viewer/offers/error-response-codes';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { AdvertOfferStatus } from '@/types/enums.d';

export function setupJewelleryAdvertGetOfferForUserRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'get',
        path: '/seller/jewellery-offers/by-user',
        middleware: [clerkValidate, clerkEnforced],
        tags: [OpenAPITags.SELLER_OFFERS_JEWELLERY_ADVERTS],
        operationId: 'getJewelleryAdvertOfferByUserAsSeller',
        request: {
            query: z
                .object({
                    advertId: z.string(),
                    userId: z.string()
                })
                .strict()
        },
        responses: {
            200: {
                description: 'offer for the advert for the user',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                advert: z.object({
                                    advertId: z.string(),
                                    title: z.string(),
                                    thumbnailImage: z.string(),
                                    advertPrice: z.number()
                                }),
                                user: z.object({
                                    id: z.string(),
                                    name: z.string()
                                }),
                                ownerId: z.string(),
                                initialOffer: z.number(),
                                counterAmount: z.number(),
                                status: z.enum(AdvertOfferStatus)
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
        const { jewelleryAdvertTable, jewelleryOfferTable } = dbTables;

        try {
            const params = c.req.valid('query');
            // const clerkUserId = c.get('clerkUserId');

            // Ensure advert exists and load files for thumbnail
            const advert = await drizzleDB.query.jewelleryAdvertTable.findFirst(
                {
                    where: eq(jewelleryAdvertTable.id, params.advertId),
                    with: { files: true }
                }
            );

            if (!advert) {
                return c.json(
                    {
                        code: OfferErrorResponseCodes.ADVERT_NOT_FOUND,
                        message: 'advert for this id is not found'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            // Get the store to check ownership
            const store = await drizzleDB.query.storeTable.findFirst({
                where: eq(dbTables.storeTable.id, advert.storeId)
            });

            if (!store) {
                return c.json(
                    {
                        code: OfferErrorResponseCodes.ADVERT_NOT_FOUND,
                        message: 'advert for this id is not found'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            const offer = await drizzleDB.query.jewelleryOfferTable.findFirst({
                where: and(
                    eq(jewelleryOfferTable.jewelleryAdvertId, advert.id),
                    eq(jewelleryOfferTable.ownerId, params.userId),
                    ne(
                        jewelleryOfferTable.status,
                        AdvertOfferStatus.CANCELLED_BY_BUYER
                    ),
                    ne(
                        jewelleryOfferTable.status,
                        AdvertOfferStatus.CANCELLED_BY_SELLER
                    ),
                    ne(
                        jewelleryOfferTable.status,
                        AdvertOfferStatus.CLOSED_BY_SYSTEM
                    )
                )
            });

            if (!offer || advert.storeId !== store.id) {
                return c.json(
                    {
                        code: OfferErrorResponseCodes.ADVERT_NOT_FOUND,
                        message: 'advert for this id is not found'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            // Load user information
            const user = await drizzleDB.query.userTable.findFirst({
                where: eq(dbTables.userTable.id, offer.ownerId)
            });

            return c.json(
                {
                    data: {
                        advert: {
                            advertId: offer.jewelleryAdvertId,
                            title: advert?.title,
                            thumbnailImage:
                                advert?.files[0]?.fileId || undefined,
                            advertPrice: advert?.price
                        },
                        user: {
                            id: offer.ownerId,
                            name: user?.name as string
                        },
                        ownerId: offer.ownerId,
                        initialOffer: offer.initialOffer,
                        counterAmount: offer.counterAmount as number,
                        status: offer.status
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
