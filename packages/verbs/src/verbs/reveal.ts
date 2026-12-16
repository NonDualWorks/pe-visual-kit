import { gsap } from "gsap";
import { part } from "../geometry";

// reveal: any actor that was drawn hidden appears (a queue badge, a manifest, a detail of a deeper zoom level).
// State change: hidden → shown. Its opposite is the same verb with vars, or rollback for things undone.
export function reveal(root: Element, id: string, vars: gsap.TweenVars = {}): gsap.core.Timeline {
  const el = part(root, id, "reveal");
  return gsap.timeline().fromTo(el,
    { autoAlpha: 0, scale: 0.85, transformOrigin: "50% 50%" },
    { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power2.out", ...vars });
}
