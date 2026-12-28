import { UsersThree, Layout, Robot, ChartBar, FigmaLogo, UserPlus, Stack, DeviceMobile, Lightning as LightningIcon, ChartLine, HandPalm, Eye, Warning, Lightbulb, Prohibit } from '@phosphor-icons/react';
import { CaseLayout } from './CaseLayout';
import { StatGrid, Stat, ItemList, StepList, BarList, Closing } from '../../site/CaseCards';
import { WindowMockup } from '../../site/Mockups';
import { PhoneTour } from '../../site/PhoneTour';
import { useT } from '../../i18n/LangContext';
import { caseRepassaContent } from '../../data/caseRepassaContent';
import { repassaTour } from '../../data/caseRepassaTour';

const brands = [
  { name: 'Zara', pct: 100 },
  { name: 'Renner', pct: 65 },
  { name: 'Farm', pct: 43 },
  { name: 'Hering', pct: 41 },
  { name: 'Adidas', pct: 38 },
  { name: 'Nike', pct: 30 },
  { name: 'Arezzo', pct: 27 },
  { name: 'La La Blanc', pct: 25 },
  { name: 'Calvin Klein', pct: 22 },
  { name: 'Animale', pct: 20 },
];

export function CaseRepassa() {
  const { lang } = useT();
  const c = caseRepassaContent[lang];

  return (
    <CaseLayout current="repassa">
      <header className="space-y-6 mb-16">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-mono uppercase tracking-[0.16em] rounded-full border border-emerald-100">{c.tag1}</span>
          <span className="px-3 py-1 bg-white/60 text-stone-600 text-[10px] font-mono uppercase tracking-[0.16em] rounded-full border border-stone-200">{c.tag2}</span>
          <span className="text-slate-400 text-xs font-mono">{c.period}</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-semibold text-slate-900 tracking-tight leading-[1.0] text-balance">
          {c.titlePart1}<br />
          <span className="font-accent font-normal text-emerald-600 whitespace-pre-line">{c.titlePart2}</span>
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

      <div className="aspect-[4/3] md:aspect-[21/9] relative flex items-center justify-center mb-6 md:mb-20">
        <img data-cover="/cases/repassa" src="/media/repassa_capa-recorte.png" alt="Sacola da Repassa com roupas coloridas" className="w-full h-full object-contain object-center md:object-left md:pl-[6%]" />
        <div className="absolute inset-0 hidden md:flex flex-col items-end justify-end p-10">
          <div className="text-right">
            <span className="text-emerald-700 text-[10px] font-mono uppercase tracking-widest block mb-1">{c.coverLabel}</span>
            <span className="text-slate-900 text-3xl md:text-4xl font-accent block">{c.coverHeadline}</span>
            <span className="text-slate-500 text-sm">{c.coverSub}</span>
          </div>
        </div>
      </div>
      {/* No celular, o texto da capa vai abaixo da foto para não cobrir a imagem. */}
      <div className="md:hidden mb-20">
        <span className="text-emerald-700 text-[10px] font-mono uppercase tracking-widest block mb-1">{c.coverLabel}</span>
        <span className="text-slate-900 text-3xl font-accent block">{c.coverHeadline}</span>
        <span className="text-slate-500 text-sm">{c.coverSub}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-14 text-slate-700 text-[17px] leading-relaxed">
        <div className="md:col-span-8 space-y-16">

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s1Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s1Title}</h2>
            <p>{c.s1P1}</p>
            <p>{c.s1P2}</p>
            <p>{c.s1P3}</p>
            <div className="p-6 bg-stone-100/70 border-l-4 border-emerald-400 rounded-r-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-2">{c.s1HmwLabel}</span>
              <p className="font-accent text-2xl text-slate-800 leading-snug">{c.s1Hmw}</p>
            </div>
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s2Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s2Title}</h2>
            <p>{c.s2P1}</p>
            <div className="space-y-8 pt-3">
              <StatGrid>
                <Stat label={c.s2RejectLabel} value={c.s2RejectValue} note={c.s2RejectText} />
                <Stat label={c.s2TicketLabel} value={c.s2TicketValue} note={c.s2TicketText} />
              </StatGrid>
              <ItemList icons={[Prohibit]} items={[{ title: c.s2NoFormTitle, text: c.s2NoFormText }]} />
            </div>
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s3Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s3Title}</h2>
            <p>{c.s3P1}</p>
            <p>{c.s3P2}</p>
            <ItemList icons={[UsersThree, Layout, Robot, ChartBar]} items={c.s3Items} />
            <div className="mt-8 pt-8 border-t border-stone-200/70 space-y-5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">{c.s3OpsLabel}</span>
              <p>{c.s3OpsP}</p>
              <ItemList columns={3} icons={[FigmaLogo, UserPlus, Stack]} items={c.s3Ops} />
            </div>
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s4Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s4Title}</h2>
            <p>{c.s4P1}</p>
            <ItemList icons={[DeviceMobile, LightningIcon, ChartLine]} items={c.s4Layers} />
          </section>

          <section className="space-y-6 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s5Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s5Title}</h2>
            <p>{c.s5P1}</p>

            {/* O formulário de ponta a ponta, apresentado num só iPhone. */}
            <PhoneTour shots={repassaTour} steps={c.s5Steps} labels={c.s5Tour} />

            <ItemList icons={[Lightbulb]} items={[{ title: c.s5CalloutTitle, text: c.s5CalloutText }]} />
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s5bLabel}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s5bTitle}</h2>
            <p>{c.s5bP1}</p>
            <StepList items={c.s5bItems} />
          </section>

          <section className="space-y-4 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s6Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s6Title}</h2>
            <p>{c.s6P1}</p>
            <figure className="pt-3">
              <a href="/media/discovery.png" target="_blank" rel="noreferrer" className="mk-link mk-stage block p-4 sm:p-10">
                <WindowMockup src="/media/discovery.png" alt="Fluxograma da pré-triagem" title="FigJam" ratio="16 / 10" position="76% 50%" />
              </a>
              <figcaption className="mt-3 text-[14px] leading-[1.5] text-[var(--ink-2)]">{c.s6Caption}</figcaption>
            </figure>
            <figure className="pt-6">
              <a href="/media/Repassa/painel-admin.jpg" target="_blank" rel="noreferrer" className="mk-link mk-stage block p-4 sm:p-10">
                <WindowMockup src="/media/Repassa/painel-admin.jpg" alt="Painel admin da captação" title="Painel Admin" ratio="2880 / 1800" />
              </a>
              <figcaption className="mt-3 text-[14px] leading-[1.5] text-[var(--ink-2)]">{c.s6DashCaption}</figcaption>
            </figure>
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s7Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s7Title}</h2>
            <ItemList columns={2} icons={[HandPalm, DeviceMobile, LightningIcon, Eye]} items={c.s7Decisions} />
          </section>

          <section className="space-y-6 pt-10 border-t border-stone-200/70 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s8Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s8Title}</h2>
            <p>{c.s8P1}</p>
            {/* os dois números do negócio em destaque; os quatro da operação no mesmo desenho, menores */}
            <div className="space-y-12 pt-3">
              <StatGrid>
                <Stat lead label={c.s8KeyApproval} value="47% → 74%" note={<>{c.s8KeyApprovalSub}. {c.s8KeyApprovalNote}</>} />
                <Stat lead label={c.s8KeyTicket} value={c.s8KeyTicketLabel} suffix={c.s8KeyTicketDelta} note={c.s8KeyTicketSub} />
              </StatGrid>
              <StatGrid>
                <Stat label={c.s8PiecesLabel} value={c.s8PiecesValue} note={c.s8PiecesSub} />
                <Stat label={c.s8SatLabel} value={c.s8SatValue} suffix="/ 5" note={c.s8SatSub} />
                <Stat label={c.s8SubsLabel} value={c.s8SubsValue} note={c.s8SubsSub} />
                <Stat label={c.s8TimeLabel} value={c.s8TimeValue} note={c.s8TimeSub} />
              </StatGrid>
              <BarList title={c.s8BrandsTitle} items={brands} />
            </div>
          </section>

          <section className="space-y-5 reveal">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{c.s9Label}</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">{c.s9Title}</h2>
            <p>{c.s9P1}</p>
            <p>{c.s9P2}</p>
            <ItemList icons={[Warning]} items={c.s9Lessons} />
            <Closing>{c.s9Final}</Closing>
          </section>

        </div>

        <aside className="md:col-span-4 space-y-6">
          <div className="p-6 bg-slate-950 text-white rounded-[2rem] sticky top-8 shadow-xl shadow-stone-900/15 space-y-6">
            <div>
              <h3 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Lightbulb weight="fill" /> {c.sideStrategicLabel}</h3>
              <p className="font-accent text-base text-slate-300 leading-relaxed">{c.sideStrategic}</p>
            </div>
            <hr className="border-slate-700" />
            <div>
              <h3 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4">{c.sideBusinessLabel}</h3>
              <ul className="space-y-3">
                {c.sideBusiness.map((b) => (
                  <li key={b.label} className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">{b.label}</span>
                    <span className="font-bold text-emerald-400">{b.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <hr className="border-slate-700" />
            <div>
              <h3 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-3">{c.sideStackLabel}</h3>
              <div className="flex flex-wrap gap-2">
                {['Figma', 'Figma Make', 'Supabase', 'SendGrid', 'NoCode'].map((t) => (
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
