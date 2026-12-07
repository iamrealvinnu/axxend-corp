import { describe, expect, it } from 'vitest';
import { isNavItemCurrent } from '@/config/navigation';
import { getBasePath, withBase } from '@/config/site';
import type { NavItem } from '@/types/content';

describe('Base path and subpath navigation helpers', () => {
  it('normalizes base paths consistently', () => {
    expect(getBasePath('/')).toBe('/');
    expect(getBasePath('/axxend-corp')).toBe('/axxend-corp/');
    expect(getBasePath('/axxend-corp/')).toBe('/axxend-corp/');
  });

  it('prefixes root-relative routes and assets while leaving anchors and external URLs intact', () => {
    expect(withBase('/', '/')).toBe('/');
    expect(withBase('/products/', '/')).toBe('/products/');
    expect(withBase('/', '/axxend-corp')).toBe('/axxend-corp/');
    expect(withBase('/products/', '/axxend-corp')).toBe('/axxend-corp/products/');
    expect(withBase('/products/#ivisit', '/axxend-corp')).toBe('/axxend-corp/products/#ivisit');
    expect(withBase('/images/clients/mtn-light.webp', '/axxend-corp')).toBe(
      '/axxend-corp/images/clients/mtn-light.webp',
    );
    expect(withBase('/axxend-corp/products/', '/axxend-corp')).toBe('/axxend-corp/products/');
    expect(withBase('#ecosystem', '/axxend-corp')).toBe('#ecosystem');
    expect(withBase('https://axxendcorp.com', '/axxend-corp')).toBe('https://axxendcorp.com');
  });

  it('matches active navigation items both at root and under a GitHub Pages subpath', () => {
    const homeItem: NavItem = { id: 'home', label: 'Home', href: '/', active: true };
    const productsItem: NavItem = {
      id: 'products',
      label: 'Products',
      href: '/products/',
      active: true,
    };
    const disabledItem: NavItem = {
      id: 'services',
      label: 'Our Services',
      href: '#phase-2-services',
      active: false,
    };

    expect(isNavItemCurrent(homeItem, '/', '/')).toBe(true);
    expect(isNavItemCurrent(productsItem, '/products/', '/')).toBe(true);
    expect(isNavItemCurrent(homeItem, '/axxend-corp/', '/axxend-corp')).toBe(true);
    expect(isNavItemCurrent(homeItem, '/axxend-corp', '/axxend-corp')).toBe(true);
    expect(isNavItemCurrent(productsItem, '/axxend-corp/products/', '/axxend-corp')).toBe(true);
    expect(isNavItemCurrent(homeItem, '/axxend-corp/products/', '/axxend-corp')).toBe(false);
    expect(isNavItemCurrent(disabledItem, '/axxend-corp/', '/axxend-corp')).toBe(false);
  });
});
