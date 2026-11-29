import type Lenis from "lenis";

let instance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return instance;
}

export function setLenis(next: Lenis | null) {
  instance = next;
}

/** Scroll to a same-page hash using Lenis, falling back to native scrolling. */
export function scrollToHash(hash: string, updateUrl = true) {
  if (typeof window === "undefined") return;
  const target = hash === "#" || hash === "#home" ? null : document.querySelector(hash);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = getLenis();
  if (lenis) {
    if (target) lenis.scrollTo(target as HTMLElement, { offset: 0, duration: 1.3 });
    else lenis.scrollTo(0, { duration: 1.3 });
  } else if (target) {
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
  if (updateUrl) history.replaceState(null, "", hash);
}
