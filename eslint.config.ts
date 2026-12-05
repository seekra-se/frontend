import { defineConfig } from 'eslint/config';
import pluginVue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';
import globals from 'globals';

export default defineConfig([
    {
        files: ['**/*.{ts,mts,cts,vue}'],
        extends: [tseslint.configs.recommended],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            'eqeqeq': 'error', // prettier-ignore

            'prefer-const': 'error',
            'no-var': 'error',
            'no-duplicate-imports': 'error',
            'no-import-assign': 'error',

            'prefer-arrow-callback': 'error',
            'require-await': 'warn',
            'no-async-promise-executor': 'error',

            'no-unreachable': 'error',
            'no-constant-condition': 'error',

            'no-debugger': 'error',
            'no-alert': 'error',
            'no-console': 'warn',

            'no-new-object': 'error',
            'no-array-constructor': 'error',
            'no-prototype-builtins': 'error',
            'object-shorthand': 'error',

            'prefer-template': 'error',

            'no-undef': 'off',

            '@typescript-eslint/no-unused-vars': 'error',
            '@typescript-eslint/no-empty-function': 'error',
            '@typescript-eslint/default-param-last': 'error',

            '@typescript-eslint/consistent-type-imports': 'error',
            '@typescript-eslint/no-explicit-any': 'warn',
        },
    },

    pluginVue.configs['flat/essential'],

    {
        files: ['**/*.vue'],
        languageOptions: {
            parser: vueParser,
            parserOptions: {
                parser: tseslint.parser,
                extraFileExtensions: ['.vue'],
            },
        },
        rules: {
            'vue/block-lang': ['error', { script: { lang: 'ts' } }],
        },
    },
]);
