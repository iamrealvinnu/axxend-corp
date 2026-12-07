export type ProductAccentToken = 'healthneutron' | 'ivisit' | 'stratify' | 'enterprise';

export type ProductDemoTemplate =
  | 'healthneutron'
  | 'ivisit'
  | 'stratify'
  | 'claims'
  | 'mail-to-sms'
  | 'leave-management'
  | 'memo'
  | 'procurement'
  | 'career-fair'
  | 'generic';

export type ProductStatus = 'published' | 'draft';
export type ProductSuiteGroup = 'flagship' | 'enterprise-suite';

export interface ProductRecord {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  tagline: string;
  features: string[];
  benefits: string[];
  useCases: string[];
  image: string;
  imageAlt: string;
  logo?: string;
  logoDark?: string;
  logoIcon?: string;
  accentToken: ProductAccentToken;
  featured: boolean;
  displayOrder: number;
  status: ProductStatus;
  demoTemplate: ProductDemoTemplate;
  suiteGroup: ProductSuiteGroup;
  anchorId: string;
  seo: {
    title: string;
    description: string;
  };
  officialUrl: string;
  externalProductUrl?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  active: boolean;
  phaseNote?: string;
}

export interface SiteIdentity {
  brandName: string;
  legalName: string;
  internalDirection: string;
  tagline: string;
  description: string;
  defaultTitle: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  copyrightYear: number;
  certification: {
    name: string;
    issuer: string;
    badgePath: string;
    badgeAlt: string;
  };
  socials: Array<{
    platform: string;
    label: string;
    url: string;
  }>;
  seo: {
    siteUrl: string;
    ogImage: string;
    twitterHandle: string;
  };
}

export interface NavigationConfig {
  primary: NavItem[];
  footerSections: Array<{
    title: string;
    items: Array<{
      label: string;
      href: string;
      active: boolean;
    }>;
  }>;
  legalItems: Array<{
    label: string;
    href: string;
    active: boolean;
  }>;
}

export interface ServiceDivision {
  id: string;
  divisionCode: 'A' | 'B';
  title: string;
  subtitle: string;
  summary: string;
  accentToken: 'primary' | 'secondary';
  displayOrder: number;
  services: Array<{
    id: string;
    title: string;
    description: string;
    highlights: string[];
    illustrationKey:
      | 'modular-build'
      | 'ai-signals'
      | 'strategy-roadmap'
      | 'microsoft-cloud'
      | 'adobe-esign'
      | 'managed-nodes';
  }>;
}

export interface ClientLogo {
  id: string;
  name: string;
  sector: string;
  logoPath: string;
  logoDarkPath?: string;
  alt: string;
  displayOrder: number;
}

export interface ClientTestimonial {
  id: string;
  author: string;
  role: string;
  organization: string;
  quote: string;
  logoPath?: string;
  logoDarkPath?: string;
  logoAlt?: string;
  displayOrder: number;
}

export interface OfficeLocation {
  id: string;
  city: string;
  country: string;
  regionLabel: string;
  role: string;
  address: string;
  phone?: string;
  email?: string;
  coordinates: {
    svgX: number;
    svgY: number;
    latitude: number;
    longitude: number;
  };
  timezone: string;
  displayOrder: number;
}

export interface InsightPreview {
  id: string;
  title: string;
  category: string;
  publishedDate: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  officialReferenceUrl: string;
  active: boolean;
  displayOrder: number;
}

export interface CompanyStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  displayOrder: number;
}

export interface ConstellationNode {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  capabilities: string[];
  connectedIds: string[];
  corePhase: 'ai' | 'engineering' | 'automation' | 'products' | 'infrastructure' | 'predictive';
  coordinates: {
    x: number;
    y: number;
  };
}

export interface HomePageContent {
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    supportingText: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  trust: {
    eyebrow: string;
    heading: string;
    disclaimer: string;
  };
  identity: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    narrative: string;
    secondaryNarrative: string;
  };
  ecosystem: {
    eyebrow: string;
    heading: string;
    description: string;
    nodes: ConstellationNode[];
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  featuredProducts: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    description: string;
  };
  whyAxxend: {
    eyebrow: string;
    heading: string;
    pillars: Array<{
      index: string;
      title: string;
      summary: string;
      detail: string;
    }>;
  };
  globalPresence: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  insights: {
    eyebrow: string;
    heading: string;
    phaseNotice: string;
  };
  closing: {
    eyebrow: string;
    headline: string;
    description: string;
    inactiveCtaLabel: string;
    inactiveNotice: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export interface ProductsPageContent {
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    supportingText: string;
  };
  universe: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  enterpriseSection: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  discovery: {
    eyebrow: string;
    heading: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  closing: {
    eyebrow: string;
    headline: string;
    description: string;
    inactiveCtaLabel: string;
    inactiveNotice: string;
  };
  seo: {
    title: string;
    description: string;
  };
}
