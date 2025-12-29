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
import { AdvertOfferStatus } from '@/types/enums.d';
import { and, count, desc, eq, inArray } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { getHonoInstance } from '@/hono';
import { StoresErrorResponseCodes } from '@/routes/seller/store/error-response-codes';

const RESULT_PER_PAGE = 20;

export function setupGetMyStoreOffersRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'get',
        path: '/seller/store/offers',
        tags: [OpenAPITags.SELLER_STORE],
        middleware: [clerkValidate, clerkEnforced],
        request: {
            query: z.object({
                page: z.coerce.number().positive().min(1).default(1),
                category: z
                    .enum([
                        'pending',
                        'answered-by-you',
                        'countered',
                        'counter-answered'
                    ])
                    .default('pending')
            })
        },
        responses: {
            200: {
                description: 'store offers (gem and jewellery)',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                pagination: z.object({
                                    page: z.number(),
                                    totalPages: z.number(),
                                    hasMore: z.boolean()
                                }),
                                offers: z.array(
                                    z.object({
                                        advert: z.object({
                                            advertId: z.string(),
                                            advertType: z.enum([
                                                'gem',
                                                'jewellery'
                                            ]),
                                            title: z.string().optional(),
                                            thumbnailImage: z
                                                .string()
                                                .optional(),
                                            advertPrice: z.number().optional()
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
        const { gemOfferTable, jewelleryOfferTable } = dbTables;

        try {
            const qData = c.req.valid('query');
            const clerkUserId = c.get('clerkUserId');

            const store = await drizzleDB.query.storeTable.findFirst({
                where: eq(dbTables.storeTable.ownerId, clerkUserId)
            });

            if (store) {
                // Build status filter based on category
                const gemStatusFilter =
                    qData.category === 'pending'
                        ? eq(
                              dbTables.gemOfferTable.status,
                              AdvertOfferStatus.OPEN
                          )
                        : qData.category === 'answered-by-you'
                          ? inArray(dbTables.gemOfferTable.status, [
                                AdvertOfferStatus.ACCEPTED_BY_SELLER,
                                AdvertOfferStatus.REJECTED_BY_SELLER
                            ])
                          : qData.category === 'countered'
                            ? eq(
                                  dbTables.gemOfferTable.status,
                                  AdvertOfferStatus.COUNTERED_BY_SELLER
                              )
                            : // counter answered by sender
                              inArray(dbTables.gemOfferTable.status, [
                                  AdvertOfferStatus.COUNTER_ACCEPTED_BY_BUYER,
                                  AdvertOfferStatus.COUNTER_REJECTED_BY_BUYER
                              ]);

                const jewelleryStatusFilter =
                    qData.category === 'pending'
                        ? eq(
                              dbTables.jewelleryOfferTable.status,
                              AdvertOfferStatus.OPEN
                          )
                        : qData.category === 'answered-by-you'
                          ? inArray(dbTables.jewelleryOfferTable.status, [
                                AdvertOfferStatus.ACCEPTED_BY_SELLER,
                                AdvertOfferStatus.REJECTED_BY_SELLER
                            ])
                          : qData.category === 'countered'
                            ? eq(
                                  dbTables.jewelleryOfferTable.status,
                                  AdvertOfferStatus.COUNTERED_BY_SELLER
                              )
                            : // counter answered by sender
                              inArray(dbTables.jewelleryOfferTable.status, [
                                  AdvertOfferStatus.COUNTER_ACCEPTED_BY_BUYER,
                                  AdvertOfferStatus.COUNTER_REJECTED_BY_BUYER
                              ]);

                const dbRes = await drizzleDB.batch([
                    // Get gem offers
                    drizzleDB.query.gemOfferTable.findMany({
                        where: and(
                            eq(dbTables.gemOfferTable.storeId, store.id),
                            gemStatusFilter
                        ),
                        limit: RESULT_PER_PAGE,
                        offset: RESULT_PER_PAGE * (qData.page - 1),
                        orderBy: desc(dbTables.gemOfferTable.updatedAt),
                        with: {
                            gemAdvert: {
                                with: {
                                    files: true
                                }
                            }
                        }
                    }),
                    // Get jewellery offers
                    drizzleDB.query.jewelleryOfferTable.findMany({
                        where: and(
                            eq(dbTables.jewelleryOfferTable.storeId, store.id),
                            jewelleryStatusFilter
                        ),
                        limit: RESULT_PER_PAGE,
                        offset: RESULT_PER_PAGE * (qData.page - 1),
                        orderBy: desc(dbTables.jewelleryOfferTable.updatedAt),
                        with: {
                            jewelleryAdvert: {
                                with: {
                                    files: true
                                }
                            }
                        }
                    }),
                    // Get total counts
                    drizzleDB
                        .select({ count: count(gemOfferTable.gemAdvertId) })
                        .from(gemOfferTable)
                        .where(eq(gemOfferTable.storeId, store.id)),
                    drizzleDB
                        .select({
                            count: count(jewelleryOfferTable.jewelleryAdvertId)
                        })
                        .from(jewelleryOfferTable)
                        .where(eq(jewelleryOfferTable.storeId, store.id))
                ]);

                const gemOffers = dbRes[0];
                const jewelleryOffers = dbRes[1];
                const gemCount = dbRes[2][0].count;
                const jewelleryCount = dbRes[3][0].count;

                // Combine and sort all offers by updatedAt
                const allOffers = [
                    ...gemOffers.map((offer) => ({
                        ...offer,
                        advertType: 'gem' as const
                    })),
                    ...jewelleryOffers.map((offer) => ({
                        ...offer,
                        advertType: 'jewellery' as const
                    }))
                ].sort(
                    (a, b) =>
                        new Date(b.updatedAt).getTime() -
                        new Date(a.updatedAt).getTime()
                );

                // Apply pagination to combined results
                const paginatedOffers = allOffers.slice(
                    RESULT_PER_PAGE * (qData.page - 1),
                    RESULT_PER_PAGE * qData.page
                );

                const totalOffers = gemCount + jewelleryCount;
                const totalPages = Math.ceil(totalOffers / RESULT_PER_PAGE);

                // Get unique advert IDs and owner IDs
                const gemAdvertIds = gemOffers.map((o) => o.gemAdvertId);
                const jewelleryAdvertIds = jewelleryOffers.map(
                    (o) => o.jewelleryAdvertId
                );
                const ownerIds = Array.from(
                    new Set([
                        ...gemOffers.map((o) => o.ownerId),
                        ...jewelleryOffers.map((o) => o.ownerId)
                    ])
                );

                // Fetch adverts and users
                const [gemAdverts, jewelleryAdverts, users] = await Promise.all(
                    [
                        gemAdvertIds.length
                            ? drizzleDB.query.gemAdvertTable.findMany({
                                  where: inArray(
                                      dbTables.gemAdvertTable.id,
                                      gemAdvertIds
                                  ),
                                  with: { files: true }
                              })
                            : [],
                        jewelleryAdvertIds.length
                            ? drizzleDB.query.jewelleryAdvertTable.findMany({
                                  where: inArray(
                                      dbTables.jewelleryAdvertTable.id,
                                      jewelleryAdvertIds
                                  ),
                                  with: { files: true }
                              })
                            : [],
                        ownerIds.length
                            ? drizzleDB.query.userTable.findMany({
                                  where: inArray(
                                      dbTables.userTable.id,
                                      ownerIds
                                  )
                              })
                            : []
                    ]
                );

                const gemAdvertById = new Map(gemAdverts.map((a) => [a.id, a]));
                const jewelleryAdvertById = new Map(
                    jewelleryAdverts.map((a) => [a.id, a])
                );
                const userById = new Map(users.map((u) => [u.id, u]));

                const resData = paginatedOffers.map((offer) => {
                    const advert =
                        offer.advertType === 'gem'
                            ? gemAdvertById.get(offer.gemAdvertId)
                            : jewelleryAdvertById.get(offer.jewelleryAdvertId);
                    const user = userById.get(offer.ownerId);

                    return {
                        advert: {
                            advertId:
                                offer.advertType === 'gem'
                                    ? offer.gemAdvertId
                                    : offer.jewelleryAdvertId,
                            advertType: offer.advertType,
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
                        counterAmount: offer.counterAmount,
                        status: offer.status
                    };
                });

                return c.json(
                    {
                        data: {
                            offers: resData,
                            pagination: {
                                page: qData.page,
                                totalPages: totalPages,
                                hasMore: qData.page < totalPages
                            }
                        }
                    },
                    StatusCodes.OK
                );
            } else {
                return c.json(
                    {
                        code: StoresErrorResponseCodes.STORE_NOT_FOUND,
                        message: 'store for that ID or user does not exist'
                    },
                    StatusCodes.NOT_FOUND
                );
            }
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
