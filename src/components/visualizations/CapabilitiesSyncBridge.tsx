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
      className="flex select-none items-center justify-between gap-2.5 px-1 sm:gap-4 md:gap-6 md:px-2"
    >
      <div className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--accent-primary-text)] sm:gap-2 sm:text-[11px] sm:tracking-[0.16em]">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]" />
        <span className="sm:hidden">Build &amp; Innovate</span>
        <span className="hidden sm:inline">Division A · Build &amp; Innovate</span>
      </div>

      <div className="relative flex min-w-8 flex-1 items-center">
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

      <div className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--accent-secondary-text)] sm:gap-2 sm:text-[11px] sm:tracking-[0.16em]">
        <span className="sm:hidden">Run &amp; Support</span>
        <span className="hidden sm:inline">Division B · Run &amp; Support</span>
        <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
      </div>
    </div>
  );
}
