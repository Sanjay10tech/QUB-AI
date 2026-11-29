"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollLine } from "@/components/ui/ScrollLine";
import { cn } from "@/lib/cn";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";
import type { ProcessStep } from "@/lib/types";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Sticky intro (passed as children) beside a vertical step timeline. Each step's node and
 * the desktop step meter turn gold once the step's top passes 60% of the viewport, in step
 * with the scrubbed gold line drawn by `ScrollLine`.
 */
export function ProcessTimeline({ steps, children }: { steps: ProcessStep[]; children: React.ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    registerGsap();
    const triggers: ScrollTrigger[] = [];
    const update = () => setReached(triggers.filter((t) => t.isActive).length - 1);
    list.querySelectorAll<HTMLElement>(":scope > li").forEach((item) => {
      triggers.push(ScrollTrigger.create({ trigger: item, start: "top 60%", end: "max", onToggle: update }));
    });
    const frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const current = Math.max(reached, 0);

  return (
    <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        {children}
        <div aria-hidden className="mt-16 hidden lg:block">
          <div className="flex items-baseline gap-3 font-mono tabular-nums">
            <span className="text-[72px] font-medium leading-none tracking-[-0.04em] text-gold-600">
              {pad(current + 1)}
            </span>
            <span className="text-sm text-ink-cream/40">/ {pad(steps.length)}</span>
          </div>
          <p className="mono-label mt-5 text-ink-cream/70">{steps[current].name}</p>
          <div className="mt-6 flex gap-1.5">
            {steps.map((s, i) => (
              <span
                key={s.name}
                className={cn(
                  "h-0.5 w-10 rounded-full transition-colors duration-500",
                  i <= reached ? "bg-gold-400" : "bg-cream-200",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <ol ref={listRef} className="relative">
        {steps.map((s, i) => (
          <li key={s.name} className="relative pb-16 pl-16 last:pb-0 md:pb-20 md:pl-24">
            {i < steps.length - 1 && (
              <>
                <span aria-hidden className="absolute bottom-0 left-[21px] top-11 w-px bg-cream-200" />
                <ScrollLine className="absolute bottom-0 left-[21px] top-11 w-px bg-gradient-to-b from-gold-400 to-gold-600" />
              </>
            )}
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-0 inline-flex size-11 items-center justify-center rounded-full border border-gold-400 font-mono text-sm transition-colors duration-500",
                i <= reached ? "bg-gold-400 text-ink-cream" : "bg-cream-50 text-gold-600",
              )}
            >
              {pad(i + 1)}
            </span>
            <Reveal y={28} stagger={0.1}>
              <h3>
                <span data-reveal className="mono-label block pt-3.5 text-gold-600">
                  {s.name}
                </span>
                <span
                  data-reveal
                  className="mt-4 block text-balance text-[26px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[32px]"
                >
                  {s.title}
                </span>
              </h3>
              <p data-reveal className="mt-4 max-w-xl text-base leading-relaxed text-ink-cream/70 md:text-[17px]">
                {s.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
