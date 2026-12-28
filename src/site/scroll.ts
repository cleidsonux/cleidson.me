import Lenis from 'lenis';

/*
 * Rolagem do site. Com mouse ou trackpad, a roda ganha um pouco de inércia (Lenis); no toque e com movimento
 * reduzido, fica a rolagem nativa. Todo salto e todo deslize do site passam por aqui, para não brigarem entre si.
 */

let lenis: Lenis | null = null;

/** Movimento reduzido. Na geração do HTML não há navegador, e nada se move. */
export const calm = () => typeof matchMedia === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches;

export function startScroll() {
  if (calm() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const own = new Lenis({
    lerp: 0.14,
    autoRaf: true,
    // gesto mais horizontal que vertical é dos carrosséis
    virtualScroll: ({ deltaX, deltaY }) => Math.abs(deltaY) >= Math.abs(deltaX),
  });
  lenis = own;
  return () => {
    own.destroy();
    if (lenis === own) lenis = null;
  };
}

/** Posição da página que deixa o elemento onde a âncora nativa deixaria (abaixo do menu fixo). */
export function topOf(el: Element) {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  return Math.max(0, el.getBoundingClientRect().top + scrollY - pad - margin);
}

/** Vai direto, sem animação (troca de página). */
export function jump(y: number) {
  lenis?.resize();
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  window.scrollTo({ top: y, behavior: 'instant' });
}

/** Desliza na mesma página: perto é rápido, longe demora um pouco mais. */
export function glide(y: number) {
  if (calm()) return jump(y);
  if (!lenis) return window.scrollTo({ top: y, behavior: 'smooth' });
  const far = Math.abs(y - scrollY);
  lenis.scrollTo(y, { duration: Math.min(1.5, Math.max(0.7, far / 2600)), easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2) });
}
