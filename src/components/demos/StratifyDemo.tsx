import { BarChart3, Filter, Mail, PackageCheck } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type PipelineStage = 'All' | 'Lead Qualification' | 'Proposal Active' | 'Order Fulfillment';

const SAMPLE_DEALS = [
  {
    id: 'deal-1',
    account: 'Sample Meridian Logistics',
    segment: 'Enterprise Logistics',
    stage: 'Lead Qualification' as const,
    contact: 'Nana K. Osei (Fictional)',
    orderStatus: 'Discovery Sync',
    score: 68,
  },
  {
    id: 'deal-2',
    account: 'Sample Horizon Retail Group',
    segment: 'Multi-Branch Commerce',
    stage: 'Proposal Active' as const,
    contact: 'Abena Mensah (Fictional)',
    orderStatus: 'Inventory Check Passed',
    score: 84,
  },
  {
    id: 'deal-3',
    account: 'Sample Apex Microfinance',
    segment: 'Financial Services',
    stage: 'Order Fulfillment' as const,
    contact: 'Kojo Annan (Fictional)',
    orderStatus: 'Fulfillment Scheduled',
    score: 95,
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

  const filtered = stage === 'All' ? SAMPLE_DEALS : SAMPLE_DEALS.filter((d) => d.stage === stage);

  return (
    <div
      data-testid="demo-stratify"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 shadow-[var(--shadow-md)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-[var(--product-stratify)]">
          <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
          CONCEPTUAL CRM WORKSPACE · STRATIFY
        </span>
        <span className="text-[var(--text-muted)]">Illustrative Fictional Pipeline Only</span>
      </div>

      {/* Pipeline Stage Filter */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter Stratify pipeline stages"
        >
          {STAGES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={stage === item}
              onClick={() => setStage(item)}
              className={cn(
                'inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                stage === item
                  ? 'border-[var(--product-stratify)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)]',
              )}
            >
              <Filter className="h-3 w-3" aria-hidden="true" />
              <span>{item}</span>
            </button>
          ))}
        </div>

        <div
          className="flex items-center gap-1 text-[11px]"
          role="group"
          aria-label="Simulated export format"
        >
          <span className="text-[var(--text-muted)] mr-1">Export format:</span>
          {(['CSV', 'PDF', 'Excel'] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              aria-pressed={exportFormat === fmt}
              onClick={() => setExportFormat(fmt)}
              className={cn(
                'rounded-md border px-2 py-1 font-mono transition-colors',
                exportFormat === fmt
                  ? 'border-[var(--product-stratify)] text-[var(--product-stratify)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]',
              )}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Fictional Account Cards & Visual Momentum Bars */}
      <div className="mt-4 space-y-2.5" aria-live="polite">
        {filtered.map((deal) => (
          <div
            key={deal.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {deal.account}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {deal.segment} · Contact: {deal.contact}
                </p>
              </div>
              <span className="rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--product-stratify)]">
                {deal.stage}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-[11px] text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <PackageCheck
                    className="h-3.5 w-3.5 text-[var(--product-stratify)]"
                    aria-hidden="true"
                  />
                  {deal.orderStatus}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                  Email Synced
                </span>
              </div>
              <div className="w-32">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${deal.score}%`, backgroundColor: 'var(--product-stratify)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[11px] text-[var(--text-muted)]">
        Selected reporting layout:{' '}
        <span className="font-mono text-[var(--text-primary)]">{exportFormat}</span> summary ready
        (illustrative interface blueprint, not a live Stratify production screenshot).
      </p>
    </div>
  );
}
