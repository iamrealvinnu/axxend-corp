import { Activity, FileText, FlaskConical, Pill, Video } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type ModuleId = 'consult' | 'labs' | 'records' | 'pharmacy';

const MODULES: Array<{
  id: ModuleId;
  label: string;
  icon: typeof Video;
  status: string;
  headline: string;
  items: Array<{ title: string; meta: string; badge: string }>;
}> = [
  {
    id: 'consult',
    label: 'Virtual Consultations',
    icon: Video,
    status: 'Sample Video & Chat Session',
    headline: 'Remote specialist connection without physical clinic queues',
    items: [
      {
        title: 'Sample Practitioner: Dr. Ama Serwah (General Medicine)',
        meta: 'Video + Encrypted Chat Channel',
        badge: 'Available',
      },
      {
        title: 'Follow-Up Notes & Summary Sync',
        meta: 'Automatically archived to Health Vault',
        badge: 'Synced',
      },
    ],
  },
  {
    id: 'labs',
    label: 'Diagnostics & Results',
    icon: FlaskConical,
    status: 'Sample Diagnostic Order',
    headline: 'Integrated lab bookings with direct digital report delivery',
    items: [
      {
        title: 'Sample Booking: Routine Wellness Panel #HN-204',
        meta: 'Partner Diagnostics Lab · Digital Pickup',
        badge: 'Ready',
      },
      {
        title: 'Digital PDF & Structured Biomarker View',
        meta: 'No physical paper pickup required',
        badge: 'Verified',
      },
    ],
  },
  {
    id: 'records',
    label: 'Health Vault & Vitals',
    icon: FileText,
    status: 'Encrypted Record Preview',
    headline: 'Centralized personal medical history and proactive monitoring',
    items: [
      {
        title: 'Blood Pressure Trend (Fictional Sample): 118 / 76 mmHg',
        meta: 'Automated daily threshold check',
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
    icon: Pill,
    status: 'Sample Fulfillment Flow',
    headline: 'Digital prescriptions linked to tracked medication dispatch',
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

export function HealthneutronDemo() {
  const [activeId, setActiveId] = useState<ModuleId>('consult');
  const active = MODULES.find((m) => m.id === activeId) ?? MODULES[0]!;

  return (
    <div
      data-testid="demo-healthneutron"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 shadow-[var(--shadow-md)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-[var(--product-healthneutron)]">
          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
          CONCEPTUAL INTERACTIVE BLUEPRINT · HEALTHNEUTRON
        </span>
        <span className="text-[var(--text-muted)]">Fictional Sample Data Only</span>
      </div>

      {/* Interactive Module Selector */}
      <div
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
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
                'flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left text-xs font-medium transition-colors',
                isSelected
                  ? 'border-[var(--product-healthneutron)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              <Icon className="h-4 w-4 text-[var(--product-healthneutron)]" aria-hidden="true" />
              <span>{mod.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Preview Panel */}
      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--product-healthneutron)]">
            {active.status}
          </p>
        </div>
        <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
          {active.headline}
        </p>

        <div className="mt-4 space-y-2.5">
          {active.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3"
            >
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{item.meta}</p>
              </div>
              <span className="rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--product-healthneutron)]">
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
