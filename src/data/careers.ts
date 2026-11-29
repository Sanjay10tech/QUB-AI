import { Globe2, GraduationCap, HeartPulse, Laptop, Plane, Rocket } from "lucide-react";
import type { Role } from "@/lib/types";

export const roles: Role[] = [
  { title: "Senior Full-Stack Engineer", team: "Engineering", location: "Remote (Americas)", type: "Full-time" },
  { title: "Staff Platform Engineer", team: "Cloud & DevOps", location: "San Francisco / Remote", type: "Full-time" },
  { title: "Machine Learning Engineer", team: "AI & Data", location: "Remote (EU)", type: "Full-time" },
  { title: "Senior Product Designer", team: "Design", location: "Lisbon, Portugal", type: "Full-time" },
  { title: "QA Automation Engineer", team: "Quality", location: "Remote (Global)", type: "Contract" },
  { title: "Engagement Manager", team: "Delivery", location: "New York, NY", type: "Full-time" },
];

export const perks = [
  { title: "Remote-first", description: "Work from where you do your best thinking.", icon: Globe2 },
  { title: "Learning budget", description: "$3,000 a year for books, courses and conferences.", icon: GraduationCap },
  { title: "Health cover", description: "Medical, dental and vision for you and your family.", icon: HeartPulse },
  { title: "Top-tier kit", description: "Your choice of laptop and a home-office stipend.", icon: Laptop },
  { title: "Meaningful time off", description: "30 days of leave plus company-wide winter shutdown.", icon: Plane },
  { title: "Equity", description: "Everyone shares in what we build together.", icon: Rocket },
];
