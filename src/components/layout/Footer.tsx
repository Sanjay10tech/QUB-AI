import { AnchorLink } from "@/components/ui/AnchorLink";
import { SocialIcon } from "@/components/ui/SocialIcon";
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
            <ul className="mt-6 flex gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-white/12 text-slate-300 transition-colors hover:border-gold-400 hover:text-gold-300"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h2 className="mono-label text-gold-300">{col.title}</h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <AnchorLink
                        href={l.href}
                        className="text-[15px] text-slate-300 transition-colors hover:text-fog"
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

        <div className="mt-16 flex flex-col gap-5 border-t border-white/8 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="mono-label text-[11px] text-slate-300/80">
            © 2025 {site.name}. All rights reserved. Fictional studio for demonstration.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${site.email}`} className="mono-label text-[11px] text-slate-300 hover:text-gold-300">
              {site.email}
            </a>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
