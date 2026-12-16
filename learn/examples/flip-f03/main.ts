// Flip example: one environment, f03, in two views drawn with the kit.
//   public/f03-compact.svg   Places.Env       (the card you'd use in an overview)
//   public/f03-expanded.svg  Places.Namespace  with #f03-orders, #f03-payments, #f03-db inside
// Both views are wrapped in a <div data-flip-id="f03">, so Flip treats them as the SAME thing
// in two layouts (like Keynote's Magic Move matching an object across two slides).
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);

const compact = document.querySelector<HTMLElement>("#compact")!;
const expanded = document.querySelector<HTMLElement>("#expanded")!;
const button = document.querySelector<HTMLButtonElement>("#toggle")!;

// Inline each exported SVG at its natural size.
async function inline(url: string, into: HTMLElement) {
  into.innerHTML = await (await fetch(url)).text();
}
await inline("/f03-compact.svg", compact);
await inline("/f03-expanded.svg", expanded);

// The parts that only exist in the expanded view. Flip has no "before" for them,
// so we bring them in ourselves after the frame has grown.
const parts = ["#f03-orders", "#f03-payments", "#f03-db"].map((id) => expanded.querySelector(id)!);

function expand(): gsap.core.Timeline {
  const state = Flip.getState(compact);                 // 1. snapshot: where and how big is f03 now?
  compact.style.display = "none";                       // 2. switch views: the jump
  expanded.style.display = "block";
  gsap.set(parts, { opacity: 0 });
  return gsap.timeline()
    .add(Flip.from(state, { targets: expanded, scale: true, duration: 0.8, ease: "power2.inOut" })) // 3. glide
    .fromTo(parts, { opacity: 0, scale: 0, transformOrigin: "50% 50%" },
                   { opacity: 1, scale: 1, duration: 0.4, stagger: 0.12, ease: "back.out" });
}

function collapse(): gsap.core.Timeline {
  return gsap.timeline()
    .to(parts, { opacity: 0, scale: 0, duration: 0.25, stagger: 0.05 })      // parts fold away first
    .add(() => {
      const state = Flip.getState(expanded);
      expanded.style.display = "none";
      compact.style.display = "block";
      Flip.from(state, { targets: compact, scale: true, duration: 0.7, ease: "power2.inOut" });
    });
}

let open = false;
button.addEventListener("click", () => {
  open ? collapse() : expand();
  open = !open;
  button.textContent = open ? "Collapse f03" : "Expand f03";
});

Object.assign(window, { gsap, Flip, expand, collapse });
