import type React from 'react';
import { WifiSlash, Newspaper, ShoppingBag, Translate, ArrowUpRight, ArrowRight } from '@phosphor-icons/react';
import { CaseLayout } from './CaseLayout';
import { ItemList, StepList } from '../../site/CaseCards';
import { PhoneMockup } from '../../site/Mockups';
import { FozFilm } from '../../site/FozFilm';
import { useT } from '../../i18n/LangContext';
import { caseFozguideContent } from '../../data/caseFozguideContent';

const pad = (n: number) => String(n).padStart(2, '0');

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-stone-700">
    <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
    {children}
  </span>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{children}</h2>
);

export function CaseFozguide() {
  const { lang } = useT();
  const c = caseFozguideContent[lang];

  return (
    <CaseLayout current="fozguide">
      {/* Header */}
      <header className="space-y-6 mb-16">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-mono uppercase tracking-[0.16em] rounded-full">{c.tag1}</span>
          <span className="px-3 py-1 bg-white/60 text-stone-600 text-[10px] font-mono uppercase tracking-[0.16em] rounded-full border border-stone-300">{c.tag2}</span>
          <span className="text-stone-400 text-xs font-mono">{c.period}</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-semibold text-slate-900 tracking-tight leading-[1.0] text-balance">
          {c.titlePart1}
          <br />
          <span className="font-accent font-normal text-stone-500">{c.titlePart2}</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">{c.hero}</p>
        <div className="flex flex-wrap gap-x-10 gap-y-4 pt-6 border-t border-stone-300/70">
          {c.meta.map((m) => (
            <div key={m.label}>
              <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block">{m.label}</span>
              <span className="text-sm font-semibold text-slate-800">{m.value}</span>
            </div>
          ))}
        </div>
      </header>

      {/* Filme: mapa, ilustrações, telas e carimbos reais do app */}
      <div data-cover="/cases/fozguide" className="mb-20">
        <FozFilm text={c.film} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-14 text-slate-700 text-[17px] leading-relaxed">
        <div className="md:col-span-8 space-y-20">
          {/* 1. Context */}
          <section className="space-y-5 reveal">
            <Eyebrow>{c.s1Label}</Eyebrow>
            <H2>{c.s1Title}</H2>
            <p>{c.s1P1}</p>
            <p>{c.s1P2}</p>
            <p>{c.s1P3}</p>
            <div className="p-6 bg-white/70 border-l-2 border-slate-900 rounded-r-2xl">
              <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-2">{c.s1HmwLabel}</span>
              <p className="font-accent text-2xl text-slate-800 leading-snug">{c.s1Hmw}</p>
            </div>
          </section>

          {/* 2. Problem */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s2Label}</Eyebrow>
            <H2>{c.s2Title}</H2>
            <p>{c.s2P1}</p>
            <ItemList columns={2} icons={[WifiSlash, Newspaper, ShoppingBag, Translate]} items={c.s2Items} />
          </section>

          {/* 3. Decisions */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s3Label}</Eyebrow>
            <H2>{c.s3Title}</H2>
            <p>{c.s3P1}</p>
            <StepList items={c.s3Items} />
          </section>
        </div>

        {/* Sticky aside */}
        <aside className="md:col-span-4">
          <div className="p-6 bg-slate-950 text-white rounded-[2rem] sticky top-8 space-y-6 shadow-xl shadow-stone-900/15">
            <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-stone-400">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
              {c.asideLabel}
            </span>
            <p className="font-accent text-lg text-stone-300 leading-relaxed">{c.asideQuote}</p>
            <div className="border-t border-white/10 pt-5 space-y-3">
              {c.asideRows.map((r) => (
                <div key={r.label} className="flex items-center justify-between text-sm">
                  <span className="text-stone-400">{r.label}</span>
                  <span className="font-semibold">{r.value}</span>
                </div>
              ))}
            </div>
            <a
              href="https://www.fozguide.com.br"
              target="_blank"
              rel="noreferrer"
              className="press flex items-center justify-between gap-2 w-full px-4 py-3 rounded-full bg-white text-slate-950 text-sm font-semibold hover:bg-stone-200 group"
            >
              {c.asideCta}
              <ArrowUpRight weight="bold" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </aside>
      </div>

      {/* Screens gallery — full width */}
      <section className="mt-24 reveal">
        <Eyebrow>{c.screensLabel}</Eyebrow>
        <div className="mt-5">
          <H2>{c.screensTitle}</H2>
        </div>
        <div className="mt-10">
        <ol className="mk-row" style={{ '--cols': c.screens.length } as React.CSSProperties} tabIndex={0} aria-label={c.screensLabel}>
          {c.screens.map((s) => (
            <li key={s.src}>
              <a href={s.src} target="_blank" rel="noreferrer" className="mk-link mk-stage block">
                <PhoneMockup ratio="725 / 1568" src={s.src} alt={s.caption} />
              </a>
              <p className="mt-3 text-[14px] leading-[1.5] text-[var(--ink-2)]">{s.caption}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-14 text-slate-700 text-[17px] leading-relaxed">
        <div className="md:col-span-8 space-y-20">
          {/* 4. Passport */}
          <section className="space-y-5 reveal">
            <Eyebrow>{c.s4Label}</Eyebrow>
            <H2>{c.s4Title}</H2>
            <p>{c.s4P1}</p>
            <p>{c.s4P2}</p>
            <ol className="flex flex-wrap items-center gap-2 pt-2">
              {c.s4Loop.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-white/70 border border-stone-200 text-sm text-slate-800">
                    <span className="font-mono text-[10px] text-stone-400 mr-1.5">{pad(i + 1)}</span>
                    {step}
                  </span>
                  {i < c.s4Loop.length - 1 && <ArrowRight className="text-stone-400 text-sm" />}
                </li>
              ))}
            </ol>
          </section>

          {/* 5. Brand */}
          <section className="space-y-5 reveal">
            <Eyebrow>{c.s5Label}</Eyebrow>
            <H2>{c.s5Title}</H2>
            <p>{c.s5P1}</p>
            <blockquote className="my-8 pl-6 border-l-2 border-slate-900 font-accent text-3xl md:text-4xl leading-snug text-slate-900">
              {c.s5Quote}
            </blockquote>
            <p>{c.s5P2}</p>
          </section>

          {/* 6. Beyond the app */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s6Label}</Eyebrow>
            <H2>{c.s6Title}</H2>
            <p>{c.s6P1}</p>
            <ItemList columns={3} items={c.s6Items} />
          </section>

          {/* 7. Learnings */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s7Label}</Eyebrow>
            <H2>{c.s7Title}</H2>
            <StepList items={c.s7Items} />
          </section>

          {/* Status */}
          <section className="reveal">
            <div className="border-t border-[var(--ink)] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="pr-pixel text-[13px] text-[var(--ink-2)]">{c.statusLabel}</span>
                <p className="mt-2 text-slate-800 max-w-md">{c.statusText}</p>
              </div>
              <a
                href="https://www.fozguide.com.br"
                target="_blank"
                rel="noreferrer"
                className="press shrink-0 inline-flex items-center gap-2 pl-5 pr-4 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 group"
              >
                fozguide.com.br
                <ArrowUpRight weight="bold" className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </section>
        </div>
      </div>
    </CaseLayout>
  );
}
