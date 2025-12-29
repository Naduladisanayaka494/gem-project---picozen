import { type AppEnv as _AppEnv } from '@/types/app-env';
import { type ContextVariables as _ContextVariables } from '@/types/app-env';

declare global {
    type AppEnv = _AppEnv;
    type ContextVariables = _ContextVariables;
    /*
     * This is a workaround for a bug in Cloudflare Workers vitest.
     * to make fetch? into -> fetch!.
     * ↓↓↓  ↓↓↓
     */
    type RequiredFetchHandler<Env> = Omit<ExportedHandler<Env>, 'fetch'> & {
        fetch: ExportedHandlerFetchHandler<Env>;
    };
}
export {};
