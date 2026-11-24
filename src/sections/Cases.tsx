import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { Robot, Crown, MagnifyingGlass, ArrowRight, ArrowDown, type IconProps } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';

type CaseCard = {
  path: string;
  titleKey: string;
  descKey: string;
  tagKeys: string[];
  year?: string;
  image: string;
  imageClass?: string;
  imageProps?: { referrerPolicy?: 'no-referrer' };
  bg: string; // fallback/background tint behind the image
  overlay: string; // gradient that keeps text readable
  accent: string; // tag + hover colour
  icon: ComponentType<IconProps>;
};

const cases: CaseCard[] = [
  {
    path: '/cases/repassa',
    titleKey: 'cases.repassa.title',
    descKey: 'cases.repassa.desc',
    tagKeys: ['cases.repassa.tag'],
    year: '2026',
    image: '/media/repassa_capa.png',
    bg: 'bg-slate-900',
    overlay: 'from-slate-950/90 via-slate-950/40',
    accent: 'text-emerald-300 border-emerald-300/30 bg-emerald-400/10',
    icon: Robot,
  },
  {
    path: '/cases/favoritas',
    titleKey: 'cases.favoritas.title',
    descKey: 'cases.favoritas.desc',
    tagKeys: ['cases.favoritas.tag1', 'cases.favoritas.tag2'],
    image: '/media/Favoritas/Blog-TAMANHO-PADRAO-1.png',
    imageClass: 'object-top',
    bg: 'bg-rose-950',
    overlay: 'from-rose-950/90 via-rose-950/40',
    accent: 'text-rose-200 border-rose-200/30 bg-rose-400/10',
    icon: Crown,
  },
  {
    path: '/cases/pesquisa-contabil',
    titleKey: 'cases.contabil.title',
    descKey: 'cases.contabil.desc',
    tagKeys: ['cases.contabil.tag'],
    year: '2024',
    image: 'https://akadseguros.com.br/content/uploads/2023/11/seguro-rcp-contador-1-1920x0-c-default.jpg',
    imageProps: { referrerPolicy: 'no-referrer' },
    bg: 'bg-violet-950',
    overlay: 'from-violet-950/90 via-violet-950/40',
    accent: 'text-violet-200 border-violet-200/30 bg-violet-400/10',
    icon: MagnifyingGlass,
  },
];

const hideOnError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = 'none';
};

/** Full-bleed card: image fills the card, text sits on a gradient at the bottom. */
function Card({ c, index, size }: { c: CaseCard; index: number; size: 'panel' | 'stack' }) {
  const { t } = useT();
  const Icon = c.icon;
  const panel = size === 'panel';

  return (
    <Link
      to={c.path}
      className={`group relative block overflow-hidden rounded-[2rem] ${c.bg} ${
        panel ? 'h-full w-full' : 'aspect-[4/5] sm:aspect-[16/11]'
      }`}
    >
      <img
        src={c.image}
        alt=""
        {...c.imageProps}
        onError={hideOnError}
        className={`absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] ${c.imageClass ?? ''}`}
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${c.overlay} to-transparent`} />

      <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white/80">
        <span className="font-mono text-xs tracking-widest">{String(index + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}</span>
        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
          <Icon />
        </span>
      </div>

      <div className={`absolute inset-x-0 bottom-0 ${panel ? 'p-10 xl:p-14' : 'p-6 sm:p-8'}`}>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {c.tagKeys.map((k) => (
            <span key={k} className={`text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border ${c.accent}`}>
              {t(k)}
            </span>
          ))}
          {c.year && <span className="text-[10px] font-mono uppercase text-white/50">{c.year}</span>}
        </div>
        <h3 className={`font-bold text-white tracking-tight ${panel ? 'text-4xl xl:text-6xl max-w-3xl leading-[1.05]' : 'text-2xl'}`}>
          {t(c.titleKey)}
        </h3>
        <p className={`text-white/70 leading-relaxed mt-4 ${panel ? 'text-lg max-w-xl' : 'text-sm line-clamp-3'}`}>
          {t(c.descKey)}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white group-hover:gap-4 transition-all">
          {t('cases.cta')} <ArrowRight />
        </span>
      </div>
    </Link>
  );
}

/**
 * Desktop: the section is N viewports tall; a sticky viewport inside pins
 * while vertical scroll drives the card track sideways.
 */
function HorizontalCases() {
  const { t } = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
      const shift = (progress * (cases.length - 1) * 100) / cases.length;
      track.style.transform = `translate3d(-${shift}%, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      setActive(Math.round(progress * (cases.length - 1)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${cases.length * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <header className="flex items-end justify-between px-10 pt-8 pb-5">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t('cases.portfolio')}</span>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{t('cases.title')}</h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <ArrowDown className={`transition-opacity ${active === cases.length - 1 ? 'opacity-0' : ''}`} />
              {String(active + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}
            </span>
            <div className="w-32 h-px bg-slate-300/70 overflow-hidden">
              <div ref={barRef} className="h-full bg-slate-900 origin-left" style={{ transform: 'scaleX(0)' }} />
            </div>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-hidden">
          <div
            ref={trackRef}
            className="flex h-full will-change-transform"
            style={{ width: `${cases.length * 100}%` }}
          >
            {cases.map((c, i) => (
              <div key={c.path} className="h-full px-10 pb-10" style={{ width: `${100 / cases.length}%` }}>
                <Card c={c} index={i} size="panel" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mobile / tablet: simple vertical stack. */
function StackedCases() {
  const { t } = useT();
  return (
    <section className="px-6 pt-10 pb-12 max-w-3xl mx-auto">
      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t('cases.portfolio')}</span>
      <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1 mb-8">{t('cases.title')}</h2>
      <div className="flex flex-col gap-6">
        {cases.map((c, i) => (
          <Card key={c.path} c={c} index={i} size="stack" />
        ))}
      </div>
    </section>
  );
}

function useIsDesktop() {
  const query = '(min-width: 1024px)';
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return matches;
}

export function Cases() {
  const isDesktop = useIsDesktop();
  return <div className="page-enter">{isDesktop ? <HorizontalCases /> : <StackedCases />}</div>;
}
