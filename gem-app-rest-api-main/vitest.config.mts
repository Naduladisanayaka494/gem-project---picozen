import { defineWorkersConfig } from '@cloudflare/vitest-pool-workers/config';

// To get dirname without node dependencies.
export function getDirname(metaUrl: string) {
    // Returns a "pseudo-directory" string ending with "/"
    const url = new URL(metaUrl);
    const path = url.pathname;
    return path.slice(0, path.lastIndexOf('/') + 1);
}

// to join paths without node dependencies.
function joinPath(...parts: string[]) {
    return parts
        .map((p) => p.replace(/^\/+|\/+$/g, '')) // remove leading/trailing slashes
        .join('/');
}

export default defineWorkersConfig({
    resolve: {
        alias: {
            // remove leading "/" if running on win. might work. :]
            '@': '/' + joinPath(getDirname(import.meta.url), 'src'),
            '@test': '/' + joinPath(getDirname(import.meta.url), 'test')
        }
    },
    test: {
        poolOptions: {
            workers: {
                wrangler: {
                    configPath: './wrangler.jsonc',
                    environment: 'dev' //TODO maybe needs its own env?
                }
            }
        }
    }
});
