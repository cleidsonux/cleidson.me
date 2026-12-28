/* Conteúdo e links compartilhados entre a home e as outras páginas do site. */
import { testimonialsData } from '../data/testimonials';
import { L } from '../i18n/lang';

export type Shot = { src: string; phone?: boolean };
export type Media = { bg: string; shots: Shot[]; cover?: boolean; center?: boolean; contain?: boolean; pos?: string };

/** Paleta de 3 fundos para os quadros (areia, preto e laranja só no Fozguide). */
export const SAND = '#f1efe9';
export const BLACK = '#0a0a0a';
export const ORANGE = '#fb4300';
export const M = '/media/proposta';

export const MEDIA = {
  repassaForm: { bg: BLACK, shots: [{ src: `${M}/form-01-boas-vindas.jpg`, phone: true }, { src: `${M}/form-02-marcas.jpg`, phone: true }, { src: `${M}/form-03-confirmacao.jpg`, phone: true }] },
  favoritas: { bg: SAND, shots: [{ src: `${M}/favoritas-Desktop.jpg` }] },
  favoritasAdmin: { bg: BLACK, shots: [{ src: `${M}/favoritas-Desktop6.jpg` }] },
  fozguide: { bg: ORANGE, shots: [{ src: `${M}/foz-home.jpg`, phone: true }, { src: `${M}/foz-roteiros.jpg`, phone: true }, { src: `${M}/foz-passaporte.jpg`, phone: true }] },
  contmatic: { bg: SAND, shots: [{ src: `${M}/contmatic-pesquisa.jpg` }] },
  captacao: { bg: SAND, shots: [{ src: `${M}/mobile-captacao.jpg`, phone: true }, { src: `${M}/form-02-marcas.jpg`, phone: true }] },
  discovery: { bg: SAND, shots: [{ src: `${M}/discovery.jpg` }], center: true },
  tokens: { bg: BLACK, shots: [{ src: `${M}/tokens_repassa.jpg` }] },
  /** Capas dos cases: foto ilustrativa gerada com IA + a tela real do produto. */
  capaRepassa: { bg: 'transparent', shots: [{ src: '/media/repassa_capa-recorte.png' }], cover: true, contain: true },
  capaFavoritas: { bg: SAND, shots: [{ src: `${M}/favoritas-blogueiros.jpg` }], cover: true },
  capaContmatic: { bg: SAND, shots: [{ src: `${M}/contmatic-escritorio.jpg` }], cover: true },
  capaFozguide: { bg: SAND, shots: [{ src: `${M}/foz-marco.jpg` }], cover: true, pos: '50% 26%' },
} satisfies Record<string, Media>;

/** Cada quadro da vitrine leva ao seu case, com a legenda do resultado embaixo. */

export const WORK = [
  {
    company: 'Repassa · Grupo Renner',
    flag: L('Resultado medido', 'Measured result'),
    tag: L('NoCode + IA', 'NoCode + AI'),
    title: L('Uma captação parada há 5 meses, reaberta sem esperar a esteira de engenharia.', 'Item intake had been closed for 5 months. I reopened it without waiting for engineering.'),
    note: L('Liderei a reabertura com marketing, comercial e diretoria.', 'I led the reopening with marketing, sales and leadership.'),
    figure: '47% → 74%',
    legend: L('aprovação na triagem · ticket médio ≈\u00a0R$\u00a075\u00a0→\u00a0150', 'screening approval · average item price ≈\u00a0R$\u00a075\u00a0→\u00a0150'),
    to: '/cases/repassa',
    media: MEDIA.capaRepassa,
  },
  {
    company: 'Repassa · Grupo Renner',
    tag: 'Favoritas & Influencers',
    title: L('Defini com a engenharia a regra de 1 plano por vendedor no programa de influencers, antes de desenhar a primeira tela.', 'Before drawing the first screen, I settled the influencer program’s one-plan-per-seller rule with engineering.'),
    figure: L('Recorde', 'Record'),
    legend: L('de vendas em nov/25; 2 influencers zeraram o estoque', 'sales in Nov 2025; 2 influencers sold out'),
    to: '/cases/favoritas',
    media: MEDIA.capaFavoritas,
  },
  {
    company: 'Contmatic Phoenix',
    tag: L('Pesquisa', 'Research'),
    title: L('A dor mais citada no NPS não era a mais cara. O time repriorizou o discovery.', 'The pain most mentioned in NPS wasn’t the costliest one. The team reprioritized its discovery.'),
    note: L('O time passou às telas de lançamentos e de relatórios.', 'The team moved on to the journal entry and report screens.'),
    figure: L('Repriorizado', 'Reprioritized'),
    legend: L('o discovery, a partir de 8 entrevistas em 6 escritórios e 44 relatos de NPS', 'discovery, based on 8 interviews at 6 firms and 44 NPS comments'),
    to: '/cases/pesquisa-contabil',
    media: MEDIA.capaContmatic,
  },
  {
    company: 'Fozguide',
    flag: L('Em lançamento', 'Launching'),
    tag: L('Produto próprio', 'My own product'),
    title: L('Criei do zero um guia da tríplice fronteira que funciona sem sinal, em três idiomas.', 'I built a guide to the Triple Frontier from scratch. It works without signal, in three languages.'),
    figure: 'PT · ES · EN',
    legend: L('PWA instalável, offline primeiro', 'installable PWA, offline first'),
    to: '/cases/fozguide',
    media: MEDIA.capaFozguide,
  },
] satisfies { company: string; flag?: string; tag: string; title: string; note?: string; figure: string; legend: string; to: string; media: Media }[];

