import { gsap } from "gsap";
import { part } from "../geometry";

// reject: an environment (or its queue entry) is turned away: a short shake, then it stays dimmed.
// State change: ready → rejected.
export function reject(root: Element, id: string, vars: gsap.TweenVars = {}): gsap.core.Timeline {
  const el = part(root, id, "reject");
  return gsap.timeline()
    .to(el, { x: "+=7", duration: 0.05, repeat: 7, yoyo: true, ease: "none" })
    .to(el, { autoAlpha: 0.4, duration: 0.4, ...vars });
}
