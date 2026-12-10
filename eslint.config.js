import path from 'node:path';

import { includeIgnoreFile } from '@eslint/config-helpers';
import { FlatCompat } from '@eslint/eslintrc';
import { defineConfig } from 'eslint/config';
import {
  configs as airbnbConfigs,
  plugins as airbnbPlugins
} from 'eslint-config-airbnb-extended';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import eslintPluginReact from 'eslint-plugin-react';
import globals from 'globals';

const legacyAdapter = new FlatCompat({ baseDirectory: import.meta.dirname });
const ignoreFilePath = path.join(import.meta.dirname, '.lintignore');
const lintingTargets = {
  config: '*.{js,mjs,cjs}',
  sourceJs: 'src/**/*.{js,mjs,cjs}',
  sourceJsx: 'src/**/*.jsx'
};

const jsOnlyConfig = defineConfig([
  airbnbPlugins.stylistic,
  airbnbPlugins.importX,
  ...airbnbConfigs.base.recommended
]);

const jsxOnlyConfig = defineConfig([
  airbnbPlugins.react,
  airbnbPlugins.reactHooks,
  airbnbPlugins.reactA11y,
  ...airbnbConfigs.react.recommended,
  ...legacyAdapter.extends('plugin:@react-three/recommended'),
  eslintPluginReact.configs.flat['jsx-runtime']
]);

export default defineConfig([
  includeIgnoreFile(ignoreFilePath),

  // Global
  {
    files: Object.values(lintingTargets),
    extends: [jsOnlyConfig],
    languageOptions: {
      // Overrides Airbnb's old ecmaVersion from the base recommended config.
      ecmaVersion: 'latest',
      parserOptions: { ecmaVersion: 'latest' }
    },
    rules: {
      'no-use-before-define': ['error', { functions: false }]
    }
  },

  // Config
  {
    files: [lintingTargets.config],
    languageOptions: { globals: globals.node },
    rules: {
      'import-x/no-extraneous-dependencies': ['error', { devDependencies: true }]
    }
  },

  // Source (general)
  {
    files: [lintingTargets.sourceJs, lintingTargets.sourceJsx],
    languageOptions: {
      globals: {
        ...globals.browser,
        // Compile-time global replacements (see DefinePlugin in Webpack config).
        process: 'readonly'
      }
    }
  },

  // Source (jsx-specific)
  {
    files: [lintingTargets.sourceJsx],
    extends: [jsxOnlyConfig],
    rules: {
      'jsx-a11y/label-has-associated-control': [
        'error',
        {
          assert: 'either'
        }
      ],
      'react/no-unknown-property': ['off'],
      'react/require-default-props': ['error', { functions: 'defaultArguments' }]
    }
  },

  // Prettier (must be last)
  {
    files: Object.values(lintingTargets),
    extends: [eslintPluginPrettierRecommended]
  }
]);
