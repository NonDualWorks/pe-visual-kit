// hello: the timeline. Verbs from pe-verbs acting on the actors in out/scene.svg, one label per beat.
import { gsap } from "gsap";
import { commit, type ClipResult } from "@nondualworks/pe-verbs";

export const beats = ["first-commit", "second-commit"];

export function build(root: Element): ClipResult {
  const master = gsap.timeline({ paused: true });
  master
    .addLabel("first-commit")
    .add(commit(root, "c1"), "first-commit")
    .addLabel("second-commit", "+=0.6")
    .add(commit(root, "c2"), "second-commit");
  return { master, beats };
}
