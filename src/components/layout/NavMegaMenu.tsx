"use client";

import { useRef } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { megaMenus, type MegaMenuContent } from "@/data/mega-menus";
import { cn } from "@/lib/cn";
import type { MegaMenuKey } from "@/lib/types";

const menuLabels: Record<MegaMenuKey, string> = {
  services: "Services",
  industries: "Industries",
  solutions: "Solutions",
  platform: "Platform",
  work: "Our Work",
  resources: "Resources",
  about: "About",
  process: "How We Work",
};

type Props = {
  menu: MegaMenuKey;
  open: boolean;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
};

export function NavMegaMenu({ menu, open, onNavigate }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const content: MegaMenuContent = megaMenus[menu];

  const moveFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const links = Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    if (!links.length) return;
    event.preventDefault();
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = event.key === "Home" ? 0 : event.key === "End" ? links.length - 1 : event.key === "ArrowDown" ? (index + 1) % links.length : (index <= 0 ? links.length - 1 : index - 1);
    links[next]?.focus();
  };

  return (
    <div
      ref={panelRef}
      id={`menu-panel-${menu}`}
      role="region"
      aria-label={`${menuLabels[menu]} menu`}
      aria-hidden={!open}
      inert={!open}
      data-mega-region
      onKeyDown={moveFocus}
      className={cn(
        "nav-mega-panel absolute left-0 top-[calc(100%+12px)] z-[60] w-full origin-top rounded-[24px] border border-white/[.11] bg-[#020b0ff2] p-4 shadow-[0_30px_100px_-34px_rgba(0,0,0,.82)] backdrop-blur-2xl transition-[opacity,transform,visibility] duration-250 ease-out-expo sm:p-5 lg:p-6",
        open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-[.99] opacity-0",
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="absolute -right-16 -top-32 size-[360px] rounded-full bg-glow/10 blur-[100px]" />
        <div className="absolute -left-32 bottom-[-200px] size-[340px] rounded-full bg-emerald-500/[.06] blur-[100px]" />
      </div>
      <div className="relative grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(220px,.92fr)] lg:gap-4">
        {content.columns.map((column) => (
          <section key={column.title} className="min-w-0 rounded-xl border border-white/[.055] bg-white/[.012] p-3 sm:p-4">
            <h2 className="mono-label border-b border-white/[.08] pb-3 text-[10px] tracking-[.14em] text-fog/85">{column.title}</h2>
            <ul className="mt-2 space-y-0.5">
              {column.items.map(({ title, description, href, icon: Icon }) => (
                <li key={title}>
                  <a
                    href={href}
                    onClick={(event) => onNavigate(event, href)}
                    className="group flex min-h-[58px] items-start gap-2.5 rounded-lg px-2 py-2.5 transition-colors duration-200 hover:bg-white/[.055] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-mint sm:gap-3"
                  >
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-white/[.08] bg-white/[.025] text-slate-300/75 transition-colors group-hover:border-mint/25 group-hover:bg-mint/[.07] group-hover:text-mint"><Icon aria-hidden className="size-3.5" strokeWidth={1.7} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-1 text-[12px] font-medium leading-snug text-fog/90 group-hover:text-white">{title}<ChevronRight aria-hidden className="size-3 shrink-0 text-white/0 transition-all group-hover:translate-x-0.5 group-hover:text-mint" /></span>
                      <span className="mt-1 block text-[10px] leading-[1.45] text-slate-300/55 group-hover:text-slate-300/75">{description}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <aside className="nav-mega-cta relative flex min-h-[270px] flex-col overflow-hidden rounded-2xl border border-mint/25 bg-[#88f08e] p-5 text-[#06110a] sm:p-6 lg:min-h-full">
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-14 size-48 rounded-full border border-[#04130a]/[.12]" />
          <div aria-hidden className="pointer-events-none absolute -right-1 top-5 size-32 rounded-full border border-[#04130a]/[.10]" />
          <p className="mono-label relative text-[9px] font-semibold tracking-[.15em] text-[#12391d]/70">{content.cta.label}</p>
          <h2 className="relative mt-5 max-w-[280px] text-[22px] font-semibold leading-[1.08] tracking-[-.035em] sm:text-[25px]">{content.cta.title}</h2>
          <p className="relative mt-3 max-w-[290px] text-[12px] leading-[1.65] text-[#12391d]/80">{content.cta.description}</p>
          <a
            href={content.cta.href}
            onClick={(event) => onNavigate(event, content.cta.href)}
            className="group relative mt-auto inline-flex min-h-11 items-center justify-between gap-3 rounded-full bg-[#07130a] px-4 py-2.5 font-mono text-[9px] font-medium uppercase tracking-[.08em] text-white transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#12271a] hover:shadow-[0_8px_24px_-10px_rgba(0,0,0,.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07130a]"
          >
            {content.cta.button}<span className="grid size-6 place-items-center rounded-full bg-mint text-[#07130a]"><ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
          </a>
          <ArrowUpRight aria-hidden className="absolute right-5 top-5 size-4 text-[#12391d]/45" />
        </aside>
      </div>
    </div>
  );
}

export function MegaMenuMobileLinks({ menu, onNavigate }: { menu: MegaMenuKey; onNavigate: Props["onNavigate"] }) {
  const content = megaMenus[menu];
  return (
    <div className="grid gap-4 border-l border-mint/25 py-3 pl-3 sm:grid-cols-2">
      {content.columns.map((column) => (
        <section key={column.title}>
          <h3 className="mono-label text-[9px] tracking-[.12em] text-mint">{column.title}</h3>
          <ul className="mt-1">
            {column.items.map((item) => (
              <li key={item.title}><a href={item.href} onClick={(event) => onNavigate(event, item.href)} className="flex min-h-10 items-center gap-2 text-[13px] text-slate-300 hover:text-fog focus-visible:outline-2 focus-visible:outline-mint"><item.icon aria-hidden className="size-3.5 shrink-0 text-mint/75"/>{item.title}</a></li>
            ))}
          </ul>
        </section>
      ))}
      <a href={content.cta.href} onClick={(event) => onNavigate(event, content.cta.href)} className="inline-flex min-h-11 items-center justify-between rounded-lg bg-mint px-3 font-mono text-[10px] uppercase tracking-[.08em] text-ink-950 sm:col-span-2">{content.cta.button}<ArrowRight aria-hidden className="size-4"/></a>
    </div>
  );
}
