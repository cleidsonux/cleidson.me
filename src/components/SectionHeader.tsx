import type { ReactNode } from 'react';

/**
 * Editorial section header shared by every section:
 * mono eyebrow → large sans title with an optional serif-italic accent → lede.
 */
export function SectionHeader({
  label,
  title,
  accent,
  description,
  tone = 'light',
  className = '',
}: {
  label: string;
  title: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    <div className={className}>
      <div className="flex items-center gap-2.5 mb-6">
        <span className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-emerald-400' : 'bg-emerald-600'}`} />
        <span className={`text-[11px] font-mono uppercase tracking-[0.18em] ${dark ? 'text-emerald-300' : 'text-emerald-700'}`}>
          {label}
        </span>
      </div>
      <h2
        className={`text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02] text-balance ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
        {accent && (
          <>
            {' '}
            <span className={`font-serif italic font-normal tracking-normal ${dark ? 'text-slate-400' : 'text-stone-500'}`}>
              {accent}
            </span>
          </>
        )}
      </h2>
      {description && (
        <p className={`mt-6 text-base md:text-lg leading-relaxed max-w-xl ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
