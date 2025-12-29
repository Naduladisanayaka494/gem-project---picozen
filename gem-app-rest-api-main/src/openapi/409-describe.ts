import { error4xxSchema } from '@/openapi/error-4xx-schema';
import { z } from 'zod';

export const _409Describe = {
    description: 'conflict',
    content: {
        'application/problem+json': {
            schema: error4xxSchema
        }
    },
    headers: z.object({
        'content-type': z.literal('application/problem+json')
    })
};
