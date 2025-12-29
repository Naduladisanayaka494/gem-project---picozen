import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
    input: 'http://localhost:8787/dev/openapi',
    output: 'src/client',
    plugins: [
        '@hey-api/client-fetch',
        '@hey-api/transformers',
        {
            name: '@hey-api/transformers',
            transformers: []
        }
    ]
});
