import { AnchorLink } from "@/components/ui/AnchorLink";
import { footerColumns } from "@/data/footer";
import { site } from "@/data/site";
import { BackToTop } from "./BackToTop";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-ink-950 pb-10 pt-16 text-fog">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-[15px] leading-relaxed text-slate-300">{site.description}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-8 md:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="mono-label text-gold-300">{col.title}</p>
                <ul className="mt-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <AnchorLink
                        href={l.href}
                        className="inline-flex min-h-11 min-w-11 items-center text-[15px] text-slate-300 transition-colors hover:text-fog"
                      >
                        {l.label}
                      </AnchorLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono-label text-slate-300">
            © {site.copyrightYear} {site.name}. All rights reserved. Fictional studio for demonstration.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={`mailto:${site.email}`} className="mono-label inline-flex min-h-11 items-center text-slate-300 hover:text-gold-300">
              {site.email}
            </a>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
