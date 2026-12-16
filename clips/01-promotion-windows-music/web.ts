// Clip 01 on the web stage, with its score. The same clip and picture as clips/01-promotion-windows;
// this package only adds music that follows the timeline.
//   npm run dev     → a local page. Click "Sound off" once (browsers start audio only after a click).
// Music follows normal-speed playback and beat steps; scrubbing and 0.5× or 2× speed are silent.
import * as Tone from "tone";
import { webStage } from "@nondualworks/pe-verbs";
import * as clip from "pe-clip-01-promotion-windows";
import picture from "pe-clip-01-promotion-windows/picture?url";
import { score, spansOf } from "./score";
import { follow, renderScore } from "./player";

const result = await webStage(document.querySelector<HTMLElement>("#app")!, clip, picture, "Promotion windows · scored");
const { master, beats } = result;
const notes = score(spansOf(master.labels, beats, master.duration()));

const button = document.querySelector<HTMLButtonElement>("#sound")!;
let started = false;
let on = false;
button.addEventListener("click", async () => {
  if (!started) {
    await Tone.start();
    follow(master, notes);
    started = true;
  }
  on = !on;
  Tone.getDestination().mute = !on;
  button.textContent = on ? "🔊 Sound on" : "🔇 Sound off";
  button.blur();                                   // keep Space and the arrows for the stage
});
Object.assign(window, { notes, Tone, renderScore });   // handy in DevTools: await renderScore(notes, 44)
