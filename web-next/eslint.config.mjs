import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Pages load their data in effects (fetch on mount, poll, refetch on filter change),
      // which React documents as a supported pattern. The compiler rule cannot tell a
      // post-await setState from a synchronous cascade, so it is reported as a warning
      // rather than failing the build.
      "react-hooks/set-state-in-effect": "warn",
      // `_name` marks a value that is deliberately dropped, e.g. `const { secret: _s, ...rest } = row`.
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", destructuredArrayIgnorePattern: "^_" },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
