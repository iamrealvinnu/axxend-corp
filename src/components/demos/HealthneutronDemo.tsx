import { Activity, FileText, FlaskConical, Pill, Video } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import { cn } from '@/lib/utils';

type ModuleId = 'consult' | 'labs' | 'records' | 'pharmacy';

interface HealthModule {
  id: ModuleId;
  label: string;
  icon: typeof Video;
  status: string;
  headline: string;
  plainExplanation: string;
  sampleTitle: string;
  sampleMeta: string;
}

const MODULES: HealthModule[] = [
  {
    id: 'consult',
    label: 'Virtual Consultations',
    icon: Video,
    status: 'Sample Video Visit',
    headline: 'Speak with certified doctors without clinic waiting rooms',
    plainExplanation:
      'Patients join scheduled video or chat appointments remotely and receive follow-up notes straight inside their profile.',
    sampleTitle: 'Sample Practitioner: Dr. Ama Serwah (General Medicine)',
    sampleMeta: 'Video + encrypted chat session · Summary saved automatically',
  },
  {
    id: 'labs',
    label: 'Diagnostics & Results',
    icon: FlaskConical,
    status: 'Sample Lab Order',
    headline: 'Book lab tests online and review results digitally',
    plainExplanation:
      'Integrated diagnostic scheduling removes paper forms and manual return trips to pick up laboratory reports.',
    sampleTitle: 'Sample Booking: Routine Wellness Panel #HN-204',
    sampleMeta: 'Digital report ready in-app · Structured biomarker summary',
  },
  {
    id: 'records',
    label: 'Health Vault & Vitals',
    icon: FileText,
    status: 'Sample Record View',
    headline: 'Keep medical history and daily vitals organized securely',
    plainExplanation:
      'Patients maintain one portable health record tracking ongoing readings like blood pressure and glucose trends.',
    sampleTitle: 'Blood Pressure Trend (Fictional Sample): 118 / 76 mmHg',
    sampleMeta: 'Glucose check: 5.1 mmol/L · Longitudinal encrypted vault',
  },
  {
    id: 'pharmacy',
    label: 'E-Pharmacy & Delivery',
    icon: Pill,
    status: 'Sample Delivery Flow',
    headline: 'Turn digital prescriptions into tracked doorstep delivery',
    plainExplanation:
      'Prescriptions issued during a consultation connect straight to pharmacy fulfillment and delivery updates.',
    sampleTitle: 'Sample Prescription #RX-419',
    sampleMeta: 'Linked to consultation · Dispatch status: Out for Delivery',
  },
];

function SimpleModuleVisual({
  moduleId,
  disableMotion,
}: {
  moduleId: ModuleId;
  disableMotion: boolean;
}) {
  if (moduleId === 'consult') {
    const heights = [7, 15, 21, 11, 22, 16, 9, 17];
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-3.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--product-healthneutron)] bg-[var(--surface-elevated)] font-display text-xs font-semibold text-[var(--product-healthneutron)]">
            AS
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              Sample Consultation Room
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">Encrypted video &amp; chat ready</p>
          </div>
        </div>
        <svg viewBox="0 0 84 24" className="h-6 w-20 shrink-0" aria-hidden="true">
          {heights.map((h, i) => (
            <motion.rect
              key={i}
              x={i * 10 + 2}
              y={(24 - h) / 2}
              width="4"
              height={h}
              rx="2"
              fill="var(--product-healthneutron)"
              fillOpacity={i % 2 === 0 ? 0.9 : 0.45}
              animate={
                disableMotion
                  ? undefined
                  : {
                      scaleY: [1, 1.35, 0.8, 1],
                    }
              }
              transition={
                disableMotion
                  ? undefined
                  : {
                      duration: 1.6,
                      repeat: Infinity,
                      delay: i * 0.12,
                      ease: 'easeInOut',
                    }
              }
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (moduleId === 'records') {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
        <svg viewBox="0 0 280 44" className="h-10 w-full" aria-hidden="true">
          <motion.path
            d="M4 30 C44 24, 68 14, 106 20 C140 25, 174 12, 208 16 C236 20, 258 14, 276 16"
            fill="none"
            stroke="var(--product-healthneutron)"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={disableMotion ? false : { pathLength: 0.15, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: disableMotion ? 0 : 0.75, ease: MOTION_EASING.precision }}
          />
          <circle cx="106" cy="20" r="3" fill="var(--product-healthneutron)" />
          <circle cx="208" cy="16" r="3" fill="var(--product-healthneutron)" />
          <circle cx="276" cy="16" r="3.5" fill="var(--product-healthneutron)" />
        </svg>
      </div>
    );
  }

  if (moduleId === 'pharmacy') {
    return (
      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        {['01 Prescribed', '02 Packed', '03 En Route'].map((stage, idx) => (
          <div
            key={stage}
            className={cn(
              'rounded-lg border px-2 py-2 font-medium transition-colors',
              idx === 2
                ? 'border-[var(--product-healthneutron)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]',
            )}
          >
            {stage}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-center sm:gap-3 sm:p-3.5">
      {['General Panel', 'Blood Sugar', 'Lipid Profile'].map((test) => (
        <div key={test}>
          <p className="text-[11px] text-[var(--text-muted)]">{test}</p>
          <p className="mt-0.5 text-xs font-semibold text-[var(--product-healthneutron)]">
            Report Ready
          </p>
        </div>
      ))}
    </div>
  );
}

export function HealthneutronDemo() {
  const [activeId, setActiveId] = useState<ModuleId>('consult');
  const { isLite, reducedMotion } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion;
  const active = MODULES.find((m) => m.id === activeId) ?? MODULES[0]!;

  return (
    <div
      data-testid="demo-healthneutron"
      className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-md)]"
    >
      {/* Clean Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-xs sm:px-5">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[var(--text-primary)]">
          <ProductEmblem kind="healthneutron" size="xs" />
          Healthneutron · Care Flow
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          <Activity
            className="h-3.5 w-3.5 text-[var(--product-healthneutron)]"
            aria-hidden="true"
          />
          Sample Walkthrough
        </span>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Horizontal 4-Step Tabs */}
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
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
                  'relative flex flex-col items-start gap-2 rounded-xl border p-3 text-left text-xs font-medium transition-colors',
                  isSelected
                    ? 'border-[var(--product-healthneutron)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                <Icon className="h-4 w-4 text-[var(--product-healthneutron)]" aria-hidden="true" />
                <span className="leading-snug">{mod.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Single Clear Focused Canvas */}
        <div
          aria-live="polite"
          className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:p-6"
        >
          <AnimatePresence mode={disableMotion ? undefined : 'wait'}>
            <motion.div
              key={active.id}
              initial={disableMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={disableMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: disableMotion ? 0 : 0.24, ease: MOTION_EASING.precision }}
              className="space-y-5"
            >
              <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--product-healthneutron)]">
                  {active.status}
                </p>
                <h4 className="font-display text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
                  {active.headline}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {active.plainExplanation}
                </p>
              </div>

              <SimpleModuleVisual moduleId={active.id} disableMotion={disableMotion} />

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {active.sampleTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{active.sampleMeta}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
