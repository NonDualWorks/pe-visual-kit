// One `npm test` at the root runs the behaviour tests of every package and clip.
import { defineConfig } from "vitest/config";
export default defineConfig({
  test: { include: ["packages/*/test/**/*.test.ts", "examples/*/**/*.test.ts"] },
});
