import type { Lang } from '../i18n/translations';

/**
 * Repertoire shown at the end of "Fora da tela".
 *
 * ⚠️ Items with `example: true` are placeholders — replace them with your own
 * favourites (and remove the flag). They render with an "exemplo" tag so they
 * can't be mistaken for real picks.
 */

type Note = Record<Lang, string>;

export type Book = { title: string; author: string; note: Note; example?: boolean };
export type Album = { title: string; artist: string; note: Note; example?: boolean };
export type Game = { title: string; platform: string; note: Note; example?: boolean };

export const books: Book[] = [
  {
    title: 'O Design do Dia a Dia',
    author: 'Don Norman',
    example: true,
    note: {
      pt: 'Quando algo dá errado, raramente a culpa é de quem usa.',
      en: 'When something goes wrong, it is rarely the user’s fault.',
      es: 'Cuando algo sale mal, rara vez es culpa de quien lo usa.',
    },
  },
  {
    title: 'Não Me Faça Pensar',
    author: 'Steve Krug',
    example: true,
    note: {
      pt: 'Clareza ganha de criatividade quando alguém está com pressa.',
      en: 'Clarity beats cleverness when someone is in a hurry.',
      es: 'La claridad gana a la creatividad cuando alguien tiene prisa.',
    },
  },
  {
    title: 'Continuous Discovery Habits',
    author: 'Teresa Torres',
    example: true,
    note: {
      pt: 'Discovery não é fase do projeto, é hábito semanal.',
      en: 'Discovery is not a project phase, it is a weekly habit.',
      es: 'El discovery no es una fase del proyecto, es un hábito semanal.',
    },
  },
  {
    title: 'Sprint',
    author: 'Jake Knapp',
    example: true,
    note: {
      pt: 'Uma semana bem desenhada vale mais que meses de debate.',
      en: 'A well-designed week is worth more than months of debate.',
      es: 'Una semana bien diseñada vale más que meses de debate.',
    },
  },
  {
    title: 'Refactoring UI',
    author: 'Adam Wathan & Steve Schoger',
    example: true,
    note: {
      pt: 'Hierarquia resolve mais problemas visuais que cor.',
      en: 'Hierarchy solves more visual problems than colour.',
      es: 'La jerarquía resuelve más problemas visuales que el color.',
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
