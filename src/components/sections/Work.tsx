import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Parallax } from "@/components/ui/Parallax";
import { ProjectReveal } from "@/components/ui/ProjectReveal";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { caseStudies } from "@/data/work";
import { cn } from "@/lib/cn";

const alts: Record<string, string> = {
  atlas: "Generated illustration of a freight route network with a live ETA card",
  ledger: "Generated illustration of ledger rows next to a rising balance chart",
  relay: "Generated illustration of an appointment calendar with a reminder notification",
};

export function Work() {
  return (
    <Section id="work" tone="cream" rounded labelledBy="work-heading">
      <div className="container-x">
        <Reveal stagger={0.1} className="max-w-2xl">
          <div data-reveal>
            <Eyebrow tone="cream">Our work</Eyebrow>
          </div>
          <div data-reveal className="mt-6">
            <SectionHeading id="work-heading" tone="cream">
              Products in production, measured by what changed for the business.
            </SectionHeading>
          </div>
        </Reveal>

        <div className="mt-16 space-y-20 lg:space-y-28">
          {caseStudies.map((c, i) => (
            <ProjectReveal
              key={c.slug}
              id={`work-${c.slug}`}
              index={i}
              className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
            >
              <a
                href="#contact"
                aria-label={`Discuss a project like ${c.title}`}
                className={cn(
                  "relative block aspect-[16/10] overflow-hidden rounded-panel border border-cream-200 bg-ink-900 shadow-cream-card transition-[transform,box-shadow,scale] duration-500 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_22px_48px_-24px_rgba(11,26,20,.3)] focus-visible:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 lg:col-span-7",
                  i % 2 === 1 && "lg:order-2",
                )}
              >
                {/* amount={2}: Parallax makes the child 108% tall, so object-cover crops only about 4% per side and the art's labels stay visible. */}
                <Parallax amount={2} className="relative w-full">
                  <Image
                    src={`/work/${c.slug}.svg`}
                    alt={alts[c.slug]}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 700px, 100vw"
                    data-project-image
                    className="object-cover"
                  />
                </Parallax>
                <span className="absolute bottom-5 right-5 inline-flex size-12 items-center justify-center rounded-full bg-gold-400 text-ink-950 transition-[opacity,transform] duration-300 ease-out-expo [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100">
                  <ArrowUpRight aria-hidden className="size-5" />
                </span>
              </a>

              <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-1")}>
                <p className="mono-label text-gold-600">
                  {String(i + 1).padStart(2, "0")} · {c.client}
                </p>
                <h3 className="mt-4 text-[28px] font-medium leading-[1.12] tracking-[-0.02em] text-balance md:text-4xl">
                  {c.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-cream/70">{c.summary}</p>
                <dl className="mt-8 grid grid-cols-3 gap-3">
                  {c.metrics.map((m) => (
                    <div key={m.label} data-project-metric className="flex flex-col-reverse justify-end rounded-card border border-cream-200 bg-cream-100 px-3 py-4 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-gold-400/50 hover:shadow-[0_10px_24px_-16px_rgba(11,26,20,.35)] sm:px-4">
                      <dt className="mono-label mt-1.5 text-[12px] leading-snug text-ink-cream/70">{m.label}</dt>
                      <dd className="font-mono text-xl font-medium tracking-tight md:text-2xl">{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Case study tags">
                  {c.tags.map((t) => (
                    <li key={t}>
                      <Tag tone="cream">{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </ProjectReveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
