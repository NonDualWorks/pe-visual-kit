# Episode 05 · handoff: local development, back again

Start here only after the sandbox PoC's laptop stage works (stage 4 in `../04-pr-sandboxes/HANDOFF.md`). Then run the assistant-director skill from stage 1.

Read first: `../SERIES.md`, `../04-pr-sandboxes/HANDOFF.md`, and `../02-decomposing-environments/HANDOFF.md` for how the director works.

## What it is

Bring back local development, which the team gave up on: with hundreds of microservices, nobody can run the whole system on a laptop. Once a request can carry its own identity and data isolation (episode 04), a laptop is just one more sandbox. Requests tagged with your identity are routed to the service running on your machine, and everything else stays on the shared baseline.

## Settled so far

- It comes after the sandbox PoC, because it reuses that PoC's routing and its data isolation rules. A request from a laptop needs the same identity and the same data isolation as a sandbox.
- Tools to compare: Telepresence, and mirrord (lighter to set up).
- It is the series' ending: local development comes back, without hundreds of services on a laptop.

## Open questions for the director

- One PoC stage, or its own small PoC, on top of the sandbox one?
- What does "your identity" mean for a developer: a header the IDE or CLI sets, or something tied to their sign-in?
