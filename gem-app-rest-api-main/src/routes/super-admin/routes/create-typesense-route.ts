import { getHonoInstance } from '@/hono';
import { gemAdvertTypesenseSchema, storesTypesenseSchema } from '@/typesense';
import { clerkEnforced, clerkValidate } from '@/middleware';

export function setupCreateTypesenseRoute() {
    const app = getHonoInstance();

    app.post(
        '/utilities/__create_typesense_schemas',
        clerkValidate,
        clerkEnforced,
        async (c) => {
            try {
                const client = c.env.typesenseClient;
                const clerkUser = await c.env.clerkInstance.users.getUser(
                    c.get('clerkUserId')
                );

                if (clerkUser.publicMetadata.role !== 'SUPER_ADMIN') {
                    return c.json(
                        {
                            code: 'permission_denied',
                            message: 'permission denied'
                        },
                        405
                    );
                }

                {
                    const res = await client.POST('/collections', {
                        body: {
                            default_sorting_field: 'title',
                            token_separators: [],
                            enable_nested_fields: false,
                            symbols_to_index: [],
                            ...storesTypesenseSchema,
                            fields: storesTypesenseSchema.fields.map((f) => ({
                                infix: false,
                                token_separators: [],
                                symbols_to_index: [],
                                ...f
                            }))
                        }
                    });

                    if (res.error && res.response.status !== 409) {
                        throw new Error(res.error.message);
                    }
                }

                {
                    const res = await client.POST('/collections', {
                        body: {
                            default_sorting_field: 'title',
                            token_separators: [],
                            enable_nested_fields: false,
                            symbols_to_index: [],
                            ...gemAdvertTypesenseSchema,
                            fields: gemAdvertTypesenseSchema.fields.map(
                                (f) => ({
                                    infix: false,
                                    token_separators: [],
                                    symbols_to_index: [],
                                    ...f
                                })
                            )
                        }
                    });

                    if (res.error && res.response.status !== 409) {
                        throw new Error(res.error.message);
                    }
                }

                return c.json({
                    ok: true
                });
            } catch (e) {
                if (e instanceof Error) {
                    return c.text(e.toString(), 500);
                } else {
                    return c.text('Unknown error:', 500);
                }
            }
        }
    );
}
