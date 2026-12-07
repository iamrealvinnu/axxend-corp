import { getBasePath } from '@/config/site';
import type { NavItem } from '@/types/content';

export function isNavItemCurrent(
  item: NavItem,
  currentPathname: string,
  baseOverride?: string,
): boolean {
  if (!item.active) return false;

  const base = getBasePath(baseOverride);
  let strippedCurrent = currentPathname || '/';
  if (base !== '/') {
    const baseNoTrailing = base.slice(0, -1);
    if (strippedCurrent === baseNoTrailing || strippedCurrent === base) {
      strippedCurrent = '/';
    } else if (strippedCurrent.startsWith(base)) {
      strippedCurrent = `/${strippedCurrent.slice(base.length)}`;
    }
  }

  const normalizedCurrent =
    strippedCurrent === '/' ? '/' : strippedCurrent.replace(/\/+$/, '') + '/';
  const normalizedTarget = item.href === '/' ? '/' : item.href.replace(/\/+$/, '') + '/';
  return normalizedCurrent === normalizedTarget;
}
