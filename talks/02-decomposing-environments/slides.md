---
theme: kolam
title: "The proposal"
layout: cover
kicker: Episode 02 · the proposal
author: Phanidhar
addons:
  - "@nondualworks/slidev-addon-pe-clips"
ornaments:
  bottom-right: stack
routerMode: hash
---

# The proposal

Decomposing environments

<!--
TODO: speaker notes
-->

---
layout: turn
---

One door.

::twist::

Let's open more.

<!--
TODO: speaker notes
-->

---
layout: section
number: 1
---

# Before: one door

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 01 · Before
caption: "TODO caption"
figure: /images/TODO-one-door.svg
alt: "TODO: episode 01 still; 40 to 50 feature environments queue at one promotion window into CI."
---

# Fifty environments, one door

<!--
TODO: speaker notes
-->

---
layout: concept
kicker: 01 · Before
items:
  - { label: "1", title: "Catching up", text: "TODO" }
  - { label: "2", title: "Tests run twice", text: "TODO" }
  - { label: "3", title: "One failure, whole batch", text: "TODO" }
---

# What one door costs

<!--
TODO: speaker notes
-->

---
layout: statement
---

# Everyone competes with everyone, for one door.

<!--
LANDING · TODO: speaker notes
-->

---
layout: section
number: 2
---

# After: many small doors

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 02 · After
caption: "TODO caption"
figure: /images/TODO-clip-02-doors.svg
alt: "TODO: clip 02, beats recap to smaller doors; the one door splits into smaller doors on the same scene."
---

# One door becomes many

<!--
TODO: speaker notes
-->

---
layout: concept
kicker: 02 · After
---

# TODO: one big hole, many small holes

<!--
TODO: speaker notes
-->

---
layout: default
kicker: 02 · After
---

# Compete with a few, not with everyone

- TODO

<!--
TODO: speaker notes
-->

---
layout: punch
---

# Fewer competitors at each door.

<!--
LANDING · TODO: speaker notes
-->

---
layout: section
number: 3
---

# The bridge: how we get there

<!--
TODO: speaker notes
-->

---
layout: compare
kicker: 03 · The bridge
leftLabel: today
rightLabel: tomorrow
---

# Green means merge

::left::

- TODO

::right::

- TODO

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · The bridge
caption: "TODO caption"
figure: /images/TODO-split.svg
alt: "TODO: clip 02 split beat."
---

# Platform and application, then domains

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · The bridge
caption: "TODO caption"
figure: /images/TODO-no-copies.svg
alt: "TODO: clip 02 no-copies beat; application environments call the shared platform over the mesh."
---

# TODO (confirm): no more full copies

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · The bridge
caption: "TODO caption"
figure: /images/TODO-small-cis.svg
alt: "TODO: clip 02 smaller-doors beat."
---

# A small CI only where environments share one

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · The bridge
caption: "TODO caption"
figure: /images/TODO-two-syncs.svg
alt: "TODO: clip 02 two-sync-flows beat. Within a domain, environments sync from the domain's CI. Across domains, every domain syncs the platform's last certified tag from QA."
---

# Two sync flows

<!--
TODO: speaker notes
-->

---
layout: statement
---

# The shared CI goes away

<!--
TODO: speaker notes. A full environment is no longer needed.
-->

---
layout: figure
kicker: 03 · The bridge
caption: "TODO caption"
figure: /images/TODO-manifests.svg
alt: "TODO: clip 02 many-manifests beat."
---

# Many manifests, one release

<!--
TODO: speaker notes
-->

---
layout: statement
---

# CD never notices

<!--
TODO: speaker notes
-->

---
layout: statement
---

# More doors, one release.

<!--
LANDING · TODO: speaker notes
-->

---
layout: section
number: 4
---

# The cost

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 04 · The cost
caption: "TODO caption"
figure: /images/TODO-cost.svg
alt: "TODO: clip 02 cost beat."
---

# QA meets the full manifest first

<!--
TODO: speaker notes
-->

---
layout: default
kicker: 04 · The cost
---

# A leak is caught later, in a QA everyone shares

- TODO

<!--
TODO: speaker notes
-->

---
layout: default
kicker: 04 · The cost
---

# When QA goes red

- Find the piece first: platform, a domain, or a dependency between domains
- Bisect the manifest: put one piece back to its last certified version, rerun
- Then: hold the changed piece back for a round (default) · send the domains back · go ahead

<!--
TODO: speaker notes. Rollback, data included, works as today.
-->

---
layout: default
kicker: 04 · The cost
---

# Next: winning the confidence back early

- TODO

<!--
TODO: speaker notes
-->

---
layout: turn
---

We trade a check at the door

::twist::

for a check in QA.

<!--
LANDING · TODO: speaker notes
-->

---
layout: section
number: 5
---

# Success criteria

<!--
TODO: speaker notes
-->

---
layout: compare
kicker: 05 · Success criteria
leftLabel: milestone 1
rightLabel: milestone 2
---

# Two milestones, each paying off

::left::

- Green means merge; the shared CI goes
- Tests run once, not twice

::right::

- Domains, each with its own small CI
- The wait drops

<!--
TODO: speaker notes
-->

---
layout: compare
kicker: 05 · Success criteria
leftLabel: today
rightLabel: tomorrow
---

# How we will know it worked

::left::

- Worst-case wait: about three hours a missed round, more after a conflict
- Test runs per change: two
- One CI failure rolls back: the whole batch

::right::

- Worst-case wait: TODO
- Test runs per change: one
- One CI failure rolls back: one group

<!--
TODO: speaker notes
-->

---
layout: statement
---

# TODO: the question for the meeting

<!--
TODO: speaker notes
-->

---
layout: end
---

# Fewer competitors at each door. Small changes, flowing.

<!--
TODO: speaker notes
-->
