// One platform, over the mesh: the timeline. Verbs from pe-verbs acting on out/scene.svg.
// One canvas (story.md): episode 02's copies and their sync, then one baseline, then the call over the mesh.
import { gsap } from "gsap";
import { caption, reveal, hide, focus, frame, type ClipOptions, type ClipResult } from "@nondualworks/pe-verbs";

export const beats = ["copies", "sync", "baseline", "bluegreen", "call", "stage"];

const LANDSCAPE = "landscape";

// Episode 02's state: a platform copy in every domain environment, each synced from QA.
const COPIES = ["copy-pay1", "copy-pay2", "copy-cat1"];
const SYNCS = ["qa-copy-pay1", "qa-copy-pay2", "qa-copy-cat1"];
// Drawn in the scene but hidden until a beat reveals them.
const BASELINE = ["col-baseline"];
const NEXT = ["next-badge"];
const CALLS = ["svc-pay1-bl-platform", "svc-pay2-bl-platform", "svc-cat1-bl-platform", "mesh-badge"];

const LINES: [string, string][] = [
  ["copies", "Episode 02: every domain environment carries its own copy of the platform"],
  ["sync", "Across domains, each copy is synced from QA's certified tag"],
  ["baseline", "One baseline: a full environment, running QA's certified manifest"],
  ["bluegreen", "Blue-green: a deploy lands in green, and goes live once it is ready"],
  ["call", "The copies go. Domains call the platform in the baseline, over the mesh. No sync"],
  ["stage", "One baseline, always up. Episode 04 tests every PR against it"],
];

export function build(root: Element, opts: ClipOptions = {}): ClipResult {
  const svg = (root.closest("svg") ?? root) as SVGSVGElement;
  const el = (id: string) => root.querySelector(`[id="${id}"]`);
  const opening = frame(root, "col-domains", 0.08);

  const master = gsap.timeline({ paused: true });
  master.set([...SYNCS, ...BASELINE, ...NEXT, ...CALLS].map(el), { autoAlpha: 0 }, 0);
  if (opening) master.set(svg, { attr: { viewBox: opening } }, 0);

  master
    .addLabel("copies")
    .add(focus(root, "col-domains"), "copies")

    .addLabel("sync", ">+2.4")
    .add(focus(root, ["col-qa", "col-domains"]), "sync")
    .add(gsap.timeline().add(SYNCS.map((id, i) => reveal(root, id, { delay: i * 0.25 }))), "sync+=0.6")

    .addLabel("baseline", ">+2.4")
    .add(focus(root, LANDSCAPE), "baseline")
    .add(reveal(root, "col-baseline"), "baseline+=0.6")
    // the next-deploy badge sits inside the baseline column: keep it hidden until its beat
    .set(el("next-badge"), { autoAlpha: 0 }, "baseline")

    .addLabel("bluegreen", ">+2.4")
    .add(focus(root, "col-baseline"), "bluegreen")
    .add(reveal(root, "next-badge"), "bluegreen+=0.6")

    .addLabel("call", ">+2.6")
    .add(focus(root, LANDSCAPE), "call")
    .add(gsap.timeline().add([...SYNCS, ...COPIES].map((id) => hide(root, id))), "call+=0.4")
    .add(gsap.timeline().add(CALLS.map((id, i) => reveal(root, id, { delay: i * 0.2 }))), "call+=1")

    .addLabel("stage", ">+2.4")
    .add(focus(root, "col-baseline"), "stage")
    .add(focus(root, LANDSCAPE), "stage+=2.4")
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
