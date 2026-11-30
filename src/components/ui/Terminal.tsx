"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const LINES: { text: string; tone?: "dim" | "ok" | "gold" }[] = [
  { text: "$ forge init payments-platform", tone: "dim" },
  { text: "✓ scaffolded monorepo (api, web, mobile)", tone: "ok" },
  { text: "✓ provisioned infra: eu-west-1, us-east-1", tone: "ok" },
  { text: "$ forge test --all", tone: "dim" },
  { text: "  1,284 passed · 0 failed · 94% coverage", tone: "ok" },
  { text: "$ forge ship --env production", tone: "dim" },
  { text: "→ rolled out to 100% in 4m 12s", tone: "gold" },
];

const toneClass = { dim: "text-slate-300", ok: "text-mint", gold: "text-gold-300" } as const;

export function Terminal() {
  const reduced = useReducedMotion();
  // Starts empty on the server and types in on the client, so nothing is replaced after paint.
  const [typed, setTyped] = useState(0);
  const count = reduced ? LINES.length : typed;

  useEffect(() => {
    if (reduced) return;
    let i = 0;
    let timer = 0;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        i += 1;
        setTyped(i);
        if (i >= LINES.length) window.clearInterval(timer);
      }, 480);
    }, 600);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [reduced]);

  return (
    <div
      role="img"
      aria-label="Terminal showing a project being scaffolded, tested and shipped to production"
      className="w-full overflow-hidden rounded-card border border-white/10 bg-ink-900/80 shadow-[0_30px_80px_-30px_rgba(34,197,94,0.35)] backdrop-blur"
    >
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="mono-label ml-3 text-slate-300">northforge ~ deploy</span>
      </div>
      <div aria-hidden className="h-[236px] overflow-hidden p-5 font-mono text-[12.5px] leading-[1.75] sm:text-[13px]">
        {LINES.slice(0, count).map((l, i) => (
          <div key={i} className={toneClass[l.tone ?? "dim"]}>
            {l.text}
          </div>
        ))}
        <span className="inline-block h-4 w-2 translate-y-0.5 bg-mint animate-caret" />
      </div>
    </div>
  );
}
