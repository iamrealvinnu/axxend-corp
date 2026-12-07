import { Activity, FileText, FlaskConical, Pill, Video } from 'lucide-react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
import { cn } from '@/lib/utils';

type ModuleId = 'consult' | 'labs' | 'records' | 'pharmacy';

interface HealthModule {
  id: ModuleId;
  label: string;
  shortTag: string;
  icon: typeof Video;
  status: string;
  headline: string;
  metricLabel: string;
  metricValue: string;
  items: Array<{ title: string; meta: string; badge: string }>;
}

const MODULES: HealthModule[] = [
  {
    id: 'consult',
    label: 'Virtual Consultations',
    shortTag: 'Video & Chat',
    icon: Video,
    status: 'Sample Video & Chat Session',
    headline: 'Remote specialist connection without physical clinic queues',
    metricLabel: 'Consultation Channel',
    metricValue: 'Encrypted WebRTC · Sample Link Ready',
    items: [
      {
        title: 'Sample Practitioner: Dr. Ama Serwah (General Medicine)',
        meta: 'Video + Encrypted Chat Channel · Fictional Session',
        badge: 'Available',
      },
      {
        title: 'Follow-Up Notes & Summary Sync',
        meta: 'Automatically archived to patient Health Vault',
        badge: 'Synced',
      },
    ],
  },
  {
    id: 'labs',
    label: 'Diagnostics & Results',
    shortTag: 'Digital Labs',
    icon: FlaskConical,
    status: 'Sample Diagnostic Order',
    headline: 'Integrated lab bookings with direct digital report delivery',
    metricLabel: 'Biomarker Reference',
    metricValue: '6 Panels Verified · Digital Report Ready',
    items: [
      {
        title: 'Sample Booking: Routine Wellness Panel #HN-204',
        meta: 'Partner Diagnostics Lab · Digital Pickup',
        badge: 'Ready',
      },
      {
        title: 'Digital PDF & Structured Biomarker View',
        meta: 'Eliminates manual clinic paper pickup',
        badge: 'Verified',
      },
    ],
  },
  {
    id: 'records',
    label: 'Health Vault & Vitals',
    shortTag: 'Longitudinal Record',
    icon: FileText,
    status: 'Encrypted Record Preview',
    headline: 'Centralized personal medical history and proactive monitoring',
    metricLabel: '7-Day Reading Trend',
    metricValue: '118 / 76 mmHg · Within Sample Baseline',
    items: [
      {
        title: 'Blood Pressure Trend (Fictional Sample): 118 / 76 mmHg',
        meta: 'Automated daily threshold review',
        badge: 'Normal',
      },
      {
        title: 'Glucose Check (Fictional Sample): 5.1 mmol/L',
        meta: 'Encrypted longitudinal vault entry',
        badge: 'Logged',
      },
    ],
  },
  {
    id: 'pharmacy',
    label: 'E-Pharmacy & Delivery',
    shortTag: 'Tracked Dispatch',
    icon: Pill,
    status: 'Sample Fulfillment Flow',
    headline: 'Digital prescriptions linked to tracked medication dispatch',
    metricLabel: 'Fulfillment Stage',
    metricValue: 'Stage 3 of 3 · Sample Courier En Route',
    items: [
      {
        title: 'Sample Prescription #RX-419',
        meta: 'Linked directly from virtual consultation',
        badge: 'Approved',
      },
      {
        title: 'Doorstep Delivery Tracking',
        meta: 'Fictional Dispatch Stage: Out for Delivery',
        badge: 'In Transit',
      },
    ],
  },
];

