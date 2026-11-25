import { useState } from 'react';
import type React from 'react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';
import { books, albums, games } from '../data/repertoire';

const pad = (n: number) => String(n).padStart(2, '0');

/** Spine palette — only ink and stone tones. */
const spineTones = [
  'bg-slate-900 text-stone-100',
  'bg-stone-300 text-slate-900',
  'bg-stone-600 text-stone-50',
  'bg-stone-200 text-slate-800',
  'bg-slate-800 text-stone-200',
];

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

const BlockTitle = ({ index, title }: { index: number; title: string }) => (
  <div className="flex items-baseline gap-3 mb-8">
    <span className="font-serif italic text-2xl text-stone-400">{pad(index)}</span>
    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h3>
  </div>
);

/** Bookshelf: spines stand on a shelf; hover lifts a book, click opens its note. */
function Shelf() {
  const { t, lang } = useT();
  const [open, setOpen] = useState(0);
  const book = books[open];
  return (
    <div>
      <BlockTitle index={1} title={t('repertoire.books')} />
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-7">
          <div className="flex items-end gap-1.5 h-72 px-2">
            {books.map((b, i) => {
              const isOpen = i === open;
              const height = 72 + ((b.title.length * 7) % 24); // varied, stable heights (%)
              return (
                <button
                  key={b.title}
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-pressed={isOpen}
                  aria-label={`${b.title} — ${b.author}`}
                  className={`book-spine relative flex items-center justify-center rounded-t-[3px] rounded-b-[1px] px-1.5 shadow-[inset_-3px_0_0_rgba(0,0,0,0.12),inset_2px_0_0_rgba(255,255,255,0.12)] ${
                    spineTones[i % spineTones.length]
                  } ${isOpen ? 'is-open' : ''}`}
                  style={{ height: `${height}%`, width: `${2.6 + (b.author.length % 4) * 0.35}rem` } as React.CSSProperties}
                >
                  <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-semibold tracking-wide whitespace-nowrap overflow-hidden text-ellipsis max-h-[90%]">
                    {b.title}
                  </span>
                  <span className="absolute top-2 inset-x-1.5 h-px bg-current opacity-30" />
                  <span className="absolute bottom-2 inset-x-1.5 h-px bg-current opacity-30" />
                </button>
              );
            })}
            {/* leaning book + bookend for character */}
            <span className="h-[62%] w-9 rounded-t-[3px] bg-stone-400/70 origin-bottom-left rotate-[8deg] ml-1" aria-hidden />
          </div>
          {/* the shelf */}
          <div className="h-3 rounded-sm bg-stone-300 shadow-[0_8px_16px_-8px_rgba(28,25,23,0.35)]" />
        </div>

        <div key={open} className="md:col-span-5 quote-in">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-500">
            {pad(open + 1)} / {pad(books.length)}
          </span>
          <h4 className="mt-3 font-serif italic text-3xl leading-tight text-slate-900">{book.title}</h4>
          <p className="mt-1 text-sm text-stone-500">{book.author}</p>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">“{book.note[lang]}”</p>
          {book.example && (
            <div className="mt-4">
              <ExampleTag />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Records: a vinyl slides out of its sleeve and spins on hover. */
function Records() {
  const { t, lang } = useT();
  return (
    <div>
      <BlockTitle index={2} title={t('repertoire.music')} />
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {albums.map((a, i) => (
          <li key={a.title} className="record group">
            <div className="relative aspect-square">
              {/* vinyl */}
              <div className="record-disc absolute inset-[4%] rounded-full bg-[repeating-radial-gradient(circle,#1c1917_0_2px,#292524_2px_4px)] shadow-lg">
                <div className="absolute inset-[34%] rounded-full bg-stone-300 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-slate-900" />
                </div>
              </div>
              {/* sleeve */}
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
    </div>
  );
}

/** Games as cartridges, each with what it taught me about design. */
function Cartridges() {
  const { t, lang } = useT();
  return (
    <div>
      <BlockTitle index={3} title={t('repertoire.games')} />
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {games.map((g, i) => (
          <li key={g.title} className="cartridge group">
            <div className="relative rounded-t-2xl rounded-b-md bg-slate-900 text-stone-100 p-3 pb-6 shadow-lg">
              {/* grip ridges */}
              <div className="flex justify-center gap-1 mb-3" aria-hidden>
                {[0, 1, 2, 3, 4].map((r) => (
                  <span key={r} className="w-6 h-1 rounded-full bg-white/10" />
                ))}
              </div>
              {/* label */}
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
              {/* contacts */}
              <div className="absolute bottom-1.5 inset-x-6 flex gap-[3px]" aria-hidden>
                {Array.from({ length: 14 }).map((_, k) => (
                  <span key={k} className="flex-1 h-2 rounded-[1px] bg-stone-400/60" />
                ))}
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 block mb-1">
                {t('repertoire.taught')}
              </span>
              {g.note[lang]}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Repertoire() {
  const { t } = useT();
  return (
    <section id="repertorio" className="mt-24 pt-16 border-t border-stone-300/70 space-y-24">
      <SectionHeader
        label={t('repertoire.label')}
        title={t('repertoire.title')}
        accent={t('repertoire.accent')}
        description={t('repertoire.description')}
      />
      <Shelf />
      <Records />
      <Cartridges />
    </section>
  );
}
