import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, useInView } from 'motion/react';
import { ArrowRight } from '@phosphor-icons/react';
import { Awards } from './Awards';
import { Companies } from './Companies';
import { HeroFilm } from './HeroFilm';
import { HowIWork } from './HowIWork';
import { Portrait } from './Portrait';
import { Testimonials } from './Testimonials';

import './proposta.css';
import { SiteNav, SiteFooter } from '../../site/SiteChrome';
import { Figure } from '../../site/Figure';
import { SectionTitle } from '../../site/SectionTitle';
import { after } from '../../site/reveal';
import { WORK, LINKEDIN, CV, CV_NAME, IN_DRIVE, NEW_TAB, type Media } from '../../site/content';
import { L } from '../../i18n/lang';

/**
 * Proposta de home no esquema do apparicio.com (Apparicio Jr.), com o conteúdo do portfólio.
 * Medidas tiradas da referência em 1440 (ver .reanimate/proposta/spec.md): Inter Display 72/48/32,
 * Geist Pixel nos rótulos e destaques, grid rótulo | texto | imagem, contadores [04] na navegação
 * com a seção ativa invertida. Ajustes da banca (Lia, Beto, Duda) em .reanimate/proposta/banca.md.
 */

const SECTION_PAD = 'pt-[clamp(80px,12vh,160px)]';

/* ------------------------------------------------------------------ media */

/**
 * Fotos em preto e branco, com a cor real no destaque: mouse ou foco no computador;
 * no celular, que não tem mouse, quando a foto passa pelo meio da tela (data-color).
 */
const MIDDLE = { margin: '-38% 0px -38% 0px' } as const;

function MediaFrame({ media, className = '', eager, zoom, cover }: { media: Media; className?: string; eager?: boolean; zoom?: boolean; cover?: string }) {
  const phones = media.shots.every((s) => s.phone);
  const ref = useRef<HTMLDivElement>(null);
  const middle = useInView(ref, MIDDLE);
  const loading = eager ? 'eager' : 'lazy';
  return (
    <div ref={ref} data-color={middle} data-cover={cover} data-in="foto" style={{ background: media.bg, ...after(90) }} className={`pr-frame pr-tone ${className.includes('absolute') ? '' : 'relative '}${className}`}>
      <div className={`absolute inset-0 ${zoom ? 'pr-zoom' : ''}`}>
        {media.cover ? (
          <img src={media.shots[0].src} alt="" loading={loading} style={media.pos ? { objectPosition: media.pos } : undefined} className={`absolute inset-0 h-full w-full object-center ${media.contain ? 'object-contain p-[2%]' : 'pr-anda object-cover'}`} />
        ) : phones ? (
          <div className="absolute inset-0 flex items-center justify-center gap-[3%]">
            {media.shots.map((s) => (
              <img
                key={s.src}
                src={s.src}
                alt=""
                loading={loading}
                className="pr-phone shrink-0 rounded-[12px] object-cover object-top shadow-[0_20px_50px_-20px_rgba(0,0,0,0.55)]"
              />
            ))}
          </div>
        ) : (
          <div className={`absolute inset-0 flex justify-center ${media.center ? 'items-center' : 'items-start pt-[8%]'}`}>
            <img
              src={media.shots[0].src}
              alt=""
              loading={loading}
              className="pr-window h-auto rounded-lg shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)]"
            />
          </div>
        )}
      </div>
    </div>
  );
}


/* -------------------------------------------------------------------- nav */

/* ------------------------------------------------------------------- hero */

const QUICK = 'inline-flex min-h-8 min-w-11 items-center text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]';

/**
 * Primeira tela: quadro preto da altura da janela, par do rodapé, com o menu, uma frase só (o que faço em branco, de
 * onde venho em cinza) e as empresas. Ele encolhe quando a página desce e cresce de volta quando sobe (motion.css).
 */
