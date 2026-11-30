import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { aboutNarrative, values } from "@/data/about";
import { aboutStats } from "@/data/stats";

export function About() {
  return (
    <Section id="about" tone="dark" rounded labelledBy="about-heading">
      <GlowBackground grid={false} className="opacity-50" />
      <div className="container-x relative">
        <Reveal>
          <Eyebrow>About</Eyebrow>
          <h2 id="about-heading" className="sr-only">
            About Northforge Labs
          </h2>
        </Reveal>
        <ScrollWords
          text={aboutNarrative}
          className="mt-8 max-w-5xl text-[26px] font-medium leading-[1.3] tracking-[-0.02em] md:text-[40px] md:leading-[1.25]"
        />

        <Reveal stagger={0.08} className="mt-20 overflow-hidden rounded-card border border-white/10 bg-white/10">
          <dl className="grid grid-cols-2 gap-px lg:grid-cols-4">
            {aboutStats.map((s) => (
              <div key={s.label} data-reveal className="flex flex-col-reverse justify-end bg-ink-950 p-6 md:p-8">
                <dt className="mono-label mt-4 leading-snug text-slate-300">{s.label}</dt>
                <dd className="font-mono text-[34px] font-medium leading-none tracking-tight text-gold-300 md:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal stagger={0.08} className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, description, icon: Icon }) => (
            <div key={title} data-reveal>
              <SpotlightCard className="h-full p-6">
                <Icon aria-hidden className="size-6 text-gold-300" strokeWidth={1.5} />
                <h3 className="mt-5 text-xl font-medium">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{description}</p>
              </SpotlightCard>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
