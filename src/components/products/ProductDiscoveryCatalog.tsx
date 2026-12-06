import { ArrowUpRight, Maximize2, RotateCcw, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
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
  const [searchQuery, setSearchQuery] = useState('');
  const [spotlightSlug, setSpotlightSlug] = useState<string | null>(null);
  const [triggerElement, setTriggerElement] = useState<HTMLElement | null>(null);

  const { isLite, reducedMotion } = useAdaptiveTier();
  const disableMotion = isLite || reducedMotion;

  const categories = useMemo(() => deriveProductCategories(products), [products]);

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

  const filteredProducts = useMemo(
    () => filterProducts(products, activeCategory, searchQuery),
    [products, activeCategory, searchQuery],
  );

  const resetFilters = () => {
    setActiveCategory(ALL_CATEGORIES_FILTER);
    setSearchQuery('');
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <ContinuousTabs
          options={tabOptions}
          value={activeCategory}
          onChange={setActiveCategory}
          ariaLabel="Filter products by category"
          reducedMotion={disableMotion}
        />

        <div className="relative w-full shrink-0 lg:w-72">
          <label htmlFor="product-discovery-search" className="sr-only">
            Search products and capabilities
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            id="product-discovery-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            data-testid="product-search-input"
            className="h-11 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Live Result Counter */}
      <div
        className="flex items-center justify-between text-xs text-[var(--text-muted)]"
        aria-live="polite"
      >
        <span data-testid="product-count-status">
          Showing <strong className="text-[var(--text-primary)]">{filteredProducts.length}</strong>{' '}
          of {products.length} published products
          {activeCategory !== ALL_CATEGORIES_FILTER ? ` in ${activeCategory}` : ''}
        </span>
      </div>

      {/* Results Grid or Accessible Empty State */}
      {filteredProducts.length === 0 ? (
        <div
          role="status"
          data-testid="product-empty-state"
          className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-card)] p-10 text-center"
        >
          <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            {emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            {emptyDescription}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary-fill)] px-5 py-2.5 text-xs font-semibold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.article
                key={product.id}
                layout={!disableMotion}
                initial={disableMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={disableMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: disableMotion ? 0 : 0.24, ease: MOTION_EASING.precision }}
                data-testid={`product-card-${product.slug}`}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: `var(--product-${product.accentToken})` }}
                        aria-hidden="true"
                      />
                      {product.category}
                    </span>
                    <span className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                      {product.suiteGroup === 'flagship' ? 'Flagship' : 'Enterprise'}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    {product.name}
                  </h3>
                  <p
                    className="text-xs font-medium"
                    style={{ color: `var(--product-${product.accentToken})` }}
                  >
                    {product.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={(event) => {
                      setTriggerElement(event.currentTarget);
                      setSpotlightSlug(product.slug);
                    }}
                    data-testid={`catalog-spotlight-${product.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary-fill)] px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Launch Spotlight</span>
                  </button>

                  <a
                    href={`#${product.anchorId}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <span>Jump to Section</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Single Shared Accessible Product Spotlight Dialog */}
      <ProductSpotlightDialog
        products={products}
        activeSlug={spotlightSlug}
        triggerElement={triggerElement}
        onActiveSlugChange={setSpotlightSlug}
      />
    </div>
  );
}
