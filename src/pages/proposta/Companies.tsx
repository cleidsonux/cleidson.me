import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import { COMPANIES } from '../../site/content';
import { after } from '../../site/reveal';
import { L } from '../../i18n/lang';

/*
 * Empresas onde trabalhei: faixa infinita na base do quadro preto do topo, com as logos em branco. A faixa tem duas metades iguais e
 * anda exatamente uma metade, então a emenda não aparece. Só para no botão.
 */

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="brands-row" data-copy={hidden}>
      {COMPANIES.map((c) => (
        <li key={c.name}>
          <img src={`/media/empresas/${c.logo}`} alt={hidden ? '' : c.name} style={{ height: `calc(${c.h}px * var(--k))` }} />
          {'note' in c && <span className="pr-pixel text-[12px] text-[var(--muted)]">{c.note}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Companies() {
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  // A faixa pega embalo com a rolagem da página e volta sozinha ao passo dela.
  useEffect(() => {
    let raf = 0;
    let y = scrollY;
    let rate = 1;
    const tick = () => {
      const run = track.current?.getAnimations()[0];
      const speed = Math.abs(scrollY - y);
      y = scrollY;
      rate += (1 + Math.min(5, speed * 0.12) - rate) * 0.12;
      const rest = speed < 0.5 && Math.abs(rate - 1) < 0.02;
      if (rest) rate = 1;
      if (run) run.playbackRate = rate;
      raf = rest || !run ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener('scroll', wake, { passive: true });
    return () => {
      removeEventListener('scroll', wake);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div data-cena className="pb-[clamp(16px,3.2svh,36px)]">
      <div className="pr-topo-pad">
        <div className="ln flex items-center justify-between pt-5">
          <h2 data-in="apoio" style={after(120)} className="pr-label text-[var(--ink-2)]">{L('Empresas onde trabalhei', 'Where I’ve worked')}</h2>
          <button type="button" aria-label={paused ? L('Continuar o carrossel de empresas', 'Resume the company carousel') : L('Pausar o carrossel de empresas', 'Pause the company carousel')} onClick={() => setPaused((v) => !v)} className="recs-pause brands-pause">
            {paused ? <Play aria-hidden weight="fill" /> : <Pause aria-hidden weight="fill" />}
          </button>
        </div>
      </div>
      <div className="brands" data-in="apoio" style={after(200)} data-paused={paused}>
        <div ref={track} className="brands-track">
          {[0, 1, 2, 3].map((i) => <Row key={i} hidden={i > 0} />)}
        </div>
      </div>
    </div>
  );
}
