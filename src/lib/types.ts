import type { LucideIcon } from "lucide-react";

export type MegaMenuKey = "services" | "industries" | "solutions" | "platform" | "work" | "resources" | "about" | "process";
export type NavLink = { label: string; href: string; id: string; menu?: MegaMenuKey };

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


export type Testimonial = { quote: string; name: string; role: string };
