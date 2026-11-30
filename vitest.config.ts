import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    setupFiles: ["tests/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary"],
      include: ["src/**/*.ts", "cli.ts"],
      exclude: ["tests/**", "**/__fixtures__/**"],
      thresholds: {
        statements: 65,
        branches: 58,
        functions: 48,
        lines: 65,
      },
    },
  },
});
