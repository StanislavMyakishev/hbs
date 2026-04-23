import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import importX from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const tsxFiles = ['**/*.{ts,tsx}'];

export default tseslint.config(
  { ignores: ['dist', '.yarn', 'node_modules'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: tsxFiles,
    ...react.configs.flat.recommended,
  },
  {
    files: tsxFiles,
    ...react.configs.flat['jsx-runtime'],
  },
  {
    files: tsxFiles,
    ...jsxA11y.flatConfigs.recommended,
  },
  {
    files: tsxFiles,
    ...reactHooks.configs.flat.recommended,
  },
  {
    files: tsxFiles,
    extends: [...tseslint.configs.recommendedTypeChecked, ...tseslint.configs.stylisticTypeChecked],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.app.json', './tsconfig.node.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      globals: globals.browser,
    },
    plugins: {
      'react-refresh': reactRefresh,
      'import-x': importX,
    },
    rules: {
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'import-x/order': [
        'warn',
        {
          'newlines-between': 'always',
          alphabetize: { order: 'asc' },
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
        },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
      ],
    },
    settings: {
      react: { version: 'detect' },
      'import-x/resolver': { typescript: { alwaysTryTypes: true }, node: true },
    },
  },
  prettier,
);
