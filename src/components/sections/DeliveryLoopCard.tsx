"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RefreshCw, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PHASE_MS = 4000;

type Step = { who: string; title: string; text: string; brand: boolean };

const steps: Step[] = [
  {
    who: "QUB AI",
    title: "Build.",
    brand: true,
    text: "Senior squads design and ship your product in parallel workstreams, turning requirements into tested, production-grade code every sprint.",
  },
  {
    who: "Your team",
    title: "Review.",
    brand: false,
    text: "Each change lands in your repository with a clear summary, the full diff and a preview build, so your team knows exactly what changed and why.",
  },
  {
    who: "QUB AI",
    title: "Verify.",
    brand: true,
    text: "Approve the change, trigger a release check, and QUB AI confirms it in staging and production. No waiting for the next release window.",
  },
];

function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path
        d="M17 17.5 20 20.5M18.5 11.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.3em] whitespace-nowrap rounded-[0.29em] border border-cream-200 bg-white px-[0.57em] py-[0.21em] font-mono text-[0.85em] uppercase text-ink-800",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[0.833em] font-medium text-ink-cream/55">{children}</span>;
}

function Waiting({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pb-16">
      <span className="size-5 animate-spin rounded-full border-2 border-cream-200 border-t-ink-cream/50 motion-reduce:animate-none" />
      <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-cream/50">{label}</span>
    </div>
  );
}

