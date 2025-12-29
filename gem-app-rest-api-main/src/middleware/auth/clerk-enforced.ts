import type { MiddlewareHandler } from 'hono';
import { AuthErrorResponseCodes } from '@/middleware/auth/error-response-codes';

/**
 * This enforces clerk authentication.
 * @param c
 * @param next
 */
export const clerkEnforced: MiddlewareHandler<{
    Bindings: AppEnv;
    Variables: ContextVariables;
}> = async (c, next) => {
    const isAuthenticated = c.get('isAuthenticated');
    if (isAuthenticated) {
        await next();
    } else {
        return c.json(
            {
                code: AuthErrorResponseCodes.AUTHENTICATION_REQUIRED,
                message: 'needs to be logged in'
            },
            401
        );
    }
};
