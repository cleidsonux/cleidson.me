import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { AWARDS } from '../../site/content';

/*
 * Reconhecimentos: um cartão com medalha para cada um, em carrossel de rolagem nativa (setas, dedo, trackpad e teclado).
 * Medalha simples: fita, argola, disco e o número ou símbolo.
 * Prata e bronze só para 2º e 3º lugar, e a cor do metal aparece no destaque.
 */

type Award = (typeof AWARDS)[number];

/** Raios do sol da menção honrosa (Hackathon Solar). */
const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);

function Medal({ award }: { award: Award }) {
  const { mark } = award;
  return (
    <svg viewBox="0 0 200 264" aria-hidden className="aw-medal" data-metal={award.metal}>
      <path d="M74 -40H126V26L108 47H92L74 26Z" fill="#0a0a0a" />
      <g className="aw-metal">
        <circle cx="100" cy="57" r="9" fill="none" strokeWidth="3.4" />
        <circle cx="100" cy="164" r="98" stroke="none" />
      </g>
      <g transform="translate(0 64)" fill="#fff">
        <circle cx="100" cy="100" r="88" fill="none" stroke="#fff" strokeWidth="1.4" />
        {mark === 'sol' ? (
          <>
            <circle cx="100" cy="100" r="25" />
            {RAYS.map((a) => <rect key={a} x="96" y="50" width="8" height="16" transform={`rotate(${a} 100 100)`} />)}
          </>
        ) : (
          <text x="100" y="100" dy={mark === 'α' ? '0.27em' : '0.36em'} textAnchor="middle" fontWeight="600" letterSpacing="-0.05em" fontSize={[0, 128, 84, 72][mark.length]}>{mark}</text>
        )}
      </g>
    </svg>
  );
}

/** No celular, a cor aparece no cartão que está no meio da tela. */
const MIDDLE = { margin: '-30% -34% -30% -34%' } as const;

function Card({ award }: { award: Award }) {
  const ref = useRef<HTMLLIElement>(null);
  const middle = useInView(ref, MIDDLE);
  return (
    <li ref={ref} data-color={middle} className="aw-card">
      <Medal award={award} />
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
          {AWARDS.map((a) => <Card key={a.event} award={a} />)}
        </ul>
      </div>
    </section>
  );
}
