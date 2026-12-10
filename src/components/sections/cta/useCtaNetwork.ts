"use client";

import { useEffect, useRef } from "react";

/** Run decorative SVG motion only while the CTA is visible and motion is allowed. */
export function useCtaNetwork() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    let visible = false;
    let packetsStarted = false;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      const running = visible && !motionPreference.matches;
      svg.dataset.running = String(running);
      if (!running) {
        svg.pauseAnimations();
        return;
      }
      if (!packetsStarted) {
        svg.querySelectorAll<SVGAnimationElement>("animateMotion").forEach((animation) => animation.beginElement());
        packetsStarted = true;
      }
      svg.unpauseAnimations();
    };

    svg.pauseAnimations();
    syncMotion();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }, { threshold: 0.08 });
    observer.observe(svg);
    motionPreference.addEventListener("change", syncMotion);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", syncMotion);
      svg.pauseAnimations();
    };
  }, []);

  return ref;
}
