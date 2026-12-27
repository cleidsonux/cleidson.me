import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { AWARDS } from '../../site/content';

/*
 * Reconhecimentos: um cartão com medalha para cada um, em carrossel de rolagem nativa (setas, dedo, trackpad e teclado).
 * As medalhas são gravuras: um padrão de linhas tirado do nome do evento, que engrossa para formar o número ou o símbolo.
 * Prata e bronze só para 2º e 3º lugar, e a cor do metal aparece no destaque.
 */

type Award = (typeof AWARDS)[number];

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const polygon = (r: number, sides: number) =>
  `M${range(sides).map((i) => { const a = ((i + 0.5) / sides) * Math.PI * 2; return `${(100 + r * Math.sin(a)).toFixed(2)} ${(100 - r * Math.cos(a)).toFixed(2)}`; }).join('L')}Z`;
const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

/** O traço de cada medalha, num quadro de 200 × 200. */
const LINES: Record<Award['lines'], string> = {
  quedas: range(29).map((i) => `M${2 + i * 7} 0V200`).join(''),
  octogonos: range(15).map((i) => polygon(4 + i * 7, 8)).join(''),
  mar: range(31).map((i) => `M-20 ${-5 + i * 7}${'q10 -7 20 0t20 0'.repeat(6)}`).join(''),
  sol: range(60).map((i) => { const a = (i / 60) * Math.PI * 2; return `M${(100 + 14 * Math.sin(a)).toFixed(2)} ${(100 - 14 * Math.cos(a)).toFixed(2)}L${(100 + 110 * Math.sin(a)).toFixed(2)} ${(100 - 110 * Math.cos(a)).toFixed(2)}`; }).join(''),
  pista: range(41).map((i) => `M${-200 + i * 9.9} 200l200 -200`).join(''),
  som: range(30).map((i) => ring(100, 200, 5 + i * 7)).join(''),
};
const OCTAGON = polygon(100, 8);
const DISC = ring(100, 100, 96);

function Medal({ award, id }: { award: Award; id: string }) {
  const shape = award.lines === 'octogonos' ? OCTAGON : DISC;
  const d = LINES[award.lines];
  return (
    <svg viewBox="0 0 200 200" aria-hidden className="aw-medal" data-metal={award.metal}>
      <defs>
        <clipPath id={`${id}-shape`}><path d={shape} /></clipPath>
        <clipPath id={`${id}-mark`}>
          {award.mark === 'sol' ? (
            <circle cx="100" cy="100" r="54" />
          ) : (
            <text x="100" y="100" dy={award.mark === 'α' ? '0.27em' : '0.36em'} textAnchor="middle" fontWeight="700" letterSpacing="-0.05em" fontSize={[0, 176, 112, 92][award.mark.length]}>{award.mark}</text>
          )}
        </clipPath>
      </defs>
      <path d={shape} className="aw-plate" />
      <g clipPath={`url(#${id}-shape)`} fill="none" stroke="#fff">
        <path d={d} strokeWidth="0.9" opacity="0.75" />
        <g clipPath={`url(#${id}-mark)`}><path d={d} strokeWidth={award.mark === 'sol' ? 3.4 : 5.4} /></g>
      </g>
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
