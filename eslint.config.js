import path from 'node:path';

import { includeIgnoreFile } from '@eslint/config-helpers';
import { defineConfig } from 'eslint/config';
import {
  configs as airbnbConfigs,
  plugins as airbnbPlugins
} from 'eslint-config-airbnb-extended';
import { rules as prettierConfigRules } from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';
import globals from 'globals';

const ignoreFilePath = path.join(import.meta.dirname, '.lintignore');

const lintedPaths = {
  config: '*.{js,mjs,cjs}',
  sourceJs: 'src/**/*.{js,mjs,cjs}',
  sourceJsx: 'src/**/*.jsx'
};

const jsConfig = defineConfig([
  airbnbPlugins.stylistic,
  airbnbPlugins.importX,
  ...airbnbConfigs.base.recommended,
  {
    rules: {
      'no-use-before-define': ['error', { functions: false }]
    }
  }
]);

const jsxConfig = defineConfig([
  airbnbPlugins.react,
  airbnbPlugins.reactHooks,
  airbnbPlugins.reactA11y,
  ...airbnbConfigs.react.recommended,
  {
    name: 'react-three/overrides',
    rules: {
      'react/no-unknown-property': [
        'error',
        {
          ignore: [
            'args',
            'attach',
            'object',
            'dispose',
            'geometry',
            'material',
            'position',
            'rotation',
            'scale',
            'intensity',
            'vertexShader',
            'fragmentShader',
            'uniforms'
          ]
        }
      ]
    }
  }
]);

const prettierConfig = defineConfig([
  // Registers `eslint-plugin-prettier` so Prettier can run as an ESLint rule
  {
    name: 'prettier/plugin/config',
    plugins: {
      prettier: prettierPlugin
    }
  },
  // Disables rules that conflict with Prettier and runs Prettier as a rule
  {
    name: 'prettier/config',
    rules: {
      ...prettierConfigRules,
      'prettier/prettier': 'error'
    }
  }
]);

export default defineConfig([
  includeIgnoreFile(ignoreFilePath),

  // Global options
  {
    files: Object.values(lintedPaths),
    extends: [jsConfig],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest'
      }
    }
  },

  // Source options
  {
    files: [lintedPaths.sourceJs, lintedPaths.sourceJsx],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },

  // Source JSX options
  {
    files: [lintedPaths.sourceJsx],
    extends: [jsxConfig]
  },

  // Config file options
  {
    files: [lintedPaths.config],
    languageOptions: {
      globals: globals.node
    },
    rules: {
      'import-x/no-extraneous-dependencies': ['error', { devDependencies: true }]
    }
  },

  // Prettier overrides (must be last)
  ...prettierConfig
]);
