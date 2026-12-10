"use client";

import { useState } from "react";
import { Check, ChevronRight, Circle, FileCode2, GitBranch, Globe2, ShieldCheck } from "lucide-react";

const steps = [
  { label: "Request", icon: Globe2, method: "POST", path: "/api/v2/orders", body: "{ cartId: 'c_…', retryKey: 'r_…' }", note: "Request captured at the edge." },
  { label: "Response", icon: GitBranch, method: "201 CREATED", path: "order service → ledger", body: "orderId: 'ord_…' · status: accepted", note: "The request returned a second order for the same retry key." },
  { label: "Test", icon: FileCode2, method: "REPRODUCE", path: "integration / retry-same-key", body: "expect(second.orderId).toBe(first.orderId)", note: "The same request sequence reproduces the behavior." },
  { label: "Resolution", icon: ShieldCheck, method: "RE-TEST", path: "idempotency guard · verified", body: "same key → same order · no duplicate write", note: "The original test now passes against the updated behavior." },
];

export function FindingTrace() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Icon = step.icon;
  return (
    <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#061116] shadow-[0_28px_100px_-48px_rgba(34,197,94,.32)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl border border-mint/20 bg-mint/[0.08] text-mint"><Icon aria-hidden className="size-4" /></span><div><p className="font-mono text-[10px] uppercase tracking-[.12em] text-fog">Finding trace</p><p className="mt-1 font-mono text-[9px] text-slate-300/45">ILLUSTRATIVE REQUEST SEQUENCE</p></div></div>
        <span className="inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[.08em] text-mint"><span className="size-1.5 rounded-full bg-mint" /> Evidence attached</span>
      </div>
      <div className="grid md:grid-cols-[190px_minmax(0,1fr)]">
        <div role="tablist" aria-label="Finding trace steps" className="flex gap-1 overflow-x-auto border-b border-white/[0.08] p-2 md:flex-col md:border-b-0 md:border-r md:p-3">
          {steps.map((item, index) => {
            const TabIcon = item.icon;
            return <button key={item.label} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`flex min-h-10 shrink-0 items-center gap-2.5 rounded-lg px-3 text-left font-mono text-[9px] uppercase tracking-[.08em] transition-colors focus-visible:outline-2 focus-visible:outline-mint md:w-full ${active === index ? "bg-mint/[0.09] text-mint" : "text-slate-300/55 hover:bg-white/[0.04] hover:text-fog"}`}><TabIcon aria-hidden className="size-3.5" />{item.label}<ChevronRight aria-hidden className={`ml-auto hidden size-3.5 md:block ${active === index ? "opacity-100" : "opacity-0"}`} /></button>;
          })}
        </div>
        <div role="tabpanel" className="min-w-0 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3"><span className="font-mono text-[9px] uppercase tracking-[.1em] text-slate-300/45">Step 0{active + 1} / {step.label}</span><span className="font-mono text-[8px] text-slate-300/35">TRACE ID / NF-ORD-014</span></div>
          <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#03090c]">
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3"><span className="flex gap-1.5"><Circle className="size-2 fill-white/20 text-white/20" /><Circle className="size-2 fill-white/20 text-white/20" /><Circle className="size-2 fill-white/20 text-white/20" /></span><span className="ml-2 font-mono text-[9px] text-slate-300/40">trace-event.log</span><span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[8px] text-mint"><Check aria-hidden className="size-3" /> CAPTURED</span></div>
            <div className="grid gap-3 p-4 font-mono text-[10px] sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-x-5 sm:gap-y-3 sm:p-5"><span className="text-slate-300/40">EVENT</span><span className="text-mint">{step.method}</span><span className="text-slate-300/40">PATH</span><span className="break-words text-fog/80">{step.path}</span><span className="text-slate-300/40">PAYLOAD</span><code className="break-words text-gold-300">{step.body}</code></div>
          </div>
          <p className="mt-4 flex items-start gap-2.5 text-[12px] leading-relaxed text-slate-300"><span className="mt-1 size-1.5 shrink-0 rounded-full bg-mint" />{step.note}</p>
          <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4"><div className="flex gap-1.5">{steps.map((s, i) => <span key={s.label} className={`h-1 rounded-full transition-all ${i === active ? "w-8 bg-mint" : "w-3 bg-white/15"}`} />)}</div><button type="button" onClick={() => setActive((active + 1) % steps.length)} className="inline-flex min-h-9 items-center gap-2 font-mono text-[9px] uppercase tracking-[.08em] text-slate-300 transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-mint">Next step <ChevronRight aria-hidden className="size-3.5" /></button></div>
        </div>
      </div>
    </div>
  );
}
