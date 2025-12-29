// used to verify arrays passed into drizzle.batch.
// see: https://github.com/drizzle-team/drizzle-orm/issues/1292
// @ts-expect-error i dont know
export function isTuple<T extends any[]>(array: T): T is [T, ...T[]] {
    return array.length > 0;
}
