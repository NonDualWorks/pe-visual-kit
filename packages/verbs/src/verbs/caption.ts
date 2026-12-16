import { gsap } from "gsap";

// caption: show one line of narration over the picture, hold it, then fade it out.
//
//   caption(layer, "A release lands in dev", { hold: 2 })
//
// - layer: the element captions live in (the page gives you #captions).
// - Returns a timeline. The story decides WHEN it plays; this verb only decides HOW.
//
// Rules from the handoff (they matter in lesson 7, when you scrub backwards):
// - Make a NEW element for each caption. Never change an existing element's text.
// - Animate it with tweens only (no .call() that edits text), so scrubbing back undoes it.

export type CaptionOptions = {
  hold?: number;      // seconds fully visible (the only word GSAP doesn't have)
  duration?: number;  // GSAP's duration: seconds to fade in, and again to fade out
  ease?: string;      // GSAP's ease for the fade-in, e.g. "power2.out"
};

export function caption(layer: HTMLElement, text: string, opts: CaptionOptions = {}): gsap.core.Timeline {
  const { hold = 2, duration = 0.4, ease = "power2.out" } = opts;
  const tl = gsap.timeline();

  // TODO (lesson 1): your code goes here.
  // 1. Create a <div class="caption"> with the text, append it to layer.
  const el = document.createElement("div");
  el.className = "caption";
  el.textContent = text;
  layer.append(el);

  // 2. gsap.set it to start invisible (opacity 0) and a little lower (y: 12).
  // gsap.set(el, {opacity: 0, y: 12 })
  // 3. tl.to it: fade in and rise to y 0, over `duration` seconds, with `ease`.
  // tl.to(el, {y: 0, opacity: 1, duration, ease})
  // Try swapping step 2 + 3 for one gsap.fromTo, and notice what changes.
  tl.fromTo(el, {opacity: 0, y: 12}, {y:0, opacity: 1, duration, ease})
  // 4. tl.to it again: fade out, starting `hold` seconds later (hint: the position parameter "+=hold").
  tl.to(el, {opacity: 0, duration, ease: "power2.in"}, `+=${hold}`)

  return tl;
}
