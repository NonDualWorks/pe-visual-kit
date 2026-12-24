# Episode 03 · One platform, over the mesh

## Brief

- Episode 03 of the promotion series (`../SERIES.md`). Built on top of episode 02: same domains, same small CIs, same Manifold.
- The change: domain environments stop carrying a copy of the platform. They call one platform, in a baseline, over the mesh. The cross-domain sync flow goes away; the rebase within a domain stays.
- Audience: the whole company, mixed roles, plus leadership. Recorded as one video with chapters. No employer-proprietary material.
- Small on purpose: 26 slides, one clip (`clips/03-mesh-baseline/`).
- Opens on episode 02's state (a platform copy in every domain environment); ends on the picture episode 04 opens with (one baseline, everything calling it).

## Raw thinking (director, 2026-12-23)

- Episode 03 is built on top of episode 02. We add a layer: the mesh.
- In 02 there are two sync channels. Within a domain, via rebase: that stays the same. Across domains: each domain environment gets its own copy of the platform. That one goes.
- The platform, every domain's dependency, runs once. Not everybody gets their own copy. There is no sync. Domains talk to it directly, as if it were a service they call.
- Domain environments are still partial environments, not full ones.
- Where the platform runs: not in the platform's CI (it changes under a running test), but in a baseline. The baseline is a full environment, not only the platform. Blue-green and highly available, so it can take many PRs in parallel later, hundreds of them.
- That is what sets the stage for episode 04: you don't even need a domain environment. Each PR is ephemeral, and runs against the baseline.

## Settled before this episode

- From episode 02: green means merge; small CIs per domain; Manifold resolves the indexes into one manifest for QA; CD unchanged; readiness and compatibility windows (strict, zero to start).
- The baseline is not QA: QA would become crowded, and other teams rely on it heavily. It runs QA's certified manifest.

## AD assumptions, for the director to confirm

1. Services keep calling the platform by the same names; the mesh sends those calls to the baseline (slide "The mesh carries the calls").
2. The baseline follows QA's certified manifest by deploying it to green, checking it, then switching (slide "The baseline follows QA").
3. Shared platform, shared data: domain tests now write into the baseline's platform data, so test data has to say whose it is. Episode 04 solves the same problem per PR (slide "Shared platform, shared data"). Cut it if it's a distraction.
4. Success criteria are counts the director can measure without a new tool: platform copies, platform syncs per promotion, platform versions under test at once.

## Outline

Five chapters, each ending on a landing; every slide's kicker names its chapter.

1. **Before: a copy in every environment** (recap of 02): clip 03 from "copies" (copies, then their sync); what a copy costs (compute, a second sync flow, versions drifting apart); landing "Every copy is one more thing to keep in sync."
2. **After: one baseline, over the mesh**: clip 03 from "baseline" (baseline, blue-green, the call); what the baseline is (full, always up, not QA); two sync flows become one; landing punch "Call it. Don't copy it."
3. **How we get there**: the mesh carries the calls; the baseline follows QA; domains stay partial environments; landing statement "Nothing changes for a developer, except what they no longer wait for."
4. **The cost**: the baseline must always be up; a platform change reaches everyone at once; shared platform, shared data; landing turn "We trade a copy per environment / for one environment that must not go down."
5. **Success criteria**: today and tomorrow; the stage for episode 04 (clip 03 "stage"); the ask; end.

## Progress

- 2026-12-23: drafted in full by the AD from the director's raw thinking (Story, Screenplay and Cinematography in one pass, as the director asked). Clip 03 built (six beats, `story.md`), on slides 4, 8 and 24.
- Timing: 8:10 (kolam-timing). Rendered and reviewed slide by slide, clip beats checked click by click; `talk:03:export` builds the clip player.
- Next: the director's proofread.
