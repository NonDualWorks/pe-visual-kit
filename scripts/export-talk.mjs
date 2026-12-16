#!/usr/bin/env node
// Export every animated clip a talk uses, as standalone outputs beside the deck.
//
//   node scripts/export-talk.mjs talks/01-promotion-windows
//   (or: npm run talk:01:export)
//
// It reads the talk's slides.md, finds every clip package the deck imports
// (import * as clip from "pe-clip-…"), and for each one writes:
//
//   <talk>/export/<clip folder>/player/       the clip's own web player, a static site
//                                             (play, pause, scrub, arrow keys per beat)
//   <talk>/export/<clip folder>/picture.svg   the still picture the clip starts from
//
// The build itself belongs to the clip: this script only runs each clip's own
// `build` script with a different output folder, so a clip exports the same way
// on its own (npm run build -w <clip>) as it does from any deck that uses it.
// Run it when the slides are final; the export folder is not committed.

import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const talkArg = process.argv[2];
if (!talkArg) {
  console.error("usage: node scripts/export-talk.mjs <talk folder>, e.g. talks/01-promotion-windows");
  process.exit(1);
}
const talk = resolve(root, talkArg);
const slidesPath = join(talk, "slides.md");
if (!existsSync(slidesPath)) {
  console.error(`no slides.md in ${relative(root, talk)}`);
  process.exit(1);
}

// Every clip package in the workspace, by package name.
const clipsDir = join(root, "clips");
const clips = new Map();
for (const dir of readdirSync(clipsDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const pkgPath = join(clipsDir, dir.name, "package.json");
  if (!existsSync(pkgPath)) continue;
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  clips.set(pkg.name, { name: pkg.name, dir: join(clipsDir, dir.name), pkg });
}

// The clip packages this deck imports, in the order they first appear.
const slides = readFileSync(slidesPath, "utf8");
const used = [];
for (const m of slides.matchAll(/from\s+["']([^"'/]+)(?:\/[^"']*)?["']/g)) {
  const clip = clips.get(m[1]);
  if (clip && !used.includes(clip)) used.push(clip);
}
if (used.length === 0) {
  console.log(`${relative(root, slidesPath)} imports no clips; nothing to export.`);
  process.exit(0);
}

const exportDir = join(talk, "export");
mkdirSync(exportDir, { recursive: true });
const rows = [];

for (const clip of used) {
  const folder = basename(clip.dir);
  const out = join(exportDir, folder);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  if (!clip.pkg.scripts?.build) {
    console.error(`✗ ${clip.name} has no build script; skipped`);
    continue;
  }
  console.log(`→ ${clip.name}: player`);
  execFileSync(
    "npm",
    ["run", "build", "-w", clip.name, "--", "--outDir", join(out, "player"), "--emptyOutDir"],
    { cwd: root, stdio: "inherit" },
  );

  const picture = join(clip.dir, "out", "scene.svg");
  if (existsSync(picture)) cpSync(picture, join(out, "picture.svg"));

  rows.push(`| ${folder} | [player/index.html](${folder}/player/index.html) | [picture.svg](${folder}/picture.svg) |`);
  console.log(`✓ ${clip.name} → ${relative(root, out)}`);
}

writeFileSync(
  join(exportDir, "README.md"),
  [
    `# Exported clips · ${basename(talk)}`,
    "",
    "Made by `scripts/export-talk.mjs` from the clips this deck uses. Each player is a static site:",
    "host the folder anywhere, or open it with any static server (npx serve player).",
    "",
    "| clip | player | still |",
    "| --- | --- | --- |",
    ...rows,
    "",
  ].join("\n"),
);
console.log(`\n${rows.length} clip(s) exported to ${relative(root, exportDir)}`);
