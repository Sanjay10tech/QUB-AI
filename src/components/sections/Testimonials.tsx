import { Quote } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <Section id="testimonials" tone="dark" rounded labelledBy="testimonials-heading">
      <div className="container-x">
        <Eyebrow className="mb-8">Testimonials</Eyebrow>
        <h2 id="testimonials-heading" className="sr-only">
          What clients say
        </h2>
        <Reveal stagger={0.1} className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} data-reveal>
              <SpotlightCard className="flex h-full flex-col p-8">
                <Quote aria-hidden className="size-7 text-gold-400" strokeWidth={1.5} />
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-fog">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-medium">{t.name}</p>
                  <p className="mono-label mt-1 text-slate-300">{t.role}</p>
                </figcaption>
              </SpotlightCard>
            </figure>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
