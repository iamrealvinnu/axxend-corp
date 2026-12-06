# Deployment & Security Configuration Guide

## Static Production Build

Generate the static production bundle inside `dist/`:

```bash
npm run build
```

Preview the exact built artifacts locally:

```bash
npm run preview
```

## Recommended Static Hosting Targets

Because Phase 1 outputs purely static HTML, CSS, ES modules, and local assets (`dist/`), it deploys cleanly to Cloudflare Pages, Vercel Static, Netlify, AWS S3 + CloudFront, or Nginx without a Node runtime server.

- **Trailing Slash & Routing**: `src/pages/index.astro` compiles to `dist/index.html` and `src/pages/products/index.astro` compiles to `dist/products/index.html` (`/products/`).
- **Sitemap**: Generated at `dist/sitemap-index.xml` (automatically excludes `/admin/`).
- **Robots**: `public/robots.txt` allows `/` and `/products/`, and explicitly disallows `/admin/`.

## Recommended HTTP Security Headers

Configure your edge host or CDN to serve these headers on all responses:

```text
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'self';
```

_(Note: For `/admin/` specifically, allow `https://unpkg.com` in `script-src` and `connect-src` for your chosen Git OAuth endpoint so Decap CMS loads cleanly while keeping public routes `/` and `/products/` locked strictly to `'self'`.)_

## Staging Indexing Control

For staging or preview deployments prior to public launch, configure the edge server to inject:

```text
X-Robots-Tag: noindex, nofollow
```
