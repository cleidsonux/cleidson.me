import type { ComponentType } from 'react';
import {
  House,
  Briefcase,
  Quotes,
  Flask,
  SunHorizon,
  Robot,
  type IconProps,
} from '@phosphor-icons/react';

export type NavItem = { path: string; labelKey: string; icon: ComponentType<IconProps> };

/** Each menu item is its own page. */
export const navItems: NavItem[] = [
  { path: '/', labelKey: 'nav.home', icon: House },
  { path: '/cases', labelKey: 'nav.cases', icon: Briefcase },
  { path: '/exploracoes', labelKey: 'nav.explore', icon: Flask },
  { path: '/time-de-ia', labelKey: 'nav.agents', icon: Robot },
  { path: '/recomendacoes', labelKey: 'nav.recomendacoes', icon: Quotes },
];

/** Shown apart from the main list, as a highlighted entry at the end of the menu. */
export const offscreenItem: NavItem = { path: '/fora-da-tela', labelKey: 'nav.offscreen', icon: SunHorizon };

export const caseItems = [
  { path: '/cases/repassa', nameKey: 'casename.repassa' },
  { path: '/cases/favoritas', nameKey: 'casename.favoritas' },
  { path: '/cases/pesquisa-contabil', nameKey: 'casename.contabil' },
  { path: '/cases/fozguide', nameKey: 'casename.fozguide' },
];

/** A menu item is active on its own path and, for non-root items, on any sub-path. */
export function isNavActive(itemPath: string, pathname: string) {
  if (itemPath === '/') return pathname === '/';
  return pathname === itemPath || pathname.startsWith(itemPath + '/');
}
