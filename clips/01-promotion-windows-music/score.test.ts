// @vitest-environment jsdom
// The score's contract, on clip 01's real timeline: every beat has a cue, every note falls inside the clip,
// and the musical promises in the brief hold (the door theme, the clock, the rollback silence, density by zoom).
import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { build, beats } from "pe-clip-01-promotion-windows";
import { score, spansOf, CUES, type Note } from "./score";

const require = createRequire(import.meta.url);
const clipDir = dirname(require.resolve("pe-clip-01-promotion-windows/package.json"));

function timeline() {
  document.body.innerHTML = readFileSync(join(clipDir, "out/scene.svg"), "utf8");
  const { master } = build(document.querySelector("svg")!);
  const spans = spansOf(master.labels, beats, master.duration());
  return { master, spans, notes: score(spans) };
}
const inBeat = (notes: Note[], s: { start: number; end: number }) => notes.filter((n) => n.at >= s.start && n.at < s.end);
const span = (spans: ReturnType<typeof timeline>["spans"], beat: string) => spans.find((s) => s.beat === beat)!;

it("has a cue for every beat of the clip, and nothing else", () => {
  expect(Object.keys(CUES)).toEqual(beats);
});

it("keeps every note inside the clip, in time order", () => {
  const { master, notes } = timeline();
  expect(notes.length).toBeGreaterThan(100);
  notes.forEach((n, i) => {
    expect(n.at).toBeGreaterThanOrEqual(0);
    expect(n.at).toBeLessThan(master.duration());
    if (i) expect(n.at).toBeGreaterThanOrEqual(notes[i - 1].at);
  });
});

it("plays the door theme rising when the window opens, and falling when it closes", () => {
  const { spans, notes } = timeline();
  const bells = (beat: string) => inBeat(notes, span(spans, beat)).filter((n) => n.voice === "bell").map((n) => n.notes);
  expect(bells("open")).toEqual(["A4", "E5"]);
  expect(bells("missed")).toEqual(["E5", "A4"]);
});

it("ticks the clock under the queue, faster than when the window opens", () => {
  const { spans, notes } = timeline();
  const rate = (beat: string) => { const s = span(spans, beat); return inBeat(notes, s).filter((n) => n.voice === "tick").length / (s.end - s.start); };
  expect(rate("open")).toBeGreaterThan(0);
  expect(rate("queue")).toBeGreaterThan(rate("open") * 1.5);
  expect(rate("batch")).toBe(0);
});

it("drops to silence before the rollback hit", () => {
  const { spans, notes } = timeline();
  const s = span(spans, "rollback");
  const first = inBeat(notes, s)[0];
  expect(first.voice).toBe("hit");
  expect(first.at - s.start).toBeGreaterThanOrEqual(0.5);
});

it("thins to one instrument up close on f05", () => {
  const { spans, notes } = timeline();
  const voices = (beat: string) => new Set(inBeat(notes, span(spans, beat)).map((n) => n.voice));
  expect(voices("expand")).toEqual(new Set(["marimba"]));
  expect(voices("landscape").size).toBeGreaterThanOrEqual(3);
});
