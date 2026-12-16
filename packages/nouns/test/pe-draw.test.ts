// Behaviour test for @nondualworks/pe-nouns: exactly what the README's quickstart promises.
//   npx pe-draw examples/quickstart.yaml --out <dir>
//   → <dir>/quickstart.excalidraw and <dir>/quickstart.svg
//   → every actor in the scene is one <g id="<its id>" data-kit="<its catalogue id>">
// Needs Chrome (the SVG comes from Excalidraw's own exporter); set CHROME_PATH if it isn't found.
import { describe, it, expect, beforeAll } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const pkg = fileURLToPath(new URL("..", import.meta.url));
const out = mkdtempSync(join(tmpdir(), "pe-draw-"));
let svg = "";

beforeAll(() => {
  const r = spawnSync(process.execPath, [join(pkg, "bin/pe-draw.mjs"), "examples/quickstart.yaml", "--out", out],
    { cwd: pkg, env: { ...process.env, INIT_CWD: pkg }, encoding: "utf8" });
  if (r.status !== 0) throw new Error(`pe-draw failed:\n${r.stdout}\n${r.stderr}`);
  svg = readFileSync(join(out, "quickstart.svg"), "utf8");
}, 180_000);

describe("pe-draw (scene YAML → picture)", () => {
  it("writes an editable .excalidraw and an .svg", () => {
    expect(existsSync(join(out, "quickstart.excalidraw"))).toBe(true);
    expect(svg.startsWith("<svg")).toBe(true);
  });

  it.each([
    ["main", "Git.Main"],
    ["c1", "Git.Commit"],
    ["c2", "Git.Commit"],
    ["gate", "Control.Gate"],
  ])("wraps actor %s as <g id> with data-kit=%s", (id, kit) => {
    expect(svg).toContain(`<g id="${id}" data-part="${id}" data-kit="${kit}"`);
  });

  it("gives each id exactly once", () => {
    const ids = [...svg.matchAll(/<g id="([^"]+)" data-part=/g)].map((m) => m[1]);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
