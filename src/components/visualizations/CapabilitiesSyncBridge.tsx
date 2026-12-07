import { motion } from 'motion/react';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';

/**
 * Synchronized architectural connector bridging Division A (Product Engineering)
 * and Division B (Foundational Support) with bidirectional kinetic pulse flow.
 */
export function CapabilitiesSyncBridge() {
  const { isLite, reducedMotion } = useAdaptiveTier();
  const animate = !isLite && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="relative flex flex-col items-center justify-center py-2 select-none"
    >
      <div className="flex w-full max-w-2xl items-center gap-4">
        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary-text)]">
          Division A
        </span>

        <div className="relative flex flex-1 items-center">
          <svg viewBox="0 0 320 20" fill="none" className="h-5 w-full overflow-visible">
            <line
              x1="0"
              y1="10"
              x2="320"
              y2="10"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <circle cx="4" cy="10" r="3" fill="var(--accent-primary)" />
            <circle cx="160" cy="10" r="4" fill="var(--accent-premium)" />
            <circle cx="316" cy="10" r="3" fill="var(--accent-secondary)" />

            {animate && (
              <>
                <motion.circle
                  cx="4"
                  cy="10"
                  r="3.2"
                  fill="var(--accent-primary)"
                  animate={{ x: [0, 312, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.circle
                  cx="316"
                  cy="10"
                  r="3"
                  fill="var(--accent-secondary)"
                  animate={{ x: [0, -312, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 4.8, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </>
            )}
          </svg>
        </div>

        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent-secondary-text)]">
          Division B
        </span>
      </div>
    </div>
  );
}
