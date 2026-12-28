import { useRef } from 'react';
import { useInView } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { AWARDS } from '../../site/content';
import { useTrack } from '../../site/useTrack';
import { SectionTitle } from '../../site/SectionTitle';
import { after } from '../../site/reveal';
import { L } from '../../i18n/lang';

/*
 * Reconhecimentos: um cartão com medalha para cada um, em carrossel de rolagem nativa (setas, dedo, trackpad e teclado).
 * Medalha simples: fita, argola, borda e o número ou símbolo, sem preenchimento.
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
        <circle cx="100" cy="164" r="94" fill="none" strokeWidth="8" />
      </g>
      <g transform="translate(0 64)" className="aw-metal">
        {mark === 'sol' ? (
          <>
            <circle cx="100" cy="100" r="25" />
            {RAYS.map((a) => <rect key={a} x="96" y="50" width="8" height="16" transform={`rotate(${a} 100 100)`} />)}
          </>
        ) : (
          <text x="100" y="100" dx="-0.025em" dy={mark === 'α' ? '0.27em' : '0.36em'} textAnchor="middle" fontWeight="600" letterSpacing="-0.05em" fontSize={[0, 128, 84, 72][mark.length]}>{mark}</text>
        )}
      </g>
    </svg>
  );
}

/** No celular, a cor aparece no cartão que está no meio da tela. */
const MIDDLE = { margin: '-30% -34% -30% -34%' } as const;

function Card({ award, i }: { award: Award; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const middle = useInView(ref, MIDDLE);
  return (
    <li ref={ref} data-color={middle} data-in="cartao" style={after([0, 90, 160][i] ?? 160)} className="aw-card">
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
  const { track, edge, go } = useTrack('.aw-medal');

  return (
    <section aria-labelledby="reconhecimentos" className="pr-wrap pt-[clamp(80px,12vh,160px)]">
      <div className="pr-grid">
        <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-start">
          <SectionTitle id="reconhecimentos" n={AWARDS.length} intro={L('Hackathons e programas de inovação.', 'Hackathons and innovation programs.')}>{L('Reconhecimentos', 'Awards')}</SectionTitle>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" className="aw-arrow" aria-label={L('Reconhecimentos anteriores', 'Previous awards')} aria-disabled={edge.start} onClick={() => go(-1)}><ArrowLeft aria-hidden /></button>
            <button type="button" className="aw-arrow" aria-label={L('Próximos reconhecimentos', 'Next awards')} aria-disabled={edge.end} onClick={() => go(1)}><ArrowRight aria-hidden /></button>
          </div>
        </div>
        <ul ref={track} data-cena tabIndex={0} aria-label={L('Reconhecimentos, role para o lado', 'Awards, scroll sideways')} className="aw-track mt-4 lg:col-span-2 lg:mt-0">
          {AWARDS.map((a, i) => <Card key={a.event} award={a} i={i} />)}
        </ul>
      </div>
    </section>
  );
}
