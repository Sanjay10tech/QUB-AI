import { trustNames } from "@/data/stats";

export function TrustStrip() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-14 pr-14">
      {trustNames.map((n) => (
        <li key={n} className="mono-label whitespace-nowrap text-[13px] text-slate-300/60">
          {n}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Trusted by" className="relative overflow-hidden border-b border-white/8 bg-ink-950 py-8">
      <p className="mono-label container-x mb-6 text-center text-[11px] text-slate-300/70">
        Trusted by product teams at
      </p>
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </section>
  );
}
