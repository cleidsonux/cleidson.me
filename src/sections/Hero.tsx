import type React from 'react';
import { FilePdf, LinkedinLogo, GithubLogo, ArrowDown } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';

const i = (n: number) => ({ '--i': n }) as React.CSSProperties;

export function Hero() {
  const { t } = useT();
  return (
    <header id="inicio" className="mb-24 md:mb-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-end">
        {/* Text */}
        <div className="md:col-span-7">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50/80 text-emerald-700 text-xs font-mono font-medium border border-emerald-200/70 mb-8 w-fit enter-item"
            style={i(0)}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span>{t('hero.badge')}</span>
          </div>

          <h1 className="text-[2.75rem] md:text-6xl xl:text-7xl font-semibold tracking-tight text-slate-900 leading-[0.98] text-balance enter-item" style={i(1)}>
            {t('hero.h1.line1')}{' '}
            <span className="font-accent font-normal text-stone-500">{t('hero.h1.line2')}</span>
          </h1>

          <p className="mt-8 text-slate-600 text-lg leading-relaxed max-w-lg enter-item" style={i(2)}>
            {t('hero.description.pre')}
            <strong className="text-slate-900 font-semibold">{t('hero.description.name')}</strong>
            {t('hero.description.post')}
          </p>

          <p className="mt-4 text-sm font-mono text-stone-600 max-w-lg enter-item" style={i(2)}>
            {t('hero.now')}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3 enter-item" style={i(3)}>
            <a
              href="/media/CV_CLEIDSON_PD.pdf"
              download="Cleidson_Product_Designer_CV.pdf"
              className="press inline-flex items-center gap-2 pl-4 pr-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 group"
            >
              <FilePdf weight="bold" className="text-base" />
              {t('hero.download-cv')}
              <ArrowDown weight="bold" className="text-xs opacity-60 group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/cleidson-productdesigner/"
              target="_blank"
              rel="noreferrer"
              className="press inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-stone-300 bg-white/50 text-sm font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900"
            >
              <LinkedinLogo weight="bold" className="text-base text-blue-600" /> LinkedIn
            </a>
            <a
              href="https://github.com/cleidsonux"
              target="_blank"
              rel="noreferrer"
              className="press inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-stone-300 bg-white/50 text-sm font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900"
            >
              <GithubLogo weight="bold" className="text-base" /> GitHub
            </a>
          </div>
        </div>

        {/* Portrait */}
        <figure className="md:col-span-5 enter-photo">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-stone-200 border border-stone-300/60 shadow-xl shadow-stone-900/10 group">
            <img
              src="/media/profile.jpg"
              alt="Cleidson Franklin"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em] text-stone-500 whitespace-nowrap">
            <span>Cleidson Franklin</span>
            <span>{t('footer.location')}</span>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}
