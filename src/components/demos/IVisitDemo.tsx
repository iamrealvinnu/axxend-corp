import { BellRing, Camera, CheckCircle2, ClipboardCheck, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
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
    passHeadline: 'Lobby Kiosk Intake',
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
    passHeadline: 'Biometric & ID Matched',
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
    passHeadline: 'SMS & Email Dispatched',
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
    passHeadline: 'Active Floor Roster',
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
      className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-lg)]"
    >
      {/* Reception Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2.5">
          <ProductEmblem kind="ivisit" size="xs" />
          <span className="font-display font-semibold text-[var(--text-primary)]">
            iVisit · Reception Access Blueprint
          </span>
        </div>
        <span className="text-[11px] font-medium text-[var(--text-muted)]">
          Simulated Flow · No Camera Access
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Left: Interactive Workflow & Key-Value Roster */}
        <div className="space-y-5 lg:col-span-7">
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
                    'flex flex-col items-start gap-1 rounded-xl border p-2.5 text-left text-xs transition-colors',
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

          <div
            aria-live="polite"
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-[var(--product-ivisit)]" aria-hidden="true" />
                <h4 className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                  {current.title}
                </h4>
              </div>
              <span className="rounded-full border border-[var(--product-ivisit)] bg-[var(--bg-secondary)] px-3 py-0.5 text-[11px] font-semibold text-[var(--product-ivisit)]">
                {current.stateBadge}
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {current.summary}
            </p>

            <dl className="mt-4 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {current.telemetry.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)]">
                    {row.label}
                  </dt>
                  <dd className="text-xs font-medium text-[var(--text-primary)] sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] disabled:opacity-40"
              >
                Previous Stage
              </button>
              <button
                type="button"
                onClick={() => setStepIdx((i) => (i + 1) % STEPS.length)}
                className="rounded-full bg-[var(--accent-primary-fill)] px-4.5 py-2 text-xs font-semibold text-[var(--text-on-accent)] transition-transform hover:-translate-y-0.5"
              >
                {stepIdx === STEPS.length - 1 ? 'Restart Simulation' : 'Advance Visitor Flow'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Tactile Live Digital Visitor Pass Preview */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--text-muted)]">
                  Digital Visitor Pass
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-[var(--text-primary)]">
                  {current.passHeadline}
                </p>
              </div>
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[10px] font-semibold text-[var(--product-ivisit)]">
                IV-SAMPLE-0942
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-display text-base font-semibold text-[var(--text-primary)]">
                KB
                {stepIdx >= 1 && (
                  <span
                    className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--product-ivisit)] text-[var(--bg-primary)]"
                    title="Simulated verification confirmed"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                  Kwame Boateng
                </p>
                <p className="text-xs text-[var(--text-muted)]">Fictional Enterprise Guest</p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--product-ivisit)]">
                  Host: Akosua Mensah
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">Facility Zone</span>
                <span className="font-medium text-[var(--text-primary)]">Executive Suite · L3</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">Check-In Mode</span>
                <span className="font-medium text-[var(--text-primary)]">Private Tablet Kiosk</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">Privacy Shield</span>
                <span className="font-medium text-[var(--accent-secondary-text)]">Active</span>
              </div>
            </div>
          </div>

          {/* Geometric Access Token & Status Progress */}
          <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1 text-[11px]">
                <p className="font-medium text-[var(--text-secondary)]">Security Clearance</p>
                <p className="font-semibold text-[var(--text-primary)]">
                  Stage {current.stepNum} of 04 · Lobby & Escort
                </p>
              </div>
              {/* Conceptual QR Verification Matrix SVG */}
              <svg
                viewBox="0 0 36 36"
                className="h-11 w-11 shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-1.5"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="10"
                  height="10"
                  rx="1.5"
                  stroke="var(--product-ivisit)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <rect x="5" y="5" width="4" height="4" fill="var(--product-ivisit)" />
                <rect
                  x="24"
                  y="2"
                  width="10"
                  height="10"
                  rx="1.5"
                  stroke="var(--product-ivisit)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <rect x="27" y="5" width="4" height="4" fill="var(--product-ivisit)" />
                <rect
                  x="2"
                  y="24"
                  width="10"
                  height="10"
                  rx="1.5"
                  stroke="var(--product-ivisit)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <rect x="5" y="27" width="4" height="4" fill="var(--product-ivisit)" />
                <rect
                  x="16"
                  y="6"
                  width="4"
                  height="4"
                  fill="var(--text-primary)"
                  fillOpacity="0.7"
                />
                <rect x="16" y="16" width="4" height="4" fill="var(--product-ivisit)" />
                <rect
                  x="24"
                  y="16"
                  width="4"
                  height="4"
                  fill="var(--text-primary)"
                  fillOpacity="0.6"
                />
                <rect
                  x="16"
                  y="24"
                  width="6"
                  height="4"
                  fill="var(--text-primary)"
                  fillOpacity="0.7"
                />
                <rect
                  x="26"
                  y="26"
                  width="8"
                  height="8"
                  rx="1"
                  fill="var(--product-ivisit)"
                  fillOpacity={stepIdx >= 1 ? 0.9 : 0.3}
                />
              </svg>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${((stepIdx + 1) / STEPS.length) * 100}%`,
                  backgroundColor: 'var(--product-ivisit)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
