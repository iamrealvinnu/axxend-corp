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
}

export function CapabilityIllustration({ kind }: CapabilityIllustrationProps) {
  const { isLite, reducedMotion } = useAdaptiveTier();
  const animate = !isLite && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-inset)] p-2"
    >
      <svg viewBox="0 0 96 64" fill="none" className="h-full w-full">
        {kind === 'modular-build' && (
          <>
            <motion.rect
              x="10"
              y="12"
              width="28"
              height="18"
              rx="4"
              stroke="var(--accent-primary)"
              strokeWidth="1.75"
              fill="var(--bg-secondary)"
              animate={animate ? { y: [12, 9, 12] } : undefined}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="36"
              y="30"
              width="28"
              height="20"
              rx="4"
              stroke="var(--accent-secondary)"
              strokeWidth="1.75"
              fill="var(--bg-secondary)"
              animate={animate ? { x: [36, 40, 36] } : undefined}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect
              x="60"
              y="10"
              width="24"
              height="18"
              rx="4"
              stroke="var(--accent-premium)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <path d="M38 21 H60" stroke="var(--text-muted)" strokeWidth="1.25" />
          </>
        )}

        {kind === 'ai-signals' && (
          <>
            <path
              d="M16 32 C34 32, 34 14, 52 14 M16 32 C34 32, 34 50, 52 50 M52 14 L80 32 L52 50"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            <circle cx="16" cy="32" r="5" fill="var(--accent-secondary)" />
            <motion.circle
              cx="52"
              cy="14"
              r="4.5"
              fill="var(--accent-primary)"
              animate={animate ? { scale: [1, 1.35, 1] } : undefined}
              transition={{ duration: 2.4, repeat: Infinity }}
              style={{ transformOrigin: '52px 14px' }}
            />
            <motion.circle
              cx="52"
              cy="50"
              r="4.5"
              fill="var(--accent-premium)"
              animate={animate ? { scale: [1, 1.35, 1] } : undefined}
              transition={{ duration: 2.4, delay: 0.7, repeat: Infinity }}
              style={{ transformOrigin: '52px 50px' }}
            />
            <circle
              cx="80"
              cy="32"
              r="6"
              fill="var(--bg-secondary)"
              stroke="var(--accent-secondary)"
              strokeWidth="2"
            />
          </>
        )}

        {kind === 'strategy-roadmap' && (
          <>
            <path
              d="M12 46 L34 32 L58 38 L84 16"
              stroke="var(--border-strong)"
              strokeWidth="1.75"
            />
            <motion.path
              d="M12 46 L34 32 L58 38 L84 16"
              stroke="var(--accent-primary)"
              strokeWidth="2.25"
              strokeLinecap="round"
              initial={animate ? { pathLength: 0.25 } : { pathLength: 1 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: MOTION_EASING.precision }}
            />
            <circle cx="12" cy="46" r="4" fill="var(--accent-primary)" />
            <circle cx="34" cy="32" r="4" fill="var(--accent-secondary)" />
            <circle cx="58" cy="38" r="4" fill="var(--accent-primary)" />
            <circle cx="84" cy="16" r="4.5" fill="var(--accent-premium)" />
          </>
        )}

        {kind === 'microsoft-cloud' && (
          <>
            <rect
              x="14"
              y="38"
              width="68"
              height="14"
              rx="4"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              fill="var(--bg-secondary)"
            />
            <motion.rect
              x="20"
              y="22"
              width="56"
              height="14"
              rx="4"
              stroke="var(--accent-secondary)"
              strokeWidth="1.5"
              fill="var(--bg-secondary)"
              animate={animate ? { y: [22, 20, 22] } : undefined}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <rect
              x="28"
              y="8"
              width="40"
              height="12"
              rx="4"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
              fill="var(--bg-secondary)"
            />
          </>
        )}

        {kind === 'adobe-esign' && (
          <>
            <rect
              x="20"
              y="10"
              width="56"
              height="44"
              rx="6"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              fill="var(--bg-secondary)"
            />
            <line x1="30" y1="22" x2="66" y2="22" stroke="var(--text-muted)" strokeWidth="1.5" />
            <line x1="30" y1="30" x2="54" y2="30" stroke="var(--text-muted)" strokeWidth="1.5" />
            <motion.path
              d="M30 43 C38 35, 44 47, 52 39 C56 35, 60 44, 67 39"
              stroke="var(--accent-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={animate ? { pathLength: 0.3 } : { pathLength: 1 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: MOTION_EASING.precision }}
            />
          </>
        )}

        {kind === 'managed-nodes' && (
          <>
            <circle
              cx="48"
              cy="32"
              r="20"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
              strokeDasharray="3 4"
            />
            <motion.circle
              cx="48"
              cy="32"
              r="12"
              stroke="var(--accent-secondary)"
              strokeWidth="1.75"
              animate={animate ? { scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] } : undefined}
              transition={{ duration: 2.8, repeat: Infinity }}
              style={{ transformOrigin: '48px 32px' }}
            />
            <circle cx="48" cy="32" r="4.5" fill="var(--accent-secondary)" />
            <circle cx="28" cy="32" r="3" fill="var(--accent-primary)" />
            <circle cx="68" cy="32" r="3" fill="var(--accent-primary)" />
          </>
        )}
      </svg>
    </div>
  );
}
