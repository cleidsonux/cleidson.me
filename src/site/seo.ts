import { LANG, L, pathIn, type SiteLang } from '../i18n/lang';
import { articles } from '../data/articles';
import { GITHUB, LINKEDIN } from './content';

/*
 * O que buscadores e prévias de link leem de cada página: título, descrição, imagem e dados estruturados.
 * O HTML pronto de cada página sai de scripts/prerender.mjs com headFor(); no navegador, updateHead() acompanha a navegação.
 * Página nova: acrescente aqui, senão ela não entra no sitemap.
 */

export const SITE = 'https://www.cleidson.me';
const ME = 'Cleidson Franklin';

type Page = { title: string; description: string; image?: string; kind?: 'case' | 'artigo' | 'perfil' };

export const PAGES: Record<string, Page> = {
  '/': {
    title: '',
    description: L(
      'Product Designer com mais de cinco anos em e-commerce, marketplace, B2B e agro. Cases com pesquisa, regra de negócio, design e resultado medido.',
      'Product Designer in Brazil, 5+ years in e-commerce, marketplaces, B2B and agribusiness. Case studies with research, business rules and measured results.',
    ),
  },
  '/cases': {
    title: L('Cases de Product Design', 'Product design case studies'),
    description: L(
      'Quatro cases de Product Design: a captação da Repassa, o programa de influencers, uma pesquisa com escritórios contábeis e o Fozguide.',
      'Four product design case studies: Repassa’s item intake, an influencer program, research with accounting firms and Fozguide.',
    ),
  },
  '/cases/repassa': {
    kind: 'case',
    title: L('Case Repassa: captação de peças com NoCode e IA', 'Repassa case study: item intake with NoCode and AI'),
    description: L(
      'Como reabri a captação da Repassa, do Grupo Renner, sem time de dev. A aprovação na triagem foi de 47% para 74% e o ticket médio praticamente dobrou.',
      'How I reopened item intake at Repassa without a dev team, using NoCode and AI. Approval went from 47% to 74% and the average item price nearly doubled.',
    ),
    image: 'repassa',
  },
  '/cases/favoritas': {
    kind: 'case',
    title: L('Case Favoritas: programa de influencers da Repassa', 'Favoritas case study: Repassa’s influencer program'),
    description: L(
      'Planos, regras de bônus e vitrines para influencers em um marketplace de moda. Recorde de vendas em novembro e dois influencers com estoque zerado.',
      'Plans, bonus rules and storefronts for influencers on a fashion marketplace. Record sales in November and two influencers sold out.',
    ),
    image: 'favoritas',
  },
  '/cases/fozguide': {
    kind: 'case',
    title: L('Case Fozguide: guia offline da tríplice fronteira', 'Fozguide case study: an offline guide to the Triple Frontier'),
    description: L(
      'Um guia gratuito de Foz do Iguaçu que criei do zero: PWA em três idiomas, com mapa que funciona sem sinal e passaporte de carimbos.',
      'A free guide to Foz do Iguaçu that I built from scratch: a PWA in three languages, with a map that works without signal and a stamp passport.',
    ),
    image: 'fozguide',
  },
  '/cases/pesquisa-contabil': {
    kind: 'case',
    title: L('Case Contmatic: pesquisa com escritórios contábeis', 'Contmatic case study: research with accounting firms'),
    description: L(
      '8 entrevistas em 6 escritórios e 44 relatos de NPS mostraram que a dor mais citada não era a mais cara, e mudaram a prioridade do time.',
      '8 interviews at 6 firms and 44 NPS comments showed that the most-mentioned pain wasn’t the costliest one, and changed the team’s priority.',
    ),
    image: 'contmatic',
  },
  '/sobre': {
    kind: 'perfil',
    title: L('Sobre mim', 'About me'),
    description: L(
      'Das aulas de empreendedorismo do IFCE ao Product Design: a história de Cleidson Franklin, da MIStech à Repassa, à Contmatic e à H2O Innovation.',
      'From entrepreneurship classes at IFCE to product design: the story of Cleidson Franklin, from MIStech to Repassa, Contmatic and H2O Innovation.',
    ),
  },
  '/exploracoes': {
    title: L('Laboratório de design e IA', 'Design and AI lab'),
    description: L(
      'Projetos paralelos: animações da web reconstruídas quadro a quadro e artigos sobre ferramentas de discovery e avaliação de portfólio com IA.',
      'Side projects: web animations rebuilt frame by frame and articles on discovery tools and portfolio reviews with AI.',
    ),
  },
  ...Object.fromEntries(
    articles.map((a) => [`/exploracoes/${a.slug}`, { kind: 'artigo', title: `${a.title} ${a.accent}`.replace(/\.$/, ''), description: a.seo }] satisfies [string, Page]),
  ),
  '/time-de-ia': {
    title: L('Meu time de agentes de IA', 'My team of AI agents'),
    description: L(
      'Os seis agentes de IA que montei para o meu trabalho de Product Design, do discovery à publicação, cada um com uma função e um limite claro.',
      'The six AI agents I built for my product design work, from discovery to publishing, each with one role and one clear limit.',
    ),
  },
  '/fora-da-tela': {
    title: L('Fora da tela', 'Off screen'),
    description: L(
      'Quem eu sou quando fecho o Figma: um dia comum, livros, músicas e jogos.',
      'Who I am when Figma is closed: an ordinary day, books, songs and games.',
    ),
  },
  '/mentoria': {
    title: L('Mentoria em Product Design', 'Product design mentoring'),
    description: L(
      'Sessões individuais para designers em transição: pesquisa, design system, NoCode, IA, priorização e revisão de portfólio.',
      'One-on-one sessions for designers changing careers: research, design systems, NoCode, AI, prioritization and portfolio reviews.',
    ),
  },
  '/recomendacoes': {
    title: L('Recomendações', 'Recommendations'),
    description: L(
      'O que líderes de design e produto dizem sobre trabalhar com Cleidson Franklin.',
      'What design and product leaders say about working with Cleidson Franklin.',
    ),
  },
};

