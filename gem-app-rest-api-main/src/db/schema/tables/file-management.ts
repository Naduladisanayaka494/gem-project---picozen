import { primaryKey, sqliteTable } from 'drizzle-orm/sqlite-core';
import {
    // UserFilePurpose,
    StoreFilePurpose,
    AdvertFilePurpose
} from '@/types/enums.d';
import { createdAtUpdatedAt, enumToDBEnum } from '@/db/schema/tables/util';
import {
    gemAdvertTable,
    jewelleryAdvertTable
} from '@/db/schema/tables/advert-management';
import { storeTable } from '@/db/schema/tables/store-managment';

export const fileTable = sqliteTable('file', (t) => ({
    id: t.text().notNull().primaryKey().unique(),
    mimeType: t.text().notNull(),
    fileName: t.text(), //optional
    ...createdAtUpdatedAt()
}));
export type DBFile = typeof fileTable.$inferSelect;

// export const userFileTable = sqliteTable('user_file', (t) => ({
//     key: t.text().notNull().primaryKey().unique(),
//     userId: t.text().notNull(),
//     purpose: t
//         .text({ enum: enumToDBEnum(UserFilePurpose) })
//         .$type<UserFilePurpose>()
//         .notNull()
// }));
// export type DBUserFile = typeof userFileTable.$inferSelect;

export const storeFileTable = sqliteTable(
    'store_file',
    (t) => ({
        fileId: t
            .text()
            .notNull()
            .references(() => fileTable.id),
        storeId: t
            .text()
            .notNull()
            .references(() => storeTable.id),
        purpose: t
            .text({ enum: enumToDBEnum(StoreFilePurpose) })
            .$type<StoreFilePurpose>()
            .notNull(),
        ...createdAtUpdatedAt()
    }),
    (t) => [primaryKey({ columns: [t.fileId, t.storeId, t.purpose] })]
);
export type DBStoreFile = typeof storeFileTable.$inferSelect;

export const gemAdvertFileTable = sqliteTable(
    'gem_advert_file',
    (t) => ({
        fileId: t
            .text()
            .notNull()
            .references(() => fileTable.id, {
                onDelete: 'cascade',
                onUpdate: 'cascade'
            }),
        gemAdvertId: t
            .text()
            .notNull()
            .references(() => gemAdvertTable.id, {
                onDelete: 'cascade',
                onUpdate: 'cascade'
            }),
        purpose: t
            .text({ enum: enumToDBEnum(AdvertFilePurpose) })
            .$type<AdvertFilePurpose>()
            .notNull(),
        ...createdAtUpdatedAt()
    }),
    (t) => [primaryKey({ columns: [t.fileId, t.gemAdvertId, t.purpose] })]
);
export type DBGemAdvertFile = typeof gemAdvertFileTable.$inferSelect;

export const jewelleryAdvertFileTable = sqliteTable(
    'jewellery_advert_file',
    (t) => ({
        fileId: t
            .text()
            .notNull()
            .references(() => fileTable.id, {
                onDelete: 'cascade',
                onUpdate: 'cascade'
            }),
        jewelleryAdvertId: t
            .text()
            .notNull()
            .references(() => jewelleryAdvertTable.id, {
                onDelete: 'cascade',
                onUpdate: 'cascade'
            }),
        purpose: t
            .text({ enum: enumToDBEnum(AdvertFilePurpose) })
            .$type<AdvertFilePurpose>()
            .notNull(),
        ...createdAtUpdatedAt()
    }),
    (t) => [primaryKey({ columns: [t.fileId, t.jewelleryAdvertId, t.purpose] })]
);
export type DBJewelleryAdvertFile =
    typeof jewelleryAdvertFileTable.$inferSelect;
