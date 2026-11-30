import type React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';

/** Senior signal not already told in the impact cards above: design ops and mentoring. */
const items = [
  { n: 'li4', path: '/cases/repassa', cta: 'leadership.cta' },
  { n: 'li5', path: '/mentoria', cta: 'leadership.li5.cta' },
] as const;

const awards = ['award1', 'award2'] as const;

export function Leadership() {
  const { t } = useT();

  return (
    <section id="lideranca" className="mb-24 md:mb-32">
      <SectionHeader
        className="reveal"
        label={t('leadership.label')}
        title={t('leadership.title')}
        accent={t('leadership.accent')}
        description={t('leadership.description')}
      />

      <ol className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12 reveal-group">
        {items.map((item, i) => (
          <li
            key={item.n}
            className="reveal-item group border-t border-stone-300 pt-6 hover:border-slate-900 transition-colors duration-300"
            style={{ '--i': i } as React.CSSProperties}
          >
            <h3 className="text-xl font-semibold tracking-tight text-slate-900">{t(`leadership.${item.n}.title`)}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{t(`leadership.${item.n}.text`)}</p>
            <Link
              to={item.path}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:gap-3 transition-all"
            >
              {t(item.cta)} <ArrowRight />
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-12 reveal">
        <h3 className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700">
          <Trophy weight="bold" /> {t('recognition.title')}
        </h3>
        {/* Compact on purpose: awards support the leadership block, they shouldn't compete with it. */}
        <ul className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-2 text-sm">
          {awards.map((a) => (
            <li key={a} className="text-slate-700">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-700">{t(`recognition.${a}.place`)}</span>{' '}
              <span className="font-semibold text-slate-900">{t(`recognition.${a}.title`)}</span>{' '}
              <span className="text-stone-600">· {t(`recognition.${a}.org`)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
