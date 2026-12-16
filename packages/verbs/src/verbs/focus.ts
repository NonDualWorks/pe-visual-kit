import { gsap } from "gsap";
import { part, boxOf } from "../geometry";

// focus: the camera. Frames one or more actors by tweening the picture's viewBox (the window onto the canvas).
//   focus(root, "col-window")                 zoom in on the window
//   focus(root, ["col-build", "col-ci"])      frame everything from the build envs to CI
// GSAP: a plain tween of the `attr` viewBox (four numbers), with an ease. Coordinates come from getBBox().
export function focus(root: Element, ids: string | string[], vars: gsap.TweenVars & { pad?: number } = {}): gsap.core.Timeline {
  const { pad = 0.06, ...tween } = vars;
  const viewBox = frame(root, ids, pad, "focus");
  const svg = (root.closest("svg") ?? root) as SVGSVGElement;
  const tl = gsap.timeline();
  if (!viewBox) return tl;                      // no layout (tests): nothing to measure
  return tl.to(svg, { attr: { viewBox }, duration: 1.2, ease: "power2.inOut", ...tween });
}

/** The viewBox that frames these actors at the stage's aspect ratio. A clip uses it to set its opening shot. */
export function frame(root: Element, ids: string | string[], pad = 0.06, verb = "frame"): string | null {
  const els = (Array.isArray(ids) ? ids : [ids]).map((id) => part(root, id, verb));
  const svg = (root.closest("svg") ?? root) as SVGSVGElement;
  const b = boxOf(els);
  if (!b) return null;
  const aspect = svg.clientWidth && svg.clientHeight ? svg.clientWidth / svg.clientHeight : 16 / 9;
  let w = b.w * (1 + 2 * pad), h = b.h * (1 + 2 * pad);
  if (w / h < aspect) w = h * aspect; else h = w / aspect;      // match the stage, so nothing is cut off
  return `${b.x + b.w / 2 - w / 2} ${b.y + b.h / 2 - h / 2} ${w} ${h}`;
}
