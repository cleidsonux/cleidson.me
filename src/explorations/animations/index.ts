import type { ComponentType } from 'react';
import { IntegrationsLens } from './IntegrationsLens';
import { AuroraLiquify, AuroraFooterFrame } from './AuroraLiquify';
import { ToolDrop } from './ToolDrop';
import { L } from '../../i18n/lang';

/**
 * Animation lab — motion found on the web, rebuilt in this codebase.
 * Add a new entry here (newest first) and it shows up in /exploracoes.
 * Its one-line description lives in translations as `lab.note.<slug>`.
 * `slug` also gives a bare capture route at /lab/<slug> (used for frame-by-frame checks).
 */
export type LabAnimation = {
  slug: string;
  title: string;
  /** Where the motion came from; omit for original pieces. */
  source?: { label: string; url: string };
  date: string;
  /** Interaction that plays it. */
  trigger: 'hover' | 'scroll' | 'click' | 'load' | 'loop';
  /** Size of the bare capture route. */
  shape: 'portrait' | 'square';
  Component: ComponentType;
  /** Optional: the reference's own framing, for /lab/<slug>?frame=ref comparisons. */
  RefFrame?: ComponentType;
};

export const LAB_SLUG = 'animacoes';

export const labAnimations: LabAnimation[] = [
  {
    slug: 'tool-drop',
    title: L('Ferramentas soltas', 'Loose tools'),
    source: { label: 'flora.so', url: 'https://flora.so/' },
    date: 'nov 2026',
    trigger: 'scroll',
    shape: 'square',
    Component: ToolDrop,
  },
  {
    slug: 'aurora-liquify',
    title: L('Aurora líquida', 'Liquid aurora'),
    source: { label: 'wonder.design', url: 'https://wonder.design/' },
    date: 'nov 2026',
    trigger: 'hover',
    shape: 'square',
    Component: AuroraLiquify,
    RefFrame: AuroraFooterFrame,
  },
  {
    slug: 'integrations-lens',
    title: L('Lente de integrações', 'Integrations lens'),
    source: { label: 'ramp.com', url: 'https://ramp.com/' },
    date: 'nov 2026',
    trigger: 'hover',
    shape: 'portrait',
    Component: IntegrationsLens,
  },
];
