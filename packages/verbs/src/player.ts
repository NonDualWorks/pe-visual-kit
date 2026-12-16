import { gsap } from "gsap";

// A tiny player for lesson pages: play/pause, a scrub slider and the time.
// (The full player with event steps and speeds is lesson 7.)
export function miniPlayer(master: gsap.core.Timeline) {
  const play = document.querySelector<HTMLButtonElement>("#play")!;
  const scrub = document.querySelector<HTMLInputElement>("#scrub")!;
  const time = document.querySelector<HTMLSpanElement>("#time")!;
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
  Object.assign(window, { master, gsap });
}
