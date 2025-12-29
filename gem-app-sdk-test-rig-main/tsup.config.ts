import { defineConfig } from 'tsup';
// import tsPaths from 'esbuild-ts-paths';

export default defineConfig([
    {
        entry: ['src/index.ts'],
        splitting: false,
        sourcemap: false,
        clean: true,
        format: 'esm',
        bundle: true,
        platform: 'node',
        target: 'node22'
    },
    {
        entry: ['src/admin.ts'],
        splitting: false,
        sourcemap: false,
        clean: true,
        format: 'esm',
        bundle: true,
        platform: 'node',
        target: 'node22'
    },
    {
        entry: ['src/seed.ts'],
        splitting: false,
        sourcemap: false,
        clean: true,
        format: 'esm',
        bundle: true,
        platform: 'node',
        target: 'node22'
    },
    {
        entry: ['src/super-admin.ts'],
        splitting: false,
        sourcemap: false,
        clean: true,
        format: 'esm',
        bundle: true,
        platform: 'node',
        target: 'node22'
    }
]);
