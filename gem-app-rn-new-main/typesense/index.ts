import TypesenseInstantSearchAdapter from 'typesense-instantsearch-adapter';

export const typesenseInstantSearchAdapter = new TypesenseInstantSearchAdapter({
    server: {
        apiKey:
            process.env.EXPO_PUBLIC_TYPESENSE_SEARCH_ONLY_API_KEY || 'api-key',
        nodes: [
            {
                host: process.env.EXPO_PUBLIC_TYPESENSE_HOST || '127.0.0.1',
                port: parseInt(
                    process.env.EXPO_PUBLIC_TYPESENSE_PORT || '8108'
                ),
                path: '', // Optional. Example: If you have your typesense mounted in localhost:8108/typesense, path should be equal to '/typesense'
                protocol: process.env.EXPO_PUBLIC_TYPESENSE_PROTOCOL || 'http'
            }
        ],
        cacheSearchResultsForSeconds: 2 * 60 // Cache search results from server. Defaults to 2 minutes. Set to 0 to disable caching.
    },
    // The following parameters are directly passed to Typesense's search API endpoint.
    //  So you can pass any parameters supported by the search endpoint below.
    //  query_by is required.
    // additionalSearchParameters: {
    //     query_by: 'title'
    // },
    collectionSpecificSearchParameters: {
        'gem-advert': {
            query_by: 'title'
        },
        'jewellery-advert': {
            query_by: 'title'
        },
        stores: {
            query_by: 'title'
        }
    }
});
