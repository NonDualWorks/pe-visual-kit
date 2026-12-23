// Standard environments, composable manifests: the timeline. Verbs from pe-verbs acting on out/scene.svg.
// One canvas (story.md): the one door, then many; step by step how we get there; the cost.
// Built from the verbs the kit has (reveal, hide, state, focus, caption). The `view` verb (Flip),
// to glide clip 01's cards into lanes, can replace the reveals later without changing the beats.
import { gsap } from "gsap";
import { caption, reveal, hide, state, focus, frame, type ClipOptions, type ClipResult } from "@nondualworks/pe-verbs";

export const beats = [
  "recap", "doors",                                        // level 0 · the one door, then many
  "kinds", "split", "cis", "syncs", "resolve", "cd",       // level 1 · step by step
  "cost",                                                  // level 2 · the cost
];

const LANDSCAPE = "landscape";
const BUILD = "zone-build";

// The one door and the shared CI: there at the start, gone from "doors".
const TODAY = ["col-one-door", "old-door", "old-ci", "old-door-old-ci", "old-ci-qa"];
// Drawn in the scene but hidden until a beat reveals them.
const DOORS = ["door-platform", "door-payments"];
const CIS = ["platform-ci", "payments-ci", "door-platform-platform-ci", "door-payments-payments-ci"];
const RESOLVE = [
  "col-resolve", "idx-platform", "idx-payments", "idx-catalog",
  "platform-ci-idx-platform", "payments-ci-idx-payments", "cat1-idx-catalog",
  "idx-platform-manifold", "idx-payments-manifold", "idx-catalog-manifold",
  "manifold", "manifold-manifest", "manifest", "manifest-qa",
];

const LINES: [string, string][] = [
  ["recap", "Today: every environment competes for one door, and one shared CI"],
  ["doors", "Tomorrow: a small door for each CI. Catalog has one environment, so it needs none"],
  ["kinds", "Standard environments first: the same services and the same tests, green means merge"],
  ["split", "Platform services in one lane, application services split into domains"],
  ["cis", "A small CI only where environments share one. Inside, one promotes at a time"],
  ["syncs", "Within a domain, sync from its CI. Across domains, sync the platform from QA"],
  ["resolve", "Each CI keeps an index. Manifold resolves them into one manifest for QA"],
  ["cd", "From QA to prod, nothing changes: one manifest, one tag"],
  ["cost", "The cost: QA is the first place it all runs together. Red? Bisect it piece by piece"],
];

export function build(root: Element, opts: ClipOptions = {}): ClipResult {
  const svg = (root.closest("svg") ?? root) as SVGSVGElement;
  const el = (id: string) => root.querySelector(`[id="${id}"]`);
  const later = [...DOORS, ...CIS, ...RESOLVE].map(el);
  const opening = frame(root, LANDSCAPE, 0.04);

  const master = gsap.timeline({ paused: true });
  master.set(later, { autoAlpha: 0 }, 0);
  if (opening) master.set(svg, { attr: { viewBox: opening } }, 0);

  master
    // ---------- level 0 · the one door, then many ----------
    .addLabel("recap")
    .add(state(root, "old-door", "open"), "recap")

    .addLabel("doors", "recap+=3")
    .add(state(root, "old-door", "closed"), "doors")
    .add(gsap.timeline().add(TODAY.map((id) => hide(root, id))), "doors+=0.6")
    .add(gsap.timeline().add(DOORS.map((id, i) => reveal(root, id, { delay: i * 0.25 }))), "doors+=0.9")

    // ---------- level 1 · step by step ----------
    .addLabel("kinds", ">+2.2")
    .add(focus(root, BUILD), "kinds")

    .addLabel("split", ">+2.6")
    .add(focus(root, ["lane-platform", "lane-payments", "lane-catalog"]), "split")

    .addLabel("cis", ">+2.6")
    .add(gsap.timeline().add(CIS.map((id, i) => reveal(root, id, { delay: i * 0.2 }))), "cis")

    .addLabel("syncs", ">+2.4")
    .add(focus(root, LANDSCAPE), "syncs")

    .addLabel("resolve", ">+2.6")
    .add(gsap.timeline().add(RESOLVE.map((id, i) => reveal(root, id, { delay: i * 0.12 }))), "resolve")

    .addLabel("cd", ">+1.6")
    .add(focus(root, "zone-deploy"), "cd")
    .add(focus(root, LANDSCAPE), "cd+=2.4")

    // ---------- level 2 · the cost ----------
    .addLabel("cost", ">+1")
    .add(state(root, "qa", "down"), "cost+=0.6")
    .add(state(root, "qa", "up"), "cost+=3")
    .to({}, { duration: 1.2 });

  if (opts.captions) {
    const starts = LINES.map(([at]) => master.labels[at]);
    const end = master.duration();
    LINES.forEach(([, text], i) => {
      const next = i + 1 < LINES.length ? starts[i + 1] : end;
      const fade = 0.4;
      master.add(caption(opts.captions!, text, { duration: fade, hold: Math.max(0.5, next - starts[i] - fade) }), starts[i]);
    });
  }

  master.progress(1).progress(0);
  return { master, beats };
}
