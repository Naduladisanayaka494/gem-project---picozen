import { getHonoInstance } from '@/hono';
import { createRoute } from '@hono/zod-openapi';
import { z } from 'zod';
import {
    _400Describe,
    _401Describe,
    _404Describe,
    _409Describe,
    _500Describe,
    OpenAPITags,
    response2xxSchemaWrapper
} from '@/openapi';
import { and, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { OfferErrorResponseCodes } from '@/routes/viewer/offers/error-response-codes';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { AdvertOfferStatus } from '@/types/enums.d';

export function setupJewelleryAdvertOfferSellerRespondRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/seller/jewellery-offers/respond',
        middleware: [clerkValidate, clerkEnforced],
        tags: [OpenAPITags.SELLER_OFFERS_JEWELLERY_ADVERTS],
        operationId: 'respondToJewelleryAdvertOfferAsSeller',
        request: {
            query: z
                .object({
                    advertId: z.string(),
                    offerOwnerId: z.string()
                })
                .strict(),
            body: {
                description: 'reply info',
                content: {
                    'application/json': {
                        schema: z.union([
                            z.object({
                                type: z.literal('counter'),
                                counterPrice: z.number().positive()
                            }),
                            z.object({
                                type: z.literal('finalize'),
                                accept: z.boolean()
                            })
                        ])
                    }
                }
            }
        },
        responses: {
            200: {
                description: 'advert reply created',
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
        const { jewelleryAdvertTable, jewelleryOfferTable } = dbTables;

        try {
            const params = c.req.valid('query');
            const data = c.req.valid('json');

            const clerkUserId = c.get('clerkUserId');

            const store = await drizzleDB.query.storeTable.findFirst({
                where: eq(dbTables.storeTable.ownerId, clerkUserId)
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

            const advert = await drizzleDB.query.jewelleryAdvertTable.findFirst(
                {
                    where: and(
                        eq(jewelleryAdvertTable.id, params.advertId),
                        eq(jewelleryAdvertTable.storeId, store.id)
                    )
                }
            );

            if (advert) {
                const existingOffer =
                    await drizzleDB.query.jewelleryOfferTable.findFirst({
                        where: and(
                            eq(
                                jewelleryOfferTable.jewelleryAdvertId,
                                advert.id
                            ),
                            eq(
                                jewelleryOfferTable.ownerId,
                                params.offerOwnerId
                            ),
                            eq(
                                jewelleryOfferTable.status,
                                AdvertOfferStatus.OPEN
                            )
                        )
                    });

                if (!existingOffer) {
                    return c.json(
                        {
                            code: OfferErrorResponseCodes.OFFER_NOT_FOUND,
                            message: 'offer is not found'
                        },
                        StatusCodes.NOT_FOUND
                    );
                }

                if (data.type === 'counter') {
                    await drizzleDB
                        .update(jewelleryOfferTable)
                        .set({
                            counterAmount: data.counterPrice,
                            status: AdvertOfferStatus.COUNTERED_BY_SELLER
                        })
                        .where(
                            and(
                                eq(
                                    jewelleryOfferTable.jewelleryAdvertId,
                                    advert.id
                                ),
                                eq(
                                    jewelleryOfferTable.ownerId,
                                    params.offerOwnerId
                                ),
                                eq(
                                    jewelleryOfferTable.status,
                                    AdvertOfferStatus.OPEN
                                )
                            )
                        );

                    return c.json(
                        {
                            data: {
                                status: 'ok'
                            }
                        },
                        StatusCodes.OK
                    );
                } else {
                    await drizzleDB
                        .update(jewelleryOfferTable)
                        .set({
                            status: data.accept
                                ? AdvertOfferStatus.ACCEPTED_BY_SELLER
                                : AdvertOfferStatus.REJECTED_BY_SELLER
                        })
                        .where(
                            and(
                                eq(
                                    jewelleryOfferTable.jewelleryAdvertId,
                                    advert.id
                                ),
                                eq(
                                    jewelleryOfferTable.ownerId,
                                    params.offerOwnerId
                                ),
                                eq(
                                    jewelleryOfferTable.status,
                                    AdvertOfferStatus.OPEN
                                )
                            )
                        );

                    return c.json(
                        {
                            data: {
                                status: 'ok'
                            }
                        },
                        StatusCodes.OK
                    );
                }
            } else {
                return c.json(
                    {
                        code: OfferErrorResponseCodes.ADVERT_NOT_FOUND,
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
