import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { processSteps } from "@/data/process";
import { ProcessTimeline } from "./ProcessTimeline";

export function Process() {
  return (
    <Section id="process" tone="cream" rounded labelledBy="process-heading">
      <ProcessTimeline steps={processSteps}>
        <Reveal stagger={0.1}>
          <div data-reveal>
            <Eyebrow tone="cream">How We Work</Eyebrow>
          </div>
          <div data-reveal className="mt-6">
            <SectionHeading id="process-heading" tone="cream">
              Six steps from idea to production.
            </SectionHeading>
          </div>
        </Reveal>
      </ProcessTimeline>
    </Section>
  );
}
