import { defineConfig } from "vite";

// The page reads pe-verbs from packages/ (repo root) and kolam's tokens from the kolam repo next to pe-visual-kit,
// so let the dev server read files there and in the animation folder.
export default defineConfig({
  server: { fs: { allow: ["../../..", "../../../../kolam"] } },
  build: { target: "esnext" },
});
