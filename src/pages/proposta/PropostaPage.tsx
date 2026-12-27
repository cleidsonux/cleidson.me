import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig, useInView, type Variants } from 'motion/react';
import { ArrowRight } from '@phosphor-icons/react';
import { AboutMore, AboutToggle } from './AboutMore';
import { Awards } from './Awards';
import { Companies } from './Companies';
import { HeroFilm } from './HeroFilm';
import { HowIWork } from './HowIWork';
import { Testimonials } from './Testimonials';

import './proposta.css';
import { SiteNav, SiteFooter } from '../../site/SiteChrome';
import { WORK, LINKEDIN, CV, CV_NAME, type Media } from '../../site/content';

/**
 * Proposta de home no esquema do apparicio.com (Apparicio Jr.), com o conteúdo do portfólio.
 * Medidas tiradas da referência em 1440 (ver .reanimate/proposta/spec.md): Inter Display 72/48/32,
 * Geist Pixel nos rótulos e destaques, grid rótulo | texto | imagem, contadores [04] na navegação
 * com a seção ativa invertida. Ajustes da banca (Lia, Beto, Duda) em .reanimate/proposta/banca.md.
 */

const ease = [0.16, 1, 0.3, 1] as const;
/** Entrada das linhas: parte de 0.6 (não de 0.3, que dá 1,9:1 de contraste) e sobe pouco. */
const rise: Variants = { hidden: { opacity: 0.6, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };

function Rise({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
}) {
  const M = motion[as];
  return (
    <M className={className} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      {children}
    </M>
  );
}

/* ------------------------------------------------------------------- data */

const pad = (n: number) => String(n).padStart(2, '0');
const SECTION_PAD = 'pt-[clamp(80px,12vh,160px)]';

/* ------------------------------------------------------------------ media */

/**
 * Fotos em preto e branco, com a cor real no destaque: mouse ou foco no computador;
 * no celular, que não tem mouse, quando a foto passa pelo meio da tela (data-color).
 */
const MIDDLE = { margin: '-38% 0px -38% 0px' } as const;

function Portrait() {
  const ref = useRef<HTMLImageElement>(null);
  const middle = useInView(ref, MIDDLE);
  return <img ref={ref} data-color={middle} src="/media/profile.jpg" alt="Cleidson Franklin" loading="lazy" className="pr-photo pr-tone aspect-[4/5] w-full object-cover" />;
}

function MediaFrame({ media, className = '', eager, zoom }: { media: Media; className?: string; eager?: boolean; zoom?: boolean }) {
  const phones = media.shots.every((s) => s.phone);
  const ref = useRef<HTMLDivElement>(null);
  const middle = useInView(ref, MIDDLE);
  const loading = eager ? 'eager' : 'lazy';
  return (
    <div ref={ref} data-color={middle} className={`pr-frame pr-tone ${className.includes('absolute') ? '' : 'relative '}overflow-hidden ${className}`} style={{ background: media.bg }}>
      <div className={`absolute inset-0 ${zoom ? 'pr-zoom' : ''}`}>
        {media.cover ? (
          <img src={media.shots[0].src} alt="" loading={loading} style={media.pos ? { objectPosition: media.pos } : undefined} className={`absolute inset-0 h-full w-full object-center ${media.contain ? 'object-contain p-[2%]' : 'object-cover'}`} />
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

/** Primeira tela: uma frase só (o que faço em preto, de onde venho em cinza) e as empresas embaixo. */
function Hero() {
  return (
    <section id="top" aria-labelledby="pr-h1" className="pt-[clamp(108px,17vh,176px)]">
      <motion.div className="pr-wrap pr-hero" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
        <div>
        <p className="pr-label text-[var(--ink-2)]">Product Designer · E-commerce · Marketplace · B2B · Agro</p>
        <div className="pr-hero-text pr-display mt-6">
          <h1 id="pr-h1">Decido as regras, os dados e os fluxos antes da tela, e acompanho o resultado em produção.</h1>{' '}
          <p>
            Mais de cinco anos em e‑commerce, marketplace, B2B e agro. Na Repassa, montei o design do zero. Hoje desenho produtos para o agronegócio na H2O Innovation.
          </p>
        </div>
        <nav aria-label="Atalhos" className="mt-7 flex items-center gap-6 text-[15px]">
          <a href="#cases" className={QUICK}>Cases</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className={QUICK}>LinkedIn<span className="sr-only"> (abre em nova aba)</span></a>
          <a href={CV} download={CV_NAME} className={QUICK}>CV</a>
        </nav>
        </div>
        <HeroFilm />
      </motion.div>
      <Companies />
    </section>
  );
}

/* ------------------------------------------------------------------- work */

function SectionTitle({ id, title, n, intro }: { id: string; title: string; n?: number; intro?: string }) {
  return (
    <div>
      <h2 id={id} className="pr-display text-[clamp(2.25rem,3.35vw,3rem)] leading-[1.2] tracking-[-0.02em]">
        {title}
        {n != null && (
          <span aria-hidden className="pr-pixel ml-3 inline-block align-top text-[0.62em] leading-[1.6] text-[var(--ink-2)]">
            [{pad(n)}]
          </span>
        )}
      </h2>
      {intro && <p className="mt-6 max-w-[332px] text-[18px] leading-[1.4] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]">{intro}</p>}
    </div>
  );
}

export function Work() {
  return (
    <section aria-labelledby="cases" className="pr-wrap pt-[clamp(64px,10vh,120px)]">
      <SectionTitle id="cases" title="Cases selecionados" n={WORK.length} />
      <ol className="mt-10">
        {WORK.map((w) => (
          <Rise as="li" key={w.to} className="pr-row relative border-t border-[var(--line)] pb-12 pt-7 lg:pb-14">
            <div className="pr-grid lg:grid-rows-[auto_1fr]">
              <div className="lg:col-start-1 lg:row-start-1">
                <p className="pr-label text-[var(--ink-2)]">{w.company}</p>
                {w.flag && <p className="pr-pixel mt-3 text-[12px] uppercase text-[var(--muted)]">↳ {w.flag}</p>}
              </div>
              <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <p className="pr-label text-[var(--muted)]">{w.tag}</p>
                <h3 className="pr-display pr-row-title mt-4 text-[clamp(1.5rem,2vw,1.75rem)] leading-[1.2] tracking-[-0.01em]">
                  <Link to={w.to} className="after:absolute after:inset-0 after:content-['']">
                    <span className="sr-only">Case {w.company}: </span>
                    {w.title}
                  </Link>
                </h3>
                {'note' in w && w.note && <p className="mt-3 text-[15px] leading-[1.45] text-[var(--ink-2)]">{w.note}</p>}
                <span aria-hidden className="pr-pixel mt-6 inline-flex items-center gap-2 text-[12px] uppercase">
                  Ler o case <ArrowRight className="pr-arrow" />
                </span>
              </div>
              <p className="lg:col-start-1 lg:row-start-2 lg:mt-10 lg:self-start">
                <span className="pr-pixel block text-[clamp(1.5rem,2.25vw,1.75rem)] leading-[1.15] tracking-[-0.04em]">{w.figure}</span>
                <span className="mt-1 block max-w-[300px] text-[14px] leading-[1.4] text-[var(--ink-2)]">{w.legend}</span>
              </p>
              <MediaFrame
                media={w.media}
                zoom
                className="aspect-[4/3] w-full md:max-h-[420px] lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:aspect-[506/404] lg:max-h-none"
              />
            </div>
          </Rise>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------ how I work */

/* ------------------------------------------------------------------ about */

function About() {
  const [open, setOpen] = useState(false);
  return (
    <section aria-labelledby="sobre" className={`pr-wrap ${SECTION_PAD}`}>
      <div className="pr-grid">
        <SectionTitle id="sobre" title="Sobre" />
        <Rise className="lg:col-span-2">
          <div className="grid gap-6 md:grid-cols-[minmax(0,323fr)_minmax(0,501fr)] md:gap-4">
            <Portrait />
            <div className="space-y-5 text-[18px] leading-[1.45] tracking-[-0.02em] lg:text-[20px]">
              <p>
                Comecei do outro lado do balcão, no SAC. Cofundei uma ferramenta de monitoria para call centers e foi ali que virei
                designer: ouvindo quem sofre com a tela antes de desenhar a próxima.
              </p>
              <p className="text-[var(--muted)]">
                Hoje moro em Foz do Iguaçu. Gosto do trabalho que acontece antes da tela, de defender decisão com dado e de usar IA no
                processo de verdade: este site foi feito com agentes que eu mesmo montei.
              </p>
              <div className="pt-3"><AboutToggle open={open} onToggle={() => setOpen(!open)} /></div>
            </div>
          </div>
        </Rise>
      </div>
      <AboutMore open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

/* -------------------------------------------------------------------- page */

export function PropostaPage() {
  useEffect(() => {
    const prev = document.title;
    document.title = 'Cleidson Franklin · Product Designer';
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="pr-root min-h-screen">
        <a href="#cases" className="pr-skip">Pular para os cases</a>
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
