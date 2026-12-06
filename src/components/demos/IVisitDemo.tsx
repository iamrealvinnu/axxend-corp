import { BellRing, Camera, CheckCircle2, ClipboardCheck, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const STEPS = [
  {
    id: 'checkin',
    stepNum: '01',
    title: 'Digital Tablet Check-In',
    icon: ClipboardCheck,
    summary:
      'Guest enters visit details on a private front-desk tablet instead of a public paper logbook.',
    stateBadge: 'Awaiting Verification',
    telemetry: [
      { label: 'Sample Visitor', value: 'Kwame Boateng (Fictional Guest)' },
      { label: 'Visit Purpose', value: 'Enterprise Infrastructure Review' },
      { label: 'Host Assigned', value: 'Akosua Mensah · Engineering Lead' },
    ],
  },
  {
    id: 'verify',
    stepNum: '02',
    title: 'ID & Photo Verification',
    icon: Camera,
    summary:
      'Front-desk kiosk captures a visual badge profile and confirms compliance screening rules.',
    stateBadge: 'Identity Confirmed',
    telemetry: [
      { label: 'Visual Record', value: 'Sample Badge Portrait Captured (Simulated)' },
      { label: 'Privacy Shield', value: 'Prior visitor logs hidden from view' },
      { label: 'Badge Serial', value: 'IV-SAMPLE-0942' },
    ],
  },
  {
    id: 'notify',
    stepNum: '03',
    title: 'Instant Host Alert',
    icon: BellRing,
    summary: 'Host receives an automated SMS and email notification the moment check-in completes.',
    stateBadge: 'Host Notified',
    telemetry: [
      { label: 'Alert Channels', value: 'SMS + Email Dispatched Simultaneously' },
      { label: 'Reception Status', value: 'Host Acknowledged · Lobby Escort Ready' },
      { label: 'Lobby Wait', value: 'Minimized via automated routing' },
    ],
  },
  {
    id: 'occupancy',
    stepNum: '04',
    title: 'Live Occupancy & Roll Call',
    icon: ShieldAlert,
    summary:
      'Security teams maintain a real-time digital roll call of active building visitors for safety audits.',
    stateBadge: 'Checked In · Tracked',
    telemetry: [
      { label: 'Building Roster', value: 'Live Signed-In Visitor Count Visible' },
      { label: 'Emergency Mode', value: 'One-click evacuation roll call list' },
      { label: 'Sign-Out Audit', value: 'Timestamped departure recorded' },
    ],
  },
];

export function IVisitDemo() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = STEPS[stepIdx] ?? STEPS[0]!;
  const Icon = current.icon;

  return (
    <div
      data-testid="demo-ivisit"
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 shadow-[var(--shadow-md)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3 text-xs">
        <span className="font-semibold text-[var(--product-ivisit)]">
          iVisit · Visitor Access Preview
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">
          Simulated Flow · No Camera Access
        </span>
      </div>

      {/* Interactive Stepper */}
      <div
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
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
                  ? 'border-[var(--product-ivisit)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--product-ivisit)]">
                {isCompleted && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                {step.stepNum}
              </span>
              <span className="font-medium leading-snug">{step.title}</span>
            </button>
          );
        })}
      </div>

      {/* Stage Simulation Panel */}
      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-[var(--product-ivisit)]" aria-hidden="true" />
            <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
              {current.title}
            </h4>
          </div>
          <span className="rounded-full border border-[var(--product-ivisit)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--product-ivisit)]">
            {current.stateBadge}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
          {current.summary}
        </p>

        <dl className="mt-4 grid gap-2 sm:grid-cols-3">
          {current.telemetry.map((row) => (
            <div
              key={row.label}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5"
            >
              <dt className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {row.label}
              </dt>
              <dd className="mt-1 text-xs font-medium text-[var(--text-primary)]">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] disabled:opacity-40"
          >
            Previous Stage
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((i) => (i + 1) % STEPS.length)}
            className="rounded-full bg-[var(--accent-primary-fill)] px-4 py-1.5 text-xs font-semibold text-white"
          >
            {stepIdx === STEPS.length - 1 ? 'Restart Simulation' : 'Advance Visitor Flow'}
          </button>
        </div>
      </div>
    </div>
  );
}
