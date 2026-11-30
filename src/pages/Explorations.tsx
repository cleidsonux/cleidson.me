import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Copy, Check, Plus, FilmStrip, Article as ArticleIcon } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { articles, type Article, type Block } from '../data/articles';
import { BoardSketch } from '../components/BoardSketch';
import { NotFound } from './NotFound';
import { AnimationLab } from '../explorations/animations/AnimationLab';
import { LAB_SLUG, labAnimations } from '../explorations/animations';

const pad = (n: number) => String(n).padStart(2, '0');

/** Which article section is currently being read (for the "on this page" index). */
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

function PromptCard({ step, title, text, draft }: { step: string; title: string; text: string; draft?: boolean }) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };
  return (
    <div className="rounded-2xl bg-slate-950 text-stone-200 overflow-hidden my-6">
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-white/10">
        <span className="flex items-center gap-3 min-w-0">
          <span className="font-accent text-lg text-stone-400">{step}</span>
          <span className="text-sm font-medium text-white truncate">{title}</span>
          {draft && (
            <span className="shrink-0 text-[9px] font-mono uppercase tracking-[0.16em] px-1.5 py-0.5 rounded border border-white/20 text-stone-400">
              {t('article.draft')}
            </span>
          )}
        </span>
        <button
          type="button"
          onClick={copy}
          className="press shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-stone-400 hover:text-white hover:bg-white/10"
        >
          <span className="relative w-3.5 h-3.5">
            <Copy className={`absolute inset-0 icon-swap ${copied ? 'icon-off' : ''}`} />
            <Check weight="bold" className={`absolute inset-0 icon-swap ${copied ? '' : 'icon-off'}`} />
          </span>
          {copied ? t('article.copied') : t('article.copy')}
        </button>
      </div>
      <p className="px-5 py-5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap">{text}</p>
    </div>
  );
}

function BlockView({ block, index }: { block: Block; index: number }) {
  switch (block.type) {
    case 'p':
      return <p className="my-5">{block.text}</p>;
    case 'list':
      return (
        <ul className="my-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[0.7em] w-1.5 h-1.5 rounded-full bg-slate-900 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote className="my-10 pl-6 border-l-2 border-slate-900 font-accent text-2xl md:text-3xl leading-snug text-slate-900">
          {block.text}
        </blockquote>
      );
    case 'figure':
      return (
        <figure className="my-10">
          <div className="rounded-[1.5rem] bg-stone-100 border border-stone-200 p-5 md:p-8">
            <BoardSketch />
          </div>
          <figcaption className="mt-3 text-xs font-mono text-stone-500">{block.caption}</figcaption>
        </figure>
      );
    case 'prompt':
      return <PromptCard {...block} />;
    case 'learning':
      return (
        <div className="my-8 grid grid-cols-[2.5rem_1fr] gap-x-4">
          <span className="font-accent text-3xl leading-none text-stone-400">{pad(index + 1)}</span>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 tracking-tight">{block.title}</h3>
            <p className="mt-2">{block.text}</p>
          </div>
        </div>
      );
  }
}

function ArticleView({ article }: { article: Article }) {
  return (
    <article className="min-w-0 max-w-[46rem]">
      <header>
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500">
          <span>{article.date}</span>
          <span className="text-stone-300">·</span>
          <span>{article.readMin} min</span>
          {article.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full border border-stone-300 text-stone-600">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02] text-slate-900 text-balance">
          {article.title}{' '}
          <span className="font-accent font-normal text-stone-500">{article.accent}</span>
        </h1>
        <p className="mt-8 text-xl text-slate-600 leading-relaxed">{article.lede}</p>
      </header>

      <div className="mt-12 text-[17px] text-slate-700 leading-relaxed">
        {article.sections.map((section, sIdx) => {
          let learningIdx = -1;
          return (
            <section key={section.id} id={section.id} className="pt-10 mt-10 border-t border-stone-300/70 scroll-mt-8">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">{pad(sIdx + 1)}</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{section.title}</h2>
              {section.blocks.map((block, i) => {
                if (block.type === 'learning') learningIdx += 1;
                return <BlockView key={i} block={block} index={learningIdx} />;
              })}
            </section>
          );
        })}
      </div>
    </article>
  );
}

/**
 * Explorations as a set of articles: a sticky side menu lists the articles and,
 * for the open one, its sections (tracking scroll); the article reads on the right.
 * `/exploracoes` opens the first article; `/exploracoes/:slug` a specific one.
 */
export function Explorations() {
  const { t } = useT();
  const { slug } = useParams();
  const isLab = slug === LAB_SLUG;
  const article = isLab ? undefined : slug ? articles.find((a) => a.slug === slug) : articles[0];
  const ids = useMemo(() => article?.sections.map((s) => s.id) ?? [], [article]);
  const active = useActiveSection(ids);

  if (!article && !isLab) return <NotFound />;

  return (
    <div className="page-enter max-w-6xl mx-auto px-6 lg:px-12 pt-10 lg:pt-16 pb-16 grid grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)] gap-10 lg:gap-14">
      {/* Side menu */}
      <aside className="lg:sticky lg:top-10 lg:self-start">
        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-stone-400">{t('lab.label')}</div>
        <ol className="mt-3 space-y-1">
          <li>
            <Link
              to={`/exploracoes/${LAB_SLUG}`}
              className={`press-soft flex gap-3 rounded-xl px-3 py-2.5 ${isLab ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-stone-200/50'}`}
            >
              <FilmStrip className="mt-0.5 text-sm shrink-0 text-stone-400" />
              <span className="flex flex-col">
                <span className="text-sm font-medium leading-snug">{t('lab.menu')}</span>
                <span className={`text-xs ${isLab ? 'text-stone-400' : 'text-stone-500'}`}>
                  {labAnimations.length} · {t('lab.menuMeta')}
                </span>
              </span>
            </Link>
          </li>
          {articles.map((a) => {
            const isOpen = a.slug === article?.slug;
            return (
              <li key={a.slug}>
                <Link
                  to={`/exploracoes/${a.slug}`}
                  className={`press-soft flex gap-3 rounded-xl px-3 py-2.5 ${isOpen ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-stone-200/50'}`}
                >
                  <ArticleIcon className="mt-0.5 text-sm shrink-0 text-stone-400" />
                  <span className="flex flex-col">
                    <span className="text-sm font-medium leading-snug">{a.title.replace(/:$/, '')}</span>
                    <span className={`text-xs ${isOpen ? 'text-stone-400' : 'text-stone-500'}`}>
                      {a.date} · {a.readMin} min
                    </span>
                  </span>
                </Link>

                {/* On this page */}
                {isOpen && (
                  <ol className="hidden lg:block mt-3 mb-2 ml-3 pl-3 border-l border-stone-300/70 space-y-0.5">
                    {a.sections.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className={`relative block py-1 pl-3 text-[13px] transition-colors ${
                            active === s.id ? 'text-slate-900 font-medium' : 'text-stone-500 hover:text-slate-900'
                          }`}
                        >
                          {active === s.id && <span className="absolute -left-[13px] top-1.5 bottom-1.5 w-px bg-slate-900" />}
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
          <li className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-stone-400 border border-dashed border-stone-300 mt-2">
            <Plus weight="bold" className="text-xs" />
            <span className="text-xs">{t('explore.next.title')}</span>
          </li>
        </ol>

      </aside>

      {article ? <ArticleView article={article} /> : <AnimationLab />}
    </div>
  );
}
