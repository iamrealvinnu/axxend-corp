import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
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
} from './lib/content/schemas';

const site = defineCollection({
  loader: glob({ pattern: 'identity.json', base: './src/content/site' }),
  schema: siteIdentitySchema,
});

const navigation = defineCollection({
  loader: glob({ pattern: 'navigation.json', base: './src/content/site' }),
  schema: navigationSchema,
});

const home = defineCollection({
  loader: glob({ pattern: 'home.json', base: './src/content/home' }),
  schema: homePageContentSchema,
});

const productsPage = defineCollection({
  loader: glob({ pattern: 'products-page.json', base: './src/content/home' }),
  schema: productsPageContentSchema,
});

const products = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/products' }),
  schema: productSchema,
});

const services = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/services' }),
  schema: serviceDivisionSchema,
});

const clients = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/clients' }),
  schema: clientLogoSchema,
});

const testimonials = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/testimonials' }),
  schema: testimonialSchema,
});

const offices = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/offices' }),
  schema: officeLocationSchema,
});

const insights = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/insights' }),
  schema: insightPreviewSchema,
});

const stats = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/stats' }),
  schema: companyStatSchema,
});

export const collections = {
  site,
  navigation,
  home,
  productsPage,
  products,
  services,
  clients,
  testimonials,
  offices,
  insights,
  stats,
};
