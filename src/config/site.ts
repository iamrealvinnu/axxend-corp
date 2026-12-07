export const SITE_DEFAULTS = {
  brandName: 'Axxend Corporation',
  canonicalBase: 'https://axxendcorp.com',
  darkLogoPath: '/brand/axxend-logo-white.png',
  lightLogoPath: '/brand/axxend-logo-dark.png',
  markPath: '/brand/axxend-mark.png',
} as const;

/**
 * Returns the configured Astro base path normalized with a leading and trailing slash.
 */
export function getBasePath(baseOverride?: string): string {
  const raw = baseOverride ?? import.meta.env.BASE_URL ?? '/';
  if (!raw || raw === '/') return '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Prefixes root-relative routes and public asset paths with Astro's active BASE_URL
 * so builds work identically at `/` and under GitHub Pages subpaths (e.g. `/axxend-corp/`).
 */
export function withBase(path: string, baseOverride?: string): string {
  if (!path || !path.startsWith('/')) {
    return path;
  }

  const base = getBasePath(baseOverride);
  if (base === '/') {
    return path;
  }

  const baseNoTrailing = base.slice(0, -1);
  if (path === baseNoTrailing || path.startsWith(base)) {
    return path;
  }

  if (path === '/') {
    return base;
  }

  return `${base}${path.slice(1)}`;
}
