import { error4xxSchema } from '@/openapi/error-4xx-schema';

export const _401Describe = {
    description: 'unauthorized',
    content: {
        'application/json': {
            schema: error4xxSchema
        }
    }
};
