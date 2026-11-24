import type { ComponentType } from 'react';
import {
  House,
  Briefcase,
  ChatCircleText,
  Quotes,
  EnvelopeSimple,
  type IconProps,
} from '@phosphor-icons/react';

export type NavItem = { path: string; labelKey: string; icon: ComponentType<IconProps> };

/** Each menu item is its own page. */
export const navItems: NavItem[] = [
  { path: '/', labelKey: 'nav.home', icon: House },
  { path: '/cases', labelKey: 'nav.cases', icon: Briefcase },
  { path: '/mentoria', labelKey: 'mentoring.label', icon: ChatCircleText },
  { path: '/recomendacoes', labelKey: 'nav.recomendacoes', icon: Quotes },
  { path: '/contato', labelKey: 'nav.contact', icon: EnvelopeSimple },
];

export const caseItems = [
  { path: '/cases/repassa', nameKey: 'casename.repassa' },
  { path: '/cases/favoritas', nameKey: 'casename.favoritas' },
  { path: '/cases/pesquisa-contabil', nameKey: 'casename.contabil' },
];

/**
 * The page you land on when you keep scrolling past the end of the current one.
 * Menu items follow the menu order; each case leads to the next case, and the
 * last case continues to the menu item after Cases.
 */
export function getNextPage(pathname: string): { path: string; labelKey: string } | null {
  const caseIdx = caseItems.findIndex((c) => c.path === pathname);
  if (caseIdx >= 0) {
    const nextCase = caseItems[caseIdx + 1];
    if (nextCase) return { path: nextCase.path, labelKey: nextCase.nameKey };
    pathname = '/cases';
  }
  const idx = navItems.findIndex((n) => n.path === pathname);
  const next = idx >= 0 ? navItems[idx + 1] : undefined;
  return next ? { path: next.path, labelKey: next.labelKey } : null;
}

/** A menu item is active on its own path and, for non-root items, on any sub-path. */
export function isNavActive(itemPath: string, pathname: string) {
  if (itemPath === '/') return pathname === '/';
  return pathname === itemPath || pathname.startsWith(itemPath + '/');
}
