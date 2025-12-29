import { type ValidatedEnvTypes } from '@/validators/env';
import { type ClerkClient } from '@clerk/backend';
import { type DBInstanceType } from '@/db';
import { dbTables } from '@/db/schema';
// import { UserRole } from '@/types/enums';
import { getLogger } from '@/util';
import createClient from 'openapi-fetch';
import { TypesenseOverriddenPaths } from '@/types/typesense-open-api-path-overrides';

type Custom = {
    // ------- Drivers
    clerkInstance: ClerkClient;
    drizzleDB: DBInstanceType;
    typesenseClient: ReturnType<typeof createClient<TypesenseOverriddenPaths>>;
    log: ReturnType<typeof getLogger>;
    // ------- DB Tables
    dbTables: typeof dbTables;
    // ------- Other & Util
};

// Note: Omit<Env, keyof ValidatedEnvTypes>: Removes any keys from Env that are also present in ValidatedEnvTypes.
export type AppEnv = Custom &
    Omit<ValidatedEnvTypes, keyof Custom> &
    Omit<Env, keyof ValidatedEnvTypes>;

export type ContextVariables = {
    clerkUserId: string;
    isAuthenticated: boolean;
    role: string;
    // role: UserRole;
};
