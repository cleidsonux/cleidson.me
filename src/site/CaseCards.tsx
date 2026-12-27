import type { ReactNode } from 'react';
import type { Icon } from '@phosphor-icons/react';

/*
 * Peças padrão dos cases: um só desenho para números e um só para itens com texto.
 * Sem fundo colorido: linha fina em cima, rótulo em pixel, número em Inter Display.
 */

/** Grade de números. Duas colunas a partir de 640px. */
export function StatGrid({ children }: { children: ReactNode }) {
  return <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2">{children}</dl>;
}

export function Stat({ label, value, suffix, note, lead }: { label: string; value: string; suffix?: string; note?: ReactNode; lead?: boolean }) {
  return (
    <div className="flex flex-col border-t border-[var(--ink)] pt-4">
      <dt className="pr-pixel text-[13px] leading-[1.35] text-[var(--ink-2)]">{label}</dt>
      <dd className={`pr-display mt-4 whitespace-nowrap leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)] ${lead ? 'text-[clamp(2.75rem,4.4vw,3.75rem)]' : 'text-[2.25rem]'}`}>
        {value}
        {suffix && <span className="ml-2 text-[0.45em] tracking-[-0.02em] text-[var(--ink-3)]">{suffix}</span>}
      </dd>
      {note && <dd className="mt-3 first-letter:uppercase text-[14px] leading-[1.5] text-[var(--ink-2)]">{note}</dd>}
    </div>
  );
}

/** Lista de itens: ícone, título e texto, separados por linha. */
export function ItemList({ items, icons, columns = 1 }: { items: { title: string; text: string }[]; icons?: Icon[]; columns?: 1 | 2 | 3 }) {
  const cols = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }[columns];
  return (
    <ul className={`grid gap-x-8 ${cols}`}>
      {items.map((item, i) => {
        const Ico = icons?.[i % icons.length];
        return (
          <li key={item.title} className={`border-t border-[var(--line)] py-5 ${columns === 3 ? 'space-y-3' : 'flex gap-4'}`}>
            {Ico && <Ico aria-hidden className="mt-0.5 block shrink-0 text-[20px] text-[var(--ink)]" />}
            <div>
              <h4 className="text-[15px] leading-[1.35] text-[var(--ink)]">{item.title}</h4>
              <p className="mt-1 text-[14px] leading-[1.55] text-[var(--ink-2)]">{item.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Passos ou prioridades em ordem: número, título, texto e, se houver, um detalhe embaixo. */
export function StepList({ items }: { items: { title: string; text?: string; extra?: ReactNode }[] }) {
  return (
    <ol>
      {items.map((item, i) => (
        <li key={item.title} className="grid grid-cols-[2.25rem_1fr] border-t border-[var(--line)] py-5">
          <span aria-hidden className="pr-pixel text-[13px] leading-[20px] text-[var(--ink-2)]">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h4 className="text-[15px] leading-[1.35] text-[var(--ink)]">{item.title}</h4>
            {item.text && <p className="mt-1 text-[14px] leading-[1.55] text-[var(--ink-2)]">{item.text}</p>}
            {item.extra && <div className="mt-3 text-[14px] leading-[1.55] text-[var(--ink)]">{item.extra}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Frase que fecha uma seção. */
export function Closing({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="border-t border-[var(--ink)] pt-5">
      {label && <span className="pr-pixel mb-3 block text-[13px] text-[var(--ink-2)]">{label}</span>}
      <p className="pr-display text-2xl leading-snug tracking-[-0.02em] text-[var(--ink)]">{children}</p>
    </div>
  );
}

/** Ranking em barras de uma cor só. Com `value`, mostra o número no fim da linha e a maior barra ocupa a largura toda. */
export function BarList({ title, items }: { title: string; items: { name: string; pct: number; value?: string }[] }) {
  const max = items.some((b) => b.value) ? Math.max(...items.map((b) => b.pct)) : 100;
  return (
    <div className="border-t border-[var(--ink)] pt-4">
      <h3 className="pr-pixel text-[13px] text-[var(--ink-2)]">{title}</h3>
      <ol className="mt-5 space-y-3">
        {items.map((b) => (
          <li key={b.name} className={`grid items-center gap-4 text-[14px] text-[var(--ink-2)] ${b.value ? 'grid-cols-[96px_1fr_48px] leading-[1.3] sm:grid-cols-[160px_1fr_48px]' : 'grid-cols-[88px_1fr] leading-none'}`}>
            <span>{b.name}</span>
            <span aria-hidden className="block h-1.5 bg-[var(--ink)]" style={{ width: `${(b.pct / max) * 100}%` }} />
            {b.value && <span className="text-right tabular-nums text-[var(--ink)]">{b.value}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
