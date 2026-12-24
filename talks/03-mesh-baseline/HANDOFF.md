# Episode 03 · handoff: one platform, over the mesh

The episode is drafted in full (2026-12-23): `talk.md` (brief, the director's thinking, outline, progress), `slides.md` with speaker notes, and clip 03 in `../../clips/03-mesh-baseline/`. What's left is the director's proofread, then the wrap (timing, export). To change it, run the assistant-director skill from the stage that needs it.

Read first: `../SERIES.md`, `../02-decomposing-environments/HANDOFF.md` (settled facts, how the director works) and `../02-decomposing-environments/slides.md` (the episode this one builds on).

## What it is (director, 2026-12-23)

A small episode, built on top of episode 02. Episode 02 keeps two sync flows: within a domain, environments rebase from their CI; across domains, every domain environment gets its own copy of the platform, synced from QA's certified tag. Episode 03 removes the second one.

- Domains stop copying the platform. Their dependency, the platform, runs once, and they call it over the mesh like any other service. No platform sync.
- Where it runs: a separate baseline, not QA and not the platform's CI (its CI changes under a running test). The baseline is a full environment, not only the platform: it runs QA's certified manifest, highly available and deployed blue-green, so callers never see a deploy in progress.
- The rebase within a domain stays as it is. Domain environments are still partial environments: their own services, now without a platform copy.
- It sets the stage for episode 04: the same baseline is what PR sandboxes test against, hundreds at once. Then a domain environment isn't needed at all.

## Where it sits

- Opens on episode 02's picture: many small doors, each domain environment carrying its own platform copy.
- Ends on the picture episode 04 opens with: one baseline, everything else calling it over the mesh.
