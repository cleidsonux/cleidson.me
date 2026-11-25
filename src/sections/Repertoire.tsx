import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Play, Pause, SkipBack, SkipForward, GameController } from '@phosphor-icons/react';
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
              <button type="button" onClick={() => step(-1)} aria-label={t('repertoire.prev')} className="press w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10">
                <ArrowLeft weight="bold" className="text-xs" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t('repertoire.next')} className="press w-9 h-9 rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-stone-200">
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

const fmt = (ms: number) => {
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

/** Animated equalizer bars shown on the playing track. */
function Eq() {
  return (
    <span className="eq flex items-end gap-[2px] h-3 w-3.5" aria-hidden>
      <span />
      <span />
      <span />
    </span>
  );
}

/**
 * Player: the selected track large (cover + vinyl that spins while playing),
 * 30-second previews, and the track list below.
 */
function Records() {
  const { t } = useT();
  const audio = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1 of the preview
  const [elapsed, setElapsed] = useState(0);
  const track = albums[current];

  useEffect(() => {
    const el = audio.current;
    return () => el?.pause();
  }, []);

  const playIndex = (i: number) => {
    const el = audio.current;
    if (!el) return;
    if (i === current && !el.paused) {
      el.pause();
      return;
    }
    if (i !== current) {
      setCurrent(i);
      setProgress(0);
      setElapsed(0);
      el.src = albums[i].preview ?? '';
    }
    el.volume = 0.6;
    el.play().catch(() => setPlaying(false));
  };
  const toggle = () => playIndex(current);
  const step = (d: number) => playIndex((current + d + albums.length) % albums.length);

  return (
    <div className="rounded-[2rem] bg-slate-950 text-stone-200 p-6 md:p-10">
      <audio
        ref={audio}
        src={albums[0].preview}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => step(1)}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          setElapsed(el.currentTime);
          setProgress(el.duration ? el.currentTime / el.duration : 0);
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-14 items-center">
        {/* Cover with vinyl */}
        <div className="relative mx-auto md:mx-0 md:mr-20 w-52 md:w-60 aspect-square">
          <div
            className={`vinyl absolute inset-[3%] rounded-full bg-[repeating-radial-gradient(circle,#0c0a09_0_2px,#1c1917_2px_4px)] shadow-2xl ${
              playing ? 'is-playing' : ''
            }`}
          >
            {track.cover && (
              <img src={track.cover} alt="" className="absolute inset-[33%] rounded-full object-cover w-[34%] h-[34%]" />
            )}
            <span className="absolute inset-[48.5%] rounded-full bg-slate-950" />
          </div>
          <img
            key={track.cover}
            src={track.cover}
            alt={`${track.album ?? track.title} — ${track.artist}`}
            className="cover-in relative w-full h-full object-cover rounded-xl shadow-[0_30px_50px_-20px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Now playing */}
        <div className="min-w-0">
          <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400">
            {playing ? <Eq /> : <span className="w-1.5 h-1.5 rounded-full bg-stone-500" />}
            {pad(current + 1)} / {pad(albums.length)} · {t('repertoire.preview')}
          </span>
          <div key={current} className="quote-in">
            <h4 className="mt-5 font-serif italic text-4xl md:text-5xl leading-[1.05] text-white text-balance">{track.title}</h4>
            <p className="mt-3 text-base text-stone-300">{track.artist}</p>
            <p className="mt-1 text-xs font-mono uppercase tracking-[0.14em] text-stone-500">
              {track.album}
              {track.year && ` · ${track.year}`}
            </p>
          </div>

          {/* Progress */}
          <div className="mt-8 max-w-md">
            <div className="h-1 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-white rounded-full origin-left" style={{ transform: `scaleX(${progress})` }} />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] tabular-nums text-stone-500">
              <span>{fmt(elapsed * 1000)}</span>
              <span>0:30</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 flex items-center gap-3">
            <button type="button" onClick={() => step(-1)} aria-label={t('repertoire.prev')} className="press w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10">
              <SkipBack weight="fill" className="text-sm" />
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t('recomendacoes.pause') : t('repertoire.play')}
              className="press w-14 h-14 rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-stone-200"
            >
              <span className="relative w-5 h-5">
                <Pause weight="fill" className={`absolute inset-0 text-xl icon-swap ${playing ? '' : 'icon-off'}`} />
                <Play weight="fill" className={`absolute inset-0 text-xl icon-swap ${playing ? 'icon-off' : ''}`} />
              </span>
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t('repertoire.next')} className="press w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10">
              <SkipForward weight="fill" className="text-sm" />
            </button>
          </div>
        </div>
      </div>

      {/* Track list */}
      <ol className="mt-10 pt-4 border-t border-white/10">
        {albums.map((a, i) => {
          const active = i === current;
          return (
            <li key={a.title}>
              <button
                type="button"
                onClick={() => playIndex(i)}
                aria-current={active ? 'true' : undefined}
                className={`press-soft w-full grid grid-cols-[1.5rem_2.5rem_1fr_auto] items-center gap-4 px-3 py-2.5 rounded-xl text-left ${
                  active ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                <span className="font-mono text-[11px] text-stone-500 flex justify-center">
                  {active && playing ? <Eq /> : pad(i + 1)}
                </span>
                {a.cover ? (
                  <img src={a.cover} alt="" loading="lazy" className={`w-10 h-10 rounded-md object-cover ${active ? '' : 'grayscale opacity-80'}`} />
                ) : (
                  <span className="w-10 h-10 rounded-md bg-stone-700" />
                )}
                <span className="min-w-0">
                  <span className={`block text-sm font-medium truncate ${active ? 'text-white' : 'text-stone-200'}`}>{a.title}</span>
                  <span className="block text-xs text-stone-500 truncate">
                    {a.artist}
                    {a.album && ` · ${a.album}`}
                  </span>
                </span>
                <span className="font-mono text-[11px] tabular-nums text-stone-500">{a.duration ? fmt(a.duration) : ''}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 px-3 text-[10px] font-mono uppercase tracking-[0.16em] text-stone-600">{t('repertoire.via')}</p>
    </div>
  );
}

/* ───────────────────────── Games ───────────────────────── */

/** Same pattern as the books: one dark card, the selected game large, a cover picker. */
function Cartridges() {
  const { t, lang } = useT();
  const [open, setOpen] = useState(0);
  const game = games[open];
  const step = (d: number) => setOpen((o) => (o + d + games.length) % games.length);
  const aspect = (g: (typeof games)[number]) => (g.coverAspect === 'square' ? 'aspect-square' : 'aspect-[2/3]');
  return (
    <div className="rounded-[2rem] bg-slate-950 text-stone-200 p-6 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-[13rem_1fr] gap-8 md:gap-12 items-center">
        {/* Cover */}
        <div key={`c-${open}`} className="book-cover mx-auto md:mx-0 w-44 md:w-52" aria-hidden>
          <div className="relative">
            {game.cover ? (
              <img
                src={game.cover}
                alt=""
                referrerPolicy="no-referrer"
                className={`block w-full ${aspect(game)} object-cover rounded-[6px] shadow-[0_28px_40px_-14px_rgba(0,0,0,0.8)]`}
                style={{ objectPosition: game.coverPosition ?? 'center' }}
              />
            ) : (
              <div className={`w-full ${aspect(game)} rounded-[6px] bg-stone-700`} />
            )}
            <span className="pointer-events-none absolute inset-0 rounded-[6px] ring-1 ring-inset ring-white/10" />
          </div>
        </div>

        {/* Text */}
        <div className="min-w-0 flex flex-col h-full">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400">
              {pad(open + 1)} / {pad(games.length)}
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label={t('repertoire.prev')} className="press w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10">
                <ArrowLeft weight="bold" className="text-xs" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t('repertoire.next')} className="press w-9 h-9 rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-stone-200">
                <ArrowRight weight="bold" className="text-xs" />
              </button>
            </div>
          </div>
          <div key={open} className="quote-in mt-8 md:mt-auto">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-white/15 text-[10px] font-mono uppercase tracking-[0.16em] text-stone-400">
              <GameController weight="fill" className="text-xs" />
              {game.platform}
            </span>
            <h4 className="mt-4 font-serif italic text-4xl md:text-5xl leading-[1.05] text-white text-balance">{game.title}</h4>
            <p className="mt-3 text-sm font-mono uppercase tracking-[0.14em] text-stone-400">
              {game.studio}
              {game.year && ` · ${game.year}`}
            </p>
            <div className="mt-8 pt-6 border-t border-white/10 max-w-xl">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-stone-500">{t('repertoire.taught')}</span>
              <p className="mt-2 text-lg leading-relaxed text-stone-200">{game.note[lang]}</p>
            </div>
            {game.example && (
              <div className="mt-4">
                <ExampleTag dark />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Picker */}
      <div className="mt-10 border-t border-white/10 flex items-end gap-3 overflow-x-auto px-1 pt-7 pb-2">
        {games.map((g, i) => {
          const active = i === open;
          return (
            <button
              key={g.title}
              type="button"
              onClick={() => setOpen(i)}
              aria-pressed={active}
              aria-label={g.title}
              className={`press-soft shrink-0 ${g.coverAspect === 'square' ? 'w-14' : 'w-12'} rounded-[4px] overflow-hidden ring-offset-2 ring-offset-slate-950 transition-[opacity,transform] duration-300 ${
                active ? 'ring-2 ring-white -translate-y-1' : 'opacity-50 hover:opacity-90'
              }`}
            >
              {g.cover ? (
                <img
                  src={g.cover}
                  alt=""
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className={`w-full ${aspect(g)} object-cover ${active ? '' : 'grayscale'}`}
                  style={{ objectPosition: g.coverPosition ?? 'center' }}
                />
              ) : (
                <span className={`block w-full ${aspect(g)} bg-stone-700`} />
              )}
            </button>
          );
        })}
      </div>
    </div>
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
