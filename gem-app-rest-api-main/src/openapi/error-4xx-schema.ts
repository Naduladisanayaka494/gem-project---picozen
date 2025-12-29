import { z } from 'zod';

// RFC 9457, refer :https://docs.stripe.com/api/errors?utm_source=chatgpt.com
// for in-depth inspiration when making new API.
export const error4xxSchema = z
    .object({
        code: z.string(),
        message: z.string()
    })
    .strict();
