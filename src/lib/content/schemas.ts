import { z } from 'zod';

const UNSAFE_HTML_PATTERN =
  /<\s*(script|iframe|object|embed|style|link|meta|svg|form)\b|on\w+\s*=|javascript:/i;

/**
 * Prevents unrestricted HTML, executable scripts, or inline event handlers in CMS-editable fields.
 */
export const safeText = (min = 1, max = 1200) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((value) => !UNSAFE_HTML_PATTERN.test(value), {
      message: 'Content field must contain plain text only without HTML or script markup.',
    });

export const safeUrl = z
  .string()
  .trim()
  .refine(
    (value) =>
      value.startsWith('/') ||
      value.startsWith('#') ||
      value.startsWith('https://') ||
      value.startsWith('http://') ||
      value.startsWith('mailto:') ||
      value.startsWith('tel:'),
    { message: 'URL must be a safe relative path, anchor, http(s), mailto, or tel URI.' },
  )
  .refine((value) => !/javascript:|data:/i.test(value), {
    message: 'Unsafe URI scheme is not permitted.',
  });

export const productSchema = z.object({
  id: safeText(2, 64),
  slug: safeText(2, 64),
  name: safeText(2, 100),
  shortDescription: safeText(10, 260),
  longDescription: safeText(20, 1200),
  category: safeText(2, 60),
  tagline: safeText(4, 140),
  features: z.array(safeText(3, 180)).min(2).max(12),
  benefits: z.array(safeText(3, 220)).min(2).max(8),
  useCases: z.array(safeText(3, 220)).min(2).max(8),
  image: safeText(1, 240),
  imageAlt: safeText(4, 240),
  logo: safeText(1, 240).optional(),
  logoDark: safeText(1, 240).optional(),
  logoIcon: safeText(1, 240).optional(),
  accentToken: z.enum(['healthneutron', 'ivisit', 'stratify', 'enterprise']),
  featured: z.boolean(),
  displayOrder: z.number().int().min(1).max(999),
  status: z.enum(['published', 'draft']),
  demoTemplate: z.enum([
    'healthneutron',
    'ivisit',
    'stratify',
    'claims',
    'mail-to-sms',
    'leave-management',
    'memo',
    'procurement',
    'career-fair',
    'generic',
  ]),
  suiteGroup: z.enum(['flagship', 'enterprise-suite']),
  anchorId: safeText(2, 80),
  seo: z.object({
    title: safeText(5, 120),
    description: safeText(15, 280),
  }),
  officialUrl: safeUrl,
  externalProductUrl: safeUrl.optional(),
});

export const siteIdentitySchema = z.object({
  brandName: safeText(2, 80),
  legalName: safeText(2, 120),
  internalDirection: safeText(2, 120),
  tagline: safeText(4, 160),
  description: safeText(20, 400),
  defaultTitle: safeText(5, 140),
  email: z.string().email(),
  phone: safeText(6, 40),
  whatsappUrl: safeUrl,
  copyrightYear: z.number().int().min(2024).max(2040),
  certification: z.object({
    name: safeText(4, 100),
    issuer: safeText(2, 80),
    badgePath: safeText(2, 200),
    badgeAlt: safeText(4, 200),
  }),
  socials: z
    .array(
      z.object({
        platform: safeText(2, 40),
        label: safeText(2, 80),
        url: safeUrl,
      }),
    )
    .min(1),
  seo: z.object({
    siteUrl: safeUrl,
    ogImage: safeText(2, 200),
    twitterHandle: safeText(2, 60),
  }),
});

export const navigationSchema = z.object({
  primary: z
    .array(
      z.object({
        id: safeText(1, 40),
        label: safeText(2, 40),
        href: safeUrl,
        active: z.boolean(),
        phaseNote: safeText(2, 120).optional(),
      }),
    )
    .min(2),
  footerSections: z.array(
    z.object({
      title: safeText(2, 60),
      items: z.array(
        z.object({
          label: safeText(2, 80),
          href: safeUrl,
          active: z.boolean(),
        }),
      ),
    }),
  ),
  legalItems: z.array(
    z.object({
      label: safeText(2, 80),
      href: safeUrl,
      active: z.boolean(),
    }),
  ),
});

export const serviceDivisionSchema = z.object({
  id: safeText(2, 64),
  divisionCode: z.enum(['A', 'B']),
  title: safeText(4, 120),
  subtitle: safeText(4, 160),
  summary: safeText(10, 400),
  accentToken: z.enum(['primary', 'secondary']),
  displayOrder: z.number().int().min(1),
  services: z
    .array(
      z.object({
        id: safeText(2, 64),
        title: safeText(4, 100),
        description: safeText(10, 400),
        highlights: z.array(safeText(3, 140)).min(2).max(6),
        illustrationKey: z.enum([
          'modular-build',
          'ai-signals',
          'strategy-roadmap',
          'microsoft-cloud',
          'adobe-esign',
          'managed-nodes',
        ]),
      }),
    )
    .min(1),
});

export const clientLogoSchema = z.object({
  id: safeText(2, 64),
  name: safeText(2, 100),
  sector: safeText(2, 80),
  logoPath: safeText(2, 200),
  logoDarkPath: safeText(2, 200).optional(),
  alt: safeText(4, 200),
  displayOrder: z.number().int().min(1),
});

