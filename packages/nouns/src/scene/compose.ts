// compose: a scene description (what's in it, what holds what, what connects) → Excalidraw elements.
// The description never has coordinates. Layout is done here, the same way every time:
//   - containers hold their children in a row (or a column), padded, with room for their title
//   - top-level nodes sit side by side with wide gaps, so links have room
//   - links are arrows bound to both ends, so they follow the boxes when moved in Excalidraw

import * as k from "../kit/index.js";
import { partById, LINK_KINDS, Opts } from "./catalog.js";

export type SceneNode = { id?: string; is: string; label?: string; layout?: "row" | "column"; align?: "start" | "center"; gap?: number; contains?: SceneNode[] } & Opts;
export type SceneLink = { from: string; to: string; kind?: string; label?: string | null; path?: "straight" | "elbow" };
export type Scene = { title?: string; layout?: "row" | "column"; nodes: SceneNode[]; links?: SceneLink[] };
export type Report = { missing: { id: string; is: string }[]; warnings: string[] };

const PAD_X = 40, PAD_TOP = 64, PAD_BOTTOM = 40, GAP = 48, TOP_GAP = 160;
const RESERVED = new Set(["id", "is", "label", "layout", "align", "gap", "contains"]);

type Box = { x: number; y: number; w: number; h: number; main: k.El };
type Laid = { w: number; h: number; draw: (x: number, y: number) => k.El[] };

