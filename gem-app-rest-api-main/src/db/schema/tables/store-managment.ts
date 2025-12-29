import { sqliteTable, unique } from 'drizzle-orm/sqlite-core';
import { CountryCode } from '@/types/enums.d';
import {
    bool,
    createdAtUpdatedAt,
    enumToDBEnum
} from '@/db/schema/tables/util';
import { userTable } from '@/db/schema/tables/user-management';

export const storeTable = sqliteTable(
    'store',
    (t) => ({
        id: t.text().notNull().primaryKey().unique(),
        ownerId: t
            .text()
            .notNull()
            .references(() => userTable.id, {
                onDelete: 'cascade',
                onUpdate: 'cascade'
            }),
        title: t.text().notNull(),
        description: t.text().notNull(),
        phone: t.text({ mode: 'text' }).notNull(),
        country: t
            .text({ enum: enumToDBEnum(CountryCode) })
            .$type<CountryCode>()
            .notNull(),
        // --> Permissions
        publicContactInfoEnabled: bool().default(true).notNull(),
        postAdvertisementsEnabled: bool().default(true).notNull(),
        offersEnabled: bool().default(true).notNull(),
        ...createdAtUpdatedAt()
    }),
    (t) => [unique().on(t.ownerId)]
);
export type DBStore = typeof storeTable.$inferSelect;

export const storeReviewTable = sqliteTable('store_review', (t) => ({
    id: t.text().notNull().primaryKey().unique(),
    userId: t
        .text()
        .notNull()
        .references(() => userTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    storeId: t
        .text()
        .notNull()
        .references(() => storeTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    rating: t.integer().notNull(),
    ...createdAtUpdatedAt()
}));
export type DBStoreReview = typeof storeReviewTable.$inferSelect;

export const storeFollowerTable = sqliteTable('store_follower', (t) => ({
    storeId: t
        .text()
        .notNull()
        .references(() => storeTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    userId: t
        .text()
        .notNull()
        .references(() => userTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    ...createdAtUpdatedAt()
}));
export type DBStoreFollower = typeof storeFollowerTable.$inferSelect;
