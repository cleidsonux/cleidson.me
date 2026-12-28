import { ChatsCircle, PuzzlePiece, Stack, TreeStructure } from '@phosphor-icons/react';
import { PRINCIPLES } from '../../site/content';
import { SectionTitle } from '../../site/SectionTitle';
import { after } from '../../site/reveal';
import { L } from '../../i18n/lang';

/* "Como trabalho": quatro princípios, cada um com um ícone preto, um título e uma frase. Os detalhes ficam nos cases. */

const ICONS = [TreeStructure, PuzzlePiece, ChatsCircle, Stack];

export function HowIWork() {
  return (
    <section aria-labelledby="como-trabalho" className="pr-wrap pt-[clamp(80px,12vh,160px)]">
      <div className="pr-grid">
        <SectionTitle id="como-trabalho" n={PRINCIPLES.length} intro={L('Como eu trabalho, e onde cada princípio já foi posto à prova.', 'How I work, and where each principle has been put to the test.')}>{L('Como trabalho', 'How I work')}</SectionTitle>
        <ol data-cena className="mt-4 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-2 lg:mt-3 lg:gap-y-10">
          {PRINCIPLES.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li key={p.title[0]} data-in="texto" style={after([0, 80, 140, 190][i])} className="flex gap-4">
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
