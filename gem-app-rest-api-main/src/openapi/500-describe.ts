import { error5xxSchema } from '@/openapi/error-5xx-schema';

export const _500Describe = {
    description: 'unknown server error',
    content: {
        'application/json': {
            schema: error5xxSchema
        }
    }
};
