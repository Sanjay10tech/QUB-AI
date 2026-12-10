import {
  Activity, AppWindow, AudioLines, BadgeCheck, BookOpenText, BrainCircuit,
  Building2, CalendarDays, Cloud, Code2, FileText, GitBranch, HeartPulse, Landmark, Layers3,
  LibraryBig, Play, ServerCog, ShieldCheck, ShoppingCart, Smartphone, Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { aboutNarrative, values } from "@/data/about";
import { industries } from "@/data/industries";
import { processSteps } from "@/data/process";
import { services } from "@/data/services";
import { site } from "@/data/site";
import type { MegaMenuKey } from "@/lib/types";
import { slug } from "@/lib/slug";

export type MegaMenuItem = { title: string; description: string; href: string; icon: LucideIcon };
export type MegaMenuColumn = { title: string; items: MegaMenuItem[] };
export type MegaMenuContent = {
  eyebrow: string;
  columns: MegaMenuColumn[];
  cta: { label: string; title: string; description: string; button: string; href: string };
};

const serviceItem = (title: string): MegaMenuItem => {
  const service = services.find((item) => item.title === title)!;
  return { title: service.title, description: service.description, href: `#service-${slug(service.title)}`, icon: service.icon };
};

const industryItem = (name: string): MegaMenuItem => {
  const industry = industries.find((item) => item.name === name)!;
  return { title: industry.name, description: industry.description, href: `#industry-${slug(industry.name)}`, icon: Building2 };
};

const valueItem = (title: string): MegaMenuItem => {
  const value = values.find((item) => item.title === title)!;
  return { title: value.title, description: value.description, href: "#about", icon: value.icon };
};

const processItem = (name: string): MegaMenuItem => {
  const step = processSteps.find((item) => item.name === name)!;
  return { title: step.name, description: step.description, href: "#process", icon: Workflow };
};

export const megaMenus: Record<MegaMenuKey, MegaMenuContent> = {
  services: {
    eyebrow: "Engineering services",
    columns: [
      { title: "Product Engineering", items: [serviceItem("Product Engineering"), serviceItem("Web & Mobile Apps")] },
      { title: "Cloud & Intelligence", items: [serviceItem("Cloud & DevOps"), serviceItem("AI & Data Engineering")] },
      { title: "Quality & Design", items: [serviceItem("Security & QA"), serviceItem("Product Design & UX")] },
    ],
    cta: {
      label: "OUR SERVICES",
      title: "One senior team from kickoff through on-call.",
      description: "Engage QUB AI for a focused capability or as an embedded product team.",
      button: "Explore Services",
      href: "#services",
    },
  },
  industries: {
    eyebrow: "Industries we serve",
    columns: [
      { title: "Finance & Healthcare", items: [industryItem("Fintech"), industryItem("Healthcare")] },
      { title: "Operations & Commerce", items: [industryItem("Logistics"), industryItem("E-commerce")] },
      { title: "Platforms & Energy", items: [industryItem("SaaS"), industryItem("Energy")] },
    ],
    cta: {
      label: "INDUSTRY EXPERIENCE",
      title: "Deep context where software has to be right.",
      description: "Explore the sectors represented across QUB AI’s engineering work.",
      button: "Explore Industries",
      href: "#industries",
    },
  },
  solutions: {
    eyebrow: "QUB AI solutions",
    columns: [
      { title: "Build & Modernize", items: [
        { title: "Solutions Overview", description: "Product engineering for complex business challenges.", href: "/solutions", icon: Layers3 },
        { title: "Industries We Serve", description: "Explore the industries and workflows covered on our Solutions page.", href: "/solutions#solutions-industries", icon: Building2 },
        { title: "Use Cases", description: "Ways teams build, modernize and connect their software.", href: "/solutions#solutions-use-cases", icon: Workflow },
      ] },
      { title: "Evidence & Delivery", items: [
        { title: "Validated Findings", description: "A technical review interface for clear, actionable evidence.", href: "/solutions#validated-findings", icon: ShieldCheck },
        { title: "Product Demonstration", description: "Follow an illustrative finding from observation through re-test.", href: "/solutions#product-demonstration", icon: Activity },
        { title: "Proof & Outcomes", description: "Read the engineering principles behind dependable delivery.", href: "/solutions#solution-proof", icon: BadgeCheck },
      ] },
      { title: "Scale & Resources", items: [
        { title: "Enterprise Scale", description: "Explore an illustrative application portfolio visualization.", href: "/solutions#enterprise-scale", icon: AppWindow },
        { title: "Keep Evaluating", description: "Guides and prompts for product and engineering decisions.", href: "/solutions#keep-evaluating", icon: BookOpenText },
        { title: "Frequently Asked Questions", description: "More detail about QUB AI’s software engineering work.", href: "/solutions#solutions-faq", icon: FileText },
      ] },
    ],
    cta: {
      label: "QUB AI SOLUTIONS",
      title: "Build with clarity. Ship with confidence.",
      description: "See how QUB AI approaches complex product and engineering work.",
      button: "Explore Solutions",
      href: "/solutions",
    },
  },
  platform: {
    eyebrow: "Explore our engineering",
    columns: [
      { title: "The QUB AI Platform", items: [
        { title: "How QUB AI Works", description: "Our complete approach to designing, building and delivering reliable software.", href: "#process", icon: Workflow },
        { title: "Engineering Workflows", description: "From initial discovery and architecture to development, testing and deployment.", href: "#loop", icon: GitBranch },
        { title: "Engineering Standards", description: "Secure development, code quality, reviews and transparent delivery.", href: "#trace", icon: BadgeCheck },
      ] },
      { title: "Capabilities", items: [
        { title: "Full-Stack Engineering", description: "Modern web applications, mobile products and scalable backend systems.", href: "#services", icon: Code2 },
        { title: "AI & Automation", description: "Intelligent applications, AI integrations and automated workflows.", href: "#services", icon: BrainCircuit },
        { title: "Cloud & DevOps", description: "Cloud infrastructure, CI/CD pipelines, deployment and monitoring.", href: "#services", icon: Cloud },
      ] },
      { title: "Trust", items: [
        { title: "Engineering Quality", description: "Code reviews, testing, performance and maintainable architecture.", href: "#trace", icon: BadgeCheck },
        { title: "Security & Reliability", description: "Secure development practices, infrastructure and application reliability.", href: "#services", icon: ShieldCheck },
        { title: "Technology Stack", description: "Explore the technologies and tools used by our engineering team.", href: "#services", icon: ServerCog },
      ] },
    ],
    cta: {
      label: "EXPLORE OUR ENGINEERING",
      title: "Built with engineering. Delivered with confidence.",
      description: "Discover how QUB AI transforms complex business challenges into scalable digital products.",
      button: "Explore Our Approach",
      href: "#process",
    },
  },
  work: {
    eyebrow: "Explore our work",
    columns: [
      { title: "Projects", items: [
        { title: "Web & Mobile Applications", description: "Digital experiences for customers and teams.", href: "#service-web-mobile-apps", icon: Smartphone },
        { title: "SaaS Platforms", description: "Product foundations built to keep evolving.", href: "#industry-saas", icon: AppWindow },
        { title: "Enterprise Software", description: "Systems that connect complex operations.", href: "#work-ledger", icon: Building2 },
        { title: "Trading & FinTech Platforms", description: "Financial products with dependable foundations.", href: "#work-ledger", icon: Landmark },
      ] },
      { title: "Technology", items: [
        { title: "AI & Machine Learning", description: "Useful intelligence in real product workflows.", href: "#service-ai-data-engineering", icon: BrainCircuit },
        { title: "Full-Stack Development", description: "Product engineering from interface to service.", href: "#service-product-engineering", icon: Code2 },
        { title: "Cloud & DevOps", description: "Cloud foundations and reliable delivery.", href: "#service-cloud-devops", icon: Cloud },
        { title: "API & Backend Engineering", description: "Connected services, integrations and data.", href: "#service-product-engineering", icon: Workflow },
      ] },
      { title: "Industries", items: [
        { title: "FinTech", description: "Payments, ledgers and financial products.", href: "#industry-fintech", icon: Activity },
        { title: "Healthcare", description: "Patient and clinical digital experiences.", href: "#industry-healthcare", icon: HeartPulse },
        { title: "E-Commerce", description: "Commerce experiences and connected operations.", href: "#industry-e-commerce", icon: ShoppingCart },
        { title: "Enterprise & Startups", description: "Software for teams at every product stage.", href: "#industries", icon: Building2 },
      ] },
    ],
    cta: {
      label: "Our Work",
      title: "Building digital products that solve real business problems.",
      description: "Explore our development capabilities, selected projects and technology expertise.",
      button: "Explore Our Projects",
      href: "#work",
    },
  },
  resources: {
    eyebrow: "Knowledge for what's next",
    columns: [
      { title: "Learn", items: [
        { title: "Blog", description: "Insights, engineering articles and company updates.", href: "#research", icon: BookOpenText },
        { title: "Resource Center", description: "Useful guides and technical resources.", href: "/solutions#keep-evaluating", icon: LibraryBig },
        { title: "AI & Technology", description: "AI engineering and automation insights.", href: "/solutions#solutions-use-cases", icon: BrainCircuit },
        { title: "Documentation", description: "Technical documentation and integration guides.", href: "/solutions#keep-evaluating", icon: FileText },
      ] },
      { title: "Go Deeper", items: [
        { title: "Case Studies", description: "Real projects and engineering solutions.", href: "#work", icon: Layers3 },
        { title: "Whitepapers & Guides", description: "Detailed technical knowledge.", href: "/solutions#keep-evaluating", icon: BookOpenText },
        { title: "Videos", description: "Product demos and engineering discussions.", href: "/solutions#product-demonstration", icon: Play },
        { title: "Podcasts", description: "Technology and industry conversations.", href: "#research", icon: AudioLines },
      ] },
      { title: "Explore", items: [
        { title: "Engineering Insights", description: "Development best practices.", href: "#research", icon: Code2 },
        { title: "Cloud & DevOps", description: "Infrastructure and deployment guides.", href: "#service-cloud-devops", icon: ServerCog },
        { title: "AI Research", description: "AI, machine learning and automation.", href: "#service-ai-data-engineering", icon: BrainCircuit },
        { title: "Events & Webinars", description: "Upcoming events and recordings.", href: "#contact", icon: CalendarDays },
      ] },
    ],
    cta: {
      label: "EXPLORE QUB AI",
      title: "Knowledge that helps you build better software.",
      description: "Explore our engineering insights, resources and technology expertise.",
      button: "Explore Resources",
      href: "/solutions#keep-evaluating",
    },
  },
  about: {
    eyebrow: "About QUB AI",
    columns: [
      { title: "Our Studio", items: [
        { title: "QUB AI", description: site.description, href: "#about", icon: Building2 },
        { title: "Engineering with Care", description: aboutNarrative, href: "#about", icon: BadgeCheck },
      ] },
      { title: "What We Value", items: [valueItem("Craft over volume"), valueItem("Radical transparency")] },
      { title: "How We Partner", items: [valueItem("Performance is a feature"), valueItem("Partners, not vendors")] },
    ],
    cta: {
      label: "ABOUT QUB AI",
      title: "Software should be built carefully, transparently and to last.",
      description: "Meet the studio and principles behind QUB AI.",
      button: "About QUB AI",
      href: "#about",
    },
  },
  process: {
    eyebrow: "How we work",
    columns: [
      { title: "Discover & Design", items: [processItem("Discovery"), processItem("Architecture")] },
      { title: "Prototype & Engineer", items: [processItem("Prototyping"), processItem("Engineering")] },
      { title: "Quality & Launch", items: [processItem("Quality"), processItem("Launch & Scale")] },
    ],
    cta: {
      label: "HOW WE WORK",
      title: "Six steps from idea to production.",
      description: "See the QUB AI process from discovery and architecture through launch and scale.",
      button: "Explore Our Process",
      href: "#process",
    },
  },
};
