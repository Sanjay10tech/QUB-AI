import { Boxes, BrainCircuit, Cloud, Palette, ShieldCheck, Smartphone } from "lucide-react";
import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    title: "Product Engineering",
    description:
      "Embedded squads that take a product from first commit to scale. Architecture, delivery and on-call ownership included.",
    icon: Boxes,
    tags: ["TypeScript", "Go", "Postgres"],
  },
  {
    title: "Web & Mobile Apps",
    description:
      "Fast, accessible web apps and native-feeling iOS and Android clients that share one reliable backbone.",
    icon: Smartphone,
    tags: ["Next.js", "React Native", "Swift"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infrastructure as code, CI/CD that deploys in minutes and observability your on-call team will actually trust.",
    icon: Cloud,
    tags: ["AWS", "Kubernetes", "Terraform"],
  },
  {
    title: "AI & Data Engineering",
    description:
      "Data platforms, retrieval pipelines and LLM features with evaluation harnesses, guardrails and cost controls.",
    icon: BrainCircuit,
    tags: ["Python", "dbt", "LLM Ops"],
  },
  {
    title: "Security & QA",
    description:
      "Threat modelling, penetration-ready builds and automated test suites that keep releases boring in the best way.",
    icon: ShieldCheck,
    tags: ["SOC 2", "Playwright", "SAST"],
  },
  {
    title: "Product Design & UX",
    description:
      "Research, interface design and design systems that engineers can ship without translation loss.",
    icon: Palette,
    tags: ["Figma", "Design Systems", "Research"],
  },
];
