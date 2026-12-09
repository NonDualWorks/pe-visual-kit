// draw: scene description (YAML or JSON) → .excalidraw (+ .svg)
//
//   npm run draw -- scenes/multi-region-eks.yaml
//   npm run draw -- scenes/x.yaml --style clean --palette classic --out ../talks/my-talk/public/figures
//   npm run draw -- scenes/x.yaml --no-svg          # skip the browser export
//   npm run draw -- scenes/x.yaml --background      # paper background baked in (for Substack)
//
// Writes <out>/<name>.excalidraw (editable) and <out>/<name>.svg (scene embedded, fonts embedded),
// then prints what it drew, what's missing from the kit, and any warnings.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { basename, extname, join } from "node:path";
import { parse } from "yaml";
import * as k from "../kit/index.js";
import { compose, Scene } from "./compose.js";
import { exportSvgs } from "./export.js";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--") && !["--style", "--palette", "--out"].includes(args[args.indexOf(a) - 1]));
const opt = (name: string, fallback: string) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : fallback; };
if (!file) { console.error("usage: npm run draw -- <scene.yaml> [--style sketchy|clean] [--palette kolam|classic] [--out dir] [--no-svg] [--background]"); process.exit(1); }

const scene: Scene = parse(readFileSync(file, "utf8"));
const styleName = opt("style", "sketchy");
const style = k.STYLES.find((s) => s.name === styleName) ?? k.STYLES[0];
let palette = opt("palette", "kolam");
if (!k.usePalette(palette)) { console.log(`palette "${palette}" not available, using classic`); palette = "classic"; k.usePalette(palette); }
const out = opt("out", "dist/scenes");
const name = basename(file, extname(file));

const { elements, report } = compose(scene, style);
const doc = { type: "excalidraw", version: 2, source: "https://excalidraw.com", elements, appState: { viewBackgroundColor: k.C.canvas, gridSize: null }, files: {} };
mkdirSync(out, { recursive: true });
const base = join(out, name);
writeFileSync(`${base}.excalidraw`, JSON.stringify(doc, null, 2));
console.log(`${base}.excalidraw  (${style.name}, ${palette}, ${elements.length} elements)`);

if (!args.includes("--no-svg")) {
  const [svg] = await exportSvgs([doc], { background: args.includes("--background") });
  writeFileSync(`${base}.svg`, svg);
  console.log(`${base}.svg`);
}

if (report.missing.length) {
  console.log("\nMissing from the kit (drawn as a dashed placeholder box):");
  for (const m of report.missing) console.log(`  ${m.is}   (node ${m.id})`);
}
if (report.warnings.length) {
  console.log("\nWarnings:");
  for (const w of report.warnings) console.log(`  ${w}`);
}
