import { defineConfig } from "vitest/config";

process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    globalSetup: "./test/servidor.mjs",
    testTimeout: 15_000,
  },
});
