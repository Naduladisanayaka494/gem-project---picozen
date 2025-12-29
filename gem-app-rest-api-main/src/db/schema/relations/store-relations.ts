import { relations } from 'drizzle-orm';
import {
    storeTable,
    storeReviewTable,
    storeFollowerTable
} from '@/db/schema/tables/store-managment';
import {
    gemAdvertTable,
    jewelleryAdvertTable
} from '@/db/schema/tables/advert-management';

export const storeReviewsRelation = relations(storeTable, ({ many }) => ({
    reviews: many(storeReviewTable)
}));

export const storeFollowersRelation = relations(storeTable, ({ many }) => ({
    followers: many(storeFollowerTable)
}));

export const storeGemAdvertsRelation = relations(storeTable, ({ many }) => ({
    gemAdverts: many(gemAdvertTable)
}));

export const storeJewelleryAdvertsRelation = relations(
    storeTable,
    ({ many }) => ({
        jewelleryAdverts: many(jewelleryAdvertTable)
    })
);
