import { animate, createDrawable } from 'animejs';
import { useEffect } from 'react';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';

/**
 * Progressive Anime.js SVG emblem stroke choreography for the /products/ exhibition.
 * Respects Lite experience tier and prefers-reduced-motion; leaves SSR elements visible at 100% opacity.
 */
export function ProductsMotionEnhancer() {
  const { isLite, reducedMotion, pageHidden } = useAdaptiveTier();
  const shouldAnimate = !isLite && !reducedMotion && !pageHidden;

  useEffect(() => {
    if (!shouldAnimate || typeof IntersectionObserver === 'undefined') return;

    const emblems = Array.from(document.querySelectorAll<SVGSVGElement>('.axxend-product-emblem'));
    const animatedSet = new WeakSet<SVGSVGElement>();
    const activeAnims: Array<{ pause: () => void; revert?: () => void }> = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const svg = entry.target as SVGSVGElement;
          if (animatedSet.has(svg)) continue;
          animatedSet.add(svg);

          const strokes = svg.querySelectorAll<SVGGeometryElement>(
            'path[stroke], circle[stroke], rect[stroke]',
          );
          if (strokes.length > 0) {
            const anim = animate(createDrawable(strokes), {
              draw: ['0 0', '0 1'],
              delay: (_el, i) => (i ?? 0) * 65,
              duration: 720,
              ease: 'outExpo',
            });
            activeAnims.push(anim);
          }
          observer.unobserve(svg);
        }
      },
      { threshold: 0.25 },
    );

    for (const svg of emblems) {
      observer.observe(svg);
    }

    return () => {
      observer.disconnect();
      for (const anim of activeAnims) {
        anim.pause();
        anim.revert?.();
      }
    };
  }, [shouldAnimate]);

  return null;
}
