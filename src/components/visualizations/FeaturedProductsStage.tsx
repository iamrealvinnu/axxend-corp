import { ArrowRight } from 'lucide-react';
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
  glimpse: string;
  href: string;
  ctaLabel: string;
  accentCssVar: string;
  previewKind: 'healthneutron' | 'ivisit' | 'stratify' | 'enterprise';
}

const PRODUCT_GLIMPSE_LINE: Record<string, string> = {
  healthneutron: 'Telehealth consultations, lab diagnostics, records & e-pharmacy unified.',
  ivisit: 'Paperless tablet reception, instant host alerts & live building safety logs.',
  stratify: 'Customer pipeline, inventory & order workflows in one executive workspace.',
};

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
      glimpse: PRODUCT_GLIMPSE_LINE[product.slug] ?? product.shortDescription,
      href: `/products/#${product.anchorId}`,
      ctaLabel: `Explore ${product.name}`,
      accentCssVar: `var(--product-${product.accentToken})`,
      previewKind: product.accentToken,
    })),
    {
      id: 'enterprise-applications',
      name: 'Enterprise Applications',
      category: `${enterpriseApps.length} Modular Operations Apps`,
      tagline: 'Operational velocity with audit-ready governance.',
      glimpse: `${enterpriseApps.length} streamlined internal workflow tools built for governance and speed.`,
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
                {current.glimpse}
              </p>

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

            {/* Right Minimal Product Glimpse Visual */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-[var(--shadow-md)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-3 text-xs text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text-secondary)]">Product Glimpse</span>
                  <span className="font-semibold" style={{ color: current.accentCssVar }}>
                    {current.category}
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center space-y-5 px-6 py-10 text-center">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-card)] shadow-[var(--shadow-sm)]">
                    <ProductEmblem
                      kind={current.previewKind}
                      size="lg"
                      accentVar={current.accentCssVar}
                    />
                  </div>
                  <div className="max-w-xs space-y-1.5">
                    <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {current.name}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      Full interactive flow and live sample data available inside the Products page.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
