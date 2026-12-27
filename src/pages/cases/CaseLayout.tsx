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
    <div className="page-enter pr-wrap mx-auto max-w-[1200px] pb-16 pt-[clamp(32px,6vh,72px)]">
      <Link to="/cases" className="pr-pixel group mb-12 inline-flex min-h-11 items-center gap-2 text-[13px] uppercase text-[var(--ink-2)] hover:text-[var(--ink)]">
        <ArrowLeft aria-hidden className="transition-transform group-hover:-translate-x-0.5" /> {t('casenav.all')}
      </Link>

      <article className="animate-hero">{children}</article>

      {/* de um case para o outro, como as linhas da lista de cases da home */}
      <nav aria-label="Outros cases" className="mt-24 grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2">
        {prev ? (
          <Link to={prev.path} className="group flex flex-col gap-3 border-b border-[var(--line)] py-8 sm:border-b-0 sm:pr-8">
            <span className="pr-pixel flex items-center gap-2 text-[12px] uppercase text-[var(--muted)]">
              <ArrowLeft aria-hidden className="transition-transform group-hover:-translate-x-0.5" /> {t('casenav.prev')}
            </span>
            <span className="pr-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.03em] transition-colors group-hover:text-[var(--ink-3)]">{t(prev.nameKey)}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link to={next.path} className="group flex flex-col items-end gap-3 py-8 text-right sm:border-l sm:border-[var(--line)] sm:pl-8">
            <span className="pr-pixel flex items-center gap-2 text-[12px] uppercase text-[var(--muted)]">
              {t('casenav.next')} <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="pr-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.03em] transition-colors group-hover:text-[var(--ink-3)]">{t(next.nameKey)}</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
