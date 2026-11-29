import type { ProcessStep } from "@/lib/types";

export const processSteps: ProcessStep[] = [
  {
    name: "Discovery",
    title: "Deep dive into your domain.",
    description:
      "We understand your business model, technical constraints, user needs, and competitive landscape before writing a single line of code.",
  },
  {
    name: "Architecture",
    title: "Design the right system.",
    description:
      "Our architects propose a technology stack and system design tailored to your requirements — not a template. We pressure-test assumptions before committing.",
  },
  {
    name: "Prototyping",
    title: "Build to learn, not to ship.",
    description:
      "We build a working prototype of the riskiest parts first — proving out integrations, performance limits, and UX assumptions before they become expensive.",
  },
  {
    name: "Engineering",
    title: "Agile delivery, no theatre.",
    description:
      "Two-week sprints with genuine outcomes. Every sprint ends with reviewed, tested code that moves the product forward.",
  },
  {
    name: "Quality",
    title: "Rigorous quality gates.",
    description:
      "Automated testing, code reviews, security audits, and performance benchmarking are part of our definition of done — not afterthoughts.",
  },
  {
    name: "Launch & Scale",
    title: "Deployment and beyond.",
    description:
      "We manage production rollout, monitor systems post-launch, and stay engaged to handle any issues and optimise based on real-world usage.",
  },
];
