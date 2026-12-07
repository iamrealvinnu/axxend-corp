import { motion } from 'motion/react';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';

/**
 * Synchronized architectural connector bridging Division A (Build & Innovate)
 * and Division B (Run & Support) with bidirectional kinetic pulse flow.
 */
export function CapabilitiesSyncBridge() {
  const { isLite, reducedMotion } = useAdaptiveTier();
  const animate = !isLite && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="hidden items-center justify-between gap-6 px-2 lg:flex select-none"
    >
      <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary-text)]">
        <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
        <span>Division A · Build & Innovate</span>
      </div>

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
          <circle cx="160" cy="10" r="3.5" fill="var(--accent-premium)" />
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

      <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent-secondary-text)]">
        <span>Division B · Run & Support</span>
        <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
      </div>
    </div>
  );
}
