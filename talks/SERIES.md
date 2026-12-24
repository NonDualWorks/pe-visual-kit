# The promotion series

One story across episodes: **the unit of promotion keeps shrinking**, so changes reach QA in smaller pieces, more often. Each episode is one deck and one video, with chapters (see `LANGUAGE.md`).

| # | Episode | The unit of promotion | Folder | State |
| --- | --- | --- | --- | --- |
| 01 | Current state | a whole environment | `01-promotion-windows/` | ready to record |
| 02 | Decomposing environments (the proposal) | a domain or group | `02-decomposing-environments/` | locked; the director proofreads, then records |
| 03 | One platform, over the mesh | a domain, without its platform copy | `03-mesh-baseline/` | drafted in full (26 slides, 8:10, clip 03); the director proofreads |
| 04 | PR sandboxes on a shared baseline | one PR | `04-pr-sandboxes/` | restyled onto kolam from the insiders deck; the PoC's evidence comes later |
| 05 | Local development, back again | your laptop, as one more sandbox | `05-local-development/` | handoff written; waits on the PoC's laptop stage |
| side | The release journey | (what gets deployed, not how changes get in) | `side-release-journey/` | handoff written; any time |

Order matters for 01 to 05: each episode opens on the picture the previous one ended on. The baseline is introduced in 03 and reused in 04 and 05: a separate, full environment running QA's certified manifest, highly available and deployed blue-green, so hundreds of PRs can test against it at once. Episode 03 is small on purpose: it adds the mesh and the baseline on top of 02, and sets the stage for 04 (renumbered 2026-12-23, director).

The release journey is a lateral improvement, so it can go anywhere after 01.

To start any episode in a new session: connect the `pe-visual-kit`, `kolam` and `assistant-director` folders (all under `~/projects`), then say "read `talks/<folder>/HANDOFF.md` and start episode <NN>". Every handoff assumes the assistant-director skill, now its own repo (`~/projects/assistant-director/skills/assistant-director/`), starting at stage 1. kolam supplies the look (`packages/slidev-theme/`: `INDEX.md`, `AUTHORING.md`).

Slides first, for this series. The skill is post first (Story → Screenplay → Draft → Cinematography → Wrap), but these episodes skip stage 3, Draft: Story → Screenplay → Cinematography → Wrap, with the speaker notes as the transcript. A post can be cut from a finished deck later, in the Writing project.

Shared for all episodes:
- Episode 01's `talk.md` holds the settled workflow facts; `02-decomposing-environments/HANDOFF.md` lists them, plus how the director works and the conventions that bit us.
- Audience: the whole company, mixed roles, plus leadership. No employer-proprietary material.
- Related writing: the "Shipping software: two acts, two axes" post ([doc](https://claude.ai/artifact/RJdxiz4STfJE6TuAhQnMHt), working folder `~/projects/talks/shipping-software`), meant for HEY World.
