export const site = {
  name: "QUB AI",
  short: "QUB AI",
  tagline: "Software engineering studio",
  description:
    "QUB AI is a software engineering studio that designs, builds and runs web, mobile, cloud and AI products for ambitious teams.",
  locations: ["Indore, Madhya Pradesh, India", "Bengaluru, Karnataka, India"],
  response: "The contact form is not currently connected to an inbox, so submissions are not delivered.",
  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Constant on purpose: a build-time clock read is not allowed with cacheComponents. */
  copyrightYear: 2026,
} as const;
