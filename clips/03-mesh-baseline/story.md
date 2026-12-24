# One platform, over the mesh

Clip 3 of the promotion series, for episode 03. It starts on episode 02's state (each domain
environment with its own platform copy) and ends on the picture episode 04 opens with.
Source of truth: `talks/03-mesh-baseline/talk.md`.

1. **copies**: three domain environments (pay-1, pay-2, cat-1), each with its own service and a platform copy.
2. **sync**: QA's certified tag syncs into every copy (the cross-domain sync flow from episode 02).
3. **baseline**: one baseline appears, a full environment running QA's certified manifest.
4. **blue-green**: two sides, blue live and green next; the next deploy lands in green and goes live when ready.
5. **call**: the copies and their sync go; each domain service calls the platform in the baseline, over the mesh.
6. **stage**: one baseline, always up: what episode 04's PR sandboxes test against.

Draft beats (2026-12-23), written by the AD for the director's review.
