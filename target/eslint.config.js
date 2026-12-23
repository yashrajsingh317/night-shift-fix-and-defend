import sonarjs from "eslint-plugin-sonarjs";
import tsParser from "@typescript-eslint/parser";

export default [
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },
    plugins: {
      sonarjs
    },
    rules: {
      "sonarjs/no-duplicate-string": "error",
      "sonarjs/no-redundant-boolean": "error",
      "sonarjs/no-identical-functions": "error",
      "sonarjs/prefer-immediate-return": "error",
      "sonarjs/no-collapsible-if": "error",
      "sonarjs/no-duplicated-branches": "error",
      "sonarjs/cognitive-complexity": "error",
      "sonarjs/no-small-switch": "error",
      "sonarjs/elseif-without-else": "error",
      "sonarjs/no-inverted-boolean-check": "error",
      "sonarjs/no-redundant-jump": "error",
      "sonarjs/prefer-single-boolean-return": "error"
    }
  }
];
