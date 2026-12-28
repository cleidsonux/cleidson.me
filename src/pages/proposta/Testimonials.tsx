import { useRef, useState, type CSSProperties } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { Pause, Play } from '@phosphor-icons/react';
import { testimonialsData } from '../../data/testimonials';

/*
 * Recomendações: uma por vez. O trecho ativo do stepper se enche no tempo de leitura do texto e, quando
 * termina, passa para a próxima. Para com o mouse em cima, com foco do teclado, fora da tela ou no botão.
 */

const curly = (t: string) => t.replace(/^"/, '“').replace(/"$/, '”');
const ORDER = ['Larissa Rech', 'Victoria Drapala Lacerda', 'Camila Galindo Dantas'];
/** Empresa de quem recomenda, quando o próprio texto diz (Victoria cita o Repassa). */
const ROLE_EXTRA: Record<string, string> = { 'Victoria Drapala Lacerda': 'Repassa' };
const rank = (name: string) => (ORDER.includes(name) ? ORDER.indexOf(name) : 99);
const LIST = [...testimonialsData].sort((a, b) => rank(a.name) - rank(b.name));
const N = LIST.length;
const pad = (n: number) => String(n).padStart(2, '0');
const readingTime = (text: string) => 3500 + text.length * 28;

export function Testimonials() {
  const still = !!useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.4 });
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const move = (by: number) => setStep((s) => (s + by + N) % N);

  return (
    <section aria-labelledby="recomendacoes" className="pr-wrap pt-[clamp(80px,12vh,160px)]">
      <div className="pr-grid">
        <div>
          <h2 id="recomendacoes" className="pr-display text-[clamp(2.25rem,3.35vw,3rem)] max-[389px]:text-[2rem] leading-[1.2] tracking-[-0.02em]">
            Recomendações
            <span aria-hidden className="pr-pixel ml-2 inline-block align-top text-[0.5em] leading-[1.7] sm:ml-3 text-[var(--ink-2)]">[{pad(N)}]</span>
          </h2>
          <p className="mt-6 max-w-[332px] text-[18px] leading-[1.4] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]">
            Nas palavras de quem trabalhou comigo. Texto original do LinkedIn.
          </p>
        </div>

        <div
          ref={box}
          className="recs mt-6 lg:col-span-2 lg:mt-0"
          data-run={seen && !paused}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touch.current ?? e.changedTouches[0].clientX);
            if (Math.abs(dx) > 48) move(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center gap-4">
            <div role="group" aria-label="Escolher recomendação" className="recs-steps">
              {LIST.map((t, i) => (
                <button key={t.name} type="button" aria-label={`Recomendação ${i + 1} de ${N}: ${t.name}`} aria-pressed={i === step} onClick={() => setStep(i)}>
                  <span data-done={i < step}>
                    {i === step && (
                      <i style={{ '--time': `${readingTime(t.text.pt)}ms` } as CSSProperties} onAnimationEnd={() => move(1)} />
                    )}
                  </span>
                </button>
              ))}
            </div>
            {!still && (
              <button type="button" aria-label={paused ? 'Continuar a passagem' : 'Pausar a passagem'} onClick={() => setPaused((v) => !v)} className="recs-pause">
                {paused ? <Play aria-hidden weight="fill" /> : <Pause aria-hidden weight="fill" />}
              </button>
            )}
          </div>

          <ul className="recs-list">
            {LIST.map((t, i) => (
              <li key={t.name} data-at={i === step ? 'now' : i < step ? 'before' : 'after'}>
                <figure>
                  <blockquote className={t.text.pt.length > 140 ? 'recs-long pr-display' : 'recs-short pr-pixel'}>{curly(t.text.pt)}</blockquote>
                  <figcaption className="mt-7">
                    <span className="block text-[16px] lg:text-[18px]">{t.name}</span>
                    <span className="mt-1 block text-[14px] text-[var(--muted)] lg:text-[15px]">
                      {ROLE_EXTRA[t.name] ? `${t.role.pt} · ${ROLE_EXTRA[t.name]}` : t.role.pt}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
