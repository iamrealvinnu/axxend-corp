import type {
  ClientLogo,
  ClientTestimonial,
  CompanyStat,
  HomePageContent,
  InsightPreview,
  NavigationConfig,
  OfficeLocation,
  ProductRecord,
  ProductsPageContent,
  ServiceDivision,
  SiteIdentity,
} from '@/types/content';

/**
 * CMS-agnostic content provider contract.
 * Future teams can replace the Astro collection implementation with WordPress, Directus,
 * or Sanity adapters without modifying UI components or page layouts.
 */
export interface ContentProvider {
  getSiteIdentity(): Promise<SiteIdentity>;
  getNavigation(): Promise<NavigationConfig>;
  getHomeContent(): Promise<HomePageContent>;
  getProductsPageContent(): Promise<ProductsPageContent>;
  getProducts(): Promise<ProductRecord[]>;
  getFeaturedProducts(): Promise<ProductRecord[]>;
  getServices(): Promise<ServiceDivision[]>;
  getClients(): Promise<ClientLogo[]>;
  getTestimonials(): Promise<ClientTestimonial[]>;
  getOffices(): Promise<OfficeLocation[]>;
  getInsights(): Promise<InsightPreview[]>;
  getStats(): Promise<CompanyStat[]>;
}
