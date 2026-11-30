"use client";

import { ArrowUp } from "lucide-react";
import { scrollToHash } from "@/lib/lenis";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToHash("#home")}
      className="mono-label inline-flex min-h-11 items-center gap-2 rounded-full border border-white/12 px-4 text-slate-300 transition-colors hover:border-gold-400 hover:text-gold-300"
    >
      Back to top
      <ArrowUp aria-hidden className="size-4" />
    </button>
  );
}
