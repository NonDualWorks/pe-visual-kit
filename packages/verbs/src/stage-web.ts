import { gsap } from "gsap";
import { loadPicture } from "./stage";
import { checkClip, playBeat, type Clip } from "./clip";

// The web stage: one clip on its own page, to share as a link.
//   → / Space     next beat            ←        previous beat
//   P             play straight through Home     back to the start
//   the scrubber  any moment           speed     0.5× · 1× · 2×
// It only drives the clip's master timeline (tweenTo, seek, timeScale); it never reaches into the clip.
const CSS = `
.pe-stage{display:grid;grid-template-rows:1fr auto;height:100vh;margin:0;font-family:"IBM Plex Sans",system-ui,sans-serif;background:var(--kolam-paper,#f6f1e7);color:#2b2620}
.pe-frame{position:relative;overflow:hidden}
.pe-picture{position:absolute;inset:0}
.pe-picture svg{width:100%;height:100%;display:block}
.pe-captions{position:absolute;left:0;right:0;bottom:4%;display:grid;justify-items:center;pointer-events:none}
.pe-captions .caption{grid-area:1/1;max-width:80%;padding:.5em 1em;border-radius:8px;background:rgba(43,38,32,.88);color:#fbf8f2;font-size:clamp(14px,2.2vw,24px);text-align:center}
.pe-bar{display:flex;gap:.6em;align-items:center;padding:.6em 1em;border-top:1px solid rgba(0,0,0,.1);font-size:14px}
.pe-bar button{font:inherit;padding:.3em .8em;border-radius:6px;border:1px solid rgba(0,0,0,.25);background:#fff;cursor:pointer}
.pe-bar input[type=range]{flex:1}
.pe-beat{min-width:12em;font-variant-numeric:tabular-nums}
`;

export async function webStage(container: HTMLElement, clip: Clip, pictureUrl: string, title = "") {
  if (!document.getElementById("pe-stage-css")) {
    const style = Object.assign(document.createElement("style"), { id: "pe-stage-css", textContent: CSS });
    document.head.append(style);
  }
  container.classList.add("pe-stage");
  container.innerHTML = `
    <div class="pe-frame"><div class="pe-picture"></div><div class="pe-captions"></div></div>
    <div class="pe-bar">
      <button data-act="prev" title="Previous beat (←)">◀</button>
      <button data-act="play" title="Play through (P)">Play</button>
      <button data-act="next" title="Next beat (→ or Space)">▶</button>
      <span class="pe-beat"></span>
      <input type="range" min="0" max="1" step="0.0005" value="0" aria-label="Scrub the clip">
      <span class="pe-time"></span>
      <button data-act="speed" title="Speed">1×</button>
    </div>`;
  const q = <T extends Element>(s: string) => container.querySelector<T>(s)!;
  const svg = await loadPicture(pictureUrl, q<HTMLElement>(".pe-picture"));
  const result = clip.build(svg, { captions: q<HTMLElement>(".pe-captions") });
  checkClip(result);
  const { master, beats } = result;
  if (title) document.title = title;

  let beat = 0;                                         // beats played so far
  const go = (n: number) => { beat = Math.max(0, Math.min(beats.length, n)); playBeat(result, beat); };
  const speeds = [1, 2, 0.5];
  const actions: Record<string, () => void> = {
    next: () => go(beat + 1),
    prev: () => go(beat - 1),
    play: () => (master.isActive() ? master.pause() : master.play()),
    speed: () => { const s = speeds[(speeds.indexOf(master.timeScale()) + 1) % speeds.length]; master.timeScale(s); q<HTMLButtonElement>('[data-act="speed"]').textContent = `${s}×`; },
  };
  container.addEventListener("click", (e) => { const a = (e.target as HTMLElement).dataset?.act; if (a) actions[a](); });
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); actions.next(); }
    else if (e.key === "ArrowLeft") actions.prev();
    else if (e.key === "p" || e.key === "P") actions.play();
    else if (e.key === "Home") { master.pause(0); beat = 0; }
  });
  const scrub = q<HTMLInputElement>('input[type=range]');
  scrub.addEventListener("input", () => { master.pause(); master.progress(Number(scrub.value)); });

  // Keep the controls in step with the timeline, whoever moved it.
  gsap.ticker.add(() => {
    const t = master.time();
    // the beat in progress; paused exactly where a beat ends, that beat (not the next one)
    const current = Math.max(beats.filter((b) => master.labels[b] < t - 1e-3).length, t > 0 ? 1 : 0);
    q(".pe-beat").textContent = current ? `${current}/${beats.length} · ${beats[current - 1]}` : `0/${beats.length}`;
    q(".pe-time").textContent = `${t.toFixed(1)} s`;
    q<HTMLButtonElement>('[data-act="play"]').textContent = master.isActive() ? "Pause" : "Play";
    if (document.activeElement !== scrub) scrub.value = String(master.progress());
  });
  Object.assign(window, { master, beats, gsap });        // handy in DevTools
  return result;
}
