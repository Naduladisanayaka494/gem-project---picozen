import { sqliteTable } from 'drizzle-orm/sqlite-core';
import { UserRole } from '@/types/enums.d';
import { enumToDBEnum, createdAtUpdatedAt } from '@/db/schema/tables/util';

export const userTable = sqliteTable('user', (t) => ({
    id: t.text().primaryKey().unique().notNull(),
    name: t.text().notNull(),
    email: t.text().notNull(),
    role: t
        .text({ enum: enumToDBEnum(UserRole) })
        .$type<UserRole>()
        .notNull(),
    ...createdAtUpdatedAt()
}));
export type DBUser = typeof userTable.$inferSelect;
