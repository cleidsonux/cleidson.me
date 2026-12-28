import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { AWARDS } from '../../site/content';
import { useTrack } from '../../site/useTrack';
import { SectionTitle } from '../../site/SectionTitle';
import { after } from '../../site/reveal';
import { L } from '../../i18n/lang';

/*
 * Reconhecimentos: só texto. A colocação em destaque, o que foi feito e, no pé, onde e quando,
 * em carrossel de rolagem nativa (setas, dedo, trackpad e teclado).
 */

export function Awards() {
  const { track, edge, go } = useTrack();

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
          {AWARDS.map((a, i) => (
            <li key={a.event} data-in="cartao" style={after([0, 90, 160][i] ?? 160)} className="aw-card">
              <h3 className="pr-display text-[min(18cqi,2.875rem)] leading-[1.06] tracking-[-0.035em] text-balance">{a.place}</h3>
              {a.did && <p className="mt-4 text-[16px] leading-[1.45] text-pretty">{a.did}</p>}
              <p className="mt-auto flex items-baseline justify-between gap-3 pt-8 text-[14px] leading-[1.4] text-[var(--ink-2)]">
                {a.event}
                {a.year && <span className="pr-pixel shrink-0 text-[13px]">{a.year}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
