import { useEffect, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { SiteNav, SiteFooter } from './SiteChrome';
import './site.css';

/**
 * Moldura das páginas internas no modelo da home: o mesmo menu fixo, o mesmo rodapé,
 * fundo branco e a tipografia da home. As páginas antigas entram em .site-legacy, que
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
        <SiteNav />
        <main id="conteudo" className="pt-[72px]">
          {children}
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
