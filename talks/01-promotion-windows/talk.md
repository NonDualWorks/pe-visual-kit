# Episode 01 · Promotion windows: how environments reach CI today

## Brief
- Topic: how code gets from a feature environment into CI today, through promotion windows, and what that costs.
- Audience: the company, mixed roles (developers, QA, release managers, product), and leadership.
- They believe today: it is causing problems; there are a lot of delays, because people are constantly rebasing and running tests several times.
- The core problem (director's words): people are in a waiting state more and more of the time. They have a lot of changes, but they wait a lot just to promote one change; they are constantly catching up without promoting, so they hold up too many things in their development environments.
- The two goals (director's words): as many features as possible developed in parallel, in feature environments; and main always green, so it is always releasable (continuous delivery).
- Take-away (final landing): a single door makes everybody constantly catch up with the latest changes instead of promoting them, which delays code reaching QA. (Don't stress business feedback; faster QA feedback follows naturally from reaching QA in smaller chunks, more often.)
- Why now: AI-assisted development has increased the number of PRs, so more changes queue at the same door.
- Format: live and recorded. One episode = one deck = one video if recorded, with chapters marked inside it (like YouTube chapters); share a chapter by its timestamp. Recorded ahead of the meeting so people get up to speed on the current state; the live meeting then covers the proposal (episode 02). Episodes about the current state may later form their own playlist, for people new to the team.
- Ornaments: by default, the platform engineering stacks icon at the bottom right of every slide.
- Length: comprehensive, not short; divided into chapters rather than trimmed.
- Material: the clip 01 animation (`clips/01-promotion-windows`, one click per beat); the doc "Promotion windows: how environments reach CI today". Nothing proprietary to the employer; pipeline screenshots may be added later.

## Raw thinking
From the promotion windows doc and the director's own words in conversation; nothing added.

- Goals: environments that are a full copy of the product, and a controlled way into CI.
- Familiar patterns: like git push and pull, and like a merge queue; the unit is a whole environment.
- Build environments (feature and hotfix) and deploy-only environments (CI, QA, staging, UAT, prod). The only way into CI is the door: the promotion window. Back-ports also go through a feature environment and the door.
- A window is open for at least 1.5 hours, then CI runs for about 1.5 hours: a three-hour round trip, so at most 8 rounds a day (the same before batching). A round has no limit on what it carries, neither how many environments nor how many services each touches; only a conflict keeps an environment out. More changes mean more conflicts, so more environments miss the round.
- First come, first served. A repo-level conflict rejects the later environment; it re-syncs and queues again. Environments without conflicts promote together as a batch.
- Every manifest gets a tag. A release manager picks a certified manifest and deploys it deliberately to the next environment.
- Pain points: the regression suite runs twice; flaky end-to-end tests make teams miss windows; a CI-only failure rolls back the whole batch, with database clean-up, and CI is down meanwhile; product lines drift apart on tags.
- The main catch (director's words): in the development environments people control whether to skip tests; the enforcement layer is only in CI. A diligent team runs all the tests in its development environment and then again in CI, so twice, unnecessarily. If one bad actor in the batch did not run the tests in their development environment and breaks the batch promotion in CI, the entire batch rolls back.
- The hotfix environment is synced to prod's tag and has its own lane straight to prod.
- Feature environments (director's words): a feature environment is a branch across multiple repos, so the unit of promotion is the whole environment. They belong to a feature and stay up while it is built, which is always. They can scale up and down, but with teams spread across regions they are almost always on; and if one is scaled down, the sync happens when the team arrives to start work, which is bad too. Called feature environments, not preview environments: in the industry a preview environment is one per pull request and short-lived.
- Backstory (director's words): the promotion window is not from day one. It was introduced about three years ago. Before that, one environment promoted at a time, with even longer waits, and preview environments were real full copies. Two optimisations came then: promotion windows (environments promote as a batch) and product lines (previews are no longer 100% full copies). Both served very well compared with the system three years ago, but they have aged, and it is time for another proposal. Systems need to evolve continuously, so the current state will be captured again later and a new proposal made.
- Forced sync today: when a change lands in main, every environment gets synced. It is by design, for continuous feedback, not in itself a problem; the pipeline holds the sync while an environment's tests are running. An earlier quick proposal was sync when ready, like the normal local Git workflow; its problem is that feedback arrives late, when you think you are ready to push, so you fall behind.
- Platform services and application services live together in every full copy.
- Why green in a feature environment fails in CI, two reasons, neither carelessness: configuration drift (data, a feature toggle set in the feature environment but not in CI), and a test skipped because it looked unrelated to the service the team touched.
- Deploy-only order: CI → QA → then performance, DB schema compatibility check and staging side by side (in parallel) → UAT → prod.
- Hotfix lane, our nuance: a hotfix environment syncs from staging (its tag), and a hotfix is promoted to staging, not straight to prod. From staging it goes on the usual way: a release manager deploys the tagged manifest deliberately, through UAT to prod. Every hotfix is also backported to main, through the promotion window like any feature environment.

## Outline
Shape: SCQA. Situation (how we build, how changes get into main) → Complication (what it costs) → Question (what the meeting answers). The Answer is the live meeting.
Episode title: Current state. Four chapters, each ending on a landing; every slide's kicker names its chapter. Minutes are estimates until the notes are written.
Pictures: chapter 1 uses still pictures drawn from clip 01's own cards and columns (scenes/git-analogy.yaml, scenes/forced-sync.yaml); chapter 2 brings the same picture to life with the animation clip, so the viewer recognises the scene and only the motion is new. Say "sync", never "forced sync": it is by design, not a problem. Stills are pe-draw exports of the clip's own scene, so they always match.
Landing lines marked (proposed) are drafts for the director to replace with their own words.

1. cover: Current state · How we build, and how changes get into main ✓
2. turn (cold open): Teams have plenty of changes ready. / Most of them are waiting. ✓

### Chapter 1 · Where we build: feature environments  (~3 min)
Someone who already knows how we build can skip to chapter 2.
3. section 1: Where we build: feature environments ✓
4. concept: Build in parallel, keep main releasable (parallel, releasable circled) · Many features at once · Main always green ✓ (was: the two goals: as many features as possible developed in parallel · main (the main line) always green, so it is always releasable (continuous delivery)
5. figure (full width, scenes/zones.yaml): Build and deploy in one place, deploy only in all the others ("only" underlined) · build and deploy: feature envs, hotfix env · deploy only: CI, QA, staging, UAT, prod ✓
6. figure (still): The unit of promotion is a whole environment (circled) · caption: A feature environment works like a branch, across many repos ✓ (was: the Git analogy: the unit of abstraction rises from a branch to a whole environment (the director's existing picture; path TODO)
6b. figure (still, scenes/one-main.yaml): Every feature environment branches from one main · caption: fifty environments, one origin (draft)
7. figure (still, scenes/main-moves.yaml): When main moves, every environment follows · caption: by design: continuous feedback from main (draft; the test-time hold is background only, not presented as a fix). May later merge with 6b into one slide. Was: up to 50 feature environments, each with its own commit lane, beside main; no motion yet
→ land (statement): Many environments in parallel, one main that is always releasable. ✓

### Chapter 2 · Getting into main: the promotion window  (~3 min)
8. section 2: Getting into main: the promotion window ✓
8a. compare: Three years ago, we fixed this once ✓ (was: three years ago: one environment promoted at a time and feature environments were real full copies; then promotion windows and product lines arrived. Both served very well; both have aged. (Don't give the impression the system was like this from its conception.)
9. default: Many are ready, one main: who goes in? ✓ (was: many environments are ready at once and can conflict: who goes into CI? A process: our custom merge queue, with whole environments as the unit
10. figure (animated clip 01, from the landscape beat; clicks: open → queue → batch): the same picture from slide 7 comes alive: the window opens, first come first served, a repo conflict turns the later environment away, the batch lands
11. default: the numbers: a window is open at least 1.5 h, then about 1.5 h of CI: a three-hour round trip, at most 8 manifests a day
12. default: manifests and tags: every promotion produces a tagged manifest; a release manager picks a certified one and deploys it deliberately to the next environment
13. figure-note: the hotfix lane: synced to prod's tag, straight to prod
→ land (statement, proposed): Eight manifests a day is the ceiling for everyone.

### Chapter 3 · When it goes wrong  (~3 min)
14. section 3: When it goes wrong
15. figure (animated clip 01, clicks: rollback → expand → resync → missed): a CI-only failure rolls back the batch and CI is down; up close on f05: pull, replay, rerun; flaky reruns, and the door closes
16. compare (the main catch): in development environments each team chooses which tests to run; the enforcement is only in CI. A diligent team runs everything twice, in its own environment and again in CI. A team that skipped tests can break the batch in CI, and the whole batch rolls back.
17. concept: what it costs: tests run twice for diligent teams · flaky end-to-end tests miss windows · one skipped test rolls back the whole batch, with database clean-up, CI down meanwhile · product lines drift apart on tags
18. default: why now: AI-assisted development has raised the number of PRs, and they all queue at the same door
→ land (punch, the take-away, proposed): A single door keeps everyone catching up instead of promoting.

### Chapter 4 · The question  (~1 min)
19. statement: the question for the meeting. Teams spend more and more time waiting: they hold many changes in their development environments and keep catching up, just to promote one change. (proposed wording) How do we stop everyone competing for one door, so changes reach QA in smaller pieces, more often? (note: the proposal is the next conversation)
20. end: take-away, and where to find the proposal

## Progress
Ready to record · all 25 slides written and reviewed · 13:09 at 140 words/min · open: slide 9 has three underlines (kept); slide 6 mark set by the director
Export: when the slides are final, `npm run talk:01:export` writes each animated clip the deck uses to export/<clip>/ (player/ = standalone scrubbable web player, picture.svg = the still). Not committed.
Review: at the end of each chapter, build the deck and review that chapter's real slides (screenshots) before moving on.

## Recording checklist
One video, chapters as YouTube chapters. Presenter view (P or /presenter) shows the notes as the script.

| Chapter | Slides | Time | Lands on |
| --- | --- | --- | --- |
| Opening | 1–2 | 0:44 | Most of them are waiting. |
| 01 · Where we build | 3–9 | 3:17 | Many environments in parallel, one main that is always releasable. |
| 02 · Getting into main | 10–17 | 4:42 | One window, one batch, one tagged manifest. |
| 03 · When it goes wrong | 18–23 | 3:53 | One door: one batch gets in, everyone else catches up. |
| 04 · The question | 24–25 | 0:33 | One door. Let's open more. |

Clips: slide 13 plays 3 beats (open, queue, batch), slide 19 plays 4 (rollback, expand, resync, missed); press → for each.
