import { useEffect, useRef } from 'react';
import { calm } from './scroll';

/** Resultado do case. Quando é um "de → para" em porcentagem, o segundo número sobe a partir do primeiro. */
export function Figure({ value }: { value: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const [, from, to] = value.match(/^(\d+)% → (\d+)%$/) ?? [];

  useEffect(() => {
    const node = el.current;
    if (!node || calm()) return;
    const a = Number(from);
    const b = Number(to);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + 260;
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 1300));
          node.textContent = `${Math.round(a + (b - a) * (1 - (1 - t) ** 3))}%`;
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: '0px 0px -14% 0px' },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      node.textContent = `${b}%`;
    };
  }, [from, to]);

  if (!to) return value;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden>{from}% → <span ref={el} className="tabular-nums">{to}%</span></span>
    </>
  );
}
