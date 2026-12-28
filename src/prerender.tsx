/* eslint-disable react-refresh/only-export-components -- não é código do navegador */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { BASE, pathIn, LANG } from './i18n/lang';
import { headFor, PAGES, SITE } from './site/seo';

/* Usado só por scripts/prerender.mjs, na hora de publicar: gera o HTML pronto de cada página. */
export { headFor, SITE };
export const paths = Object.keys(PAGES);
export const htmlLang = LANG === 'pt' ? 'pt-BR' : 'en';
export const fileFor = (path: string) => `${pathIn(LANG, path).slice(1)}/index.html`.replace(/^\//, '');
export const bodyFor = (path: string) =>
  renderToString(
    <StaticRouter basename={BASE || undefined} location={pathIn(LANG, path)}>
      <App />
    </StaticRouter>,
  );
