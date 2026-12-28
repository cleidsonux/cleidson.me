import { useRef, type CSSProperties } from 'react';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react';
import { useInView } from 'motion/react';
import { createPortal } from 'react-dom';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { after } from '../../site/reveal';
import { useT } from '../../i18n/LangContext';
import { NEW_TAB } from '../../site/content';
import { labAnimations, type LabAnimation } from './index';

/** Pontilhado da tela de captura. */
const stageSurface: CSSProperties = {
  backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(120 113 108 / 0.18) 1px, transparent 0)',
  backgroundSize: '16px 16px',
};

const LINK = 'inline-flex min-h-11 items-center gap-1 text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]';

function Piece({ item }: { item: LabAnimation }) {
  const { t } = useT();
  const { Component, slug, title, source, trigger } = item;
  const card = useRef<HTMLDivElement>(null);
  const middle = useInView(card, { margin: '-38% 0px -38% 0px' });
  return (
    <li id={slug} data-cena className="min-w-0">
      <div ref={card} data-in="foto" className="lb-card">
        <div data-color={middle} className="pr-tone absolute inset-0">
          <Component />
        </div>
      </div>
      <div data-in="texto" style={after(120)}>
      <h3 className="mt-4 text-[18px] font-medium leading-[1.35] tracking-[-0.02em]">{title}</h3>
      <p className="mt-2 max-w-[48ch] text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)]">{t(`lab.note.${slug}`)}</p>
      <p className="mt-1 flex flex-wrap items-center gap-x-5 text-[14px] text-[var(--muted)]">
        <span className={trigger === 'hover' ? 'lb-mouse' : undefined}>{t(`lab.trigger.${trigger}`)}</span>
        <Link to={`/lab/${slug}`} className={LINK}>
          {t('lab.open')}<span className="sr-only">: {title}</span>
        </Link>
        {source && (
          <a href={source.url} target="_blank" rel="noreferrer" className={LINK}>
            {t('lab.source')}: {source.label}
            <span className="sr-only">{NEW_TAB}</span>
            <ArrowUpRight aria-hidden />
          </a>
        )}
      </p>
      </div>
    </li>
  );
}

/** Animações reconstruídas, em cartões. Em preto e branco; a cor volta no destaque. */
export function AnimationLab() {
  return (
    <ul className="mt-8 grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {labAnimations.map((item) => <Piece key={item.slug} item={item} />)}
    </ul>
  );
}

/** Bare page rendering one animation at the reference size, for frame captures. */
export function LabCapture() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const item = labAnimations.find((a) => a.slug === slug);
  if (!item) return null;
  const { Component, RefFrame, shape } = item;

  // Reference framing: same box and position the original had in its 1440×900 capture.
  if (params.get('frame') === 'ref' && RefFrame) {
    return createPortal(
      <div className="fixed inset-0 z-50 bg-[#0a0a0a]">
        <div data-ref-frame className="absolute" style={{ left: -360, top: Number(params.get('top') ?? 596), width: 2160, height: 384 }}>
          <RefFrame />
        </div>
      </div>,
      document.body,
    );
  }
  const side = Number(params.get('size') ?? 526);
  const size = shape === 'square' ? { width: side, height: side } : { width: 421, height: 526 };
  // ?below=1: start below the fold so scroll-into-view triggers fire like on the reference page.
  if (params.get('below')) {
    return createPortal(
      <div className="absolute left-0 top-0 z-50 w-full bg-white" style={{ height: '300vh' }}>
        <div data-capture className="absolute left-1/2 -translate-x-1/2" style={{ top: '130vh', ...size }}>
          <Component />
        </div>
      </div>,
      document.body,
    );
  }
  return createPortal(
    <div className="fixed inset-0 z-50 grid place-items-center bg-stone-100" style={stageSurface}>
      <Link
        to={`/exploracoes#${item.slug}`}
        className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-stone-600 ring-1 ring-stone-200 hover:text-slate-900"
      >
        <ArrowLeft className="size-3.5" />
        {item.title}
      </Link>
      <div data-capture style={size}>
        <Component />
      </div>
    </div>,
    document.body,
  );
}
