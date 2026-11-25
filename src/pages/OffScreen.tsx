import { useRef, useState } from 'react';
import type React from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';
import { dayMoments } from '../data/day';
import { Shelf, Records, Cartridges } from '../sections/Repertoire';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * "A day" in the same dark-card pattern as the repertoire: the illustration
 * large on the left (each one wipes up over the previous; going back wipes it
 * down), the time and text on the right, arrows and a thumbnail picker.
 */
function DayView() {
  const { t, lang } = useT();
  const [active, setActive] = useState(0);
  const m = dayMoments[active];
  const step = (d: number) => setActive((a) => (a + d + dayMoments.length) % dayMoments.length);

  return (
    <div className="rounded-[2rem] bg-slate-950 text-stone-200 p-6 md:p-8 lg:h-full lg:flex lg:flex-col">
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center lg:flex-1 lg:min-h-0">
        {/* Illustration */}
        <div className="relative mx-auto md:mx-0 w-full max-w-xs md:w-[min(20rem,30svh)] aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-stone-800 shadow-[0_28px_40px_-14px_rgba(0,0,0,0.8)]">
          {dayMoments.map((d, i) => (
            <img
              key={d.image}
              src={d.image}
              alt={i === active ? d.alt[lang] : ''}
              aria-hidden={i !== active}
              loading={i < 2 ? 'eager' : 'lazy'}
              className={`day-frame absolute inset-0 w-full h-full object-cover ${i <= active ? 'is-shown' : ''}`}
              style={{ zIndex: i }}
            />
          ))}
        </div>

        {/* Text */}
        <div className="min-w-0 flex flex-col h-full">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400">
              {pad(active + 1)} / {pad(dayMoments.length)}
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label={t('repertoire.prev')} className="press w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10">
                <ArrowLeft weight="bold" className="text-xs" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t('repertoire.next')} className="press w-9 h-9 rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-stone-200">
                <ArrowRight weight="bold" className="text-xs" />
              </button>
            </div>
          </div>
          <div key={active} className="quote-in mt-6 md:mt-auto">
            <span className="day-time block font-serif italic text-6xl [@media(max-height:820px)]:text-5xl leading-none text-stone-500">{m.time}</span>
            <h4 className="mt-4 font-serif italic text-4xl md:text-5xl [@media(max-height:820px)]:md:text-4xl leading-[1.05] text-white text-balance">
              {m.title[lang]}
            </h4>
            <p className="mt-5 text-lg leading-relaxed text-stone-300 max-w-xl">{m.text[lang]}</p>
          </div>
        </div>
      </div>

      {/* Picker */}
      <div className="mt-6 border-t border-white/10 flex gap-3 overflow-x-auto px-1 pt-5 pb-1 shrink-0">
        {dayMoments.map((d, i) => {
          const isActive = i === active;
          return (
            <button
              key={d.image}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={isActive}
              aria-label={`${d.time} — ${d.title[lang]}`}
              className={`press-soft shrink-0 w-12 rounded-[6px] overflow-hidden ring-offset-2 ring-offset-slate-950 transition-[opacity,transform] duration-300 ${
                isActive ? 'ring-2 ring-white -translate-y-1' : 'opacity-50 hover:opacity-90'
              }`}
            >
              <img src={d.image} alt="" loading="lazy" className={`w-full aspect-[4/5] object-cover ${isActive ? '' : 'grayscale'}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

type View = 'dia' | 'livros' | 'musicas' | 'jogos';
const VIEWS: View[] = ['dia', 'livros', 'musicas', 'jogos'];

/**
 * "Off screen": who I am when Figma is closed. On desktop the page has a fixed
 * height (no page scroll): a compact header with the view tabs beside it, and
 * the current view's card filling the rest. The view lives in the URL (?v=).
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
    <div className="page-enter max-w-6xl mx-auto px-6 lg:px-12 pt-10 pb-12 lg:py-8 lg:h-[100svh] lg:flex lg:flex-col">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 shrink-0">
        <SectionHeader
          size="compact"
          label={t('offscreen.label')}
          title={t('offscreen.title')}
          accent={t('offscreen.accent')}
          description={<span className="[@media(max-height:820px)]:lg:hidden">{t('offscreen.description')}</span>}
        />

        {/* View switcher */}
        <div className="-mx-6 px-6 overflow-x-auto lg:mx-0 lg:px-0 shrink-0">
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
      </div>

      <div key={view} id={`panel-${view}`} role="tabpanel" aria-labelledby={`tab-${view}`} className="tab-panel mt-6 lg:flex-1 lg:min-h-0">
        {view === 'dia' && <DayView />}
        {view === 'livros' && <Shelf />}
        {view === 'musicas' && <Records />}
        {view === 'jogos' && <Cartridges />}
      </div>
    </div>
  );
}
