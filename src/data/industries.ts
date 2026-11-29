import type { Industry } from "@/lib/types";

export const industries: Industry[] = [
  {
    name: "Fintech",
    description:
      "Payment rails, ledgers and onboarding flows built for audit trails, idempotency and regulators.",
    examples: "Core ledgers, KYC, card issuing",
  },
  {
    name: "Healthcare",
    description:
      "HIPAA-ready patient portals, scheduling and clinical data pipelines that clinicians enjoy using.",
    examples: "Patient apps, FHIR integrations, telehealth",
  },
  {
    name: "Logistics",
    description:
      "Real-time tracking, routing and warehouse tooling that keeps freight moving when networks drop.",
    examples: "Fleet telemetry, dispatch, WMS",
  },
  {
    name: "SaaS",
    description:
      "Multi-tenant platforms with billing, permissions and analytics designed for the second thousand customers.",
    examples: "Billing, admin consoles, public APIs",
  },
  {
    name: "E-commerce",
    description:
      "Storefronts and headless commerce stacks tuned for Core Web Vitals and peak-day traffic.",
    examples: "Headless storefronts, checkout, search",
  },
  {
    name: "Energy",
    description:
      "Monitoring, forecasting and field-service software for grids, solar operators and utilities.",
    examples: "Grid dashboards, forecasting, field apps",
  },
];
