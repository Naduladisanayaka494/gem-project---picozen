import { relations } from 'drizzle-orm';
import {
    gemAdvertTable,
    jewelleryAdvertTable
} from '@/db/schema/tables/advert-management';
import {
    gemAdvertFileTable,
    jewelleryAdvertFileTable
} from '@/db/schema/tables/file-management';

export const gemAdvertFileRelation = relations(
    gemAdvertFileTable,
    ({ one }) => ({
        gemAdvert: one(gemAdvertTable, {
            fields: [gemAdvertFileTable.gemAdvertId],
            references: [gemAdvertTable.id]
        })
    })
);

export const jewelleryAdvertFileRelation = relations(
    jewelleryAdvertFileTable,
    ({ one }) => ({
        jewelleryAdvert: one(jewelleryAdvertTable, {
            fields: [jewelleryAdvertFileTable.jewelleryAdvertId],
            references: [jewelleryAdvertTable.id]
        })
    })
);
