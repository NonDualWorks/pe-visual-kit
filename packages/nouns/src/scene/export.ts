// SVG export through Excalidraw itself, in a headless browser.
//   - fonts are embedded (Excalifont and friends), so the SVG looks right anywhere
//   - the scene is embedded too: open the SVG in Excalidraw to keep editing it
//   - background off by default: the slide or page supplies the paper
// The exporter bundle is built once into .cache/exporter (about 8 MB, not committed).
// Browser: your installed Google Chrome, or $CHROME_PATH.

import { existsSync, mkdirSync, cpSync, readFileSync } from "node:fs";
import { createServer, Server } from "node:http";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const cache = join(root, ".cache", "exporter");

async function ensureBundle() {
  // Rebuild when the browser-side code changes; index.html is written last, so a half-built cache is rebuilt too.
  const entry = join(root, "src", "scene", "exporter-entry.js");
  const key = (await import("node:crypto")).createHash("sha1").update(readFileSync(entry)).digest("hex");
  const keyFile = join(cache, ".key");
  if (existsSync(join(cache, "index.html")) && existsSync(keyFile) && readFileSync(keyFile, "utf8") === key) return;
  mkdirSync(cache, { recursive: true });
  const { build } = await import("esbuild");
  await build({
    entryPoints: [entry],
    bundle: true, format: "iife", minify: true, outfile: join(cache, "bundle.js"),
    define: { "process.env.NODE_ENV": '"production"' }, logLevel: "error",
  });
  let pkg = dirname(createRequire(import.meta.url).resolve("@excalidraw/excalidraw"));
  while (!existsSync(join(pkg, "package.json"))) pkg = dirname(pkg); // the package hides package.json from exports
  cpSync(join(pkg, "dist", "prod", "fonts"), join(cache, "fonts"), { recursive: true });
  const page = `<!doctype html><meta charset="utf-8"><body><script>window.EXCALIDRAW_ASSET_PATH = location.origin + "/";</script><script src="bundle.js"></script></body>`;
  const fs = await import("node:fs");
  fs.writeFileSync(join(cache, ".key"), key);
  fs.writeFileSync(join(cache, "index.html"), page);
}

function serve(): Promise<{ server: Server; url: string }> {
  const types: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".woff2": "font/woff2", ".ttf": "font/ttf" };
  const server = createServer((req, res) => {
    const path = join(cache, decodeURIComponent((req.url ?? "/").split("?")[0]).replace(/^\/$/, "/index.html"));
    if (!path.startsWith(cache) || !existsSync(path)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(readFileSync(path));
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => {
    const a = server.address();
    ok({ server, url: `http://127.0.0.1:${typeof a === "object" && a ? a.port : 0}/` });
  }));
}

/** Export one or more .excalidraw scenes to SVG strings, in order. Parts get ids (see exporter-entry.js). */
export async function exportSvgs(scenes: any[], opts: { background?: boolean } = {}): Promise<string[]> {
  await ensureBundle();
  const { chromium } = await import("playwright-core");
  const browser = process.env.CHROME_PATH
    ? await chromium.launch({ executablePath: process.env.CHROME_PATH })
    : await chromium.launch({ channel: "chrome" });
  const { server, url } = await serve();
  try {
    const page = await browser.newPage();
    await page.goto(url);
    await page.waitForFunction("window.ready === true", null, { timeout: 30000 });
    const out: string[] = [];
    for (const scene of scenes) {
      const r = await page.evaluate(([sc, bg]) => (window as any).exportScene(sc, { background: bg }), [scene, opts.background ?? false] as const);
      for (const w of r.warnings) console.log(`  warning: ${w}`);
      out.push(r.svg);
    }
    return out;
  } finally {
    await browser.close();
    server.close();
  }
}
