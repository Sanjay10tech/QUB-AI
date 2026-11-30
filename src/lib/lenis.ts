import type Lenis from "lenis";

let instance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return instance;
}

export function setLenis(next: Lenis | null) {
  instance = next;
}

/** Space kept above the target so the fixed pill nav never covers it. */
function anchorOffset(target: HTMLElement): number {
  if (target.hasAttribute("data-anchor")) return -96;
  return window.innerWidth < 768 ? -16 : 0;
}

/** Move keyboard focus to the target's heading without scrolling, so Tab continues from there. */
function focusTarget(target: HTMLElement) {
  const heading = target.matches("h1,h2,h3") ? target : target.querySelector<HTMLElement>("h1,h2,h3");
  const el = heading ?? target;
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

/** Scroll to a same-page hash using Lenis, falling back to native scrolling. */
export function scrollToHash(hash: string, updateUrl = true) {
  if (typeof window === "undefined") return;
  const target = hash === "#" || hash === "#home" ? null : document.querySelector<HTMLElement>(hash);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = getLenis();
  if (lenis) {
    if (target) lenis.scrollTo(target, { offset: anchorOffset(target), duration: 1.3 });
    else lenis.scrollTo(0, { duration: 1.3 });
  } else if (target) {
    const top = target.getBoundingClientRect().top + window.scrollY + anchorOffset(target);
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
  focusTarget(target ?? document.getElementById("home") ?? document.body);
  if (updateUrl) history.replaceState(null, "", hash);
}
