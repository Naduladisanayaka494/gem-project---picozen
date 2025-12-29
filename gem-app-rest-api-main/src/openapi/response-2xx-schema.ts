import { z } from 'zod';

export const response2xxSchemaWrapper = (obj: z.ZodObject | z.ZodArray) =>
    z
        .object({
            data: obj instanceof z.ZodArray ? obj : obj.strict()
        })
        .strict();

export const response2xxSchema = z
    .object({
        data: z.looseObject({})
    })
    .strict();
