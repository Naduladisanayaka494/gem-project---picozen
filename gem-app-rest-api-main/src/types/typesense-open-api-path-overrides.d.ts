import type { paths } from '@/types/typesense-api';

export type TypesenseOverriddenPaths = Omit<
    paths,
    '/collections/{collectionName}/documents'
> & {
    // This is because the actual open api spec is not correct
    '/collections/{collectionName}/documents': {
        post: {
            requestBody: {
                content: {
                    'application/json': Record<
                        string,
                        string | number | boolean
                    >; // 👈 override
                };
            };
            responses: paths['/collections/{collectionName}/documents']['post']['responses'];
        };
    };
};
