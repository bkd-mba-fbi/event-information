const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  {
    ignores: ["purify.min.js"],
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        DOMPurify: "readonly",
      },
    },
    rules: js.configs.recommended.rules,
  },
  {
    files: ["eslint.config.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: globals.node,
    },
  },
];
