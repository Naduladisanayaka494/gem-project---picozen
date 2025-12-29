import { z } from 'zod';

const _varsSchema = z.object({
    // -----> Sentry ENVs
    // SENTRY_DSN: z.string().nonempty()
    test: z.string().optional() // <-- at least one is required. otherwise it bugs out on Omit
});

export type ValidatedEnvTypes = z.infer<typeof _varsSchema>;
export const envValidatorSchema = _varsSchema;
