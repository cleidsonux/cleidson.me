import type { Lang } from '../i18n/translations';

export type Exploration = {
  slug: string;
  name: string;
  year: string;
  status: Record<Lang, string>;
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  /** Board types / what it covers */
  modules: Record<Lang, string[]>;
  /** Short feature highlights: title + text */
  highlights: Record<Lang, { title: string; text: string }[]>;
  stack: string[];
};

/**
 * Side explorations. Only the idea and capabilities are described here —
 * never data from real projects the tool was used on.
 */
export const explorations: Exploration[] = [
  {
    slug: 'ux-board',
    name: 'UX Board',
    year: '2026',
    status: {
      pt: 'Em uso no meu dia a dia',
      en: 'In daily use',
      es: 'En uso diario',
    },
    tagline: {
      pt: 'Um quadro de discovery que roda no meu computador.',
      en: 'A discovery board that runs on my own machine.',
      es: 'Un tablero de discovery que corre en mi propia máquina.',
    },
    description: {
      pt: 'Cansei de espalhar personas no FigJam, glossário em planilha e insights de pesquisa em documentos soltos. Construí uma ferramenta única onde tudo se conecta: uma persona cita um termo, uma pesquisa valida uma dor, uma jornada aponta oportunidades — e cada item mostra onde é referenciado.',
      en: 'I got tired of personas in FigJam, a glossary in a spreadsheet and research insights scattered across documents. I built a single tool where everything connects: a persona cites a term, a study validates a pain point, a journey points to opportunities — and every item shows where it is referenced.',
      es: 'Me cansé de tener personas en FigJam, un glosario en una planilla e insights de investigación en documentos sueltos. Construí una herramienta única donde todo se conecta: una persona cita un término, una investigación valida un dolor, un recorrido señala oportunidades — y cada ítem muestra dónde se referencia.',
    },
    modules: {
      pt: ['Personas', 'Glossário', 'Pesquisas', 'Estudos & dados', 'Jornadas'],
      en: ['Personas', 'Glossary', 'Research', 'Studies & data', 'Journeys'],
      es: ['Personas', 'Glosario', 'Investigaciones', 'Estudios y datos', 'Recorridos'],
    },
    highlights: {
      pt: [
        { title: 'Tudo conectado', text: 'Backlinks entre boards e busca global ⌘K em personas, termos, pesquisas e jornadas.' },
        { title: 'Volta para o Figma', text: 'Copia o board como vetor editável e um plugin próprio recria personas e conectores no FigJam.' },
        { title: 'Brief em um clique', text: 'Gera um Product Discovery Brief em Markdown ou PDF a partir de tudo que foi mapeado.' },
        { title: 'Local e seguro', text: 'SQLite no disco, backups automáticos, desfazer/refazer e lixeira de 30 dias.' },
      ],
      en: [
        { title: 'Everything connected', text: 'Backlinks across boards and a global ⌘K search over personas, terms, research and journeys.' },
        { title: 'Back to Figma', text: 'Copies the board as editable vectors, and a custom plugin rebuilds personas and connectors in FigJam.' },
        { title: 'One-click brief', text: 'Generates a Product Discovery Brief in Markdown or PDF from everything mapped.' },
        { title: 'Local and safe', text: 'SQLite on disk, automatic backups, undo/redo and a 30-day trash.' },
      ],
      es: [
        { title: 'Todo conectado', text: 'Backlinks entre tableros y búsqueda global ⌘K en personas, términos, investigaciones y recorridos.' },
        { title: 'De vuelta a Figma', text: 'Copia el tablero como vector editable y un plugin propio recrea personas y conectores en FigJam.' },
        { title: 'Brief en un clic', text: 'Genera un Product Discovery Brief en Markdown o PDF con todo lo mapeado.' },
        { title: 'Local y seguro', text: 'SQLite en disco, backups automáticos, deshacer/rehacer y papelera de 30 días.' },
      ],
    },
    stack: ['Python', 'SQLite', 'JavaScript', 'Figma Plugin API'],
  },
];
