import type { ReactNode } from 'react';
import { after } from './reveal';

/** Título de seção: sobe de trás da própria linha; o contador e a frase de apoio vêm em seguida. `page` quando é o título da página. */
export function SectionTitle({ id, n, intro, page, children }: { id: string; n?: number; intro?: string; page?: boolean; children: ReactNode }) {
  const Heading = page ? 'h1' : 'h2';
  return (
    <div data-cena>
      <Heading id={id} className="pr-display text-[clamp(2.25rem,3.35vw,3rem)] max-[389px]:text-[2rem] leading-[1.2] tracking-[-0.02em]">
        <span data-in="titulo" className="block">
          {children}
          {n != null && (
            <span aria-hidden data-in="apoio" style={after(320)} className="pr-pixel ml-2 inline-block align-top text-[0.5em] leading-[1.7] sm:ml-3 text-[var(--ink-2)]">
              [{String(n).padStart(2, '0')}]
            </span>
          )}
        </span>
      </Heading>
      {intro && (
        <p data-in="texto" style={after(110)} className="mt-6 max-w-[332px] text-[18px] leading-[1.4] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]">
          {intro}
        </p>
      )}
    </div>
  );
}
