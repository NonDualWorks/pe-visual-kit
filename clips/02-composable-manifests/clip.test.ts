// @vitest-environment jsdom
// The clip contract, on the clip's own picture: paused master, one label per beat, in order,
// and every actor the timeline names exists in out/scene.svg (verbs throw on a missing id).
import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checkClip } from "@nondualworks/pe-verbs";
import { build, beats } from "./clip";

it("composable-manifests meets the clip contract", () => {
  document.body.innerHTML = readFileSync(join(import.meta.dirname, "out/scene.svg"), "utf8");
  const captions = document.createElement("div");
  const result = build(document.querySelector("svg")!, { captions });
  expect(() => checkClip(result)).not.toThrow();
  expect(result.beats).toEqual(beats);
  expect(beats).toHaveLength(9);
});