/** Reveals panel rows one after another once the panel becomes active. */
function Row({ on, i, children, className }: { on: boolean; i: number; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out-expo",
        on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
        className,
      )}
      style={{ transitionDelay: on ? `${i * 140}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function Panel({
  on,
  waiting,
  className,
  children,
}: {
  on: boolean;
  waiting: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative isolate w-full overflow-hidden rounded-t-2xl",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:border before:border-b-0 before:border-cream-200 before:bg-white",
        "before:[mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-[318px] flex-col gap-[0.833em] p-[1.167em] text-[14px] leading-[1.25] text-ink-cream transition-opacity duration-500 md:text-[11.5px] lg:h-[340px] lg:text-[13px] xl:text-[15px]",
          on ? "opacity-100" : "opacity-0",
        )}
        aria-hidden={!on}
      >
        {children}
      </div>
      <div className={cn("transition-opacity duration-500", on ? "opacity-0" : "opacity-100")} aria-hidden>
        <Waiting label={waiting} />
      </div>
    </div>
  );
}

export function DeliveryLoopCard() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = visible && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % 3), active === 2 ? PHASE_MS * 1.5 : PHASE_MS);
    return () => window.clearTimeout(t);
  }, [active, playing]);

  // Reduced motion: show the finished loop with everything lit.
  const shown = reduced ? 2 : active;
  const panelOn = (i: number) => i <= shown;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex w-full flex-col gap-10 rounded-[20px] border border-cream-200 bg-cream-100 px-3 pb-11 pt-3"
    >
      {/* Panels */}
      <div className="grid gap-3 md:grid-cols-3" aria-hidden>
        <Panel on={panelOn(0)} waiting="Waiting for a brief" className={cn(shown !== 0 && "max-md:hidden")}>
          <Row on={panelOn(0)} i={0} className="flex items-center gap-[0.5em] whitespace-nowrap">
            <Chip>NF-Sprint 14</Chip>
            <span className="flex-1" />
            <Chip className="border-glow/40 bg-glow/10 text-glow-deep">
              <span className="size-[0.5em] rounded-full bg-glow" />
              Shipping
            </Chip>
          </Row>
          <Row on={panelOn(0)} i={1}>
            <p className="text-[1.083em] font-semibold leading-[1.3]">Payments platform, workstream B</p>
          </Row>
          <Row on={panelOn(0)} i={2}>
            <Label>PARALLEL SQUADS</Label>
          </Row>
          <div className="flex flex-col gap-[0.5em]">
            {[
              ["API", "Idempotent retries", 100],
              ["WEB", "Checkout flow v3", 78],
              ["MOB", "Wallet screen", 64],
              ["OPS", "Blue-green deploy", 42],
            ].map(([tag, name, pct], i) => (
              <Row key={tag as string} on={panelOn(0)} i={3 + i}>
                <div className="flex items-center gap-[0.667em] font-mono text-[0.917em]">
                  <span className="w-[2.6em] text-ink-cream/50">{tag}</span>
                  <span className="min-w-0 flex-1 truncate text-ink-800">{name}</span>
                  <span className="relative h-[0.42em] w-[4.6em] overflow-hidden rounded-full bg-cream-100">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-glow transition-[width] duration-1000 ease-out-expo"
                      style={{ width: panelOn(0) ? `${pct}%` : "0%", transitionDelay: `${(3 + i) * 140}ms` }}
                    />
                  </span>
                </div>
              </Row>
            ))}
          </div>
          <Row on={panelOn(0)} i={7} className="mt-auto">
            <div className="flex items-center gap-[0.667em] whitespace-nowrap rounded-[0.57em] border border-cream-200 bg-cream-50 px-[0.833em] py-[0.667em] text-[0.917em] text-ink-800 shadow-[0_2px_8px_rgba(11,26,20,0.06)]">
              <Check className="size-[1.1em] text-glow-deep" aria-hidden />
              PR #412 opened for review
            </div>
          </Row>
        </Panel>

        <Panel on={panelOn(1)} waiting="Waiting for a change" className={cn(shown !== 1 && "max-md:hidden")}>
          <Row on={panelOn(1)} i={0} className="flex items-center gap-[0.5em] whitespace-nowrap">
            <Chip>PR-412</Chip>
            <span className="flex-1" />
            <Chip className="border-gold-400/50 bg-gold-400/10 text-gold-600">In review</Chip>
          </Row>
          <Row on={panelOn(1)} i={1}>
            <p className="text-[1.083em] font-semibold leading-[1.3]">Add idempotent retries to /api/v2/payments</p>
          </Row>
          <Row on={panelOn(1)} i={2} className="flex gap-[0.5em]">
            <Chip className="border-red-200 bg-red-50 text-red-700">High impact</Chip>
            <Chip>Payments</Chip>
          </Row>
          <Row on={panelOn(1)} i={3}>
            <Label>CHANGE SUMMARY</Label>
          </Row>
          <Row on={panelOn(1)} i={4}>
            <ol className="flex flex-col gap-[0.333em] whitespace-pre font-mono text-[0.917em] text-ink-800">
              {["key = hash(order_id)", "store result 24h", "replay → 200 cached"].map((t, n) => (
                <li key={t} className="flex gap-[0.6em]">
                  <span className="text-ink-cream/45">{n + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </Row>
          <Row on={panelOn(1)} i={5}>
            <Label>DIFF</Label>
          </Row>
          <Row on={panelOn(1)} i={6}>
            <div className="flex flex-col gap-[0.167em] whitespace-pre rounded-[0.57em] border border-cream-200 bg-cream-50 px-[0.667em] py-[0.5em] font-mono text-[0.917em] shadow-[0_2px_8px_rgba(11,26,20,0.06)]">
              <span className="truncate rounded-[0.21em] bg-red-50 pl-[0.333em] text-red-700">- charge(order)</span>
              <span className="truncate rounded-[0.21em] bg-glow/10 pl-[0.333em] text-glow-deep">+ charge(order, {"{ idempotencyKey }"})</span>
            </div>
          </Row>
        </Panel>

        <Panel on={panelOn(2)} waiting="Waiting for approval" className={cn(shown !== 2 && "max-md:hidden")}>
          <Row on={panelOn(2)} i={0} className="flex items-center gap-[0.5em] whitespace-nowrap">
            <span className="text-ink-cream/50">#412</span>
            <span className="truncate font-semibold">Payments retries</span>
          </Row>
          <Row on={panelOn(2)} i={1}>
            <span className="inline-flex items-center gap-[0.6em] rounded-[0.57em] bg-glow px-[1em] py-[0.583em] font-mono text-[0.92em] font-medium uppercase text-ink-950 shadow-[0_4px_18px_rgba(34,197,94,0.45)]">
              <RefreshCw className="size-[1.1em]" aria-hidden />
              Verify release
            </span>
          </Row>
          <ol className="flex flex-col gap-[0.75em] pt-[0.333em] text-ink-800">
            {[
              ["14:02", "Change approved"],
              ["14:05", "Release check started"],
              ["14:21", "312 tests pass in staging"],
              ["14:24", "State → Live"],
            ].map(([time, label], i, all) => {
              const final = i === all.length - 1;
              return (
                <Row key={time + label} on={panelOn(2)} i={2 + i}>
                  <li className="flex items-center gap-[0.833em] whitespace-nowrap">
                    <span
                      className={cn(
                        "size-[0.71em] shrink-0 rounded-full border",
                        final
                          ? "border-glow-deep bg-glow shadow-[0_0_0.45em_rgba(34,197,94,0.7)]"
                          : "border-cream-200 bg-cream-50",
                      )}
                    />
                    <span className="font-mono text-[0.917em] text-ink-cream/50">{time}</span>
                    <span className="truncate">{label}</span>
                  </li>
                </Row>
              );
            })}
          </ol>
          <Row on={panelOn(2)} i={6} className="mt-auto">
            <div className="flex items-center gap-[0.667em] whitespace-nowrap rounded-[0.57em] border border-cream-200 bg-cream-50 px-[0.833em] py-[0.667em] text-[0.917em] text-ink-800 shadow-[0_2px_8px_rgba(11,26,20,0.06)]">
              <Chip>Staging</Chip>
              <span className="text-ink-cream/45">→</span>
              <Chip className="border-glow/40 bg-glow/10 text-glow-deep">
                <Check className="size-[1em]" aria-hidden />
                Live
              </Chip>
              <span className="truncate text-ink-cream/50">by QUB AI QA</span>
            </div>
          </Row>
        </Panel>
      </div>

      {/* Steps */}
      <ol className="grid grid-cols-1 px-5 md:grid-cols-3 md:px-8">
        {steps.map((s, i) => {
          const lit = reduced || shown === i;
          const filled = reduced || shown > i;
          const filling = !reduced && shown === i && playing;
          return (
            <li
              key={s.title}
              className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-5 pb-9 last:pb-0 md:flex md:flex-col md:gap-7 md:pb-0"
            >
              <div className="relative md:flex md:justify-center">
                <span
                  aria-hidden
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-lg border transition-[background-color,color,box-shadow,border-color] duration-500",
                    lit
                      ? s.brand
                        ? "border-glow-deep/40 bg-glow text-ink-950 shadow-[0_2px_4px_rgba(22,163,74,0.25),0_6px_16px_rgba(22,163,74,0.35)]"
                        : "border-cream-200 bg-white text-ink-cream shadow-[0_2px_4px_rgba(11,26,20,0.05),0_6px_16px_rgba(11,26,20,0.08)]"
                      : "border-cream-200 bg-cream-50 text-ink-cream/35",
                  )}
                >
                  {s.brand ? <BrandGlyph className="h-[18px] w-auto" /> : <Users className="size-5" strokeWidth={1.8} />}
                </span>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-[calc(1.375rem-0.5px)] top-14 -bottom-6 w-px",
                      "md:left-[calc(50%+2.375rem)] md:top-1/2 md:bottom-auto md:h-px md:w-[calc(100%-4.75rem)]",
                    )}
                  >
                    <span className="loop-dash absolute inset-0" />
                    <span
                      className="loop-fill absolute inset-0"
                      style={
                        {
                          "--f": filled || filling ? 1 : 0,
                          transition: filling
                            ? `transform ${PHASE_MS - 400}ms ease-in-out`
                            : filled
                              ? "transform 300ms ease-out"
                              : "none",
                        } as React.CSSProperties
                      }
                    />
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-3 pt-2 md:items-center md:px-7 md:text-center">
                <h3
                  className={cn(
                    "text-[22px] font-medium leading-[1.2] tracking-[-0.02em] transition-colors duration-500 lg:text-[26px]",
                    lit ? "text-ink-cream" : "text-ink-cream/35",
                  )}
                >
                  <span className="sr-only">{s.who}: </span>
                  {s.title}
                </h3>
                <p
                  className={cn(
                    "text-[15px] leading-[1.55] transition-colors duration-500 lg:text-[16px]",
                    lit ? "text-ink-cream/70" : "text-ink-cream/35",
                  )}
                >
                  {s.text}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
