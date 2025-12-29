import { relations } from 'drizzle-orm';
import {
    gemAdvertTable,
    jewelleryAdvertTable
} from '@/db/schema/tables/advert-management';
import {
    gemAdvertFileTable,
    jewelleryAdvertFileTable
} from '@/db/schema/tables/file-management';
import { storeTable } from '@/db/schema/tables/store-managment';
import {
    gemOfferTable,
    jewelleryOfferTable
} from '@/db/schema/tables/offer-management';

export const gemAdvertFilesRelation = relations(gemAdvertTable, ({ many }) => ({
    files: many(gemAdvertFileTable)
}));

export const gemAdvertStoreRelation = relations(gemAdvertTable, ({ one }) => ({
    store: one(storeTable, {
        fields: [gemAdvertTable.storeId],
        references: [storeTable.id]
    })
}));

export const jewelleryAdvertFilesRelation = relations(
    jewelleryAdvertTable,
    ({ many }) => ({
        files: many(jewelleryAdvertFileTable)
    })
);

export const jewelleryAdvertStoreRelation = relations(
    jewelleryAdvertTable,
    ({ one }) => ({
        store: one(storeTable, {
            fields: [jewelleryAdvertTable.storeId],
            references: [storeTable.id]
        })
    })
);

export const gemAdvertOffersRelation = relations(
    gemAdvertTable,
    ({ many }) => ({
        offers: many(gemOfferTable)
    })
);

export const jewelleryAdvertOffersRelation = relations(
    jewelleryAdvertTable,
    ({ many }) => ({
        offers: many(jewelleryOfferTable)
    })
);
