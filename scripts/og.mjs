/*
 * Imagens de prévia de link (LinkedIn, WhatsApp, Slack) e ícones, em public/. Rode só quando mudar texto ou capa:
 *   PLAYWRIGHT=/caminho/para/playwright/index.mjs node scripts/og.mjs
 * (o Playwright não é dependência do site, por isso o caminho vem de fora)
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const PUB = resolve('public');
const uri = async (file, type) => `data:${type};base64,${(await readFile(`${PUB}/${file}`)).toString('base64')}`;
const inter = await uri('fonts/inter/inter-latin-opsz-normal.woff2', 'font/woff2');

const CARDS = [
  { file: 'home', src: 'media/profile.jpg', fit: 'cover', pt: ['Product Designer', 'Decido as regras, os dados e os fluxos antes da tela.'], en: ['Product Designer', 'I decide the rules, the data and the flows before the screen.'] },
  { file: 'repassa', src: 'media/repassa_capa-recorte.png', fit: 'contain', pt: ['Case · Repassa', 'Captação reaberta com NoCode e IA. Aprovação de 47% para 74%.'], en: ['Case study · Repassa', 'Item intake reopened with NoCode and AI. Approval from 47% to 74%.'] },
  { file: 'favoritas', src: 'media/proposta/favoritas-blogueiros.jpg', fit: 'cover', pt: ['Case · Repassa', 'Um programa de influencers, do plano à vitrine.'], en: ['Case study · Repassa', 'An influencer program, from plans to storefronts.'] },
  { file: 'contmatic', src: 'media/proposta/contmatic-escritorio.jpg', fit: 'cover', pt: ['Case · Contmatic', 'A dor mais citada não era a mais cara.'], en: ['Case study · Contmatic', 'The most-mentioned pain wasn’t the costliest.'] },
  { file: 'fozguide', src: 'media/proposta/foz-marco.jpg', fit: 'cover', pt: ['Case · Fozguide', 'Um guia da tríplice fronteira que funciona sem sinal.'], en: ['Case study · Fozguide', 'A guide to the Triple Frontier that works without signal.'] },
];

const icon = (size, radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="${size}" height="${size}"><rect width="96" height="96" rx="${radius}" fill="#0a0a0a"/><path d="M62.5 59.5A19 19 0 1 1 62.5 36.5" fill="none" stroke="#fff" stroke-width="9"/></svg>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await mkdir(`${PUB}/media/og`, { recursive: true });

for (const card of CARDS) {
  const type = card.src.endsWith('.png') ? 'image/png' : card.src.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
  const img = await uri(card.src, type);
  for (const lang of ['pt', 'en']) {
    const [kicker, title] = card[lang];
    await page.setContent(`<style>
      @font-face { font-family: Inter; src: url(${inter}); font-weight: 100 900 }
      * { box-sizing: border-box; margin: 0 }
      body { width: 1200px; height: 630px; padding: 28px; background: #fff; font-family: Inter; color: #fff }
      main { height: 100%; display: grid; grid-template-columns: 1fr 430px; gap: 48px; padding: 48px 48px 48px 56px; border-radius: 16px; background: #0a0a0a }
      section { display: flex; flex-direction: column; justify-content: space-between }
      b { font-size: 26px; font-weight: 600; letter-spacing: -.01em } i { font-style: normal; font-size: 22px; color: #a3a3a0 }
      h1 { margin-top: 18px; font-size: 54px; line-height: 1.1; font-weight: 400; letter-spacing: -.035em; text-wrap: balance }
      figure { overflow: hidden; border-radius: 12px; ${card.fit === 'contain' ? 'background: #f2f2f0; padding: 24px' : ''} }
      img { width: 100%; height: 100%; object-fit: ${card.fit}; filter: grayscale(1) }
    </style><main><section><b>Cleidson Franklin</b><div><i>${kicker}</i><h1>${title}</h1></div><i>cleidson.me</i></section><figure><img src="${img}"></figure></main>`);
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
    await page.screenshot({ path: `${PUB}/media/og/${card.file}-${lang}.jpg`, type: 'jpeg', quality: 84 });
  }
}

await writeFile(`${PUB}/favicon.svg`, icon(96, 22) + '\n');
for (const [file, size, radius] of [['favicon-96.png', 96, 22], ['apple-touch-icon.png', 180, 0]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}svg{display:block}</style>${icon(size, radius)}`);
  await page.screenshot({ path: `${PUB}/${file}`, omitBackground: true });
}
await browser.close();
