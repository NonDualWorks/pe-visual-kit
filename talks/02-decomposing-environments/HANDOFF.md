# Episode 02 · handoff

Start here in a new session: read this file, then run the assistant-director skill (`~/projects/assistant-director/skills/assistant-director/SKILL.md`) from stage 1 (Story) for episode 02.

**Slides first.** Skip the skill's stage 3 (Draft): no `post.md` for this episode. Run Story → Screenplay → Cinematography → Wrap, as in episode 01; the speaker notes are the transcript. Files stay side by side in this folder: `talk.md`, `slides.md`, `public/`.

## What episode 02 is

The proposal: decomposing environments. Episode 01 ("Current state", `talks/01-promotion-windows/`) ends on the question *"How do we get changes to QA in smaller pieces, more often?"* and the close *"One door. Let's open more."* Episode 02 answers it.

- The proposal itself: `proposal.md` in this folder, exported from the Claude doc [Decomposing environments: the proposal](https://claude.ai/artifact/HcLeZET3Z6hhbvnMhgoyqg). Read it first; it is the source of truth for the content. If the doc changes, re-export it here.
- Main points from it: no choice of tests (green means merge); small CIs per group or domain instead of one door; resolve back into one full manifest before QA (Manifold); the continuous delivery contract stays intact. The main sell: fewer competitors at each door, so the system rewards pushing small changes. The differ is a separate enhancement, not part of this episode.
- Opening idea already agreed: the one big door from episode 01 splits into smaller doors, on the same scene, so it reads as the same picture changing.

- Manifold's design: `manifold-design.md` in this folder, exported from the Claude doc [Manifold: design of the manifest tool](https://claude.ai/artifact/3JQupPhZhaXQdseZaRyFzV) (22 Dec). It is for implementation, not for the slides; the talk uses the same words (Manifold, resolve, index, manifest).

## Where it sits in the series

1. Episode 01 · current state (done, ready to record): the unit of promotion is a whole environment.
2. Episode 02 · decomposition (this one): the unit shrinks to a domain or group.
3. Episode 03 · one platform, over the mesh: domains stop copying the platform and call one baseline (`talks/03-mesh-baseline/`).
4. Episode 04 · PR sandboxes on that baseline: the unit shrinks to one PR (`talks/04-pr-sandboxes/`).
5. Episode 05 · local development against the baseline (Telepresence or mirrord), after the sandbox PoC.
- The release journey (`talks/side-release-journey/release-journey.md`, exported from its [doc](https://claude.ai/artifact/HbGm5CwzAPB7b2bVUh4EqN)) is a side episode, not in this line.

## Read before writing

- `talks/01-promotion-windows/talk.md`: episode 01's brief, the director's raw thinking, and the workflow facts. Reuse the facts, don't re-ask them.
- `talks/01-promotion-windows/slides.md`: the finished deck, as the model for tone, kickers, notes and layouts.
- `LANGUAGE.md`: the shared vocabulary (episode, chapter, clip; continuous delivery, deliberate deployment; intent, certified).
- kolam `packages/slidev-theme/`: `INDEX.md`, `AUTHORING.md`, `example.md` (the slide menu and rules).
- The skill: `~/projects/assistant-director/skills/assistant-director/` (`SKILL.md` and one reference per stage). It moved out of kolam on 20 Dec.

## Facts already settled (from episode 01)

- Audience: the whole company, mixed roles, plus leadership. Shared before the meeting; recorded as one video with chapters. No employer-proprietary material.
- Feature environments: a branch across many repos; the unit of promotion is a whole environment; almost always on (teams across regions).
- Deploy-only order: CI → QA → perf, DB schema compatibility and staging in parallel → UAT → prod.
- Hotfix: syncs from staging's tag, promoted to staging (not prod), then on to UAT and prod by deliberate deployment; backported to main through the promotion window.
- A round is about three hours (window ≥ 1.5 h, then ~1.5 h of CI): at most 8 rounds a day, the same before batching. A round has no limit on what it carries, neither how many environments nor how many services each touches; only a conflict keeps an environment out. More changes mean more conflicts.
- Why tests fail in CI after passing in a feature environment: configuration drift (almost always a feature toggle) and a test skipped because it looked unrelated. Never framed as carelessness.
- Sync from main into every environment is by design, for continuous feedback. Never call it "forced sync" or present pausing it as a fix.
- Why now: AI-assisted development has raised the number of PRs.

## How to work with the director

- He talks mostly by voice: one question at a time, short options, recommended option first.
- Confirm before building anything he proposes; take incremental steps. Go slide by slide, and review the rendered slides at the end of each chapter.
- He commits and pushes himself. The session's shell on his Mac cannot push (no SSH to GitHub); give him the commands.

## Conventions that bit us in episode 01

- Quote every `caption:` and `alt:` in slide frontmatter; a colon inside an unquoted value breaks the slide.
- Marks reach only the slide body text (title included), never frontmatter items or captions, and only the first match.
- Wide pictures go on the full-width `figure` layout. Stills reuse the clip's own cards and zones (`zone: tint`, `header: strong`, `view: compact`), so the animation reads as the same picture coming alive. Colours sparingly; headers in dark ink.
- Links: solid = promote or deploy, dotted `back-merge` = sync. Drop repeated link labels (`label: null`).
- Animated slides use `<PeClip :clip :picture from="<beat>" />` with `clicks:` set to the beats played. Clips invert in dark mode like still figures. After editing a clip or the slide component, hard-reload the browser (Cmd+Shift+R).
- `npm run talk:NN:export` builds the standalone clip players once the deck is final.
