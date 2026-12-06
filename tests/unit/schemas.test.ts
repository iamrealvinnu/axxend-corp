import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  clientLogoSchema,
  companyStatSchema,
  homePageContentSchema,
  insightPreviewSchema,
  navigationSchema,
  officeLocationSchema,
  productSchema,
  productsPageContentSchema,
  serviceDivisionSchema,
  siteIdentitySchema,
  testimonialSchema,
} from '@/lib/content/schemas';

const CONTENT_ROOT = path.resolve(process.cwd(), 'src/content');

function loadJsonDir(subdir: string) {
  const dir = path.join(CONTENT_ROOT, subdir);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .map((file) => ({
      file,
      data: JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')),
    }));
}

describe('Content collection Zod schemas', () => {
  it('validates all product JSON entries on disk', () => {
    const products = loadJsonDir('products');
    expect(products.length).toBeGreaterThanOrEqual(9);
    for (const item of products) {
      expect(() => productSchema.parse(item.data)).not.toThrow();
    }
  });

  it('validates site identity, navigation, home, and products page JSON entries', () => {
    const identity = JSON.parse(
      fs.readFileSync(path.join(CONTENT_ROOT, 'site/identity.json'), 'utf8'),
    );
    const nav = JSON.parse(
      fs.readFileSync(path.join(CONTENT_ROOT, 'site/navigation.json'), 'utf8'),
    );
    const home = JSON.parse(fs.readFileSync(path.join(CONTENT_ROOT, 'home/home.json'), 'utf8'));
    const productsPage = JSON.parse(
      fs.readFileSync(path.join(CONTENT_ROOT, 'home/products-page.json'), 'utf8'),
    );

    expect(() => siteIdentitySchema.parse(identity)).not.toThrow();
    expect(() => navigationSchema.parse(nav)).not.toThrow();
    expect(() => homePageContentSchema.parse(home)).not.toThrow();
    expect(() => productsPageContentSchema.parse(productsPage)).not.toThrow();

    // Verify Phase 1 route scope constraint in navigation data
    const activeNavIds = nav.primary
      .filter((i: { active: boolean }) => i.active)
      .map((i: { id: string }) => i.id);
    expect(activeNavIds).toEqual(['home', 'products']);
  });

  it('validates services, clients, testimonials, offices, insights, and stats entries', () => {
    for (const item of loadJsonDir('services')) {
      expect(() => serviceDivisionSchema.parse(item.data)).not.toThrow();
    }
    for (const item of loadJsonDir('clients')) {
      expect(() => clientLogoSchema.parse(item.data)).not.toThrow();
    }
    for (const item of loadJsonDir('testimonials')) {
      expect(() => testimonialSchema.parse(item.data)).not.toThrow();
    }
    for (const item of loadJsonDir('offices')) {
      expect(() => officeLocationSchema.parse(item.data)).not.toThrow();
    }
    for (const item of loadJsonDir('insights')) {
      expect(() => insightPreviewSchema.parse(item.data)).not.toThrow();
    }
    for (const item of loadJsonDir('stats')) {
      expect(() => companyStatSchema.parse(item.data)).not.toThrow();
    }
  });

  it('rejects unsafe HTML or script injection inside CMS fields', () => {
    const health = JSON.parse(
      fs.readFileSync(path.join(CONTENT_ROOT, 'products/healthneutron.json'), 'utf8'),
    );
    expect(() =>
      productSchema.parse({
        ...health,
        shortDescription: '<script>alert(1)</script> compromised text',
      }),
    ).toThrow();
    expect(() =>
      productSchema.parse({
        ...health,
        officialUrl: 'javascript:alert(1)',
      }),
    ).toThrow();
  });
});
