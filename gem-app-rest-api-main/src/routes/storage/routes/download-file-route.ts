import { getHonoInstance } from '@/hono';
import { createRoute } from '@hono/zod-openapi';
import { z } from 'zod';
import { ALLOWED_FILE_MIME_TYPES } from '@/routes/storage/constants';
import { _404Describe, _500Describe, OpenAPITags } from '@/openapi';
import { StorageErrorResponseCodes } from '@/routes/storage/error-response-codes';

export function setupDownloadFileRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'get',
        path: '/storage/files/{id}',
        tags: [OpenAPITags.STORAGE],
        operationId: 'downloadFile',
        request: {
            params: z
                .object({
                    id: z.string()
                })
                .strict()
        },
        responses: {
            200: {
                description: 'file content',
                content: {
                    ...ALLOWED_FILE_MIME_TYPES.reduce(
                        (acc, type) => ({
                            ...acc,
                            [type]: {
                                schema: {
                                    type: 'string',
                                    format: 'binary'
                                }
                            }
                        }),
                        {}
                    ),
                    'application/octet-stream': {
                        description: 'when file content type is missing',
                        schema: {
                            type: 'string',
                            format: 'binary'
                        }
                    }
                }
            },
            404: _404Describe,
            500: _500Describe
        }
    });

    app.openapi(spec, async (c) => {
        try {
            const id = c.req.param('id');

            if (!id) {
                return c.text('required id', {
                    status: 400 //bad req
                });
            }

            const object = await c.env.R2_FILES.get(id);
            if (!object) {
                return c.json(
                    {
                        code: StorageErrorResponseCodes.FILE_NOT_FOUND,
                        message: 'file not found'
                    },
                    {
                        status: 404
                    }
                );
            }
            const body = await object.arrayBuffer();

            return new Response(body, {
                headers: {
                    'Content-Type':
                        object.httpMetadata?.contentType ||
                        'application/octet-stream'
                }
            });
        } catch (e) {
            c.env.log
                .withError(e)
                .error('[storage][download]: ', (e as Error).message);
            return c.text('Unknown server error', {
                status: 500
            });
        }
    });
}
