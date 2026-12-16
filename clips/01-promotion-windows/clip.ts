// Promotion windows: the timeline. Verbs from pe-verbs acting on the actors in out/scene.svg.
// One canvas, three zoom levels (story.md): the landscape, the window, then one environment up close.
// Each beat is a label on master, placed by relation ("after", "with", "at label"); timing is tuned last.
// Narration is added in a second pass, so caption lengths never shift the beats.
import { gsap } from "gsap";
import {
  caption, commit, reveal, hide, travel, reject, state, rollback, focus, frame,
  type ClipOptions, type ClipResult,
} from "@nondualworks/pe-verbs";

export const beats = [
  "goals", "familiar", "landscape",        // level 0 · the landscape
  "open", "queue", "batch", "rollback",    // level 1 · the window
  "expand", "resync", "missed",            // level 2 · one environment
];

// What the camera frames at each level.
const BUILD_ZONE = "col-build";
const LANDSCAPE = "landscape";
const WINDOW = ["col-build", "col-queue", "col-window", "col-ci"];
const UP_CLOSE = "level-2";

// Drawn in the scene but hidden until a beat reveals them.
const DEPLOY_ZONE = ["col-window", "zone-deploy", "col-ci", "col-qa", "col-staging", "col-uat", "col-prod"];
const LINKS = ["ci-qa", "qa-perf", "qa-dbschema", "qa-staging", "staging-uat", "uat-prod", "hf1-staging"];
const LATER = ["col-queue", "q1", "q2", "q3", "b1", "b2", "manifest", "level-2", "f05--expanded", "f05-branch"];

// Narration: [where it starts, the line]. Each line stays up until the next one starts.
const LINES: [string, string][] = [
  ["goals", "Two goals: keep main green, and promote as many features as possible"],
  ["familiar", "You know this: developers on one repo push, pull, retest, push"],
  ["landscape", "Same idea, one level up: the unit is a whole environment"],
  ["landscape+=2.6", "One way into CI: the door. Tags get older to the right; hotfixes go into staging"],
  ["open+=0.6", "The promotion window opens, for at least 1.5 hours"],
  ["queue", "First come, first served. f05 touches orders, just like f01"],
  ["batch", "f01 and f03 land as one batch; e2e passes; manifest tag #8 is produced"],
  ["rollback", "If a test fails only in CI, the whole batch rolls back, and CI is down while it recovers"],
  ["expand+=0.8", "Up close: f05 holds only its product line's services, and its own commits"],
  ["resync", "Main moved on, so f05 pulls, replays its commits, and reruns the full suite"],
  ["missed+=0.6", "Flaky reruns... the door closes. The next window is about three hours away"],
];

export function build(root: Element, opts: ClipOptions = {}): ClipResult {
  const svg = (root.closest("svg") ?? root) as SVGSVGElement;
  const hidden = [...DEPLOY_ZONE, ...LINKS, ...LATER].map((id) => root.querySelector(`[id="${id}"]`));
  const opening = frame(root, BUILD_ZONE, 0.25);

  const master = gsap.timeline({ paused: true });

  // Opening frame, set inside the timeline so scrubbing back to 0 restores it.
  master.set(hidden, { autoAlpha: 0 }, 0);
  if (opening) master.set(svg, { attr: { viewBox: opening } }, 0);

  master
    // ---------- level 0 · the landscape ----------
    .addLabel("goals")
    .addLabel("familiar", "goals+=3.2")
    .addLabel("landscape", "familiar+=3.2")
    .add(focus(root, LANDSCAPE, { duration: 1.6 }), "landscape")
    .add(gsap.timeline().add(DEPLOY_ZONE.map((id, i) => reveal(root, id, { delay: i * 0.18 }))), "landscape+=0.6")
    .add(gsap.timeline().add(LINKS.map((id) => reveal(root, id))), ">-0.3")

    // ---------- level 1 · the window ----------
    .addLabel("open", "+=3.4")
    .add(focus(root, WINDOW), "open")
    .add(reveal(root, "col-queue"), "open+=0.8")

    .addLabel("queue", "+=2.2")
    .add(reveal(root, "q1"), "queue")
    .add(reveal(root, "q2"), "<0.3")
    .add(reveal(root, "q3"), "<0.3")
    .add(reject(root, "q3"), "queue+=1.8")
    .add(reject(root, "f05"), "<")

    .addLabel("batch", ">+0.8")
    .add(travel(root, "f01", "window"), "batch")
    .add(travel(root, "f03", "window"), "<0.2")
    .add(commit(root, "b1"), ">-0.2")
    .add(commit(root, "b2"), "<0.2")
    .add(travel(root, "f01", "home"), "<")
    .add(travel(root, "f03", "home"), "<0.1")
    .add(reveal(root, "manifest"), ">")

    .addLabel("rollback", ">+1.4")
    .add(rollback(root, ["b1", "b2", "manifest"]), "rollback+=0.8")
    .add(state(root, "ci", "down"), "<")
    .add(state(root, "ci", "up"), ">+1.2")
    .add(commit(root, "b1"), "<")                          // the fixed batch lands next time: main moves on
    .add(commit(root, "b2"), "<0.2")
    .add(reveal(root, "manifest"), ">")

    // ---------- level 2 · one environment ----------
    .addLabel("expand", ">+1")
    .add(focus(root, UP_CLOSE), "expand")
    .add(reveal(root, "level-2"), "expand+=0.6")
    .add(reveal(root, "f05--expanded"), "expand+=0.9")
    .add(reveal(root, "f05-branch"), "<0.3")

    .addLabel("resync", ">+2")
    .add(commit(root, "f05-c1"), "resync+=0.6")
    .add(commit(root, "f05-c2"), "<0.35")
    .add(commit(root, "f05-c3"), "<0.35")

    .addLabel("missed", ">+1.8")
    .add(focus(root, WINDOW), "missed")
    .add(state(root, "window", "closed"), "missed+=1.8")
    .add(focus(root, LANDSCAPE), ">+0.8")
    .add(hide(root, "level-2"), "<")
    .to({}, { duration: 1.2 });                            // a beat of stillness at the end

  // Narration, second pass: each line holds until the next one starts.
  if (opts.captions) {
    const starts = LINES.map(([at]) => master.labels[at] ?? positionOf(master, at));
    const end = master.duration();
    LINES.forEach(([, text], i) => {
      const next = i + 1 < LINES.length ? starts[i + 1] : end;
      const fade = 0.4;
      master.add(caption(opts.captions!, text, { duration: fade, hold: Math.max(0.5, next - starts[i] - fade) }), starts[i]);
    });
  }

  master.progress(1).progress(0);   // render the opening sets now, so the paused clip shows its first frame
  return { master, beats };
}

// "label+=n" → seconds. (The labels exist already; captions are placed after the motion.)
function positionOf(tl: gsap.core.Timeline, at: string): number {
  const m = /^([\w-]+)\+=([\d.]+)$/.exec(at);
  if (!m || !(m[1] in tl.labels)) throw new Error(`clip: can't place a caption at "${at}"`);
  return tl.labels[m[1]] + Number(m[2]);
}
