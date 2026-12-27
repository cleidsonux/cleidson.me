import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInView } from 'motion/react';
import { ArrowLeft, ArrowRight, Lightbulb, PresentationChart, Star } from '@phosphor-icons/react';
import { AWARDS } from '../../site/content';

/*
 * Reconhecimentos: um cartão com medalha para cada um, em carrossel de rolagem nativa (setas, dedo, trackpad e teclado).
 * Prata e bronze só para 2º e 3º lugar; os que não são pódio têm medalha preta. Prata e bronze mostram a cor do metal no destaque.
 */

type Award = (typeof AWARDS)[number];

const METAL = {
  prata: { light: '#f6f7f9', mid: '#b7bdc8', dark: '#7b828f', ink: '#3b414c' },
  bronze: { light: '#f5d3b3', mid: '#c98a55', dark: '#87512c', ink: '#55300f' },
  preta: { light: '#8b8b88', mid: '#3d3d3b', dark: '#131312', ink: '#ffffff' },
} as const;
const ICON = { estrela: Star, ideia: Lightbulb, palco: PresentationChart } as const;

function Medal({ award, id }: { award: Award; id: string }) {
  const m = METAL[award.metal];
  let mark: ReactNode;
  if (award.mark in ICON) {
    const Icon = ICON[award.mark as keyof typeof ICON];
    mark = <Icon x={74} y={126} width={52} height={52} color={m.ink} weight="light" />;
  } else {
    mark = (
      <text x="100" y="152" textAnchor="middle" dominantBaseline="central" fill={m.ink} className="pr-pixel" fontSize={award.mark.length > 1 ? 36 : 62} letterSpacing="-2">
        {award.mark}
      </text>
    );
  }
  return (
    <svg viewBox="0 0 200 226" aria-hidden className="aw-medal">
      <defs>
        <linearGradient id={`${id}-face`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={m.light} />
          <stop offset="0.5" stopColor={m.mid} />
          <stop offset="1" stopColor={m.dark} />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0.85" y1="1" x2="0.15" y2="0">
          <stop offset="0" stopColor={m.light} />
          <stop offset="0.5" stopColor={m.mid} />
          <stop offset="1" stopColor={m.dark} />
        </linearGradient>
      </defs>
      <path d="M126 -10h36L112 92H76Z" fill="#0a0a0a" />
      <path d="M38 -10h36l50 102H88Z" fill="#2b2b2a" />
      <path d="M52 -10h8l50 102h-8Z" fill="#fff" opacity="0.85" />
      <rect x="84" y="82" width="32" height="14" rx="4" fill={`url(#${id}-rim)`} />
      <circle cx="100" cy="152" r="66" fill={`url(#${id}-rim)`} />
      <circle cx="100" cy="152" r="66" fill="none" stroke={m.mid} strokeWidth="5" strokeLinecap="round" strokeDasharray="0 8.639" />
      <circle cx="100" cy="152" r="56" fill={`url(#${id}-face)`} />
      <circle cx="100" cy="152" r="48" fill="none" stroke={m.ink} strokeOpacity="0.35" strokeWidth="1" />
      {mark}
    </svg>
  );
}

/** No celular, a cor aparece no cartão que está no meio da tela. */
const MIDDLE = { margin: '-30% -34% -30% -34%' } as const;

function Card({ award, id }: { award: Award; id: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const middle = useInView(ref, MIDDLE);
  return (
    <li ref={ref} data-color={middle} className="aw-card">
      <Medal award={award} id={id} />
      <div className="mt-auto">
        <h3 className="pr-display text-[22px] leading-[1.25] tracking-[-0.02em]">{award.place}</h3>
        <p className="mt-1 flex items-baseline justify-between gap-3 text-[15px] leading-[1.4] text-[var(--ink-2)]">
          {award.event}
          {award.year && <span className="pr-pixel shrink-0 text-[13px]">{award.year}</span>}
        </p>
      </div>
    </li>
  );
}

export function Awards() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const read = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    const size = new ResizeObserver(read);
    size.observe(el);
    el.addEventListener('scroll', read, { passive: true });
    return () => {
      size.disconnect();
      el.removeEventListener('scroll', read);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: calm ? 'instant' : 'smooth' });
  };

  return (
    <section aria-labelledby="reconhecimentos" className="pr-wrap pt-[clamp(80px,12vh,160px)]">
      <div className="pr-grid">
        <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-start">
          <div>
            <h2 id="reconhecimentos" className="pr-display text-[clamp(2.25rem,3.35vw,3rem)] leading-[1.2] tracking-[-0.02em]">
              Reconhecimentos
              <span aria-hidden className="pr-pixel ml-3 inline-block align-top text-[0.62em] leading-[1.6] text-[var(--ink-2)]">
                [{String(AWARDS.length).padStart(2, '0')}]
              </span>
            </h2>
            <p className="mt-6 max-w-[332px] text-[18px] leading-[1.4] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]">Hackathons e programas de inovação.</p>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" className="aw-arrow" aria-label="Reconhecimentos anteriores" aria-disabled={edge.start} onClick={() => go(-1)}><ArrowLeft aria-hidden /></button>
            <button type="button" className="aw-arrow" aria-label="Próximos reconhecimentos" aria-disabled={edge.end} onClick={() => go(1)}><ArrowRight aria-hidden /></button>
          </div>
        </div>
        <ul ref={track} tabIndex={0} aria-label="Reconhecimentos, role para o lado" className="aw-track mt-4 lg:col-span-2 lg:mt-0">
          {AWARDS.map((a, i) => <Card key={a.event} award={a} id={`aw${i}`} />)}
        </ul>
      </div>
    </section>
  );
}
