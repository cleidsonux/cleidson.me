import { useEffect, useState, type CSSProperties } from 'react';
import { LinkedinLogo, ArrowUpRight, ArrowLeft, ArrowRight, Pause, Play } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { testimonialsData } from '../data/testimonials';
import { SectionHeader } from '../components/SectionHeader';

const pad = (n: number) => String(n).padStart(2, '0');

/** Each recommendation stays on screen this long before advancing. */
const AUTO_MS = 3000;
const RING = 2 * Math.PI * 18;

/**
 * Spotlight layout: one recommendation at a time, set large in serif,
 * with the list of people alongside to pick from.
 *
 * On desktop the whole section fits the viewport (no page scroll):
 * SectionPage adds 4rem top + 3rem bottom padding, so the section takes
 * the remaining height and the quote/list share it.
 */
export function Testimonials() {
  const { t, lang } = useT();
  const [active, setActive] = useState(0);
  const total = testimonialsData.length;
  const person = testimonialsData[active];
  const text = person.text[lang].replace(/^["“]|["”]$/g, '');

  // Direction of the last change — drives which arrow plays its nudge.
  const [dir, setDir] = useState<1 | -1>(1);
  // Auto-advance only pauses while the tab is hidden. (The section fills the
  // viewport, so pausing on hover/focus would keep it paused almost always.)
  const [hidden, setHidden] = useState(false);
  // The visitor can stop it to read at their own pace.
  const [userPaused, setUserPaused] = useState(false);
  const paused = hidden || userPaused;

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const go = (delta: 1 | -1) => {
    setDir(delta);
    setActive((i) => (i + delta + total) % total);
  };
  const pick = (i: number) => {
    setDir(i >= active ? 1 : -1);
    setActive(i);
  };

  return (
    <section id="recomendacoes" className="flex flex-col lg:h-[calc(100svh-7rem)]">
      {/* Header + count */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 shrink-0">
        <SectionHeader
          size="compact"
          label={t('recomendacoes.label')}
          title={t('recomendacoes.title')}
          description={t('recomendacoes.subtitle')}
        />
        <div className="flex items-end gap-4 shrink-0">
          <span className="font-serif italic text-7xl leading-[0.75] text-slate-900">{pad(total)}</span>
          <span className="flex flex-col gap-2 pb-0.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500 max-w-[10rem]">
              {t('recomendacoes.count')}
            </span>
            <a
              href="https://www.linkedin.com/in/cleidson-productdesigner/details/recommendations/"
              target="_blank"
              rel="noreferrer"
              className="press inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-stone-500 group w-fit"
            >
              <LinkedinLogo weight="bold" /> LinkedIn
              <ArrowUpRight weight="bold" className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </span>
        </div>
      </div>

      <div className="mt-8 lg:flex-1 lg:min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Spotlight quote */}
        <figure className="lg:col-span-8 lg:min-h-0 flex flex-col rounded-[2rem] border border-stone-200 bg-white/70 backdrop-blur-sm p-8 md:p-10 shadow-sm">
          {/* key → remount so each quote eases in */}
          <div key={active} className="quote-in flex-1 min-h-0 flex flex-col">
            <span aria-hidden className="block font-serif italic text-6xl leading-[0.6] h-7 text-stone-300 select-none">“</span>
            <blockquote className="font-serif text-2xl md:text-[1.75rem] [@media(max-height:820px)]:text-[1.4rem] leading-[1.32] text-slate-900 text-pretty">
              {text}
            </blockquote>
            <figcaption className="mt-auto pt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-slate-900" />
              <span className="text-base font-semibold text-slate-900">{person.name}</span>
              <span className="text-sm text-stone-500 truncate">{person.role[lang]}</span>
            </figcaption>
          </div>

          {/* Pager */}
          <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between shrink-0">
            <span className="font-mono text-xs tabular-nums text-stone-500">
              {pad(active + 1)} <span className="text-stone-300">/</span> {pad(total)}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUserPaused((v) => !v)}
                aria-pressed={userPaused}
                className="press inline-flex items-center gap-2 h-11 pl-3.5 pr-4 rounded-full border border-stone-300 text-sm font-medium text-slate-700 hover:border-slate-900 hover:text-slate-900"
              >
                {/* Icons crossfade in place so the button doesn't jump */}
                <span className="relative w-3.5 h-3.5">
                  <Pause weight="fill" className={`absolute inset-0 text-sm icon-swap ${userPaused ? 'icon-off' : ''}`} />
                  <Play weight="fill" className={`absolute inset-0 text-sm icon-swap ${userPaused ? '' : 'icon-off'}`} />
                </span>
                <span className="w-14 text-left">{userPaused ? t('recomendacoes.resume') : t('recomendacoes.pause')}</span>
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('casenav.prev')}
                className="press group w-11 h-11 rounded-full border border-stone-300 flex items-center justify-center text-slate-700 hover:border-slate-900 hover:text-slate-900 overflow-hidden"
              >
                <span key={dir === -1 ? active : 'prev'} className={dir === -1 ? 'arrow-in-left' : ''}>
                  <ArrowLeft weight="bold" className="text-sm transition-transform duration-200 group-hover:-translate-x-0.5" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('casenav.next')}
                className={`press group relative w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 overflow-hidden ${
                  paused ? 'ring-paused' : ''
                }`}
              >
                {/* Progress ring — fills over the quote's reading time, then advances. */}
                <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" aria-hidden>
                  <circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
                  <circle
                    key={active}
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="ring-progress"
                    style={{ '--ring': RING, '--dur': `${AUTO_MS}ms` } as CSSProperties}
                    onAnimationEnd={() => go(1)}
                  />
                </svg>
                <span key={dir === 1 ? active : 'next'} className={`relative ${dir === 1 ? 'arrow-in-right' : ''}`}>
                  <ArrowRight weight="bold" className="text-sm transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </figure>

        {/* People list */}
        <ol className="lg:col-span-4 lg:min-h-0 rounded-[2rem] border border-stone-200 bg-white/40 p-3 flex flex-col justify-between">
          {testimonialsData.map((p, i) => {
            const isActive = i === active;
            return (
              <li key={p.name}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`press-soft w-full flex items-baseline gap-3 px-4 py-2.5 [@media(max-height:820px)]:py-1.5 rounded-2xl text-left ${
                    isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-stone-200/50'
                  }`}
                >
                  <span className="font-mono text-[10px] w-5 shrink-0 text-stone-400">{pad(i + 1)}</span>
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm font-medium truncate">{p.name}</span>
                    <span className={`text-xs truncate ${isActive ? 'text-stone-400' : 'text-stone-500'}`}>{p.role[lang]}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
