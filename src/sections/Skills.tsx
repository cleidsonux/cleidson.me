import { Fragment } from 'react';
import { useT } from '../i18n/LangContext';

const tools = [
  'Figma',
  'Miro',
  'Make',
  'n8n',
  'Supabase',
  'ChatGPT',
  'Claude',
  'Notion',
  'Design Systems',
  'UX Research',
  'Discovery',
  'Prototipagem',
  'NoCode',
  'B2B SaaS',
];

/** Running strip of tools, like a book's running header. Pauses on hover. */
export function Skills() {
  const { t } = useT();

  return (
    <section id="skills" className="mb-24 md:mb-32 border-y border-stone-300/70 py-5 flex items-center gap-6">
      <span className="hidden sm:block text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500 shrink-0">
        {t('skills.title')}
      </span>
      <div className="tools-carousel flex-1 min-w-0">
        <div className="tools-track items-center">
          {[...tools, ...tools].map((name, idx) => (
            <Fragment key={idx}>
              <span className="text-base font-medium text-slate-700 whitespace-nowrap">{name}</span>
              <span aria-hidden className="font-serif italic text-emerald-600/70 text-lg">✦</span>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
