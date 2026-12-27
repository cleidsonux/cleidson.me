import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { AWARDS } from '../../site/content';

/*
 * Reconhecimentos: um cartão com medalha para cada um, em carrossel de rolagem nativa (setas, dedo, trackpad e teclado).
 * As medalhas são gravuras: um padrão de linhas tirado do nome do evento, que engrossa para formar o número ou o símbolo.
 * Contorno, borda e fita também mudam de uma para outra; a inscrição em volta repete o evento e a colocação.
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

/** Contorno recortado: o raio varia ao longo da volta. */
const outline = (radius: (turn: number) => number) =>
  `M${range(480).map((i) => { const t = i / 480; const a = t * Math.PI * 2; const r = radius(t); return `${(100 + r * Math.sin(a)).toFixed(2)} ${(100 - r * Math.cos(a)).toFixed(2)}`; }).join('L')}Z`;
const OUTLINE: Record<Award['lines'], string> = {
  quedas: ring(100, 100, 98),
  octogonos: polygon(105, 8),
  mar: outline((t) => 95.5 + 2.8 * Math.cos(t * Math.PI * 2 * 36)),
  sol: outline((t) => 91 + 8 * Math.abs(((t * 40) % 1) * 2 - 1)),
  pista: ring(100, 100, 98),
  som: outline((t) => 96.5 + 1.8 * Math.sign(Math.cos(t * Math.PI * 2 * 60))),
};

/** Acabamento da borda, entre o contorno e a inscrição. */
function Edge({ lines }: { lines: Award['lines'] }) {
  switch (lines) {
    case 'quedas': // serrilha de moeda
      return <circle cx="100" cy="100" r="93" pathLength={150} strokeWidth="6" strokeDasharray="0.32 0.68" />;
    case 'octogonos':
      return <><path d={polygon(100.5, 8)} strokeWidth="1" /><path d={polygon(97, 8)} strokeWidth="2.6" /></>;
    case 'mar':
      return <path d={outline((t) => 91 + 2.4 * Math.cos(t * Math.PI * 2 * 36))} strokeWidth="1.3" />;
    case 'sol': // pérolas
      return <circle cx="100" cy="100" r="89.8" pathLength={80} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0 1" />;
    case 'pista': // quadriculado de chegada
      return <>{[94.2, 90.4].map((r, k) => <circle key={r} cx="100" cy="100" r={r} pathLength={144} strokeWidth="3.8" strokeDasharray="1 1" strokeDashoffset={k} />)}</>;
    case 'som':
      return <>{[93.5, 91, 88.5].map((r, k) => <circle key={r} cx="100" cy="100" r={r} strokeWidth={1.6 - k * 0.5} />)}</>;
  }
}

/** Listras da fita: [posição, largura], de 0 a 60. */
const RIBBON: Record<Award['lines'], [number, number][]> = {
  quedas: [[6, 2], [11, 2], [16, 2], [42, 2], [47, 2], [52, 2]],
  octogonos: [[8, 8], [44, 8]],
  mar: [[22, 5], [33, 5]],
  sol: [[26, 8]],
  pista: [[5, 3], [28.5, 3], [52, 3]],
  som: [[6, 5], [15, 3.5], [23, 2], [30, 1]],
};

function Medal({ award, id }: { award: Award; id: string }) {
  const { lines, mark } = award;
  const d = LINES[lines];
  return (
    <svg viewBox="0 0 200 264" aria-hidden className="aw-medal" data-metal={award.metal}>
      <defs>
        <clipPath id={`${id}-field`}><circle cx="100" cy="100" r="94" /></clipPath>
        <clipPath id={`${id}-ribbon`}><path d="M70 -40H130V24L110 47H90L70 24Z" /></clipPath>
        <clipPath id={`${id}-mark`}>
          {mark === 'sol' ? (
            <circle cx="100" cy="100" r="56" />
          ) : (
            <text x="100" y="100" dy={mark === 'α' ? '0.27em' : '0.36em'} textAnchor="middle" fontWeight="700" letterSpacing="-0.05em" fontSize={[0, 172, 104, 88][mark.length]}>{mark}</text>
          )}
        </clipPath>
        <path id={`${id}-top`} d="M24.5 100a75.5 75.5 0 0 1 151 0" />
        <path id={`${id}-base`} d="M17.5 100a82.5 82.5 0 0 0 165 0" />
      </defs>

      {/* fita e argola */}
      <path d="M70 -40H130V24L110 47H90L70 24Z" fill="#0a0a0a" />
      <g clipPath={`url(#${id}-ribbon)`} fill="#f3f3f1">
        {RIBBON[lines].map(([x, w]) => <rect key={x} x={70 + x} y="-40" width={w} height="90" />)}
      </g>
      <path d="M70 -40H130V24L110 47H90L70 24Z" fill="none" stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
      <g className="aw-metal">
        <circle cx="100" cy="52" r="9" fill="none" strokeWidth="3.4" />
        <path d="M93 72V63a7 7 0 0 1 14 0v9Z" stroke="none" />
      </g>

      <g transform="translate(0 64)">
        <path d={OUTLINE[lines]} className="aw-plate" />
        <g fill="none" stroke="#fff"><Edge lines={lines} /></g>
        <g className="aw-legend" fill="#fff">
          <text><textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">{award.event}</textPath></text>
          <text><textPath href={`#${id}-base`} startOffset="50%" textAnchor="middle">{[award.place, award.year].filter(Boolean).join(' · ')}</textPath></text>
        </g>
        {/* aro com filete de luz: dois círculos fora de centro */}
        <path d={`${ring(100, 100, 71)}${ring(101, 101.2, 69)}`} fill="#fff" fillRule="evenodd" />
        <g transform="translate(100 100) scale(0.7) translate(-100 -100)">
          <g clipPath={`url(#${id}-field)`} fill="none" stroke="#fff">
            <path d={d} strokeWidth="1" opacity="0.7" />
            <g clipPath={`url(#${id}-mark)`}><path d={d} strokeWidth={mark === 'sol' ? 3.6 : 5.5} /></g>
          </g>
        </g>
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
