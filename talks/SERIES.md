# The promotion series

One story across episodes: **the unit of promotion keeps shrinking**, so changes reach QA in smaller pieces, more often. Each episode is one deck and one video, with chapters (see `LANGUAGE.md`).

| # | Episode | The unit of promotion | Folder | State |
| --- | --- | --- | --- | --- |
| 01 | Current state | a whole environment | `01-promotion-windows/` | ready to record |
| 02 | Decomposing environments (the proposal) | a domain or group | `02-decomposing-environments/` | handoff written |
| 03 | PR sandboxes on a shared baseline | one PR | `03-pr-sandboxes/` | handoff written; waits on the sandbox PoC |
| 04 | Local development, back again | your laptop, as one more sandbox | `04-local-development/` | handoff written; waits on the PoC's laptop stage |
| side | The release journey | (what gets deployed, not how changes get in) | `side-release-journey/` | handoff written; any time |

Order matters for 01 to 04: each episode opens on the picture the previous one ended on. The release journey is a lateral improvement, so it can go anywhere after 01.

To start any episode in a new session: connect the `pe-visual-kit` and `projects` folders, then say "read `talks/<folder>/HANDOFF.md` and start episode <NN>". Every handoff assumes the assistant-director skill in kolam (`packages/slidev-theme/skills/assistant-director/`), starting at stage 1.

Shared for all episodes:
- Episode 01's `talk.md` holds the settled workflow facts; `02-decomposing-environments/HANDOFF.md` lists them, plus how the director works and the conventions that bit us.
- Audience: the whole company, mixed roles, plus leadership. No employer-proprietary material.
- Related writing: the "Shipping software: two acts, two axes" post ([doc](https://claude.ai/artifact/RJdxiz4STfJE6TuAhQnMHt), working folder `~/projects/talks/shipping-software`), meant for HEY World.
