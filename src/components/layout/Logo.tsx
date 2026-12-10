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
      <circle cx="15" cy="15" r="9" fill="none" stroke="url(#lm-g)" strokeWidth="2.4" />
      <path d="m21.5 21.5 4 4" fill="none" stroke="url(#lm-g)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ labelClassName = "text-[13px]", markClassName = "size-7" }: { labelClassName?: string; markClassName?: string } = {}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className={markClassName} />
      <span className={`font-mono ${labelClassName} font-medium uppercase tracking-[0.12em] text-fog`}>
        {site.short}
      </span>
    </span>
  );
}
