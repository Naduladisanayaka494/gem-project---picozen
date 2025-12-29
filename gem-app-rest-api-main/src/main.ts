import { cors } from 'hono/cors';
import * as Sentry from '@sentry/cloudflare';
import { initialSetup } from '@/util';
import { envValidatorSchema } from '@/validators';
import {
    clerkWebhooksRoute,
    // Dev Only
    setupDevOnlyRoute,
    // Me
    setupMeRoutes,
    // Viewer
    setupViewerRoutes,
    // Seller
    setupSellerRoutes,
    // Storage
    setupStorageRoutes,
    // Admin
    setupAdminRoutes,
    // Super Admin
    setupSuperAdminRoutes
} from '@/routes';
import { getHonoInstance } from '@/hono';

export {
    ClerkUserCreatedWorkflow,
    ClerkUserUpdatedWorkflow,
    ClerkUserDeletedWorkflow
} from '@/workflows/clerk';
export {
    StoreSyncWorkflow,
    GemAdvertSyncWorkflow,
    JewelleryAdvertSyncWorkflow
} from '@/workflows/typesense';

const app = getHonoInstance();

app.onError((err, c) => {
    console.log('onError', err);
    // onError hook to report unhandled exceptions to Sentry.
    if (c.env.IS_DEV) {
        console.error(err);
    }
    Sentry.captureException(err);
    return c.json({ error: 'Internal server error' }, 500);
});

app.use(cors());

// Vars Validation
app.use(async (c, next) => {
    const varsParse = envValidatorSchema.safeParse(c.env);
    if (!varsParse.success) {
        let body = undefined;
        if (c.env.IS_DEV) {
            body = varsParse.error;
            console.log(JSON.stringify(body, null, 2));
        }

        Sentry.captureException(varsParse.error);

        return c.json(body, 503);
    } else {
        c.env = {
            ...c.env,
            ...varsParse.data
        };
        await next();
    }
});

//Init External Drivers & Logger
app.use(async (c, next) => {
    await initialSetup(c.env);
    await next();
});

app.route('/webhooks/clerk', clerkWebhooksRoute);

setupMeRoutes();
setupViewerRoutes();
setupSellerRoutes();
setupStorageRoutes();
setupAdminRoutes();
setupDevOnlyRoute(app);
setupSuperAdminRoutes();

app.get('/health', async (c) => {
    return c.json({
        status: 'ok'
    });
});

const handler: RequiredFetchHandler<Env> = Sentry.withSentry(
    (env: Env) => {
        return {
            dsn: 'https://bcffb48cbfcc24e3b7bdc17311110328@o4509806768619520.ingest.de.sentry.io/4510047925502033',
            release: env.SENTRY_RELEASE,
            // Adds request headers and IP for users, for more info visit:
            // https://docs.sentry.io/platforms/javascript/guides/cloudflare/configuration/options/#sendDefaultPii
            sendDefaultPii: true
        };
    },
    // your existing worker export
    {
        fetch: app.fetch
        // async scheduled(event, _env, _ctx) {
        //     const env = _env as AppEnv;
        // }
    }
) as RequiredFetchHandler<Env>;
export default handler;
