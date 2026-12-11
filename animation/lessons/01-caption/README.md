# Lesson 01 · caption

**GSAP ideas:** `gsap.to`, `gsap.from`, `gsap.fromTo`, `gsap.set`; duration and ease.
**Verb you write:** `caption` in `src/verbs/caption.ts`.

## Run it

```
cd animation && npm install && npm run lesson:01
```

You'll see the lesson picture (a release, dev and qa, drawn by the kit from
`excalidraw-kit/scenes/lesson-01-dev-qa.yaml`) and a tiny player. Nothing narrates yet:
`caption` is empty.

## The task

Fill in the TODO in `caption.ts` so each caption fades and rises in, holds, then fades out.

## Done when

- Pressing Play shows the three captions in turn, each fading in and out.
- Dragging the slider **backwards** brings earlier captions back correctly.
- You can say in a sentence what `to`, `from`, `fromTo` and `set` each do.

## Try next

- Change `ease` to `"back.out(2)"`, `"elastic.out(1, 0.5)"`, `"none"` and watch.
- In the console: `master.timeScale(0.5)`, `master.seek(4)`.
- Overlap two captions on purpose (start the second at 2.0) and see the cross-fade.

Docs: https://gsap.com/docs/v3/GSAP/ and the ease visualiser https://gsap.com/docs/v3/Eases
