import { ArrowDownLeft, ArrowUpRight, Check, ChevronRight, Fingerprint, Radio, ShieldCheck } from "lucide-react";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

const stages = [
  { label: "REQUEST", value: "POST /api/v2/checkout", detail: "gateway · 24 ms", icon: ArrowUpRight, cls: "wf-request" },
  { label: "RESPONSE", value: "201 · order accepted", detail: "payments · 82 ms", icon: ArrowDownLeft, cls: "wf-response" },
  { label: "VERIFICATION", value: "Checks passed", detail: "contract · integration · e2e", icon: ShieldCheck, cls: "wf-verify" },
];

export function Trace() {
  return (
    <Section id="trace" tone="dark" labelledBy="trace-heading" className="overflow-hidden border-t border-white/[0.06]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_68%_at_82%_48%,rgba(34,197,94,0.12),transparent_72%)]" />
      <ScrollReveal className="container-x relative grid items-center gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="max-w-[520px]">
          <div data-motion><Eyebrow>Engineering, made observable</Eyebrow></div>
          <h2 data-motion id="trace-heading" className="mt-7 max-w-[510px] font-mono text-[34px] font-medium leading-[1.04] tracking-[-0.045em] text-fog text-balance md:text-[48px] xl:text-[58px]">
            Proof you can act on.
          </h2>
          <p data-motion className="mt-6 max-w-[470px] text-[16px] leading-[1.75] text-slate-300 md:text-[18px]">
            See how a request moves through your product, what comes back, and which checks confirm the change. Every handoff is clear enough to review and useful enough to act on.
          </p>
          <AnchorLink href="#work" className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-glow/50 bg-glow/10 px-5 font-mono text-[12px] uppercase tracking-[0.08em] text-mint transition-[background-color,border-color,box-shadow] duration-300 hover:border-mint hover:bg-glow/15 hover:shadow-[0_0_28px_-12px_rgba(74,222,128,0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint">
            Explore our engineering <ChevronRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </AnchorLink>
        </div>

        <div data-motion className="relative isolate mx-auto w-full max-w-[760px] overflow-hidden rounded-[26px] border border-white/10 bg-[#061116]/90 p-5 shadow-[0_30px_100px_-45px_rgba(34,197,94,0.35)] sm:p-8 lg:p-9">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.07),transparent_58%)]" />
          <div className="relative mb-7 flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-2.5"><span className="size-2 rounded-full bg-mint shadow-[0_0_12px_rgba(74,222,128,0.85)] animate-pulse-dot" /><span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">Request trace / 08F2</span></div>
            <span className="font-mono text-[10px] text-white/35">LIVE PATH</span>
          </div>
          <div className="relative grid gap-4 md:grid-cols-3 md:gap-3">
            <svg aria-hidden viewBox="0 0 900 180" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[40px] hidden h-[150px] w-full overflow-visible md:block">
              <path d="M130 30 C170 30 145 125 300 125 S420 30 450 30 S500 125 600 125 S760 30 780 30" fill="none" stroke="rgba(74,222,128,.18)" strokeWidth="2" />
              <path d="M130 30 C170 30 145 125 300 125 S420 30 450 30 S500 125 600 125 S760 30 780 30" fill="none" stroke="#4ade80" strokeWidth="2" strokeDasharray="7 14" className="wf-line" />
            </svg>
            {stages.map(({ label, value, detail, icon: Icon, cls }, index) => (
              <article key={label} className={`relative ${cls} rounded-2xl border border-white/10 bg-[#09171c]/95 p-4 shadow-[0_12px_30px_-20px_rgba(0,0,0,.9)] sm:p-5`}>
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-slate-300/70">0{index + 1} / {label}</span>
                  <span className="grid size-8 place-items-center rounded-lg border border-mint/20 bg-mint/[0.07] text-mint"><Icon aria-hidden className="size-4" /></span>
                </div>
                <p className="font-mono text-[12px] font-medium text-fog sm:text-[13px]">{value}</p>
                <p className="mt-2 font-mono text-[10px] text-slate-300/55">{detail}</p>
                {index === 2 && <div className="mt-4 flex items-center gap-1.5 text-[10px] font-mono text-mint"><Check aria-hidden className="size-3.5" /> READY TO SHIP</div>}
              </article>
            ))}
          </div>
          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-black/20 px-4 py-3">
            <span className="flex items-center gap-2 font-mono text-[10px] text-slate-300/65"><Radio aria-hidden className="size-3.5 text-mint" /> CORRELATED ACROSS SERVICES</span>
            <span className="flex items-center gap-2 font-mono text-[10px] text-slate-300/65"><Fingerprint aria-hidden className="size-3.5 text-gold-300" /> REPRODUCIBLE EVIDENCE</span>
          </div>
          <div aria-hidden className="wf-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/50 to-transparent" />
        </div>
      </ScrollReveal>
    </Section>
  );
}