function Hero() {
  return (
    <section id="top" aria-labelledby="pr-h1">
      <div className="pr-wrap pt-[clamp(20px,2.25vw,32px)]">
      <div className="pr-topo">
      <SiteNav inside />
      <div data-cena className="pr-topo-pad pr-hero">
        <div>
        <p data-in="apoio" className="pr-label text-[var(--ink-2)]">{L('Product Designer · E-commerce · Marketplace · B2B · Agro', 'Product Designer · E-commerce · Marketplace · B2B · Agribusiness')}</p>
        <div data-in="leitura" className="pr-hero-text pr-display mt-4 lg:mt-6">
          <h1 id="pr-h1">{L('Decido as regras, os dados e os fluxos antes da tela, e acompanho o resultado em produção.', 'I decide the rules, the data and the flows before the screen, and follow the results in production.')}</h1>{' '}
          <p>
            {L(
              'Mais de cinco anos em produtos digitais. Na Repassa, a aprovação das peças na triagem foi de 47% para 74%. Hoje desenho produtos para o agronegócio no Paraguai, no Brasil e na Bolívia.',
              'More than five years in digital products. At Repassa, item approval at screening went from 47% to 74%. Today I design products for agribusiness in Paraguay, Brazil and Bolivia.',
            )}
          </p>
        </div>
        <nav aria-label={L('Atalhos', 'Shortcuts')} data-in="texto" style={after(420)} className="mt-5 flex items-center gap-6 text-[15px] lg:mt-7">
          <a href="#cases" className={QUICK}>{L('Cases', 'Work')}</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className={QUICK}>LinkedIn<span className="sr-only">{NEW_TAB}</span></a>
          <a href={CV} target="_blank" rel="noreferrer" className={QUICK}>{CV_NAME}<span className="sr-only">{IN_DRIVE}</span></a>
        </nav>
        </div>
        <HeroFilm />
      </div>
      <Companies />
      </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- work */

export function Work({ page }: { page?: boolean }) {
  return (
    <section aria-labelledby="cases" className="pr-wrap pt-[clamp(64px,10vh,120px)]">
      <SectionTitle id="cases" n={WORK.length} page={page}>{L('Cases selecionados', 'Selected work')}</SectionTitle>
      <ol className="mt-10">
        {WORK.map((w) => (
          <li key={w.to} data-cena className="ln pr-row pb-12 pt-7 lg:pb-14">
            <div className="pr-grid lg:grid-rows-[auto_1fr]">
              <div data-in="apoio" style={after(120)} className="lg:col-start-1 lg:row-start-1">
                <p className="pr-label text-[var(--ink-2)]">{w.company}</p>
                {w.flag && <p className="pr-pixel mt-3 text-[12px] uppercase text-[var(--muted)]">↳ {w.flag}</p>}
              </div>
              <div data-in="texto" style={after(140)} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <p className="pr-label text-[var(--muted)]">{w.tag}</p>
                <h3 className="pr-display pr-row-title mt-4 text-[clamp(1.5rem,2vw,1.75rem)] leading-[1.2] tracking-[-0.01em]">
                  <Link to={w.to} className="after:absolute after:inset-0 after:content-['']">
                    <span className="sr-only">Case {w.company}: </span>
                    {w.title}
                  </Link>
                </h3>
                {'note' in w && w.note && <p className="mt-3 text-[15px] leading-[1.45] text-[var(--ink-2)]">{w.note}</p>}
                <span aria-hidden className="pr-pixel mt-6 inline-flex items-center gap-2 text-[12px] uppercase">
                  {L('Ler o case', 'Read the case')} <ArrowRight className="pr-arrow" />
                </span>
              </div>
              <p data-in="texto" style={after(210)} className="lg:col-start-1 lg:row-start-2 lg:mt-10 lg:self-start">
                <span className="pr-pixel block text-[clamp(1.75rem,2.5vw,2.125rem)] leading-[1.15] tracking-[-0.025em]"><Figure value={w.figure} /></span>
                <span className="mt-1 block max-w-[300px] text-[14px] leading-[1.4] text-[var(--ink-2)]">{w.legend}</span>
              </p>
              <div data-cena className="lg:col-start-3 lg:row-span-2 lg:row-start-1">
              <MediaFrame
                media={w.media}
                zoom
                cover={w.to}
                className="aspect-[4/3] w-full md:max-h-[420px] lg:aspect-[506/404] lg:max-h-none"
              />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------ how I work */

/* ------------------------------------------------------------------ about */

function About() {
  return (
    <section aria-labelledby="sobre" className={`pr-wrap ${SECTION_PAD}`}>
      <div className="pr-grid">
        <SectionTitle id="sobre">{L('Sobre', 'About')}</SectionTitle>
        <div data-cena className="lg:col-span-2">
          <div className="grid gap-6 md:grid-cols-[minmax(0,323fr)_minmax(0,501fr)] md:gap-4">
            <Portrait />
            <div data-in="texto" style={after(160)} className="space-y-5 text-[18px] leading-[1.45] tracking-[-0.02em] lg:text-[20px]">
              <p>
                {L(
                  'Foi nas aulas de empreendedorismo do IFCE que comecei a explorar mais o meu lado de resolver problemas. O reflexo só veio adiante, quando cofundei uma ferramenta de monitoria para call centers e virei designer ouvindo quem sofre com a tela.',
                  'It was in the entrepreneurship classes at IFCE, a federal institute in Brazil, that I started to explore my problem-solving side further. It only showed later on, when I co-founded a monitoring tool for call centers and became a designer by listening to the people who struggle with a screen.',
                )}
              </p>
              <p className="text-[var(--muted)]">
                {L(
                  'Hoje moro em Foz do Iguaçu. Gosto do trabalho que acontece antes da tela, de defender decisão com dado e de usar IA no processo de verdade: este site foi feito com agentes que eu mesmo montei.',
                  'I live in Foz do Iguaçu, in the south of Brazil. I like the work that happens before the screen, defending decisions with data and really using AI in my process: this site was made with agents I built myself.',
                )}
              </p>
              <div className="pt-3"><Link to="/sobre" className="ab-btn">{L('Ler a história completa', 'Read the full story')} <ArrowRight aria-hidden /></Link></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- page */

export function PropostaPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="pr-root min-h-screen">
        <a href="#cases" className="pr-skip">{L('Pular para os cases', 'Skip to my work')}</a>
        <SiteNav />
        <main>
          <Hero />
          <Work />
          <HowIWork />
          <Testimonials />
          <Awards />
          <About />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
