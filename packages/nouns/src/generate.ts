// pe-visual-kit · Excalidraw library generator
// Run:  npm run build   → writes, for each style (sketchy, clean) and palette (classic, kolam):
//   dist/pe-kit-sketchy.excalidrawlib         dist/pe-kit-clean.excalidrawlib          (classic)
//   dist/pe-kit-sketchy-kolam.excalidrawlib   dist/pe-kit-clean-kolam.excalidrawlib    (kolam)
// Components live in src/kit/ (one file per category); this file only packages them.
// Every palette of a style gets the same shapes, ids and seeds: only the colours differ.

import { mkdirSync, writeFileSync } from "node:fs";
import { STYLES, COMPONENTS, PALETTES, usePalette, paletteSuffix, seedState, setSeedState } from "./kit/index.js";

mkdirSync("dist", { recursive: true });
for (const s of STYLES) {
  const start = seedState();
  let end = start;
  for (const palette of Object.keys(PALETTES)) {
    if (!usePalette(palette)) {
      console.log(`skipped ${palette}: no kolam palette found (see README, "Palettes")`);
      continue;
    }
    setSeedState(start);
    const libraryItems = COMPONENTS.map(([name, build], i) => ({
      id: `pe-kit-${s.name}-${i}`, status: "unpublished", created: 1763150400000, name, elements: build(s),
    }));
    if (palette === "classic") end = seedState();
    const lib = { type: "excalidrawlib", version: 2, source: "https://excalidraw.com", libraryItems };
    const file = `dist/pe-kit-${s.name}${paletteSuffix(palette)}.excalidrawlib`;
    writeFileSync(file, JSON.stringify(lib, null, 2));
    console.log(`${file}  (${libraryItems.length} items)`);
  }
  setSeedState(end); // the next style continues exactly as it always has
}
usePalette("classic");
