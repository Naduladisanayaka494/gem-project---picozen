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
import { and, eq, ne } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { OfferErrorResponseCodes } from '@/routes/viewer/offers/error-response-codes';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { AdvertOfferStatus } from '@/types/enums.d';

//Used by Seller
export function setupJewelleryAdvertCancelOfferForUserRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'put',
        path: '/seller/jewellery-offers/cancel',
        middleware: [clerkValidate, clerkEnforced],
        tags: [OpenAPITags.SELLER_OFFERS_JEWELLERY_ADVERTS],
        operationId: 'cancelJewelleryAdvertOfferAsSeller',
        request: {
            query: z
                .object({
                    advertId: z.string(),
                    offerOwnerId: z.string()
                })
                .strict()
        },
        responses: {
            200: {
                description: 'status',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                status: z.literal('ok')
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
        const { jewelleryAdvertTable, jewelleryOfferTable, storeTable } =
            dbTables;

        try {
            const query = c.req.valid('query');
            const clerkUserId = c.get('clerkUserId');

            // Ensure the advert exists
            const advert = await drizzleDB.query.jewelleryAdvertTable.findFirst(
                {
                    where: eq(jewelleryAdvertTable.id, query.advertId)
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
                where: and(
                    eq(storeTable.id, advert.storeId),
                    eq(storeTable.ownerId, clerkUserId)
                )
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

            const updateRes = await drizzleDB
                .update(jewelleryOfferTable)
                .set({
                    status: AdvertOfferStatus.CANCELLED_BY_SELLER
                })
                .where(
                    and(
                        eq(jewelleryOfferTable.jewelleryAdvertId, advert.id),
                        eq(jewelleryOfferTable.ownerId, query.offerOwnerId),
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
                )
                .returning();

            if (updateRes.length === 0) {
                return c.json(
                    {
                        code: 'offer_not_found',
                        message: 'offer not found'
                    },
                    StatusCodes.NOT_FOUND
                );
            }

            return c.json(
                {
                    data: {
                        status: 'ok'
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
