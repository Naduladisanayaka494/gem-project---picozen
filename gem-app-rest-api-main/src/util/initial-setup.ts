import { dbTables } from '@/db/schema';
import { createClerkClient } from '@clerk/backend';
import { getDB } from '@/db';
import { getLogger } from '@/util/logger';
import type { paths } from '@/types/typesense-api';
import createClient from 'openapi-fetch';
import { TypesenseOverriddenPaths } from '@/types/typesense-open-api-path-overrides';

export async function initialSetup(env: AppEnv) {
    // Logs
    env.log = getLogger(env);

    // Drivers
    const clerkInstance = createClerkClient({
        secretKey: env.IS_DEV
            ? env.PLAIN_SECRET_CLERK_SECRET_KEY
            : await env.SECRET_CLERK_SECRET_KEY.get()
    });

    await env.DB.prepare('PRAGMA foreign_keys = ON;').run();
    const drizzleDB = getDB(env.DB);

    const tsClient = createClient<TypesenseOverriddenPaths>({
        baseUrl: env.TYPESENSE_HOST_URL,
        headers: {
            'X-TYPESENSE-API-KEY': env.IS_DEV
                ? env.PLAIN_SECRET_TYPESENSE_API_KEY
                : await env.SECRET_TYPESENSE_API_KEY.get()
        }
    });

    // Clerk
    env.clerkInstance = clerkInstance;

    // Drizzle
    env.drizzleDB = drizzleDB;
    env.dbTables = dbTables;

    //Typesense

    env.typesenseClient = tsClient;
}
