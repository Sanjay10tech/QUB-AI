"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";

type Props = { value: number; decimals?: number; suffix?: string; className?: string };

function fmt(n: number, decimals: number) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Counts up to `value` when scrolled into view. The visible counter is decorative and renders its
 * zero state on the server, so nothing is swapped after paint; the final value is always in the
 * accessible text.
 */
export function CountUp({ value, decimals = 0, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const final = fmt(value, decimals) + suffix;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = final;
      return;
    }
    registerGsap();
    const state = { n: 0 };
    const tween = gsap.to(state, {
      n: value,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = fmt(state.n, decimals) + suffix;
      },
      onComplete: () => {
        el.textContent = final;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      el.textContent = final;
    };
  }, [value, decimals, suffix]);

  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span ref={ref} aria-hidden>
        {fmt(0, decimals)}
        {suffix}
      </span>
      <span className="sr-only">
        {fmt(value, decimals)}
        {suffix}
      </span>
    </span>
  );
}
