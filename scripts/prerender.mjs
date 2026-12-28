/*
 * Depois do vite build: escreve o HTML pronto de cada página, em português e em inglês, com as tags de busca e de
 * prévia de link (que o LinkedIn, o WhatsApp e os buscadores leem sem rodar JavaScript), o sitemap e a página 404.
 * No navegador, o React assume a página ao carregar.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const DIST = resolve('dist');
const TMP = resolve('node_modules/.prerender');

await build({
  logLevel: 'warn',
  ssr: { noExternal: true },
  build: { ssr: 'src/prerender.tsx', outDir: TMP, emptyOutDir: true, copyPublicDir: false },
});

const template = await readFile(join(DIST, 'index.html'), 'utf8');
const SEO = /<!--seo-->[\s\S]*<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO.test(template) || !template.includes(ROOT)) throw new Error('index.html mudou: faltam as marcas <!--seo--> ou o #root');

async function write(file, { head, body = '', lang }) {
  const html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(SEO, () => head)
    .replace(ROOT, () => `<div id="root">${body}</div>`);
  await mkdir(dirname(join(DIST, file)), { recursive: true });
  await writeFile(join(DIST, file), html);
}

// O idioma é lido do endereço uma vez só (src/i18n/lang.ts), por isso o código é carregado uma vez para cada um.
const load = (pathname) => {
  globalThis.location = { pathname };
  return import(`${pathToFileURL(join(TMP, 'prerender.js')).href}?at=${pathname}`);
};
const pt = await load('/');
const en = await load('/en');

let pages = 0;
for (const site of [pt, en]) {
  for (const path of site.paths) {
    await write(site.fileFor(path), { head: site.headFor(path), body: site.bodyFor(path), lang: site.htmlLang });
    pages += 1;
  }
}

// Endereços que só existem no navegador (captura do laboratório) e os que não existem.
await write('app.html', { head: '<title>Cleidson Franklin · Product Designer</title>\n<meta name="robots" content="noindex" />', lang: 'pt-BR' });
await write('404.html', { head: pt.headFor('/404'), lang: 'pt-BR' });

const loc = (site, path) => site.headFor(path).match(/rel="canonical" href="([^"]+)"/)[1];
const urls = pt.paths.flatMap((path) => {
  const both = { 'pt-BR': loc(pt, path), en: loc(en, path) };
  const links = Object.entries({ ...both, 'x-default': both['pt-BR'] }).map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`);
  return Object.values(both).map((u) => `  <url>\n    <loc>${u}</loc>\n${links.join('\n')}\n  </url>`);
});
await writeFile(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
);
await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${pt.SITE}/sitemap.xml\n`);
await rm(TMP, { recursive: true, force: true });
console.log(`✓ ${pages} páginas prontas, sitemap com ${urls.length} endereços`);
