// The web stage for this clip: play, pause, scrub, and step beat by beat with the arrow keys.
//   npm run dev     → a local page
//   npm run build   → dist/, a static site you can host anywhere and share as a link
import { webStage } from "@nondualworks/pe-verbs";
import * as clip from "./clip";
import picture from "./out/scene.svg?url";

webStage(document.querySelector<HTMLElement>("#app")!, clip, picture, "Standard environments, composable manifests");
