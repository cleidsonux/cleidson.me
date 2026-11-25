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

/* ───────────────────────── Bookshelf ───────────────────────── */

/** Spine styles — only ink and stone, each with its own small detail. */
const spineStyles = [
  { body: 'bg-slate-900 text-stone-100', band: 'bg-stone-300', detail: 'bands' },
  { body: 'bg-stone-200 text-slate-900', band: 'bg-slate-900', detail: 'block' },
  { body: 'bg-stone-600 text-stone-50', band: 'bg-stone-200', detail: 'dot' },
  { body: 'bg-stone-300 text-slate-900', band: 'bg-stone-600', detail: 'bands' },
  { body: 'bg-slate-800 text-stone-200', band: 'bg-stone-400', detail: 'block' },
];

function Spine({ i, title, author, open, onSelect }: { i: number; title: string; author: string; open: boolean; onSelect: () => void }) {
  const st = spineStyles[i % spineStyles.length];
  // Stable, varied proportions derived from the text.
  const height = 78 + ((title.length * 7) % 20);
  // Longer titles make thicker books, so the title fits in one or two lines.
  const width = Math.min(5.4, 2.9 + title.length * 0.075);
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={open}
      aria-label={author ? `${title} — ${author}` : title}
      className={`book-spine group relative flex flex-col items-center justify-between rounded-t-[4px] rounded-b-[2px] py-3 ${st.body} ${open ? 'is-open' : ''}`}
      style={{ height: `${height}%`, width: `${width}rem` } as React.CSSProperties}
    >
      {/* paper edge + depth */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-white/15 rounded-l-[4px]" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-[4px] bg-black/15 rounded-r-[4px]" />

      {/* top detail */}
      {st.detail === 'bands' && (
        <span className="flex flex-col gap-[3px] w-[60%]">
          <span className={`h-[2px] ${st.band}`} />
          <span className={`h-[2px] ${st.band} opacity-60`} />
        </span>
      )}
      {st.detail === 'block' && <span className={`w-[62%] h-4 rounded-[2px] ${st.band}`} />}
      {st.detail === 'dot' && <span className={`w-2.5 h-2.5 rounded-full ${st.band}`} />}

      <span className="[writing-mode:vertical-rl] rotate-180 flex-1 min-h-0 w-full flex items-center justify-center gap-1.5 py-3 px-1 overflow-hidden">
        <span className="text-[12px] font-semibold leading-[1.15] tracking-wide text-center">{title}</span>
        {author && <span className="text-[8.5px] font-mono uppercase tracking-[0.14em] opacity-60 whitespace-nowrap">{author}</span>}
      </span>

      {/* foot: index mark */}
      <span className="font-serif italic text-[13px] leading-none opacity-70">{pad(i + 1)}</span>
    </button>
  );
}

function Shelf() {
  const { t, lang } = useT();
  const [open, setOpen] = useState(0);
  const book = books[open];
  const step = (d: number) => setOpen((o) => (o + d + books.length) % books.length);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
      {/* Scene */}
      <div className="lg:col-span-7 relative rounded-[2rem] bg-white/50 border border-stone-200 overflow-hidden px-6 pt-10 flex flex-col justify-end">
        {/* soft wall light */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,255,255,0.9),transparent_60%)]" />
        <div className="relative flex items-end gap-[6px] h-[23rem] pl-2">
          {books.map((b, i) => (
            <Spine key={b.title} i={i} title={b.title} author={b.author} open={i === open} onSelect={() => setOpen(i)} />
          ))}
          {/* a leaning book and a small plant for character */}
          <span className="h-[58%] w-10 rounded-t-[4px] bg-stone-400/70 origin-bottom-left rotate-[9deg] ml-2" aria-hidden />
          <span className="ml-auto mr-2 mb-0 flex flex-col items-center" aria-hidden>
            <span className="relative w-14 h-16">
              <span className="absolute left-1/2 bottom-0 w-[3px] h-12 bg-stone-500 -translate-x-1/2" />
              <span className="absolute left-[18%] top-1 w-6 h-9 rounded-[60%_40%_60%_40%] bg-stone-500/80 -rotate-[25deg]" />
              <span className="absolute right-[14%] top-3 w-6 h-9 rounded-[40%_60%_40%_60%] bg-stone-600/80 rotate-[25deg]" />
            </span>
            <span className="w-12 h-10 rounded-b-xl rounded-t-sm bg-slate-900" />
          </span>
        </div>
        {/* the plank */}
        <div className="relative -mx-6 h-5 bg-gradient-to-b from-stone-300 to-stone-400/80 shadow-[0_14px_24px_-10px_rgba(28,25,23,0.45)]" />
        <div className="relative -mx-6 h-10 bg-gradient-to-b from-stone-200/60 to-transparent" />
      </div>

      {/* Open book */}
      <div className="lg:col-span-5 rounded-[2rem] bg-slate-950 text-stone-200 p-8 flex flex-col">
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
        <div key={open} className="quote-in mt-auto pt-10">
          {book.cover && (
            <div className="book-cover mb-8 w-28 md:w-32" aria-hidden>
              <div className="relative">
                <img
                  src={book.cover}
                  alt=""
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="block w-full aspect-[2/3] object-cover rounded-r-[4px] rounded-l-[2px] shadow-[0_20px_30px_-12px_rgba(0,0,0,0.7)]"
                />
                {/* spine crease + page edge */}
                <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent rounded-l-[2px]" />
                <span className="pointer-events-none absolute inset-y-[3px] -right-[5px] w-[5px] rounded-r-[2px] bg-[repeating-linear-gradient(to_bottom,#e7e5e4_0_1px,#d6d3d1_1px_2px)]" />
              </div>
            </div>
          )}
          <h4 className="font-serif italic text-4xl leading-[1.05] text-white text-balance">{book.title}</h4>
          {book.author && <p className="mt-3 text-sm font-mono uppercase tracking-[0.14em] text-stone-400">{book.author}</p>}
          <div className="mt-8 pt-6 border-t border-white/10">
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
          <p className="text-sm text-stone-500">{a.note[lang]}</p>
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
