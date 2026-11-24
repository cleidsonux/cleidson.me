import { useState } from 'react';
import { LinkedinLogo, ArrowUpRight, ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { testimonialsData, type TestimonialData } from '../data/testimonials';
import { SectionHeader } from '../components/SectionHeader';

const pad = (n: number) => String(n).padStart(2, '0');

/** Profile photo with an initials fallback (LinkedIn's CDN often blocks hotlinks). */
function Avatar({ person, size }: { person: TestimonialData; size: 'sm' | 'lg' }) {
  const [failed, setFailed] = useState(false);
  const box = size === 'lg' ? 'w-12 h-12 text-sm' : 'w-8 h-8 text-[10px]';
  if (!person.image || failed) {
    return (
      <span className={`${box} shrink-0 rounded-full bg-slate-900 text-white font-semibold flex items-center justify-center`}>
        {person.initials}
      </span>
    );
  }
  return (
    <img
      src={person.image}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${box} shrink-0 rounded-full object-cover bg-stone-200 grayscale`}
    />
  );
}

/**
 * Spotlight layout: one recommendation at a time, set large in serif,
 * with the full list of people alongside to pick from.
 */
export function Testimonials() {
  const { t, lang } = useT();
  const [active, setActive] = useState(0);
  const total = testimonialsData.length;
  const person = testimonialsData[active];
  const text = person.text[lang].replace(/^["“]|["”]$/g, '');

  const go = (delta: number) => setActive((i) => (i + delta + total) % total);

  return (
    <section id="recomendacoes" className="mb-12">
      {/* Header + count */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 reveal">
        <SectionHeader
          label={t('recomendacoes.label')}
          title={t('recomendacoes.title')}
          description={t('recomendacoes.subtitle')}
        />
        <div className="flex items-end gap-4 shrink-0">
          <span className="font-serif italic text-8xl leading-[0.75] text-slate-900">{pad(total)}</span>
          <span className="flex flex-col gap-2 pb-1">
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

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 reveal">
        {/* Spotlight quote */}
        <figure className="lg:col-span-8 relative flex flex-col rounded-[2rem] border border-stone-200 bg-white/70 backdrop-blur-sm p-8 md:p-12 shadow-sm min-h-[26rem]">
          {/* key → remount so each quote eases in */}
          <div key={active} className="quote-in relative flex-1 flex flex-col">
            <span aria-hidden className="block font-serif italic text-7xl leading-[0.6] h-8 text-stone-300 select-none">“</span>
            <blockquote className="font-serif text-2xl md:text-[2rem] leading-[1.3] text-slate-900 text-pretty">
              {text}
            </blockquote>
            <figcaption className="mt-auto pt-10 flex items-center gap-4">
              <Avatar person={person} size="lg" />
              <span className="flex flex-col">
                <span className="text-base font-semibold text-slate-900">{person.name}</span>
                <span className="text-sm text-stone-500">{person.role[lang]}</span>
              </span>
            </figcaption>
          </div>

          {/* Pager */}
          <div className="relative mt-8 pt-6 border-t border-stone-200 flex items-center justify-between">
            <span className="font-mono text-xs tabular-nums text-stone-500">
              {pad(active + 1)} <span className="text-stone-300">/</span> {pad(total)}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('casenav.prev')}
                className="press w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-slate-700 hover:border-slate-900 hover:text-slate-900"
              >
                <ArrowLeft weight="bold" className="text-sm" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('casenav.next')}
                className="press w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800"
              >
                <ArrowRight weight="bold" className="text-sm" />
              </button>
            </div>
          </div>
        </figure>

        {/* People list */}
        <ol className="lg:col-span-4 rounded-[2rem] border border-stone-200 bg-white/40 p-3 flex flex-col">
          {testimonialsData.map((p, i) => {
            const isActive = i === active;
            return (
              <li key={p.name}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`press-soft w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-left ${
                    isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-stone-200/50'
                  }`}
                >
                  <span className={`font-mono text-[10px] w-5 shrink-0 ${isActive ? 'text-stone-400' : 'text-stone-400'}`}>{pad(i + 1)}</span>
                  <Avatar person={p} size="sm" />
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
