import { sqliteTable } from 'drizzle-orm/sqlite-core';
import { AdvertApprovalStatus } from '@/types/enums.d';
import {
    enumToDBEnum,
    bool,
    createdAtUpdatedAt
} from '@/db/schema/tables/util';
import { storeTable } from '@/db/schema/tables/store-managment';

export const gemAdvertTable = sqliteTable('gem_advert', (t) => ({
    id: t.text().primaryKey().unique().notNull(),
    storeId: t
        .text()
        .notNull()
        .references(() => storeTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    // --> General
    title: t.text().notNull(),
    description: t.text().notNull(),
    price: t.integer().notNull(),
    isFeatured: bool().notNull().default(false),
    // --> Approval Process
    status: t
        .text({ enum: enumToDBEnum(AdvertApprovalStatus) })
        .$type<AdvertApprovalStatus>()
        .default(AdvertApprovalStatus.PENDING)
        .notNull(),
    rejectReason: t.text(),
    ...createdAtUpdatedAt()
}));
export type DBGemAdvert = typeof gemAdvertTable.$inferSelect;

export const jewelleryAdvertTable = sqliteTable('jewellery_advert', (t) => ({
    id: t.text().primaryKey().unique().notNull(),
    storeId: t
        .text()
        .notNull()
        .references(() => storeTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    // --> General
    title: t.text().notNull(),
    description: t.text().notNull(),
    price: t.integer().notNull(),
    isFeatured: bool().notNull().default(false),
    // --> Approval Process
    status: t
        .text({ enum: enumToDBEnum(AdvertApprovalStatus) })
        .$type<AdvertApprovalStatus>()
        .default(AdvertApprovalStatus.PENDING)
        .notNull(),
    rejectReason: t.text(),
    ...createdAtUpdatedAt()
}));
export type DBJewelleryAdvert = typeof jewelleryAdvertTable.$inferSelect;
