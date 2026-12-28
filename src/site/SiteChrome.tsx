import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, List, X } from '@phosphor-icons/react';
import { SECTIONS, OBSERVED, EMAIL, LINKEDIN, GITHUB, CV, CV_NAME, IN_DRIVE, NEW_TAB } from './content';
import { L, LANG, pathIn, rememberLang } from '../i18n/lang';
import '../pages/proposta/proposta.css';

/* Menu da home e rodapé do site (o rodapé aparece em todas as páginas). */

const pad = (n: number) => String(n).padStart(2, '0');
const SECTION_PAD = 'pt-[clamp(80px,12vh,160px)]';

/** Troca de idioma: leva para esta mesma página no outro idioma e guarda a escolha. */
function LangSwitch({ names, className = '' }: { names: [string, string]; className?: string }) {
  const { pathname } = useLocation();
  const other = LANG === 'pt' ? 'en' : 'pt';
  return (
    <span className={`pr-lang ${className}`}>
      {(['pt', 'en'] as const).map((code, i) =>
        code === LANG ? (
          <span key={code} aria-hidden>{names[i]}</span>
        ) : (
          <a key={code} href={pathIn(other, pathname)} hrefLang={other === 'pt' ? 'pt-BR' : 'en'} lang={other === 'pt' ? 'pt-BR' : 'en'} onClick={() => rememberLang(other)}>
            {names[i]}<span className="sr-only">{other === 'pt' ? ', ver esta página em português' : ', view this page in English'}</span>
          </a>
        ),
      )}
    </span>
  );
}

/** Seções observadas para o destaque da nav. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const pairs = OBSERVED.map((id) => [id, document.getElementById(id)?.closest('section, footer')] as const).filter(
      (p): p is readonly [string, HTMLElement] => !!p[1],
    );
    if (!pairs.length) return;
    // Vale a seção que cruza uma linha perto do topo, onde o título para ao clicar no menu; no fim da página, a última.
    const read = () => {
      const line = Math.min(innerHeight / 4, 220);
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const hit = atEnd
        ? pairs[pairs.length - 1]
        : pairs.find(([, el]) => {
            const r = el.getBoundingClientRect();
            return r.top <= line && r.bottom > line;
          });
      setActive(hit?.[0] ?? null);
    };
    const first = requestAnimationFrame(read);
    addEventListener('scroll', read, { passive: true });
    addEventListener('resize', read);
    return () => {
      cancelAnimationFrame(first);
      removeEventListener('scroll', read);
      removeEventListener('resize', read);
    };
  }, []);
  return active;
}

/**
 * O menu existe em dois lugares: dentro do quadro preto do topo (inside), que vai embora com ele, e na barra branca
 * fixa, que só desce depois que o quadro passou. O que não está em uso fica inerte.
 */
