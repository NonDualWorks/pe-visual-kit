# Example · Flip: f03 compact ↔ expanded

Run: `npm run example:flip` from the repo root, then press **Expand f03**.

**The nouns** are two kit drawings of the same environment, already exported with ids:

| View | Kit part | Ids inside |
|---|---|---|
| `f03-compact.svg` | `Places.Env` | `#f03` |
| `f03-expanded.svg` | `Places.Namespace` | `#f03`, `#f03-orders`, `#f03-payments`, `#f03-db` |

The `.excalidraw` files sit beside them: open them on excalidraw.com to see or change the drawings.

**The Flip** (in `main.ts`, `expand()`):
1. `Flip.getState(compact)`: snapshot where f03 is and how big.
2. Hide compact, show expanded: the layout jumps.
3. `Flip.from(state, { targets: expanded, scale: true })`: glide from the old box to the new one.

Both views carry `data-flip-id="f03"`, which is how Flip knows they're the same thing.
The services and the database exist only in the expanded view, so Flip has no "before" for them:
they pop in after the frame has grown (`fromTo` with `stagger`).

**Watch for:** the compact card's text stretches while the frame grows. Hide it during the glide,
or cross-fade the two views, to fix that. That's a good first change to try.
