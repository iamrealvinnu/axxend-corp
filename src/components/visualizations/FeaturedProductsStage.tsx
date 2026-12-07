import { ArrowRight, Activity, ShieldCheck, BarChart3, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import type { ProductRecord } from '@/types/content';
import { cn } from '@/lib/utils';

interface FeaturedProductsStageProps {
  flagshipProducts: ProductRecord[];
  enterpriseApps: ProductRecord[];
}

interface StageEntry {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
  accentCssVar: string;
  previewKind: 'healthneutron' | 'ivisit' | 'stratify' | 'enterprise';
}

export function FeaturedProductsStage({
  flagshipProducts,
  enterpriseApps,
}: FeaturedProductsStageProps) {
  const { isLite, reducedMotion } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion;

  const stages: StageEntry[] = [
    ...flagshipProducts.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      tagline: product.tagline,
      description: product.shortDescription,
      highlights: product.features.slice(0, 3),
      href: `/products/#${product.anchorId}`,
      ctaLabel: `Explore ${product.name}`,
      accentCssVar: `var(--product-${product.accentToken})`,
      previewKind: product.accentToken,
    })),
    {
      id: 'enterprise-applications',
      name: 'Enterprise Applications',
      category: '6 Modular Operations Apps',
      tagline: 'Operational velocity with audit-ready governance.',
      description:
        'A cohesive suite covering Claims App, Mail to SMS Solution, Leave Management System, Memo App, Procurement Request App, and Virtual Career Fair Solution.',
      highlights: enterpriseApps.map((app) => app.name).slice(0, 4),
      href: '/products/#enterprise-applications',
      ctaLabel: 'Explore Enterprise Suite',
      accentCssVar: 'var(--product-enterprise)',
      previewKind: 'enterprise',
    },
  ];

  const [selectedId, setSelectedId] = useState<string>(stages[0]?.id ?? 'healthneutron');
  const current = stages.find((s) => s.id === selectedId) ?? stages[0];
  if (!current) return null;

  return (
    <div className="space-y-8">
      {/* Selector Rail */}
      <div
        role="tablist"
        aria-label="Featured Axxend product platforms"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stages.map((stage, idx) => {
          const isActive = stage.id === current.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(stage.id)}
              className={cn(
                'group relative rounded-2xl border p-4 text-left transition-colors',
                isActive
                  ? 'border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-[var(--shadow-sm)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--border-strong)]',
              )}
            >
              <div className="flex items-center justify-between text-xs font-display tabular-nums text-[var(--text-muted)]">
                <ProductEmblem
                  kind={stage.previewKind}
                  size="sm"
                  accentVar={isActive ? stage.accentCssVar : 'var(--text-muted)'}
                />
                <span className="inline-flex items-center gap-1.5">
                  <span>0{idx + 1}</span>
                  <span
                    className="h-2 w-2 rounded-full transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: isActive ? stage.accentCssVar : 'var(--border-strong)',
                    }}
                    aria-hidden="true"
                  />
                </span>
              </div>
              <p className="mt-2 font-display text-base font-semibold text-[var(--text-primary)]">
                {stage.name}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{stage.category}</p>
            </button>
          );
        })}
      </div>

      {/* Adaptive Product Environment Stage */}
      <div
        className="relative overflow-hidden rounded-3xl border bg-[var(--surface-elevated)] p-6 sm:p-10"
        style={{ borderColor: current.accentCssVar }}
      >
        {!isLite && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl transition-colors duration-500"
            style={{ backgroundColor: current.accentCssVar }}
          />
        )}

        <AnimatePresence mode={disableMotion ? undefined : 'wait'}>
          <motion.div
            key={current.id}
            initial={disableMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={disableMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: disableMotion ? 0 : 0.28, ease: MOTION_EASING.precision }}
            className="relative z-10 grid items-center gap-8 lg:grid-cols-12"
          >
            {/* Left Copy & Highlights */}
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: current.accentCssVar }}
                  aria-hidden="true"
                />
                <span>{current.category}</span>
              </div>

              <div>
                <h3 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                  {current.name}
                </h3>
                <p
                  className="mt-1 font-display text-base font-medium"
                  style={{ color: current.accentCssVar }}
                >
                  {current.tagline}
                </p>
              </div>

              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {current.description}
              </p>

              <ul className="space-y-2 border-t border-[var(--border-subtle)] pt-4">
                {current.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: current.accentCssVar }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href={current.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary-fill)] px-6 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition-transform hover:-translate-y-0.5"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Synchronized Product Stage Blueprint */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-[var(--shadow-md)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-3 text-xs text-[var(--text-muted)]">
                  <div className="flex items-center gap-2">
                    <ProductEmblem
                      kind={current.previewKind}
                      size="xs"
                      accentVar={current.accentCssVar}
                    />
                    <span className="font-medium text-[var(--text-secondary)]">
                      Conceptual Product Blueprint
                    </span>
                  </div>
                  <span className="font-semibold" style={{ color: current.accentCssVar }}>
                    {current.name}
                  </span>
                </div>

                <div className="p-5">
                  {current.previewKind === 'healthneutron' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5">
                        <div className="flex items-center gap-3">
                          <Activity
                            className="h-5 w-5 text-[var(--product-healthneutron)]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">
                              Virtual Consultation Channel
                            </p>
                            <p className="text-[11px] text-[var(--text-muted)]">
                              Video & encrypted chat ready · Sample Link
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--product-healthneutron)]">
                          Sample Flow
                        </span>
                      </div>

                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3">
                        <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                          <span>Biomarker & Vitals Continuity</span>
                          <span className="font-semibold text-[var(--product-healthneutron)]">
                            Synced
                          </span>
                        </div>
                        <svg viewBox="0 0 240 42" className="mt-1.5 h-10 w-full" aria-hidden="true">
                          <path
                            d="M4 28 C34 22, 54 12, 84 18 C114 24, 138 10, 168 15 C196 20, 218 12, 236 14"
                            fill="none"
                            stroke="var(--product-healthneutron)"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <circle cx="84" cy="18" r="2.8" fill="var(--product-healthneutron)" />
                          <circle cx="168" cy="15" r="2.8" fill="var(--product-healthneutron)" />
                          <circle cx="236" cy="14" r="3" fill="var(--product-healthneutron)" />
                        </svg>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3">
                          <p className="text-[11px] text-[var(--text-muted)]">Diagnostic Booking</p>
                          <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                            Digital Lab Results Synced
                          </p>
                        </div>
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3">
                          <p className="text-[11px] text-[var(--text-muted)]">E-Pharmacy</p>
                          <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                            Prescription Dispatch Tracked
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {current.previewKind === 'ivisit' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5">
                        <div className="flex items-center gap-3">
                          <ShieldCheck
                            className="h-5 w-5 text-[var(--product-ivisit)]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">
                              Front Desk Access Pass · IV-SAMPLE-0942
                            </p>
                            <p className="text-[11px] text-[var(--text-muted)]">
                              Digital check-in · Host alert · Occupancy roll call
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-[var(--product-ivisit)] px-2 py-0.5 text-[10px] font-semibold text-[var(--product-ivisit)]">
                          Active
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                        {['01 Check-In', '02 Host Alert', '03 Badge Active'].map((step, idx) => (
                          <div
                            key={step}
                            className={cn(
                              'rounded-lg border px-2 py-2.5 font-medium',
                              idx === 2
                                ? 'border-[var(--product-ivisit)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                                : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)]',
                            )}
                          >
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {current.previewKind === 'stratify' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5">
                        <div className="flex items-center gap-3">
                          <BarChart3
                            className="h-5 w-5 text-[var(--product-stratify)]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">
                              Unified CRM & Pipeline Hub
                            </p>
                            <p className="text-[11px] text-[var(--text-muted)]">
                              Contacts · Orders · Inventory · Exports
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3">
                        <svg viewBox="0 0 240 44" className="h-11 w-full" aria-hidden="true">
                          <path
                            d="M6 36 C48 34, 84 26, 122 22 C164 17, 198 11, 234 7"
                            fill="none"
                            stroke="var(--product-stratify)"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <circle cx="122" cy="22" r="3" fill="var(--product-stratify)" />
                          <circle cx="234" cy="7" r="3.2" fill="var(--product-stratify)" />
                        </svg>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {[78, 54, 91].map((pct, i) => (
                          <div
                            key={i}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5"
                          >
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${pct}%`, backgroundColor: current.accentCssVar }}
                              />
                            </div>
                            <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                              Stage {i + 1} Flow
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {current.previewKind === 'enterprise' && (
                    <div className="grid grid-cols-2 gap-2.5">
                      {enterpriseApps.map((app) => (
                        <div
                          key={app.id}
                          className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5"
                        >
                          <Layers
                            className="h-3.5 w-3.5 shrink-0 text-[var(--product-enterprise)]"
                            aria-hidden="true"
                          />
                          <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                            {app.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
