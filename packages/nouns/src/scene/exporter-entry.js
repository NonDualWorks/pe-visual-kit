// Runs in a headless browser: Excalidraw's own SVG export, so the SVG matches what excalidraw.com draws.
// Then names the parts: every element the kit placed carries customData { kit, name }, and each run of
// elements with the same name is wrapped in <g id="name" data-kit="Part.Id">, so GSAP can select "#name".
// A hand-drawn shape can be named too: set its link (Cmd+K in Excalidraw) to "id:name".
import { exportToSvg } from "@excalidraw/excalidraw";

window.exportScene = async (scene, opts) => {
  const elements = scene.elements.map((e) => {
    if (typeof e.link === "string" && e.link.startsWith("id:")) {
      return { ...e, link: null, customData: { ...(e.customData ?? {}), name: e.link.slice(3).trim() } };
    }
    return e;
  });
  const svg = await exportToSvg({
    elements,
    appState: { ...scene.appState, exportBackground: opts.background, exportEmbedScene: true, exportWithDarkMode: false, exportScale: 1 },
    files: scene.files ?? {},
  });
  const warnings = nameParts(svg, elements);
  return { svg: svg.outerHTML, warnings };
};

// Excalidraw draws one top-level node per visible element, in z-order (lines and arrows add an empty
// <mask> beside theirs, which is skipped). Match them up and wrap runs.
function nameParts(svg, elements) {
  const shown = elements.filter((e) => !e.isDeleted);
  const nodes = [...svg.children].filter((n) => !["defs", "style", "metadata", "mask"].includes(n.tagName) && !(n.tagName === "rect" && n === svg.querySelector(":scope > rect")));
  if (nodes.length !== shown.length) return [`could not name parts: ${nodes.length} drawn nodes for ${shown.length} elements`];
  // Each element carries its own name and the named containers it sits in (customData.within, outermost first).
  // Walk them in z-order and keep a stack of open <g>s, so a scene's nesting becomes the SVG's nesting:
  // <g id="col-ci"> … <g id="main"> … <g id="b1"> …
  const warnings = [], seen = new Set(), stack = [];
  const open = (name, kit, before, into) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    if (seen.has(name)) warnings.push(`"${name}" is split in the z-order (or used twice); only its first run got the id`);
    else g.setAttribute("id", name);
    seen.add(name);
    g.setAttribute("data-part", name);
    if (kit) g.setAttribute("data-kit", kit);
    if (into) into.append(g); else before.before(g);
    return g;
  };
  nodes.forEach((node, i) => {
    const d = shown[i].customData ?? {};
    const chain = [...(d.within ?? []), ...(d.name ? [{ name: d.name, kit: d.kit }] : [])];
    let k = 0;
    while (k < stack.length && k < chain.length && stack[k].name === chain[k].name) k++;
    stack.length = k;
    for (let m = k; m < chain.length; m++) {
      const g = open(chain[m].name, chain[m].kit, node, m === 0 ? null : stack[m - 1].g);
      stack.push({ name: chain[m].name, g });
    }
    if (stack.length) stack[stack.length - 1].g.append(node);
  });
  return warnings;
}
window.ready = true;
