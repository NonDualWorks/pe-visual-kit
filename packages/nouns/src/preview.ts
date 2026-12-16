// Palette preview: every library item, classic beside kolam, each on its own canvas colour.
// Run:  npm run preview   → writes dist/palette-preview.html (open it in a browser)
// It draws clean shapes only (no Excalidraw wobble, approximate text): it is for judging COLOUR, not layout.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { PALETTES, usePalette, C } from "./kit/index.js";

type El = Record<string, any>;
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function dash(e: El) {
  if (e.strokeStyle === "dashed") return ` stroke-dasharray="8 6"`;
  if (e.strokeStyle === "dotted") return ` stroke-dasharray="1.5 5" stroke-linecap="round"`;
  return "";
}

function draw(e: El, byId: Map<string, El>): string {
  const fill = e.backgroundColor && e.backgroundColor !== "transparent" ? e.backgroundColor : "none";
  const st = `stroke="${e.strokeColor}" stroke-width="${e.strokeWidth ?? 2}"${dash(e)} opacity="${(e.opacity ?? 100) / 100}"`;
  const { x, y, width: w, height: h } = e;
  switch (e.type) {
    case "rectangle": {
      const r = e.roundness ? Math.min(32, 0.25 * Math.min(w, h)) : 0;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${st}/>`;
    }
    case "ellipse":
      return `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${fill}" ${st}/>`;
    case "diamond":
      return `<polygon points="${x + w / 2},${y} ${x + w},${y + h / 2} ${x + w / 2},${y + h} ${x},${y + h / 2}" fill="${fill}" ${st}/>`;
    case "line":
    case "arrow": {
      const pts = (e.points as number[][]).map(([px, py]) => `${x + px},${y + py}`).join(" ");
      const head = e.type === "arrow" && e.endArrowhead ? ` marker-end="url(#head-${e.strokeColor.replace("#", "")})"` : "";
      const f = e.polygon ? fill : "none";
      return `<polyline points="${pts}" fill="${f}" ${st}${head}/>`;
    }
    case "text": {
      const lines = String(e.text).split("\n");
      const lh = e.fontSize * (e.lineHeight ?? 1.25);
      let tx = x, anchor = "start";
      const box = e.containerId ? byId.get(e.containerId) : null;
      if (box && e.textAlign === "center") { tx = box.x + box.width / 2; anchor = "middle"; }
      const top = box && e.verticalAlign === "middle" ? box.y + (box.height - lines.length * lh) / 2 : y;
      const mono = [3, 8].includes(e.fontFamily);
      return lines.map((l, i) =>
        `<text x="${tx}" y="${top + lh * i + e.fontSize * 0.95}" font-size="${e.fontSize}" text-anchor="${anchor}" fill="${e.strokeColor}" font-family="${mono ? "ui-monospace, monospace" : "system-ui, sans-serif"}">${esc(l)}</text>`).join("");
    }
  }
  return "";
}

function item(name: string, els: El[], canvas: string) {
  const byId = new Map(els.map((e) => [e.id, e]));
  const xs = els.flatMap((e) => [e.x, e.x + Math.abs(e.width ?? 0)]), ys = els.flatMap((e) => [e.y, e.y + Math.abs(e.height ?? 0)]);
  const [x0, y0, x1, y1] = [Math.min(...xs) - 12, Math.min(...ys) - 12, Math.max(...xs) + 12, Math.max(...ys) + 12];
  const colours = [...new Set(els.map((e) => e.strokeColor))];
  const defs = colours.map((c) => `<marker id="head-${c.replace("#", "")}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10" fill="none" stroke="${c}" stroke-width="1.5"/></marker>`).join("");
  return `<figure style="background:${canvas}"><svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" width="${Math.min(260, x1 - x0)}"><defs>${defs}</defs>${els.map((e) => draw(e, byId)).join("")}</svg><figcaption>${esc(name)}</figcaption></figure>`;
}

const style = process.env.STYLE ?? "clean";
const columns: string[] = [];
for (const palette of Object.keys(PALETTES)) {
  const file = `dist/pe-kit-${style}${palette === "classic" ? "" : `-${palette}`}.excalidrawlib`;
  if (!existsSync(file) || !usePalette(palette)) continue;
  const lib = JSON.parse(readFileSync(file, "utf8"));
  columns.push(`<section><h2>${palette}</h2>${lib.libraryItems.map((it: any) => item(it.name, it.elements, C.canvas)).join("")}</section>`);
}
usePalette("classic");

writeFileSync("dist/palette-preview.html", `<!doctype html><meta charset="utf-8"><title>pe-visual-kit palettes</title>
<style>body{margin:0;font:13px system-ui;background:#ddd}main{display:grid;grid-template-columns:repeat(${columns.length},1fr);gap:16px;padding:16px}
h2{margin:0 0 8px}section{display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}figure{margin:0;padding:8px;border-radius:6px;display:flex;flex-direction:column;align-items:center;gap:4px}
figcaption{font-size:10px;color:#666;max-width:240px;text-align:center}</style>
<main>${columns.join("")}</main>`);
console.log(`dist/palette-preview.html  (${columns.length} palettes, ${style} style)`);
