import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { perks, roles } from "@/data/careers";
import { site } from "@/data/site";

export function Careers() {
  return (
    <Section id="careers" tone="dark" labelledBy="careers-heading" className="border-t border-white/8">
      <GlowBackground grid={false} className="opacity-40" />
      <div className="container-x relative">
        <Reveal stagger={0.1} className="max-w-2xl">
          <div data-reveal>
            <Eyebrow>Careers</Eyebrow>
          </div>
          <div data-reveal className="mt-6">
            <SectionHeading id="careers-heading">Join a team that takes pride in the details.</SectionHeading>
          </div>
          <p data-reveal className="mt-6 text-lg leading-relaxed text-slate-300">
            We hire slowly, pay well and give people room to do the best work of their careers. These roles are open
            now.
          </p>
        </Reveal>

        <Reveal stagger={0.06} className="mt-14">
          <ul className="border-t border-white/10">
            {roles.map((r) => (
              <li key={r.title} data-reveal className="border-b border-white/10">
                <a
                  href={`mailto:${site.careersEmail}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                  className="group grid items-center gap-2 py-6 transition-colors duration-300 hover:bg-white/[0.03] md:grid-cols-[1.4fr_1fr_1fr_auto] md:gap-6 md:px-3"
                >
                  <span className="text-xl font-medium tracking-tight transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5">
                    {r.title}
                  </span>
                  <span className="mono-label text-slate-300">{r.team}</span>
                  <span className="mono-label text-[12px] text-slate-300">
                    {r.location} · {r.type}
                  </span>
                  <span className="mono-label inline-flex items-center gap-2 text-[12px] text-gold-300">
                    Apply
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] text-slate-300">
            Don&apos;t see your role?{" "}
            <a
              href={`mailto:${site.careersEmail}?subject=${encodeURIComponent("Open application")}`}
              className="-my-3 inline-block py-3 text-gold-300 underline decoration-gold-400/40 underline-offset-4 hover:decoration-gold-300"
            >
              Send us an open application
            </a>
            .
          </p>
        </Reveal>

        <Reveal stagger={0.07} className="mt-16 grid gap-px overflow-hidden rounded-card border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map(({ title, description, icon: Icon }) => (
            <div key={title} data-reveal className="bg-ink-950 p-7">
              <Icon aria-hidden className="size-5 text-gold-300" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-medium">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-300">{description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
