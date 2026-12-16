// Intent and certified are facets of an environment: the env card shows both tags; the manifest has no released state.
import { it, expect } from "vitest";
import { compose } from "../src/scene/compose";
import * as k from "../src/kit/index";

const texts = (els: any[]) => els.filter((e) => e.type === "text").map((e) => e.text);

it("shows an env's certified and incoming tags on the compact card", () => {
  const { elements } = compose({ nodes: [{ id: "staging", is: "Places.Env", view: "compact", label: "staging", certified: "#5", intent: "#8" }] }, k.STYLES[0]);
  expect(texts(elements)).toEqual(expect.arrayContaining(["certified #5", "deploying #8"]));
});

it("shows both tags as the full card's status line", () => {
  const { elements } = compose({ nodes: [{ id: "staging", is: "Places.Env", label: "staging", certified: "#5", intent: "#8" }] }, k.STYLES[0]);
  expect(texts(elements)).toContain("certified #5 · deploying #8");
});

it("draws a manifest plainly, with no lock for a released state", () => {
  const { elements } = compose({ nodes: [{ id: "m", is: "Artifacts.Manifest", label: "manifest · #5", state: "released" }] }, k.STYLES[0]);
  expect(texts(elements).join(" ")).not.toMatch(/🔒/);
});
