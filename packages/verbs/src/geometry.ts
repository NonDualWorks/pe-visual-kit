// Finding actors and measuring them. Verbs use these so they all fail the same way on a missing id.
export function part(root: Element, id: string, verb: string): SVGGraphicsElement {
  const el = root.querySelector(`[id="${id}"]`);
  if (!el) throw new Error(`${verb}: no part #${id} in the picture`);
  return el as SVGGraphicsElement;
}

export type Box = { x: number; y: number; w: number; h: number };

/** The box around one or more actors, in the picture's own coordinates. null where layout isn't available (tests). */
export function boxOf(els: SVGGraphicsElement[]): Box | null {
  if (!els.length || typeof els[0].getBBox !== "function") return null;
  const bs = els.map((e) => e.getBBox());
  const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
  const r = Math.max(...bs.map((b) => b.x + b.width)), b = Math.max(...bs.map((b) => b.y + b.height));
  return { x, y, w: r - x, h: b - y };
}
