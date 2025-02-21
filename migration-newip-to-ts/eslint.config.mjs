// @ts-check

import eslint from '@eslint/js';
import prettierPlugin from 'eslint-plugin-prettier';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    eslint.configs.recommended,

    ...tseslint.configs.recommended,
    {
        plugins: {
            prettier: prettierPlugin,
        },
        rules: {
            'prettier/prettier': [
                'error',
                {
                    endOfLine: 'auto',
                },
            ],
        },
    },

    {
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                browser: true,
                node: true,
                es6: true,
            },
        },
    },

    {
        rules: {
            'no-undef': 'off',
            '@typescript-eslint/no-require-imports': 'off',
            'no-debugger': 'off',
            'no-console': 'off',
            'class-methods-use-this': 'off',
            '@typescript-eslint/no-explicit-any': 'error',
        },
    }
);
