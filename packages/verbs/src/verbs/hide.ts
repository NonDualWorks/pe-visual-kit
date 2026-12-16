import { gsap } from "gsap";
import { part } from "../geometry";

// hide: an actor that was shown goes away quietly (detail of a zoom level the camera is leaving).
// State change: shown → hidden. The opposite of reveal.
export function hide(root: Element, id: string, vars: gsap.TweenVars = {}): gsap.core.Timeline {
  const el = part(root, id, "hide");
  return gsap.timeline().to(el, { autoAlpha: 0, duration: 0.4, ease: "power1.in", ...vars });
}
