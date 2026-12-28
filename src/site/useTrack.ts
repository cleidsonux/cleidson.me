import { useEffect, useRef, useState } from 'react';
import { calm } from './scroll';

/** Arrastar com o mouse, com impulso ao soltar. No toque, a rolagem nativa já faz isso. */
function drag(track: HTMLElement) {
  let from: { x: number; left: number } | null = null;
  let trail: { x: number; t: number }[] = [];
  let release = 0;
  const down = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    clearTimeout(release);
    from = { x: e.clientX, left: track.scrollLeft };
    trail = [];
  };
  const move = (e: PointerEvent) => {
    if (!from) return;
    const dx = e.clientX - from.x;
    if (!track.dataset.drag) {
      if (Math.abs(dx) < 5) return;
      track.dataset.drag = '';
      track.setPointerCapture(e.pointerId);
    }
    trail = [...trail.slice(-4), { x: e.clientX, t: e.timeStamp }];
    track.scrollLeft = from.left - dx;
  };
  const up = () => {
    if (!from) return;
    from = null;
    if (track.dataset.drag === undefined) return;
    const [a, b] = [trail[0], trail[trail.length - 1]];
    const speed = a && b && b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;
    const card = track.firstElementChild as HTMLElement;
    const step = card.offsetWidth + 12;
    const max = track.scrollWidth - track.clientWidth;
    const want = track.scrollLeft - speed * 260;
    const left = want > max - step / 2 ? max : Math.max(0, Math.round(want / step) * step);
    track.scrollTo({ left, behavior: calm() ? 'instant' : 'smooth' });
    // o encaixe nativo só volta quando o carrossel já parou no lugar
    release = window.setTimeout(() => delete track.dataset.drag, 700);
  };
  track.addEventListener('pointerdown', down);
  track.addEventListener('pointermove', move);
  track.addEventListener('pointerup', up);
  track.addEventListener('pointercancel', up);
  return () => {
    clearTimeout(release);
    track.removeEventListener('pointerdown', down);
    track.removeEventListener('pointermove', move);
    track.removeEventListener('pointerup', up);
    track.removeEventListener('pointercancel', up);
  };
}

/**
 * Carrossel de rolagem nativa (.aw-track): diz se está no começo ou no fim, anda um cartão por vez, aceita arrastar
 * com o mouse.
 */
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
    const stop = drag(el);
    return () => {
      size.disconnect();
      el.removeEventListener('scroll', read);
      stop();
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: calm() ? 'instant' : 'smooth' });
  };

  return { track, edge, go };
}
