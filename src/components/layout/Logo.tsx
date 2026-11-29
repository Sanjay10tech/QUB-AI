import { site } from "@/data/site";

export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id="lm-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ade80" />
          <stop offset="1" stopColor="#d4af37" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#020f15" stroke="url(#lm-g)" strokeWidth="1.5" />
      <path d="M9 23V9l14 14V9" fill="none" stroke="url(#lm-g)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-mono text-[13px] font-medium uppercase tracking-[0.12em] text-fog">
        {site.short}
        <span className="text-gold-300">_</span>
      </span>
    </span>
  );
}
