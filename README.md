# Axxend Corporation — Corporate Platform & Product Exhibition

Static-first web platform for **Axxend Corporation**, built for Phase 1 deployment with **Astro 5**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and schema-validated JSON content collections.

The application renders semantic HTML and self-hosted typography at build time, hydrating interactive React islands selectively only where stateful UI or scripted vector choreography is required.

## Implemented Scope (Phase 1)

Phase 1 intentionally restricts public routing to two routes (`src/config/features.ts`):

- **`/` (`src/pages/index.astro`)** — Corporate landing architecture:
  - Hero section paired with the interactive SVG/Anime.js `AxxendIntelligenceCore` centerpiece.
  - Client trust showcase (`11` verified enterprise institutions across banking, telecom, energy, and industry) with pause/resume controls and static grid fallback.
  - Business identity overview, `ISO/IEC 27001:2022` (MSECB) credentialing, and company metrics ledger.
  - Interactive 6-node **Intelligence Ecosystem** constellation synchronized with core visual states.
  - Twin-division **Engineering Capabilities** breakdown (`Division A: Intelligent Product Development` and `Division B: Foundational Business Support`) with synchronized SVG illustrations.
  - Interactive **Featured Products** stage cycling across flagship platforms and the enterprise suite.
  - Client testimonials marquee and interactive **Regional Presence** SVG map (`Accra`, `Port Louis`, `Monrovia`).
  - Engineering perspective previews and closing callout.
- **`/products/` (`src/pages/products/index.astro`)** — Digital product exhibition:
  - Product Universe quick-navigation header across four pillars.
  - Dedicated stages and interactive conceptual demos (running on clearly labeled fictional sample data) for flagship platforms: **Healthneutron**, **iVisit**, and **Stratify**.
  - Expandable 6-module **Enterprise Applications** suite: **Claims App**, **Mail to SMS Solution**, **Leave Management System**, **Memo App**, **Procurement Request App**, and **Virtual Career Fair Solution**.
  - Schema-driven category tabs (`deriveProductCategories`), live keyword filtering (`filterProducts`), and an accessible **Product Spotlight** modal (`ProductSpotlightDialog`).

Primary navigation links for `Our Services`, `Our Company`, `FAQs`, and `Get in Touch`, along with footer legal links and article reader routes, are rendered as inert `aria-disabled="true"` controls until Phase 2 pages are added.

## Tech Stack

| Layer                             | Technology & Version                                                                                                                                                                      | Role in This Repository                                                                                                                                                                                                                                                                                              |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework & SSG**               | `astro` (`^5.18.2`), `@astrojs/react` (`^4.4.2`), `@astrojs/sitemap` (`^3.7.7`)                                                                                                           | Static site generation (`dist/`), selective island hydration (`client:load`, `client:idle`, `client:visible`), automatic sitemap generation (filtering out `/admin/`), and Node.js `20.x` LTS compatibility.                                                                                                         |
| **UI & Language**                 | `react` (`^19.0.0`), `react-dom` (`^19.0.0`), `typescript` (`^5.8.0`)                                                                                                                     | Interactive islands compiled under strict TypeScript (`astro/tsconfigs/strict`, `noUncheckedIndexedAccess: true`, `@/*` path alias).                                                                                                                                                                                 |
| **Accessible Primitives & Icons** | `@radix-ui/react-dialog` (`^1.1.14`), `lucide-react` (`^1.88.0`)                                                                                                                          | WCAG-compliant focus trapping, `Escape` dismissal, and focus restoration in the mobile navigation drawer and Product Spotlight dialog.                                                                                                                                                                               |
| **Styling & Design System**       | `tailwindcss` (`^4.3.5`), `@tailwindcss/vite` (`^4.3.5`), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.0.0`)                                                                                  | CSS-first Tailwind v4 layered over custom design tokens (`src/styles/tokens.css`, `src/styles/themes.css`) supporting dark (`#090B0F`) and light (`#F6F4EF`) themes via `[data-theme]`.                                                                                                                              |
| **Typography**                    | `@fontsource-variable/space-grotesk` (`^5.2.5`), `@fontsource-variable/inter` (`^5.2.5`)                                                                                                  | Self-hosted variable fonts bundled locally into `dist/_astro/` as `.woff2` files with zero external font requests.                                                                                                                                                                                                   |
| **Animation & Motion**            | `animejs` (`^4.3.5`), `motion` (`^12.0.0`), CSS Keyframes (`src/styles/motion.css`)                                                                                                       | Strict single-owner separation: Anime.js v4 handles SVG `createDrawable` stroke choreography and orbital timelines (`AxxendIntelligenceCore`, `ProductsMotionEnhancer`); `motion/react` handles `layoutId` segmented tabs, accordions, and stage transitions; CSS handles GPU-composited marquees and ambient beams. |
| **Content & Validation**          | Astro Content Collections, `zod` (`^3.25.0`)                                                                                                                                              | Structured JSON data under `src/content/` validated at build time via `src/lib/content/schemas.ts`, including XSS/script/URI sanitization (`safeText`, `safeUrl`), accessed through `ContentProvider` (`src/lib/content/provider.ts`).                                                                               |
| **CMS Authoring**                 | Decap CMS (`public/admin/`), `decap-cms-server` (`^3.3.1`)                                                                                                                                | Git-backed editorial workflow for non-technical editing; local filesystem proxy (`config.local.yml`) is loaded only on `localhost` / `127.0.0.1`.                                                                                                                                                                    |
| **Testing & Quality**             | `vitest` (`^3.2.0`), `jsdom` (`^26.0.0`), `@playwright/test` (`^1.59.0`), `@astrojs/check` (`^0.9.12`)                                                                                    | Unit tests for Zod schemas, catalog filtering, theme/tier heuristics, and base-path resolution; cross-browser E2E across Chromium, Firefox, and WebKit including mobile viewports, accessibility checks, and CDP-throttled network budgets.                                                                          |
| **Linting & Formatting**          | `eslint` (`^9.39.2`), `typescript-eslint` (`^8.50.0`), `eslint-plugin-astro` (`^1.7.0`), `eslint-plugin-jsx-a11y` (`^6.10.2`), `prettier` (`^3.5.0`), `prettier-plugin-astro` (`^0.14.1`) | Static analysis, JSX accessibility rules, and consistent formatting across `.ts`, `.tsx`, `.astro`, `.json`, and `.yml`.                                                                                                                                                                                             |

