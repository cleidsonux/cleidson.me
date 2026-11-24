import { useEffect, useState, type ComponentType, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  House,
  Sparkle,
  FileText,
  Briefcase,
  ChatCircleText,
  Quotes,
  EnvelopeSimple,
  LinkedinLogo,
  WhatsappLogo,
  Command,
  List,
  X,
  type IconProps,
} from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { LangSwitcher } from './LangSwitcher';
import { CmdK } from './CmdK';

type SectionItem = { id: string; labelKey: string; icon: ComponentType<IconProps> };

const sections: SectionItem[] = [
  { id: 'inicio', labelKey: 'nav.home', icon: House },
  { id: 'skills', labelKey: 'nav.skills', icon: Sparkle },
  { id: 'manifesto', labelKey: 'nav.manifesto', icon: FileText },
  { id: 'cases', labelKey: 'nav.cases', icon: Briefcase },
  { id: 'mentoria', labelKey: 'mentoring.label', icon: ChatCircleText },
  { id: 'recomendacoes', labelKey: 'nav.recomendacoes', icon: Quotes },
  { id: 'contato', labelKey: 'nav.contact', icon: EnvelopeSimple },
];

const cases = [
  { path: '/cases/repassa', nameKey: 'casename.repassa' },
  { path: '/cases/favoritas', nameKey: 'casename.favoritas' },
  { path: '/cases/pesquisa-contabil', nameKey: 'casename.contabil' },
];

/** Tracks which home section is currently in view. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>('inicio');

  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      // The active section is the last one whose top has passed 35% of the viewport.
      const line = window.innerHeight * 0.35;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      // At the very bottom, the last section wins even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled]);

  return active;
}

function useClock() {
  const [clock, setClock] = useState('00:00');
  useEffect(() => {
    const update = () =>
      setClock(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);
  return clock;
}

function SidebarContent({ onNavigate, onOpenCmd }: { onNavigate: () => void; onOpenCmd: () => void }) {
  const { t } = useT();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';
  const active = useActiveSection(isHome);
  const clock = useClock();
  const onCasePage = pathname.startsWith('/cases/');

  const goToSection = (e: MouseEvent, id: string) => {
    onNavigate();
    if (!isHome) return; // Let the Link go to /#id; ScrollToTop handles the jump.
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navigate({ hash: id }, { replace: true });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Identity */}
      <Link to="/" onClick={onNavigate} className="flex items-center gap-3 group">
        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-900 text-white font-bold font-mono text-sm shadow-md group-hover:scale-105 transition-transform shrink-0">
          CF
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-bold text-slate-900 tracking-tight">Cleidson Franklin</span>
          <span className="text-xs text-slate-500">{t('footer.role')}</span>
        </span>
      </Link>

      <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-mono font-medium border border-emerald-100 w-fit">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
        </span>
        {t('hero.badge')}
      </div>

      {/* Search / command palette */}
      <button
        onClick={onOpenCmd}
        className="mt-6 flex items-center justify-between w-full px-3 py-2 rounded-lg border border-slate-200 bg-white/70 text-sm text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-colors"
      >
        <span>{t('cmdk.placeholder')}</span>
        <span className="flex items-center gap-0.5 text-[11px] font-mono border border-slate-200 rounded px-1.5 py-0.5">
          <Command weight="bold" />K
        </span>
      </button>

      {/* Navigation */}
      <nav className="mt-6 flex-1 overflow-y-auto -mx-2 px-2">
        <div className="px-3 pb-2 text-[10px] font-mono text-slate-400 uppercase tracking-widest">{t('nav.menu')}</div>
        <ul className="space-y-0.5">
          {sections.map(({ id, labelKey, icon: Icon }) => {
            const isActive = (isHome && active === id) || (id === 'cases' && onCasePage);
            return (
              <li key={id}>
                <Link
                  to={{ pathname: '/', hash: id }}
                  onClick={(e) => goToSection(e, id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white font-medium'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon weight={isActive ? 'fill' : 'regular'} className="text-base shrink-0" />
                  {t(labelKey)}
                </Link>

                {id === 'cases' && (
                  <ul className="mt-0.5 mb-1 ml-5 pl-3 border-l border-slate-200 space-y-0.5">
                    {cases.map((c) => {
                      const caseActive = pathname === c.path;
                      return (
                        <li key={c.path}>
                          <Link
                            to={c.path}
                            onClick={onNavigate}
                            aria-current={caseActive ? 'page' : undefined}
                            className={`block px-3 py-1.5 rounded-md text-[13px] transition-colors ${
                              caseActive
                                ? 'text-slate-900 font-semibold bg-slate-100'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                            }`}
                          >
                            {t(c.nameKey)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="pt-5 mt-4 border-t border-slate-200 space-y-4">
        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/5545991249512"
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors"
          >
            <WhatsappLogo weight="bold" />
            {t('nav.contact')}
          </a>
          <a
            href="mailto:cleidson.ux@gmail.com"
            aria-label="Email"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
          >
            <EnvelopeSimple weight="bold" />
          </a>
          <a
            href="https://www.linkedin.com/in/cleidson-productdesigner/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-blue-50 transition-colors"
          >
            <LinkedinLogo weight="bold" />
          </a>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {clock} • {t('footer.location')}
          </span>
          <LangSwitcher direction="up" />
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const { t } = useT();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // ⌘K / Ctrl+K toggles the command palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const openCmd = () => {
    setDrawerOpen(false);
    setCmdOpen(true);
  };

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-72 z-40 border-r border-slate-200 bg-white/80 backdrop-blur-xl px-6 py-8">
        <SidebarContent onNavigate={() => {}} onOpenCmd={openCmd} />
      </aside>

      {/* Mobile: top bar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-900 text-white font-bold font-mono text-xs">CF</span>
          <span className="font-bold text-sm text-slate-900 tracking-tight">Cleidson Franklin</span>
        </Link>
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label={t('nav.menu')}
          aria-expanded={drawerOpen}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-700 transition-colors"
        >
          <List weight="bold" className="text-xl" />
        </button>
      </div>

      {/* Mobile: drawer */}
      <div
        className={`sidebar-overlay lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        className={`sidebar-drawer lg:hidden fixed inset-y-0 left-0 z-50 w-[85vw] max-w-xs bg-white shadow-2xl px-6 py-6 ${drawerOpen ? 'open' : ''}`}
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
      >
        <button
          onClick={() => setDrawerOpen(false)}
          aria-label="Fechar"
          className="absolute top-5 right-4 w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500"
        >
          <X weight="bold" />
        </button>
        <SidebarContent onNavigate={() => setDrawerOpen(false)} onOpenCmd={openCmd} />
      </aside>

      <CmdK open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
