import { ArrowUpRight, Check, CircleCheck, GitBranch, GitCommitHorizontal, ShieldCheck } from "lucide-react";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

const releases = [
  { version: "v0.8.0", title: "Change scoped", detail: "PR opened · review ready", state: "complete" },
  { version: "v0.8.1", title: "Checks passed", detail: "Unit · integration · e2e", state: "complete" },
  { version: "v0.8.2", title: "Staging verified", detail: "Release candidate · signed off", state: "complete" },
  { version: "v0.8.3", title: "Fixed & re-tested", detail: "Ready for production", state: "current" },
];

export function DeliveryLoop() {
  return (
    <Section id="loop" tone="dark" labelledBy="loop-heading" className="overflow-hidden border-t border-white/[0.06]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_75%_at_85%_40%,rgba(34,197,94,0.11),transparent_68%)]" />
      <ScrollReveal className="container-x relative grid items-center gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-20">
        <div className="max-w-[520px]">
          <div data-motion><Eyebrow>Release with confidence</Eyebrow></div>
          <h2 data-motion id="loop-heading" className="mt-7 font-mono text-[34px] font-medium leading-[1.04] tracking-[-0.045em] text-fog text-balance md:text-[48px] xl:text-[58px]">
            At the speed you release. Safely.
          </h2>
          <p data-motion className="mt-6 text-[16px] leading-[1.75] text-slate-300 md:text-[18px]">
            Small, reviewable changes move through automated checks, staging and a clear sign-off. If a check finds a problem, the fix returns through the same path and is tested again before release.
          </p>
          <AnchorLink href="#contact" className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-glow/50 bg-glow/10 px-5 font-mono text-[12px] uppercase tracking-[0.08em] text-mint transition-[background-color,border-color,box-shadow] duration-300 hover:border-mint hover:bg-glow/15 hover:shadow-[0_0_28px_-12px_rgba(74,222,128,0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint">
            Plan a release path <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </AnchorLink>
        </div>

        <div data-motion className="relative mx-auto w-full max-w-[720px] rounded-[26px] border border-white/10 bg-[#061116]/90 p-5 shadow-[0_30px_100px_-45px_rgba(34,197,94,0.3)] sm:p-8">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
            <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl border border-mint/20 bg-mint/[0.08] text-mint"><GitBranch aria-hidden className="size-4" /></span><div><p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fog">Release pipeline</p><p className="mt-1 font-mono text-[9px] text-slate-300/50">ILLUSTRATIVE WORKFLOW</p></div></div>
            <span className="rounded-full border border-mint/20 bg-mint/[0.07] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-mint">All checks green</span>
          </div>

          <ol className="release-timeline relative mt-7 space-y-3">
            <span aria-hidden className="release-progress-line absolute bottom-4 left-[13px] top-4 w-px sm:left-[15px]" />
            {releases.map((release) => {
              const current = release.state === "current";
              return (
                <li key={release.version} className={`release-step relative grid grid-cols-[30px_minmax(0,1fr)] gap-3 sm:grid-cols-[38px_minmax(0,1fr)] sm:gap-4 ${current ? "is-current" : ""}`}>
                  <span className={`relative z-10 mt-4 grid size-7 place-items-center rounded-full border sm:size-8 ${current ? "border-mint bg-mint text-ink-950 shadow-[0_0_22px_-3px_rgba(74,222,128,0.9)]" : "border-mint/30 bg-[#071318] text-mint"}`}>
                    {current ? <Check aria-hidden className="size-4" /> : <GitCommitHorizontal aria-hidden className="size-4" />}
                  </span>
                  <div className={`rounded-xl border px-4 py-3.5 transition-colors duration-300 sm:px-5 ${current ? "border-mint/30 bg-mint/[0.07]" : "border-white/[0.08] bg-white/[0.02]"}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-2 font-mono text-[10px] text-mint"><span className="text-white/35">{release.version}</span>{release.title}</span>
                      {current && <span className="rounded-full border border-mint/30 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-mint">Fixed & re-tested</span>}
                    </div>
                    <p className="mt-2 font-mono text-[10px] text-slate-300/55">{release.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black/20 px-3.5 py-3 font-mono text-[9px] uppercase tracking-[0.07em] text-slate-300/55">
            <ShieldCheck aria-hidden className="size-3.5 text-mint" /> Reviewable changes <span className="text-white/20">/</span> verified in staging <span className="ml-auto inline-flex items-center gap-1.5 text-mint"><CircleCheck aria-hidden className="size-3.5" /> READY</span>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
