import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from '@phosphor-icons/react';
import { CV, CV_NAME } from '../../site/content';

/*
 * "Sobre" por extenso: fechado por padrão, abre na própria home.
 * Os fatos vêm do CV (.reanimate/cv/cv.html) e das páginas do site; ao mudar um lado, mude o outro.
 */

type Job = { when: string; company: string; role: string; text: string; to?: string };

const JOBS: Job[] = [
  { when: 'out 2026 – hoje', company: 'H2O Innovation', role: 'Product Designer', text: 'Desenho produtos digitais para o agronegócio, no Brasil e no Paraguai.' },
  { when: 'mar – out 2026', company: 'Caixa Econômica Federal, via Fóton', role: 'UX/UI Designer', text: 'Trabalhei alocado na Caixa, em interfaces de produtos digitais bancários.' },
  { when: 'jul 2024 – mar 2026', company: 'Repassa · Grupo Renner, via Soluevo', role: 'Product Designer', text: 'Montei o design do zero, liderei a reabertura da captação e desenhei o programa de influencers. Entrevistei sete pessoas e contratei a designer do time. Depois que ela saiu, operei três squads sozinho.', to: '/cases/repassa' },
  { when: 'mar 2023 – mai 2024', company: 'Contmatic Phoenix', role: 'UX/UI Designer', text: 'No módulo contábil do ERP, ouvi seis escritórios de contabilidade. A pesquisa mudou a prioridade do discovery. Também contribuí com o design system.', to: '/cases/pesquisa-contabil' },
  { when: 'ago 2022 – mar 2023', company: 'MerX Carbon', role: 'Product Designer', text: 'Desenhei ferramentas para o agro, de geoprocessamento e de monitoramento de CBIOs, lado a lado com a engenharia.' },
  { when: 'mar 2021 – ago 2022', company: 'Alldesk · Grupo Meirelles e Freitas', role: 'SAC e cofundador da MIStech', text: 'Atendia clientes e, em paralelo, cofundei um sistema de monitoria para call centers no programa interno de inovação. Foi a minha primeira prática em UX, UI e produto.' },
];

const SKILLS = [
  { title: 'Produto e pesquisa', text: 'Discovery, pesquisa com usuários, arquitetura de regras e fluxos, métricas de produto, testes A/B' },
  { title: 'Interface', text: 'Design system e tokens, prototipagem, acessibilidade' },
  { title: 'IA e NoCode', text: 'IA aplicada ao design, Make, n8n, Supabase, HTML e CSS' },
  { title: 'No dia a dia', text: 'Figma, Miro, FigJam, Notion' },
];

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pr-grid border-t border-[var(--line)] py-9 lg:py-12">
      <h3 className="pr-display text-[clamp(1.5rem,2vw,1.75rem)] leading-[1.2] tracking-[-0.01em]">{title}</h3>
      <div className="mt-3 lg:col-span-2 lg:mt-0">{children}</div>
    </section>
  );
}

const Item = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h4 className="text-[17px] font-medium leading-[1.4] tracking-[-0.01em]">{title}</h4>
    <div className="mt-1 max-w-[44ch] text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)]">{children}</div>
  </div>
);

const LINK = 'inline-flex min-h-8 items-center text-[15px] text-[var(--ink)] underline decoration-1 underline-offset-4 hover:decoration-2';

export function AboutToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button id="sobre-botao" type="button" aria-expanded={open} aria-controls="sobre-completo" onClick={onToggle} className="ab-btn">
      {open ? 'Fechar a história completa' : 'Ler a história completa'}
      <Plus aria-hidden className="ab-plus" />
    </button>
  );
}

export function AboutMore({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeFromEnd = () => {
    onClose();
    document.getElementById('sobre-botao')?.focus({ preventScroll: true });
    document.getElementById('sobre')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  return (
    <div id="sobre-completo" className="ab-more" data-open={open} inert={!open}>
      <div className="overflow-hidden">
        <div className="pt-12 lg:pt-16">
          <Row title="Trajetória">
            <ol className="space-y-8">
              {JOBS.map((j) => (
                <li key={j.company} className="grid gap-x-4 gap-y-1 md:grid-cols-[minmax(0,323fr)_minmax(0,501fr)]">
                  <p className="pr-pixel pt-[3px] text-[13px] leading-[1.5] text-[var(--ink-2)]">{j.when}</p>
                  <div>
                    <h4 className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em]">{j.company}</h4>
                    <p className="mt-0.5 text-[15px] leading-[1.45] text-[var(--ink-2)]">{j.role}</p>
                    <p className="mt-2 text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)]">{j.text}</p>
                    {j.to && <Link to={j.to} className={`${LINK} mt-1`}>Ler o case<span className="sr-only"> da {j.company}</span></Link>}
                  </div>
                </li>
              ))}
            </ol>
          </Row>
          <Row title="Projetos meus">
            <div className="grid gap-8 sm:grid-cols-2">
              <Item title="Fozguide">
                <p>Fundei e desenho um guia gratuito da tríplice fronteira, em três idiomas e que funciona sem internet. Está em lançamento.</p>
                <Link to="/cases/fozguide" className={`${LINK} mt-1`}>Ler o case<span className="sr-only"> do Fozguide</span></Link>
              </Item>
              <Item title="Nina e Teo">
                <p>Dois agentes de IA que montei. O Teo reúne o contexto do negócio antes de eu abrir o Figma. A Nina me ajuda com pesquisa, avaliação de telas e textos.</p>
                <Link to="/time-de-ia" className={`${LINK} mt-1`}>Conhecer o time de IA</Link>
              </Item>
              <Item title="Mentoria">
                <p>Desde 2024, acompanho designers em transição de carreira, em sessões individuais. Já foram três.</p>
                <Link to="/mentoria" className={`${LINK} mt-1`}>Ver a mentoria</Link>
              </Item>
            </div>
          </Row>
          <Row title="O que eu faço">
            <div className="grid gap-8 sm:grid-cols-2">
              {SKILLS.map((s) => <Item key={s.title} title={s.title}>{s.text}</Item>)}
            </div>
          </Row>
          <Row title="Formação e idiomas">
            <div className="grid gap-8 sm:grid-cols-2">
              <Item title="Tecnologia da Informação">Tecnólogo pelo Instituto Federal do Ceará (IFCE), de 2018 a 2020</Item>
              <Item title="Idiomas">Português nativo, espanhol e inglês intermediários</Item>
            </div>
          </Row>
          <Row title="Fora da tela">
            <div className="max-w-[56ch] text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)]">
              <p>
                Cozinho para desligar a cabeça da tela e faço pizza napolitana sem pressa. Cuido de plantas, jogo de Zelda a Ghost of Tsushima e, no
                fim de semana, tenho as Cataratas aqui do lado.
              </p>
              <Link to="/fora-da-tela" className={`${LINK} mt-1`}>Ver meu dia, livros, músicas e jogos</Link>
            </div>
          </Row>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--line)] pt-8">
            <a href={CV} download={CV_NAME} className={LINK}>Baixar o CV</a>
            <button type="button" onClick={closeFromEnd} className={LINK}>Fechar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
