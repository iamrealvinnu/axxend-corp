# Content Editor Guide & Decap CMS Workflow

## Overview

Company content is cleanly decoupled from Astro and React components and stored as schema-validated JSON collections under `src/content/`. Non-technical editors can manage headlines, descriptions, product listings, offices, testimonials, and SEO metadata through **Decap CMS** at `/admin/`.

## Security Boundaries

- `/admin/` (`public/admin/index.html`) carries `<meta name="robots" content="noindex, nofollow" />` and is excluded in `public/robots.txt` and `astro.config.mjs` sitemap filters.
- **No development backend in production**: `/admin/index.html` dynamically loads `/admin/config.local.yml` (with `local_backend: true`) **only** when running on `localhost` or `127.0.0.1`. Production hostnames strictly load `/admin/config.yml` configured for Git-based editorial workflows without exposing local filesystem bridges.
- **Unsafe input rejection**: Every content field passes through `src/lib/content/schemas.ts` (`safeText`, `safeUrl`), which rejects raw `<script>`, `<iframe>`, inline event handlers, and `javascript:`/`data:` URIs before production builds can succeed.

## Testing Local CMS Editing (Without Production Credentials)

1. Start the Astro development server in Terminal 1:
   ```bash
   npm run dev
   ```
2. Start the Decap local backend proxy in Terminal 2:
   ```bash
   npm run cms
   ```
3. Open `http://localhost:4321/admin/` in your browser.
4. Click **Login** (local backend bypasses external OAuth on `localhost`), edit a product or Home headline, and save. Decap writes directly to the JSON files in `src/content/`.

## Adding a New Product (Zero Frontend Code Changes Required)

1. Create a new JSON file in `src/content/products/<slug>.json` (or add an entry in Decap CMS under **Products**).
2. Populate required fields (`id`, `slug`, `name`, `category`, `tagline`, `shortDescription`, `longDescription`, `features`, `benefits`, `useCases`, `image`, `imageAlt`, `accentToken`, `suiteGroup`, `demoTemplate`, `anchorId`, `featured`, `displayOrder`, `status: "published"`, `officialUrl`, `seo`).
3. Set `demoTemplate` to `"generic"` (or any specialized template key).
4. Rebuild (`npm run build`): the new product and any new `category` label automatically appear inside `/products/`, dynamic filter chips (`deriveProductCategories`), search indexing, and Spotlight Mode.

## Required Production CMS Configuration

Before enabling browser-based publishing on live hosting:

1. Update `backend.repo` and `backend.branch` in `public/admin/config.yml` to point to the live corporate Git repository.
2. Deploy or configure a GitHub OAuth / Git Gateway authentication provider (`base_url` in `public/admin/config.yml`).
3. Restrict Git repository write permissions to approved content editors and require pull-request review under `publish_mode: editorial_workflow`.
