import { gsap } from "gsap";
import { part, boxOf } from "../geometry";

// travel: an actor moves from where it is to another actor (centre to centre), or back "home".
//   travel(root, "f01", "window")     f01 walks to the door
//   travel(root, "f01", "home")       and back to where the scene drew it
// State change: at A → at B. (A path-following version with MotionPath can come later; same contract.)
export function travel(root: Element, id: string, to: string, vars: gsap.TweenVars = {}): gsap.core.Timeline {
  const el = part(root, id, "travel");
  const tl = gsap.timeline();
  if (to === "home") return tl.to(el, { x: 0, y: 0, duration: 0.8, ease: "power2.inOut", ...vars });
  const target = part(root, to, "travel");
  const a = boxOf([el]), b = boxOf([target]);
  if (!a || !b) return tl;                     // no layout (tests): nothing to measure, nothing to move
  const dx = b.x + b.w / 2 - (a.x + a.w / 2), dy = b.y + b.h / 2 - (a.y + a.h / 2);
  return tl.to(el, { x: dx, y: dy, duration: 0.8, ease: "power2.inOut", ...vars });
}
