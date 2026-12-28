import { useRef, useState, type CSSProperties } from 'react';
import { useInView } from 'motion/react';
import { SectionTitle } from '../site/SectionTitle';
import { after } from '../site/reveal';
import { L } from '../i18n/lang';
import '../site/team.css';

/*
 * "Time de IA": os agentes do repositório claude-kits, agrupados pelo tipo de trabalho.
 * Função e limite de cada um vêm do arquivo do agente (plugins/<plugin>/agents/<nome>.md); ao mudar lá, mude aqui.
 * Os mascotes saem do ateliê (claude-kits/tools/criador-mascote), sem o fundo colorido: a cor entra no destaque.
 */

type Agent = {
  id: string;
  name: string;
  /** Cor do mascote no ateliê. */
  color: string;
  role: string;
  text: string;
  limit: string;
};

const discovery: Agent[] = [
  {
    id: 'teo',
    name: 'Teo',
    color: '#84e0ff',
    role: L('Especialista no negócio', 'Business expert'),
    text: L(
      'Conhece os produtos, as regras e os sistemas da empresa onde trabalho. Monta o contexto de uma demanda antes de eu abrir o Figma.',
      'Knows the products, rules and systems of the company I work at. Puts together the context of a request before I open Figma.',
    ),
    limit: L('Só lê. Não escreve em Jira, Confluence ou Figma, e não faz o trabalho do PO.', "Read-only. Doesn't write to Jira, Confluence or Figma, and doesn't do the PO's job."),
  },
  {
    id: 'maya',
    name: 'Maya',
    color: '#ffc857',
    role: L('Pesquisa e mercado', 'Research and market'),
    text: L(
      'Sintetiza entrevistas, cruza dados e olha o mercado. Separa o que é fato, o que é inferência e o que ainda é hipótese.',
      'Synthesizes interviews, cross-checks data and looks at the market. Keeps facts, inferences and hypotheses apart.',
    ),
    limit: L('Não inventa fonte nem amostra. Sem material, entrega um plano de pesquisa.', 'Never makes up a source or a sample. With no material, it delivers a research plan.'),
  },
  {
    id: 'nina',
    name: 'Nina',
    color: '#f7a1f7',
    role: L('Product Designer de UX', 'UX Product Designer'),
    text: L(
      'Desenha jornadas e avalia telas comigo. Cuida também de acessibilidade, textos de interface, testes de usabilidade e design system.',
      'Maps journeys and reviews screens with me. Also covers accessibility, interface copy, usability tests and the design system.',
    ),
    limit: L('No Figma, desenha só em dois arquivos de rascunho. Uma trava bloqueia os outros.', 'In Figma, draws only in two draft files. A lock blocks all the others.'),
  },
  {
    id: 'tico',
    name: 'Tico',
    color: '#9ba489',
    role: L('Advogado do diabo', "Devil's advocate"),
    text: L(
      'Procura os furos de uma proposta antes da reunião e simula o que PO, dev e liderança vão perguntar.',
      'Looks for the holes in a proposal before the meeting and simulates what the PO, developers and leadership will ask.',
    ),
    limit: L('Critica, mas não redesenha nem decide. Aponta no máximo sete furos por vez.', "Critiques, but doesn't redesign or decide. Raises seven holes at most each time."),
  },
];

const publishing: Agent[] = [
  {
    id: 'escriba',
    name: 'Escriba',
    color: '#f4c95d',
    role: L('Documentação', 'Documentation'),
    text: L(
      'Transforma o que saiu do discovery em páginas claras na wiki da empresa, com as fontes e o que ainda está em aberto.',
      'Turns what came out of discovery into clear pages on the company wiki, with the sources and what is still open.',
    ),
    limit: L('Sem o meu ok, para no rascunho. Só atualiza as páginas que ele mesmo criou.', 'Without my OK, it stops at the draft. Only updates pages it created itself.'),
  },
  {
    id: 'arara',
    name: 'Arara',
    color: '#ff9f9f',
    role: L('Social media do Fozguide', 'Social media for Fozguide'),
    text: L(
      'Cria os reels e os posts da semana do Fozguide, o guia de Foz do Iguaçu que eu criei, e manda para a minha fila de aprovação.',
      "Creates the week's reels and posts for Fozguide, the Foz do Iguaçu guide I created, and sends them to my approval queue.",
    ),
    limit: L('Publica só o que aprovei, na hora marcada. Não comenta, não curte e não manda mensagem.', "Publishes only what I approved, at the set time. Doesn't comment, like or send messages."),
  },
];

