---
theme: kolam
title: "One platform, over the mesh"
layout: cover
kicker: Episode 03 · the baseline
author: Phanidhar
addons:
  - "@nondualworks/slidev-addon-pe-clips"
ornaments:
  bottom-right: stack
routerMode: hash
---

# One platform, over the mesh

Call the platform. Don't copy it.

<!--
This is episode three: one platform, over the mesh.

Episode two gave every domain its own small door. Each domain environment still carries its own copy of the platform, and keeps it in sync with QA. This episode takes that copy away.

It's a short one, in five chapters. Where episode two left us. What it looks like with one baseline. How we get there. What it costs. And how we'll know it worked.
-->

---
layout: turn
---

Every environment carries the platform.

::twist::

What if it only had to call it?

<!--
Every environment carries the platform.

[click]

What if it only had to call it?

[pause]

That's the whole idea of this episode.
-->

---
layout: section
number: 1
---

# Before: a copy in every environment

<!--
Chapter one: before. A short recap of where episode two left us.

If you watched episode two, you can skip ahead to chapter two.
-->

---
clicks: 2
---

<!-- clip 03 from its first beat: three domain environments, each with a platform copy; then QA's certified tag syncs into every copy -->

<PeClip :clip="clip" :picture="picture" from="copies" />

<script setup>
import * as clip from "pe-clip-03-mesh-baseline"
import picture from "pe-clip-03-mesh-baseline/picture?url"
</script>

<!--
Here are three domain environments from episode two. Two for payments, one for catalog.

[click] Each one runs its own services. And next to them, its own copy of the platform.

[click] Across domains, every one of those copies is synced from QA's certified tag. That's the second sync flow from episode two. The first one, the rebase within a domain, stays. This one is the one we're after.
-->

---
layout: concept
kicker: 01 · Before
items:
  - { label: "1", title: "Compute", text: "every domain environment runs the whole platform, mostly idle" }
  - { label: "2", title: "A second sync", text: "rebase within the domain, and sync the platform from QA" }
  - { label: "3", title: "Drift", text: "each copy is as old as its last sync, so two domains can test against two platforms" }
---

# What a copy costs

<!--
What does a copy cost?

First, compute. Every domain environment runs the whole platform, and most of the time it sits idle.

Second, a second sync. A domain rebases on its own CI. And on top of that, it has to keep its platform copy in step with QA.

Third, drift. A copy is only as fresh as its last sync. So two domains can be testing, at the same moment, against two different platforms. And neither of them is the one QA has.
-->

---
layout: statement
---

# Every copy is one more thing to keep in sync.

<!--
LANDING · end of chapter 1

Every copy is one more thing to keep in sync.

[pause]

Chapter two: what if there were only one?
-->

---
layout: section
number: 2
---

# After: one baseline, over the mesh

<!--
Chapter two: after. One platform, in one place, and everyone calls it.

No mechanics yet. First, the picture.
-->

---
clicks: 3
---

<!-- clip 03 from its "baseline" beat: the baseline appears, blue-green, then the copies and their sync go and each domain calls the baseline over the mesh -->

<PeClip :clip="clip" :picture="picture" from="baseline" />

<script setup>
import * as clip from "pe-clip-03-mesh-baseline"
import picture from "pe-clip-03-mesh-baseline/picture?url"
</script>

<!--
Same three environments, same copies, same sync.

[click] Now add one more environment: the baseline. It's a full environment. Not only the platform: every domain, running QA's certified manifest.

[click] It has two sides, blue and green. Blue is live. The next deploy lands in green, and green only goes live once it's ready. So nobody calling it ever sees a deploy halfway through.

[click] And now the copies go. And their sync goes with them. Each domain calls the platform in the baseline, over the mesh, as if it were any other service.
-->

---
layout: concept
kicker: 02 · After
items:
  - { label: "full", title: "A full environment", text: "every domain and the platform, at QA's certified manifest" }
  - { label: "up", title: "Always up", text: "highly available, deployed blue-green: no caller sees a deploy in progress" }
  - { label: "apart", title: "Not QA", text: "QA keeps its job, and stays uncrowded for the teams that rely on it" }
---

# What the baseline is

<!--
So what is the baseline?

It's a full environment. Every domain and the platform, at QA's certified manifest. Not a copy of anyone's work in progress.

It's always up. Highly available, deployed blue-green, so no caller ever sees a deploy in progress.

And it's not QA. QA keeps its job: the first place the full manifest runs together. Other teams rely on QA heavily, and it stays uncrowded.
-->

---
layout: compare
kicker: 02 · After
leftLabel: episode 02
rightLabel: episode 03
---

# Two sync flows become one

::left::

- Within a domain: rebase from its CI
- Across domains: sync a platform copy from QA

::right::

- Within a domain: rebase from its CI, as before
- Across domains: nothing to sync, call the baseline

<!--
In episode two, there were two sync flows.

Within a domain, an environment rebases from its CI. Across domains, it syncs its platform copy from QA.

In episode three, the first one stays exactly as it is. The second one disappears. There's nothing to sync, because there's nothing copied. You call the baseline.
-->

---
layout: punch
---

# Call it. Don't copy it.

<!--
LANDING · end of chapter 2

Call it. Don't copy it.

[pause]

Chapter three: how we get there.
-->

---
layout: section
number: 3
---

# How we get there

<!--
Chapter three: how we get there. It's three small steps on top of episode two.
-->

