import { describe, expect, it } from 'vitest';
import {
  ALL_CATEGORIES_FILTER,
  deriveProductCategories,
  filterProducts,
  sortProductsForDisplay,
} from '@/lib/content/catalog';
import type { ProductRecord } from '@/types/content';

const makeProduct = (overrides: Partial<ProductRecord>): ProductRecord => ({
  id: 'sample-product',
  slug: 'sample-product',
  name: 'Sample Product',
  shortDescription: 'A structured enterprise workflow solution for testing.',
  longDescription: 'Longer validated description of the sample enterprise product.',
  category: 'Enterprise Operations',
  tagline: 'Built for workflows.',
  features: ['Audit trail', 'Role governance'],
  benefits: ['Faster execution', 'Unified visibility'],
  useCases: ['Department routing', 'Compliance review'],
  image: '/images/insights/scalable-it.webp',
  imageAlt: 'Sample product diagram',
  accentToken: 'enterprise',
  featured: false,
  displayOrder: 10,
  status: 'published',
  demoTemplate: 'generic',
  suiteGroup: 'enterprise-suite',
  anchorId: 'sample-product',
  seo: {
    title: 'Sample Product | Axxend',
    description: 'Sample structured product SEO description for unit testing.',
  },
  officialUrl: 'https://axxendcorp.com/enterprise-solutions/',
  ...overrides,
});

describe('Product catalog filtering and dynamic categorization', () => {
  const catalog: ProductRecord[] = [
    makeProduct({
      id: 'a',
      slug: 'a',
      name: 'Stratify',
      category: 'CRM and Analytics',
      displayOrder: 3,
    }),
    makeProduct({
      id: 'b',
      slug: 'b',
      name: 'Healthneutron',
      category: 'Healthcare',
      displayOrder: 1,
    }),
    makeProduct({
      id: 'c',
      slug: 'c',
      name: 'Draft Tool',
      category: 'Hidden Category',
      status: 'draft',
      displayOrder: 2,
    }),
    makeProduct({
      id: 'd',
      slug: 'd',
      name: 'New CMS Module',
      category: 'Security Telemetry',
      displayOrder: 4,
    }),
  ];

  it('sorts products by displayOrder then name', () => {
    const sorted = sortProductsForDisplay(catalog);
    expect(sorted.map((p) => p.name)).toEqual([
      'Healthneutron',
      'Draft Tool',
      'Stratify',
      'New CMS Module',
    ]);
  });

  it('derives categories dynamically from published products only', () => {
    const categories = deriveProductCategories(catalog);
    expect(categories).toEqual([
      ALL_CATEGORIES_FILTER,
      'Healthcare',
      'CRM and Analytics',
      'Security Telemetry',
    ]);
    expect(categories).not.toContain('Hidden Category');
  });

  it('filters accurately by category and search keyword', () => {
    expect(filterProducts(catalog, ALL_CATEGORIES_FILTER, '').length).toBe(3);
    expect(filterProducts(catalog, 'Security Telemetry', '').map((p) => p.name)).toEqual([
      'New CMS Module',
    ]);
    expect(filterProducts(catalog, ALL_CATEGORIES_FILTER, 'stratify').map((p) => p.name)).toEqual([
      'Stratify',
    ]);
    expect(filterProducts(catalog, 'Healthcare', 'nonexistent-query')).toEqual([]);
  });
});
