"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { navCta, navLinks } from "@/data/nav";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

type Props = {
  open: boolean;
  active: string;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onClose: () => void;
};

export function MobileMenu({ open, active, onNavigate, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a"));
        const toggle = document.getElementById("menu-toggle");
        if (toggle) items.push(toggle);
        const idx = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && idx === items.length - 1) {
          e.preventDefault();
          items[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const links = [...navLinks, navCta];

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col bg-ink-950/98 px-6 pb-10 pt-28 backdrop-blur-xl transition-[opacity,visibility] duration-500 ease-out-expo lg:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-glow/20 blur-[110px]" />
      <nav aria-label="Mobile" className="relative flex flex-1 flex-col justify-center">
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <li
              key={l.id}
              className={cn(
                "border-b border-white/8 transition-[opacity,transform] duration-500 ease-out-expo",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
            >
              <a
                href={l.href}
                onClick={(e) => onNavigate(e, l.href)}
                aria-current={active === l.id ? "true" : undefined}
                className={cn(
                  "flex items-center justify-between py-4 text-[28px] font-medium tracking-tight",
                  active === l.id ? "text-gold-300" : "text-fog",
                )}
              >
                {l.label}
                <ArrowUpRight aria-hidden className="size-5 text-slate-300" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="relative mono-label text-slate-300">
        <a href={`mailto:${site.email}`} className="hover:text-gold-300">
          {site.email}
        </a>
      </p>
    </div>
  );
}