## Architecture & Engineering Notes

- **Zero-Flash Theme & Capability Bootstrap**: An inline synchronous script in `src/layouts/BaseLayout.astro` `<head>` resolves user theme preference (`localStorage` key `axxend-theme-preference`, falling back to `prefers-color-scheme`) and adaptive experience tier (`high`, `balanced`, `lite` via `axxend-experience-tier`) before first paint. Color transitions are enabled only after the first `requestAnimationFrame` (`data-theme-ready="true"`).
- **Adaptive Experience Tiers (`src/lib/performance/tier.ts`)**: Classifies runtime capability from `prefers-reduced-motion`, `navigator.connection.saveData`, `effectiveType`, `deviceMemory`, `hardwareConcurrency`, and pointer precision—never screen width alone. In `lite` mode or when `prefers-reduced-motion: reduce` is active, Anime.js timers and Motion springs are disabled, marquees collapse into static responsive grids, and blur/shimmer effects are stripped. Background tabs set `data-page-hidden="true"` to pause CSS and JS animations.
- **CMS-Agnostic Content Abstraction**: Pages and sections read data through `ContentProvider` (`src/lib/content/astro-provider.ts`) rather than querying collections directly, allowing future replacement with headless WordPress, Directus, or Sanity without touching UI components.
- **Subpath-Safe Asset & Route Resolution**: `astro.config.mjs` accepts `SITE_URL` and `BASE_PATH` environment variables. All internal links, canonical URLs, JSON-LD entries, and local media paths pass through `withBase()` (`src/config/site.ts`) and `isNavItemCurrent()` (`src/config/navigation.ts`) so the same build pipeline works both at `/` (custom domain / local preview) and under a GitHub Pages repository subpath (e.g., `/axxend-corp/`).

## Repository Structure

