import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { articles, type Article, type Block } from '../data/articles';
import { BoardSketch } from '../components/BoardSketch';
import { NotFound } from './NotFound';
import { AnimationLab } from '../explorations/animations/AnimationLab';
import { LAB_SLUG, labAnimations } from '../explorations/animations';
import '../site/lab.css';

/*
 * Laboratório: a entrada (`/exploracoes`) reúne as animações e os artigos no grid da home;
 * cada artigo (`/exploracoes/:slug`) abre em uma página de leitura com o índice ao lado.
 */

const pad = (n: number) => String(n).padStart(2, '0');
const name = (a: Article) => a.title.replace(/:$/, '');
const H1 = 'pr-display text-[clamp(2.25rem,4.6vw,4.125rem)] leading-[1.08] tracking-[-0.03em]';
const LEDE = 'text-pretty max-w-[56ch] text-[18px] leading-[1.45] tracking-[-0.02em] text-[var(--muted)] lg:text-[20px]';
const QUICK = 'inline-flex min-h-11 items-center text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]';

function Title({ id, n, children }: { id: string; n: number; children: string }) {
  return (
    <h2 id={id} className="pr-display text-[clamp(2.25rem,3.35vw,3rem)] leading-[1.2] tracking-[-0.02em]">
      {children}
      <span aria-hidden className="pr-pixel ml-2 inline-block align-top text-[0.5em] leading-[1.7] text-[var(--ink-2)] sm:ml-3">[{pad(n)}]</span>
    </h2>
  );
}

function Index() {
  return (
    <div className="lb pr-wrap pt-[clamp(40px,8vh,88px)]">
      <header className="pb-[clamp(56px,9vh,104px)]">
        <p className="pr-label text-[var(--ink-2)]">Laboratório</p>
        <h1 className={`${H1} mt-6 max-w-[19ch]`}>Onde testo ideias, ferramentas e jeitos de trabalhar.</h1>
        <p className={`${LEDE} mt-8`}>Projetos paralelos. Alguns viram parte do meu processo, outros só me ensinam algo.</p>
        <nav aria-label="Nesta página" className="mt-5 flex flex-wrap items-center gap-x-6 text-[15px]">
          <a href="#animacoes" className={QUICK}>Animações</a>
          <a href="#artigos" className={QUICK}>Artigos</a>
        </nav>
      </header>

      <section aria-labelledby="animacoes">
        <Title id="animacoes" n={labAnimations.length}>Animações</Title>
        <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)]">
          Movimentos que me chamaram atenção na web, desmontados quadro a quadro e reconstruídos com os meus ícones e textos.
        </p>
        <AnimationLab />
      </section>

      <section aria-labelledby="artigos" className="pr-grid pt-[clamp(80px,12vh,160px)]">
        <Title id="artigos" n={articles.length}>Artigos</Title>
        <ul className="mt-4 lg:col-span-2 lg:mt-0">
          {articles.map((a) => (
            <li key={a.slug} className="border-t border-[var(--line)]">
              <Link to={`/exploracoes/${a.slug}`} className="pr-row block py-7">
                <p className="text-[14px] text-[var(--muted)]">
                  <span className="pr-pixel text-[var(--ink-2)]">{a.date} · {a.readMin} min</span>
                </p>
                <h3 className="pr-row-title mt-2 max-w-[34ch] text-[clamp(1.375rem,1.95vw,1.75rem)] leading-[1.2] tracking-[-0.025em]" style={{ fontWeight: 400 }}>
                  {a.title} {a.accent}
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 text-[15px]">
                  Ler o artigo <ArrowRight aria-hidden className="pr-arrow" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-[clamp(80px,12vh,160px)] text-[13px] leading-[1.5] text-[var(--muted)]">
        Vídeos do site, editados. Praia: <Credit file="Aerial_view_of_sand_beach._Top_view_sea_waves._Drone_footage.webm">Nature video, HD - 4K</Credit> (CC BY 3.0). Cataratas:{' '}
        <Credit file="Iguazu_Falls,_Garganta_del_Diablo.webm">Arian Zwegers</Credit> (CC BY 2.0) e{' '}
        <Credit file="Iguazu_Falls_(Cataratas_de_Iguasu)_in_Argentina.webm">redwing115</Credit> (CC BY 3.0).
      </p>
    </div>
  );
}

/** Crédito exigido pela licença dos vídeos (Creative Commons). */
function Credit({ file, children }: { file: string; children: string }) {
  return (
    <a href={`https://commons.wikimedia.org/wiki/File:${file}`} target="_blank" rel="noreferrer" className="underline underline-offset-2">
      {children}<span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

/** Seção do artigo que está sendo lida. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.3;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ids]);
  return active;
}

function Prompt({ step, title, text }: { step: string; title: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* sem acesso à área de transferência */
    }
  };
  return (
    <div className="lb-prompt mt-3">
      <div className="flex items-start justify-between gap-4">
        <h3 className="flex items-baseline gap-3 text-[18px] leading-[1.35] tracking-[-0.02em]">
          <span className="pr-pixel text-[var(--ink-2)]">{step}</span>
          {title}
        </h3>
        <button type="button" onClick={copy} className="-my-2.5 inline-flex min-h-11 shrink-0 items-center text-[14px] text-[var(--ink-2)] underline-offset-4 hover:text-[var(--ink)] hover:underline">
          {copied ? 'Copiado' : 'Copiar'}<span className="sr-only"> o prompt {title}</span>
        </button>
      </div>
      <p className="mt-3 whitespace-pre-wrap text-[16px] leading-[1.55] tracking-[-0.01em] text-[var(--ink-2)]">{text}</p>
      <span role="status" className="sr-only">{copied ? 'Prompt copiado' : ''}</span>
    </div>
  );
}

