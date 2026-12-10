"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, ChevronRight, CircleDot, Filter, Search, ShieldCheck } from "lucide-react";

const findings = [
  { id: "ENG-014", area: "Payments API", title: "Retry creates a duplicate order", severity: "High", kind: "API", verified: true, evidence: "Replay the same request key; the second response returns the original order." },
  { id: "ENG-021", area: "Account settings", title: "Session remains active after reset", severity: "Review", kind: "Identity", verified: false, evidence: "Reset the credential, then confirm the old session is rejected on the next request." },
  { id: "ENG-027", area: "Checkout UI", title: "Error state hides recovery action", severity: "Medium", kind: "Frontend", verified: true, evidence: "Force a declined response and verify the retry path remains available to keyboard users." },
];

export function ValidatedDashboard() {
  const [active, setActive] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const visible = useMemo(() => findings.filter((finding) => (!verifiedOnly || finding.verified) && `${finding.id} ${finding.area} ${finding.title} ${finding.kind}`.toLowerCase().includes(query.trim().toLowerCase())), [verifiedOnly, query]);
  const selected = visible.find((f) => f.id === findings[active]?.id) ?? visible[0] ?? findings[0];
  const selectedIndex = findings.findIndex((f) => f.id === selected.id);

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#061116] shadow-[0_28px_100px_-45px_rgba(34,197,94,.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl border border-mint/20 bg-mint/[0.08] text-mint"><ShieldCheck aria-hidden className="size-4" /></span><div><p className="font-mono text-[10px] uppercase tracking-[.12em] text-fog">Engineering review</p><p className="mt-1 font-mono text-[9px] text-slate-300/45">ILLUSTRATIVE WORKSPACE</p></div></div>
        <div className="flex items-center gap-2"><button type="button" onClick={() => setVerifiedOnly((v) => !v)} aria-pressed={verifiedOnly} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 px-3 font-mono text-[9px] uppercase tracking-[.08em] text-slate-300 transition-colors hover:border-mint/40 hover:text-fog focus-visible:outline-2 focus-visible:outline-mint"><Filter aria-hidden className="size-3.5" />{verifiedOnly ? "Verified only" : "All signals"}</button><button type="button" aria-label={searchOpen ? "Close search" : "Search findings"} aria-expanded={searchOpen} onClick={() => { setSearchOpen((open) => !open); setQuery(""); }} className="grid size-10 place-items-center rounded-lg border border-white/10 text-slate-300 hover:border-mint/40 hover:text-fog focus-visible:outline-2 focus-visible:outline-mint"><Search aria-hidden className="size-4" /></button></div>
      </div>
      {searchOpen && <div className="border-b border-white/[0.08] px-4 py-3 sm:px-6"><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ID, area or finding" className="w-full rounded-lg border border-white/10 bg-black/25 px-3 py-2 font-mono text-[11px] text-fog placeholder:text-slate-300/35 focus:border-mint/50 focus:outline-none" /></div>}
      <div className="grid lg:grid-cols-[.94fr_1.06fr]">
        <div className="border-b border-white/[0.08] p-3 sm:p-4 lg:border-b-0 lg:border-r">
          <p className="px-2 pb-3 pt-1 font-mono text-[9px] uppercase tracking-[.13em] text-slate-300/45">Reproducible findings</p>
          <div className="space-y-2">
            {visible.map((finding) => {
              const index = findings.findIndex((f) => f.id === finding.id);
              const isActive = selected.id === finding.id;
              return <button key={finding.id} type="button" onClick={() => setActive(index)} aria-pressed={isActive} className={`w-full rounded-xl border p-3.5 text-left transition-[background-color,border-color] focus-visible:outline-2 focus-visible:outline-mint ${isActive ? "border-mint/30 bg-mint/[0.07]" : "border-white/[0.07] bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.04]"}`}>
                <div className="flex items-center justify-between gap-2"><span className="font-mono text-[9px] text-slate-300/45">{finding.id} · {finding.kind}</span><span className={`rounded-full px-2 py-1 font-mono text-[8px] uppercase tracking-[.08em] ${finding.severity === "High" ? "bg-red-400/10 text-red-300" : "bg-gold-300/10 text-gold-300"}`}>{finding.severity}</span></div>
                <span className="mt-2 block text-[13px] font-medium leading-snug text-fog">{finding.title}</span><span className="mt-2 block font-mono text-[9px] text-slate-300/45">{finding.area}</span>
              </button>;
            })}
            {visible.length === 0 && <p className="rounded-xl border border-white/[0.07] px-4 py-6 text-center font-mono text-[10px] text-slate-300/50">No matching findings. Adjust the search or filter.</p>}
          </div>
        </div>
        {visible.length > 0 ? <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3"><span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[8px] uppercase tracking-[.1em] ${selected.verified ? "border-mint/20 bg-mint/[0.07] text-mint" : "border-gold-300/20 bg-gold-300/[0.07] text-gold-300"}`}><span className={`size-1.5 rounded-full ${selected.verified ? "bg-mint" : "bg-gold-300"}`} /> {selected.verified ? "Reproduced" : "Needs review"}</span><span className="font-mono text-[9px] text-slate-300/40">{selected.id}</span></div>
          <h3 className="mt-5 text-[21px] font-medium leading-tight tracking-[-.02em] text-fog sm:text-[25px]">{selected.title}</h3>
          <p className="mt-3 text-[13px] leading-relaxed text-slate-300">A concrete test path is attached so the team can inspect the behavior and verify a change against the same condition.</p>
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-black/25 p-4">
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.1em] text-slate-300/50"><CircleDot aria-hidden className="size-3.5 text-mint" /> Reproduction path</div>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-fog/80">{selected.evidence}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3"><span className="block font-mono text-[8px] uppercase tracking-[.1em] text-slate-300/45">Request</span><span className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-fog"><ArrowUpRight aria-hidden className="size-3 text-mint" /> captured</span></div>
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3"><span className="block font-mono text-[8px] uppercase tracking-[.1em] text-slate-300/45">Expected response</span><span className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-fog"><ArrowDownRight aria-hidden className="size-3 text-mint" /> compared</span></div>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4"><span className="flex items-center gap-2 font-mono text-[9px] text-mint"><Check aria-hidden className="size-3.5" /> Re-test ready</span><button type="button" onClick={() => setActive((selectedIndex + 1) % findings.length)} className="inline-flex min-h-10 items-center gap-2 font-mono text-[9px] uppercase tracking-[.08em] text-slate-300 transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-mint">Next finding <ChevronRight aria-hidden className="size-3.5" /></button></div>
        </div> : <div className="flex items-center justify-center p-8 font-mono text-[10px] uppercase tracking-[.1em] text-slate-300/35">No result selected</div>}
      </div>
    </div>
  );
}
