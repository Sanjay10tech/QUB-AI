export const site = {
  name: "Northforge Labs",
  short: "Northforge",
  tagline: "Software engineering studio",
  description:
    "Northforge Labs is a software engineering studio that designs, builds and runs web, mobile, cloud and AI products for ambitious teams.",
  email: "hello@northforge.dev",
  careersEmail: "careers@northforge.dev",
  phone: "+1 (415) 555-0142",
  phoneHref: "+14155550142",
  address: "548 Market Street, Suite 21000, San Francisco, CA 94104",
  hours: "Mon to Fri, 9:00 to 18:00 PT",
  response: "We reply to every enquiry within one business day.",
  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://northforge.dev",
  /** Constant on purpose: a build-time clock read is not allowed with cacheComponents. */
  copyrightYear: 2025,
} as const;
