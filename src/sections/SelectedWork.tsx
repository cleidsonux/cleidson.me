import type React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';

/** Home summary of the strongest cases: one result each, so the impact is visible before any click. */
const items = [
  { key: 'repassa', path: '/cases/repassa', titleKey: 'cases.repassa.title', tagKey: 'cases.repassa.tag' },
  { key: 'favoritas', path: '/cases/favoritas', titleKey: 'cases.favoritas.title', tagKey: 'cases.favoritas.tag1' },
  { key: 'contabil', path: '/cases/pesquisa-contabil', titleKey: 'cases.contabil.title', tagKey: 'cases.contabil.tag' },
] as const;

export function SelectedWork() {
  const { t } = useT();

  return (
    <section id="impacto" className="mb-24 md:mb-32">
      <SectionHeader
        className="reveal"
        label={t('work.label')}
        title={t('work.title')}
        accent={t('work.accent')}
        description={t('work.description')}
      />

      <ul className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 reveal-group">
        {items.map((item, i) => (
          <li key={item.key} className="reveal-item" style={{ '--i': i } as React.CSSProperties}>
            <Link
              to={item.path}
              className="group press-card flex h-full flex-col rounded-[1.75rem] border border-stone-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm hover:border-stone-300 hover:shadow-xl"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-stone-500">{t(item.tagKey)}</span>
              <span className="mt-6 block font-accent text-5xl leading-none text-slate-900">
                {t(`work.${item.key}.metric`)}
              </span>
              <span className="mt-3 block text-sm font-medium text-emerald-700">{t(`work.${item.key}.metricLabel`)}</span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-slate-900">{t(item.titleKey)}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{t(`work.${item.key}.summary`)}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition-all group-hover:gap-3">
                {t('cases.cta')} <ArrowRight />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        to="/cases"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 reveal"
      >
        {t('work.all')} <ArrowRight />
      </Link>
    </section>
  );
}
