import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from '@phosphor-icons/react';
import { MotionConfig } from 'motion/react';
import { SiteFooter } from './SiteChrome';
import './site.css';
import './exit.css';

/** Para onde o Sair leva: o ponto da home de onde a página costuma ser aberta. */
function exitTo(pathname: string) {
  if (pathname.startsWith('/exploracoes/')) return '/exploracoes';
  if (pathname.startsWith('/cases')) return '/#cases';
  if (pathname === '/sobre') return '/#sobre';
  if (pathname === '/recomendacoes') return '/#recomendacoes';
  return '/';
}

function Exit() {
  const to = exitTo(useLocation().pathname);
  return (
    <Link to={to} className="pr-exit">
      <X aria-hidden /> Sair<span className="sr-only">, voltar para {to === '/exploracoes' ? 'o Laboratório' : 'a página inicial'}</span>
    </Link>
  );
}

/**
 * Moldura das páginas internas: sem menu, só o botão Sair, o conteúdo e o rodapé da home,
 * com fundo branco e a tipografia da home. As páginas antigas entram em .site-legacy, que
 * troca a paleta (verde, âmbar, violeta, papel) pela da home sem reescrever cada página.
 */
export function SiteShell({ children, title }: { children: ReactNode; title?: string }) {
  useEffect(() => {
    document.title = title ? `${title} · Cleidson Franklin` : 'Cleidson Franklin · Product Designer';
  }, [title]);
  return (
    <MotionConfig reducedMotion="user">
      <div className="pr-root site-legacy min-h-screen">
        <a href="#conteudo" className="pr-skip">Pular para o conteúdo</a>
        <Exit />
        <main id="conteudo" className="pt-10">
          {children}
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
