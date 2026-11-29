import { Eye, Gauge, HeartHandshake, Wrench } from "lucide-react";

export const aboutNarrative =
  "We are a studio of senior engineers, designers and product thinkers who believe software should be built like infrastructure: carefully, transparently and to last. We stay close to the problem, ship early and keep shipping, and we put our names on every release.";

export const values = [
  {
    title: "Craft over volume",
    description: "Small senior teams, code review on every change and no hand-offs to a junior bench.",
    icon: Wrench,
  },
  {
    title: "Radical transparency",
    description: "You get the repo, the board and the roadmap from day one. No black boxes.",
    icon: Eye,
  },
  {
    title: "Performance is a feature",
    description: "Budgets for speed, accessibility and reliability are agreed before the first sprint.",
    icon: Gauge,
  },
  {
    title: "Partners, not vendors",
    description: "We say no to scope that will not help you, and stay for the hard part after launch.",
    icon: HeartHandshake,
  },
];
