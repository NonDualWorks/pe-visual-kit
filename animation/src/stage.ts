// Puts an exported SVG inline in the page, so its parts can be selected and animated.
// (An <img> would show the picture but hide its parts from code.)
export async function loadPicture(url: string, into: HTMLElement): Promise<SVGSVGElement> {
  const text = await (await fetch(url)).text();
  into.innerHTML = text;
  const svg = into.querySelector("svg");
  if (!svg) throw new Error(`no <svg> in ${url}`);
  svg.removeAttribute("width");
  svg.removeAttribute("height");
  svg.style.width = "100%";
  svg.style.height = "100%";
  return svg;
}