export const COMPANIES = [
  { name: 'H2O Innovation', logo: 'h2o-innovation.webp', h: 50 },
  { name: 'Caixa Econômica Federal', logo: 'caixa.svg', h: 30, note: 'via Fóton' },
  { name: 'Repassa · Grupo Renner', logo: 'repassa.svg', h: 44, note: 'via Soluevo' },
  { name: 'Contmatic Phoenix', logo: 'contmatic.svg', h: 34 },
  { name: 'MerX Carbon', logo: 'merx.webp', h: 26 },
  { name: 'Alldesk · MIStech', logo: 'alldesk.webp', h: 56 },
];

export const PRINCIPLES = [
  {
    title: L(['Regra antes', 'da tela'], ['Rules before', 'screens']),
    text: L('Fecho regras, dados e fluxo com a engenharia antes de abrir o Figma.', 'I settle rules, data and flow with engineering before I open Figma.'),
    media: MEDIA.favoritasAdmin,
  },
  {
    title: L(['Sem esteira,', 'entrego em NoCode'], ['No dev capacity?', 'I ship in NoCode']),
    text: L('Sem espaço no time de dev, coloquei a captação da Repassa no ar com NoCode e IA.', 'With no room in the dev team, I got Repassa’s item intake live with NoCode and AI.'),
    media: MEDIA.captacao,
  },
  {
    title: L(['Pesquisa decide', 'a prioridade'], ['Research sets', 'the priority']),
    text: L('Levo a fala do cliente para a reunião de prioridade. Na Contmatic, foram 8 entrevistas em 6 escritórios.', 'I bring what customers say into the priority meeting. At Contmatic, that was 8 interviews at 6 firms.'),
    media: MEDIA.discovery,
  },
  {
    title: L(['Monto o processo', 'onde ele não existe'], ['I set up the process', 'where there is none']),
    text: L('Na Repassa, montei Figma, tokens e Style Guide do zero e operei 3 squads sozinho.', 'At Repassa, I set up Figma, tokens and the style guide from scratch and ran 3 squads on my own.'),
    media: MEDIA.tokens,
  },
] satisfies { title: string[]; text: string; media: Media }[];

/** Prêmios. Sem `did` enquanto não houver fonte para dizer o que foi feito. */
export const AWARDS: { place: string; event: string; year?: string; did?: string }[] = [
  {
    place: L('2º lugar', '2nd place'), event: 'Hackatour Cataratas', year: '2025',
    did: L('Fozzytour, um chatbot de IA que guia turistas na tríplice fronteira.', 'Fozzytour, an AI chatbot that guides tourists around the Triple Frontier.'),
  },
  {
    place: L('3º lugar', '3rd place'), event: 'O-Hack-ta-on', year: '2024',
    did: L('Sistema para gerenciar análises de falhas (FMEA). A equipe ganhou bolsa para implantá-lo na M.\u00a0Dias\u00a0Branco.', 'A system to manage failure analyses (FMEA). The team earned a grant to roll it out at M.\u00a0Dias\u00a0Branco.'),
  },
  {
    place: 'Top 100', event: 'StartupCE', year: '2022',
    did: L('MIStech, o sistema de monitoria para call centers que cofundei dentro da Alldesk.', 'MIStech, the call center monitoring system I co-founded inside Alldesk.'),
  },
  {
    place: L('Menção honrosa', 'Honorable mention'), event: 'Hackathon Solar Coca-Cola', year: '2023',
    did: L('Chatbot no WhatsApp para os funcionários acharem os mais de 700 benefícios da empresa.', 'A WhatsApp chatbot that helps employees find the company’s 700+ benefits.'),
  },
  { place: 'Grand Prix', event: L('Inovação', 'Innovation') },
  { place: L('Participação', 'Participant'), event: L('Pitch Day da Alphilab', 'Alphilab Pitch Day') },
];

export const SECTIONS = [
  { id: 'cases', label: L('Cases', 'Work'), n: WORK.length },
  { id: 'como-trabalho', label: L('Como trabalho', 'How I work'), n: PRINCIPLES.length },
  { id: 'recomendacoes', label: L('Recomendações', 'Recommendations'), n: testimonialsData.length },
];
/** Seções observadas para o destaque da nav (Reconhecimentos entra para não deixar Recomendações acesa). */
export const OBSERVED = ['cases', 'como-trabalho', 'recomendacoes', 'reconhecimentos', 'sobre', 'contato'];

export const EMAIL = 'me.cleidson@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/cleidsonfranklin/';
export const GITHUB = 'https://github.com/cleidsonux';
/** CV no Google Drive do Cleidson (leitura por link). Para atualizar, substitua o arquivo lá: o endereço continua o mesmo. */
export const CV = 'https://drive.google.com/file/d/1cbGFRpPbus1UzH8e24_haCz_lGfZ12rn/view';
/** O CV ainda só existe em português: em inglês, o link avisa. */
export const CV_NAME = L('CV', 'CV (PT)');
/** Avisos para leitor de tela nos links que saem do site. */
export const NEW_TAB = L(' (abre em nova aba)', ' (opens in a new tab)');
export const IN_DRIVE = L(' (abre no Google Drive, em nova aba)', ' (in Portuguese, opens in Google Drive, in a new tab)');

