import { gsap } from "gsap";
import "@nondualworks/kolam-tokens/tokens.css";
import "../01-caption/style.css";
import { loadPicture, miniPlayer, caption, commit } from "@nondualworks/pe-verbs";

const stage = document.querySelector<HTMLElement>("#stage")!;
const layer = document.querySelector<HTMLElement>("#captions")!;
const svg = await loadPicture("/lesson-02-commits.svg", stage);

// Parts now have ids: open DevTools → Elements and find <g id="c1" data-kit="Git.Commit">.

// The story. This lesson is about WHEN: each line uses a different kind of position.
// Read the GSAP docs page "Timeline → position parameter", then predict each time before you press Play.
const master = gsap.timeline({ paused: true });
master
  .add(caption(layer, "Work starts on f01"), 0)          // absolute: at 0 s
  .add(commit(svg, "c1"), 1)                             // absolute: at 1 s
  .add(commit(svg, "c2"), "+=0.6")                       // relative: 0.6 s after the timeline's current end
  .add(commit(svg, "c3"), "+=0.6")
  .addLabel("broken", "+=0.4")                           // a named moment
  .add(caption(layer, "c3 broke the build"), "broken")   // at the label
  .add(commit(svg, "c4"), "broken+=1.2")                 // relative to the label (c4 is kind: fix, so it looks different)
  .add(caption(layer, "c4 fixes it"), "<");              // same start as the previous add

miniPlayer(master);
// Try in the console: master.seek("broken"), master.labels
