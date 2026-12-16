// Everything a clip or a lesson needs: the verbs, the picture loader, and the dev player.
//
// Verb contract (see AGENTS.md): verb(root, id, vars?) → gsap.core.Timeline
//   - acts on a noun found by id in the exported picture (<g id="name" data-kit="Part.Id">)
//   - options use GSAP's own names (duration, ease, …); new names only for domain ideas (hold)
//   - never places itself in time (the clip decides where with the position parameter), never holds story text
export { loadPicture } from "./stage";
export { checkClip, beatEnd, playBeat, type Clip, type ClipResult, type ClipOptions, type ClipBuild } from "./clip";
export { miniPlayer } from "./player";
export { caption } from "./verbs/caption"; // narration helper: acts on a caption layer, not on a noun
export { commit } from "./verbs/commit";
export { reveal } from "./verbs/reveal";
export { hide } from "./verbs/hide";
export { travel } from "./verbs/travel";
export { reject } from "./verbs/reject";
export { state } from "./verbs/state";
export { rollback } from "./verbs/rollback";
export { focus, frame } from "./verbs/focus";
export { webStage } from "./stage-web";
