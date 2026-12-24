# Episode 02 · The proposal: standard environments, composable manifests

## Brief
- Topic: the proposal that answers episode 01's question, "How do we get changes to QA in smaller pieces, more often?" Split the services into platform and application services, and the application services into domains; each group gets its own small CI and window where environments are shared; the small manifests are composed back into one full manifest before QA, so CD never notices. Source of truth: `proposal.md` in this folder.
- Audience: the whole company, mixed roles (developers, QA, release managers, product), plus leadership. No employer-proprietary material.
- They believe today: what episode 01 showed. One door makes everyone catch up instead of promoting, so changes wait to reach QA.
- Take-away (final landing): fewer competitors at each door, so less waiting, and small changes flow all the time. (Director's words: "reducing the time, so wait times"; final wording to be agreed in the screenplay.)
- Why now: AI-assisted development has raised the number of PRs, so more changes queue at the same door (from episode 01).
- Format: recorded as one video with chapters, shared ahead of the live meeting so people can watch it first; the meeting is the discussion. Slides first: no post, no Draft stage.
- Opening (agreed): episode 01's one big door splits into many smaller doors, on the same scene, so it reads as the same picture changing.
- Length: comprehensive, divided into chapters rather than trimmed (as episode 01).
- Material: `proposal.md`; episode 01's clip and scenes (`clips/01-promotion-windows`, `talks/01-promotion-windows/scenes/`) as the starting picture. Clip 02 does not exist yet; `proposal.md` lists its draft beats.
- Out of scope: the differ (the release journey side episode).

## Raw thinking
From the director's words (2026-12-22) and the proposal; nothing added.

- Cut out the duplicated end-to-end run: today tests run once in the feature environment and again in CI.
- So feature environments have to become reliable. Remove the customisations we allow today (choosing which tests run), so that when an environment is green it is ready to merge.
- The split: platform services and application services; application services further split into domains of related services that change together.
- Each cluster (a domain, or platform) gets its own CI environment. Where several environments share one CI, that is a synchronisation point: only one can enter at a time, so it still needs a lock or queue, a promotion window, in essence.
- The summary (director's words): today 40 or 50 environments compete to enter one door. Batching lets them travel together as long as there is no conflict, but everybody competes against all the rest. The proposal means more doors, so more promotion windows, but each environment competes with a very small subset of others for its CI. Instead of one big hole the water has to flow through, many small holes, so there is a continuous flow.
- Each group leaves a small manifest instead of one big one. Before QA, which is the real integration of all the domains and platform together, the small manifests are composed into one big one, to honour the contract with the CD system.
- Inside a domain the current flow remains (director, 2026-12-22): only one environment promotes into the domain's CI at a time, and the rest still have to rebase (sync) and queue again, as today. The difference is how many they compete with: a few in their domain, not everyone.
- Two sync flows (director, 2026-12-22): every domain shares the same platform, and the platform gets its own CI and its own manifest. So syncing app services within a domain is one flow, and syncing the platform into every domain is another. Decided (2026-12-22): domains sync the platform from QA, to its last certified tag. A platform version certified in QA is the trigger for every application domain to sync it, the way environments follow main today. The platform goes to QA too, inside the composed manifest. Why (director's words): otherwise each domain releases its own manifest certified against a different version of the platform.
- Certifying the platform (director): the platform's environments also sync every domain from QA; certifying it needs all domains (one to many), so platform releases are slower and run more tests, with the same trigger point, QA.
- The shortcut's catch (director): domains green on platform 11, platform 12 just certified in its CI, the next window into QA takes 12 with domains certified on 11. Mostly fine while the platform honours its contracts, but surprises in QA can happen and the proposal must acknowledge it. Options he named: send the domains back to go green on 12; or go ahead, trusting the platform not to ship breaking changes. Agreed with the AD's third: hold platform 12 back for a round (the default).
- When QA goes red (director): don't assume the platform broke it; it may be a gap in a readiness check, or an unknown dependency between domains surfacing in QA for the first time. Triage is the bigger challenge. Agreed with the AD: the composed manifest can be bisected, piece by piece back to the last certified version.
- Rollback, including how much data to roll back, works as today; mention it, its semantics are a separate discussion.
- The shared CI environment, a full environment, is no longer needed and is decommissioned (director).
- Two milestones (director, agreed): a step is justified only if it delivers value on its own and is not a detour from the end state. Milestone 1: the shared CI goes, green means merge, tests run once. Its only real benefit is not running tests twice; environments still queue one at a time to merge into main, so the wait stays. Milestone 2: the domain split with domain CIs, where the wait time drops.
- Readiness and tuning (2026-12-22): a readiness check before every promotion, two channels (platform against QA, app services against the destination). Compatibility windows start at zero (strict) to build confidence. Strict risks chasing, worst for the platform; the director: the windows are a knob on both sides, loosening one tightens the other, so they are tuned together. Design detail: `manifold-design.md`.
- Platform copies stay as today (director, correcting the AD, 2026-12-22): environments are not full copies (there are optimisations), but each still gets its own copy of the platform through today's custom means. No mesh and no shared platform in this episode; that is episode 03 (one platform over the mesh), then PR sandboxes in episode 04 (renumbered 2026-12-23).
- Standard environments (director): today teams control which services and which platform their environment syncs; that goes. Environments become ready-made and pre-configured. Product-line tags are redefined, with a new ubiquitous language for what a product is, which also addresses related tech debt.
- Phases (director): this episode, each environment copies the platform from QA. A later, separate phase (before PR sandboxes): domains call one platform over the mesh instead of copying it; decided (director, after first saying QA): a separate baseline environment, because QA would become crowded and other teams rely heavily on it. Highly available, deployed blue-green so environments calling it never see a deploy in progress; it runs QA's certified platform (the AD's suggestion for what it tracks). Then PR sandboxes (episode 04, renumbered 2026-12-23): namespaces per feature come and go, all tested against the baseline.
- Rollback stays the same as it is today in QA.
- Competing even without conflicts (director, 2026-12-22): environments that change different repos can all go together, but they still compete for the same departure. Five are ready and want the train to start; another asks "can you please hold off for 15 minutes, I'm almost ready."
- Conflict means a prioritisation problem ("my change is more important, it carries what the client is waiting on"); no conflict still means a waiting problem ("we already waited 1.5 hours, it's not fair, we want to leave, not even 5 more minutes") (director).
- The cost the director sees: the feedback is pushed further, into QA. If the feature environment's reliability leaks, that feedback is very delayed.
- Open, from the AD (not agreed): a leak now breaks QA, which everyone shares, not only a CI; the room may ask what happens when QA goes red. Answered so far: rollback in QA is as today.

## Outline
Shape: Before · After · Bridge, then the cost and the success criteria (director, 2026-12-22).
Episode title: The proposal. Five chapters, each ending on a landing; every slide's kicker names its chapter. Minutes are estimates until the notes are written.
Colours (director): manifests take their owner's colour, the same as the service stacks: a platform manifest in the platform colour, a domain manifest in the app colour (`Artifacts.Manifest owner: platform | app`, same palette as `Workloads.Group`). The composed full manifest stays neutral. The step that puts the manifests back together is **Manifold resolving** the index (one ubiquitous language: the talk and the tool use the same words; "manifest composer" retired 2026-12-22). No noun yet: a plain box.
Pictures: start on episode 01's own scene, so the viewer recognises it; clip 02 (not built yet) recomposes it. Lines marked (proposed) are drafts for the director to replace.

1. cover: The proposal · Standard environments, composable manifests ✓ (title changed 2026-12-22: half the change is standardising environments, the other half composing manifests)
2. turn (cold open): One door. / Let's open more. (episode 01's close, picked up) ✓

### Chapter 1 · Before: one door  (~1.5 min)
A short recap; episode 01 is the full story.
3. section 1: Before: one door ✓
4. clip 01 held at the start of its batch beat, the queue formed (PeClip from="batch", clicks: 0; from= holds the frame before the named beat): 40 to 50 environments, one door; everyone competes with everyone ✓
5. concept: what one door costs: catching up instead of promoting · tests run twice · one failure rolls back the batch ✓
→ land (statement): Everyone waits on everyone, for one door. ✓ (conflict: a prioritisation problem; no conflict: a waiting problem)

### Chapter 2 · After: many small doors  (~2 min)
6. section 2: After: many small doors ✓
7. figure (animated clip 02, beats recap → smaller doors): the one door splits into smaller doors, on the same scene
8. concept: From one funnel to many channels (director's water picture, kept as lanes: one funnel backs up; many channels flow continuously) · to do: a picture of the funnel becoming parallel channels, matching clip 02's lanes; animation later ✓
9. default: each environment competes with a small subset of others for its own CI
→ land (punch, proposed): Fewer competitors at each door.

### Chapter 3 · How we get there (the bridge; standardise, then compose)  (~5 min)
10. section 3: How we get there
11. compare: green means merge. Today each team chooses which tests run; tomorrow every feature environment runs the same standard set, and green means ready to merge
12. figure (clip 02, split): services split into platform and application; application services into domains of services that change together
13. (removed 2026-12-22) no shared platform in this episode: each environment keeps its own platform copy through today's means; the shared baseline over the mesh is episode 03 (renumbered 2026-12-23: PR sandboxes are 04)
14. figure (clip 02, smaller doors): a small CI per group with several environments; that CI is still a synchronisation point, so it keeps a window; a group with one environment needs neither; inside the domain the others still rebase and queue, as today, but against a few, not everyone
14b. figure (clip 02, two sync flows): two sync flows. Within a domain, environments sync from the domain's CI, as today. Across domains, every domain syncs the platform from QA, to its last certified tag; otherwise each domain would certify its manifest against a different platform version
14c. statement: the shared CI goes away: a full environment no longer needed
15. figure (clip 02, many manifests): each group leaves a small manifest; before QA they are composed into the one full manifest
16. statement: CD never notices: a manifest, a tag and a release, exactly as today; rollback in QA is as today
→ land (statement, proposed): More doors, one release.

### Chapter 4 · The cost  (~2 min)
17. section 4: The cost
18. figure (clip 02, the cost): QA is where the full manifest meets end-to-end tests for the first time
19. default: if a green feature environment leaks, the feedback arrives late, in QA, and QA is shared by everyone
19b. default: when QA goes red: find the piece first (platform, a domain, or a dependency between domains); bisect the composed manifest back to last certified pieces; then hold the changed piece back for a round (default), send the domains back, or go ahead. Rollback as today
20. default: winning the confidence back early is the next episode: PR sandboxes on a shared baseline (teaser only)
→ land (turn, proposed): We trade a check at the door / for a check in QA.

### Chapter 5 · Success criteria  (~2 min)
How we will know it worked: today versus tomorrow, in numbers. The numbers are the director's to supply. Every proposal carries success criteria (director): they are the pitch now and the proof later. Refine these metrics later, and add the ones the new flow is expected to enable or improve.
21. section 5: Success criteria
21b. compare: two milestones. Milestone 1: green means merge, the shared CI goes; improves test runs per change (two to one). Milestone 2: domains and their CIs; improves wait time
22. compare (today · tomorrow): worst-case wait for an application-service change to reach QA (today: miss a round, wait about three hours, more after a conflict; tomorrow: TODO) · test runs per change (today two; tomorrow one) · what one CI failure rolls back (today the whole batch; tomorrow one group) · how often readiness says no on the platform channel · resyncs per promotion (the chasing signal; tunes the two compatibility windows, both zero to start) · TODO: other metrics
23. statement: the question for the meeting (TODO, director's words)
24. end: take-away: fewer competitors at each door, so less waiting, and small changes flow all the time

## Progress
Content locked (director, 2026-12-23): all 32 slides (slide 9 later split in two)' words and notes approved. Remaining before episode 02 is locked down: the real pictures and animations.
1. ~~Clip 02 motion~~ done: clip.ts plays the nine beats with reveal, hide, state and focus (the `view` verb can replace them later). PeClip on slide 8 (`from="doors"`) and slide 18 (`from="resolve"`), one click each.
2. ~~Slide 9 picture~~ done: "Flow, not batches", split over slides 9 and 10 (scenes/flow-today.yaml, flow-tomorrow.yaml). Animation later: the one door splits into the channel doors.
3. ~~Tidy clip 02's scene~~ done: with the manifests given lines, the catalog and payments arrows now meet at Manifold rather than crossing a part.
4. ~~Wrap~~ done (2026-12-23): kolam-timing gives 11:22 over five chapters; all 32 slides (slide 9 later split in two) rendered and reviewed; `talk:02:export` builds both clip players (export/ is not committed).
Episode 02 locked. Later: slide 9's animation (the one door splits into the channel doors), and the `view` verb.
Deferred: observability (observability-notes.md).
