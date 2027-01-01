# Paula Gabriela, instrutora de direção

[Português](README.md) · **English**

A static, mobile-first one-page site for an independent driving instructor in Belo Horizonte, built with Astro 7, strict TypeScript and Tailwind CSS 4, and deployed on Netlify.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/tests-Playwright_+_axe--core-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A522.12-339933?logo=nodedotjs&logoColor=white)

**Demo:** https://paulagabrielainstrutora.netlify.app/ (in Portuguese)

<p align="center">
  <img src="docs/desktop.jpg" alt="Screenshot of the page on desktop" width="760" />
</p>
<p align="center">
  <img src="docs/mobile.jpg" alt="Screenshot of the page on mobile (top)" width="260" />
  &nbsp;
  <img src="docs/mobile-precos.jpg" alt="Screenshot of the page on mobile (prices)" width="260" />
</p>

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Implementation decisions](#implementation-decisions)
- [Image pipeline](#image-pipeline)
- [SEO and metadata](#seo-and-metadata)
- [Accessibility and performance](#accessibility-and-performance)
- [Tests](#tests)
- [Deployment](#deployment)

## Features

- Lesson packages, with the price per lesson and savings calculated
- Information about the Brazilian driver's license (CNH), with links to official sources
- Gallery of students who passed
- Contact buttons with a specific message for each package
- Mobile menu and contact bar

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Astro 7](https://astro.build/), `output: 'static'`, no client-side UI framework |
| Language | TypeScript (`strict`), checked with `astro check` |
| Styles | Tailwind CSS 4 via `@tailwindcss/vite`, design tokens in CSS custom properties and component-scoped styles |
| Interaction | [Motion](https://motion.dev/) (`inView`, `animate`, `stagger`) and minimal TypeScript scripts |
| Icons | `@lucide/astro`, inline SVG rendered at build time |
| Images | `astro:assets` (`<Picture>`, responsive AVIF/WebP) and custom `sharp` scripts |
| SEO | `@astrojs/sitemap`, generated `robots.txt`, JSON-LD `@graph` |
| Tests | Playwright (e2e) and `@axe-core/playwright` (WCAG A/AA) |
| Hosting | Netlify, with security and cache headers in `netlify.toml` |

## Getting started

```bash
git clone https://github.com/maria-brito15/paula-gabriela-instrutora.git
cd paula-gabriela-instrutora
nvm use            # Node 24 (.nvmrc); minimum 22.12
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (types + diagnostics)
npm run build      # outputs dist/
npm run preview    # serves dist/
npm run test:e2e   # build + Playwright + axe
```

## Project structure

```
src/
├── config/business.ts       # single source: contact, hours, city, WhatsApp messages
├── data/                    # typed content, separate from presentation
│   ├── prices.ts            #   packages (price per lesson and savings are derived)
│   ├── cnh.ts               #   driver's license rules, each with { label, url } of the official source
│   ├── stories.ts           #   gallery of students who passed
│   ├── images.ts            #   image slots → file + alt
│   ├── nav.ts               #   menu anchors (shared by header and scroll-spy)
│   └── testimonials.ts      #   empty = section not rendered
├── types/business.ts        # contracts (Business, PriceOption, Variant, …)
├── utils/
│   ├── whatsapp.ts          # contactLink(): WhatsApp → Instagram → #contato
│   └── images.ts            # findImage(): import.meta.glob over src/assets/images
├── components/
│   ├── graphics/            # Visual (photo or fallback) + Graphic (brand SVGs)
│   ├── layout/              # Header, Footer, MobileBar
│   └── sections/            # one section per file, assembled in pages/index.astro
├── layouts/BaseLayout.astro # <head>, Open Graph, JSON-LD, fonts
├── scripts/                 # navigation.ts (menu, scroll-spy), animations.ts
└── styles/                  # tokens.css, global.css, animations.css
tools/
├── enhance-photos.mjs       # crops, corrects and upscales the source photos
└── generate-brand-assets.mjs# OG image and icons rendered with the project's fonts
tests/                       # site.spec.ts, seo.spec.ts, serve.mjs (static server for dist/)
```

Each section reads only from `config/` and `data/`. No business text is written directly in components, so changing a price, opening hours or phone number means editing a single file, and the change carries through to the UI, the JSON-LD and the WhatsApp messages.

## Implementation decisions

- **No client-side framework JavaScript.** The whole page is rendered at build time. The JavaScript sent is limited to the mobile menu, the `IntersectionObserver` scroll-spy and the entrance animations, which respect `prefers-reduced-motion`.
- **Truly mobile first.** Base styles are for mobile, and variations come in with `min-width`. On mobile, long lists become `scroll-snap` carousels with `tabindex="0"` for keyboard navigation. Touch targets are at least 44 px.
- **Contextual CTAs.** `contactLink(message)` builds `wa.me/<number>?text=<message>` with a different message for each button, describing where the click came from (chosen package, price, intent). If the number isn't configured, the link falls back to Instagram and then to the contact anchor, and never points to a made-up target.
- **Optional image per slot.** `<Visual>` looks for the file with `import.meta.glob`. If it exists, it renders `<Picture>` (AVIF/WebP, 480–1600 px). If not, it renders the brand's SVG composition (`<Graphic>`). The layout never breaks for lack of a photo.
- **Illustrations by aspect ratio.** The top variant has two SVG compositions, one vertical (desktop) and one 16:9 (mobile), switched by media query. This prevents `preserveAspectRatio="slice"` from cropping the main element.
- **Verifiable content.** Every statement about legislation in `data/cnh.ts` carries its source (Contran, Senatran, Agência Minas), and the link is shown next to the fact.
- **Derived instead of duplicated.** The price per lesson, the savings in each package, the "from" price at the top, the `priceRange` and the JSON-LD `Offer`s are calculated from `prices.ts`.

## Image pipeline

`tools/enhance-photos.mjs` processes the source photos, which are compressed social media captures 738 px wide, deterministically and always from the originals:

1. `extract` with crop coordinates for each file
2. partial white balance (*gray world* with exponent 0.5, limited to 0.9–1.1) and a slight warm adjustment
3. exposure towards a target luminance (limited to 0.9–1.18)
4. `median(3)` to soften JPEG artifacts before enlarging
5. +8% saturation, 2× upscaling with `lanczos3` and moderate `sharpen`
6. mozjpeg JPEG at q88 with 4:4:4. Responsive variants are generated later by `astro:assets`

`tools/generate-brand-assets.mjs` renders the Open Graph banner (1200×630, a JPEG of about 100 KB, below WhatsApp's 300 KB limit) and the icons (favicon, apple-touch, PWA) with Playwright/Chromium and the same `woff2` fonts as the site. The raw captures (`originals/`) are not versioned.

## SEO and metadata

- `<title>`, `description`, canonical and `robots` with `max-image-preview:large`
- Complete Open Graph and Twitter Card tags (`og:image` with dimensions, type and `alt`)
- JSON-LD `@graph` linking `WebSite`, `WebPage` and `DrivingSchool`/`LocalBusiness` by `@id`, with `telephone`, `openingHoursSpecification`, `areaServed`, `priceRange`, `hasOfferCatalog`, `sameAs` and `employee`
- `sitemap-index.xml` via `@astrojs/sitemap` and `robots.txt` generated in `src/pages/robots.txt.ts`
- `manifest.webmanifest` and a full set of icons

The domain is set in `astro.config.ts` (with a `SITE_URL` override) instead of using Netlify's `URL` variable, which keeps the automatic subdomain after the site is renamed.

## Accessibility and performance

- Semantic HTML, a single `h1`, `aria-labelledby` on each section and a "skip to content" link
- Visible focus, AA contrast checked with axe, `alt` on every image and decorative SVGs with `aria-hidden`
- Local fonts (`woff2` with a variable axis), with no third-party requests
- Inlined critical CSS (`inlineStylesheets: 'auto'`), compressed HTML and images with `width`/`height` to avoid CLS
- `/_astro/*` served with `Cache-Control: immutable`, plus `nosniff`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` headers

## Tests

`npm run test:e2e` creates the build and runs the tests against `dist/`, served by `tests/serve.mjs`:

| Suite | Coverage |
|---|---|
| `site.spec.ts` | no console errors and no horizontal overflow; axe with no WCAG A/AA violations; business details; prices and price per lesson; content and sources of the driver's license section; every CTA pointing to WhatsApp with a message; mobile menu |
| `seo.spec.ts` | meta, OG and Twitter tags; OG image, icons, manifest, robots and sitemap available; valid JSON-LD consistent with the content; heading hierarchy and `alt` |

## Deployment

Netlify, with `npm run build` as the build command and `dist/` as the publish folder (see `netlify.toml`, Node 24). The site is fully static, with no functions and no SPA fallback.

---

Developed by [Duda P. Brito](https://dudabrito.netlify.app/)

Want to support the developer of this site? [Buy me a coffee on Ko-fi](https://ko-fi.com/dudapbrt) ☕ Donations go to the developer, not to the driving instructor.
