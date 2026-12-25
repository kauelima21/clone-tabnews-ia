import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["**/*.{test,spec}.{js,jsx,mjs,cjs}", "test/**/*.{js,jsx,mjs,cjs}"],
    extends: [vitest.configs.recommended],
    rules: {
      // Os testes E2E devem usar o servidor Next.js e o PostgreSQL reais.
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: null,
          doMock: null,
          importMock: null,
          mockObject: null,
          fn: null,
          spyOn: null,
          stubGlobal: null,
        },
      ],
    },
  },
  // Desativa regras do ESLint que conflitam com o Prettier.
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
