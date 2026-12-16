import { gsap } from "gsap";
import { part } from "../geometry";

// state: an actor moves from one of its states to another (the window open → closed, CI up → down).
//   state(root, "window", "closed")
//   state(root, "ci", "down")  …  state(root, "ci", "up")
// If the scene drew a variant for that state (<g id="window--closed">), it cross-fades to it.
// Otherwise it uses the built-in look for the state's name below. Any other name fails loudly.
const LOOKS: Record<string, gsap.TweenVars> = {
  open: { autoAlpha: 1, filter: "grayscale(0)" },
  up: { autoAlpha: 1, filter: "grayscale(0)" },
  closed: { autoAlpha: 0.35, filter: "grayscale(1)" },
  down: { autoAlpha: 0.55, filter: "grayscale(1)" },
};

export function state(root: Element, id: string, to: string, vars: gsap.TweenVars = {}): gsap.core.Timeline {
  const el = part(root, id, "state");
  const tl = gsap.timeline();
  const variant = root.querySelector(`[id="${id}--${to}"]`);
  if (variant) {
    return tl.to(el, { autoAlpha: 0, duration: 0.5, ...vars }).to(variant, { autoAlpha: 1, duration: 0.5, ...vars }, "<");
  }
  const look = LOOKS[to];
  if (!look) throw new Error(`state: no variant #${id}--${to} in the picture and no built-in look for "${to}" (${Object.keys(LOOKS).join(", ")})`);
  return tl.to(el, { ...look, duration: 0.6, ease: "power1.inOut", ...vars });
}
