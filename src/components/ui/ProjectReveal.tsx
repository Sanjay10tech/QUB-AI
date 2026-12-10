"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  index: number;
};

/** Staggered case-study reveal with a restrained image scale and replay on reverse scroll. */
export function ProjectReveal({ children, className, id, index }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    registerGsap();

    const image = card.querySelector<HTMLElement>("[data-project-image]");
    const metrics = card.querySelectorAll<HTMLElement>("[data-project-metric]");

    const context = gsap.context(() => {
      gsap.set(card, { autoAlpha: 0, y: 28 });
      if (image) gsap.set(image, { scale: 0.97, transformOrigin: "center" });
      if (metrics.length) gsap.set(metrics, { autoAlpha: 0, y: 12 });

      const timeline = gsap.timeline({ paused: true, delay: Math.min(index * 0.08, 0.16) });
      timeline.to(card, { autoAlpha: 1, y: 0, duration: 0.68, ease: "power3.out" }, 0);
      if (image) timeline.to(image, { scale: 1, duration: 0.9, ease: "power2.out" }, 0);
      if (metrics.length) timeline.to(metrics, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.075, ease: "power2.out" }, 0.22);

      ScrollTrigger.create({
        trigger: card,
        start: "top 88%",
        onEnter: () => timeline.play(),
        onEnterBack: () => timeline.play(),
        onLeaveBack: () => timeline.reverse(),
      });
    }, card);

    return () => context.revert();
  }, [index]);

  return <div ref={ref} id={id} data-anchor className={className}>{children}</div>;
}
