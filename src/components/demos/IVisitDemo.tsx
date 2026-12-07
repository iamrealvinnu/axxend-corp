import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import { cn } from '@/lib/utils';

const STEPS = [
  {
    id: 'checkin',
    stepNum: '01',
    title: 'Guest Check-In',
    summary:
      'Visitors sign in on a clean front-desk tablet instead of writing in a shared paper book.',
    stateBadge: 'Awaiting Verification',
    passHeadline: 'Lobby Intake Started',
    hostLine: 'Host: Akosua Mensah · Engineering',
  },
  {
    id: 'verify',
    stepNum: '02',
    title: 'ID Verification',
    summary: 'iVisit captures an arrival badge profile while keeping previous guests private.',
    stateBadge: 'Identity Confirmed',
    passHeadline: 'Visitor Badge Active',
    hostLine: 'Serial: IV-SAMPLE-0942 · Checked',
  },
  {
    id: 'notify',
    stepNum: '03',
    title: 'Host Alert',
    summary:
      'The assigned employee gets an instant SMS and email alert the second their guest arrives.',
    stateBadge: 'Host Notified',
    passHeadline: 'Host En Route to Lobby',
    hostLine: 'SMS + Email Alert Delivered',
  },
  {
    id: 'occupancy',
    stepNum: '04',
    title: 'Safety Roll Call',
    summary:
      'Security teams see a live list of everyone signed into the building for compliance and emergencies.',
    stateBadge: 'Tracked in Lobby',
    passHeadline: 'On-Site Roster Updated',
    hostLine: 'Active Occupancy · Audited',
  },
];

export function IVisitDemo() {
  const [stepIdx, setStepIdx] = useState(0);
  const { isLite, reducedMotion } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion;
  const current = STEPS[stepIdx] ?? STEPS[0]!;

  return (
    <div
      data-testid="demo-ivisit"
      className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-md)]"
    >
      {/* Clean Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-xs sm:px-5">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[var(--text-primary)]">
          <ProductEmblem kind="ivisit" size="xs" />
          iVisit · Reception Walkthrough
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">Simulated Flow</span>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Clean 4-Step Tabs */}
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          role="tablist"
          aria-label="iVisit workflow stages"
        >
          {STEPS.map((step, index) => {
            const isActive = index === stepIdx;
            const isCompleted = index < stepIdx;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setStepIdx(index)}
                className={cn(
                  'flex flex-col items-start gap-1 rounded-xl border p-3 text-left text-xs transition-colors',
                  isActive
                    ? 'border-[var(--product-ivisit)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--product-ivisit)]">
                  {isCompleted && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                  {step.stepNum}
                </span>
                <span className="font-medium leading-tight">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Open 2-Part Animated Explanation + Live Pass */}
        <div className="grid items-stretch gap-4 sm:grid-cols-12 sm:gap-5">
          <div
            aria-live="polite"
            className="flex min-w-0 flex-col justify-between space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:col-span-7 sm:p-5"
          >
            <AnimatePresence mode={disableMotion ? undefined : 'wait'}>
              <motion.div
                key={current.id}
                initial={disableMotion ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={disableMotion ? undefined : { opacity: 0, x: -6 }}
                transition={{ duration: disableMotion ? 0 : 0.22, ease: MOTION_EASING.precision }}
                className="space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {current.title}
                  </h4>
                  <span className="rounded-full border border-[var(--product-ivisit)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--product-ivisit)]">
                    {current.stateBadge}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {current.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="min-h-9 rounded-full border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] disabled:opacity-40"
              >
                Previous Stage
              </button>
              <button
                type="button"
                onClick={() => setStepIdx((i) => (i + 1) % STEPS.length)}
                className="min-h-9 rounded-full bg-[var(--accent-primary-fill)] px-4 py-2 text-xs font-semibold text-[var(--text-on-accent)] transition-transform hover:-translate-y-0.5"
              >
                {stepIdx === STEPS.length - 1 ? 'Restart Simulation' : 'Advance Visitor Flow'}
              </button>
            </div>
          </div>

          {/* Uncluttered Digital Visitor Badge with Motion Progress */}
          <div className="flex min-w-0 flex-col justify-between space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-4 sm:col-span-5 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Visitor Pass
              </span>
              <span className="text-[11px] font-semibold text-[var(--product-ivisit)]">
                IV-SAMPLE-0942
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-3">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-display text-sm font-semibold text-[var(--text-primary)]">
                KB
                {stepIdx >= 1 && (
                  <motion.span
                    initial={disableMotion ? false : { scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--product-ivisit)] text-[var(--bg-primary)]"
                    aria-hidden="true"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                  </motion.span>
                )}
              </div>
              <AnimatePresence mode={disableMotion ? undefined : 'wait'}>
                <motion.div
                  key={current.id}
                  initial={disableMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={disableMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: disableMotion ? 0 : 0.2 }}
                  className="min-w-0 flex-1"
                >
                  <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                    Kwame Boateng
                  </p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {current.passHeadline}
                  </p>
                  <p className="truncate text-[11px] text-[var(--product-ivisit)]">
                    {current.hostLine}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>Progress</span>
                <span className="font-medium text-[var(--text-primary)]">
                  Step {current.stepNum} of 04
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]">
                <motion.div
                  className="h-full rounded-full"
                  initial={false}
                  animate={{ width: `${((stepIdx + 1) / STEPS.length) * 100}%` }}
                  transition={{ duration: disableMotion ? 0 : 0.35, ease: MOTION_EASING.precision }}
                  style={{ backgroundColor: 'var(--product-ivisit)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
