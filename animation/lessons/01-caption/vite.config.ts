import { defineConfig } from "vite";

// The lesson page imports kolam's tokens from the kolam repo next to pe-visual-kit,
// so let the dev server read files there and in the animation folder.
export default defineConfig({
  server: { fs: { allow: ["../..", "../../../../kolam"] } },
  build: { target: "esnext" },
});
