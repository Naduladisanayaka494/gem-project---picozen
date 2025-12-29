import type { MiddlewareHandler } from 'hono';
import { UserRole } from '@/types/enums.d';
import { AuthErrorResponseCodes } from '@/middleware/auth/error-response-codes';
export const adminProtected: MiddlewareHandler<{
    Bindings: AppEnv;
    Variables: ContextVariables;
}> = async (c, next) => {
    const isAuthenticated = c.get('isAuthenticated');

    if (isAuthenticated) {
        const clerkUser = await c.env.clerkInstance.users.getUser(
            c.get('clerkUserId')
        );

        console.log('clerkUser', clerkUser.publicMetadata);

        if (clerkUser && clerkUser.publicMetadata.role === UserRole.ADMIN) {
            await next();
        } else {
            return c.json(
                {
                    code: AuthErrorResponseCodes.NOT_PERMITTED,
                    message: 'do not have permissions'
                },
                405
            );
        }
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
