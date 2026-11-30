import {
  ArrowLeft,
  ArrowUpRight,
  ArrowsClockwise,
  ArrowsOut,
  Cursor,
  HandTap,
  Lightning,
  MouseScroll,
  Plus,
  type Icon,
} from '@phosphor-icons/react';
import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useT } from '../../i18n/LangContext';
import { labAnimations, LAB_SLUG, type LabAnimation } from './index';

const pad = (n: number) => String(n).padStart(2, '0');

const triggerIcon: Record<LabAnimation['trigger'], Icon> = {
  hover: Cursor,
  scroll: MouseScroll,
  click: HandTap,
  load: Lightning,
  loop: ArrowsClockwise,
};

/** Dotted "specimen" surface every piece sits on. */
const stageSurface: CSSProperties = {
  backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(120 113 108 / 0.18) 1px, transparent 0)',
  backgroundSize: '16px 16px',
};

/** Square stage; portrait pieces sit centered at full height so every row lines up. */
function Stage({ item, openLabel }: { item: LabAnimation; openLabel: string }) {
  const { Component, shape, slug } = item;
  return (
    <div
      className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-2xl bg-white p-[5%] ring-1 ring-inset ring-stone-200"
      style={stageSurface}
    >
      <div className={shape === 'square' ? 'size-full' : 'h-full aspect-[421/526]'}>
        <Component />
      </div>
      <Link
        to={`/lab/${slug}`}
        aria-label={openLabel}
        title={openLabel}
        className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 text-stone-500 ring-1 ring-stone-200 backdrop-blur transition-opacity hover:text-slate-900 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100"
      >
        <ArrowsOut weight="bold" className="size-3.5" />
      </Link>
    </div>
  );
}

/** Gallery of rebuilt animations, shown inside Explorations. */
export function AnimationLab() {
  const { t } = useT();
  return (
    <section className="min-w-0">
      <header className="max-w-[46rem]">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500">
          <span>{t('lab.label')}</span>
          <span className="text-stone-300">·</span>
          <span>
            {labAnimations.length} {t('lab.count')}
          </span>
        </div>
        <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02] text-slate-900 text-balance">
          {t('lab.title')}{' '}
          <span className="font-accent font-normal text-stone-500">{t('lab.accent')}</span>
        </h1>
        <p className="mt-8 text-xl text-slate-600 leading-relaxed">{t('lab.lede')}</p>
      </header>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
        {labAnimations.map((item, i) => {
          const { slug, title, source, date, trigger } = item;
          const TriggerIcon = triggerIcon[trigger];
          return (
            <figure key={slug} id={slug} className="group min-w-0 scroll-mt-8">
              <Stage item={item} openLabel={t('lab.open')} />
              <figcaption className="mt-5 px-1">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="flex min-w-0 items-baseline gap-2.5 text-lg font-semibold tracking-tight text-slate-900">
                    <span className="font-mono text-xs font-normal text-stone-400">{pad(i + 1)}</span>
                    <span className="truncate">{title}</span>
                  </h2>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600 ring-1 ring-inset ring-stone-200">
                    <TriggerIcon weight="bold" className="size-3.5" />
                    {t(`lab.trigger.${trigger}`)}
                  </span>
                </div>
                <p className="mt-2 text-[15px] text-slate-600 leading-relaxed text-pretty">{t(`lab.note.${slug}`)}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-stone-500">
                  {source ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      {t('lab.source')}: {source.label}
                      <ArrowUpRight className="size-3" />
                    </a>
                  ) : (
                    <span>{t('lab.original')}</span>
                  )}
                  <span className="ml-auto">{date}</span>
                </div>
              </figcaption>
            </figure>
          );
        })}

        {labAnimations.length % 2 === 1 && (
          <div className="hidden md:grid aspect-square w-full place-items-center rounded-2xl border border-dashed border-stone-300 text-stone-400">
            <div className="flex flex-col items-center gap-2">
              <Plus weight="bold" />
              <span className="text-xs">{t('lab.next')}</span>
            </div>
          </div>
        )}
      </div>
    </section>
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
        to={`/exploracoes/${LAB_SLUG}#${item.slug}`}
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
