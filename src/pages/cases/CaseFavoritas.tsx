import { FlowArrow, Desktop, Storefront, Lightbulb, Warning, LockKey, SlidersHorizontal, UploadSimple, Star, TrendUp } from '@phosphor-icons/react';
import { CaseLayout } from './CaseLayout';
import { StatGrid, Stat, ItemList, StepList, Closing } from '../../site/CaseCards';
import { PhoneMockup, WindowMockup } from '../../site/Mockups';
import { useT } from '../../i18n/LangContext';
import { L } from '../../i18n/lang';
import { caseFavoritasContent } from '../../data/caseFavoritasContent';

export function CaseFavoritas() {
  const { lang } = useT();
  const c = caseFavoritasContent[lang];

  return (
    <CaseLayout current="favoritas">
      <header className="space-y-6 mb-16">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="px-3 py-1 bg-rose-50 text-rose-700 text-[10px] font-mono uppercase tracking-[0.16em] rounded-full border border-rose-100">{c.tag1}</span>
          <span className="px-3 py-1 bg-white/60 text-stone-600 text-[10px] font-mono uppercase tracking-[0.16em] rounded-full border border-stone-200">{c.tag2}</span>
          <span className="text-slate-400 text-xs font-mono">{c.period}</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-semibold text-slate-900 tracking-tight leading-[1.0] text-balance">
          {c.titlePart1}<br />
          <span className="font-accent font-normal text-rose-600 whitespace-pre-line">{c.titlePart2}</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">{c.hero}</p>
        <div className="flex flex-wrap gap-x-10 gap-y-4 pt-6 border-t border-stone-300/70">
          {c.meta.map((m) => (
            <div key={m.label}>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">{m.label}</span>
              <span className="text-sm font-semibold text-slate-800">{m.value}</span>
            </div>
          ))}
        </div>
      </header>

      <div data-cover="/cases/favoritas" className="pr-capa aspect-[4/3] md:aspect-[21/9] bg-gradient-to-br from-rose-950 via-slate-900 to-rose-950 rounded-[2rem] overflow-hidden border border-stone-300/60 relative flex items-center justify-center shadow-xl shadow-stone-900/10 mb-6 md:mb-20">
        <img src="/media/Favoritas/Blog-TAMANHO-PADRAO-1.png" alt="Favoritas" className="w-full h-full object-cover object-top" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent 55%, rgba(15,23,42,0.55) 100%)' }} />
        <div className="absolute inset-0 hidden md:flex flex-col items-end justify-end p-10">
          <div className="text-right">
            <span className="text-rose-300 text-[10px] font-mono uppercase tracking-widest block mb-1">{c.coverLabel}</span>
            <span className="text-white text-3xl md:text-4xl font-accent block">{c.coverHeadline}</span>
            <span className="text-slate-300 text-sm">{c.coverSub}</span>
          </div>
        </div>
      </div>
      {/* No celular, o texto da capa vai abaixo da foto para não cobrir a imagem. */}
      <div className="md:hidden mb-20">
        <span className="text-rose-700 text-[10px] font-mono uppercase tracking-widest block mb-1">{c.coverLabel}</span>
        <span className="text-slate-900 text-3xl font-accent block">{c.coverHeadline}</span>
        <span className="text-slate-500 text-sm">{c.coverSub}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-14 text-slate-700 text-[17px] leading-relaxed">
        <div className="md:col-span-8 space-y-16">

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s1Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s1Title}</h2>
            <p>{c.s1P1}</p>
            <p>{c.s1P2}</p>
            <p>{c.s1P3}</p>
            <div className="p-6 bg-stone-100/70 border-l-4 border-rose-400 rounded-r-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-2">{c.s1HmwLabel}</span>
              <p className="font-accent text-2xl text-slate-800 leading-snug">{c.s1Hmw}</p>
            </div>
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s2Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s2Title}</h2>
            <p>{c.s2P1}</p>
            <p>{c.s2P2}</p>
            <ItemList columns={3} icons={[FlowArrow, Desktop, Storefront]} items={c.s2Items} />
          </section>

          <section className="space-y-6 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s3Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s3Title}</h2>
            <p>{c.s3P1}</p>

            <StepList
              items={[
                { title: c.s3Step1Title, text: c.s3Step1Text },
                {
                  title: c.s3Step2Title,
                  text: c.s3Step2P,
                  extra: (
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-4">
                      {c.s3Params.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  ),
                },
                {
                  title: c.s3Step3Title,
                  text: c.s3Step3P,
                  extra: (
                    <>
                      <p>{c.s3Tags.join(' · ')} {c.s3Arrow}</p>
                      <p className="mt-2 text-[var(--ink-2)]">{c.s3Example}</p>
                    </>
                  ),
                },
                { title: c.s3Step4Title, text: c.s3Step4Text },
              ]}
            />
          </section>

          <section className="space-y-6 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s4Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s4Title}</h2>
            <p>{c.s4P1}</p>
            <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
              {['Desktop.png', 'Desktop2.png', 'Desktop3.png', 'Desktop4.png'].map((name, i) => (
                <li key={name}>
                  <a href={`/media/Favoritas/${name}`} target="_blank" rel="noreferrer" className="mk-link mk-stage block p-4 sm:px-5 sm:py-8">
                    <WindowMockup src={`/media/Favoritas/${name}`} alt={c.s4Screens[i]} title={L('Backoffice', 'Back office')} ratio="1519 / 1023" />
                  </a>
                  <p className="mt-3 text-[14px] leading-[1.5] text-[var(--ink-2)]">{c.s4Screens[i]}</p>
                </li>
              ))}
            </ul>
            <ItemList icons={[Lightbulb]} items={[{ title: c.s4Callout, text: c.s4CalloutText }]} />
          </section>

          <section className="space-y-6 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s5Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s5Title}</h2>
            <p>{c.s5P1}</p>
            {/* capturas do site no celular, já com a barra do aparelho; as longas mostram a primeira dobra */}
            <ul className="mk-row" tabIndex={0} aria-label={c.s5Label}>
              {['Desktop9.png', 'Desktop10.png', 'Desktop13png.png'].map((name, i) => {
                const caption = c.s5Caption.split(' · ')[i];
                return (
                  <li key={name}>
                    <a href={`/media/Favoritas/${name}`} target="_blank" rel="noreferrer" className="mk-link mk-stage block">
                      <PhoneMockup android ratio="393 / 852" src={`/media/Favoritas/${name}`} alt={caption} />
                    </a>
                    <p className="mt-3 text-[14px] leading-[1.5] text-[var(--ink-2)]">{caption}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Resultados */}
          <section className="space-y-6 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s6Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s6Title}</h2>
            <p>{c.s6P1}</p>
            {/* O que é atribuível ao programa vem primeiro; os números da operação ficam por último, como contexto. */}
            <div className="space-y-12 pt-3">
              <StatGrid>
                {[c.s6Kpis[2], c.s6Kpis[3]].map((k) => <Stat key={k.label} lead label={k.label} value={k.value} />)}
              </StatGrid>
              <StatGrid>
                {[c.s6Kpis[0], c.s6Kpis[1]].map((k) => <Stat key={k.label} label={k.label} value={k.value} />)}
                <Stat label={c.s6Metric1Label} value={c.s6Metric1Value} note={c.s6Metric1Text} />
                <Stat label={c.s6Metric2Label} value={c.s6Metric2Value} note={c.s6Metric2Text} />
              </StatGrid>
              <ItemList icons={[TrendUp]} items={[{ title: c.s6CalloutTitle, text: c.s6CalloutText }]} />
            </div>
          </section>

          {/* Decisões de Arquitetura */}
          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s7Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s7Title}</h2>
            <ItemList columns={2} icons={[LockKey, SlidersHorizontal, UploadSimple, Star]} items={c.s7Decisions} />
          </section>

          {/* Aprendizados */}
          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-rose-700"><span className="w-1.5 h-1.5 rounded-full bg-rose-600" />{c.s8Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s8Title}</h2>
            <p>{c.s8P1}</p>
            <p>{c.s8P2}</p>
            <ItemList icons={[Warning]} items={c.s8Lessons} />
            <Closing label={c.s8FinalLabel}>{c.s8Final}</Closing>
          </section>

        </div>

        <aside className="md:col-span-4 space-y-6">
          <div className="p-6 bg-slate-950 text-white rounded-[2rem] sticky top-8 shadow-xl shadow-stone-900/15 space-y-6">
            <div>
              <h3 className="text-[10px] font-mono text-rose-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Lightbulb weight="fill" /> {c.sideStrategicLabel}</h3>
              <p className="font-accent text-base text-slate-300 leading-relaxed">{c.sideStrategic}</p>
            </div>
            <hr className="border-slate-700" />
            <div>
              <h3 className="text-[10px] font-mono text-rose-400 uppercase tracking-widest mb-4">{c.sideDeliveryLabel}</h3>
              <ul className="space-y-3 text-sm">
                {c.sideDelivery.map((d) => (
                  <li key={d.label} className="flex items-center justify-between">
                    <span className="text-slate-400">{d.label}</span>
                    <span className="font-bold text-rose-400">{d.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <hr className="border-slate-700" />
            <div>
              <h3 className="text-[10px] font-mono text-rose-400 uppercase tracking-widest mb-3">{c.sideStackLabel}</h3>
              <div className="flex flex-wrap gap-2">
                {['Figma', 'Miro', 'Discovery'].map((t) => (
                  <span key={t} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-1 rounded font-mono">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </CaseLayout>
  );
}
