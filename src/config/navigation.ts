import type { NavItem } from '@/types/content';

export function isNavItemCurrent(item: NavItem, currentPathname: string): boolean {
  if (!item.active) return false;
  const normalizedCurrent =
    currentPathname === '/' ? '/' : currentPathname.replace(/\/+$/, '') + '/';
  const normalizedTarget = item.href === '/' ? '/' : item.href.replace(/\/+$/, '') + '/';
  return normalizedCurrent === normalizedTarget;
}
