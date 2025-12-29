import { integer, customType } from 'drizzle-orm/sqlite-core';

export function enumToDBEnum<T extends Record<string, string>>(
    myEnum: T
): [T[keyof T], ...T[keyof T][]] {
    return Object.values(myEnum) as [T[keyof T], ...T[keyof T][]];
}
export const bool = customType<{
    data: boolean;
    driverData: string;
}>({
    dataType() {
        return 'text';
    },
    toDriver(value: boolean): string {
        return value ? 'true' : 'false';
    },
    fromDriver(value: string): boolean {
        return value === 'true';
    }
});

export function createdAtUpdatedAt() {
    return {
        createdAt: integer({ mode: 'timestamp' })
            .notNull()
            .$defaultFn(() => new Date()),
        updatedAt: integer({ mode: 'timestamp' })
            .notNull()
            .$defaultFn(() => new Date())
            .$onUpdateFn(() => new Date())
    };
}
