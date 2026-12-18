# Side episode · handoff: the release journey

Can be made any time after episode 01. It is a lateral improvement: it covers what gets deployed, and how deliberately, not how changes get into main. Run the assistant-director skill from stage 1.

Read first: `../SERIES.md`, and `../02-decomposing-environments/HANDOFF.md` for the settled facts and how the director works.

## Source

- The release journey: `release-journey.md` in this folder, exported from the [Claude doc](https://claude.ai/artifact/HbGm5CwzAPB7b2bVUh4EqN); re-export it if the doc changes. It covers intent, diff, impact, confirm and certify, with the differ layered on top. Its "continuous delivery, deliberate deployment" section is the bridge from episode 01, slide 15.
- [Shipping software: two acts, two axes](https://claude.ai/artifact/RJdxiz4STfJE6TuAhQnMHt): deploy versus release, the two-by-two, and continuous feedback. The release journey's overlapping parts point there. It is also a post headed for HEY World (`~/projects/talks/shipping-software`).

## Settled so far

- A release manager picks a certified tagged manifest and deploys it deliberately (episode 01, slide 15). Intent and certified are facets of an environment (`LANGUAGE.md`).
- Rollback after deployment (deploying the previous tagged manifest) belongs here, not in episode 01, whose rollback is the batch rollback in CI.
- The differ (comparing what's running to what's about to be deployed) is part of this episode, not of the decomposition proposal.
