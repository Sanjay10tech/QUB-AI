import Link from "next/link";
import { site } from "@/data/site";

type LegalSection = { title: string; paragraphs: string[] };

export function LegalPage({ title, updated, intro, sections }: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="min-h-[70vh] bg-ink-950 pb-20 pt-32 text-fog sm:pt-40">
      <div className="container-x mx-auto max-w-4xl">
        <Link href="/" className="mono-label text-mint transition-colors hover:text-fog">QUB AI home</Link>
        <p className="mono-label mt-10 text-gold-300">Legal / QUB AI</p>
        <h1 className="mt-4 text-balance font-mono text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">{title}</h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-slate-300/65">Last updated: {updated}</p>
        <p className="mt-8 max-w-3xl text-base leading-7 text-slate-300">{intro}</p>
        <div className="mt-12 space-y-9 border-t border-white/10 pt-9">
          {sections.map((section) => (
            <section key={section.title} aria-labelledby={`legal-${section.title.toLowerCase().replaceAll(" ", "-")}`}>
              <h2 id={`legal-${section.title.toLowerCase().replaceAll(" ", "-")}`} className="font-mono text-xl font-medium tracking-tight text-fog">{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-300">{paragraph}</p>)}
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-sm leading-6 text-slate-300">
          QUB AI has not provided a verified email or phone contact for legal enquiries. The website contact form is not currently configured to deliver submissions.
        </p>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.08em] text-slate-300/55">{site.name} | {site.locations.join(" | ")}</p>
      </div>
    </article>
  );
}
