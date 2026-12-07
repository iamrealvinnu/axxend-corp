import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import { cn } from '@/lib/utils';

interface PillarItem {
  index: string;
  title: string;
  summary: string;
}

interface WhyAxxendShowcaseProps {
  pillars: PillarItem[];
}

function PillarGlyph({ idx, active, animate }: { idx: number; active: boolean; animate: boolean }) {
  const accent =
    idx === 0
      ? 'var(--accent-primary)'
      : idx === 1
        ? 'var(--accent-secondary)'
        : 'var(--accent-premium)';

  if (idx === 0) {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
        <motion.circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke={accent}
          strokeOpacity={active ? 0.65 : 0.25}
          strokeWidth="1.25"
          strokeDasharray="3 4"
          style={{ transformOrigin: '18px 18px' }}
          animate={animate ? { rotate: [0, 360] } : undefined}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        />
        <motion.rect
          x="12"
          y="12"
          width="12"
          height="12"
          rx="3"
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          style={{ transformOrigin: '18px 18px' }}
          animate={animate ? { rotate: active ? [0, 90, 0] : [0, 45, 0] } : undefined}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="18" cy="18" r="2.2" fill={accent} />
      </svg>
    );
  }

  if (idx === 1) {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
        <motion.path
          d="M18 5 29 10v8c0 6.5-4.7 11-11 13-6.3-2-11-6.5-11-13v-8l11-5Z"
          fill="none"
          stroke={accent}
          strokeOpacity={active ? 0.9 : 0.45}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <motion.circle
          cx="18"
          cy="18"
          r="4.5"
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          style={{ transformOrigin: '18px 18px' }}
          animate={
            animate ? { scale: active ? [0.88, 1.18, 0.88] : [0.95, 1.05, 0.95] } : undefined
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
      <motion.circle
        cx="18"
        cy="18"
        r="13"
        fill="none"
        stroke={accent}
        strokeOpacity={active ? 0.8 : 0.35}
        strokeWidth="1.4"
        strokeDasharray="18 10"
        style={{ transformOrigin: '18px 18px' }}
        animate={animate ? { rotate: [360, 0] } : undefined}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />
      <motion.circle
        cx="18"
        cy="18"
        r="4"
        fill={accent}
        style={{ transformOrigin: '18px 18px' }}
        animate={animate && active ? { scale: [1, 1.32, 1], opacity: [0.7, 1, 0.7] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

/**
 * Open kinetic governance horizon animating continuously across Axxend's 3 pillars
 * without boxy card enclosures.
 */
export function WhyAxxendShowcase({ pillars }: WhyAxxendShowcaseProps) {
  const { isLite, reducedMotion, pageHidden } = useAdaptiveTier();
  const animate = !isLite && !reducedMotion && !pageHidden;
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!animate || hovered || pillars.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % pillars.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [animate, hovered, pillars.length]);

  return (
    <div
      className="relative space-y-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Synchronized Kinetic Horizon Track Linking 01 · 02 · 03 */}
      <div aria-hidden="true" className="relative hidden md:block">
        <svg viewBox="0 0 900 18" fill="none" className="h-4.5 w-full overflow-visible">
          <line x1="0" y1="9" x2="900" y2="9" stroke="var(--border-subtle)" strokeWidth="1" />
          {animate && (
            <motion.line
              x1="0"
              y1="9"
              x2="900"
              y2="9"
              stroke="var(--accent-premium)"
              strokeOpacity="0.6"
              strokeWidth="1.5"
              strokeDasharray="110 790"
              initial={false}
              animate={{ strokeDashoffset: [900, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
            />
          )}
          {[24, 326, 628].map((nodeX, idx) => (
            <g key={nodeX}>
              <circle
                cx={nodeX}
                cy="9"
                r={activeIdx === idx ? 4.5 : 3}
                fill={activeIdx === idx ? 'var(--accent-premium)' : 'var(--border-strong)'}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Three Compact Open Pillars */}
      <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
        {pillars.map((pillar, idx) => {
          const isActive = idx === activeIdx;
          return (
            <motion.article
              key={pillar.index}
              onMouseEnter={() => setActiveIdx(idx)}
              animate={animate ? { y: isActive ? -3 : 0, opacity: isActive ? 1 : 0.82 } : undefined}
              transition={{ duration: 0.35, ease: MOTION_EASING.precision }}
              className={cn(
                'relative space-y-2.5 border-l-2 pl-5 transition-colors duration-300',
                isActive
                  ? 'border-[var(--accent-premium)]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={cn(
                      'font-display text-2xl font-semibold tabular-nums transition-colors',
                      isActive ? 'text-[var(--accent-premium-text)]' : 'text-[var(--text-muted)]',
                    )}
                  >
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
                    {pillar.title}
                  </h3>
                </div>

                <PillarGlyph idx={idx} active={isActive} animate={animate} />
              </div>

              <p className="text-sm leading-snug text-[var(--text-secondary)]">{pillar.summary}</p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
