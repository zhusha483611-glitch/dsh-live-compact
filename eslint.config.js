import js from '@eslint/js'
import globals from 'globals'

const sourceFiles = ['**/*.js', '**/*.mjs', '**/*.cjs']

export default [
  {
    ignores: ['node_modules/**', 'test/equivalence/baseline-src/**', 'test/equivalence/work/**'],
  },
  {
    files: sourceFiles,
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_|^RAIL_TOKENS$' }],
      'no-undef': 'off',
      'no-promise-executor-return': 'off',
      'prefer-const': 'off',
      'no-unmodified-loop-condition': 'off',
      'no-unsafe-finally': 'off',
      'no-useless-escape': 'off',
      'no-control-regex': 'off',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-useless-assignment': 'off',
    },
  },
  {
    files: ['test/**/*.mjs'],
    rules: {
      'no-unused-vars': 'off',
    },
  },
]
