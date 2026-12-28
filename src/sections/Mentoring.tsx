import type React from 'react';
import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { L } from '../i18n/lang';
import { SectionHeader } from '../components/SectionHeader';

const topicKeys = [
  'mentoring.topic1',
  'mentoring.topic2',
  'mentoring.topic3',
  'mentoring.topic4',
  'mentoring.topic5',
  'mentoring.topic6',
] as const;

export function Mentoring() {
  const { t } = useT();

  // "3 designers mentorados" → big numeral + the rest of the phrase.
  const stat = t('mentoring.stat');
  const match = stat.match(/^(\d+)\s+(.*)$/);
  const statNumber = match?.[1];
  const statText = match?.[2] ?? stat;

  return (
    <section id="mentoria" className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
      <div className="lg:col-span-7 reveal">
        <SectionHeader
          label={t('mentoring.label')}
          title={t('mentoring.headline.part1')}
          accent={t('mentoring.headline.part2')}
          description={t('mentoring.description')}
        />
        <a
          href={`https://wa.me/5545991249512?text=${encodeURIComponent(L('Oi Cleidson, queria conversar sobre mentoria', 'Hi Cleidson, I would like to talk about mentoring'))}`}
          target="_blank"
          rel="noreferrer"
          className="press mt-10 inline-flex items-center gap-2 pl-4 pr-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 group"
        >
          <WhatsappLogo weight="bold" className="text-base" />
          {t('mentoring.cta')}
          <ArrowRight weight="bold" className="text-xs group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>

      <aside className="lg:col-span-5 rounded-[2rem] border border-stone-200 bg-white/70 backdrop-blur-sm p-8 shadow-sm reveal-group">
        <div className="reveal-item flex items-end gap-4 pb-6 border-b border-stone-200" style={{ '--i': 0 } as React.CSSProperties}>
          {statNumber && (
            <span className="font-accent text-7xl leading-[0.8] text-slate-900">{statNumber}</span>
          )}
          <span className="flex flex-col pb-1">
            <span className="text-sm font-semibold text-slate-900">{statText}</span>
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-stone-500 mt-1">{t('mentoring.period')}</span>
          </span>
        </div>
        <ul className="mt-2">
          {topicKeys.map((key, idx) => (
            <li
              key={key}
              className="reveal-item flex items-baseline gap-4 py-3 border-b border-stone-200/70 last:border-0"
              style={{ '--i': idx + 1 } as React.CSSProperties}
            >
              <span className="font-mono text-[11px] text-stone-400 w-5 shrink-0">0{idx + 1}</span>
              <span className="text-sm text-slate-700">{t(key)}</span>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
