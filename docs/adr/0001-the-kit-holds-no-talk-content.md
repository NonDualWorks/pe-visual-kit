# The kit holds no talk content

pe-visual-kit is the tool: the catalogue, `pe-draw`, the verbs, the web player and `<PeClip>`. The talks, their clips and their stills moved to their own repo, `pe-talks` (2026-12-30), because the two change for different reasons and at different speeds, and one repo made it hard to see which was which. A content repo uses the kit by package name, so a private one (a work version of a talk, on a work laptop) can use the same public kit without anything internal reaching this repo.

The kit keeps one clip of its own, `examples/hello-clip/`: the smallest complete example, and the test that the whole chain (scene → picture → clip → contract) still works.

## Consequences

- A change to a part or a verb can break a talk in `pe-talks`. Run `npm test` there after changing the kit.
- `packages/nouns/src/insiders.ts` still holds the scenes for the archived insiders deck. They are content and should move when that deck is next touched.
