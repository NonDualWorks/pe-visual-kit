# @nondualworks/pe-verbs

GSAP verbs that act on the actors of a picture drawn by `@nondualworks/pe-nouns`, plus the clip contract.

## Quickstart

```ts
import { gsap } from "gsap";
import { loadPicture, commit, checkClip } from "@nondualworks/pe-verbs";

// A picture drawn with `npx pe-draw quickstart.yaml`: every actor is <g id="…" data-kit="…">.
const root = await loadPicture("/quickstart.svg", document.querySelector("#stage")!);

// A verb finds its actor by id and returns a timeline. You decide where it goes.
const master = gsap.timeline({ paused: true });
master.addLabel("work").add(commit(root, "c1", { duration: 0.4 }), "work");

// A clip hands a stage { master, beats }: paused, one label per beat.
checkClip({ master, beats: ["work"] });
master.tweenTo("work");   // a stage plays up to a beat, e.g. on a slide click
```

`npm test` at the repo root runs this behaviour against a real picture (`test/verbs.test.ts`).

## Contract

`verb(root, id, vars?) → gsap.core.Timeline`: finds its actor by id (unknown id → throws), takes GSAP's own
option names, never places itself in time, never holds story text. See `AGENTS.md` and `LANGUAGE.md`.