const HTML_LANG: Record<SiteLang, string> = { pt: 'pt-BR', en: 'en' };
const url = (lang: SiteLang, page: string) => SITE + pathIn(lang, page);
const fullTitle = (page?: Page) => (!page ? `${L('Página não encontrada', 'Page not found')} · ${ME}` : page.kind === 'artigo' ? page.title : page.title ? `${page.title} · ${ME}` : `${ME} · Product Designer`);

/** Quem é a pessoa, para os buscadores. Só o que já está escrito no site. */
const person = {
  '@type': 'Person',
  '@id': `${SITE}/#cleidson`,
  name: ME,
  url: `${SITE}/`,
  image: `${SITE}/media/profile.jpg`,
  jobTitle: 'Product Designer',
  worksFor: { '@type': 'Organization', name: 'H2O Innovation' },
  address: { '@type': 'PostalAddress', addressLocality: 'Foz do Iguaçu', addressRegion: 'PR', addressCountry: 'BR' },
  knowsAbout: ['Product Design', 'UX Research', 'Design Systems', 'NoCode', L('IA aplicada ao design', 'AI for design')],
  sameAs: [LINKEDIN, GITHUB],
};

function graph(path: string, page: Page) {
  const me = { '@id': person['@id'] };
  const here = url(LANG, path);
  const about = { url: here, name: fullTitle(page), description: page.description, inLanguage: HTML_LANG[LANG] };
  const nodes: object[] = [person];
  if (path === '/') nodes.push({ '@type': 'WebSite', '@id': `${SITE}/#site`, publisher: me, ...about, name: ME });
  else if (page.kind === 'perfil') nodes.push({ '@type': 'ProfilePage', mainEntity: me, ...about });
  else if (page.kind) nodes.push({ '@type': 'Article', headline: page.title, author: me, image: image(page), mainEntityOfPage: here, ...about });
  else nodes.push({ '@type': 'WebPage', about: me, ...about });
  if (path !== '/') {
    const parent = path.split('/').length > 2 ? `/${path.split('/')[1]}` : null;
    const trail = [['/', L('Início', 'Home')], ...(parent ? [[parent, PAGES[parent].title]] : []), [path, page.title]];
    nodes.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([p, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(LANG, p) })) });
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

const image = (page: Page) => `${SITE}/media/og/${page.image ?? 'home'}-${LANG}.jpg`;
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** As tags do <head> de uma página, em texto. Sem página (endereço que não existe), pede para não indexar. */
export function headFor(path: string): string {
  const page = PAGES[path];
  const title = esc(fullTitle(page));
  if (!page) return `<title>${title}</title>\n<meta name="robots" content="noindex" />`;
  const description = esc(page.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url(LANG, path)}" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${url('pt', path)}" />`,
    `<link rel="alternate" hreflang="en" href="${url('en', path)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url('pt', path)}" />`,
    `<meta property="og:type" content="${page.kind === 'case' || page.kind === 'artigo' ? 'article' : page.kind === 'perfil' ? 'profile' : 'website'}" />`,
    `<meta property="og:site_name" content="${ME}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url(LANG, path)}" />`,
    `<meta property="og:locale" content="${L('pt_BR', 'en_US')}" />`,
    `<meta property="og:locale:alternate" content="${L('en_US', 'pt_BR')}" />`,
    `<meta property="og:image" content="${image(page)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${title}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(graph(path, page)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
}

/** Ao navegar dentro do site: título, descrição e endereço oficial da página (o que o botão de compartilhar do celular usa). */
export function updateHead(path: string) {
  if (path.startsWith('/lab/')) return;
  const page = PAGES[path.replace(/(.)\/$/, '$1')];
  document.title = fullTitle(page);
  document.documentElement.lang = HTML_LANG[LANG];
  document.querySelector('meta[name="description"]')?.setAttribute('content', page?.description ?? '');
  if (page) document.querySelector('link[rel="canonical"]')?.setAttribute('href', url(LANG, path));
}
