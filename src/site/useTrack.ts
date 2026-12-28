import { useEffect, useRef, useState } from 'react';
import { calm } from './scroll';

/** Medalha pendurada: mola pouco amortecida puxada pela velocidade do carrossel. Cada uma tem o seu peso. */
function hang(track: HTMLElement, selector: string) {
  const pieces = [...track.querySelectorAll<SVGElement>(selector)].map((el, i) => ({ el, a: 0, v: 0, k: 70 + ((i * 37) % 5) * 9 }));
  let raf = 0;
  let last = 0;
  let x = track.scrollLeft;
  const tick = (now: number) => {
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
    last = now;
    const speed = (track.scrollLeft - x) / dt;
    x = track.scrollLeft;
    const pull = Math.max(-13, Math.min(13, -speed * 0.011));
    let moving = Math.abs(speed) > 1;
    for (const p of pieces) {
      p.v += (p.k * (pull - p.a) - 5.5 * p.v) * dt;
      p.a += p.v * dt;
      if (Math.abs(p.a) > 0.05 || Math.abs(p.v) > 0.5) moving = true;
      p.el.style.rotate = `${p.a.toFixed(2)}deg`;
    }
    raf = moving ? requestAnimationFrame(tick) : 0;
    if (!moving) for (const p of pieces) p.el.style.rotate = '';
  };
  const wake = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  // o mouse que chega no cartão dá um empurrão na medalha
  const nudge = (e: PointerEvent) => {
    const card = (e.target as Element).closest?.('li');
    const p = e.pointerType === 'mouse' && card && !card.contains(e.relatedTarget as Node | null) && pieces.find(({ el }) => card.contains(el));
    if (!p) return;
    p.v += e.movementX < 0 ? 46 : -46;
    wake();
  };
  track.addEventListener('scroll', wake, { passive: true });
  track.addEventListener('pointerover', nudge);
  return () => {
    track.removeEventListener('scroll', wake);
    track.removeEventListener('pointerover', nudge);
    cancelAnimationFrame(raf);
  };
}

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
 * com o mouse e, se houver peças penduradas (hanging), elas balançam com o movimento.
 */
export function useTrack(hanging?: string) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const read = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    const size = new ResizeObserver(read);
    size.observe(el);
    el.addEventListener('scroll', read, { passive: true });
    const stops = [drag(el), hanging && !calm() ? hang(el, hanging) : () => {}];
    return () => {
      size.disconnect();
      el.removeEventListener('scroll', read);
      stops.forEach((stop) => stop());
    };
  }, [hanging]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: calm() ? 'instant' : 'smooth' });
  };

  return { track, edge, go };
}
