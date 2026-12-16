import { defineConfig } from "vite";
// Top-level await (the stage loads the picture before building the clip) needs a modern target.
export default defineConfig({ build: { target: "esnext" } });
