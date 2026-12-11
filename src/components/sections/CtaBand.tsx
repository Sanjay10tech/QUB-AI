import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { Reveal } from "@/components/ui/Reveal";
import { CtaNetwork } from "./cta/CtaNetwork";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-ink-950 section-y">
      <GlowBackground />
      <CtaNetwork />
      <div className="container-x relative z-10">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div data-reveal>
            <Eyebrow>Start a project</Eyebrow>
          </div>
          <h2
            id="cta-heading"
            data-reveal
            className="mt-6 text-[40px] font-medium leading-[1.02] tracking-[-0.03em] text-balance md:text-7xl"
          >
            Ready to <span className="text-gold-gradient">build</span> something that lasts?
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Tell us what you are working on and what you want to improve. The contact form is not currently connected
            to an inbox, so submissions are not delivered.
          </p>
          <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" arrow>
              Book a discovery call
            </Button>
            <Button href="#contact" variant="ghost">
              Contact QUB AI
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
