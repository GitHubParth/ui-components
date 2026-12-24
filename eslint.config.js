import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'docs-dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // A lookup of render functions, not a component module.
    files: ['src/docs/playgrounds.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    // Formik is optional for users of the package, so only its own entry may import it.
    files: ['src/index.ts', 'src/components/**/*.{ts,tsx}'],
    ignores: ['src/components/formik/**'],
    rules: { 'no-restricted-imports': ['error', { patterns: ['formik', '**/formik', '**/formik/**'] }] },
  },
])
