import { sqliteTable } from 'drizzle-orm/sqlite-core';
import {
    gemAdvertTable,
    jewelleryAdvertTable
} from '@/db/schema/tables/advert-management';
import { storeTable } from '@/db/schema/tables/store-managment';
import { userTable } from '@/db/schema/tables/user-management';
import { createdAtUpdatedAt, enumToDBEnum } from '@/db/schema/tables/util';
import { AdvertOfferStatus } from '@/types/enums.d';

export const gemOfferTable = sqliteTable('gem_offer', (t) => ({
    gemAdvertId: t
        .text()
        .notNull()
        .references(() => gemAdvertTable.id, {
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
    ownerId: t
        .text()
        .notNull()
        .references(() => userTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    initialOffer: t.real().notNull(),
    counterAmount: t.real(),
    status: t
        .text({
            enum: enumToDBEnum(AdvertOfferStatus)
        })
        .$type<AdvertOfferStatus>()
        .notNull(),
    ...createdAtUpdatedAt()
}));
export type DBGemOffer = typeof gemOfferTable.$inferSelect;

export const jewelleryOfferTable = sqliteTable('jewellery_offer', (t) => ({
    jewelleryAdvertId: t
        .text()
        .notNull()
        .references(() => jewelleryAdvertTable.id, {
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
    ownerId: t
        .text()
        .notNull()
        .references(() => userTable.id, {
            onDelete: 'cascade',
            onUpdate: 'cascade'
        }),
    initialOffer: t.real().notNull(),
    counterAmount: t.real(),
    status: t
        .text({
            enum: enumToDBEnum(AdvertOfferStatus)
        })
        .$type<AdvertOfferStatus>()
        .notNull(),
    ...createdAtUpdatedAt()
}));
export type DBJewelleryOffer = typeof jewelleryOfferTable.$inferSelect;

// export const offersCombinedView = sqliteView('offers_combined').as((db) =>
//     db
//         .select({
//             advertId: gemOfferTable.gemAdvertId,
//             ownerId: gemOfferTable.ownerId,
//             storeId: gemOfferTable.storeId,
//             initialOffer: gemOfferTable.initialOffer,
//             counterAmount: gemOfferTable.counterAmount,
//             status: gemOfferTable.status,
//             createdAt: gemOfferTable.createdAt,
//             updatedAt: gemOfferTable.updatedAt,
//             type: sql`'gem-advert'`.as('type')
//         })
//         .from(gemOfferTable)
//         .unionAll(
//             db
//                 .select({
//                     advertId: jewelleryOfferTable.jewelleryAdvertId,
//                     ownerId: jewelleryOfferTable.ownerId,
//                     storeId: jewelleryOfferTable.storeId,
//                     initialOffer: jewelleryOfferTable.initialOffer,
//                     counterAmount: jewelleryOfferTable.counterAmount,
//                     status: jewelleryOfferTable.status,
//                     createdAt: jewelleryOfferTable.createdAt,
//                     updatedAt: jewelleryOfferTable.updatedAt,
//                     type: sql`'jewellery-advert'`.as('type')
//                 })
//                 .from(jewelleryOfferTable)
//         )
// );
// export type DBOfferCombined = typeof offersCombinedView.$inferSelect;
