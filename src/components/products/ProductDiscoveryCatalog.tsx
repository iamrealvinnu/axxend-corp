import { ArrowDownRight, Maximize2, RotateCcw, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { ProductBrandMark } from '@/components/products/ProductBrandMark';
import { ProductSpotlightDialog } from '@/components/products/ProductSpotlightDialog';
import { ContinuousTabs } from '@/components/ui/ContinuousTabs';
import { useAdaptiveTier } from '@/hooks/useAdaptiveTier';
import { MOTION_EASING } from '@/lib/animation/tokens';
import {
  ALL_CATEGORIES_FILTER,
  deriveProductCategories,
  filterProducts,
} from '@/lib/content/catalog';
import type { ProductRecord } from '@/types/content';
import { cn } from '@/lib/utils';

interface ProductDiscoveryCatalogProps {
  products: ProductRecord[];
  emptyTitle: string;
  emptyDescription: string;
}

export function ProductDiscoveryCatalog({
  products,
  emptyTitle,
  emptyDescription,
}: ProductDiscoveryCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORIES_FILTER);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [spotlightSlug, setSpotlightSlug] = useState<string | null>(null);
  const [spotlightTrigger, setSpotlightTrigger] = useState<HTMLElement | null>(null);
  const { isLite, reducedMotion } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion;

  const categories = useMemo(() => deriveProductCategories(products), [products]);
  const filteredProducts = useMemo(
    () => filterProducts(products, activeCategory, searchQuery),
    [products, activeCategory, searchQuery],
  );

  const tabOptions = useMemo(
    () =>
      categories.map((cat) => ({
        id: cat,
        label: cat,
        count:
          cat === ALL_CATEGORIES_FILTER
            ? products.length
            : products.filter((p) => p.category === cat).length,
      })),
    [categories, products],
  );

  const hasActiveFilter = activeCategory !== ALL_CATEGORIES_FILTER || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setActiveCategory(ALL_CATEGORIES_FILTER);
    setSearchQuery('');
  };

  return (
    <div className="space-y-8">
      {/* Unboxed Open Filter Controls */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <ContinuousTabs
          ariaLabel="Filter products by category"
          options={tabOptions}
          value={activeCategory}
          onChange={setActiveCategory}
          reducedMotion={isLite || reducedMotion}
        />

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <label htmlFor="product-search-input" className="sr-only">
            Search Axxend products
          </label>
          <input
            id="product-search-input"
            data-testid="product-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full min-h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-2.5 pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Live Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <p
          aria-live="polite"
          data-testid="product-count-status"
          className="text-xs font-medium text-[var(--text-secondary)]"
        >
          Showing{' '}
          <span className="font-semibold text-[var(--text-primary)]">
            {filteredProducts.length}
          </span>{' '}
          of <span className="font-semibold text-[var(--text-primary)]">{products.length}</span>{' '}
          products
        </p>

        {hasActiveFilter && filteredProducts.length > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary-text)] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Scannable, Breathable Directory Grid */}
      {filteredProducts.length === 0 ? (
        <div
          data-testid="product-empty-state"
          className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-card)] p-12 text-center"
        >
          <p className="font-display text-xl font-semibold text-[var(--text-primary)]">
            {emptyTitle}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            {emptyDescription}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-90"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode={disableMotion ? undefined : 'popLayout'} initial={false}>
            {filteredProducts.map((product) => {
              const accentVar = `var(--product-${product.accentToken})`;
              const isFlagship = product.suiteGroup === 'flagship';
              return (
                <motion.article
                  key={product.id}
                  layout={!disableMotion}
                  initial={disableMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={disableMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: disableMotion ? 0 : 0.24, ease: MOTION_EASING.precision }}
                  data-testid={`product-card-${product.slug}`}
                  className={cn(
                    'group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors',
                    isFlagship
                      ? 'border-[var(--border-strong)] bg-[var(--surface-elevated)] hover:border-[var(--accent-premium)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--border-strong)]',
                  )}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-0.5 opacity-80"
                    style={{ backgroundColor: accentVar }}
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <ProductBrandMark
                        name={product.name}
                        accentToken={product.accentToken}
                        logoIcon={product.logoIcon}
                        mode="icon"
                        accentVar={accentVar}
                      />
                      <span className="text-[11px] font-medium text-[var(--text-muted)]">
                        {isFlagship ? 'Flagship' : 'Enterprise'}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-medium" style={{ color: accentVar }}>
                      {product.category}
                    </p>
                    {product.logo ? (
                      <div className="mt-1.5">
                        <ProductBrandMark
                          name={product.name}
                          accentToken={product.accentToken}
                          logo={product.logo}
                          logoDark={product.logoDark}
                          mode="wordmark"
                          size="sm"
                          accentVar={accentVar}
                        />
                        <h3 className="sr-only">{product.name}</h3>
                      </div>
                    ) : (
                      <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                        {product.name}
                      </h3>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href={`#${product.anchorId}`}
                      className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary-text)]"
                    >
                      <span>View Section</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      data-testid={`catalog-spotlight-${product.slug}`}
                      onClick={(event) => {
                        setSpotlightTrigger(event.currentTarget);
                        setSpotlightSlug(product.slug);
                      }}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-premium)]"
                    >
                      <Maximize2
                        className="h-3 w-3 text-[var(--accent-premium-text)]"
                        aria-hidden="true"
                      />
                      <span>Spotlight</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <ProductSpotlightDialog
        products={products}
        activeSlug={spotlightSlug}
        triggerElement={spotlightTrigger}
        onActiveSlugChange={setSpotlightSlug}
      />
    </div>
  );
}