function bbox(els: k.El[]) {
  const xs = els.flatMap((e) => [e.x, e.x + (e.width ?? 0)]);
  const ys = els.flatMap((e) => [e.y, e.y + (e.height ?? 0)]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
}
const shift = (els: k.El[], dx: number, dy: number) => { for (const e of els) { e.x += dx; e.y += dy; } return els; };
const mainOf = (els: k.El[]) => els.find((e) => ["rectangle", "ellipse", "diamond"].includes(e.type)) ?? els[0];
const optsOf = (n: SceneNode) => Object.fromEntries(Object.entries(n).filter(([key]) => !RESERVED.has(key)));

export function compose(scene: Scene, s: k.Style): { elements: k.El[]; report: Report } {
  const report: Report = { missing: [], warnings: [] };
  const boxes = new Map<string, Box>();

  // parents: the named containers this node sits in, outermost first. Exported as nested <g>s.
  function measure(n: SceneNode, parents: Within = []): Laid {
    let part = partById(n.is);
    let label = n.label;
    if (!part) {
      report.missing.push({ id: n.id ?? n.is, is: n.is });
      part = partById("Generic.Box")!;
      label = label ?? n.is;
    }
    label = label ?? part.label ?? "";
    const o = optsOf(n);

    const isContainer = typeof part.container === "function" ? part.container(o) : !!part.container;
    if (!isContainer) {
      if (n.contains?.length) report.warnings.push(`${n.id ?? n.is}: ${n.is} can't hold other parts; its contents were drawn beside it`);
      const probe = part.build!(s, label, o);
      const b = bbox(probe);
      const leaf: Laid = {
        w: b.w, h: b.h,
        draw: (x, y) => {
          const els = tag(shift(part!.build!(s, label!, o), x - b.x, y - b.y), part!.id, n.id, parents);
          if (n.id) boxes.set(n.id, { x, y, w: b.w, h: b.h, main: mainOf(els) });
          return els;
        },
      };
      if (!n.contains?.length) return leaf;
      return row([leaf, ...n.contains.map((c) => measure(c, parents))], "row", 0, 0, GAP);
    }

    const inside: Within = n.id ? [...parents, { name: n.id, kit: part.id }] : parents;
    const kids = (n.contains ?? []).map((c) => measure(c, inside));
    const inner = row(kids, n.layout ?? "row", 0, 0, n.gap ?? GAP, n.align);
    const [minW, minH] = (typeof part.min === "function" ? part.min(o) : part.min) ?? [300, 180];
    const [padX, padTop, padBottom] = (typeof part.pad === "function" ? part.pad(o, label ?? "") : part.pad) ?? [PAD_X, PAD_TOP, PAD_BOTTOM];
    const w = Math.max(minW, inner.w + 2 * padX), h = Math.max(minH, inner.h + padTop + padBottom);
    return {
      w, h,
      draw: (x, y) => {
        const frame = tag(shift(part!.frame!(s, w, h, label!, o), x, y), part!.id, n.id, parents);
        if (n.id) boxes.set(n.id, { x, y, w, h, main: frame[0] });
        return [...frame, ...inner.draw(x + padX, y + padTop)];
      },
    };
  }

  // Lay out siblings in a row or column, top- or left-aligned; `align: center` centres them across
  // the row (a door beside a column of environments sits at its middle, so arrows fan in).
  function row(items: Laid[], dir: "row" | "column", _x: number, _y: number, gap: number, align: "start" | "center" = "start"): Laid {
    if (!items.length) return { w: 0, h: 0, draw: () => [] };
    const w = dir === "row" ? items.reduce((a, i) => a + i.w, 0) + gap * (items.length - 1) : Math.max(...items.map((i) => i.w));
    const h = dir === "row" ? Math.max(...items.map((i) => i.h)) : items.reduce((a, i) => a + i.h, 0) + gap * (items.length - 1);
    return {
      w, h,
      draw: (x, y) => {
        const out: k.El[] = [];
        let cx = x, cy = y;
        for (const i of items) {
          const ax = align === "center" && dir === "column" ? (w - i.w) / 2 : 0;
          const ay = align === "center" && dir === "row" ? (h - i.h) / 2 : 0;
          out.push(...i.draw(cx + ax, cy + ay));
          if (dir === "row") cx += i.w + gap; else cy += i.h + gap;
        }
        return out;
      },
    };
  }

  const top = row(scene.nodes.map((n) => measure(n)), scene.layout ?? "row", 0, 0, TOP_GAP);
  const elements = top.draw(0, 0);

  // Links: from the edge of one box to the facing edge of the other, bound at both ends.
  for (const l of scene.links ?? []) {
    const a = boxes.get(l.from), b = boxes.get(l.to);
    if (!a || !b) { report.warnings.push(`link ${l.from} → ${l.to}: unknown id`); continue; }
    const kind = LINK_KINDS[l.kind ?? "request"];
    if (!kind) report.warnings.push(`link ${l.from} → ${l.to}: unknown kind "${l.kind}", drew a request`);
    // path: elbow = leave from the right of `from`, run straight across, turn up (or down) into `to`.
    // For lanes that must go around the parts between, like a hotfix lane running under the pipeline.
    const elbow = l.path === "elbow";
    const [x1, y1, x2, y2] = elbow
      ? [a.x + a.w + LINK_GAP, a.y + a.h / 2, b.x + b.w / 2, b.y > a.y ? b.y - LINK_GAP : b.y + b.h + LINK_GAP]
      : route(a, b);
    const caption = l.label === null ? null : l.label ?? undefined;
    const els = tag(shift(k.flow(s, kind ?? "request", x2 - x1, y2 - y1, caption), x1, y1), `Links.${l.kind ?? "request"}`, `${l.from}-${l.to}`);
    const arrowEl = els[0];
    if (elbow) {
      const dx = x2 - x1, dy = y2 - y1;
      // extra points on the straight run keep Excalidraw's caption at its middle; no rounding = sharp corner
      arrowEl.points = [[0, 0], [dx / 4, 0], [dx / 2, 0], [dx, 0], [dx, dy]];
      arrowEl.roundness = null;
      arrowEl.width = Math.abs(dx); arrowEl.height = Math.abs(dy);
      const caption = els.find((e) => e.type === "text");
      if (caption) { caption.x = x1 + dx / 2 - caption.width / 2; caption.y = y1 - caption.height / 2; }
    }
    arrowEl.startBinding = { elementId: a.main.id, focus: 0, gap: LINK_GAP };
    arrowEl.endBinding = { elementId: b.main.id, focus: 0, gap: LINK_GAP };
    for (const box of [a.main, b.main]) box.boundElements = [...(box.boundElements ?? []), { type: "arrow", id: arrowEl.id }];
    elements.push(...els);
  }

  return { elements, report };

  // Pick the pair of edges whose straight line crosses the fewest other parts, then the shortest.
  // Parts that contain either end (its region, cluster, mesh…) don't count as obstacles.
  function route(a: Box, b: Box): [number, number, number, number] {
    const inside = (p: Box, q: Box) => p.x >= q.x && p.y >= q.y && p.x + p.w <= q.x + q.w && p.y + p.h <= q.y + q.h;
    const obstacles = [...boxes.values()].filter((o) => o !== a && o !== b && !inside(a, o) && !inside(b, o) && !inside(o, a) && !inside(o, b));
    const sides = (o: Box) => ({
      right: [o.x + o.w + LINK_GAP, o.y + o.h / 2], left: [o.x - LINK_GAP, o.y + o.h / 2],
      bottom: [o.x + o.w / 2, o.y + o.h + LINK_GAP], top: [o.x + o.w / 2, o.y - LINK_GAP],
    } as Record<string, number[]>);
    const facing: Record<string, string> = { right: "left", left: "right", bottom: "top", top: "bottom" };
    let best: [number, number, number, number] = [0, 0, 0, 0], bestCost = Infinity;
    for (const [sa, pa] of Object.entries(sides(a))) {
      for (const [sb, pb] of Object.entries(sides(b))) {
        const [x1, y1] = pa, [x2, y2] = pb;
        // an end must leave its box outwards, not back across it
        const out = (side: string, dx: number, dy: number) =>
          (side === "right" && dx > 0) || (side === "left" && dx < 0) || (side === "bottom" && dy > 0) || (side === "top" && dy < 0);
        if (!out(sa, x2 - x1, y2 - y1) || !out(sb, x1 - x2, y1 - y2)) continue;
        const crossings = obstacles.filter((o) => crosses(x1, y1, x2, y2, o)).length;
        const straight = facing[sa] === sb ? 0 : 40; // prefer facing edges
        const cost = crossings * 10000 + Math.hypot(x2 - x1, y2 - y1) + straight;
        if (cost < bestCost) { bestCost = cost; best = [x1, y1, x2, y2]; }
      }
    }
    return best;
  }
}

const LINK_GAP = 10;

// Stamp each element with the part it belongs to. Excalidraw keeps customData through hand edits,
// and the SVG export turns it into <g id="name" data-kit="Part.Id">, so verbs can find parts by name.
type Within = { name: string; kit: string }[];
function tag(els: k.El[], kit: string, name?: string, within: Within = []) {
  for (const e of els) e.customData = { ...(e.customData ?? {}), kit, ...(name ? { name } : {}), ...(within.length ? { within } : {}) };
  return els;
}

// Does the segment (x1,y1)→(x2,y2) pass through box o? (Liang–Barsky clipping)
function crosses(x1: number, y1: number, x2: number, y2: number, o: { x: number; y: number; w: number; h: number }) {
  let t0 = 0, t1 = 1;
  const dx = x2 - x1, dy = y2 - y1;
  for (const [p, q] of [[-dx, x1 - o.x], [dx, o.x + o.w - x1], [-dy, y1 - o.y], [dy, o.y + o.h - y1]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const r = q / p;
    if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return t0 < t1;
}
