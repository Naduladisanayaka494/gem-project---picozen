import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname
});

const eslintConfig = [
    ...compat.extends('next/core-web-vitals', 'next/typescript'),
    {
        ignores: [
            'node_modules/**',
            '.next/**',
            '.open-next/**',
            'out/**',
            'build/**',
            'next-env.d.ts'
        ]
    },
    // Enforce Capitalized file names under components/
    {
        files: [
            'src/components/**/*.{js,jsx,ts,tsx}',
            'src/app/**/_components/**/*.{js,jsx,ts,tsx}'
        ],
        ignores: ['src/app/api/**/*.{js,jsx,ts,tsx}', '.open-next/**'],
        plugins: {
            unicorn: eslintPluginUnicorn
        },
        rules: {
            'unicorn/filename-case': [
                'error',
                {
                    cases: {
                        pascalCase: true
                    }
                }
            ]
        }
    }
];

export default eslintConfig;
