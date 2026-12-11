import { gsap } from "gsap";
// kolam's tokens (palette, fonts). Expects the kolam repo next to pe-visual-kit, as on your Mac.
import "../../../../kolam/packages/tokens/dist/tokens.css";
import "./style.css";
import { loadPicture } from "../../src/stage";
import { caption } from "../../src/verbs/caption";

const stage = document.querySelector<HTMLElement>("#stage")!;
const layer = document.querySelector<HTMLElement>("#captions")!;
await loadPicture("/lesson-01-dev-qa.svg", stage);

// The story: three captions placed on one master timeline. This part is given;
// your job is caption() itself. Once it works, play with the times here.
const master = gsap.timeline({ paused: true });
master.add(caption(layer, "A tagged release is ready: product/v5.3.0"), 0.5);
master.add(caption(layer, "It lands in dev first"), 3.5);
master.add(caption(layer, "Next stop: qa"), 6.5);

// A tiny player (the real one comes in lesson 7).
const play = document.querySelector<HTMLButtonElement>("#play")!;
const scrub = document.querySelector<HTMLInputElement>("#scrub")!;
const time = document.querySelector<HTMLSpanElement>("#time")!;
// Sync the controls every frame, so console seeks show up too.
gsap.ticker.add(() => {
  scrub.value = String(master.progress());
  time.textContent = `${master.time().toFixed(1)} s`;
  play.textContent = master.progress() === 1 ? "Replay" : master.paused() ? "Play" : "Pause";
});
play.addEventListener("click", () => {
  if (master.progress() === 1) master.restart();
  else master.paused(!master.paused());
});
scrub.addEventListener("input", () => { master.pause(); master.progress(Number(scrub.value)); });

// Handy in the browser console: master.seek(4), master.timeScale(0.5)
Object.assign(window, { master, gsap });
