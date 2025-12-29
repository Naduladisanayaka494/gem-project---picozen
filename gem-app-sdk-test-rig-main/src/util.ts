import createClient, { FetchResponse } from 'openapi-fetch';
import console from 'node:console';
import type { paths } from './api-schema';
import fs from 'node:fs';
import axios from 'axios';

export const ROOT_URL = 'http://localhost:8787';

export function printOrThrow<
    T extends Record<string | number, any>,
    Options,
    Media extends `${string}/${string}`
>(
    res: FetchResponse<T, Options, Media>
): asserts res is Extract<FetchResponse<T, Options, Media>, { data: unknown }> {
    if ('error' in res && res.error !== undefined) {
        console.error('Error response:', JSON.stringify(res.error, null, 2));
        throw new Error('Fetch failed');
    }

    console.log('Response Code:', res.response.status);
    console.log(JSON.stringify(res.data, null, 2));
}

export const getClient = (token: string) =>
    createClient<paths>({
        baseUrl: ROOT_URL,
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

export async function uploadImage(
    src: string,
    contentType: string,
    fileName: string,
    token: string
): Promise<string> {
    // const client = getClient(token);
    const content = fs.readFileSync(src);

    const res = await axios.post(`${ROOT_URL}/storage/files`, content, {
        headers: {
            'content-type': contentType,
            'x-file-name': fileName,
            Authorization: `Bearer ${token}`
        }
    });

    return res.data.data.id;
}

export async function downloadImage(url: string): Promise<Buffer> {
    const res = await axios.get(url, {
        responseType: 'arraybuffer'
    });
    return Buffer.from(res.data, 'binary');
}
