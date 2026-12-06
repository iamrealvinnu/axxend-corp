# Design System & Theme Architecture

## Brand Alignment & Contrast Verification

The visual identity harmonizes Axxend Corporation's official royal cobalt mark (`/brand/axxend-logo-dark.png` for light surfaces and `/brand/axxend-logo-white.png` for dark surfaces) with a dual-theme semantic token architecture in `src/styles/tokens.css` and `src/styles/themes.css`.

### Semantic Token Matrix

| Token                   | Dark Theme | Light Theme | Purpose                                                   |
| ----------------------- | ---------- | ----------- | --------------------------------------------------------- |
| `--bg-primary`          | `#060910`  | `#F8FAFC`   | Primary page canvas                                       |
| `--bg-secondary`        | `#0D1525`  | `#FFFFFF`   | Secondary bands & containers                              |
| `--surface-elevated`    | `#141E30`  | `#EEF2F7`   | Cards, stage panels, elevated headers                     |
| `--text-primary`        | `#F4F7FC`  | `#101828`   | Primary headlines & copy                                  |
| `--text-secondary`      | `#AAB6C8`  | `#475569`   | Body & descriptive copy                                   |
| `--text-muted`          | `#8494AD`  | `#58687F`   | Captions & metadata (>= 4.5:1 AA)                         |
| `--accent-primary`      | `#5271FF`  | `#3455DB`   | Interactive vectors & borders                             |
| `--accent-primary-fill` | `#3B5BFF`  | `#2847C9`   | Solid CTA fills paired with white `#FFFFFF` (>= 5.3:1 AA) |
| `--accent-primary-text` | `#7E96FF`  | `#2541B8`   | Readable accent text on surface backgrounds               |
| `--accent-secondary`    | `#20DCC3`  | `#007068`   | Intelligence telemetry & healthcare accents               |
| `--accent-premium`      | `#DCC49A`  | `#82612B`   | Executive & Stratify highlights (>= 5.0:1 AA)             |
| `--border-subtle`       | `#263347`  | `#E2E8F0`   | Architectural hairlines                                   |

## Self-Hosted Typography

- **Display**: `Space Grotesk Variable` (`@fontsource-variable/space-grotesk`)
- **Body**: `Inter Variable` (`@fontsource-variable/inter`)
- Both fonts are bundled locally into `dist/_astro/` as subsetted `.woff2` files via Vite—zero external Google Fonts requests at runtime.
- Fluid sizing scales via `clamp()` custom properties (`--text-hero`, `--text-display`, `--text-heading`, `--text-body-lg`).

## Zero-Flash Theme Execution

An inline synchronous bootstrap inside `BaseLayout.astro` `<head>` reads `localStorage.getItem('axxend-theme-preference')` (falling back to `window.matchMedia('(prefers-color-scheme: dark)')`), writes `data-theme="dark" | "light"` and `style.colorScheme` before first paint, and enables smooth CSS color transitions only on the subsequent `requestAnimationFrame` (`data-theme-ready="true"`).
