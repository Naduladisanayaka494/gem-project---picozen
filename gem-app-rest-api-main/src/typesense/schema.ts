import type { CollectionCreateSchema } from 'typesense/lib/Typesense/Collections';
import { TypesenseCollections } from '@/typesense/collections';

export const storesTypesenseSchema = {
    name: TypesenseCollections.STORES,
    fields: [
        {
            name: 'id',
            type: 'string',
            index: true
        },
        {
            name: 'title',
            type: 'string',
            index: true,
            sort: true
        },
        {
            name: 'description',
            type: 'string',
            index: false
        },
        {
            name: 'country',
            type: 'string',
            facet: true,
            index: true
        },
        {
            name: 'logoImageFileId',
            type: 'string',
            facet: false,
            index: false,
            optional: true
        },
        {
            name: 'bannerImageFileId',
            type: 'string',
            facet: false,
            index: false,
            optional: true
        },
        {
            name: 'rating',
            type: 'int32',
            facet: true,
            index: true,
            optional: false
        },
        {
            name: 'reviewCount',
            type: 'int32',
            facet: true,
            index: true,
            optional: false
        },
        {
            name: 'listedItemsCount',
            type: 'int32',
            facet: true,
            index: true,
            optional: false
        }
    ],
    metadata: {}
} satisfies CollectionCreateSchema;

export const gemAdvertTypesenseSchema = {
    name: TypesenseCollections.GEM_ADVERTS,
    fields: [
        {
            name: 'id',
            type: 'string',
            index: true
        },
        {
            name: 'storeId',
            type: 'string',
            index: true
        },
        {
            name: 'title',
            type: 'string',
            index: true,
            sort: true
        },
        {
            name: 'description',
            type: 'string',
            index: false
        },
        {
            name: 'price',
            type: 'float',
            index: true
        },
        {
            name: 'thumbnailImageFileId',
            type: 'string',
            facet: false,
            index: false,
            optional: true
        }
    ],
    metadata: {}
} satisfies CollectionCreateSchema;
