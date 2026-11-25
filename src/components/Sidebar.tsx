import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { EnvelopeSimple, LinkedinLogo, WhatsappLogo, Command, List, X, ArrowUpRight } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { navItems, offscreenItem, isNavActive } from '../navigation';
import { LangSwitcher } from './LangSwitcher';
import { CmdK } from './CmdK';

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

function SidebarContent({
  onNavigate,
  onOpenCmd,
  layoutScope,
}: {
  onNavigate: () => void;
  onOpenCmd: () => void;
  /** Keeps the desktop and drawer highlights from animating between each other. */
  layoutScope: string;
}) {
  const { t } = useT();
  const { pathname } = useLocation();
  const clock = useClock();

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
        className="mt-6 flex items-center justify-between w-full px-3 py-2 rounded-lg border border-stone-300/70 bg-white/60 text-sm text-slate-400 hover:text-slate-600 hover:border-stone-400 transition-colors"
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
          {navItems.map(({ path, labelKey, icon: Icon }) => {
            const isActive = isNavActive(path, pathname);
            return (
              <li key={path}>
                <Link
                  to={path}
                  onClick={onNavigate}
                  aria-current={pathname === path ? 'page' : isActive ? 'true' : undefined}
                  className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm press-soft ${
                    isActive ? 'text-white font-medium' : 'text-slate-600 hover:text-slate-900 hover:bg-stone-200/60'
                  }`}
                >
                  {/* One shared highlight slides between items instead of jumping. */}
                  {isActive && (
                    <motion.span
                      layoutId={`${layoutScope}-nav-active`}
                      className="absolute inset-0 rounded-lg bg-slate-900"
                      transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                    />
                  )}
                  <Icon weight={isActive ? 'fill' : 'regular'} className="relative text-base shrink-0" />
                  <span className="relative">{t(labelKey)}</span>
                </Link>

              </li>
            );
          })}
        </ul>
      </nav>

      {/* Off screen — a quiet entry above the contact divider: no fill, just an
          icon, the label and a serif hint; it only warms up on hover/active. */}
      {(() => {
        const Icon = offscreenItem.icon;
        const isActive = isNavActive(offscreenItem.path, pathname);
        return (
          <Link
            to={offscreenItem.path}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            className={`press-soft group mt-4 flex items-center gap-3 rounded-lg px-3 py-2 ${
              isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900 hover:bg-stone-200/40'
            }`}
          >
            <Icon weight={isActive ? 'fill' : 'regular'} className="text-base shrink-0" />
            <span className="flex flex-col min-w-0 leading-tight">
              <span className={`text-sm ${isActive ? 'font-medium' : ''}`}>{t(offscreenItem.labelKey)}</span>
              <span className="font-serif italic text-[13px] text-stone-400 truncate">{t('offscreen.menuHint')}</span>
            </span>
            {isActive ? (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-slate-900 shrink-0" />
            ) : (
              <ArrowUpRight weight="bold" className="ml-auto text-[10px] text-stone-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            )}
          </Link>
        );
      })()}

      {/* Footer */}
      <div className="pt-5 mt-4 border-t border-stone-300/70 space-y-4">
        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/5545991249512"
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-full hover:bg-slate-800 press"
          >
            <WhatsappLogo weight="bold" />
            {t('nav.contact')}
          </a>
          <a
            href="mailto:cleidson.ux@gmail.com"
            aria-label="Email"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-200/60 text-slate-600 hover:bg-stone-200 press"
          >
            <EnvelopeSimple weight="bold" />
          </a>
          <a
            href="https://www.linkedin.com/in/cleidson-productdesigner/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-200/60 text-slate-600 hover:bg-blue-50 press"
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
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-72 z-40 border-r border-stone-300/60 bg-[#f8f5ee]/85 backdrop-blur-xl px-6 py-8">
        <SidebarContent onNavigate={() => {}} onOpenCmd={openCmd} layoutScope="desktop" />
      </aside>

      {/* Mobile: top bar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-[#f8f5ee]/85 backdrop-blur-xl border-b border-stone-300/60">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-900 text-white font-bold font-mono text-xs">CF</span>
          <span className="font-bold text-sm text-slate-900 tracking-tight">Cleidson Franklin</span>
        </Link>
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label={t('nav.menu')}
          aria-expanded={drawerOpen}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-200/60 text-slate-700 transition-colors"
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
          className="absolute top-5 right-4 w-9 h-9 flex items-center justify-center rounded-full hover:bg-stone-200/60 text-slate-500"
        >
          <X weight="bold" />
        </button>
        <SidebarContent onNavigate={() => setDrawerOpen(false)} onOpenCmd={openCmd} layoutScope="drawer" />
      </aside>

      <CmdK open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
