const { FlatCompat } = require('@eslint/eslintrc')
const path = require('path')
const { fileURLToPath } = require('url')
const globals = require('globals')
const pluginJs = require('@eslint/js')
const eslintPluginPrettier = require('eslint-plugin-prettier/recommended')
const eslintConfigPrettier = require('eslint-config-prettier')

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

module.exports = [
  // ...compat.extends(),
  { files: ['**/*.{js, mjs, cjs, tx, jsx, tsx}'] },
  {
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion: 2021,
        sourceType: 'commonjs',
      },
      globals: { ...globals.browser, ...globals.node },
    },
  },
  pluginJs.configs.recommended,
  eslintPluginPrettier,
  {
    rules: {
      ...eslintConfigPrettier.rules,
      'prettier/prettier': 'error',
    },
  },
]
