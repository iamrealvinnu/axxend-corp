# Developer Handover Guide — Axxend Corporation

## 1. Quick Start & Commands

```bash
# Install dependencies (Node.js v20.19.5 / npm 10.8.2 verified)
npm install

# Run local development server
npm run dev

# Run Decap CMS local filesystem proxy alongside `npm run dev`
npm run cms

# Typecheck (Astro + TypeScript strict)
npm run check

# Lint & formatting check (ESLint + jsx-a11y + Prettier)
npm run lint

# Run unit tests (Vitest)
npm test

# Build static production output (`dist/`)
npm run build

# Preview static production output locally
npm run preview

# Run cross-browser E2E suite (Chromium, Firefox, WebKit)
npm run test:e2e
```

## 2. Phase 1 Scope & Inactive Routes

- Only `/` (`src/pages/index.astro`) and `/products/` (`src/pages/products/index.astro`) are active public routes.
- Primary navigation items `Our Services`, `Our Company`, `FAQs`, and `Get in Touch`—plus footer legal items (`Information Security Policy`, `Privacy Policy`, `Terms & Conditions`) and article readers—are intentionally rendered as inert `aria-disabled="true"` controls in Phase 1.

## 3. Adding Future Pages (`Our Services`, `Our Company`, `FAQs`, `Get in Touch`)

1. Add the Astro page under `src/pages/<route>/index.astro` wrapping `<BaseLayout title=... description=... canonicalPath="/<route>/">`.
2. Update `src/content/site/navigation.json` so the target item's `active` flag is `true` and `href` matches the new canonical path.
3. Add or extend schema-validated collections in `src/content.config.ts` and `src/lib/content/schemas.ts`, and expose methods via `src/lib/content/provider.ts` and `src/lib/content/astro-provider.ts`.
4. Do not modify Home or Products sections when adding Phase 2 pages; header, footer, themes, and adaptive tiering inherit automatically from `BaseLayout.astro`.

## 4. Known Limitations & Pending Confirmations

1. **Decap CMS Production Authentication**: Local editing via `npm run cms` + `public/admin/config.local.yml` starts cleanly on `localhost:8081`. Production Git-based publishing requires setting the real corporate GitHub repository and OAuth proxy (`base_url`) in `public/admin/config.yml`.
2. **Product Demonstrations**: Interactive demos on `/products/` are conceptual interface blueprints populated with clearly labeled fictional sample data—not live production application screenshots.
3. **Node Engine Version**: Workstation runs Node `v20.19.5`, so Astro is pinned to the `5.18.x` LTS line (`^20.3.0 || >=22.0.0`) rather than Astro 6/7 (`>=22.12.0`).
4. **Template Remnants & Unconfirmed Pages on Live `axxendcorp.com`**: See [CONTENT_SOURCES.md](./CONTENT_SOURCES.md) for legacy Vamtam template copy excluded from this build and secondary pages (`mini-soc/`, `secure-score-sprint/`, `pay-as-you-go-it-support/`) flagged for business confirmation.
