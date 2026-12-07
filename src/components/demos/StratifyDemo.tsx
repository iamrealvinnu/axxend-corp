import { Filter, Mail, PackageCheck } from 'lucide-react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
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
    volumeLabel: 'Q1 Pipeline',
  },
  {
    id: 'deal-2',
    account: 'Sample Horizon Retail Group',
    segment: 'Multi-Branch Commerce',
    stage: 'Proposal Active' as const,
    contact: 'Abena Mensah (Fictional)',
    orderStatus: 'Inventory Check Passed',
    score: 84,
    volumeLabel: 'Q2 Proposal',
  },
  {
    id: 'deal-3',
    account: 'Sample Apex Microfinance',
    segment: 'Financial Services',
    stage: 'Order Fulfillment' as const,
    contact: 'Kojo Annan (Fictional)',
    orderStatus: 'Fulfillment Scheduled',
    score: 95,
    volumeLabel: 'Active Order',
  },
];

const STAGES: PipelineStage[] = [
  'All',
  'Lead Qualification',
  'Proposal Active',
  'Order Fulfillment',
];

const VELOCITY_POINTS = [
  { label: 'S1', x: 18, y: 66, stage: 'Lead Qualification' as const },
  { label: 'S2', x: 98, y: 52, stage: 'Lead Qualification' as const },
  { label: 'S3', x: 178, y: 38, stage: 'Proposal Active' as const },
  { label: 'S4', x: 258, y: 24, stage: 'Proposal Active' as const },
  { label: 'S5', x: 338, y: 12, stage: 'Order Fulfillment' as const },
];

export function StratifyDemo() {
  const [stage, setStage] = useState<PipelineStage>('All');
  const [exportFormat, setExportFormat] = useState<'CSV' | 'PDF' | 'Excel'>('CSV');

  const filtered = stage === 'All' ? SAMPLE_DEALS : SAMPLE_DEALS.filter((d) => d.stage === stage);

  return (
    <div
      data-testid="demo-stratify"
      className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-lg)]"
    >
      {/* Executive Command Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2.5">
          <ProductEmblem kind="stratify" size="xs" />
          <span className="font-display font-semibold text-[var(--text-primary)]">
            Stratify · CRM & Pipeline Blueprint
          </span>
        </div>

        <div
          className="flex items-center gap-1.5 text-[11px]"
          role="group"
          aria-label="Simulated export format"
        >
          <span className="text-[var(--text-muted)]">Report export:</span>
          {(['CSV', 'PDF', 'Excel'] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              aria-pressed={exportFormat === fmt}
              onClick={() => setExportFormat(fmt)}
              className={cn(
                'rounded-md border px-2 py-0.5 font-medium transition-colors',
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

      <div className="space-y-5 p-5 sm:p-6">
        {/* Top Metrics + SVG Velocity Spline Overview */}
        <div className="grid items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:grid-cols-12">
          <div className="space-y-2 sm:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--product-stratify)]">
              Illustrative Pipeline Velocity
            </p>
            <p className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {filtered.length} Active {filtered.length === 1 ? 'Account' : 'Accounts'}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Selected export layout:{' '}
              <span className="font-semibold text-[var(--text-primary)]">{exportFormat}</span>{' '}
              summary (sample data)
            </p>
          </div>

          <div className="sm:col-span-7">
            <svg viewBox="0 0 360 82" className="h-20 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="stratifyArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--product-stratify)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--product-stratify)" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <line
                x1="12"
                y1="70"
                x2="348"
                y2="70"
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />
              <line
                x1="12"
                y1="42"
                x2="348"
                y2="42"
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line
                x1="12"
                y1="14"
                x2="348"
                y2="14"
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <path
                d="M18 66 C60 62, 74 54, 98 52 C136 48, 152 40, 178 38 C216 35, 232 28, 258 24 C296 18, 318 14, 338 12 L338 70 L18 70 Z"
                fill="url(#stratifyArea)"
              />
              <path
                d="M18 66 C60 62, 74 54, 98 52 C136 48, 152 40, 178 38 C216 35, 232 28, 258 24 C296 18, 318 14, 338 12"
                fill="none"
                stroke="var(--product-stratify)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {VELOCITY_POINTS.map((pt) => {
                const highlighted = stage === 'All' || stage === pt.stage;
                return (
                  <circle
                    key={pt.label}
                    cx={pt.x}
                    cy={pt.y}
                    r={highlighted ? 4 : 2.5}
                    fill={highlighted ? 'var(--product-stratify)' : 'var(--border-strong)'}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* Stage Filters */}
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
                  'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  active
                    ? 'border-[var(--product-stratify)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                <Filter className="h-3 w-3" aria-hidden="true" />
                <span>{item}</span>
              </button>
            );
          })}
        </div>

        {/* Hairline Account Ledger */}
        <div
          className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)]"
          aria-live="polite"
        >
          {filtered.map((deal) => (
            <div key={deal.id} className="space-y-2.5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {deal.account}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {deal.segment} · Contact: {deal.contact}
                  </p>
                </div>
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-0.5 text-[11px] font-medium text-[var(--product-stratify)]">
                  {deal.stage}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <PackageCheck
                      className="h-3.5 w-3.5 text-[var(--product-stratify)]"
                      aria-hidden="true"
                    />
                    {deal.orderStatus}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                    Email Synced
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-medium tabular-nums text-[var(--text-muted)]">
                    Readiness {deal.score}%
                  </span>
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[var(--surface-inset)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${deal.score}%`,
                        backgroundColor: 'var(--product-stratify)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
