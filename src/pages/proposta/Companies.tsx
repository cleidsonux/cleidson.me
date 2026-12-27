import { useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import { COMPANIES } from '../../site/content';

/*
 * Empresas onde trabalhei: faixa infinita com as logos em preto e branco. A faixa tem duas metades iguais e
 * anda exatamente uma metade, então a emenda não aparece. Para com o mouse em cima ou no botão.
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
  return (
    <div className="pt-[clamp(32px,5vh,52px)]">
      <div className="pr-wrap">
        <div className="flex items-center justify-between border-t border-[var(--line)] pt-5">
          <h2 className="pr-label text-[var(--ink-2)]">Empresas onde trabalhei</h2>
          <button type="button" aria-label={paused ? 'Continuar o carrossel de empresas' : 'Pausar o carrossel de empresas'} onClick={() => setPaused((v) => !v)} className="recs-pause brands-pause">
            {paused ? <Play aria-hidden weight="fill" /> : <Pause aria-hidden weight="fill" />}
          </button>
        </div>
      </div>
      <div className="brands" data-paused={paused}>
        <div className="brands-track">
          {[0, 1, 2, 3].map((i) => <Row key={i} hidden={i > 0} />)}
        </div>
      </div>
    </div>
  );
}
