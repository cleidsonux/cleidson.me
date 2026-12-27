/* Conteúdo e links compartilhados entre a home e as outras páginas do site. */
import { testimonialsData } from '../data/testimonials';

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
    flag: 'Resultado medido',
    tag: 'NoCode + IA',
    title: 'Uma captação parada há 5 meses, reaberta sem esperar a esteira de engenharia.',
    note: 'Liderei a reabertura com marketing, comercial e diretoria.',
    figure: '47% → 74%',
    legend: 'aprovação na triagem · ticket médio +72,6%',
    to: '/cases/repassa',
    media: MEDIA.capaRepassa,
  },
  {
    company: 'Repassa · Grupo Renner',
    tag: 'Favoritas & Influencers',
    title: 'Defini com a engenharia a regra de 1 plano por vendedor no programa de influencers, antes de desenhar a primeira tela.',
    figure: 'Recorde',
    legend: 'de vendas em nov/25; 2 influencers zeraram o estoque',
    to: '/cases/favoritas',
    media: MEDIA.capaFavoritas,
  },
  {
    company: 'Contmatic Phoenix',
    tag: 'Pesquisa',
    title: 'A dor mais citada no NPS não era a mais cara. O time repriorizou o discovery.',
    note: 'O time passou às telas de lançamentos e de relatórios.',
    figure: 'Repriorizado',
    legend: 'o discovery, a partir de 8 entrevistas e 44 relatos de NPS em 6 escritórios',
    to: '/cases/pesquisa-contabil',
    media: MEDIA.capaContmatic,
  },
  {
    company: 'Fozguide',
    flag: 'Em lançamento',
    tag: 'Produto próprio',
    title: 'Criei do zero um guia da tríplice fronteira que funciona sem sinal, em três idiomas.',
    figure: 'PT · ES · EN',
    legend: 'PWA instalável, offline primeiro',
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
    title: ['Regra antes', 'da tela'],
    text: 'Fecho regras, dados e fluxo com a engenharia antes de abrir o Figma.',
    media: MEDIA.favoritasAdmin,
  },
  {
    title: ['Sem esteira,', 'entrego em NoCode'],
    text: 'Sem espaço no time de dev, coloquei a captação da Repassa no ar com NoCode e IA.',
    media: MEDIA.captacao,
  },
  {
    title: ['Pesquisa decide', 'a prioridade'],
    text: 'Levo a fala do cliente para a reunião de prioridade. Na Contmatic, foram 8 entrevistas em 6 escritórios.',
    media: MEDIA.discovery,
  },
  {
    title: ['Monto o processo', 'onde ele não existe'],
    text: 'Na Repassa, montei Figma, tokens e Style Guide do zero e operei 3 squads sozinho.',
    media: MEDIA.tokens,
  },
] satisfies { title: [string, string]; text: string; media: Media }[];

/** `metal`: prata e bronze só para pódio. `mark`: número gravado na medalha, ou o ícone (estrela, ideia, palco). */
export const AWARDS: { place: string; event: string; year?: string; metal: 'prata' | 'bronze' | 'preta'; mark: string; lines: 'quedas' | 'octogonos' | 'mar' | 'sol' | 'pista' | 'som' }[] = [
  { place: '2º lugar', event: 'Hackatour Cataratas', year: '2025', metal: 'prata', mark: '2', lines: 'quedas' },
  { place: '3º lugar', event: 'O-Hack-ta-on', year: '2024', metal: 'bronze', mark: '3', lines: 'octogonos' },
  { place: 'Top 100', event: 'StartupCE', year: '2022', metal: 'preta', mark: '100', lines: 'mar' },
  { place: 'Menção honrosa', event: 'Hackathon Solar Coca-Cola', metal: 'preta', mark: 'sol', lines: 'sol' },
  { place: 'Grand Prix', event: 'Inovação', metal: 'preta', mark: 'GP', lines: 'pista' },
  { place: 'Participação', event: 'Pitch Day da Alphilab', metal: 'preta', mark: 'α', lines: 'som' },
];

export const SECTIONS = [
  { id: 'cases', label: 'Cases', n: WORK.length },
  { id: 'como-trabalho', label: 'Como trabalho', n: PRINCIPLES.length },
  { id: 'recomendacoes', label: 'Recomendações', n: testimonialsData.length },
];
/** Seções observadas para o destaque da nav (Reconhecimentos entra para não deixar Recomendações acesa). */
export const OBSERVED = ['cases', 'como-trabalho', 'recomendacoes', 'reconhecimentos', 'sobre', 'contato'];

export const EMAIL = 'cleidson.ux@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/cleidson-productdesigner/';
export const GITHUB = 'https://github.com/cleidsonux';
export const CV = '/media/CV_CLEIDSON_PD.pdf';
export const CV_NAME = 'Cleidson_Franklin_Product_Designer_CV.pdf';

