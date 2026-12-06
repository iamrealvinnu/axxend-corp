# Design System & Theme Architecture

## Executive Palette & Brand Alignment

The visual identity pairs Axxend Corporation's official royal cobalt mark (`/brand/axxend-logo-dark.png` for light surfaces and `/brand/axxend-logo-white.png` for dark surfaces) with an editorial **Warm Obsidian & Travertine Ivory** token architecture in `src/styles/tokens.css` and `src/styles/themes.css`—eliminating sterile grid backgrounds and monospace developer aesthetics in favor of warm architectural authority.

### Semantic Token Matrix

| Token                   | Dark Theme (Obsidian)       | Light Theme (Travertine Ivory) | Purpose                                            |
| ----------------------- | --------------------------- | ------------------------------ | -------------------------------------------------- |
| `--bg-primary`          | `#090B0F`                   | `#F6F4EF`                      | Primary page canvas                                |
| `--bg-secondary`        | `#101319`                   | `#FFFFFF`                      | Secondary bands & containers                       |
| `--surface-elevated`    | `#171B24`                   | `#ECE9E1`                      | Stage panels & elevated surfaces                   |
| `--text-primary`        | `#F6F4EF`                   | `#12141A`                      | Primary headlines & copy                           |
| `--text-secondary`      | `#B7B4AC`                   | `#484B54`                      | Body & descriptive copy                            |
| `--text-muted`          | `#8B8880`                   | `#656873`                      | Captions & metadata (`>= 4.5:1` AA)                |
| `--accent-primary`      | `#4F73FF`                   | `#133EC2`                      | Interactive vectors & borders                      |
| `--accent-primary-fill` | `#2448D8`                   | `#0F36AD`                      | Solid CTA fills paired with `#FFFFFF`              |
| `--accent-primary-text` | `#8FA9FF`                   | `#0F36AD`                      | Accessible display accent text                     |
| `--accent-secondary`    | `#3EB59F`                   | `#0F6B5D`                      | Mineral teal accents (Healthneutron & telemetry)   |
| `--accent-premium`      | `#D6B98C`                   | `#84612B`                      | Burnished champagne / bronze architectural accents |
| `--border-subtle`       | `rgba(246, 244, 239, 0.09)` | `rgba(18, 20, 26, 0.10)`       | Hairline editorial rules                           |

## Self-Hosted Typography

- **Display**: `Space Grotesk Variable` (`@fontsource-variable/space-grotesk`)
- **Body**: `Inter Variable` (`@fontsource-variable/inter`)
- Both fonts are bundled locally into `dist/_astro/` as subsetted `.woff2` files via Vite—zero external Google Fonts requests at runtime.
- Fluid sizing scales via `clamp()` custom properties (`--text-hero`, `--text-display`, `--text-heading`, `--text-body-lg`).

## Zero-Flash Theme Execution

An inline synchronous bootstrap inside `BaseLayout.astro` `<head>` reads `localStorage.getItem('axxend-theme-preference')` (falling back to `window.matchMedia('(prefers-color-scheme: dark)')`), writes `data-theme="dark" | "light"` and `style.colorScheme` before first paint, and enables smooth CSS color transitions only on the subsequent `requestAnimationFrame` (`data-theme-ready="true"`).