---
layout: default
kicker: 03 · How we get there
---

# The mesh carries the calls

- Domain environments and the baseline join one service mesh
- A call to the platform goes to the baseline, not to a local copy
- The services don't change: they call the same names

<!--
First, the mesh.

The domain environments and the baseline join one service mesh.

When a domain service calls the platform, the mesh sends that call to the baseline. There is no local copy to answer it anymore.

And the services themselves don't change. They call the platform by the same names they always did. Where the call lands is the mesh's job.
-->

---
layout: default
kicker: 03 · How we get there
---

# The baseline follows QA

- QA certifies a manifest, as in episode 02
- The baseline deploys it to green, checks it, then switches
- Domains only ever call a platform QA has passed

<!--
Second, the baseline follows QA.

QA certifies a manifest, exactly as in episode two.

The baseline picks up that certified manifest. It deploys it to green, checks it, and then switches green to live.

So domains only ever call a platform that QA has already passed. Never a platform that's still being built.
-->

---
layout: default
kicker: 03 · How we get there
---

# Domains stay partial environments

- Their own services, from their own CI, as in episode 02
- No platform copy, and no platform sync
- Readiness still checks compatibility before a domain promotes

<!--
Third, the domains.

A domain environment keeps its own services, from its own CI, as in episode two. It's still a partial environment.

What it loses is the platform copy, and the platform sync that came with it.

And readiness doesn't change. Before a domain promotes, it still checks that it's compatible with the platform. Strict, to start with.
-->

---
layout: statement
---

# Nothing changes for a developer, except what they no longer wait for.

<!--
LANDING · end of chapter 3

Nothing changes for a developer, except what they no longer wait for.

[pause]

No platform resync before you can test. No platform copy to bring up.

Chapter four: what it costs.
-->

---
layout: section
number: 4
---

# The cost

<!--
Chapter four: the cost. Calling one platform isn't free either.
-->

---
layout: default
kicker: 04 · The cost
---

# The baseline must always be up

- Every domain environment depends on it now
- So it is highly available, with an owner on call
- Blue-green, so a deploy never breaks a running test

<!--
First, the baseline must always be up.

Every domain environment depends on it now. If it's down, nobody can test.

So it's highly available, and it has an owner on call.

And it's deployed blue-green, so a deploy never breaks a test that's already running.
-->

---
layout: default
kicker: 04 · The cost
---

# A platform change reaches everyone at once

- With copies, each domain chose when to sync
- With one baseline, every domain moves to the new platform together
- QA's certification and the compatibility windows keep that safe

<!--
Second, a platform change reaches everyone at once.

With copies, each domain chose when to sync. A domain in the middle of something could wait.

With one baseline, when it switches, every domain moves to the new platform together.

That's why the baseline only takes what QA has certified, and why the compatibility windows matter. They're what keep "everyone at once" safe.
-->

---
layout: default
kicker: 04 · The cost
---

# Shared platform, shared data

- Domain tests now write into the baseline's platform data
- Test data has to say whose it is
- Episode 04 solves the same problem, per PR

<!--
Third, shared data.

With a copy, a domain's tests wrote into its own platform data. With one baseline, they all write into the same platform.

So test data has to say whose it is, and tests can't assume they're alone.

Episode four has to solve the same problem for every PR. So we solve it once, here, and reuse it.
-->

---
layout: turn
---

We trade a copy per environment

::twist::

for one environment that must not go down.

<!--
LANDING · end of chapter 4

We trade a copy per environment

[click]

for one environment that must not go down.

[pause]

Chapter five: how we'll know it worked.
-->

---
layout: section
number: 5
---

# Success criteria

<!--
Chapter five: success criteria. What we'll count.
-->

---
layout: compare
kicker: 05 · Success criteria
leftLabel: episode 02
rightLabel: episode 03
---

# How we will know it worked

::left::

- Platform copies: one per domain environment
- Platform syncs per promotion: one per environment
- Platforms under test at once: as many as copies

::right::

- Platform copies: one, in the baseline
- Platform syncs per promotion: none
- Platforms under test at once: one, QA's certified

<!--
Here's how we'll know.

Platform copies go from one per domain environment to one, in the baseline.

Platform syncs per promotion go from one per environment to none.

And the number of platforms under test at the same time goes from as many as there are copies, to one: the one QA certified.

We'll also watch the baseline itself: how often it's unavailable, and how long a switch from green to live takes.
-->

---
clicks: 1
---

<!-- clip 03 from its "stage" beat: one baseline, everything calling it. Episode 04 opens on this picture. -->

<PeClip :clip="clip" :picture="picture" from="stage" />

<script setup>
import * as clip from "pe-clip-03-mesh-baseline"
import picture from "pe-clip-03-mesh-baseline/picture?url"
</script>

<!--
And there's one more reason to build it.

[click] One baseline, always up, that everything calls. That's exactly what PR sandboxes need.

In episode four, you don't even need a domain environment. Each PR gets a short-lived sandbox, and runs against this same baseline. Hundreds of them at once.
-->

---
layout: statement
---

# Shall we add the mesh and the baseline next?

<!--
So here's the question.

Once episode two's domains are in place, shall we add the mesh and the baseline next?
-->

---
layout: end
---

# Call the platform. Keep one baseline.

<!--
Call the platform. Keep one baseline. And it's ready for what comes next.

Thanks.
-->
