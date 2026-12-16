import type { gsap } from "gsap";

// The clip contract: what every clip hands to a stage (web player, Slidev slide, recording page, shared URL).
//
//   export const beats = ["open", "queue", …];
//   export function build(root: Element, opts?: { captions?: HTMLElement }): ClipResult
//
// - root: the clip's picture, already in the page (loadPicture). The clip finds its actors by id.
// - captions: an element the stage provides for narration lines; a clip must work without it.
// - master: ONE timeline, paused, holding the whole clip.
// - beats: the story beats in order; each is a label on master, at the moment that beat starts.
//   Stages play one beat per click/key with playBeat(); a clip never knows which stage plays it.
export type ClipResult = { master: gsap.core.Timeline; beats: string[] };
export type ClipOptions = { captions?: HTMLElement };
export type ClipBuild = (root: Element, opts?: ClipOptions) => ClipResult;
export type Clip = { beats: string[]; build: ClipBuild };

/** Throws with a plain message if a clip breaks the contract. Used by tests and by stages at load time. */
export function checkClip({ master, beats }: ClipResult): void {
  if (!master || typeof master.labels !== "object") throw new Error("clip: build() must return { master: a gsap timeline, beats }");
  if (!master.paused()) throw new Error("clip: master must be paused; the stage decides when it plays");
  if (!Array.isArray(beats) || beats.length === 0) throw new Error("clip: beats must list at least one beat");
  const missing = beats.filter((b) => !(b in master.labels));
  if (missing.length) throw new Error(`clip: no label on master for beat(s): ${missing.join(", ")}`);
  const times = beats.map((b) => master.labels[b]);
  if (times.some((t, i) => i > 0 && t < times[i - 1])) throw new Error(`clip: beat labels are out of order: ${beats.join(" → ")}`);
}

/** Where beat n (1-based) ends: the start of the next beat, or the end of the clip. n = 0 is the opening frame. */
export function beatEnd({ master, beats }: ClipResult, n: number): number {
  if (n <= 0) return master.labels[beats[0]] ?? 0;
  return n < beats.length ? master.labels[beats[n]] : master.duration();
}

/** Play forward (or back) to the end of beat n. This is what a click, an arrow key or a slide step does. */
export function playBeat(result: ClipResult, n: number): gsap.core.Tween {
  return result.master.tweenTo(beatEnd(result, n));
}
