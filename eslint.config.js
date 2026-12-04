import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import storybook from "eslint-plugin-storybook";

// Flat-config port of the former .eslintrc.cjs: same plugins, same rules.
export default [
  // Legacy `ignorePatterns`, plus `.storybook`, which eslintrc ignored as a dotfolder.
  { ignores: ["dist", ".storybook"] },
  js.configs.recommended, // "eslint:recommended"
  ...tsPlugin.configs["flat/recommended"], // "plugin:@typescript-eslint/recommended"
  reactHooks.configs["recommended-latest"], // "plugin:react-hooks/recommended"
  ...storybook.configs["flat/recommended"], // "plugin:storybook/recommended"
  {
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2020,
    },
    plugins: { "react-refresh": reactRefresh },
    rules: {
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
];
