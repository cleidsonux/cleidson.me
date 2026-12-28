import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigate, useNavigationType, type Location } from 'react-router-dom';
import { calm, glide, jump, startScroll, topOf } from './scroll';
import { settle, settleUntil, watchScenes } from './reveal';

/*
 * Troca de páginas. A página abre a partir do que foi clicado (a foto do case vira a capa, data-cover) e, ao sair,
 * volta para o ponto exato de onde a pessoa veio. Entrar sobe, sair desce, ir de um case ao outro anda para o lado.
 * Sem suporte a View Transitions, a troca é direta.
 */

const CASES = ['/cases/fozguide', '/cases/repassa', '/cases/favoritas', '/cases/pesquisa-contabil'];
const depth = (path: string) => (path === '/' ? 0 : path.split('/').length - 1);

function direction(from: string, to: string) {
  const a = CASES.indexOf(from);
  const b = CASES.indexOf(to);
  if (a >= 0 && b >= 0) return b > a ? 'next' : 'prev';
  return depth(to) < depth(from) ? 'out' : 'in';
}

/** A foto que liga as duas páginas, se estiver na tela. */
function findCover(paths: string[]) {
  return [...document.querySelectorAll<HTMLElement>('[data-cover]')].find((el) => {
    const r = el.getBoundingClientRect();
    return paths.includes(el.dataset.cover ?? '') && r.bottom > 80 && r.top < innerHeight - 40;
  });
}

const ready = (el?: HTMLElement) => {
  const img = el instanceof HTMLImageElement ? el : el?.querySelector('img');
  return Promise.race([img?.decode().catch(() => {}), new Promise((ok) => setTimeout(ok, 160))]);
};

/** Onde cada página foi deixada. */
const places = new Map<string, number>();

function arrive(to: Location, from: string, back: boolean) {
  const place = back ? places.get(to.pathname) : undefined;
  const target = to.hash ? document.getElementById(to.hash.slice(1)) : null;
  jump(place ?? (target ? topOf(target) : 0));
  // saiu de outro case que não o clicado (pelo "próximo"): mostra a linha dele
  const row = back && document.querySelector(`[data-cover="${from}"]`);
  if (row) {
    const r = row.getBoundingClientRect();
    if (r.bottom < 160 || r.top > innerHeight * 0.7) jump(topOf(row));
  }
  settle();
}

export function RouteStage({ children }: { children: (location: Location) => ReactNode }) {
  const location = useLocation();
  const type = useNavigationType();
  const navigate = useNavigate();
  const [shown, setShown] = useState(location);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    // ao recarregar, quem devolve a posição é o navegador
    const leave = () => { history.scrollRestoration = 'auto'; };
    addEventListener('pagehide', leave);
    const stop = startScroll();
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) jump(topOf(target));
    return () => {
      removeEventListener('pagehide', leave);
      stop();
    };
  }, []);

  useLayoutEffect(() => watchScenes(), [shown.pathname]);

  // Âncoras comuns (href="#...") passam pelo mesmo deslize dos links do menu.
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]:not(.pr-skip)');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate({ hash: a.getAttribute('href')! });
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, [navigate]);

  useLayoutEffect(() => {
    if (location === shown) return;
    const from = shown.pathname;
    const to = location.pathname;

    if (from === to) {
      const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
      const y = target && target.id !== 'top' ? topOf(target) : 0;
      settleUntil(y);
      glide(y);
      // o foco acompanha: quem navega por teclado continua a partir dali
      if (target) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      queueMicrotask(() => setShown(location));
      return;
    }

    places.set(from, scrollY);
    const back = type === 'POP' || !!(location.state as { back?: boolean } | null)?.back;
    const swap = () => {
      flushSync(() => setShown(location));
      arrive(location, from, back);
    };
    if (!document.startViewTransition || calm()) {
      queueMicrotask(swap);
      return;
    }

    const root = document.documentElement;
    root.dataset.nav = direction(from, to);
    const old = findCover([from, to]);
    if (old) old.style.viewTransitionName = 'capa';
    let cover: HTMLElement | undefined;
    const change = document.startViewTransition(async () => {
      if (old) old.style.viewTransitionName = '';
      swap();
      cover = old && findCover([from, to]);
      if (cover) {
        cover.style.viewTransitionName = 'capa';
        await ready(cover);
      }
    });
    const clear = () => {
      if (cover) cover.style.viewTransitionName = '';
    };
    change.finished.then(clear, clear);
    change.ready.catch(() => {});
  }, [location, shown, type]);

  return children(shown);
}
