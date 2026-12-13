import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: "./test/servidor.mjs",
    testTimeout: 15_000,
  },
});