function HealthModuleVisual({ moduleId }: { moduleId: ModuleId }) {
  if (moduleId === 'consult') {
    return (
      <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--product-healthneutron)] bg-[var(--surface-elevated)] font-display text-xs font-semibold text-[var(--product-healthneutron)]">
            AS
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              Sample Care Room · Connected
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">End-to-end clinical channel</p>
          </div>
        </div>
        <svg viewBox="0 0 100 28" className="h-7 w-24 shrink-0" aria-hidden="true">
          {[8, 16, 22, 12, 24, 18, 10, 20, 14, 9].map((h, i) => (
            <rect
              key={i}
              x={i * 10 + 2}
              y={(28 - h) / 2}
              width="4"
              height={h}
              rx="2"
              fill="var(--product-healthneutron)"
              fillOpacity={i % 2 === 0 ? 0.9 : 0.45}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (moduleId === 'labs') {
    const markers = [
      { label: 'CBC', pct: 84 },
      { label: 'Lipid', pct: 72 },
      { label: 'HbA1c', pct: 91 },
    ];
    return (
      <div className="grid grid-cols-3 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
        {markers.map((marker) => (
          <div key={marker.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-[var(--text-secondary)]">{marker.label}</span>
              <span className="font-semibold text-[var(--product-healthneutron)]">Normal</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${marker.pct}%`,
                  backgroundColor: 'var(--product-healthneutron)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (moduleId === 'records') {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
        <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
          <span>Vitals Continuity Curve (Fictional Readings)</span>
          <span className="font-semibold text-[var(--product-healthneutron)]">Steady</span>
        </div>
        <svg viewBox="0 0 280 56" className="mt-2 h-12 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hnVitalsGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--product-healthneutron)" stopOpacity="0.26" />
              <stop offset="100%" stopColor="var(--product-healthneutron)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M4 38 C36 30, 56 18, 92 24 C124 29, 152 14, 186 20 C218 25, 244 16, 276 19 L276 52 L4 52 Z"
            fill="url(#hnVitalsGrad)"
          />
          <path
            d="M4 38 C36 30, 56 18, 92 24 C124 29, 152 14, 186 20 C218 25, 244 16, 276 19"
            fill="none"
            stroke="var(--product-healthneutron)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="92" cy="24" r="3" fill="var(--product-healthneutron)" />
          <circle cx="186" cy="20" r="3" fill="var(--product-healthneutron)" />
          <circle cx="276" cy="19" r="3.5" fill="var(--product-healthneutron)" />
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        {['01 Prescribed', '02 Dispensed', '03 En Route'].map((stage, idx) => (
          <div
            key={stage}
            className={cn(
              'rounded-lg border px-2 py-2 font-medium',
              idx === 2
                ? 'border-[var(--product-healthneutron)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)]',
            )}
          >
            {stage}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HealthneutronDemo() {
  const [activeId, setActiveId] = useState<ModuleId>('consult');
  const active = MODULES.find((m) => m.id === activeId) ?? MODULES[0]!;

  return (
    <div
      data-testid="demo-healthneutron"
      className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-lg)]"
    >
      {/* Clean Clinical Workspace Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2.5">
          <ProductEmblem kind="healthneutron" size="xs" />
          <span className="font-display font-semibold text-[var(--text-primary)]">
            Healthneutron · Digital Care Blueprint
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Activity
            className="h-3.5 w-3.5 text-[var(--product-healthneutron)]"
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            Conceptual Flow · Sample Data Only
          </span>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Left Navigation Rail / Tabs */}
        <div
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
          role="tablist"
          aria-label="Healthneutron capabilities"
        >
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            const isSelected = mod.id === active.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(mod.id)}
                className={cn(
                  'group relative flex items-center gap-3 overflow-hidden rounded-2xl border px-3.5 py-3 text-left transition-colors',
                  isSelected
                    ? 'border-[var(--product-healthneutron)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors',
                    isSelected
                      ? 'border-[var(--product-healthneutron)] bg-[var(--surface-elevated)] text-[var(--product-healthneutron)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)] group-hover:text-[var(--product-healthneutron)]',
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold sm:text-sm">
                    {mod.label}
                  </span>
                  <span className="block truncate text-[11px] text-[var(--text-muted)]">
                    {mod.shortTag}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Patient-Safe Live Stage */}
        <div
          aria-live="polite"
          className="flex flex-col justify-between space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 lg:col-span-8"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--product-healthneutron)]">
                {active.status}
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                {active.metricValue}
              </span>
            </div>

            <h4 className="font-display text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
              {active.headline}
            </h4>

            <HealthModuleVisual moduleId={active.id} />
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            {active.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-3 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{item.meta}</p>
                </div>
                <span className="shrink-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--product-healthneutron)]">
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
