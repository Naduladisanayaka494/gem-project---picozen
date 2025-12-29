import { error4xxSchema } from '@/openapi/error-4xx-schema';
import { z } from 'zod';

export const _400Describe = {
    description: 'bad request',
    content: {
        'application/json': {
            schema: error4xxSchema
        }
    }
    // headers: z.object({
    //     'content-type': 'application/problem+json'
    // })
};
