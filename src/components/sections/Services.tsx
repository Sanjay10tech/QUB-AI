import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { services } from "@/data/services";
import { slug } from "@/lib/slug";

export function Services() {
  return (
    <Section id="services" tone="cream" rounded labelledBy="services-heading">
      <div className="container-x">
        <Reveal stagger={0.1} className="max-w-2xl">
          <div data-reveal>
            <Eyebrow tone="cream">Services</Eyebrow>
          </div>
          <div data-reveal className="mt-6">
            <SectionHeading id="services-heading" tone="cream">
              Everything it takes to ship and run modern software.
            </SectionHeading>
          </div>
          <p data-reveal className="mt-6 text-lg leading-relaxed text-ink-cream/70">
            Engage us for a single capability or as an embedded product team. Either way you work with the same
            senior people from kickoff to on-call.
          </p>
        </Reveal>

        <Reveal stagger={0.08} className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, icon: Icon, tags }) => (
            <article
              key={title}
              id={`service-${slug(title)}`}
              data-anchor
              data-reveal
              className="group relative flex flex-col overflow-hidden rounded-card border border-cream-200 bg-cream-100 p-7 shadow-cream-card transition-[transform,border-color,box-shadow] duration-300 ease-out-expo hover:-translate-y-1.5 hover:border-gold-400 hover:shadow-[0_20px_40px_-16px_rgba(168,132,31,0.35)]"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-gold-400/50 bg-cream-50 text-gold-600 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-ink-950">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-6 text-2xl font-medium leading-tight tracking-tight">{title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-cream/70">{description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
                {tags.map((t) => (
                  <li key={t}>
                    <Tag tone="cream">{t}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
