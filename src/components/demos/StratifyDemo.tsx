import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import { cn } from '@/lib/utils';

type PipelineStage = 'All' | 'Lead Qualification' | 'Proposal Active' | 'Order Fulfillment';

const SAMPLE_DEALS = [
  {
    id: 'deal-1',
    account: 'Sample Meridian Logistics',
    summary: 'Discovery call synced · Contact: Nana K. Osei',
    stage: 'Lead Qualification' as const,
  },
  {
    id: 'deal-2',
    account: 'Sample Horizon Retail Group',
    summary: 'Inventory check passed · Contact: Abena Mensah',
    stage: 'Proposal Active' as const,
  },
  {
    id: 'deal-3',
    account: 'Sample Apex Microfinance',
    summary: 'Order fulfillment scheduled · Contact: Kojo Annan',
    stage: 'Order Fulfillment' as const,
  },
];

const STAGES: PipelineStage[] = [
  'All',
  'Lead Qualification',
  'Proposal Active',
  'Order Fulfillment',
];

export function StratifyDemo() {
  const [stage, setStage] = useState<PipelineStage>('All');
  const [exportFormat, setExportFormat] = useState<'CSV' | 'PDF' | 'Excel'>('CSV');
  const { isLite, reducedMotion } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion;

  const filtered = stage === 'All' ? SAMPLE_DEALS : SAMPLE_DEALS.filter((d) => d.stage === stage);

  return (
    <div
      data-testid="demo-stratify"
      className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-md)]"
    >
      {/* Clean Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-xs sm:px-5">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[var(--text-primary)]">
          <ProductEmblem kind="stratify" size="xs" />
          Stratify · Unified Sales &amp; Order View
        </span>

        <div
          className="flex items-center gap-1.5 text-[11px]"
          role="group"
          aria-label="Simulated export format"
        >
          <span className="text-[var(--text-muted)]">Export:</span>
          {(['CSV', 'PDF', 'Excel'] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              aria-pressed={exportFormat === fmt}
              onClick={() => setExportFormat(fmt)}
              className={cn(
                'min-h-8 rounded-md border px-2.5 py-1 font-medium transition-colors',
                exportFormat === fmt
                  ? 'border-[var(--product-stratify)] bg-[var(--surface-elevated)] text-[var(--product-stratify)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
              )}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Simple Filter Pills + Calm Summary */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter Stratify pipeline stages"
          >
            {STAGES.map((item) => {
              const active = stage === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStage(item)}
                  className={cn(
                    'min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[var(--text-muted)]">
            Showing{' '}
            <span className="font-semibold text-[var(--text-primary)]">{filtered.length}</span>{' '}
            sample accounts · {exportFormat} ready
          </p>
        </div>

        {/* Clean Spacious Animated Rows */}
        <div
          className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)]"
          aria-live="polite"
        >
          <AnimatePresence mode={disableMotion ? undefined : 'popLayout'} initial={false}>
            {filtered.map((deal) => (
              <motion.div
                key={deal.id}
                layout={!disableMotion}
                initial={disableMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={disableMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: disableMotion ? 0 : 0.22, ease: MOTION_EASING.precision }}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5"
              >
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {deal.account}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{deal.summary}</p>
                </div>
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1 text-[11px] font-medium text-[var(--product-stratify)]">
                  {deal.stage}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
