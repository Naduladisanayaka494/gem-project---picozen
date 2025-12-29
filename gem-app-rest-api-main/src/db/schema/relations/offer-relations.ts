import { relations } from 'drizzle-orm';
import {
    gemAdvertTable,
    jewelleryAdvertTable
} from '@/db/schema/tables/advert-management';
import {
    gemOfferTable,
    jewelleryOfferTable
} from '@/db/schema/tables/offer-management';
import { userTable } from '@/db/schema';

export const gemOfferAdvertRelation = relations(gemOfferTable, ({ one }) => ({
    gemAdvert: one(gemAdvertTable, {
        fields: [gemOfferTable.gemAdvertId],
        references: [gemAdvertTable.id]
    })
}));

export const jewelleryOfferAdvertRelation = relations(
    jewelleryOfferTable,
    ({ one }) => ({
        jewelleryAdvert: one(jewelleryAdvertTable, {
            fields: [jewelleryOfferTable.jewelleryAdvertId],
            references: [jewelleryAdvertTable.id]
        })
    })
);

export const gemOfferUserRelation = relations(gemOfferTable, ({ one }) => ({
    user: one(userTable, {
        fields: [gemOfferTable.ownerId],
        references: [userTable.id]
    })
}));

export const jewelleryOfferUserRelation = relations(
    jewelleryOfferTable,
    ({ one }) => ({
        user: one(userTable, {
            fields: [jewelleryOfferTable.ownerId],
            references: [userTable.id]
        })
    })
);
