import { useEffect, useState, type CSSProperties } from 'react';
import type React from 'react';
import { WifiSlash, Newspaper, ShoppingBag, Translate, ArrowUpRight, ArrowRight } from '@phosphor-icons/react';
import { CaseLayout } from './CaseLayout';
import { useT } from '../../i18n/LangContext';
import { caseFozguideContent } from '../../data/caseFozguideContent';

const pad = (n: number) => String(n).padStart(2, '0');

/** A real screenshot inside a minimal phone frame. */
function Phone({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[2.2rem] bg-slate-950 p-[7px] shadow-2xl shadow-stone-900/25 ${className}`}>
      <div className="relative rounded-[1.8rem] overflow-hidden bg-white aspect-[390/844]">
        <img src={src} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
      </div>
    </div>
  );
}

/** Center-phone demo flow: each step shows a screen, then a simulated tap
 *  where the user would touch to reach the next one. */
const DEMO_MS = 2800;
const demoSteps = [
  { src: '/media/fozguide/home.jpg', tap: { x: '38%', y: '73%' } }, // "Roteiros" shortcut
  { src: '/media/fozguide/roteiros.jpg', tap: { x: '50%', y: '44%' } }, // first itinerary
  { src: '/media/fozguide/passaporte.jpg', tap: { x: '10%', y: '4%' } }, // back
];

function AppDemo({ alt }: { alt: string }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) setStep((s) => (s + 1) % demoSteps.length);
    }, DEMO_MS);
    return () => window.clearInterval(id);
  }, []);
  const tap = demoSteps[step].tap;
  return (
    <div className="rounded-[2.2rem] bg-slate-950 p-[7px] shadow-2xl shadow-stone-900/30">
      <div className="relative rounded-[1.8rem] overflow-hidden bg-white aspect-[390/844]">
        {demoSteps.map((d, i) => {
          const state = i === step ? 'is-active' : i === (step - 1 + demoSteps.length) % demoSteps.length ? 'is-prev' : '';
          return (
            <img
              key={d.src}
              src={d.src}
              alt={i === step ? alt : ''}
              aria-hidden={i !== step}
              className={`demo-screen absolute inset-0 w-full h-full object-cover object-top ${state}`}
            />
          );
        })}
        {/* Simulated tap, just before the screen changes */}
        <span
          key={step}
          aria-hidden
          className="demo-tap absolute w-10 h-10 -ml-5 -mt-5 rounded-full"
          style={{ left: tap.x, top: tap.y, '--tap-delay': `${DEMO_MS - 750}ms` } as CSSProperties}
        />
      </div>
    </div>
  );
}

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
  const painIcons = [WifiSlash, Newspaper, ShoppingBag, Translate];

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
          <span className="font-serif italic font-normal tracking-normal text-stone-500">{c.titlePart2}</span>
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

      {/* Cover: three phones on a stone stage */}
      <div className="relative rounded-[2rem] bg-stone-200/70 border border-stone-300/60 overflow-hidden mb-20 px-6 pt-12 md:pt-16 h-[26rem] md:h-[34rem]">
        <div className="absolute inset-x-0 top-6 text-center text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500">
          fozguide.com.br
        </div>
        <div className="flex justify-center items-start gap-4 md:gap-8">
          <div className="w-[34%] md:w-56 mt-16 md:mt-20 -rotate-[4deg]">
            <Phone src={c.screens[1].src} alt={c.screens[1].caption} className="demo-float" />
          </div>
          <div className="w-[36%] md:w-60 z-10">
            <AppDemo alt={c.screens[0].caption} />
          </div>
          <div className="w-[34%] md:w-56 mt-16 md:mt-20 rotate-[4deg]">
            <Phone src={c.screens[4].src} alt={c.screens[4].caption} className="demo-float demo-float-late" />
          </div>
        </div>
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
              <p className="font-serif text-2xl italic text-slate-800 leading-snug">{c.s1Hmw}</p>
            </div>
          </section>

          {/* 2. Problem */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s2Label}</Eyebrow>
            <H2>{c.s2Title}</H2>
            <p>{c.s2P1}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.s2Items.map((item, i) => {
                const Icon = painIcons[i];
                return (
                  <div key={item.title} className="p-5 rounded-2xl bg-white/70 border border-stone-200">
                    <span className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-slate-900">
                      <Icon weight="bold" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-500 leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Decisions */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s3Label}</Eyebrow>
            <H2>{c.s3Title}</H2>
            <p>{c.s3P1}</p>
            <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-8 pt-2">
              {c.s3Items.map((item, i) => (
                <li key={item.title} className="border-t border-stone-300 pt-4">
                  <span className="font-serif italic text-2xl text-stone-400">{pad(i + 1)}</span>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sticky aside */}
        <aside className="md:col-span-4">
          <div className="p-6 bg-slate-950 text-white rounded-[2rem] sticky top-8 space-y-6 shadow-xl shadow-stone-900/15">
            <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-stone-400">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
              {c.asideLabel}
            </span>
            <p className="font-serif text-lg italic text-stone-300 leading-relaxed">{c.asideQuote}</p>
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
        <div className="mt-10 -mx-6 px-6 overflow-x-auto pb-4 [scrollbar-width:thin]">
          <ol className="flex gap-6 w-max">
            {c.screens.map((s, i) => (
              <li key={s.src} className="w-52 md:w-56 shrink-0">
                <Phone src={s.src} alt={s.caption} />
                <p className="mt-4 text-sm text-slate-600 leading-snug">
                  <span className="font-mono text-[11px] text-stone-400 mr-2">{pad(i + 1)}</span>
                  {s.caption}
                </p>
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
            <blockquote className="my-8 pl-6 border-l-2 border-slate-900 font-serif italic text-3xl md:text-4xl leading-snug text-slate-900">
              {c.s5Quote}
            </blockquote>
            <p>{c.s5P2}</p>
          </section>

          {/* 6. Beyond the app */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s6Label}</Eyebrow>
            <H2>{c.s6Title}</H2>
            <p>{c.s6P1}</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {c.s6Items.map((item) => (
                <div key={item.title} className="p-5 rounded-2xl bg-white/70 border border-stone-200">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Learnings */}
          <section className="space-y-6 reveal">
            <Eyebrow>{c.s7Label}</Eyebrow>
            <H2>{c.s7Title}</H2>
            <div className="space-y-8 pt-2">
              {c.s7Items.map((item, i) => (
                <div key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
                  <span className="font-serif italic text-3xl leading-none text-stone-400">{pad(i + 1)}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 tracking-tight">{item.title}</h3>
                    <p className="mt-2">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Status */}
          <section className="reveal">
            <div className="rounded-[2rem] border border-stone-200 bg-white/70 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">{c.statusLabel}</span>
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
