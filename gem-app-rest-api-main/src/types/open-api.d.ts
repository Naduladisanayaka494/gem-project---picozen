import type { OpenAPIV3_1 } from 'openapi-types';

export type OpenAPIResponseEntry<T> = {
    [p: string]: OpenAPIV3_1.ResponseObject & {
        content?: {
            [p: string]: {
                schema?: T;
            };
        };
    };
};
