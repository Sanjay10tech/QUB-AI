import { trustNames } from "@/data/stats";

export function TrustStrip() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-14 pr-14">
      {trustNames.map((n) => (
        <li key={n} className="mono-label whitespace-nowrap text-[13px] text-slate-300/75">
          {n}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Trusted by" className="group relative overflow-hidden border-b border-white/8 bg-ink-950 py-8">
      <p className="mono-label container-x mb-6 text-center text-slate-300">Trusted by product teams at</p>
      {/* Pauses on hover and keyboard focus, and is static with reduced motion (WCAG 2.2.2). */}
      <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </section>
  );
}
