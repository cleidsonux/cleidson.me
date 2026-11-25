import { useRef, useState } from 'react';
import type React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';
import { books, albums, games } from '../data/repertoire';

const pad = (n: number) => String(n).padStart(2, '0');

function ExampleTag({ dark = false }: { dark?: boolean }) {
  const { t } = useT();
  return (
    <span
      className={`inline-block text-[9px] font-mono uppercase tracking-[0.16em] px-1.5 py-0.5 rounded border border-dashed ${
        dark ? 'border-white/30 text-stone-400' : 'border-stone-400 text-stone-500'
      }`}
    >
      {t('repertoire.example')}
    </span>
  );
}

/* ───────────────────────── Books ───────────────────────── */

/** One dark card: the selected book large, a row of covers to pick from. */
function Shelf() {
  const { t, lang } = useT();
  const [open, setOpen] = useState(0);
  const book = books[open];
  const step = (d: number) => setOpen((o) => (o + d + books.length) % books.length);
  return (
    <div className="rounded-[2rem] bg-slate-950 text-stone-200 p-6 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
        {/* Cover */}
        <div key={`c-${open}`} className="book-cover mx-auto md:mx-0 w-40 md:w-52" aria-hidden>
          {book.cover ? (
            <div className="relative">
              <img
                src={book.cover}
                alt=""
                referrerPolicy="no-referrer"
                className="block w-full aspect-[2/3] object-cover rounded-r-[5px] rounded-l-[2px] shadow-[0_28px_40px_-14px_rgba(0,0,0,0.8)]"
              />
              <span className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/40 via-white/10 to-transparent rounded-l-[2px]" />
              <span className="pointer-events-none absolute inset-y-[4px] -right-[6px] w-[6px] rounded-r-[2px] bg-[repeating-linear-gradient(to_bottom,#e7e5e4_0_1px,#d6d3d1_1px_2px)]" />
            </div>
          ) : (
            <div className="w-full aspect-[2/3] rounded-[4px] bg-stone-700" />
          )}
        </div>

        {/* Text */}
        <div className="min-w-0 flex flex-col h-full">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400">
              {pad(open + 1)} / {pad(books.length)}
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label={t('casenav.prev')} className="press w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10">
                <ArrowLeft weight="bold" className="text-xs" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t('casenav.next')} className="press w-9 h-9 rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-stone-200">
                <ArrowRight weight="bold" className="text-xs" />
              </button>
            </div>
          </div>
          <div key={open} className="quote-in mt-8 md:mt-auto">
            <h4 className="font-serif italic text-4xl md:text-5xl leading-[1.05] text-white text-balance">{book.title}</h4>
            {book.author && <p className="mt-3 text-sm font-mono uppercase tracking-[0.14em] text-stone-400">{book.author}</p>}
            <div className="mt-8 pt-6 border-t border-white/10 max-w-xl">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-stone-500">{t('repertoire.idea')}</span>
              <p className="mt-2 text-lg leading-relaxed text-stone-200">{book.note[lang]}</p>
            </div>
            {book.example && (
              <div className="mt-4">
                <ExampleTag dark />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Picker: small covers */}
      <div className="mt-10 pt-6 border-t border-white/10 flex gap-3 overflow-x-auto px-1 pt-7 pb-2">
        {books.map((b, i) => {
          const active = i === open;
          return (
            <button
              key={b.title}
              type="button"
              onClick={() => setOpen(i)}
              aria-pressed={active}
              aria-label={b.author ? `${b.title} — ${b.author}` : b.title}
              className={`press-soft shrink-0 w-12 rounded-[3px] overflow-hidden ring-offset-2 ring-offset-slate-950 transition-[opacity,transform] duration-300 ${
                active ? 'ring-2 ring-white -translate-y-1' : 'opacity-50 hover:opacity-90'
              }`}
            >
              {b.cover ? (
                <img src={b.cover} alt="" referrerPolicy="no-referrer" loading="lazy" className={`w-full aspect-[2/3] object-cover ${active ? '' : 'grayscale'}`} />
              ) : (
                <span className="block w-full aspect-[2/3] bg-stone-700" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────── Records ───────────────────────── */

function Records() {
  const { lang } = useT();
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
      {albums.map((a, i) => (
        <li key={a.title} className="record group">
          <div className="relative aspect-square">
            <div className="record-disc absolute inset-[4%] rounded-full bg-[repeating-radial-gradient(circle,#1c1917_0_2px,#292524_2px_4px)] shadow-lg">
              <div className="absolute inset-[34%] rounded-full bg-stone-300 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-slate-900" />
              </div>
            </div>
            <div
              className={`record-sleeve absolute inset-0 rounded-md p-4 flex flex-col justify-between shadow-md ${
                i % 2 ? 'bg-stone-200 text-slate-900' : 'bg-slate-900 text-stone-100'
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">{pad(i + 1)}</span>
              <span className="font-serif italic text-xl leading-tight">{a.title}</span>
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-900">{a.artist}</p>
          {a.note && <p className="text-sm text-stone-500">{a.note[lang]}</p>}
          {a.example && (
            <div className="mt-2">
              <ExampleTag />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Cartridges ───────────────────────── */

function Cartridges() {
  const { t, lang } = useT();
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {games.map((g, i) => (
        <li key={g.title} className="cartridge group">
          <div className="relative rounded-t-2xl rounded-b-md bg-slate-900 text-stone-100 p-3 pb-6 shadow-lg">
            <div className="flex justify-center gap-1 mb-3" aria-hidden>
              {[0, 1, 2, 3, 4].map((r) => (
                <span key={r} className="w-6 h-1 rounded-full bg-white/10" />
              ))}
            </div>
            <div className="rounded-lg bg-stone-200 text-slate-900 p-4 min-h-[8.5rem] flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500">
                {pad(i + 1)} · {g.platform}
              </span>
              <span className="mt-2 font-semibold text-lg leading-tight">{g.title}</span>
              {g.example && (
                <span className="mt-auto pt-3">
                  <ExampleTag />
                </span>
              )}
            </div>
            <div className="absolute bottom-1.5 inset-x-6 flex gap-[3px]" aria-hidden>
              {Array.from({ length: 14 }).map((_, k) => (
                <span key={k} className="flex-1 h-2 rounded-[1px] bg-stone-400/60" />
              ))}
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 block mb-1">{t('repertoire.taught')}</span>
            {g.note[lang]}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Tabs ───────────────────────── */

type TabId = 'books' | 'music' | 'games';

export function Repertoire() {
  const { t } = useT();
  const [tab, setTab] = useState<TabId>('books');
  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: 'books', label: t('repertoire.books'), count: books.length },
    { id: 'music', label: t('repertoire.music'), count: albums.length },
    { id: 'games', label: t('repertoire.games'), count: games.length },
  ];
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    setTab(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <section id="repertorio" className="mt-24 pt-16 border-t border-stone-300/70">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <SectionHeader
          label={t('repertoire.label')}
          title={t('repertoire.title')}
          accent={t('repertoire.accent')}
          description={t('repertoire.description')}
        />

        {/* Segmented tabs with a sliding indicator */}
        <div role="tablist" aria-label={t('repertoire.label')} className="relative flex shrink-0 rounded-full bg-stone-200/70 p-1 w-fit">
          {tabs.map((tb, i) => {
            const active = tab === tb.id;
            return (
              <button
                key={tb.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`tab-${tb.id}`}
                aria-selected={active}
                aria-controls={`panel-${tb.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(tb.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`press-soft relative px-4 py-2 rounded-full text-sm font-medium ${active ? 'text-white' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {active && (
                  <motion.span
                    layoutId="repertoire-tab"
                    className="absolute inset-0 rounded-full bg-slate-900"
                    transition={{ type: 'spring', duration: 0.35, bounce: 0.1 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  {tb.label}
                  <span className={`font-mono text-[10px] ${active ? 'text-stone-400' : 'text-stone-400'}`}>{pad(tb.count)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div key={tab} id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="tab-panel mt-12 lg:min-h-[28rem]">
        {tab === 'books' && <Shelf />}
        {tab === 'music' && <Records />}
        {tab === 'games' && <Cartridges />}
      </div>
    </section>
  );
}
