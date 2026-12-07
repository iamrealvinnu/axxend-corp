import { motion } from 'motion/react';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';

export type IllustrationKey =
  | 'modular-build'
  | 'ai-signals'
  | 'strategy-roadmap'
  | 'microsoft-cloud'
  | 'adobe-esign'
  | 'managed-nodes';

interface CapabilityIllustrationProps {
  kind: IllustrationKey;
  syncIndex?: number;
}

export function CapabilityIllustration({ kind, syncIndex = 0 }: CapabilityIllustrationProps) {
  const { isLite, reducedMotion } = useAdaptiveTier();
  const animate = !isLite && !reducedMotion;
  const phaseDelay = syncIndex * 0.35;

  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14"
    >
      <svg viewBox="0 0 56 56" fill="none" className="h-full w-full overflow-visible">
        {/* 01 · Web & Mobile App Development: Desktop + Synchronized Mobile Frame */}
        {kind === 'modular-build' && (
          <>
            <rect
              x="6"
              y="10"
              width="32"
              height="24"
              rx="4"
              stroke="var(--accent-primary)"
              strokeWidth="1.65"
            />
            <line
              x1="12"
              y1="18"
              x2="28"
              y2="18"
              stroke="var(--text-muted)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <motion.rect
              x="30"
              y="22"
              width="18"
              height="24"
              rx="3.5"
              fill="var(--surface-card)"
              stroke="var(--accent-secondary)"
              strokeWidth="1.65"
              animate={animate ? { y: [22, 20, 22] } : undefined}
              transition={{ duration: 3.4, delay: phaseDelay, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="39" cy="41" r="1.4" fill="var(--accent-secondary)" />
          </>
        )}

        {/* 02 · AI Integration & Automation: Synchronized Neural Signal Circuit */}
        {kind === 'ai-signals' && (
          <>
            <path
              d="M11 28 C21 28, 22 14, 32 14 M11 28 C21 28, 22 42, 32 42 M32 14 L45 28 L32 42"
              stroke="var(--accent-primary)"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="11" cy="28" r="3.5" fill="var(--accent-secondary)" />
            <motion.circle
              cx="32"
              cy="14"
              r="3.2"
              fill="var(--accent-primary)"
              animate={animate ? { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] } : undefined}
              transition={{ duration: 2.6, delay: phaseDelay, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <motion.circle
              cx="32"
              cy="42"
              r="3.2"
              fill="var(--accent-premium)"
              animate={animate ? { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] } : undefined}
              transition={{
                duration: 2.6,
                delay: phaseDelay + 0.65,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <circle
              cx="45"
              cy="28"
              r="4.2"
              fill="var(--surface-card)"
              stroke="var(--accent-secondary)"
              strokeWidth="1.75"
            />
          </>
        )}

        {/* 03 · IT Consulting & Strategy: Synchronized Trajectory Vector */}
        {kind === 'strategy-roadmap' && (
          <>
            <path
              d="M8 40 L21 29 L33 34 L47 16"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <motion.path
              d="M8 40 L21 29 L33 34 L47 16"
              stroke="var(--accent-premium)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={animate ? { pathLength: 0.25 } : { pathLength: 1 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: MOTION_EASING.precision }}
            />
            <circle cx="8" cy="40" r="2.8" fill="var(--accent-primary)" />
            <circle cx="21" cy="29" r="2.8" fill="var(--accent-secondary)" />
            <circle cx="33" cy="34" r="2.8" fill="var(--accent-primary)" />
            <motion.circle
              cx="47"
              cy="16"
              r="3.8"
              fill="var(--accent-premium)"
              animate={animate ? { scale: [1, 1.25, 1] } : undefined}
              transition={{ duration: 2.8, delay: phaseDelay, repeat: Infinity }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          </>
        )}

        {/* 04 · Official Microsoft Four-Tile Brand Mark with Synchronized Quadrant Pulse */}
        {kind === 'microsoft-cloud' && (
          <>
            {[
              { x: 10, y: 10, fill: '#F25022', delay: 0 },
              { x: 29, y: 10, fill: '#7FBA00', delay: 0.2 },
              { x: 10, y: 29, fill: '#00A4EF', delay: 0.4 },
              { x: 29, y: 29, fill: '#FFB900', delay: 0.6 },
            ].map((tile) => (
              <motion.rect
                key={`${tile.x}-${tile.y}`}
                x={tile.x}
                y={tile.y}
                width="17"
                height="17"
                rx="1.5"
                fill={tile.fill}
                animate={
                  animate
                    ? {
                        opacity: [0.85, 1, 0.85],
                        scale: [1, 1.04, 1],
                      }
                    : undefined
                }
                transition={{
                  duration: 3.2,
                  delay: phaseDelay + tile.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
            ))}
          </>
        )}

        {/* 05 · Official Adobe 'A' Brand Emblem with Synchronized Signature Accent */}
        {kind === 'adobe-esign' && (
          <>
            <motion.g
              animate={animate ? { y: [0, -1.5, 0] } : undefined}
              transition={{ duration: 3.4, delay: phaseDelay, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M31.4 9H46v34L31.4 9z" fill="#FA0F00" />
              <path d="M24.6 9H10v34L24.6 9z" fill="#FA0F00" />
              <path d="M28 21.6 36.8 43h-5.8l-2.6-6.8h-6.4L28 21.6z" fill="#FA0F00" />
            </motion.g>
            <motion.path
              d="M12 49 C20 45.5, 28 50, 36 47.2 C40 45.8, 43 47.5, 46 46.5"
              stroke="var(--accent-secondary)"
              strokeWidth="1.65"
              strokeLinecap="round"
              initial={animate ? { pathLength: 0.2 } : { pathLength: 1 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.15, ease: MOTION_EASING.precision }}
            />
          </>
        )}

        {/* 06 · Managed Services: Synchronized Shield & Continuous Telemetry Halo */}
        {kind === 'managed-nodes' && (
          <>
            <motion.circle
              cx="28"
              cy="28"
              r="18"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
              strokeDasharray="3.5 3.5"
              animate={animate ? { rotate: [0, 360] } : undefined}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <motion.circle
              cx="28"
              cy="28"
              r="10.5"
              stroke="var(--accent-secondary)"
              strokeWidth="1.65"
              animate={animate ? { scale: [1, 1.12, 1], opacity: [0.65, 1, 0.65] } : undefined}
              transition={{ duration: 2.8, delay: phaseDelay, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <circle cx="28" cy="28" r="3.6" fill="var(--accent-secondary)" />
            <circle cx="10" cy="28" r="2.4" fill="var(--accent-primary)" />
            <circle cx="46" cy="28" r="2.4" fill="var(--accent-primary)" />
          </>
        )}
      </svg>
    </div>
  );
}
