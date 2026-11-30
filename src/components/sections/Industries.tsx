import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { industries } from "@/data/industries";
import { slug } from "@/lib/slug";

export function Industries() {
  return (
    <Section id="industries" tone="dark" rounded labelledBy="industries-heading">
      <GlowBackground grid={false} className="opacity-40" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal stagger={0.1} className="lg:sticky lg:top-32 lg:self-start">
          <div data-reveal>
            <Eyebrow>Industries</Eyebrow>
          </div>
          <div data-reveal className="mt-6">
            <SectionHeading id="industries-heading">Deep context in the sectors where software has to be right.</SectionHeading>
          </div>
          <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">
            Regulated, high-volume or safety-critical: we have shipped in each of these, and we bring the playbooks
            with us.
          </p>
        </Reveal>

        <Reveal stagger={0.07}>
          <ul className="border-t border-white/10">
            {industries.map((ind, i) => (
              <li key={ind.name} id={`industry-${slug(ind.name)}`} data-anchor data-reveal className="border-b border-white/10">
                <div className="group grid gap-3 py-8 transition-colors duration-300 hover:bg-white/[0.02] sm:grid-cols-[56px_1fr_auto] sm:items-start sm:gap-6 sm:px-3">
                  <span className="font-mono text-sm text-gold-400">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5 md:text-3xl">
                      {ind.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300">{ind.description}</p>
                    <p className="mono-label mt-4 text-mint/80">{ind.examples}</p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="hidden size-6 -translate-x-2 text-gold-300 opacity-0 transition-[transform,opacity] duration-300 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100 sm:block"
                  />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
