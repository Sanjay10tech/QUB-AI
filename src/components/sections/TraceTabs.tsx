"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { traceVisuals } from "./TraceVisuals";

const DWELL_MS = 5000;

const tabs = [
  { title: "Mapped request path", alt: "Request path across client, gateway, payments service and ledger database, with the four hops highlighted." },
  { title: "Working, reproducible build", alt: "Build pipeline with lint, unit, integration, end-to-end and staging stages all passing." },
  { title: "Full log of every decision", alt: "Timeline of 142 delivery decisions across eight workstreams over 40 days, shipped on day 37." },
  { title: "Developer-ready handover", alt: "Code change with owner notes beside a completed handover checklist." },
];

export function TraceTabs() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = visible && !hover && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % tabs.length), DWELL_MS);
    return () => window.clearTimeout(t);
  }, [active, playing]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(n);
    btns.current[n]?.focus();
  };

  const Visual = traceVisuals[active];

  return (
    <div
      className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-label="Parts of a delivery trace"
        aria-orientation="vertical"
        className="relative isolate flex flex-col gap-5"
      >
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.title}
              ref={(el) => {
                btns.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className="group relative flex w-full items-start text-left outline-none focus-visible:outline-none"
            >
              {/* green glow behind the active card */}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute -bottom-[4.5rem] left-12 -z-10 h-44 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.32)_0%,rgba(34,197,94,0.14)_45%,transparent_75%)] blur-[60px] transition-opacity duration-500",
                  on ? "opacity-100" : "opacity-0",
                )}
              />
              {i < tabs.length - 1 && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-[-1.75rem] left-7 top-16 -z-10 w-px transition-colors duration-400 [mask-image:repeating-linear-gradient(#000_0_4px,transparent_4px_10px)]",
                    i < active ? "bg-glow/70" : "bg-slate-300/30",
                  )}
                />
              )}
              {/* number ring */}
              <span
                aria-hidden
                className={cn(
                  "relative mt-2 grid size-14 shrink-0 place-items-center rounded-full bg-ink-950 transition-shadow duration-400",
                  on && "shadow-[0_4px_20px_rgba(34,197,94,0.1)]",
                )}
              >
                <span className="absolute inset-0 rounded-full border border-white/10" />
                <span
                  className={cn(
                    "trace-ring absolute inset-0 rounded-full transition-opacity duration-400",
                    on ? "opacity-100" : "opacity-0",
                  )}
                />
                <span className="absolute inset-[6px] rounded-full border border-white/10 bg-ink-950" />
                <span
                  className={cn(
                    "relative font-mono text-[18px] tracking-[-0.03em] transition-colors duration-400",
                    on ? "text-glow" : "text-white/30",
                  )}
                >
                  {i + 1}
                </span>
              </span>
              <span
                aria-hidden
                className={cn(
                  "mt-9 block h-px w-8 shrink-0 transition-colors duration-400",
                  on ? "bg-gradient-to-r from-slate-300/60 to-slate-300/10" : "bg-white/10",
                )}
              />
              {/* card */}
              <span
                className={cn(
                  "relative isolate min-w-0 flex-1 rounded-xl px-7 py-6 transition-[opacity,box-shadow,background-color] duration-400",
                  on
                    ? "bg-[linear-gradient(180deg,rgba(240,246,250,0.02),transparent),#020f15] opacity-100 shadow-[0_4px_20px_rgba(34,197,94,0.08)]"
                    : "bg-[linear-gradient(172deg,#00080b_35%,transparent_104%)] opacity-45 group-hover:opacity-75",
                  "group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-[3px] group-focus-visible:outline-glow",
                )}
              >
                <span aria-hidden className={cn("absolute inset-0 -z-10 rounded-[inherit] border border-white/10 transition-opacity", on && "opacity-0")} />
                <span aria-hidden className={cn("trace-ring absolute inset-0 -z-10 rounded-[inherit] transition-opacity", on ? "opacity-100" : "opacity-0")} />
                {on && playing && (
                  <span aria-hidden key={`p-${active}`} className="trace-progress absolute inset-0 rounded-[inherit]" />
                )}
                <span className="block text-[17px] font-medium leading-[1.35] tracking-[-0.01em] text-fog lg:text-[19px]">
                  <span className="sr-only">{i + 1}. </span>
                  {t.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${active}`}
        className="relative isolate lg:sticky lg:top-28"
      >
        <div key={active} className="trace-media aspect-[10/9] w-full sm:aspect-[1240/880]" role="img" aria-label={tabs[active].alt}>
          <Visual />
        </div>
      </div>
    </div>
  );
}
