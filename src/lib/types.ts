import type { LucideIcon } from "lucide-react";

export type NavLink = { label: string; href: string; id: string };

export type Stat = { value: number; suffix?: string; decimals?: number; label: string };

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
};

export type Industry = { name: string; description: string; examples: string };

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  tags: string[];
  metrics: { value: string; label: string }[];
  variant: "atlas" | "ledger" | "relay";
};

export type ProcessStep = {
  name: string;
  title: string;
  description: string;
};

export type Role = { title: string; team: string; location: string; type: string };

export type Testimonial = { quote: string; name: string; role: string };
