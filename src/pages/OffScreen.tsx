import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInView } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play } from '@phosphor-icons/react';
import { dayMoments } from '../data/day';
import { albums, books, games } from '../data/repertoire';
import { useTrack } from '../site/useTrack';
import { SectionTitle } from '../site/SectionTitle';
import { after } from '../site/reveal';
import { L, LANG } from '../i18n/lang';

/*
 * "Fora da tela": o dia em carrossel; livros, músicas e jogos em linhas, no mesmo grid da home e do Sobre.
 * As imagens ficam em preto e branco e ganham cor no destaque (no toque, quando estão no meio da tela).
 */

const pad = (n: number) => String(n).padStart(2, '0');
const MUTED = 'text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)]';
const QUICK = 'inline-flex min-h-11 items-center text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]';

function Pic({ src, alt = '', className, position, side, part }: { src?: string; alt?: string; className: string; position?: string; side?: boolean; part?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const middle = useInView(ref, { margin: side ? '-20% -34% -20% -34%' : '-38% 0px -38% 0px' });
  return <img ref={ref} data-in={part && 'texto'} data-color={middle} src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" className={`pr-tone object-cover ${className}`} style={{ objectPosition: position }} />;
}

function Section({ id, title, n, children }: { id: string; title: string; n: number; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="pr-grid pt-[clamp(80px,12vh,160px)]">
      <SectionTitle id={id} n={n}>{title}</SectionTitle>
      <div className="mt-4 lg:col-span-2 lg:mt-0">{children}</div>
    </section>
  );
}

function Day() {
  const { track, edge, go } = useTrack();
  return (
    <section aria-labelledby="um-dia">
      <div className="flex items-end justify-between gap-6">
        <SectionTitle id="um-dia" n={dayMoments.length}>{L('Um dia', 'A day')}</SectionTitle>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" className="aw-arrow" aria-label={L('Momentos anteriores', 'Previous moments')} aria-disabled={edge.start} onClick={() => go(-1)}><ArrowLeft aria-hidden /></button>
          <button type="button" className="aw-arrow" aria-label={L('Próximos momentos', 'Next moments')} aria-disabled={edge.end} onClick={() => go(1)}><ArrowRight aria-hidden /></button>
        </div>
      </div>
      <ul ref={track} data-cena tabIndex={0} aria-label={L('Momentos do dia, role para o lado', 'Moments of the day, scroll sideways')} className="aw-track mt-8">
        {dayMoments.map((m, i) => (
          <li key={m.image} data-in="cartao" style={after([0, 80, 145, 195][i] ?? 195)} className="ft-day ft-item">
            <div className="overflow-clip rounded-[12px]"><Pic side src={m.image} alt={m.alt[LANG]} className="aspect-[4/5] w-full" /></div>
            <p className="pr-pixel mt-4 text-[13px] text-[var(--ink-2)]">{m.time}</p>
            <h3 className="mt-1 text-[18px] font-medium leading-[1.35] tracking-[-0.02em]">{m.title[LANG].replace(/\.$/, '')}</h3>
            <p className={`mt-2 ${MUTED}`}>{m.text[LANG]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const ROW = 'ln ft-item flex gap-5 py-5 sm:gap-6';

function Books() {
  return (
    <ul>
      {books.map((b) => (
        <li key={b.title} data-cena className={ROW}>
          <Pic part src={b.cover} className="aspect-[2/3] w-[72px] flex-none self-start rounded-[4px]" />
          <div data-in="texto" style={after(70)}>
            <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em]">{b.title}</h3>
            <p className="mt-0.5 text-[15px] leading-[1.45] text-[var(--ink-2)]">{b.author}</p>
            <p className={`mt-2 max-w-[52ch] ${MUTED}`}>{b.note[LANG]}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const time = (ms = 0) => `${Math.floor(Math.round(ms / 1000) / 60)}:${pad(Math.round(ms / 1000) % 60)}`;

/** Cada música toca uma prévia de 30 segundos; uma por vez. */
function Songs() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = audio.current;
    return () => el?.pause();
  }, []);

  const toggle = (i: number) => {
    const el = audio.current;
    if (!el) return;
    if (playing === i) {
      el.pause();
      setPlaying(null);
      return;
    }
    const src = albums[i].preview ?? '';
    if (el.src !== src) {
      el.src = src;
      setProgress(0);
    }
    el.volume = 0.6;
    setPlaying(i);
    // Trocar de música interrompe o play anterior: só volta ao estado parado se esta ainda for a atual.
    el.play().catch(() => setPlaying((now) => (now === i && el.paused ? null : now)));
  };

  return (
    <>
      <audio
        ref={audio}
        preload="none"
        onEnded={() => {
          setPlaying(null);
          setProgress(0);
        }}
        onTimeUpdate={(e) => setProgress(e.currentTarget.duration ? e.currentTarget.currentTime / e.currentTarget.duration : 0)}
      />
      <ul>
        {albums.map((a, i) => {
          const on = playing === i;
          return (
            <li key={a.title} data-cena data-playing={on} className={`${ROW} items-center`}>
              <Pic part src={a.cover} className="aspect-square w-[72px] flex-none rounded-[4px]" />
              <div data-in="texto" style={after(70)} className="min-w-0 flex-1">
                <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em]">{a.title}</h3>
                <p className="mt-0.5 text-[15px] leading-[1.45] text-[var(--ink-2)]">{a.artist}</p>
                <p className="mt-0.5 text-[15px] leading-[1.45] text-[var(--muted)]">{[a.album, a.year].filter(Boolean).join(', ')}</p>
              </div>
              <span className="pr-pixel hidden text-[13px] text-[var(--ink-2)] sm:block">{time(a.duration)}</span>
              <button type="button" className="ft-play" aria-label={`${on ? L('Pausar', 'Pause') : L('Ouvir prévia de', 'Play a preview of')} ${a.title}`} onClick={() => toggle(i)}>
                {on ? <Pause aria-hidden weight="fill" /> : <Play aria-hidden weight="fill" />}
              </button>
              {on && <span aria-hidden className="absolute inset-x-0 top-[-1px] h-px origin-left bg-[var(--ink)]" style={{ transform: `scaleX(${progress})` }} />}
            </li>
          );
        })}
      </ul>
      <p className="border-t border-[var(--line)] pt-4 text-[14px] text-[var(--muted)]">{L('Prévias de 30 segundos, do iTunes.', '30-second previews from iTunes.')}</p>
    </>
  );
}

function Games() {
  return (
    <ul>
      {games.map((g) => (
        <li key={g.title} data-cena className={ROW}>
          <Pic part src={g.cover} position={g.coverPosition} className={`${g.coverAspect === 'square' ? 'aspect-square' : 'aspect-[2/3]'} w-[72px] flex-none self-start rounded-[4px]`} />
          <div data-in="texto" style={after(70)}>
            <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em]">{g.title}</h3>
            <p className="mt-0.5 text-[15px] leading-[1.45] text-[var(--ink-2)]">{[g.platform, g.year].filter(Boolean).join(', ')}</p>
            <p className={`mt-2 max-w-[52ch] ${MUTED}`}>{g.note[LANG]}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function OffScreen() {
  return (
    <div className="pr-wrap pt-[clamp(40px,8vh,88px)]">
      <header data-cena className="pb-[clamp(56px,9vh,104px)]">
        <p data-in="apoio" className="pr-label text-[var(--ink-2)]">{L('Fora da tela', 'Off screen')}</p>
        <h1 data-in="leitura" className="pr-display mt-6 max-w-[17ch] text-[clamp(2.25rem,4.6vw,4.125rem)] leading-[1.08] tracking-[-0.03em]">{L('Quem eu sou quando fecho o Figma.', 'Who I am when Figma is closed.')}</h1>
        <p data-in="texto" style={after(220)} className="mt-8 max-w-[56ch] text-[18px] leading-[1.45] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]">
          {L(
            'Um dia comum, os livros que me formaram, as músicas que tocam enquanto desenho e os jogos que me ensinaram sobre interação.',
            'An ordinary day, the books that shaped me, the songs that play while I design and the games that taught me about interaction.',
          )}
        </p>
        <nav aria-label={L('Nesta página', 'On this page')} data-in="texto" style={after(320)} className="mt-5 flex flex-wrap items-center gap-x-6 text-[15px]">
          <a href="#um-dia" className={QUICK}>{L('Um dia', 'A day')}</a>
          <a href="#livros" className={QUICK}>{L('Livros', 'Books')}</a>
          <a href="#musicas" className={QUICK}>{L('Músicas', 'Songs')}</a>
          <a href="#jogos" className={QUICK}>{L('Jogos', 'Games')}</a>
        </nav>
      </header>
      <Day />
      <Section id="livros" title={L('Livros', 'Books')} n={books.length}><Books /></Section>
      <Section id="musicas" title={L('Músicas', 'Songs')} n={albums.length}><Songs /></Section>
      <Section id="jogos" title={L('Jogos', 'Games')} n={games.length}><Games /></Section>
    </div>
  );
}
