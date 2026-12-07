# Performance Engineering & Adaptive Experience Tiers

## Adaptive Experience Architecture (`HIGH` | `BALANCED` | `LITE`)

Evaluated synchronously before first paint in `src/layouts/BaseLayout.astro` and exposed to interactive islands via `src/lib/performance/tier.ts` and `src/hooks/useAdaptiveTier.ts`:

- **HIGH**: Capable desktop/fine-pointer hardware with no data-saving or reduced-motion flags. Enables Anime.js path-drawing timelines, subtle orbital tracking, signal pulses, and elevated glow backdrops.
- **BALANCED**: Coarse-pointer / touch environments or moderate hardware (`cores <= 4` or `deviceMemory <= 4`). Disables ambient signal particles, lowers orbital frame demand, and prioritizes crisp GPU transforms.
- **LITE**: Automatically engaged when `prefers-reduced-motion: reduce`, `navigator.connection.saveData === true`, `effectiveType` in `['slow-2g', '2g', '3g']`, low memory (`<= 2 GB`), or low concurrency (`<= 2`). Also manually selectable at any time via the header tier toggle (`Auto / High / Balanced / Lite`).
  - Disables Anime.js timers and Motion springs.
  - Disables CSS marquee motion (re-flowing client logos into a static responsive grid).
  - Disables backdrop-blur filters and continuous shimmer gradients.

_(Note: Tier classification never infers device capability from viewport width alone.)_

## Measured Production Artifacts & Telemetry

Measured against the static build (`npm run build`) previewed via `npm run preview` on **December 7, 2026**:

### 1. Build Bundle Sizes

- **Stylesheet (`dist/_astro/index.*.css`)**: `53.4 KB` raw (`53,390 B`) / **`10.0 KB` gzipped (`10,189 B`)** (Target: `<= 50 KB` compressed CSS)
- **Self-Hosted Variable Fonts**: Subsetted `.woff2` (`Inter Latin`: `47 KB`, `Space Grotesk Latin`: `22 KB`)
- **Initial Above-the-Fold JS (`SiteHeader` + `AxxendIntelligenceCore` + React runtime)**: Header pill animation uses pure GPU CSS transitions instead of `motion/react`, keeping initial compressed JavaScript transfer under budget.

### 2. Constrained Mobile Network & CPU Throttled Measurement

Measured in Chromium Playwright via CDP under **Fast 3G (`1.6 Mbps` down / `750 Kbps` up / `150 ms` RTT) + `4x` CPU throttling** with browser cache disabled on `/`:

- **First Contentful Paint (FCP)**: `596 ms`
- **DOMContentLoaded**: `531 ms`
- **Load Event**: `2,132 ms`
- **Initial JS Transfer Size (compressed)**: `123,467 bytes` (`~120.6 KB`, within `150 KB` target)
- **Total Initial Page Transfer Size**: `375,280 bytes` (`~366.5 KB`, within `500 KB` target)

_(Note: Dedicated Google Lighthouse CLI scores were not collected because `lighthouse` is not installed in the current workstation environment; all above figures reflect direct Chromium CDP measurements.)_

## Dependency Vulnerability Audit Note

`npm install` reported npm audit advisories concentrated inside `decap-cms-server` (`devDependencies`, e.g., legacy `multer` used strictly by the local filesystem proxy during `npm run cms`). None of those packages are bundled into the static `dist/` output served to public visitors.
