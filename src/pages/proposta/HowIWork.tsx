import { ChatsCircle, PuzzlePiece, Stack, TreeStructure } from '@phosphor-icons/react';
import { PRINCIPLES } from '../../site/content';

/* "Como trabalho": quatro princípios, cada um com um ícone preto, um título e uma frase. Os detalhes ficam nos cases. */

const ICONS = [TreeStructure, PuzzlePiece, ChatsCircle, Stack];

export function HowIWork() {
  return (
    <section aria-labelledby="como-trabalho" className="pr-wrap pt-[clamp(80px,12vh,160px)]">
      <div className="pr-grid">
        <div>
          <h2 id="como-trabalho" className="pr-display text-[clamp(2.25rem,3.35vw,3rem)] max-[389px]:text-[2rem] leading-[1.2] tracking-[-0.02em]">
            Como trabalho
            <span aria-hidden className="pr-pixel ml-2 inline-block align-top text-[0.5em] leading-[1.7] sm:ml-3 text-[var(--ink-2)]">
              [{String(PRINCIPLES.length).padStart(2, '0')}]
            </span>
          </h2>
          <p className="mt-6 max-w-[332px] text-[18px] leading-[1.4] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]">
            Como eu trabalho, e onde cada princípio já foi posto à prova.
          </p>
        </div>
        <ol className="mt-4 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-2 lg:mt-3 lg:gap-y-10">
          {PRINCIPLES.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li key={p.title[0]} className="flex gap-4">
                <Icon aria-hidden weight="light" className="shrink-0 text-[28px] text-[var(--ink)]" />
                <div>
                  <h3 className="pr-display text-[20px] leading-[1.4] tracking-[-0.02em]">{p.title.join(' ')}</h3>
                  <p className="mt-1 max-w-[36ch] text-[16px] leading-[1.45] tracking-[-0.01em] text-[var(--muted)]">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