```text
.
├── .github/workflows/
│   └── deploy.yml                # GitHub Actions CI check, subpath build, and Pages deployment
├── docs/                         # Architecture, design system, motion, CMS, performance, and handover guides
├── public/
│   ├── .nojekyll                 # Ensures GitHub Pages preserves _astro/ static assets
│   ├── admin/                    # Decap CMS entry (index.html, config.yml, config.local.yml)
│   ├── brand/                    # Official Axxend dark/light wordmarks and brand mark
│   ├── images/                   # Local certifications, client logos, insight thumbnails, product marks
│   └── robots.txt                # Crawling rules (disallows /admin/)
├── src/
│   ├── components/
│   │   ├── demos/                # Interactive conceptual demos + generic blueprint fallback
│   │   ├── layout/               # SiteFooter and SectionHeading primitives
│   │   ├── navigation/           # Sticky header and Radix mobile drawer
│   │   ├── products/             # Enterprise suite accordions, catalog discovery, spotlight modal
│   │   ├── ui/                   # ThemeToggle, ContinuousTabs, ExperienceTierControl
│   │   └── visualizations/       # Intelligence Core, Ecosystem Constellation, Global Presence Map, SVGs
│   ├── config/                   # Site defaults & base-path helpers, route matching, Phase 1 flags
│   ├── content/                  # JSON collections (clients, home, insights, offices, products, services, site, stats, testimonials)
│   ├── hooks/                    # Client adaptive tier subscription hook (useAdaptiveTier)
│   ├── layouts/                  # BaseLayout.astro (head bootstrap, SEO meta tags, JSON-LD)
│   ├── lib/                      # Animation tokens, content provider/schemas/catalog, performance tier, theme
│   ├── pages/                    # Public routes: `/` and `/products/`
│   ├── sections/                 # Page section compositions (`home/`, `products/`)
│   ├── styles/                   # Tailwind v4 entry, design tokens, themes, and motion keyframes
│   ├── types/                    # Shared TypeScript interfaces for content records
│   └── content.config.ts         # Astro Content Collection definitions
├── tests/
│   ├── unit/                     # Vitest specs (schemas, catalog filtering, theme/tier, base-path helpers)
│   └── e2e/                      # Playwright cross-browser functional, a11y, responsive & CDP specs
├── astro.config.mjs
├── eslint.config.mjs
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── vitest.config.ts
```

## Local Development

### Prerequisites

- **Node.js**: `>=20.3.0` (developed and verified on `v20.19.5` / `npm 10.8.2`; Astro 5 is pinned deliberately for Node 20 LTS support)
- **npm**: `10.x`

### Setup & Commands

```bash
# Install dependencies
npm install

# Start Astro development server (http://localhost:4321)
npm run dev

# Optional: start Decap CMS local filesystem backend alongside `npm run dev`
# Open http://localhost:4321/admin/ in a browser to edit JSON entries locally
npm run cms
```

### Verification & Build Scripts

```bash
# Astro + TypeScript strict typecheck
npm run check

# ESLint (TypeScript, Astro, jsx-a11y) + Prettier formatting verification
npm run lint

# Format source files with Prettier
npm run format

# Run Vitest unit test suite
npm test

# Build static production output into dist/
npm run build

# Preview built dist/ output locally
npm run preview

# Run Playwright E2E suite (Chromium, Firefox, WebKit)
# Note: install browser binaries once with `npx playwright install` if not already present
npm run test:e2e
```

## Deployment on GitHub Pages

This repository includes `.github/workflows/deploy.yml` configured for automated static builds and deployments via GitHub Actions:

1. Push to `main` (or trigger the **Deploy to GitHub Pages** workflow manually via `workflow_dispatch`).
2. The `build` job installs dependencies (`npm ci`), runs `npm run check` and `npm test`, resolves the target origin and subpath via `actions/configure-pages@v5`, builds with `SITE_URL` and `BASE_PATH`, and uploads `./dist` as the Pages artifact.
3. The `deploy` job publishes the artifact to GitHub Pages (`actions/deploy-pages@v4`).

### Repository Settings Checklist

- In GitHub under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
- If using a free GitHub plan, ensure the repository visibility allows GitHub Pages (public repositories support Pages on all plans; private repositories require GitHub Pro, Team, or Enterprise).
- If attaching a custom domain (such as `axxendcorp.com`) in **Settings → Pages**, `actions/configure-pages` automatically resolves `base_path` to empty (`/`) on the next workflow run with no code changes needed.
- For browser-based editorial publishing via `/admin/` in production, update `backend.repo`, `backend.branch`, and your GitHub OAuth `base_url` in `public/admin/config.yml` (see `docs/CONTENT_EDITOR_GUIDE.md`).

## Project Documentation

Additional engineering specifications are maintained under `docs/`:

- [Architecture Overview](docs/ARCHITECTURE.md)
- [Design System & Theme Architecture](docs/DESIGN_SYSTEM.md)
- [Motion Choreography & Animation Ownership](docs/ANIMATION_SYSTEM.md)
- [Performance & Adaptive Tiers](docs/PERFORMANCE.md)
- [Content Editor Guide & Decap CMS](docs/CONTENT_EDITOR_GUIDE.md)
- [Verified Content Sources & Attribution](docs/CONTENT_SOURCES.md)
- [Deployment & Security Headers](docs/DEPLOYMENT.md)
- [Developer Handover Guide](docs/HANDOVER.md)
