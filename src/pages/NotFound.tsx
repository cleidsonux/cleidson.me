import { Link } from 'react-router-dom';
import { ArrowLeft } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';

export function NotFound() {
  const { t } = useT();
  return (
    <main className="page-enter min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <span className="block font-serif italic text-[9rem] leading-none text-stone-300 select-none">
          {t('notfound.code')}
        </span>
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight mt-2 text-balance">
          {t('notfound.title')}
        </h1>
        <p className="text-slate-500 mt-4 leading-relaxed">{t('notfound.description')}</p>
        <Link
          to="/"
          className="press inline-flex items-center gap-2 mt-10 pl-4 pr-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 group"
        >
          <ArrowLeft weight="bold" className="text-xs group-hover:-translate-x-0.5 transition-transform" />
          <span>{t('notfound.back')}</span>
        </Link>
      </div>
    </main>
  );
}
