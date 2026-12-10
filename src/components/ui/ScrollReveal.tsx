"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";

export function ScrollReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    registerGsap();
    const items = root.querySelectorAll<HTMLElement | SVGElement>("[data-motion]");
    const context = gsap.context(() => {
      const reveal = () => gsap.to(items, { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.1, ease: "power3.out", overwrite: true });
      const reset = () => gsap.to(items, { autoAlpha: 0, y: 22, duration: 0.5, stagger: 0.04, ease: "power2.inOut", overwrite: true });
      gsap.set(items, { autoAlpha: 0, y: 22 });
      ScrollTrigger.create({
        trigger: root,
        start: "top 82%",
        onEnter: reveal,
        onEnterBack: reveal,
        onLeaveBack: reset,
      });
    }, root);
    return () => context.revert();
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
