import type { CaseStudy } from "@/lib/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "atlas",
    client: "Vantage Freight",
    title: "Atlas: live freight visibility for 11,000 trucks",
    summary:
      "We replaced a batch-based tracking system with an event-driven platform that gives dispatchers second-by-second location, ETA and exception data.",
    tags: ["Logistics", "Real-time", "AWS"],
    metrics: [
      { value: "-38%", label: "Late deliveries" },
      { value: "1.2s", label: "Event latency" },
      { value: "11k", label: "Trucks tracked" },
    ],
    variant: "atlas",
  },
  {
    slug: "ledger",
    client: "Meridian Bank",
    title: "Ledger: a modern core for business banking",
    summary:
      "A double-entry ledger service and mobile app that let Meridian launch business accounts in nine weeks instead of the planned nine months.",
    tags: ["Fintech", "Mobile", "Go"],
    metrics: [
      { value: "9 wks", label: "To launch" },
      { value: "4.8", label: "App Store rating" },
      { value: "$1.4B", label: "Processed in year one" },
    ],
    variant: "ledger",
  },
  {
    slug: "relay",
    client: "Halcyon Health",
    title: "Relay: scheduling that cut no-shows by half",
    summary:
      "A patient scheduling and reminder platform integrated with three EHR systems, designed with clinicians and tested with real waiting rooms.",
    tags: ["Healthcare", "Web", "FHIR"],
    metrics: [
      { value: "-52%", label: "No-show rate" },
      { value: "3", label: "EHRs integrated" },
      { value: "240k", label: "Patients reached" },
    ],
    variant: "relay",
  },
];
