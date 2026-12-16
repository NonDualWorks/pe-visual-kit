#!/usr/bin/env node
// pe-draw: scene YAML → .excalidraw + .svg (every part wrapped in <g id="name" data-kit="Part.Id">).
//   npx pe-draw scene.yaml [--out dir] [--style sketchy|clean] [--palette kolam|classic] [--no-svg] [--background]
// Runs from any folder; paths are relative to where you run it.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const tsx = require.resolve("tsx/cli");
const draw = fileURLToPath(new URL("../src/scene/draw.ts", import.meta.url));
// npm/npx may switch to the workspace root; INIT_CWD is the folder you ran the command in.
const cwd = process.env.INIT_CWD ?? process.cwd();
const r = spawnSync(process.execPath, [tsx, draw, ...process.argv.slice(2)], { stdio: "inherit", cwd });
process.exit(r.status ?? 1);
