"use client";

import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { scrollToHash } from "@/lib/lenis";

type Variant = "primary" | "ghost" | "gold" | "dark";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 h-12 mono-label text-[12px] font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo disabled:opacity-60 disabled:pointer-events-none active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-glow to-mint text-ink-950 hover:shadow-[0_0_32px_-4px_rgba(74,222,128,0.6)]",
  ghost:
    "border border-gold-400/50 text-fog hover:border-gold-300 hover:bg-gold-400/10",
  gold: "border border-gold-400 text-gold-300 hover:bg-gold-400 hover:text-ink-950",
  dark: "bg-ink-cream text-cream-50 hover:bg-ink-800 hover:shadow-[0_0_0_3px_rgba(212,175,55,0.5)]",
};

type Props = {
  variant?: Variant;
  href?: string;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;

export function Button({
  variant = "primary",
  href,
  arrow = false,
  className,
  children,
  onClick,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], className);
  const icon = arrow ? (
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
    />
  ) : null;

  if (href) {
    const isHash = href.startsWith("#");
    const external = /^https?:/.test(href);
    const handle = (e: MouseEvent<HTMLAnchorElement>) => {
      if (!isHash) return;
      e.preventDefault();
      scrollToHash(href);
    };
    return (
      <a
        href={href}
        onClick={handle}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {icon}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...rest}>
      {children}
      {icon}
    </button>
  );
}
