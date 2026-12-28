import { useRef, useState, type CSSProperties } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { Pause, Play } from '@phosphor-icons/react';
import { testimonialsData } from '../../data/testimonials';
import { SectionTitle } from '../../site/SectionTitle';
import { after } from '../../site/reveal';
import { L, LANG } from '../../i18n/lang';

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
/** Tempo de leitura corrida, em ms. Quem quiser mais tempo deixa o mouse em cima ou usa a pausa. */
const readingTime = (text: string) => 2500 + text.length * 18;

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
        <SectionTitle id="recomendacoes" n={N} intro={L('Nas palavras de quem trabalhou comigo. Texto original do LinkedIn.', 'In the words of people who worked with me. Translated from LinkedIn.')}>{L('Recomendações', 'Recommendations')}</SectionTitle>

        <div data-cena className="mt-6 lg:col-span-2 lg:mt-0">
        <div
          ref={box}
          data-in="texto"
          style={after(120)}
          className="recs"
          data-run={seen && !paused}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touch.current ?? e.changedTouches[0].clientX);
            if (Math.abs(dx) > 48) move(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center gap-4">
            <div role="group" aria-label={L('Escolher recomendação', 'Choose a recommendation')} className="recs-steps">
              {LIST.map((t, i) => (
                <button key={t.name} type="button" aria-label={`${L('Recomendação', 'Recommendation')} ${i + 1} ${L('de', 'of')} ${N}: ${t.name}`} aria-pressed={i === step} onClick={() => setStep(i)}>
                  <span data-done={i < step}>
                    {i === step && (
                      <i style={{ '--time': `${readingTime(t.text[LANG])}ms` } as CSSProperties} onAnimationEnd={() => move(1)} />
                    )}
                  </span>
                </button>
              ))}
            </div>
            {!still && (
              <button type="button" aria-label={paused ? L('Continuar a passagem', 'Resume') : L('Pausar a passagem', 'Pause')} onClick={() => setPaused((v) => !v)} className="recs-pause">
                {paused ? <Play aria-hidden weight="fill" /> : <Pause aria-hidden weight="fill" />}
              </button>
            )}
          </div>

          <ul className="recs-list">
            {LIST.map((t, i) => (
              <li key={t.name} data-at={i === step ? 'now' : i < step ? 'before' : 'after'}>
                <figure>
                  <blockquote className={t.text[LANG].length > 140 ? 'recs-long pr-display' : 'recs-short pr-pixel'}>{curly(t.text[LANG])}</blockquote>
                  <figcaption className="mt-7">
                    <span className="block text-[16px] lg:text-[18px]">{t.name}</span>
                    <span className="mt-1 block text-[14px] text-[var(--muted)] lg:text-[15px]">
                      {ROLE_EXTRA[t.name] ? `${t.role[LANG]} · ${ROLE_EXTRA[t.name]}` : t.role[LANG]}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </section>
  );
}
