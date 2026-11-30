"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navCta, navLinks } from "@/data/nav";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { getLenis, scrollToHash } from "@/lib/lenis";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const ids = [...navLinks.map((l) => l.id), navCta.id];

export function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const frame = useRef(0);
  /** Keep the header visible until this time (ms), so a nav click never hides its own target. */
  const showUntil = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      frame.current = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - lastY.current;
      const keepVisible =
        performance.now() < showUntil.current || headerRef.current?.contains(document.activeElement);
      if (y < 120 || keepVisible) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      lastY.current = y;
    };
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    // Make the page behind the open menu unreachable for keyboard and assistive tech.
    const behind = ["skip-link", "main"]
      .map((id) => document.getElementById(id))
      .concat(document.querySelector<HTMLElement>("body > footer"))
      .filter((el): el is HTMLElement => el !== null);
    if (open) behind.forEach((el) => el.setAttribute("inert", ""));
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    // Lenis must be running before it can scroll, so wait a tick when closing the menu.
    if (wasOpen) {
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      document.querySelectorAll("#skip-link, #main, body > footer").forEach((el) => el.removeAttribute("inert"));
    }
    showUntil.current = performance.now() + 1800;
    setHidden(false);
    scrollToHash(href);
  };

  return (
    <>
      <header
        ref={headerRef}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-4 z-50 flex justify-center px-4 transition-transform duration-500 ease-out-expo",
          hidden && !open ? "-translate-y-[calc(100%+24px)]" : "translate-y-0",
        )}
      >
        <div
          className={cn(
            "flex h-14 w-full max-w-[1100px] items-center justify-between rounded-full border pl-5 pr-2 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300",
            scrolled || open
              ? "border-white/12 bg-ink-900/85 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]"
              : "border-white/8 bg-ink-900/55",
          )}
        >
          <a
            href="#home"
            onClick={(e) => go(e, "#home")}
            aria-label="Northforge Labs, back to top"
            className="inline-flex min-h-11 items-center rounded-full"
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    aria-current={active === l.id ? "true" : undefined}
                    className={cn(
                      "mono-label relative inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors duration-200 hover:text-fog",
                      active === l.id ? "bg-white/8 text-gold-300" : "text-slate-300",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={navCta.href}
              onClick={(e) => go(e, navCta.href)}
              aria-current={active === navCta.id ? "true" : undefined}
              className={cn(
                "mono-label hidden h-11 items-center rounded-full border px-5 font-medium transition-colors duration-300 hover:bg-gold-400 hover:text-ink-950 sm:inline-flex",
                active === navCta.id
                  ? "border-gold-400 bg-gold-400 text-ink-950"
                  : "border-gold-400/60 text-gold-300",
              )}
            >
              {navCta.label}
            </a>
            <button
              ref={toggleRef}
              id="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => (open ? close() : setOpen(true))}
              className="inline-flex size-11 items-center justify-center rounded-full text-fog transition-colors hover:bg-white/8 lg:hidden"
            >
              {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} active={active} onNavigate={go} onClose={close} />
    </>
  );
}
