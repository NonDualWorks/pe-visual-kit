import { gsap } from "gsap";
import { part } from "../geometry";

// rollback: what a promotion brought in is undone: the batch's commits and its manifest shrink away.
//   rollback(root, ["b1", "b2", "manifest"])
// State change: present → gone. (Takes several ids: a rollback undoes a batch, not one thing.)
export function rollback(root: Element, ids: string | string[], vars: gsap.TweenVars = {}): gsap.core.Timeline {
  const els = (Array.isArray(ids) ? ids : [ids]).map((id) => part(root, id, "rollback"));
  return gsap.timeline().to(els, {
    autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.12, ease: "back.in(2)", ...vars,
  });
}
