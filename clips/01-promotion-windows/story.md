# Promotion windows: the current system

One canvas, three zoom levels. The full narrative is in the shared doc
"Promotion windows: how environments reach CI today".

**Level 0 · the landscape** (every env compact: name + tag)
1. **goals**: keep master green; promote as many features as possible.
2. **familiar**: developers push and pull on one repo.
3. **landscape**: laptops become environments: the build zone, the door as the only way into CI,
   tags older further right, the hotfix lane to prod.

**Level 1 · the window** (camera on envs, queue, door, CI)
4. **open**: the window opens; the message appears.
5. **queue**: ready envs queue; f05 shares a repo (orders) with f01, so it is rejected.
6. **batch**: f01 and f03 pass the door and land on main as a batch; e2e passes; a manifest is produced.
7. **rollback**: a test fails only in CI; the batch slides back, the manifest is crossed out, CI is down.

**Level 2 · one environment** (camera on f05)
8. **expand**: f05 opens: its product line's services and its commit lane.
9. **resync**: main moved; f05 pulls, replays its commits, reruns the full regression.
10. **missed**: rejected, or flaky reruns until the door closes; next window ~3 hours away.

Then the camera zooms back out.
