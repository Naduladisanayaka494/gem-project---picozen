import type { MiddlewareHandler } from 'hono';

/**
 * This validates clerk authentication.
 * not enforced, so unauthenticated requests are allowed.
 * @param c
 * @param next
 */
export const clerkValidate: MiddlewareHandler<{
    Bindings: AppEnv;
    Variables: ContextVariables;
}> = async (c, next) => {
    const { clerkInstance, IS_DEV } = c.env;

    const { isAuthenticated, toAuth } = await clerkInstance.authenticateRequest(
        c.req.raw,
        {
            jwtKey: '',
            publishableKey: IS_DEV
                ? c.env.PLAIN_SECRET_CLERK_PUBLISHABLE_KEY
                : await c.env.SECRET_CLERK_PUBLISHABLE_KEY.get()
        }
    );

    c.set('isAuthenticated', isAuthenticated);
    if (isAuthenticated) {
        const authObj = toAuth();
        c.set('clerkUserId', authObj?.userId);
    }

    await next();
};
