import { Student, Users, ChatDots, ChartLine, Lightbulb, Warning } from '@phosphor-icons/react';
import { CaseLayout } from './CaseLayout';
import { ItemList, StepList } from '../../site/CaseCards';
import { useT } from '../../i18n/LangContext';
import { L } from '../../i18n/lang';
import { casePesquisaContent } from '../../data/casePesquisaContent';

export function CasePesquisaContabil() {
  const { lang } = useT();
  const c = casePesquisaContent[lang];

  return (
    <CaseLayout current="pesquisa-contabil">
      <header className="space-y-6 mb-16">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="px-3 py-1 bg-violet-50 text-violet-600 text-[10px] font-mono uppercase tracking-[0.16em] rounded-full border border-violet-100">{c.tag1}</span>
          <span className="px-3 py-1 bg-white/60 text-stone-600 text-[10px] font-mono uppercase tracking-[0.16em] rounded-full border border-stone-200">{c.tag2}</span>
          <span className="text-slate-400 text-xs font-mono">{c.period}</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-semibold text-slate-900 tracking-tight leading-[1.0] text-balance">
          {c.titlePart1} <br />
          <span className="font-accent font-normal text-violet-600">{c.titlePart2}</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">{c.hero}</p>
      </header>

      <div data-cover="/cases/pesquisa-contabil" className="pr-capa aspect-[4/3] md:aspect-[21/9] bg-gradient-to-br from-violet-950 via-slate-900 to-violet-950 rounded-[2rem] overflow-hidden border border-stone-300/60 relative flex items-center justify-center shadow-xl shadow-stone-900/10 mb-6 md:mb-20">
        <img src="/media/proposta/contmatic-escritorio.jpg" alt={L('Equipe de contabilidade trabalhando com notebooks e plantas impressas numa mesa de escritório', 'Accounting team working with laptops and printed plans at an office table')} className="w-full h-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent 55%, rgba(15,23,42,0.55) 100%)' }} />
        <div className="absolute inset-0 hidden md:flex flex-col items-end justify-end p-10">
          <div className="text-right">
            <span className="text-violet-300 text-[10px] font-mono uppercase tracking-widest block mb-1">{c.coverLabel}</span>
            <span className="text-white text-3xl md:text-4xl font-accent block">{c.coverHeadline}</span>
            <span className="text-slate-300 text-sm">{c.coverSub}</span>
          </div>
        </div>
      </div>
      {/* No celular, o texto da capa vai abaixo da foto para não cobrir a imagem. */}
      <div className="md:hidden mb-20">
        <span className="text-violet-700 text-[10px] font-mono uppercase tracking-widest block mb-1">{c.coverLabel}</span>
        <span className="text-slate-900 text-3xl font-accent block">{c.coverHeadline}</span>
        <span className="text-slate-500 text-sm">{c.coverSub}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-slate-700 text-[17px] leading-relaxed">
        <div className="md:col-span-8 space-y-14">

          <section className="space-y-4 reveal">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s1Title}</h2>
            <p>{c.s1P1}</p>
            <p><strong>{c.s1P2Label}</strong> {c.s1P2}</p>
            <p><strong>{c.s1P3Label}</strong> {c.s1P3}</p>
            <ItemList icons={[Student]} items={[{ title: c.s1WhyTitle, text: c.s1WhyText }]} />
          </section>

          <section className="space-y-6 reveal">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s2Title}</h2>
            <p>{c.s2P1}</p>
            <ItemList columns={3} icons={[Users, ChatDots, ChartLine]} items={c.s2Items.map((x) => ({ title: x.title, text: x.sub }))} />
          </section>

          <section className="space-y-10 reveal">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s3Title}</h2>
            {c.temas.map((t) => (
              <article key={t.n} className="border-t border-[var(--ink)] pt-4">
                <p className="pr-pixel flex justify-between gap-4 text-[13px] leading-[1.35] text-[var(--ink-2)]">
                  <span>{t.n}</span>
                  <span>{t.nps}</span>
                </p>
                <h3 className="pr-display mt-4 text-[1.75rem] leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">{t.title}</h3>
                <p className="mt-4">{t.dor}</p>
                <blockquote className="mt-5 border-l-2 border-[var(--ink)] pl-5 text-[var(--ink)]">{t.quote}</blockquote>
                <p className="mt-5 text-[14px] leading-[1.55] text-[var(--ink-2)]">{t.tags.join(' · ')}</p>
                <p className="mt-4 text-[14px] leading-[1.55] text-[var(--ink-2)]">
                  <strong className="font-medium text-[var(--ink)]">{L('Recomendação:', 'Recommendation:')}</strong> {t.rec}
                </p>
              </article>
            ))}
          </section>

          <section className="space-y-6 reveal">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s4Title}</h2>
            <StepList items={c.priorities.map((p) => ({ title: p.title, text: p.desc }))} />
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-violet-700"><span className="w-1.5 h-1.5 rounded-full bg-violet-600" />{c.s5Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s5Title}</h2>
            <ItemList icons={[Lightbulb]} items={[{ title: c.s5CalloutTitle, text: c.s5CalloutText }]} />
            <p>{c.s5P1}</p>
            <p><strong className="text-slate-900">{c.s5OutcomeTitle}:</strong> {c.s5Outcome}</p>
            <ItemList icons={[Warning]} items={[{ title: c.s5WhatIWouldDoTitle, text: c.s5WhatIWouldDoText }]} />
          </section>

        </div>

        <aside className="md:col-span-4 space-y-6">
          <div className="p-6 bg-slate-950 text-white rounded-[2rem] sticky top-8 shadow-xl shadow-stone-900/15 space-y-6">
            <div>
              <h3 className="text-[10px] font-mono text-violet-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Lightbulb weight="fill" /> {c.sideStrategicLabel}</h3>
              <p className="font-accent text-base text-slate-300 leading-relaxed">{c.sideStrategic}</p>
            </div>
            <hr className="border-slate-700" />
            <div>
              <h3 className="text-[10px] font-mono text-violet-400 uppercase tracking-widest mb-4">{c.sideNumbersLabel}</h3>
              <ul className="space-y-3 text-sm">
                {c.sideNumbers.map((n) => (
                  <li key={n.label} className="flex items-center justify-between">
                    <span className="text-slate-400">{n.label}</span>
                    <span className="font-bold text-violet-400">{n.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </CaseLayout>
  );
}
