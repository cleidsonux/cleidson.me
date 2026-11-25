import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';
import { dayMoments } from '../data/day';
import { Shelf, Records, Cartridges } from '../sections/Repertoire';

const pad = (n: number) => String(n).padStart(2, '0');

/** Index of the chapter crossing the middle of the viewport. */
function useActiveChapter(count: number, refs: React.MutableRefObject<(HTMLElement | null)[]>) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.5;
      let current = 0;
      refs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count, refs]);
  return active;
}

/**
 * "Off screen": a day told through illustrations.
 *
 * Desktop: a sticky frame on the left; as each chapter on the right crosses the
 * middle of the viewport, its illustration wipes up over the previous one
 * (scrolling back wipes it down again), and the time stamp updates. A strip of
 * thumbnails — grey except the current one — doubles as navigation.
 * Mobile: each chapter carries its own image.
 */
function DayView() {
  const { lang } = useT();
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const active = useActiveChapter(dayMoments.length, chapterRefs);
  const current = dayMoments[active];

  const goTo = (i: number) => {
    const el = chapterRefs.current[i];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Sticky frame — desktop */}
        <div className="hidden lg:block lg:col-span-6">
          <div className="sticky top-10">
            <div className="relative aspect-[4/5] max-h-[calc(100svh-11rem)] mx-auto rounded-[2rem] overflow-hidden bg-stone-200 shadow-xl shadow-stone-900/10">
              {dayMoments.map((m, i) => (
                <img
                  key={m.image}
                  src={m.image}
                  alt={i === active ? m.alt[lang] : ''}
                  aria-hidden={i !== active}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  className={`day-frame absolute inset-0 w-full h-full object-cover ${i <= active ? 'is-shown' : ''}`}
                  style={{ zIndex: i }}
                />
              ))}

              {/* Time stamp */}
              <div className="absolute left-5 bottom-5 z-20 flex items-baseline gap-3 rounded-full bg-white/85 backdrop-blur-md pl-5 pr-4 py-2 shadow-sm">
                <span key={active} className="day-time font-serif italic text-3xl leading-none text-slate-900">
                  {current.time}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-stone-500">
                  {pad(active + 1)}/{pad(dayMoments.length)}
                </span>
              </div>
            </div>

            {/* Strip of thumbnails */}
            <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${dayMoments.length}, minmax(0, 1fr))` }}>
              {dayMoments.map((m, i) => (
                <button
                  key={m.image}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${m.time} — ${m.title[lang]}`}
                  aria-current={i === active ? 'true' : undefined}
                  className={`press-soft relative aspect-[4/5] rounded-lg overflow-hidden ring-offset-2 ring-offset-[#f8f5ee] ${
                    i === active ? 'ring-2 ring-slate-900' : 'ring-0 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={m.image}
                    alt=""
                    loading="lazy"
                    className={`w-full h-full object-cover transition-[filter] duration-500 ${i === active ? '' : 'grayscale'}`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chapters */}
        <ol className="lg:col-span-6">
          {dayMoments.map((m, i) => {
            const isActive = i === active;
            return (
              <li
                key={m.image}
                ref={(el) => {
                  chapterRefs.current[i] = el;
                }}
                className="lg:min-h-[70svh] flex flex-col justify-center py-10 lg:py-0 border-t border-stone-300/70 first:border-t-0 lg:first:pt-0"
              >
                {/* Mobile image */}
                <img
                  src={m.image}
                  alt={m.alt[lang]}
                  loading="lazy"
                  className="lg:hidden w-full aspect-[4/5] object-cover rounded-[1.5rem] mb-6"
                />
                <div className={`transition-opacity duration-500 ${isActive ? 'lg:opacity-100' : 'lg:opacity-30'}`}>
                  <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-stone-500">
                    <span className="tabular-nums">{pad(i + 1)}</span>
                    <span className="h-px w-8 bg-stone-300" />
                    <span>{m.time}</span>
                  </span>
                  <h3 className="mt-5 font-serif italic text-4xl md:text-5xl leading-[1.05] text-slate-900 text-balance">
                    {m.title[lang]}
                  </h3>
                  <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-md">{m.text[lang]}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
  );
}

type View = 'dia' | 'livros' | 'musicas' | 'jogos';
const VIEWS: View[] = ['dia', 'livros', 'musicas', 'jogos'];

/**
 * "Off screen": who I am when Figma is closed. A tab bar at the top switches
 * between the day story and the repertoire (books, music, games). The view is
 * kept in the URL (?v=) so it can be linked and survives a reload.
 */
export function OffScreen() {
  const { t } = useT();
  const [params, setParams] = useSearchParams();
  const fromUrl = params.get('v') as View | null;
  const view: View = fromUrl && VIEWS.includes(fromUrl) ? fromUrl : 'dia';
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (v: View) => setParams(v === 'dia' ? {} : { v }, { replace: true });
  const labels: Record<View, string> = {
    dia: t('offscreen.tab.day'),
    livros: t('offscreen.tab.books'),
    musicas: t('offscreen.tab.music'),
    jogos: t('offscreen.tab.games'),
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + VIEWS.length) % VIEWS.length;
    select(VIEWS[next]);
    refs.current[next]?.focus();
  };

  return (
    <div className="page-enter max-w-6xl mx-auto px-6 lg:px-12 pt-10 lg:pt-16 pb-24">
      <SectionHeader
        label={t('offscreen.label')}
        title={t('offscreen.title')}
        accent={t('offscreen.accent')}
        description={t('offscreen.description')}
      />

      {/* View switcher */}
      <div className="mt-10 -mx-6 px-6 overflow-x-auto">
        <div role="tablist" aria-label={t('offscreen.label')} className="relative inline-flex rounded-full bg-stone-200/70 p-1">
          {VIEWS.map((v, i) => {
            const active = view === v;
            return (
              <button
                key={v}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`tab-${v}`}
                aria-selected={active}
                aria-controls={`panel-${v}`}
                tabIndex={active ? 0 : -1}
                onClick={() => select(v)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`press-soft relative px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap ${
                  active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="offscreen-tab"
                    className="absolute inset-0 rounded-full bg-slate-900"
                    transition={{ type: 'spring', duration: 0.35, bounce: 0.1 }}
                  />
                )}
                <span className="relative">{labels[v]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div key={view} id={`panel-${view}`} role="tabpanel" aria-labelledby={`tab-${view}`} className="tab-panel mt-12">
        {view === 'dia' && <DayView />}
        {view === 'livros' && <Shelf />}
        {view === 'musicas' && <Records />}
        {view === 'jogos' && <Cartridges />}
      </div>
    </div>
  );
}
