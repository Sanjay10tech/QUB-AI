# Agency website

A single-page marketing site for a software development agency, built with Next.js 16 (App Router), React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis and Lucide React. The design follows the xbow.com language: a dark technical hero with green glow, rounded navigation, monospace type, cream sections and gold accents.

Sections: Home (hero, intro, trust strip), Services, Industries, Our Work, About, How We Work, Testimonials, Careers, Contact, Footer.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build`, `npm start` (serve the production build), `npm run lint`.

## Structure

```
src/
  app/                 layout, page, global styles, icon, API route
    api/contact/       POST handler for the contact form
  components/
    layout/            Navbar, MobileMenu, Footer, Logo, SmoothScroll (Lenis), BackToTop
    sections/          one component per page section, plus ContactForm
    ui/                reusable pieces (Button, Reveal, Parallax, SpotlightCard, Terminal, ...)
  data/                all copy and content as typed data files
  hooks/               useActiveSection, useGsapReveal, useReducedMotion
  lib/                 GSAP/Lenis setup, validation, types, cn helper
scripts/               Playwright screenshot and check script
```

## Verification

`npx tsc --noEmit`, `npm run lint` and `npm run build` pass. A Playwright script checked every section at 1440, 820 and 390 px: no horizontal overflow, no console errors, working navigation, mobile menu and contact form states, and reduced-motion support. Run it with `node scripts/screenshot.mjs` while the dev server is on port 3000; screenshots are saved to `screenshots/`.

## Caveats

- Brand name, contact details, metrics and testimonials are fictional placeholders. Replace them in `src/data/`.
- Contact submissions are validated and rate limited (5 per minute per IP, in memory) but only logged on the server. Add a mail or CRM provider in `src/app/api/contact/route.ts`.
- Images are generated or inline graphics; swap in real project imagery in `public/` as needed.
- This is Next.js 16 with `cacheComponents`. Check `node_modules/next/dist/docs/` before changing routing or caching.
