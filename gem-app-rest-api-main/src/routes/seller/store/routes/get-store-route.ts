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
import { and, avg, count, eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';
import { getHonoInstance } from '@/hono';
import { StoresErrorResponseCodes } from '@/routes/seller/store/error-response-codes';

export function setupGetStoreRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'get',
        path: '/seller/store',
        tags: [OpenAPITags.SELLER_STORE],
        middleware: [clerkValidate, clerkEnforced],
        responses: {
            200: {
                description: 'store found',
                content: {
                    'application/json': {
                        schema: response2xxSchemaWrapper(
                            z.object({
                                id: z.string(),
                                title: z.string(),
                                description: z.string(),
                                phone: z.string(),
                                country: z.enum(CountryCode),
                                // ----
                                rating: z.number(),
                                reviewCount: z.number(),
                                followerCount: z.number(),
                                // ---
                                publicContactInfoEnabled: z.boolean(),
                                postAdvertisementsEnabled: z.boolean(),
                                offersEnabled: z.boolean(),
                                // ----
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

        try {
            const clerkUserId = c.get('clerkUserId');

            const store = await drizzleDB.query.storeTable.findFirst({
                where: eq(dbTables.storeTable.ownerId, clerkUserId!)
            });

            if (store) {
                // getting average rating of store
                const rating = await drizzleDB
                    .select({
                        rating: avg(dbTables.storeReviewTable.rating),
                        reviewCount: count(dbTables.storeReviewTable.id)
                    })
                    .from(dbTables.storeReviewTable)
                    .where(eq(dbTables.storeReviewTable.storeId, store.id));

                const followerCount = await drizzleDB
                    .select({
                        followerCount: count(
                            dbTables.storeFollowerTable.storeId
                        )
                    })
                    .from(dbTables.storeFollowerTable)
                    .where(eq(dbTables.storeFollowerTable.storeId, store.id));

                const logoImageRes =
                    await drizzleDB.query.storeFileTable.findFirst({
                        where: and(
                            eq(dbTables.storeFileTable.storeId, store.id),
                            eq(
                                dbTables.storeFileTable.purpose,
                                StoreFilePurpose.LOGO
                            )
                        ),
                        orderBy: (files, { desc }) =>
                            desc(dbTables.storeFileTable.createdAt)
                    });

                const bannerImageRes =
                    await drizzleDB.query.storeFileTable.findFirst({
                        where: and(
                            eq(dbTables.storeFileTable.storeId, store.id),
                            eq(
                                dbTables.storeFileTable.purpose,
                                StoreFilePurpose.BANNER
                            )
                        ),
                        orderBy: (files, { desc }) =>
                            desc(dbTables.storeFileTable.createdAt)
                    });

                return c.json(
                    {
                        data: {
                            id: store.id,
                            title: store.title,
                            description: store.description,
                            phone: store.phone,
                            country: store.country,
                            // ---
                            rating: rating[0].rating || 0,
                            reviewCount: rating[0].reviewCount || 0,
                            followerCount: followerCount[0].followerCount || 0,
                            // ----
                            publicContactInfoEnabled:
                                store.publicContactInfoEnabled,
                            postAdvertisementsEnabled:
                                store.postAdvertisementsEnabled,
                            offersEnabled: store.offersEnabled,
                            // ----
                            logoFileId: logoImageRes?.fileId || '',
                            bannerFileId: bannerImageRes?.fileId || ''
                        }
                    },
                    StatusCodes.OK
                );
            } else {
                return c.json(
                    {
                        code: StoresErrorResponseCodes.STORE_NOT_FOUND,
                        message: 'store for that ID does not exist'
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