export const testimonialSchema = z.object({
  id: safeText(2, 64),
  author: safeText(2, 100),
  role: safeText(2, 160),
  organization: safeText(2, 140),
  quote: safeText(15, 700),
  logoPath: safeText(2, 200).optional(),
  logoDarkPath: safeText(2, 200).optional(),
  logoAlt: safeText(4, 200).optional(),
  displayOrder: z.number().int().min(1),
});

export const officeLocationSchema = z.object({
  id: safeText(2, 64),
  city: safeText(2, 80),
  country: safeText(2, 80),
  regionLabel: safeText(2, 80),
  role: safeText(2, 80),
  address: safeText(5, 240),
  phone: safeText(4, 60).optional(),
  email: z.string().email().optional(),
  coordinates: z.object({
    svgX: z.number(),
    svgY: z.number(),
    latitude: z.number(),
    longitude: z.number(),
  }),
  timezone: safeText(3, 60),
  displayOrder: z.number().int().min(1),
});

export const insightPreviewSchema = z.object({
  id: safeText(2, 64),
  title: safeText(5, 180),
  category: safeText(2, 80),
  publishedDate: safeText(4, 40),
  excerpt: safeText(15, 500),
  image: safeText(2, 200),
  imageAlt: safeText(4, 200),
  officialReferenceUrl: safeUrl,
  active: z.boolean(),
  displayOrder: z.number().int().min(1),
});

export const companyStatSchema = z.object({
  id: safeText(2, 64),
  value: safeText(1, 40),
  label: safeText(2, 80),
  detail: safeText(4, 200),
  displayOrder: z.number().int().min(1),
});

export const homePageContentSchema = z.object({
  hero: z.object({
    eyebrow: safeText(4, 120),
    headlineLine1: safeText(4, 120),
    headlineLine2: safeText(4, 120),
    supportingText: safeText(20, 420),
    primaryCtaLabel: safeText(2, 60),
    primaryCtaHref: safeUrl,
    secondaryCtaLabel: safeText(2, 60),
    secondaryCtaHref: safeUrl,
  }),
  trust: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    disclaimer: safeText(5, 240),
  }),
  identity: z.object({
    eyebrow: safeText(2, 80),
    headlineLine1: safeText(4, 120),
    headlineLine2: safeText(4, 120),
    narrative: safeText(20, 600),
    secondaryNarrative: safeText(20, 600),
  }),
  ecosystem: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    description: safeText(15, 360),
    nodes: z
      .array(
        z.object({
          id: safeText(2, 64),
          title: safeText(3, 80),
          shortLabel: safeText(2, 40),
          summary: safeText(15, 360),
          capabilities: z.array(safeText(3, 120)).min(2).max(6),
          connectedIds: z.array(safeText(2, 64)).min(1),
          corePhase: z.enum([
            'ai',
            'engineering',
            'automation',
            'products',
            'infrastructure',
            'predictive',
          ]),
          coordinates: z.object({
            x: z.number().min(0).max(500),
            y: z.number().min(0).max(400),
          }),
        }),
      )
      .min(4),
  }),
  capabilities: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    description: safeText(15, 360),
  }),
  featuredProducts: z.object({
    eyebrow: safeText(2, 80),
    headlineLine1: safeText(4, 120),
    headlineLine2: safeText(4, 120),
    description: safeText(15, 360),
  }),
  whyAxxend: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    pillars: z
      .array(
        z.object({
          index: safeText(1, 10),
          title: safeText(4, 100),
          summary: safeText(10, 280),
          detail: safeText(10, 360),
        }),
      )
      .length(3),
  }),
  globalPresence: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    description: safeText(15, 360),
  }),
  insights: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    phaseNotice: safeText(5, 240),
  }),
  closing: z.object({
    eyebrow: safeText(2, 80),
    headline: safeText(4, 140),
    description: safeText(15, 360),
    inactiveCtaLabel: safeText(2, 60),
    inactiveNotice: safeText(5, 200),
  }),
  seo: z.object({
    title: safeText(5, 140),
    description: safeText(15, 280),
  }),
});

export const productsPageContentSchema = z.object({
  hero: z.object({
    eyebrow: safeText(4, 120),
    headlineLine1: safeText(4, 120),
    headlineLine2: safeText(4, 120),
    supportingText: safeText(15, 360),
  }),
  universe: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    description: safeText(15, 360),
  }),
  enterpriseSection: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    description: safeText(15, 360),
  }),
  discovery: z.object({
    eyebrow: safeText(2, 80),
    heading: safeText(4, 160),
    description: safeText(15, 360),
    emptyTitle: safeText(4, 120),
    emptyDescription: safeText(10, 260),
  }),
  closing: z.object({
    eyebrow: safeText(2, 80),
    headline: safeText(4, 140),
    description: safeText(15, 360),
    inactiveCtaLabel: safeText(2, 60),
    inactiveNotice: safeText(5, 200),
  }),
  seo: z.object({
    title: safeText(5, 140),
    description: safeText(15, 280),
  }),
});
