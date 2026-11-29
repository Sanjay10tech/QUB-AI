"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";

type Options = { y?: number; delay?: number; stagger?: number; duration?: number };

/**
 * Fades and lifts the ref'd element (or its `[data-reveal]` descendants) in when it
 * scrolls into view. Content stays visible without JS and with reduced motion.
 */
export function useGsapReveal<T extends HTMLElement>({
  y = 40,
  delay = 0,
  stagger = 0.08,
  duration = 0.9,
}: Options = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    registerGsap();
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-reveal]");
      gsap.from(items.length ? items : el, {
        y,
        opacity: 0,
        duration,
        delay,
        stagger: items.length ? stagger : 0,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [y, delay, stagger, duration]);

  return ref;
}
