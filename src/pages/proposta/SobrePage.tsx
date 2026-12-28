import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Portrait } from './Portrait';
import { after } from '../../site/reveal';
import { L } from '../../i18n/lang';

/*
 * Página "Sobre mim": a história contada em texto corrido; a home fica só com o resumo.
 * Os fatos vêm do CV (.reanimate/cv/cv.html); ao mudar um lado, mude o outro.
 */

const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="underline decoration-1 underline-offset-4 hover:decoration-2">{children}</Link>
);

function Historia() {
  return (
    <>
      <p>
        Entre 2018 e 2020, estudei Tecnologia da Informação no IFCE, no Ceará. Foi nas aulas de empreendedorismo que comecei a explorar mais
        o meu lado de resolver problemas. O reflexo só veio adiante.
      </p>
      <p>
        Em 2021, na Alldesk, em Fortaleza, cofundei a MIStech, um sistema de monitoria para call centers que nasceu no programa interno de
        inovação e foi semifinalista do StartupCE em 2022. Foi meu primeiro trabalho com UX e produto. Aprendi ali a ouvir quem sofre com a tela
        antes de desenhar a próxima.
      </p>
      <p>
        Depois fui para a MerX Carbon, desenhar ferramentas de geoprocessamento para o agro ao lado da engenharia. Na Contmatic, voltei à
        contabilidade, onde tive meu primeiro emprego, como assistente administrativo na Cerbras. Ouvi escritórios contábeis e descobri que a dor mais citada não era a mais cara. <A to="/cases/pesquisa-contabil">Essa pesquisa</A> mudou a
        prioridade do time.
      </p>
      <p>
        Na Repassa, do Grupo Renner, montei o design do zero. Liderei <A to="/cases/repassa">a reabertura de uma captação</A> parada havia cinco
        meses, com NoCode e IA, sem esperar a esteira de engenharia. Contratei a designer do time e, depois que ela saiu, cuidei de três squads
        sozinho.
      </p>
      <p>
        Passei pela Caixa Econômica Federal, em produtos digitais bancários, e hoje desenho produtos para o agronegócio na H2O Innovation, no
        Paraguai, no Brasil e na Bolívia.
      </p>
      <p>
        Gosto de fechar as regras, entender os dados e defender uma decisão antes de abrir o Figma. Uso IA no processo de verdade,
        com <A to="/time-de-ia">agentes que eu mesmo montei</A>. Também acompanho designers em transição de carreira, em{' '}
        <A to="/mentoria">mentorias individuais</A>.
      </p>
      <p>
        Moro em Foz do Iguaçu e criei o <A to="/cases/fozguide">Fozguide</A>, um guia gratuito da tríplice fronteira, em três idiomas, que
        funciona sem internet.
      </p>
      <p>
        Quando <A to="/fora-da-tela">fecho o Figma</A>, cozinho, cuido das plantas e faço pizza napolitana sem pressa. No fim de semana, tenho as
        Cataratas aqui do lado.
      </p>
    </>
  );
}

function Story() {
  return (
    <>
      <p>
        From 2018 to 2020, I studied Information Technology at IFCE, a federal institute in Ceará, Brazil. It was in the entrepreneurship
        classes that I started to explore my problem-solving side further. It only showed later on.
      </p>
      <p>
        In 2021, at Alldesk, in Fortaleza, I co-founded MIStech, a monitoring system for call centers that came out of the company's internal
        innovation program and was a StartupCE semifinalist in 2022. It was my first work in UX and product. That is where I learned to listen to
        the people who struggle with a screen before drawing the next one.
      </p>
      <p>
        Then I went to MerX Carbon to design geoprocessing tools for agribusiness, side by side with engineering. At Contmatic, I was back in
        accounting, where I had my first job, as an administrative assistant at Cerbras. I listened to accounting firms and found out that the most-mentioned pain wasn't the costliest. <A to="/cases/pesquisa-contabil">That research</A>{' '}
        changed the team's priority.
      </p>
      <p>
        At Repassa, part of Grupo Renner, I set up the design practice from scratch. I led <A to="/cases/repassa">the reopening of an item intake</A> that had
        been closed for five months, with NoCode and AI, without waiting for engineering. I hired the team's designer and, after she left, looked
        after three squads on my own.
      </p>
      <p>
        I worked on digital banking products at Caixa Econômica Federal, and today I design products for agribusiness at H2O Innovation, in
        Paraguay, Brazil and Bolivia.
      </p>
      <p>
        I like settling the rules, understanding the data and defending a decision before I open Figma. I really use AI in my
        process, with <A to="/time-de-ia">agents I built myself</A>. I also support designers going through a career change, in{' '}
        <A to="/mentoria">one-on-one mentoring</A>.
      </p>
      <p>
        I live in Foz do Iguaçu and created <A to="/cases/fozguide">Fozguide</A>, a free guide to the Triple Frontier, in three languages, that
        works without internet.
      </p>
      <p>
        When I <A to="/fora-da-tela">close Figma</A>, I cook, look after the plants and make Neapolitan pizza without any rush. On weekends, the
        Iguazu Falls are right next door.
      </p>
    </>
  );
}

export function SobrePage() {
  return (
    <article className="pr-wrap pt-[clamp(40px,8vh,88px)]">
      <div data-cena>
      <p data-in="apoio" className="pr-label text-[var(--ink-2)]">{L('Sobre mim', 'About me')}</p>
      <h1 data-in="leitura" className="pr-display mt-6 max-w-[17ch] text-[clamp(2.25rem,4.6vw,4.125rem)] leading-[1.08] tracking-[-0.03em]">
        {L('Gosto do trabalho que acontece antes da tela.', 'I like the work that happens before the screen.')}
      </h1>
      </div>
      <div data-cena className="mt-[clamp(40px,8vh,88px)] grid gap-x-4 gap-y-10 lg:grid-cols-[minmax(0,506fr)_minmax(0,840fr)]">
        <div className="max-w-[420px] lg:sticky lg:top-[104px] lg:self-start"><Portrait eager /></div>
        <div data-in="texto" style={after(160)} className="max-w-[60ch] space-y-6 text-[18px] leading-[1.55] tracking-[-0.015em] lg:text-[20px]">
          {L(<Historia />, <Story />)}
        </div>
      </div>
    </article>
  );
}
