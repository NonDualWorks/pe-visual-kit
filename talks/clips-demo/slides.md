---
title: Clips demo
addons:
  - "@nondualworks/slidev-addon-pe-clips"
---

# How environments reach CI today

The current system, one beat per click →

---
clicks: 10
---

<PeClip :clip="clip" :picture="picture" />

<script setup>
import * as clip from "pe-clip-01-promotion-windows"
import picture from "pe-clip-01-promotion-windows/picture?url"
</script>
