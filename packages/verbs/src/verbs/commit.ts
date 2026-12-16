import { gsap } from "gsap";
import { part } from "../geometry";

// commit: one commit dot pops onto its lane (Git.Commit, any kind: normal, fix, merge).
//   commit(root, "c1")
//   commit(root, "c2", { duration: 0.5, ease: "back.out(3)" })
// State change: absent → present. The clip decides WHEN (position parameter); the verb decides HOW.
export function commit(root: Element, id: string, vars: gsap.TweenVars = {}): gsap.core.Timeline {
  const dot = part(root, id, "commit");
  return gsap.timeline().fromTo(dot,
    { autoAlpha: 0, scale: 0, transformOrigin: "50% 50%" },          // grow from its own centre, not the SVG's corner
    { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2.5)", ...vars });
}

// There is no `fix` verb. A fix is a Git.Commit with kind: fix in the scene: same action
// (a dot appears on a lane), different look (the kit draws it in another colour).
