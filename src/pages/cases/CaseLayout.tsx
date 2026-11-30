import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { useEffect, type ReactNode } from 'react';
import { useT } from '../../i18n/LangContext';

export type CaseSlug = 'fozguide' | 'repassa' | 'fidelidade' | 'favoritas' | 'pesquisa-contabil';

const sequence: { slug: CaseSlug; path: string; nameKey: string }[] = [
  { slug: 'fozguide', path: '/cases/fozguide', nameKey: 'casename.fozguide' },
  { slug: 'repassa', path: '/cases/repassa', nameKey: 'casename.repassa' },
  { slug: 'favoritas', path: '/cases/favoritas', nameKey: 'casename.favoritas' },
  { slug: 'pesquisa-contabil', path: '/cases/pesquisa-contabil', nameKey: 'casename.contabil' },
];

export function CaseLayout({ children, current }: { children: ReactNode; current: CaseSlug }) {
  const { t } = useT();

  useEffect(() => {
    // Case studies are long-form articles — every section must always be
    // visible. A scroll-triggered reveal can silently leave content hidden
    // if the observer misses a fast scroll, so we activate everything on mount.
    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => el.classList.add('active'));
  }, []);

  const idx = sequence.findIndex((c) => c.slug === current);
  const prev = idx > 0 ? sequence[idx - 1] : null;
  const next = idx < sequence.length - 1 ? sequence[idx + 1] : null;

  return (
    <div className="page-enter max-w-5xl mx-auto px-6 lg:px-12 pt-10 lg:pt-16 pb-16">
      <Link
        to="/cases"
        className="press mb-14 inline-flex items-center gap-2 pl-3 pr-4 py-2 rounded-full border border-stone-300 bg-white/50 text-sm text-slate-600 hover:text-slate-900 hover:border-slate-400 group"
      >
        <ArrowLeft weight="bold" className="text-xs group-hover:-translate-x-0.5 transition-transform" /> {t('casenav.all')}
      </Link>

      <article className="animate-hero">{children}</article>

      {/* Case-to-case navigation */}
      <nav className="mt-24 pt-10 border-t border-stone-300/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prev ? (
          <Link
            to={prev.path}
            className="press group flex flex-col gap-3 p-6 rounded-[1.5rem] border border-stone-200 bg-white/60 hover:bg-white/80 hover:border-stone-300"
          >
            <span className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">
              <ArrowLeft weight="bold" className="group-hover:-translate-x-0.5 transition-transform" /> {t('casenav.prev')}
            </span>
            <span className="font-accent text-2xl text-slate-900">{t(prev.nameKey)}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link
            to={next.path}
            className="press group flex flex-col items-end text-right gap-3 p-6 rounded-[1.5rem] border border-stone-200 bg-white/60 hover:bg-white/80 hover:border-stone-300"
          >
            <span className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">
              {t('casenav.next')} <ArrowRight weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
            </span>
            <span className="font-accent text-2xl text-slate-900">{t(next.nameKey)}</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
