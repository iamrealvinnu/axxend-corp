import * as Dialog from '@radix-ui/react-dialog';
import { CheckCircle2, ExternalLink, Sparkles, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ProductDemoRouter } from '@/components/demos/ProductDemoRouter';
import { ProductBrandMark } from '@/components/products/ProductBrandMark';
import type { ProductRecord } from '@/types/content';

export const OPEN_SPOTLIGHT_EVENT = 'axxend:open-spotlight';

export function dispatchOpenSpotlight(productSlug: string, triggerEl?: HTMLElement | null) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(OPEN_SPOTLIGHT_EVENT, { detail: { slug: productSlug, triggerEl } }),
  );
}

interface ProductSpotlightDialogProps {
  products: ProductRecord[];
  activeSlug: string | null;
  triggerElement?: HTMLElement | null;
  onActiveSlugChange: (slug: string | null) => void;
}

export function ProductSpotlightDialog({
  products,
  activeSlug,
  triggerElement,
  onActiveSlugChange,
}: ProductSpotlightDialogProps) {
  const openerRef = useRef<HTMLElement | null>(null);
  const selectedProduct = products.find((p) => p.slug === activeSlug) ?? null;
  const isOpen = Boolean(selectedProduct);

  useEffect(() => {
    if (triggerElement) {
      openerRef.current = triggerElement;
    } else if (isOpen && document.activeElement instanceof HTMLElement) {
      if (!document.activeElement.closest('[data-testid="product-spotlight-dialog"]')) {
        openerRef.current = document.activeElement;
      }
    }
  }, [isOpen, triggerElement]);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ slug?: string; triggerEl?: HTMLElement | null }>)
        .detail;
      if (detail?.slug && products.some((p) => p.slug === detail.slug)) {
        if (detail.triggerEl) {
          openerRef.current = detail.triggerEl;
        } else if (document.activeElement instanceof HTMLElement) {
          openerRef.current = document.activeElement;
        }
        onActiveSlugChange(detail.slug);
      }
    };
    window.addEventListener(OPEN_SPOTLIGHT_EVENT, handler);
    return () => window.removeEventListener(OPEN_SPOTLIGHT_EVENT, handler);
  }, [products, onActiveSlugChange]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      onActiveSlugChange(null);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[var(--z-drawer)] bg-black/75 backdrop-blur-xs" />
        <Dialog.Content
          data-testid="product-spotlight-dialog"
          onCloseAutoFocus={(event) => {
            if (openerRef.current && openerRef.current.isConnected) {
              event.preventDefault();
              const target = openerRef.current;
              setTimeout(() => {
                target.focus();
              }, 0);
            }
          }}
          className="fixed inset-2.5 z-[var(--z-modal)] mx-auto my-auto flex max-h-[92dvh] w-auto max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-[var(--shadow-lg)] focus:outline-none sm:inset-6 md:inset-8"
        >
          {selectedProduct && (
            <>
              {/* Dialog Header */}
              <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
                <div className="flex min-w-0 items-start gap-3.5">
                  <ProductBrandMark
                    name={selectedProduct.name}
                    accentToken={selectedProduct.accentToken}
                    logoIcon={selectedProduct.logoIcon}
                    mode="icon"
                    accentVar={`var(--product-${selectedProduct.accentToken})`}
                    className="mt-1 hidden sm:block"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[var(--accent-premium-text)]">
                        <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                        Product Spotlight
                      </span>
                      <span className="text-[var(--text-muted)]">· {selectedProduct.category}</span>
                    </div>
                    <Dialog.Title className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                      {selectedProduct.name}
                    </Dialog.Title>
                    <Dialog.Description className="mt-1 text-sm font-medium text-[var(--accent-primary-text)]">
                      {selectedProduct.tagline}
                    </Dialog.Description>
                  </div>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close product spotlight"
                    data-testid="close-spotlight"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              {/* Scrollable Exhibition Content */}
              <div className="min-w-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-4 sm:space-y-8 sm:p-6">
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  {selectedProduct.longDescription}
                </p>

                {/* Interactive Blueprint */}
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Interactive Conceptual Blueprint
                  </p>
                  <ProductDemoRouter product={selectedProduct} />
                </div>

                {/* Specs Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5">
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                      Core Capabilities
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {selectedProduct.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary-text)]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5">
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5">
                      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        Organizational Benefits
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {selectedProduct.benefits.map((b) => (
                          <li key={b} className="text-sm text-[var(--text-secondary)]">
                            • {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5">
                      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        Primary Use Cases
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {selectedProduct.useCases.map((u) => (
                          <li key={u} className="text-sm text-[var(--text-secondary)]">
                            • {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dialog Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProduct.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary-text)] underline-offset-4 hover:underline"
                  >
                    <span>Official Axxend Reference</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {selectedProduct.externalProductUrl && (
                    <a
                      href={selectedProduct.externalProductUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary-text)] underline-offset-4 hover:underline"
                    >
                      <span>Product Website</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <span
                  aria-disabled="true"
                  data-nav-inactive="true"
                  className="nav-item-inactive rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)]"
                >
                  Contact Sales (Phase 2)
                </span>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
