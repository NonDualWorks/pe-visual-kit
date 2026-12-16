// The rename left one name per noun: an old id is unknown, drawn as a stand-in and reported missing.
import { it, expect } from "vitest";
import { compose } from "../src/scene/compose";
import * as k from "../src/kit/index";

it("reports an old id as missing", () => {
  const { report } = compose({ nodes: [{ id: "f03", is: "Places.Env.Card", label: "f03" }] }, k.STYLES[0]);
  expect(report.missing).toEqual([{ id: "f03", is: "Places.Env.Card" }]);
});
