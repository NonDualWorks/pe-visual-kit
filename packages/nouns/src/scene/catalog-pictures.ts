// npm run catalog:pictures → catalog/<part id>.svg and catalog/link.<kind>.svg: one small picture per part
// and per link kind, drawn by the same compose + export as pe-draw (kolam palette, sketchy style), so the
// catalogue shows what a scene will get. Needs Chrome, like pe-draw. Then `npm run catalog` adds them to CATALOG.md.

import { writeFileSync, mkdirSync } from "node:fs";
import * as k from "../kit/index.js";
import { PARTS, LINK_KINDS } from "./catalog.js";
import { compose, Scene } from "./compose.js";
import { exportSvgs } from "./export.js";

k.usePalette("kolam");
const style = k.STYLES.find((s) => s.name === "sketchy") ?? k.STYLES[0];
const doc = (scene: Scene) => {
  const { elements } = compose(scene, style);
  return { type: "excalidraw", version: 2, source: "https://excalidraw.com", elements, appState: { viewBackgroundColor: k.C.canvas, gridSize: null }, files: {} };
};

const jobs: { file: string; scene: Scene }[] = [
  ...PARTS.map((p) => ({ file: `${p.id}.svg`, scene: { nodes: [{ id: "part", is: p.id }] } as Scene })),
  ...Object.keys(LINK_KINDS).map((kind) => ({
    file: `link.${kind}.svg`,
    scene: { layout: "row", nodes: [{ id: "a", is: "Places.Env", view: "compact", label: "a" }, { id: "b", is: "Places.Env", view: "compact", label: "b" }],
             links: [{ from: "a", to: "b", kind, label: null }] } as Scene,
  })),
];

mkdirSync("catalog", { recursive: true });
const svgs = await exportSvgs(jobs.map((j) => doc(j.scene)), { background: true });
jobs.forEach((j, i) => writeFileSync(`catalog/${j.file}`, svgs[i]));
console.log(`catalog/  (${jobs.length} pictures)`);
