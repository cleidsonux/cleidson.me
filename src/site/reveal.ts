import type { CSSProperties } from 'react';
import { calm } from './scroll';

/*
 * Entradas. Uma cena (data-cena) é um bloco que entra junto; dentro dela, cada peça diz o papel que tem (data-in):
 * titulo, leitura, foto, cartao, texto ou apoio. Os movimentos ficam em motion.css.
 * .reveal e .reveal-group são as cenas das páginas antigas.
 */

const SCENES = '[data-cena], .reveal, .reveal-group';

// Sem isto ligado nada fica escondido: com movimento reduzido, o conteúdo já nasce no lugar.
if (!calm()) document.documentElement.dataset.motion = 'on';

/** Atraso da peça dentro da cena, em milissegundos. */
export const after = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

function show(el: Element, still?: boolean) {
  el.classList.add('active');
  if (!still) {
    el.setAttribute('data-seen', '');
    return;
  }
  // já no lugar, sem animar; depois as transições (mouse, foco) voltam ao normal
  el.setAttribute('data-seen', 'now');
  requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute('data-seen', '')));
}

const waiting = () => [...document.querySelectorAll(SCENES)].filter((el) => !el.hasAttribute('data-seen'));

/** Mostra cada cena quando ela chega. O que ficou para trás em um salto aparece parado. */
export function watchScenes() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const passed = e.boundingClientRect.top < 0;
        if (!e.isIntersecting && !passed) continue;
        show(e.target, passed);
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  waiting().forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** Antes de um deslize longo: o que fica no caminho já está no lugar, para a tela não passar em branco. */
export function settleUntil(y: number) {
  for (const el of waiting()) if (el.getBoundingClientRect().top + scrollY < y - 40) show(el, true);
}

/** Na troca de página, a entrada é a da página inteira: o que já está na tela não anima de novo. */
export function settle() {
  for (const el of waiting()) if (el.getBoundingClientRect().top < innerHeight) show(el, true);
}
