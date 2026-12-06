// @ts-check
import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import astro from "eslint-plugin-astro";
import { flatConfigs as importX } from "eslint-plugin-import-x";
import jsdoc from "eslint-plugin-jsdoc";
import jsxA11y from "eslint-plugin-jsx-a11y-x";
import reactHooks from "eslint-plugin-react-hooks";
import sonarjs from "eslint-plugin-sonarjs";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", ".astro/", "node_modules/", "playwright-report/", "test-results/", "coverage/"]),
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  importX.recommended,
  importX.typescript,
  { settings: { "import-x/resolver-next": [createTypeScriptImportResolver()] } },
  /** @type {import("eslint").Linter.Config} */ (sonarjs.configs?.["recommended"]),
  {
    rules: {
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "@typescript-eslint/explicit-function-return-type": ["error", { allowExpressions: true }],
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
      // tsconfig strictest (noPropertyAccessFromIndexSignature) requires brackets for index signatures like process.env.
      "@typescript-eslint/dot-notation": ["error", { allowIndexSignaturePropertyAccess: true }],
      "import-x/no-default-export": "error",
      // TypeScript already checks these; with plugin packages they only produce noise.
      "import-x/no-named-as-default": "off",
      "import-x/no-named-as-default-member": "off",
      "import-x/order": [
        "error",
        {
          "newlines-between": "always",
          alphabetize: { order: "asc" },
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
        },
      ],
      // Virtual modules provided by Astro at build time.
      "import-x/no-unresolved": ["error", { ignore: ["^astro:"] }],
      eqeqeq: "error",
      "no-console": "error",
      "prefer-const": "error",
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/**/*.test.{ts,tsx}", "src/test/**"],
    ...jsdoc.configs["flat/recommended-typescript-error"],
    rules: {
      ...jsdoc.configs["flat/recommended-typescript-error"].rules,
      // Component props are documented on their Props type, not repeated per destructured name.
      "jsdoc/require-param": ["error", { checkDestructured: false }],
      "jsdoc/check-param-names": ["error", { checkDestructured: false }],
      "jsdoc/require-jsdoc": [
        "error",
        { publicOnly: true, require: { ArrowFunctionExpression: true, FunctionDeclaration: true } },
      ],
    },
  },
  {
    // Dictionaries: the Messages type documents every text function once.
    files: ["src/i18n/messages/**"],
    rules: { "jsdoc/require-jsdoc": "off" },
  },
  {
    files: ["**/*.tsx"],
    ...eslintReact.configs["strict-type-checked"],
  },
  {
    files: ["**/*.tsx"],
    ...reactHooks.configs.flat["recommended-latest"],
  },
  {
    files: ["**/*.tsx"],
    ...jsxA11y.configs.strict,
  },
  astro.configs["flat/recommended"],
  astro.configs["flat/jsx-a11y-strict"],
  {
    // The Astro parser does not support the project service yet.
    files: ["**/*.astro"],
    languageOptions: { parserOptions: { projectService: false, project: "./tsconfig.json" } },
  },
  {
    // Framework entry points that must export default.
    files: ["*.config.{js,ts}", "src/pages/**", "eslint.config.js"],
    rules: { "import-x/no-default-export": "off" },
  },
  {
    files: ["src/**/*.test.{ts,tsx}", "e2e/**/*.ts"],
    rules: { "sonarjs/no-nested-functions": "off", "@typescript-eslint/no-non-null-assertion": "off" },
  },
  {
    files: ["eslint.config.js"],
    ...tseslint.configs.disableTypeChecked,
  },
);
