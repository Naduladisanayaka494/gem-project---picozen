import { getHonoInstance } from '@/hono';
import { createRoute } from '@hono/zod-openapi';
import { clerkEnforced, clerkValidate } from '@/middleware';
import { z } from 'zod';
import {
    ALLOWED_FILE_MIME_TYPES,
    MAX_SIZE_IN_BYTES
} from '@/routes/storage/constants';
import {
    _400Describe,
    _401Describe,
    _500Describe,
    OpenAPITags
} from '@/openapi';
import { v4 as uuidv4 } from 'uuid';
import { StatusCodes } from 'http-status-codes';
import { StorageErrorResponseCodes } from '@/routes/storage/error-response-codes';

export function setupUploadFileRoute() {
    const app = getHonoInstance();

    const spec = createRoute({
        method: 'post',
        path: '/storage/files',
        tags: [OpenAPITags.STORAGE],
        operationId: 'uploadFile',
        middleware: [clerkValidate, clerkEnforced],
        request: {
            headers: z.object({
                'content-length': z
                    .string()
                    .regex(/^\d+$/, 'Content-Length must be a numeric string')
                    .refine((value) => {
                        const x = parseInt(value, 10);
                        if (x <= 0) {
                            return false;
                        }
                        return x <= MAX_SIZE_IN_BYTES;
                    }, 'Content-Length must be greater than 0 and less than 15MB'),
                'content-type': z.enum(ALLOWED_FILE_MIME_TYPES),
                'x-file-name': z.string().optional()
            }),
            body: {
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
                    )
                }
            }
        },
        responses: {
            201: {
                description: 'file uploaded successfully',
                content: {
                    'application/json': {
                        schema: z.object({
                            data: z.object({
                                id: z.string()
                            })
                        })
                    }
                }
            },
            400: _400Describe,
            401: _401Describe,
            500: _500Describe
        }
    });
    app.openapi(spec, async (c) => {
        const { log, drizzleDB, dbTables } = c.env;

        try {
            const contentType = c.req.header('content-type') as string;

            log.info('Reading Buffer...');

            const id = uuidv4();
            const content = await c.req.arrayBuffer();

            if (content.byteLength > MAX_SIZE_IN_BYTES) {
                log.withContext({
                    contentByteLength: content.byteLength
                }).error('Invalid Content Byte Length...');

                return c.json(
                    {
                        code: StorageErrorResponseCodes.FILE_TOO_LARGE,
                        message: 'file too large. greater thant 15mb'
                    },
                    StatusCodes.BAD_REQUEST
                );
            }

            log.withContext({ contentByteLength: content.byteLength }).info(
                'Valid Content Byte Length...'
            );

            log.info('Starting File Upload...');
            await c.env.R2_FILES.put(id, content, {
                httpMetadata: {
                    contentType: contentType
                }
            });

            log.debug('File Upload Complete...');
            log.info('Starting db insert');

            await drizzleDB.insert(dbTables.fileTable).values({
                id: id,
                mimeType: contentType,
                fileName: c.req.header('x-file-name') //optional
            });

            log.debug('DB insert completed');

            return c.json(
                {
                    data: {
                        id: id
                    }
                },
                StatusCodes.CREATED
            );
        } catch (e) {
            log.withError(e).info('File Upload Failed...');

            return c.json(
                {
                    message: 'unknown server error'
                },
                StatusCodes.INTERNAL_SERVER_ERROR
            );
        }
    });
}
