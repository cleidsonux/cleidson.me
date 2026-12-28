import { useEffect, useRef, useState } from 'react';

/** Carrossel de rolagem nativa (.aw-track): diz se está no começo ou no fim e anda um cartão por vez. */
export function useTrack() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const read = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    const size = new ResizeObserver(read);
    size.observe(el);
    el.addEventListener('scroll', read, { passive: true });
    return () => {
      size.disconnect();
      el.removeEventListener('scroll', read);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: calm ? 'instant' : 'smooth' });
  };

  return { track, edge, go };
}
