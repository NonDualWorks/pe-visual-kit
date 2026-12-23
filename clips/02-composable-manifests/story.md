# Standard environments, composable manifests

Clip 2 of the promotion series, for episode 02 ("The proposal"). It starts on clip 01's own picture
and recomposes it, mostly with the `view` verb (Flip): the same actors glide into a new layout.
Source of truth for the content: `talks/02-decomposing-environments/proposal.md`.

**Level 0 · the one door, then many** (chapter 2 of the episode)
1. **recap**: clip 01's frame: environments queued at the one door into CI.
2. **many doors**: the one door splits into small doors, one per CI. The "after" picture, shown first.

**Level 1 · step by step** (chapter 3; the picture goes back to the start and rebuilds)
3. **two kinds**: inside each environment, services are marked platform or app.
4. **split**: the build zone separates into a platform lane and a lane per domain.
5. **no copies**: app environments shrink to their own services and call the shared platform through the mesh.
6. **small CIs**: each lane with several environments gets its own CI and window; a lane with one
   environment gets neither; the shared CI fades away.
7. **two syncs**: within a domain, environments sync from their CI; across domains, every domain
   syncs the platform from QA's certified tag.
8. **resolve**: each CI's index, in its owner's colour, flows into Manifold (a plain box for now),
   and one full manifest goes to QA.
9. **CD unchanged**: QA to prod exactly as in clip 01, still one tag.

**Level 2 · the cost** (chapter 4)
10. **red QA**: QA is the first place the full manifest is tested together; it goes red, and one
    piece is swapped back to its last certified version (bisect by CI).

Draft beats (2026-12-22), agreed in shape; the director may change them later.
