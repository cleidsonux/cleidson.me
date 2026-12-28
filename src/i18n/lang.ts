/*
 * Idioma do site. Quem manda é o endereço: /en/... é inglês, o resto é português. Trocar de idioma é ir para o outro
 * endereço, então o idioma não muda com a página aberta e pode ser lido em qualquer arquivo.
 * A detecção de quem chega (idioma do navegador) roda antes da página, em index.html.
 */
export type SiteLang = 'pt' | 'en';

export const LANG: SiteLang = /^\/en(\/|$)/.test(globalThis.location?.pathname ?? '/') ? 'en' : 'pt';

/** Começo de todos os endereços do idioma atual. */
export const BASE = LANG === 'en' ? '/en' : '';
export const atHome = () => window.location.pathname.replace(/\/$/, '') === BASE;

/** Escolhe entre o texto em português e o texto em inglês. */
export const L = <T,>(pt: T, en: T): T => (LANG === 'en' ? en : pt);

/** Endereço de uma página do site (sem o /en) em um idioma. */
export const pathIn = (lang: SiteLang, page: string) => (lang === 'pt' ? page : `/en${page === '/' ? '' : page}`);

/** A escolha feita no site vale mais que o idioma do navegador (lida em index.html). */
export function rememberLang(lang: SiteLang) {
  try {
    localStorage.setItem('portfolio-lang', lang);
  } catch {
    /* sem armazenamento, a escolha vale só para esta visita */
  }
}
