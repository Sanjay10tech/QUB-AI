import { ArrowUpRight, Clock3 } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { AppliedAiDiagram } from "./research/AppliedAiDiagram";
import { ArchitectureDiagram } from "./research/ArchitectureDiagram";

const articles = [
  {
    category: "Software architecture",
    date: "10 DEC 2026",
    read: "6 MIN READ",
    title: "Designing software that stays understandable under change.",
    summary: "Boundaries, observability and small decisions that make a growing codebase easier to work in.",
    diagram: "architecture",
    tone: "green",
  },
  {
    category: "Applied AI",
    date: "10 DEC 2026",
    read: "8 MIN READ",
    title: "A practical path from AI prototype to production.",
    summary: "How to make model-powered features useful, measurable and safe to operate in a real product.",
    diagram: "applied-ai",
    tone: "gold",
  },
];

export function Research() {
  return (
    <Section id="research" tone="dark" labelledBy="research-heading" className="research-section overflow-hidden border-t border-white/[0.06]">
      <div aria-hidden className="pointer-events-none absolute inset-0 research-dots" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(34,197,94,0.08),transparent_72%)]" />
      <ScrollReveal className="container-x relative">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-[720px]">
            <div data-motion><Eyebrow>Notes from the engineering floor</Eyebrow></div>
            <h2 data-motion id="research-heading" className="mt-6 font-mono text-[34px] font-medium leading-[1.04] tracking-[-0.045em] text-fog text-balance md:text-[48px] xl:text-[56px]">Blog &amp; research.</h2>
          </div>
          <p data-motion className="max-w-[420px] text-[15px] leading-[1.7] text-slate-300 md:text-[16px]">Practical thinking on software architecture, cloud platforms and AI systems built to work beyond the demo.</p>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-7">
          {articles.map((article) => (
            <article key={article.title} data-motion className="research-card group relative overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#061116]/90 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-mint/30 hover:shadow-[0_24px_70px_-38px_rgba(34,197,94,0.4)]">
              <div className="relative aspect-[1.78] overflow-hidden border-b border-white/[0.07] bg-[#081719]">
                {article.diagram === "architecture" ? <ArchitectureDiagram /> : <AppliedAiDiagram />}
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061116]/65 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#020b0ddd] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-fog backdrop-blur-md sm:left-6 sm:top-6 sm:text-[10px]">
                  <span className={`size-1.5 rounded-full ${article.tone === "green" ? "bg-mint shadow-[0_0_10px_#4ade80]" : "bg-gold-300 shadow-[0_0_10px_#e6c766]"}`} />{article.category}
                </span>
                <span className="absolute bottom-5 right-5 grid size-10 place-items-center rounded-full border border-white/20 bg-black/30 text-fog backdrop-blur-md transition-[background-color,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-mint group-hover:text-ink-950 sm:bottom-6 sm:right-6"><ArrowUpRight aria-hidden className="size-4" /></span>
              </div>
              <div className="p-5 sm:p-7 lg:p-8">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-[0.1em] text-slate-300/50 sm:text-[10px]">
                  <time dateTime="2026-12-10">{article.date}</time><span aria-hidden className="size-1 rounded-full bg-white/20" /><span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden className="size-3" />{article.read}</span>
                </div>
                <h3 className="mt-4 max-w-[600px] text-[23px] font-medium leading-[1.15] tracking-[-0.025em] text-fog text-balance sm:text-[27px] lg:text-[30px]">{article.title}</h3>
                <p className="mt-3 max-w-[560px] text-[14px] leading-[1.7] text-slate-300/75 sm:text-[15px]">{article.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </Section>
  );
}
