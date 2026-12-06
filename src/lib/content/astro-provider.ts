import { getCollection, getEntry } from 'astro:content';
import type { ContentProvider } from './provider';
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
} from './schemas';
import { sortProductsForDisplay } from './catalog';

class AstroContentProvider implements ContentProvider {
  async getSiteIdentity() {
    const entry = await getEntry('site', 'identity');
    if (!entry)
      throw new Error('Missing site identity collection entry (src/content/site/identity.json)');
    return siteIdentitySchema.parse(entry.data);
  }

  async getNavigation() {
    const entry = await getEntry('navigation', 'navigation');
    if (!entry)
      throw new Error('Missing navigation collection entry (src/content/site/navigation.json)');
    return navigationSchema.parse(entry.data);
  }

  async getHomeContent() {
    const entry = await getEntry('home', 'home');
    if (!entry)
      throw new Error('Missing home content collection entry (src/content/home/home.json)');
    return homePageContentSchema.parse(entry.data);
  }

  async getProductsPageContent() {
    const entry = await getEntry('productsPage', 'products-page');
    if (!entry) {
      throw new Error('Missing products page content entry (src/content/home/products-page.json)');
    }
    return productsPageContentSchema.parse(entry.data);
  }

  async getProducts() {
    const entries = await getCollection('products');
    const parsed = entries
      .map((entry) => productSchema.parse(entry.data))
      .filter((product) => product.status === 'published');
    return sortProductsForDisplay(parsed);
  }

  async getFeaturedProducts() {
    const all = await this.getProducts();
    return all.filter((product) => product.featured);
  }

  async getServices() {
    const entries = await getCollection('services');
    return entries
      .map((entry) => serviceDivisionSchema.parse(entry.data))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  async getClients() {
    const entries = await getCollection('clients');
    return entries
      .map((entry) => clientLogoSchema.parse(entry.data))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  async getTestimonials() {
    const entries = await getCollection('testimonials');
    return entries
      .map((entry) => testimonialSchema.parse(entry.data))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  async getOffices() {
    const entries = await getCollection('offices');
    return entries
      .map((entry) => officeLocationSchema.parse(entry.data))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  async getInsights() {
    const entries = await getCollection('insights');
    return entries
      .map((entry) => insightPreviewSchema.parse(entry.data))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  async getStats() {
    const entries = await getCollection('stats');
    return entries
      .map((entry) => companyStatSchema.parse(entry.data))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }
}

export const contentProvider: ContentProvider = new AstroContentProvider();
