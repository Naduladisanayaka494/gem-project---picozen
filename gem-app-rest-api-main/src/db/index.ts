import { drizzle } from 'drizzle-orm/d1';

import * as schema from '@/db/schema';

export function getDB(d1: D1Database) {
    return drizzle(d1, {
        schema
    });
}

export type DBInstanceType = ReturnType<typeof getDB>;