const QUICK = 'inline-flex min-h-11 items-center text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]';

/** O mascote olha em volta quando está no destaque: com o mouse em cima ou no meio da tela. */
function Card({ agent, i }: { agent: Agent; i: number }) {
  const tile = useRef<HTMLDivElement>(null);
  const middle = useInView(tile, { margin: '-38% 0px -38% 0px' });
  const [hover, setHover] = useState(false);
  const mood = hover || middle ? 'pensando' : 'parado';
  return (
    <li data-cena className="ag-card" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
      <div ref={tile} data-in="foto" data-color={middle} className="ag-tile" style={{ ...after([0, 80, 145, 195][i] ?? 195), '--cor': agent.color } as CSSProperties}>
        <img src={`/media/agentes/${agent.id}-${mood}-solo.svg`} alt="" width={512} height={512} draggable={false} />
      </div>
      <div data-in="texto" style={after(120)} className="ag-text">
        <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em]">{agent.name}</h3>
        <p className="mt-0.5 text-[15px] leading-[1.45] text-[var(--ink-2)]">{agent.role}</p>
        <p className="mt-2 text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)]">{agent.text}</p>
      </div>
      <p data-in="texto" style={after(190)} className="ag-note text-[15px] leading-[1.45] text-[var(--ink-2)]">
        <span className="font-medium text-[var(--ink)]">{L('Limite:', 'Limit:')}</span> {agent.limit}
      </p>
    </li>
  );
}

const Cards = ({ of, className }: { of: Agent[]; className: string }) => (
  <ul className={`ag-cards ${className}`}>{of.map((a, i) => <Card key={a.id} agent={a} i={i} />)}</ul>
);

export function AiTeam() {
  return (
    <div className="pr-wrap pt-[clamp(40px,8vh,88px)]">
      <header data-cena className="pb-[clamp(56px,9vh,104px)]">
        <p data-in="apoio" className="pr-label text-[var(--ink-2)]">{L('Time de IA', 'AI team')}</p>
        <h1 data-in="leitura" className="pr-display mt-6 max-w-[17ch] text-[clamp(2.25rem,4.6vw,4.125rem)] leading-[1.08] tracking-[-0.03em]">
          {L('Seis agentes que montei para trabalhar comigo.', 'Six agents I built to work with me.')}
        </h1>
        <p data-in="texto" style={after(220)} className="mt-8 max-w-[56ch] text-[18px] leading-[1.45] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]">
          {L(
            'Montei cada um no Claude Code, com uma função e um limite claro. Eles pesquisam, criticam e preparam rascunhos. Quem decide sou eu.',
            'I built each one in Claude Code, with one role and one clear limit. They research, critique and prepare drafts. I make the decisions.',
          )}
        </p>
        <nav aria-label={L('Nesta página', 'On this page')} data-in="texto" style={after(320)} className="mt-5 flex flex-wrap items-center gap-x-6 text-[15px]">
          <a href="#discovery" className={QUICK}>Discovery</a>
          <a href="#publicacao" className={QUICK}>{L('Publicação', 'Publishing')}</a>
        </nav>
      </header>

      <section aria-labelledby="discovery">
        <SectionTitle id="discovery" n={discovery.length} intro={L('Teo traz o contexto, Maya busca a evidência, Nina desenha e Tico procura os furos.', 'Teo brings the context, Maya finds the evidence, Nina designs and Tico looks for the holes.')}>Discovery</SectionTitle>
        <Cards of={discovery} className="ag-four mt-10" />
      </section>

      <section aria-labelledby="publicacao" className="grid gap-x-4 pt-[clamp(80px,12vh,160px)] lg:grid-cols-2">
        <SectionTitle id="publicacao" n={publishing.length} intro={L('Preparam o rascunho e só publicam o que eu aprovei.', 'They prepare the draft and only publish what I approved.')}>{L('Publicação', 'Publishing')}</SectionTitle>
        <Cards of={publishing} className="mt-10 lg:mt-0" />
      </section>
    </div>
  );
}
