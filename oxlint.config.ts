import cloudflare from "@cloudflare/oxlint-config";
import { antipattern, correctness, recommended } from "@effect/tsgo/oxlint-presets";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [cloudflare, recommended, correctness, antipattern],
  env: cloudflare.env,
  ignorePatterns: [...cloudflare.ignorePatterns, "dist/**"],
  options: {
    typeAware: true,
    denyWarnings: true,
    reportUnusedDisableDirectives: "error",
  },
  rules: {
    curly: ["error", "multi-line"],
    "no-nested-ternary": "error",
    "max-depth": ["error", 3],
    "typescript/consistent-type-assertions": ["error", { assertionStyle: "never" }],
    "effecttsgo/missing-concurrency-option": "error",
    "effecttsgo/strict-boolean-expressions": "error",
    "effecttsgo/deterministic-keys": "error",
    "effecttsgo/prefer-schema-tagged-error": "error",
    "effecttsgo/global-json-in-effect": "error",
    "effecttsgo/promise-all-in-effect": "error",
    "effecttsgo/promise-race-in-effect": "error",
    "effecttsgo/global-timers-in-effect": "error",
    "effecttsgo/global-date-in-effect": "error",
    "effecttsgo/extends-native-error": "error",
    "effecttsgo/node-builtin-import": "error",
    "no-restricted-properties": [
      "error",
      {
        object: "Effect",
        property: "catchDefect",
        message: "Use Effect.try or Effect.tryPromise so failures stay typed errors.",
      },
    ],

    // Effect modules and GTKX bindings use namespace exports.
    "import/no-namespace": "off",
    // Helpers inside Effect.gen read best beside the code that uses them.
    "unicorn/consistent-function-scoping": "off",
    // Effect v4 marks reactivity/Atom and @effect/vitest as @stability unstable.
    "effecttsgo/unstable-api-usage": "off",
    // Effect's Service.use / useSync aren't React hooks; UI files re-enable this below.
    "react/rules-of-hooks": "off",
  },
  overrides: [
    {
      files: ["*.config.ts"],
      rules: {
        "effecttsgo/node-builtin-import": "off",
      },
    },
    {
      files: ["src/**/*.tsx"],
      rules: {
        "react/rules-of-hooks": "error",
      },
    },
    {
      files: ["**/*.test.{ts,tsx}", "tests/**"],
      rules: {
        "effecttsgo/strict-effect-provide": "off",
        "effecttsgo/missing-concurrency-option": "off",
        "effecttsgo/node-builtin-import": "off",
      },
    },
  ],
});
