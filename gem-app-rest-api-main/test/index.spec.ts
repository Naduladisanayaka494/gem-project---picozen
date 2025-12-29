import {
    // env,
    // createExecutionContext,
    // waitOnExecutionContext,
    SELF
} from 'cloudflare:test';
import { describe, it, expect } from 'vitest';
// import worker from '../src/index';
import { pathParser } from '@test/util';

// For now, you'll need to do something like this to get a correctly-typed
// `Request` to pass to `worker.fetch()`.
// const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

function advertEndpoints(type: 'gems' | 'jewellery') {
    return [
        `POST   /${type}`,
        `GET    /${type}/var:id`,
        `POST   /${type}/var:id/files`,
        `GET    /${type}/var:id/files`
    ];
}

const ENDPOINTS = [
    'GET    /users/me',
    // -->  Gems
    ...advertEndpoints('gems'),
    // -->  Jewellery
    ...advertEndpoints('jewellery'),
    // -->  Store
    'POST   /stores', //done
    'GET    /stores/var:id', //done
    'POST   /stores/var:id/reviews', //done
    'GET    /stores/var:id/reviews', //done
    'POST   /stores/var:id/files', //done
    'GET    /stores/var:id/files', //done
    'DELETE /stores/var:id/files/var:fileId', //done
    // --> File
    'POST   /storage/upload', //done
    'GET    /storage/download/var:id', //done
    // --> Admin
    // Showing of pending/rejected ads are using typesense
    'PUT    /admin/approvals/gem-adverts/var:advertId', // approve or reject
    ''
];

describe('endpoint existence sanity check', () => {
    for (const endpoint of pathParser(ENDPOINTS)) {
        it(`checking existence --> [${endpoint.method.padEnd(7)}${endpoint.path}]`, async () => {
            const req = new Request('https://example.com' + endpoint.path, {
                method: endpoint.method
            });

            const response = await SELF.fetch(req);
            expect(response.status).not.toBe(404);
            expect(response.status).not.toBeGreaterThanOrEqual(500);
        });
    }
});
