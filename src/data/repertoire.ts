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
/** A track (song). Cover and 30s preview come from the iTunes Search API. */
export type Album = {
  title: string;
  artist: string;
  album?: string;
  year?: string;
  /** Full track length in ms */
  duration?: number;
  cover?: string;
  preview?: string;
  note?: Note;
  example?: boolean;
};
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
    title: 'Elephant Gun',
    artist: 'Beirut',
    album: 'Lon Gisland',
    year: '2007',
    duration: 348893,
    cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1e/ff/1e/1eff1e85-1d3d-3c28-99e2-619713de3e03/656605368467.jpg/600x600bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ac/18/59/ac1859e0-02d3-29c7-0457-4af661102fbc/mzaf_1747570790202975469.plus.aac.p.m4a',
  },
  {
    title: 'Speed of Sound',
    artist: 'Coldplay',
    album: 'X&Y',
    year: '2005',
    duration: 288393,
    cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0c/82/48/0c8248a8-4a5b-d30d-8056-f32d650d2fc9/190295978068.jpg/600x600bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/71/43/70/71437058-1d39-b12c-2b37-a1b14a5d26f0/mzaf_5970876114034094619.plus.aac.p.m4a',
  },
  {
    title: 'Boredom',
    artist: 'Tyler, The Creator',
    album: 'Flower Boy',
    year: '2017',
    duration: 320730,
    cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/fd/fd/8c/fdfd8c26-b8f9-4768-41d3-b24773250c65/886446605814.jpg/600x600bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a7/01/c6/a701c678-d42a-9fb2-0dab-b4df795b33be/mzaf_16988942496007806398.plus.aac.p.m4a',
  },
  {
    title: 'Café com Pão',
    artist: 'Maglore',
    album: 'III',
    year: '2015',
    duration: 216850,
    cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/e1/ea/af/e1eaafa9-53b5-fd54-99bc-4de84ee2d1bb/7898324311147.jpg/600x600bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/bf/8c/64/bf8c6483-0148-5556-31ec-55b7147fc9c8/mzaf_10220790042911012990.plus.aac.p.m4a',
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
