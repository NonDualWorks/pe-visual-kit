// @vitest-environment jsdom
// The reference check: a clip built the intended way meets the clip contract on its own picture.
import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checkClip } from "@nondualworks/pe-verbs";
import { build, beats } from "./clip";

it("hello meets the clip contract", () => {
  document.body.innerHTML = readFileSync(join(import.meta.dirname, "out/scene.svg"), "utf8");
  const result = build(document.querySelector("svg")!);
  expect(() => checkClip(result)).not.toThrow();
  expect(result.beats).toEqual(beats);
});
