# Motion Choreography & Animation Ownership

## Single-Owner Rule

No DOM element is ever driven by two animation libraries simultaneously:

| Library                                | Strict Responsibility Scope                                                                                           | Target Components                                                                                                                                                                 |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Anime.js v4 (`4.5.0`)**              | SVG geometry drawing (`createDrawable`), calibrated orbital rotation, and node pulse timelines.                       | `AxxendIntelligenceCore.tsx`                                                                                                                                                      |
| **Motion (`12.43.0`, `motion/react`)** | React state layout transitions (`layoutId`), segmented filter pills, stage swaps, and expandable modules.             | `ThemeToggle.tsx`, `SiteHeader.tsx`, `ContinuousTabs.tsx`, `FeaturedProductsStage.tsx`, `EnterpriseSuiteSection.tsx`, `ProductDiscoveryCatalog.tsx`, `CapabilityIllustration.tsx` |
| **CSS Keyframes**                      | GPU-composited marquee translation and eyebrow shimmer with instant `prefers-reduced-motion` / `lite` neutralization. | `EnterpriseTrustSection.astro`, `src/styles/motion.css`                                                                                                                           |

## Timing & Easing Standards

Defined centrally in `src/lib/animation/tokens.ts` and `src/styles/tokens.css`:

- Micro-interactions: `160ms`
- Standard UI transitions: `320ms`
- Section entrances: `620ms`
- Cinematic vector sequences: `~1100ms` (non-blocking)
- Precision easing curve: `cubic-bezier(0.22, 1, 0.36, 1)`

## Lifecycle Cleanup & Offscreen Paused States

- `AxxendIntelligenceCore` cleans up via `timeline.revert()`, `anim.pause()`, `anim.revert()`, and `observer.disconnect()` on unmount.
- An `IntersectionObserver` automatically pauses Anime.js orbital loops whenever the core scrolls out of view.
- `BaseLayout.astro` updates `data-page-hidden="true"` on `document.visibilitychange`, suspending CSS animations and React motion state in background tabs.
- Hero `<h1>` elements remain rendered at `opacity: 1` in static SSR HTML so first meaningful paint is never delayed.
