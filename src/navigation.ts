import type { ComponentType } from 'react';
import {
  House,
  Sparkle,
  FileText,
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
  { path: '/habilidades', labelKey: 'nav.skills', icon: Sparkle },
  { path: '/processo', labelKey: 'nav.manifesto', icon: FileText },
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

/** A menu item is active on its own path and, for non-root items, on any sub-path. */
export function isNavActive(itemPath: string, pathname: string) {
  if (itemPath === '/') return pathname === '/';
  return pathname === itemPath || pathname.startsWith(itemPath + '/');
}
