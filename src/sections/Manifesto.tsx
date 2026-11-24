import type React from 'react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';

const steps = ['step1', 'step2', 'step3', 'step4'] as const;

export function Manifesto() {
  const { t } = useT();

  return (
    <section id="manifesto" className="mb-12">
      <SectionHeader
        className="reveal"
        label={t('process.label')}
        title={t('process.headline.part1')}
        accent={t('process.headline.part2')}
        description={t('process.subtitle')}
      />

      <ol className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 reveal-group">
        {steps.map((key, i) => (
          <li
            key={key}
            className="reveal-item group border-t border-stone-300 pt-6 hover:border-slate-900 transition-colors duration-300"
            style={{ '--i': i } as React.CSSProperties}
          >
            <span className="block font-serif italic text-5xl leading-none text-stone-400 group-hover:text-emerald-600 transition-colors duration-300">
              0{i + 1}
            </span>
            <h3 className="mt-6 text-xl font-semibold text-slate-900 tracking-tight">
              {t(`process.${key}.title`)}
            </h3>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed">
              {t(`process.${key}.text`)}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
