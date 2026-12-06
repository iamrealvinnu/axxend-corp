# Architecture Overview — Axxend Corporation (Phase 1)

## Architectural Thesis

Phase 1 delivers a static-first, multi-island corporate web platform built around the brand direction **AXXEND — Intelligence in Motion**. Static HTML and semantic typography render immediately on the server via Astro, while client-side React islands hydrate selectively (`client:load` above the fold, `client:visible` below the fold) only where interactive state or scripted SVG telemetry adds concrete value.

## Public Route Scope (Phase 1)

Only two public routes exist in Phase 1:

- `/` (`src/pages/index.astro`) — Coordinated corporate narrative and capability exhibition.
- `/products/` (`src/pages/products/index.astro`) — Interactive digital product exhibition, demos, discovery filters, and Spotlight Mode.

All other primary navigation items (`Our Services`, `Our Company`, `FAQs`, `Get in Touch`) and legal links are visibly rendered as non-navigable, `aria-disabled="true"` skeleton controls. Clicking them does not trigger page reloads, URL modifications, or placeholder alerts.

## Technology Stack & Compatibility Rationale

- **Astro 5 (`5.18.x`)**: Selected because the target workstation runs Node.js `v20.19.5` (Astro 6/7 require Node `>=22.12.0` / `>=22.23.4`, whereas Astro 5 LTS supports `^20.3.0`).
- **React 19 (`@astrojs/react`)**: Powers interactive islands (`SiteHeader`, `AxxendIntelligenceCore`, `EcosystemConstellation`, `FeaturedProductsStage`, `GlobalPresenceMap`, `EnterpriseSuiteSection`, `ProductDiscoveryCatalog`, `ProductSpotlightDialog`, and product demos).
- **Tailwind CSS v4 (`@tailwindcss/vite`)**: CSS-first styling layered over semantic custom properties in `src/styles/tokens.css` and `src/styles/themes.css`.
- **Zod Content Collections + Provider Abstraction**: All copy, products, services, offices, clients, testimonials, and insights live as schema-validated JSON under `src/content/` and are accessed through `ContentProvider` (`src/lib/content/provider.ts`).
- **Radix UI (`@radix-ui/react-dialog`)**: Guarantees WCAG 2.2 AA focus trapping, Escape handling, and focus restoration in the Mobile Navigation Drawer and Product Spotlight Dialog.

## Directory Boundaries

```text
src/
  components/
    demos/           # Interactive conceptual product blueprints (+ generic fallback)
    layout/          # Footer and section typography primitives
    navigation/      # Sticky adaptive header & mobile navigation drawer
    products/        # Enterprise suite accordions, catalog discovery, spotlight dialog
    ui/              # ThemeToggle, ExperienceTierControl, ContinuousTabs
    visualizations/  # AxxendIntelligenceCore, EcosystemConstellation, GlobalPresenceMap, service SVGs
  config/            # Route matching, site asset paths, Phase 1 feature flags
  content/           # Schema-validated JSON collections (editable by Decap CMS)
  hooks/             # Client adaptive tier subscription hook
  layouts/           # BaseLayout.astro (zero-flash bootstrap, SEO, JSON-LD)
  lib/               # Content provider, Zod schemas, catalog filtering, theme, animation tokens
  pages/             # `/` and `/products/` ONLY
  sections/          # Page-specific layout compositions (`home/`, `products/`)
  styles/            # Centralized CSS tokens, themes, motion, global Tailwind entry
```

## Extending in Phase 2 (Services, Company, FAQs, Contact)

Future developers can add `/services/`, `/company/`, `/faqs/`, and `/contact/` without refactoring Home or Products:

1. Create `src/pages/services/index.astro` (and sibling page routes) wrapping `<BaseLayout>`.
2. Flip `active: true` and set the canonical `href` for the corresponding entry in `src/content/site/navigation.json`.
3. Reuse existing `ContentProvider` methods (`getServices()`, `getOffices()`, `getSiteIdentity()`) or add new collections in `src/content.config.ts` and `src/lib/content/schemas.ts`.
