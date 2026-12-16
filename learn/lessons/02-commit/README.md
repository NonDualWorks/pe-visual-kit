# Lesson 02 · commit

**GSAP ideas:** timelines and the **position parameter**: absolute times, `"+=0.6"`, `"<"`, labels; `transformOrigin`.
Docs: https://gsap.com/docs/v3/GSAP/Timeline and the position parameter page linked from it.
**Verb you write:** `commit` in `src/verbs/commit.ts`.

## New since lesson 1

- **Parts have ids.** The picture is drawn by the nouns package from `lesson-02-commits.yaml` in this folder,
  and the export now wraps each part in `<g id="c1" data-kit="Git.Commit">`. Verbs find parts with
  `svg.querySelector("#c1")`, so a redraw doesn't break them.
- **Verbs take plain GSAP vars.** `commit(svg, "c2", { duration: 0.5, ease: "back.out(3)" })`: no new names.

## Run it

```
npm run lesson:02   # from the repo root
```

Before you write anything, the dots are already visible and Play does only the captions.

## The task

1. Read `main.ts` and write down when you expect each line to start. Then fill in `commit`.
2. Check your guesses in the console: `master.getChildren().map(c => c.startTime())`.

## Done when

- Dots are hidden at 0 s and pop in one by one, from their centres.
- Your written start times match `getChildren()`.
- `master.seek("broken")` jumps to the moment c3 breaks.
- Scrubbing backwards hides the dots again.

## Try next

- Change `"+=0.6"` to `"-=0.2"` and watch commits overlap.
- Replace the last `"<"` with `">"` and say what changed.
- Pass `{ ease: "elastic.out(1, 0.4)" }` to one commit.
- c4 is a fix: same verb, different noun kind. Change its `kind` in `lesson-02-commits.yaml` and redraw: `npx pe-draw lesson-02-commits.yaml --out public`.
