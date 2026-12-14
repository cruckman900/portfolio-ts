import js from '@eslint/js'
import nextPlugin from '@next/eslint-plugin-next'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    // A standalone ignore entry excludes generated files from every config.
    ignores: [
      '**/node_modules/**',
      '.next/**',
      '.netlify/**',
      '.vercel/**',
      'out/**',
      'build/**',
      'coverage/**',
      'generated/**',
      'next-env.d.ts',
    ],
  },
  {
    files: ['**/*.{ts,tsx,mts}'],
    plugins: { js, '@next/next': nextPlugin },
    extends: ['js/recommended'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        tsconfigRootDir: __dirname, // ✅ Explicit root
      },
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      semi: ['error', 'never'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',
      'react/react-jsx-scope': 'off',
      'eol-last': ['error', 'always'],
      'no-trailing-spaces': ['error', {
        skipBlankLines: true,
        ignoreComments: false,
      }],
      'spaced-comment': ['error', 'always', {
        markers: ['/'],
      }],
      '@typescript-eslint/triple-slash-reference': ['error', {
        lib: 'always',
        path: 'always',
        types: 'always',
      }],
    },
  },
  tseslint.configs.recommended,
])
