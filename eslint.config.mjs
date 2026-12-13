import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tsParser from '@typescript-eslint/parser';

export default [
  { ignores: ['dist/**', '.astro/**', 'qa/**'] },
  { ...js.configs.recommended, files: ['**/*.mjs'],
    languageOptions: { globals: {
      console: 'readonly', process: 'readonly', URL: 'readonly', document: 'readonly',
      window: 'readonly', innerWidth: 'readonly', navigator: 'readonly',
    } },
  },
  ...astro.configs.recommended,
  { files: ['**/*.astro'], languageOptions: { parserOptions: { parser: tsParser } } },
];
