import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { GlowBackground } from "@/components/ui/GlowBackground";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink-950 px-6 pt-32 pb-24 text-center text-fog"
    >
      <GlowBackground />
      <div className="relative flex flex-col items-center">
        <p className="mono-label text-gold-300">Error 404</p>
        <h1
          id="not-found-heading"
          className="mt-6 text-balance text-[40px] font-medium leading-[1.04] tracking-[-0.03em] md:text-6xl"
        >
          This page <span className="text-gold-gradient">does not exist.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">
          The link may be old or mistyped. Head back to the homepage and pick up from there.
        </p>
        <div className="mt-10">
          <Button href="/" arrow>
            Back to homepage
          </Button>
        </div>
      </div>
    </section>
  );
}
