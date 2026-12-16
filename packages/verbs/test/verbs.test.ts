// @vitest-environment jsdom
// Behaviour test for @nondualworks/pe-verbs: the verb contract, run against a real exported picture
// (test/fixtures/quickstart.svg = pe-nouns' examples/quickstart.yaml, drawn with pe-draw).
//
//   verb(root, id, vars?) → gsap.core.Timeline
//   - finds its noun by id; an unknown id fails loudly
//   - returns a timeline and never places itself in time: the clip does, with the position parameter
//   - takes GSAP's own vars (duration, ease, …)
import { describe, it, expect, beforeEach } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gsap } from "gsap";
import { commit, reveal, hide, travel, reject, state, rollback, focus, checkClip, beatEnd } from "@nondualworks/pe-verbs";

const picture = readFileSync(join(import.meta.dirname, "fixtures/quickstart.svg"), "utf8");
let root: Element;
beforeEach(() => {
  document.body.innerHTML = `<div id="stage">${picture}</div>`;
  root = document.querySelector("#stage svg")!;
});

// Every verb that acts on a noun is listed here with an actor from the quickstart picture.
type Verb = (root: Element, id: string, vars?: gsap.TweenVars) => gsap.core.Timeline;
const nounVerbs: { name: string; verb: Verb; id: string }[] = [
  { name: "commit", verb: commit, id: "c1" },
  { name: "reveal", verb: reveal, id: "gate" },
  { name: "hide", verb: hide, id: "gate" },
  { name: "travel", verb: (r, id, v) => travel(r, id, "gate", v), id: "c1" },
  { name: "reject", verb: reject, id: "gate" },
  { name: "state", verb: (r, id, v) => state(r, id, "closed", v), id: "gate" },
  { name: "rollback", verb: (r, id, v) => rollback(r, [id], v), id: "c2" },
  { name: "focus", verb: focus, id: "main" },
];

describe.each(nounVerbs)("verb $name", ({ name, verb, id }) => {
  it("returns a timeline", () => {
    expect(verb(root, id)).toBeInstanceOf(gsap.core.Timeline);
  });

  it("fails loudly on an id that isn't in the picture", () => {
    expect(() => verb(root, "no-such-part")).toThrow(/no-such-part/);
  });

  it("lets the clip place it in time", () => {
    const master = gsap.timeline({ paused: true });
    master.add(verb(root, id), 3);
    expect(master.getChildren(false)[0].startTime()).toBe(3);
  });

  it("lets GSAP vars through", () => {
    if (name === "focus" || name === "travel") return;        // they measure layout, which tests don't have
    expect(verb(root, id, { duration: 0.5 }).duration()).toBeGreaterThanOrEqual(0.5);
  });
});

describe("verb state", () => {
  it("fails loudly on a state it has no variant or look for", () => {
    expect(() => state(root, "gate", "sideways")).toThrow(/sideways/);
  });
});

describe("checkClip (the clip contract)", () => {
  it("accepts a paused master with one label per beat, in order", () => {
    const master = gsap.timeline({ paused: true }).addLabel("a").to({}, { duration: 1 }).addLabel("b");
    expect(() => checkClip({ master, beats: ["a", "b"] })).not.toThrow();
  });
  it("rejects a master that plays by itself", () => {
    expect(() => checkClip({ master: gsap.timeline().addLabel("a"), beats: ["a"] })).toThrow(/paused/);
  });
  it("ends beat n where beat n+1 starts, and the last beat at the end", () => {
    const master = gsap.timeline({ paused: true }).addLabel("a").to({}, { duration: 1 }).addLabel("b").to({}, { duration: 2 });
    expect(beatEnd({ master, beats: ["a", "b"] }, 1)).toBe(1);
    expect(beatEnd({ master, beats: ["a", "b"] }, 2)).toBe(3);
  });
  it("rejects a beat with no label", () => {
    expect(() => checkClip({ master: gsap.timeline({ paused: true }), beats: ["a"] })).toThrow(/no label/);
  });
});
