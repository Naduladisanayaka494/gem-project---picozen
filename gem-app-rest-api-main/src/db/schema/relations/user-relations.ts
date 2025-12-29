import { relations } from 'drizzle-orm';
import { userTable } from '@/db/schema/tables/user-management';
import {
    storeFollowerTable,
    storeReviewTable
} from '@/db/schema/tables/store-managment';

export const userFollowingStoresRelation = relations(userTable, ({ many }) => ({
    followedStores: many(storeFollowerTable)
}));

export const userStoreReviewsRelation = relations(userTable, ({ many }) => ({
    storeReviews: many(storeReviewTable)
}));
