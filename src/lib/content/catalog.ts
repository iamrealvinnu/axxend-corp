import type { ProductRecord } from '@/types/content';

export const ALL_CATEGORIES_FILTER = 'All';

/**
 * Sorts published products deterministically by displayOrder then name.
 */
export function sortProductsForDisplay(products: ProductRecord[]): ProductRecord[] {
  return [...products].sort((a, b) => {
    if (a.displayOrder !== b.displayOrder) return a.displayOrder - b.displayOrder;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Dynamically extracts unique filter categories from structured product records.
 * Adding a product with a new category automatically generates its filter chip.
 */
export function deriveProductCategories(products: ProductRecord[]): string[] {
  const seen = new Set<string>();
  const ordered = sortProductsForDisplay(products);
  for (const product of ordered) {
    if (product.status === 'published' && product.category.trim()) {
      seen.add(product.category.trim());
    }
  }
  return [ALL_CATEGORIES_FILTER, ...Array.from(seen)];
}

/**
 * Filters published products by active category and optional keyword query.
 */
export function filterProducts(
  products: ProductRecord[],
  activeCategory: string,
  searchQuery: string,
): ProductRecord[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return sortProductsForDisplay(products).filter((product) => {
    if (product.status !== 'published') return false;
    const categoryMatch =
      activeCategory === ALL_CATEGORIES_FILTER || product.category === activeCategory;
    if (!categoryMatch) return false;
    if (!normalizedQuery) return true;

    const searchable = [
      product.name,
      product.tagline,
      product.category,
      product.shortDescription,
      product.longDescription,
      ...product.features,
      ...product.useCases,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}
