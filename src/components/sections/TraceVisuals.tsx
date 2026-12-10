import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

/* Four HTML/SVG dashboards for the delivery trace section. Purely decorative (aria-hidden by parent). */

function Frame({ title, meta, children }: { title: string; meta: string; children: React.ReactNode }) {
  return (
    <div className="flex size-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(180deg,rgba(240,246,250,0.035),transparent_40%),#020f15] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-slate-300 md:px-5">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </span>
        <span className="truncate text-fog/80">{title}</span>
        <span className="ml-auto hidden whitespace-nowrap text-slate-300/70 sm:inline">{meta}</span>
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/* 1. Chained architecture path */
const nodes = [
  { id: "client", x: 90, y: 250, label: "Client app", on: true },
  { id: "gw", x: 300, y: 250, label: "API gateway", on: true },
  { id: "auth", x: 300, y: 90, label: "Auth service", on: false },
  { id: "pay", x: 520, y: 250, label: "Payments svc", on: true },
  { id: "queue", x: 520, y: 410, label: "Event queue", on: false },
  { id: "cache", x: 520, y: 90, label: "Redis cache", on: false },
  { id: "ledger", x: 740, y: 250, label: "Ledger DB", on: true },
  { id: "notify", x: 740, y: 410, label: "Notifier", on: false },
];
const edges: [string, string, boolean][] = [
  ["client", "gw", true],
  ["gw", "auth", false],
  ["gw", "pay", true],
  ["pay", "cache", false],
  ["pay", "queue", false],
  ["pay", "ledger", true],
  ["queue", "notify", false],
];
const at = (id: string) => nodes.find((n) => n.id === id)!;

function PathVisual() {
  return (
    <Frame title="REL-2041 / request path" meta="4 hops · p95 182ms">
      <svg viewBox="0 0 830 500" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <pattern id="tv-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.04)" />
          </pattern>
        </defs>
        <rect width="830" height="500" fill="url(#tv-grid)" />
        {edges.map(([a, b, on]) => {
          const A = at(a);
          const B = at(b);
          const mx = (A.x + B.x) / 2;
          const d = `M${A.x} ${A.y} C${mx} ${A.y} ${mx} ${B.y} ${B.x} ${B.y}`;
          return (
            <g key={a + b}>
              <path d={d} fill="none" stroke={on ? "rgba(34,197,94,0.35)" : "rgba(255,255,255,0.12)"} strokeWidth={on ? 2 : 1.25} strokeDasharray={on ? undefined : "4 6"} />
              {on && <path d={d} fill="none" stroke="#4ade80" strokeWidth="2" strokeDasharray="10 190" className="tv-flow" />}
            </g>
          );
        })}
        {nodes.map((n, i) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            {n.on && <circle r="30" fill="rgba(34,197,94,0.12)" />}
            <circle r="18" fill="#00080b" stroke={n.on ? "#22c55e" : "rgba(255,255,255,0.18)"} strokeWidth="1.5" />
            <text y="5" textAnchor="middle" fontFamily="var(--font-geist-mono)" fontSize="13" fill={n.on ? "#4ade80" : "#55839e"}>
              {n.on ? nodes.filter((x) => x.on).indexOf(n) + 1 : "·"}
            </text>
            <text y={n.y < 200 ? -34 : 50} textAnchor="middle" fontFamily="var(--font-geist-mono)" fontSize="13" letterSpacing="0.5" fill={n.on ? "#f0f6fa" : "#91adbf"} opacity={n.on ? 1 : 0.7}>
              {n.label.toUpperCase()}
            </text>
            {i === 6 && (
              <g transform="translate(-58 -62)">
                <rect width="116" height="24" rx="6" fill="rgba(34,197,94,0.14)" stroke="rgba(34,197,94,0.5)" />
                <text x="58" y="16" textAnchor="middle" fontFamily="var(--font-geist-mono)" fontSize="11" fill="#4ade80">
                  WRITE CONFIRMED
                </text>
              </g>
            )}
          </g>
        ))}
      </svg>
    </Frame>
  );
}

/* 2. Working, reproducible build */
const stages = [
  ["Lint", "0:12"],
  ["Unit", "1,284"],
  ["Integration", "312"],
  ["E2E", "48"],
  ["Staging", "live"],
];
const logLines: [string, string, string][] = [
  ["00:00", "$ make release REL=2041", "text-fog"],
  ["00:01", "→ pinned toolchain node@24.4 pnpm@10", "text-slate-300"],
  ["00:12", "✓ lint, typecheck  0 errors", "text-mint"],
  ["01:48", "✓ unit  1,284 passed  coverage 91.2%", "text-mint"],
  ["04:06", "✓ integration  312 passed  (postgres, redis)", "text-mint"],
  ["06:31", "✓ e2e  48 passed  chromium, webkit", "text-mint"],
  ["07:02", "→ image sha256:9f3c…a17e  reproducible", "text-slate-300"],
  ["07:40", "✓ deployed to staging  health 200", "text-mint"],
];

function BuildVisual() {
  return (
    <Frame title="REL-2041 / build pipeline" meta="build #8812 · 7m 40s">
      <div className="flex h-full flex-col gap-4 p-4 md:gap-6 md:p-6">
        <div className="grid grid-cols-5 gap-1.5 md:gap-2.5">
          {stages.map(([name, val], i) => (
            <div key={name} className="relative rounded-lg border border-glow/30 bg-glow/[0.06] px-2 py-2.5 md:px-3 md:py-3">
              <div className="flex items-center gap-1.5">
                <span className="grid size-3.5 place-items-center rounded-full bg-glow md:size-4">
                  <Check className="size-2.5 text-ink-950 md:size-3" strokeWidth={3} aria-hidden />
                </span>
                <span className="truncate font-mono text-[9px] uppercase tracking-[0.04em] text-fog md:text-[11px]">{name}</span>
              </div>
              <p className="mt-1.5 font-mono text-[12px] text-mint md:mt-2 md:text-[16px]">{val}</p>
              {i < stages.length - 1 && <span className="absolute -right-2 top-1/2 hidden h-px w-2.5 bg-glow/40 md:block" />}
            </div>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-hidden rounded-lg border border-white/8 bg-ink-950/80 p-3 font-mono text-[10.5px] leading-[1.75] md:p-4 md:text-[13px]">
          {logLines.map(([t, line, color], i) => (
            <div key={t} className="tv-line flex gap-3 whitespace-nowrap md:gap-4" style={{ animationDelay: `${i * 120}ms` }}>
              <span className="text-ink-500">{t}</span>
              <span className={cn("truncate", color)}>{line}</span>
            </div>
          ))}
          <span className="mt-1 inline-block h-[1.1em] w-[0.55em] translate-y-[2px] animate-caret bg-mint/80" />
        </div>
      </div>
    </Frame>
  );
}

/* 3. Full log of every decision */
const lanes: { name: string; bars: [number, number][]; hit?: number }[] = [
  { name: "Architecture", bars: [[0, 6], [14, 3]] },
  { name: "API design", bars: [[3, 7], [18, 4]] },
  { name: "Data model", bars: [[5, 5], [21, 3]] },
  { name: "Security", bars: [[8, 3], [16, 2], [30, 4]] },
  { name: "Performance", bars: [[12, 4], [26, 6]] },
  { name: "UX research", bars: [[1, 5], [11, 6]] },
  { name: "Testing", bars: [[9, 4], [19, 8], [31, 5]] },
  { name: "Release", bars: [[28, 3], [35, 4]], hit: 37 },
];
const SPAN = 40;

function LogVisual() {
  return (
    <Frame title="REL-2041 / decision log" meta="142 decisions · 40 days">
      <div className="flex h-full flex-col p-4 md:p-6">
        <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-slate-300 md:text-[11px]">
          <span>Decisions over time</span>
          <span className="flex items-center gap-1.5 text-mint">
            <span className="size-1.5 rounded-full bg-mint" /> Shipped day 37
          </span>
        </div>
        <div className="relative mt-4 flex min-h-0 flex-1 flex-col justify-between md:mt-6">
          <div className="pointer-events-none absolute inset-y-0 left-[30%] right-0 grid grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="border-l border-dashed border-white/8" />
            ))}
          </div>
          {lanes.map((lane, li) => (
            <div key={lane.name} className="relative flex items-center">
              <span className="w-[30%] truncate pr-3 font-mono text-[9.5px] uppercase tracking-[0.04em] text-slate-300 md:text-[11px]">
                {lane.name}
              </span>
              <span className="relative h-2.5 flex-1 md:h-3.5">
                {lane.bars.map(([s, w]) => (
                  <span
                    key={s}
                    className={cn(
                      "tv-bar absolute inset-y-0 rounded-[3px]",
                      lane.hit ? "bg-glow/80" : "bg-ink-500/55",
                    )}
                    style={{ left: `${(s / SPAN) * 100}%`, width: `${(w / SPAN) * 100}%`, animationDelay: `${li * 60}ms` }}
                  />
                ))}
                {lane.hit && (
                  <span
                    className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink-900 bg-mint shadow-[0_0_12px_rgba(74,222,128,0.8)] md:size-3.5"
                    style={{ left: `${(lane.hit / SPAN) * 100}%` }}
                  />
                )}
              </span>
            </div>
          ))}
        </div>
        <div className="ml-[30%] mt-3 flex justify-between font-mono text-[9.5px] text-ink-500 md:text-[11px]">
          <span>D0</span>
          <span>D10</span>
          <span>D20</span>
          <span>D30</span>
          <span>D40</span>
        </div>
      </div>
    </Frame>
  );
}

/* 4. Developer-ready handover */
const handover = ["Runbook and on-call guide", "Architecture decision records", "Dashboards and alerts", "Load test report", "Knowledge transfer sessions"];

function HandoverVisual() {
  return (
    <Frame title="REL-2041 / handover" meta="ready for your team">
      <div className="grid h-full grid-cols-1 gap-3 p-4 sm:grid-cols-[1.25fr_1fr] md:gap-5 md:p-6">
        <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-white/8 bg-ink-950/80">
          <div className="border-b border-white/8 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.06em] text-slate-300 md:text-[11px]">
            payments/retry.ts
          </div>
          <pre className="flex-1 overflow-hidden p-3 font-mono text-[10px] leading-[1.75] text-slate-300 md:text-[12.5px]">
            <span className="block text-ink-500">{"// owner: payments-team"}</span>
            <span className="block">{"export async function charge(o) {"}</span>
            <span className="block rounded-[3px] bg-red-500/10 text-red-300">{"-  return psp.charge(o)"}</span>
            <span className="block rounded-[3px] bg-glow/10 text-mint">{"+  const key = idem(o.id)"}</span>
            <span className="block rounded-[3px] bg-glow/10 text-mint">{"+  return psp.charge(o, { key })"}</span>
            <span className="block">{"}"}</span>
            <span className="mt-2 block text-ink-500">{"// see ADR-017, runbook §4.2"}</span>
          </pre>
        </div>
        <div className="flex min-h-0 flex-col gap-2 md:gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-slate-300 md:text-[11px]">Handover checklist</span>
          {handover.map((item) => (
            <div key={item} className="flex items-center gap-2.5 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 md:py-2.5">
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-glow">
                <Check className="size-3 text-ink-950" strokeWidth={3} aria-hidden />
              </span>
              <span className="truncate text-[11.5px] text-fog md:text-[13.5px]">{item}</span>
            </div>
          ))}
          <div className="mt-auto rounded-lg border border-glow/40 bg-glow/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.06em] text-mint md:text-[11px]">
            Status → Owned by your team
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const traceVisuals = [PathVisual, BuildVisual, LogVisual, HandoverVisual];