function BlockView({ block, index }: { block: Block; index: number }) {
  switch (block.type) {
    case 'p':
      return <p className="mt-5">{block.text}</p>;
    case 'list':
      return (
        <ul className="mt-6">
          {block.items.map((item) => (
            <li key={item} className="border-t border-[var(--line)] py-3 last:border-b">{item}</li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote className="pr-display my-12 text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.25] tracking-[-0.025em] text-[var(--ink)]">
          “{block.text}”
        </blockquote>
      );
    case 'figure':
      return (
        <figure className="my-10">
          <div className="rounded-[12px] bg-[#f3f3f1] p-5 grayscale md:p-8"><BoardSketch /></div>
          <figcaption className="mt-3 text-[14px] leading-[1.45] text-[var(--muted)]">{block.caption}</figcaption>
        </figure>
      );
    case 'prompt':
      return <Prompt step={block.step} title={block.title} text={block.text} />;
    case 'learning':
      return (
        <div className="mt-6 grid grid-cols-[2.5rem_1fr] border-t border-[var(--line)] pt-5">
          <span aria-hidden className="pr-pixel text-[var(--ink-2)]">{pad(index + 1)}</span>
          <div>
            <h3 className="text-[18px] leading-[1.35] tracking-[-0.02em] text-[var(--ink)]">{block.title}</h3>
            <p className="mt-2">{block.text}</p>
          </div>
        </div>
      );
  }
}

function ArticlePage({ article }: { article: Article }) {
  const ids = useMemo(() => article.sections.map((s) => s.id), [article]);
  const active = useActiveSection(ids);
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  return (
    <article className="lb pr-wrap pt-[clamp(24px,4vh,48px)]">
      <Link to="/exploracoes" className={`${QUICK} gap-2 text-[15px]`}><ArrowLeft aria-hidden /> Laboratório</Link>
      <header className="mt-8 pb-[clamp(48px,8vh,88px)]">
        <p className="pr-label text-[var(--ink-2)]">{article.tags.join(' · ')}</p>
        <h1 className={`${H1} mt-6 max-w-[22ch]`}>
          {article.title} <span className="pr-em">{article.accent}</span>
        </h1>
        <p className={`${LEDE} mt-8`}>{article.lede}</p>
        <p className="pr-pixel mt-6 text-[15px] text-[var(--ink-2)]">{article.date} · {article.readMin} min de leitura</p>
      </header>

      <div className="grid gap-x-4 lg:grid-cols-[minmax(0,506fr)_minmax(0,840fr)]">
        <nav aria-label="Neste artigo" className="lb-toc hidden text-[15px] leading-[1.4] lg:sticky lg:top-[104px] lg:block lg:self-start">
          {article.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>{s.title}</a>
          ))}
        </nav>
        <div className="max-w-[720px] space-y-[clamp(56px,8vh,88px)] text-[17px] leading-[1.6] tracking-[-0.01em] text-[var(--ink-2)] lg:text-[18px]">
          {article.sections.map((section) => {
            let learning = -1;
            const rebuilt = section.blocks.some((b) => b.type === 'prompt' && b.draft);
            return (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id} className="pr-display text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.2] tracking-[-0.025em] text-[var(--ink)]">{section.title}</h2>
                {section.blocks.map((block, i) => {
                  if (block.type === 'learning') learning += 1;
                  return <BlockView key={i} block={block} index={learning} />;
                })}
                {rebuilt && <p className="mt-4 text-[14px] leading-[1.45] text-[var(--muted)]">Prompts reconstruídos a partir das etapas documentadas do projeto.</p>}
              </section>
            );
          })}
        </div>
      </div>

      <Link to={`/exploracoes/${next.slug}`} className="pr-row mt-[clamp(80px,12vh,160px)] block border-t border-[var(--line)] pt-6">
        <span className="pr-label text-[var(--ink-2)]">Próximo artigo</span>
        <span className="pr-row-title pr-display mt-3 flex items-center gap-4 text-[clamp(1.75rem,3.35vw,3rem)] leading-[1.2] tracking-[-0.02em]">
          {name(next)} <ArrowRight aria-hidden className="pr-arrow text-[0.7em]" />
        </span>
      </Link>
    </article>
  );
}

export function Explorations() {
  const { slug } = useParams();
  if (!slug) return <Index />;
  if (slug === LAB_SLUG) return <Navigate to="/exploracoes#animacoes" replace />;
  const article = articles.find((a) => a.slug === slug);
  return article ? <ArticlePage key={slug} article={article} /> : <NotFound />;
}