export function SiteNav({ inside }: { inside?: boolean }) {
  const current = useActiveSection();
  const active = inside ? null : current;
  const bar = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    const card = document.querySelector('.pr-topo');
    const read = () => {
      const el = bar.current;
      if (!el || !card) return;
      const passed = card.getBoundingClientRect().bottom < 88;
      const off = inside ? passed : !passed;
      if (el.inert === off) return;
      el.inert = off;
      if (off) setOpen(false);
    };
    read();
    addEventListener('scroll', read, { passive: true });
    addEventListener('resize', read);
    return () => {
      removeEventListener('scroll', read);
      removeEventListener('resize', read);
    };
  }, [inside]);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  // A marca preta desliza de um item do menu para o outro; quando não há item, some e reaparece já no lugar.
  useLayoutEffect(() => {
    const place = (still: boolean) => {
      const box = mark.current;
      const link = list.current?.querySelector<HTMLElement>('[aria-current]');
      if (!box || !list.current) return;
      if (!link) {
        box.style.opacity = '0';
        return;
      }
      const all = list.current.getBoundingClientRect();
      const r = link.getBoundingClientRect();
      if (still || box.style.opacity !== '1') {
        box.style.transition = 'opacity 0.2s ease';
        requestAnimationFrame(() => requestAnimationFrame(() => { box.style.transition = ''; }));
      }
      box.style.clipPath = `inset(${r.top - all.top}px ${all.right - r.right}px ${all.bottom - r.bottom}px ${r.left - all.left}px round 6px)`;
      box.style.opacity = '1';
    };
    place(false);
    const size = new ResizeObserver(() => place(true));
    if (list.current) size.observe(list.current);
    return () => size.disconnect();
  }, [active]);
  const items = [...SECTIONS, { id: 'sobre', label: L('Sobre', 'About'), n: undefined as number | undefined }, { id: 'contato', label: L('Contato', 'Contact'), n: undefined as number | undefined }];
  const gap = inside ? 'gap-[clamp(6px,calc(10.6vw-128px),40px)]' : 'gap-[clamp(10px,calc(10.6vw-104px),64px)]';
  const menuId = inside ? 'pr-menu-topo' : 'pr-menu';
  return (
    <header ref={bar} className={inside ? 'pr-topo-nav' : 'pr-top fixed inset-x-0 top-0 z-50 bg-white'}>
      <div className={`flex items-center justify-between gap-6 ${inside ? 'pr-topo-pad h-[72px] lg:h-[88px]' : 'pr-wrap h-[72px]'}`}>
        <Link to="#top" replace className="flex min-h-11 items-center gap-2 whitespace-nowrap">
          <span className="pr-display text-[14px] font-semibold uppercase tracking-[-0.02em]">Cleidson</span>
          <span className="pr-pixel text-[12px] uppercase text-[var(--ink-2)] max-[359px]:hidden">Product Designer</span>
        </Link>
        <nav aria-label={L('Seções', 'Sections')} className="relative hidden xl:block">
          <ul ref={list} className={`flex items-center ${gap}`}>
            {items.map((s) => (
              <li key={s.id}>
                <Link
                  to={`#${s.id}`}
                  replace
                  className="pr-navlink pr-pixel"
                  aria-current={active === s.id ? 'location' : undefined}
                >
                  {s.label}
                  {s.n != null && (
                    <span aria-hidden className="pr-count ml-1">
                      [{pad(s.n)}]
                    </span>
                  )}
                </Link>
              </li>
            ))}
            <li>
              <a href={CV} target="_blank" rel="noreferrer" className="pr-navlink pr-pixel">
                {CV_NAME}<span className="sr-only">{IN_DRIVE}</span> <ArrowUpRight aria-hidden className="ml-1" />
              </a>
            </li>
          </ul>
          <div ref={mark} aria-hidden className="pr-marca">
            <ul className={`flex items-center ${gap}`}>
              {items.map((s) => (
                <li key={s.id}>
                  <span className="pr-navlink pr-pixel">
                    {s.label}
                    {s.n != null && <span className="pr-count ml-1">[{pad(s.n)}]</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="flex items-center gap-5">
        {/* no celular não cabe ao lado do nome: a troca fica dentro do menu */}
        <LangSwitch names={['PT', 'EN']} className="pr-pixel text-[14px] uppercase max-sm:!hidden" />
        <button
          ref={btn}
          type="button"
          className="pr-pixel inline-flex min-h-11 items-center gap-2 text-[14px] uppercase xl:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden /> : <List aria-hidden />} Menu
        </button>
        </div>
      </div>
      {open && (
        <nav ref={menu} id={menuId} aria-label={L('Seções', 'Sections')} className={`pr-gaveta ${inside ? 'pr-topo-pad' : 'pr-wrap'} border-t border-[var(--line)] pb-4 xl:hidden`}>
          <ul>
            {items.map((s) => (
              <li key={s.id} className="border-b border-[var(--line)]">
                <Link to={`#${s.id}`} replace onClick={() => setOpen(false)} aria-current={active === s.id ? 'location' : undefined} className="pr-menulink pr-pixel flex min-h-12 items-center text-[16px] uppercase">
                  {s.label}
                  {s.n != null && (
                    <span aria-hidden className="pr-count ml-2">
                      [{pad(s.n)}]
                    </span>
                  )}
                </Link>
              </li>
            ))}
            <li>
              <a href={CV} target="_blank" rel="noreferrer" className="pr-pixel flex min-h-12 items-center text-[16px] uppercase">
                {CV_NAME}<span className="sr-only">{IN_DRIVE}</span> <ArrowUpRight aria-hidden className="ml-1" />
              </a>
            </li>
            <li className="border-t border-[var(--line)] sm:hidden">
              <LangSwitch names={['Português', 'English']} className="pr-pixel -ml-1.5 min-h-12 text-[16px] uppercase" />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

const FOOT_LINK = 'inline-flex min-h-9 items-center transition-colors hover:text-white/60';

export function SiteFooter() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <footer className={`pr-wrap pb-[clamp(20px,2.25vw,32px)] ${SECTION_PAD}`}>
      <div className="pr-foot">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,4vw,64px)] pb-10 pt-[clamp(48px,7vw,112px)]">
          <p id="contato" className="pr-pixel max-w-[22ch] scroll-mt-[160px] text-balance text-[clamp(1.35rem,2.25vw,2rem)] leading-[1.2] tracking-[-0.025em]">
            {L('Para vagas, projetos ou mentoria, fale comigo.', 'For roles, projects or mentoring, talk to me.')}
          </p>
          <a href={`mailto:${EMAIL}`} className="mt-6 block transition-colors hover:text-white/60" aria-label={`${L('Enviar e-mail para', 'Send an email to')} ${EMAIL}`}>
            <svg aria-hidden viewBox="0 0 1000 96" className="block w-full">
              <text
                x="0"
                y="76"
                textLength="1000"
                lengthAdjust="spacing"
                fill="currentColor"
                style={{ font: '300 78px "Inter PR", Inter, system-ui, sans-serif', fontVariationSettings: "'opsz' 32" }}
              >
                {EMAIL.toUpperCase()}
              </text>
            </svg>
          </a>

          <div className="mt-[clamp(40px,5.5vw,88px)] grid gap-8 border-t border-white/25 pt-4 sm:grid-cols-3">
            <div>
              <p className="pr-label text-white/60">{L('E-mail', 'Email')}</p>
              <p className="mt-3 select-all break-all text-[18px] sm:max-lg:text-[min(2.1vw,18px)] lg:text-[20px]">{EMAIL}</p>
              <button type="button" onClick={copy} className="pr-label mt-2 inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
                {copied ? L('Copiado', 'Copied') : L('Copiar e-mail', 'Copy email')}
              </button>
              <span role="status" className="sr-only">
                {copied ? L('E-mail copiado', 'Email copied') : ''}
              </span>
            </div>
            <div>
              <p className="pr-label text-white/60">{L('Páginas', 'Pages')}</p>
              <ul className="mt-3 space-y-1 text-[18px] lg:text-[20px]">
                {[
                  ['/cases', L('Todos os cases', 'All cases')],
                  ['/sobre', L('Sobre mim', 'About me')],
                  ['/time-de-ia', L('Meu time de IA', 'My AI team')],
                  ['/mentoria', L('Mentoria', 'Mentoring')],
                  ['/exploracoes', L('Laboratório', 'Lab')],
                  ['/fora-da-tela', L('Fora da tela', 'Off screen')],
                ].map(([to, label]) => (
                  <li key={label}>
                    <Link to={to} className={FOOT_LINK}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="pr-label text-white/60">{L('Me encontre', 'Find me')}</p>
              <ul className="mt-3 space-y-1 text-[18px] lg:text-[20px]">
                <li><a href={LINKEDIN} target="_blank" rel="noreferrer" className={FOOT_LINK}>LinkedIn<span className="sr-only">{NEW_TAB}</span></a></li>
                <li><a href={GITHUB} target="_blank" rel="noreferrer" className={FOOT_LINK}>GitHub<span className="sr-only">{NEW_TAB}</span></a></li>
                <li>
                  <a href={CV} target="_blank" rel="noreferrer" className={`${FOOT_LINK} gap-2`}>
                    {CV_NAME}<span className="sr-only">{IN_DRIVE}</span> <ArrowUpRight aria-hidden />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-[clamp(40px,5vw,72px)] flex flex-col gap-3 text-[13px] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 · Cleidson Franklin · Product Designer</p>
            <div className="flex items-center justify-between gap-8">
              <LangSwitch names={['Português', 'English']} />
              <a href="#top" className="pr-label inline-flex min-h-11 shrink-0 whitespace-nowrap items-center gap-1 transition-colors hover:text-white/60">
                {L('Voltar ao topo', 'Back to top')} <ArrowUp aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

