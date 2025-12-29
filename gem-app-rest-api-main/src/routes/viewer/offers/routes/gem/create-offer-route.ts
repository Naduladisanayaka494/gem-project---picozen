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
import { and, eq, inArray } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { OfferErrorResponseCodes } from '@/routes/viewer/offers/error-response-codes';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { AdvertOfferStatus } from '@/types/enums.d';

export function setupGemAdvertCreateOfferRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'post',
        path: '/viewer/gem-offers',
        middleware: [clerkValidate, clerkEnforced],
        tags: [OpenAPITags.VIEWER_OFFERS_GEM_ADVERTS],
        operationId: 'createGemAdvertOffer',
        request: {
            query: z
                .object({
                    advertId: z.string()
                })
                .strict(),
            body: {
                description: 'offer info',
                content: {
                    'application/json': {
                        schema: z.object({
                            price: z.number().positive()
                        })
                    }
                }
            }
        },
        responses: {
            200: {
                description: 'advert offer created',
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
            409: _409Describe,
            500: _500Describe
        }
    });

    app.openapi(spec, async (c) => {
        const { log, drizzleDB, dbTables } = c.env;
        const { gemAdvertTable, gemOfferTable, storeTable } = dbTables;

        try {
            const params = c.req.valid('query');
            const data = c.req.valid('json');
            const clerkUserId = c.get('clerkUserId');

            const store = await drizzleDB.query.storeTable.findFirst({
                where: eq(storeTable.ownerId, clerkUserId)
            });

            const advert = await drizzleDB.query.gemAdvertTable.findFirst({
                where: eq(gemAdvertTable.id, params.advertId)
            });

            if (advert && store) {
                const existingOffer =
                    await drizzleDB.query.gemOfferTable.findFirst({
                        where: and(
                            eq(gemOfferTable.gemAdvertId, advert.id),
                            eq(gemOfferTable.ownerId, clerkUserId),
                            inArray(gemOfferTable.status, [
                                AdvertOfferStatus.OPEN,
                                //Counter Path
                                AdvertOfferStatus.COUNTERED_BY_SELLER,
                                AdvertOfferStatus.COUNTER_ACCEPTED_BY_BUYER,
                                //Accept Path
                                AdvertOfferStatus.ACCEPTED_BY_SELLER
                            ])
                        )
                    });

                if (existingOffer) {
                    return c.json(
                        {
                            code: OfferErrorResponseCodes.OFFER_ALREADY_EXISTS,
                            message: 'offer for this advert already exists'
                        },
                        StatusCodes.CONFLICT
                    );
                }

                await drizzleDB.insert(gemOfferTable).values({
                    gemAdvertId: advert.id,
                    storeId: store.id,
                    ownerId: clerkUserId,
                    initialOffer: data.price,
                    status: AdvertOfferStatus.OPEN
                });

                return c.json(
                    {
                        data: {
                            id: advert.id
                        }
                    },
                    StatusCodes.OK
                );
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
