import type { Lang } from '../i18n/translations';

export type AgentId = 'nina' | 'teo';
export type AgentMood = 'parado' | 'pensando' | 'falando' | 'pulando';
type L = Record<Lang, string>;

/** The mascot SVGs carry their own animation for each mood. */
export const agentSrc = (id: AgentId, mood: AgentMood, solo = false) =>
  `/media/agentes/${id}-${mood}${solo ? '-solo' : ''}.svg`;

export const agentColor: Record<AgentId, string> = { nina: '#F7A1F7', teo: '#84E0FF' };

export type Agent = {
  id: AgentId;
  name: string;
  role: L;
  intro: L;
  does: L[];
  limit: L;
  /** Short lines for the speech bubble (section clicks and the edge peek). */
  lines: L[];
};

export const agents: Agent[] = [
  {
    id: 'nina',
    name: 'Nina',
    role: { pt: 'Product Designer de UX', en: 'UX Product Designer', es: 'Product Designer de UX' },
    intro: {
      pt: 'Pega o contexto do Teo e faz o trabalho de UX comigo: pesquisa, avaliação de telas, textos de interface e revisão do design system.',
      en: 'Takes Teo’s context and does the UX work with me: research, screen reviews, interface copy and design system reviews.',
      es: 'Toma el contexto de Teo y hace el trabajo de UX conmigo: investigación, revisión de pantallas, textos de interfaz y revisión del design system.',
    },
    does: [
      { pt: 'Avaliação heurística e de acessibilidade', en: 'Heuristic and accessibility reviews', es: 'Evaluación heurística y de accesibilidad' },
      { pt: 'Roteiros de pesquisa e testes de usabilidade', en: 'Research guides and usability tests', es: 'Guiones de investigación y pruebas de usabilidad' },
      { pt: 'UX writing e revisão de design system', en: 'UX writing and design system reviews', es: 'UX writing y revisión del design system' },
    ],
    limit: {
      pt: 'Desenha só em dois arquivos de rascunho no Figma. Um hook bloqueia qualquer outro.',
      en: 'Draws only in two draft Figma files. A hook blocks every other one.',
      es: 'Dibuja solo en dos archivos borrador de Figma. Un hook bloquea cualquier otro.',
    },
    lines: [
      { pt: 'Psiu! Eu sou a Nina, cuido da UX com o Cleidson.', en: 'Psst! I’m Nina, I handle UX with Cleidson.', es: '¡Psst! Soy Nina, cuido la UX con Cleidson.' },
      { pt: 'Botão bom diz o que acontece depois do clique.', en: 'A good button says what happens after the click.', es: 'Un buen botón dice qué pasa después del clic.' },
      { pt: 'Já testou esse fluxo com alguém de verdade?', en: 'Have you tested this flow with a real person?', es: '¿Ya probaste este flujo con alguien de verdad?' },
      { pt: 'Contraste baixo? Eu vejo. 👀', en: 'Low contrast? I see it. 👀', es: '¿Contraste bajo? Lo veo. 👀' },
    ],
  },
  {
    id: 'teo',
    name: 'Teo',
    role: { pt: 'Especialista no negócio', en: 'Business expert', es: 'Especialista en el negocio' },
    intro: {
      pt: 'Conhece os produtos, as regras e os sistemas da empresa onde trabalho. Monta o contexto de uma demanda antes de eu abrir o Figma.',
      en: 'Knows the products, rules and systems of the company I work at. Builds the context of a request before I open Figma.',
      es: 'Conoce los productos, las reglas y los sistemas de la empresa donde trabajo. Arma el contexto de una demanda antes de que abra Figma.',
    },
    does: [
      { pt: 'Briefing de negócio de cada demanda', en: 'Business briefing for each request', es: 'Briefing de negocio de cada demanda' },
      { pt: 'Explica fluxos, regras e quem decide o quê', en: 'Explains flows, rules and who decides what', es: 'Explica flujos, reglas y quién decide qué' },
      { pt: 'Me faz perguntas e vira um FAQ vivo', en: 'Asks me questions and turns them into a living FAQ', es: 'Me hace preguntas y arma un FAQ vivo' },
    ],
    limit: {
      pt: 'Só lê. Não escreve em Jira, Confluence nem Figma, e não faz trabalho de PO.',
      en: 'Read-only. Never writes to Jira, Confluence or Figma, and doesn’t do PO work.',
      es: 'Solo lee. No escribe en Jira, Confluence ni Figma, y no hace trabajo de PO.',
    },
    lines: [
      { pt: 'Oi! Sou o Teo. Eu sei das regras do negócio.', en: 'Hi! I’m Teo. I know the business rules.', es: '¡Hola! Soy Teo. Sé las reglas del negocio.' },
      { pt: 'Antes de desenhar, contexto. Sempre.', en: 'Context before design. Always.', es: 'Antes de diseñar, contexto. Siempre.' },
      { pt: 'Eu explico, a Nina desenha.', en: 'I explain, Nina designs.', es: 'Yo explico, Nina diseña.' },
      { pt: 'Quando não sei, pergunto pro Cleidson e anoto.', en: 'When I don’t know, I ask Cleidson and write it down.', es: 'Cuando no sé, le pregunto a Cleidson y lo anoto.' },
    ],
  },
];

export const agentsCopy = {
  label: { pt: 'Meu time de IA', en: 'My AI team', es: 'Mi equipo de IA' },
  title: { pt: 'Nina e Teo,', en: 'Nina and Teo,', es: 'Nina y Teo,' },
  accent: { pt: 'os agentes que trabalham comigo.', en: 'the agents who work with me.', es: 'los agentes que trabajan conmigo.' },
  open: { pt: 'Conhecer', en: 'Meet', es: 'Conocer' },
  close: { pt: 'Fechar', en: 'Close', es: 'Cerrar' },
  does: { pt: 'O que faz', en: 'What they do', es: 'Qué hace' },
  limit: { pt: 'Limite', en: 'Limit', es: 'Límite' },
  peekClose: { pt: 'Esconder os agentes', en: 'Hide the agents', es: 'Ocultar los agentes' },
  peekCta: { pt: 'Conhecer o time', en: 'Meet the team', es: 'Conocer al equipo' },
} satisfies Record<string, L>;
