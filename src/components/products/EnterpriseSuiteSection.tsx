import { CheckCircle2, ChevronDown, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { EnterpriseAppDemo } from '@/components/demos/EnterpriseAppDemo';
import { dispatchOpenSpotlight } from '@/components/products/ProductSpotlightDialog';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import type { ProductRecord } from '@/types/content';
import { cn } from '@/lib/utils';

interface EnterpriseSuiteSectionProps {
  apps: ProductRecord[];
}

export function EnterpriseSuiteSection({ apps }: EnterpriseSuiteSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(apps[0]?.id ?? 'claims-app');
  const { isLite, reducedMotion } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion;

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      const match = apps.find((app) => app.anchorId === hash || app.slug === hash);
      if (match) {
        setExpandedId(match.id);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [apps]);

  return (
    <div className="space-y-4">
      {apps.map((app, index) => {
        const isExpanded = expandedId === app.id;
        return (
          <article
            key={app.id}
            id={app.anchorId}
            className={cn(
              'scroll-mt-24 overflow-hidden rounded-3xl border transition-colors',
              isExpanded
                ? 'border-[var(--accent-primary)] bg-[var(--surface-elevated)] shadow-[var(--shadow-sm)]'
                : 'border-[var(--border-subtle)] bg-[var(--surface-card)]',
            )}
          >
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-primary-text)]">
                    0{index + 1}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                    {app.category}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                  {app.name}
                </h3>
                <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
                  {app.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={(event) => dispatchOpenSpotlight(app.slug, event.currentTarget)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Spotlight</span>
                </button>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`panel-${app.id}`}
                  data-testid={`enterprise-toggle-${app.slug}`}
                  onClick={() => setExpandedId(isExpanded ? '' : app.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                    isExpanded
                      ? 'bg-[var(--accent-primary-fill)] text-white'
                      : 'border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]',
                  )}
                >
                  <span>{isExpanded ? 'Collapse Module' : 'Inspect Module'}</span>
                  <ChevronDown
                    className={cn('h-4 w-4 transition-transform', isExpanded && 'rotate-180')}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={`panel-${app.id}`}
                  initial={disableMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={disableMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: disableMotion ? 0 : 0.28, ease: MOTION_EASING.precision }}
                  className="overflow-hidden border-t border-[var(--border-subtle)]"
                >
                  <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-6">
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {app.longDescription}
                      </p>

                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          Core Features
                        </p>
                        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {app.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary-text)]"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          Business Use Cases
                        </p>
                        <ul className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                          {app.useCases.map((useCase) => (
                            <li key={useCase}>• {useCase}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <EnterpriseAppDemo template={app.demoTemplate} product={app} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
