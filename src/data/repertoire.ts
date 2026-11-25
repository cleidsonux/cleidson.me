import type { Lang } from '../i18n/translations';

/**
 * Repertoire shown at the end of "Fora da tela".
 *
 * ⚠️ Items with `example: true` are placeholders — replace them with your own
 * favourites (and remove the flag). They render with an "exemplo" tag so they
 * can't be mistaken for real picks.
 */

type Note = Record<Lang, string>;

export type Book = { title: string; author: string; note: Note; cover?: string; example?: boolean };
export type Album = { title: string; artist: string; note: Note; example?: boolean };
export type Game = { title: string; platform: string; note: Note; example?: boolean };

export const books: Book[] = [
  {
    title: 'O Estranho Caso do Yoda de Origami',
    author: 'Tom Angleberger',
    cover: 'https://m.media-amazon.com/images/I/61A7zGJOtlL._SL1000_.jpg',
    note: {
      pt: 'Às vezes o melhor conselho vem do lugar mais improvável — até de um dedo de papel dobrado.',
      en: 'Sometimes the best advice comes from the most unlikely place — even a folded paper finger puppet.',
      es: 'A veces el mejor consejo viene del lugar más improbable — incluso de un títere de papel doblado.',
    },
  },
  {
    title: 'A Cabana',
    author: 'William P. Young',
    cover: 'https://m.media-amazon.com/images/I/91SS5VRSl7L._SL1000_.jpg',
    note: {
      pt: 'Uma história sobre dor, perdão e recomeço.',
      en: 'A story about grief, forgiveness and starting over.',
      es: 'Una historia sobre el dolor, el perdón y volver a empezar.',
    },
  },
  {
    title: 'Articulando Decisões de Design',
    author: 'Tom Greever',
    cover: 'https://m.media-amazon.com/images/I/81JK6eRUJ4L._SL1000_.jpg',
    note: {
      pt: 'Bom design também precisa ser bem explicado para quem decide.',
      en: 'Good design also has to be explained well to the people who decide.',
      es: 'El buen diseño también tiene que explicarse bien a quien decide.',
    },
  },
  {
    title: 'Pesquisa Qualitativa do Início ao Fim',
    author: 'Robert K. Yin',
    cover: 'https://m.media-amazon.com/images/I/918OSRsSPcL._SL1000_.jpg',
    note: {
      pt: 'Do planejamento à síntese: como conduzir uma pesquisa qualitativa inteira.',
      en: 'From planning to synthesis: how to run a full qualitative study.',
      es: 'De la planificación a la síntesis: cómo conducir una investigación cualitativa completa.',
    },
  },
  {
    title: 'A Startup Enxuta',
    author: 'Eric Ries',
    cover: 'https://m.media-amazon.com/images/I/71YL9YiqeuL._SL1000_.jpg',
    note: {
      pt: 'Construir, medir, aprender — e aprender o mais rápido possível.',
      en: 'Build, measure, learn — and learn as fast as possible.',
      es: 'Construir, medir, aprender — y aprender lo más rápido posible.',
    },
  },
];

export const albums: Album[] = [
  {
    title: 'Clube da Esquina',
    artist: 'Milton Nascimento & Lô Borges',
    example: true,
    note: { pt: 'Para começar o dia.', en: 'To start the day.', es: 'Para empezar el día.' },
  },
  {
    title: 'Random Access Memories',
    artist: 'Daft Punk',
    example: true,
    note: { pt: 'Para prototipar.', en: 'For prototyping.', es: 'Para prototipar.' },
  },
  {
    title: 'In Rainbows',
    artist: 'Radiohead',
    example: true,
    note: { pt: 'Para foco longo.', en: 'For long focus.', es: 'Para foco largo.' },
  },
  {
    title: 'Lofi para foco',
    artist: 'Playlist',
    example: true,
    note: { pt: 'Para revisar detalhes.', en: 'For reviewing details.', es: 'Para revisar detalles.' },
  },
];

export const games: Game[] = [
  {
    title: 'Celeste',
    platform: 'PC · Switch',
    example: true,
    note: {
      pt: 'Dificuldade alta com feedback justo faz a pessoa tentar de novo.',
      en: 'High difficulty with fair feedback makes people try again.',
      es: 'Dificultad alta con feedback justo hace que la persona lo intente otra vez.',
    },
  },
  {
    title: 'Zelda: Breath of the Wild',
    platform: 'Switch',
    example: true,
    note: {
      pt: 'O melhor onboarding é deixar explorar sem tutorial.',
      en: 'The best onboarding is letting people explore without a tutorial.',
      es: 'El mejor onboarding es dejar explorar sin tutorial.',
    },
  },
  {
    title: 'Hades',
    platform: 'PC · Switch',
    example: true,
    note: {
      pt: 'Progressão que recompensa até a derrota — inspiração para o passaporte do Fozguide.',
      en: 'Progression that rewards even defeat — inspiration for Fozguide’s passport.',
      es: 'Progresión que recompensa incluso la derrota — inspiración para el pasaporte de Fozguide.',
    },
  },
  {
    title: 'Stardew Valley',
    platform: 'PC · Mobile',
    example: true,
    note: {
      pt: 'Rotinas pequenas e recompensas constantes criam hábito.',
      en: 'Small routines and steady rewards build habits.',
      es: 'Rutinas pequeñas y recompensas constantes crean hábito.',
    },
  },
];
