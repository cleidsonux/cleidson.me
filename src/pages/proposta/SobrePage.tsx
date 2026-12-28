import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Portrait } from './Portrait';
import { after } from '../../site/reveal';

/*
 * Página "Sobre mim": a história contada em texto corrido; a home fica só com o resumo.
 * Os fatos vêm do CV (.reanimate/cv/cv.html); ao mudar um lado, mude o outro.
 */

const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="underline decoration-1 underline-offset-4 hover:decoration-2">{children}</Link>
);

export function SobrePage() {
  return (
    <article className="pr-wrap pt-[clamp(40px,8vh,88px)]">
      <div data-cena>
      <p data-in="apoio" className="pr-label text-[var(--ink-2)]">Sobre mim</p>
      <h1 data-in="leitura" className="pr-display mt-6 max-w-[17ch] text-[clamp(2.25rem,4.6vw,4.125rem)] leading-[1.08] tracking-[-0.03em]">
        Comecei do outro lado do balcão, no SAC. Foi ali que virei designer.
      </h1>
      </div>
      <div data-cena className="mt-[clamp(40px,8vh,88px)] grid gap-x-4 gap-y-10 lg:grid-cols-[minmax(0,506fr)_minmax(0,840fr)]">
        <div className="max-w-[420px] lg:sticky lg:top-[104px] lg:self-start"><Portrait eager /></div>
        <div data-in="texto" style={after(160)} className="max-w-[60ch] space-y-6 text-[18px] leading-[1.55] tracking-[-0.015em] lg:text-[20px]">
          <p>
            Em 2021, em Fortaleza, eu atendia clientes na Alldesk. Em paralelo, cofundei a MIStech, um sistema de monitoria para call centers que
            nasceu no programa interno de inovação e foi semifinalista do StartupCE em 2022. Aprendi ali a ouvir quem sofre com a tela antes de
            desenhar a próxima.
          </p>
          <p>
            Depois fui para a MerX Carbon, desenhar ferramentas de geoprocessamento para o agro ao lado da engenharia. Na Contmatic, ouvi escritórios
            de contabilidade e descobri que a dor mais citada não era a mais cara. <A to="/cases/pesquisa-contabil">Essa pesquisa</A> mudou a
            prioridade do time.
          </p>
          <p>
            Na Repassa, do Grupo Renner, montei o design do zero. Liderei <A to="/cases/repassa">a reabertura de uma captação</A> parada havia cinco
            meses, com NoCode e IA, sem esperar a esteira de engenharia. Contratei a designer do time e, depois que ela saiu, cuidei de três squads
            sozinho.
          </p>
          <p>
            Passei pela Caixa Econômica Federal, em produtos digitais bancários, e hoje desenho produtos para o agronegócio na H2O Innovation, no
            Brasil e no Paraguai.
          </p>
          <p>
            Gosto do trabalho que acontece antes da tela: fechar as regras, entender os dados, defender uma decisão. Uso IA no processo de verdade,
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
        </div>
      </div>
    </article>
  );
}
