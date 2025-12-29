import { OpenAPIHono } from '@hono/zod-openapi';
import { StatusCodes } from 'http-status-codes';

type ZodValidationError = {
    path: string[];
    message: string;
};

enum ErrorCodes {
    INPUT_VALIDATION_ERROR = 'input_validation_error'
}

export function getOpenAPIHono() {
    function formatZodError(errors: ZodValidationError[]): string {
        return errors
            .map((issue) => {
                const path =
                    issue.path.length > 0 ? `${issue.path.join('.')}: ` : '';
                return `${path}${issue.message}`;
            })
            .join(',');
    }

    return new OpenAPIHono<{
        Bindings: AppEnv;
        Variables: ContextVariables;
    }>({
        defaultHook: (result, c) => {
            if (!result.success) {
                if (result.error.name === 'ZodError') {
                    const messages = JSON.parse(result.error.message);
                    return c.json(
                        {
                            code: ErrorCodes.INPUT_VALIDATION_ERROR,
                            error: formatZodError([messages[0]])
                        },
                        StatusCodes.BAD_REQUEST
                    );
                }
            }
        }
    });
}
