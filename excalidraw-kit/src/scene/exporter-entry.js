// Runs in a headless browser: Excalidraw's own SVG export, so the SVG matches what excalidraw.com draws.
import { exportToSvg } from "@excalidraw/excalidraw";

window.exportScene = async (scene, opts) => {
  const svg = await exportToSvg({
    elements: scene.elements,
    appState: { ...scene.appState, exportBackground: opts.background, exportEmbedScene: true, exportWithDarkMode: false, exportScale: 1 },
    files: scene.files ?? {},
  });
  return svg.outerHTML;
};
window.ready = true;
