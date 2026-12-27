import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { Robot, Crown, MagnifyingGlass, MapTrifold, ArrowRight, ArrowDown, type IconProps } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';

type CaseCard = {
  path: string;
  titleKey: string;
  descKey: string;
  tagKeys: string[];
  year?: string;
  image: string;
  /** Versão vertical da capa para o painel alto do desktop. */
  imagePanel?: string;
  /** Phone screenshots shown instead of a photo (own products). */
  phones?: string[];
  /** Optional screen recording for the center phone. */
  phoneVideo?: { src: string; poster: string };
  /** Code-drawn artwork shown instead of a photo. */
  art?: ComponentType;
  imageClass?: string;
  imageProps?: { referrerPolicy?: 'no-referrer' };
  bg: string; // frame colour behind the image
  accent: string; // tag colours
  hover: string; // title hover colour
  icon: ComponentType<IconProps>;
};

const cases: CaseCard[] = [
  {
    path: '/cases/repassa',
    titleKey: 'cases.repassa.title',
    descKey: 'cases.repassa.desc',
    tagKeys: ['cases.repassa.tag'],
    year: '2026',
    image: '/media/repassa_capa-recorte.png',
    imageClass: '!object-contain p-[3%]',
    bg: 'bg-transparent',
    accent: 'text-emerald-700 border-emerald-200 bg-emerald-50',
    hover: 'group-hover:text-emerald-700',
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
    accent: 'text-rose-700 border-rose-200 bg-rose-50',
    hover: 'group-hover:text-rose-700',
    icon: Crown,
  },
  {
    path: '/cases/pesquisa-contabil',
    titleKey: 'cases.contabil.title',
    descKey: 'cases.contabil.desc',
    tagKeys: ['cases.contabil.tag'],
    year: '2024',
    image: '/media/proposta/contmatic-escritorio.jpg',
    imageClass: 'object-[50%_30%]',
    bg: 'bg-violet-950',
    accent: 'text-violet-700 border-violet-200 bg-violet-50',
    hover: 'group-hover:text-violet-700',
    icon: MagnifyingGlass,
  },
  {
    path: '/cases/fozguide',
    titleKey: 'cases.fozguide.title',
    descKey: 'cases.fozguide.desc',
    tagKeys: ['cases.fozguide.tag1', 'cases.fozguide.tag2'],
    year: '2026',
    image: '/media/proposta/foz-marco.jpg',
    imageClass: 'object-[50%_26%]',
    bg: 'bg-stone-200',
    accent: 'text-stone-700 border-stone-300 bg-white/60',
    hover: 'group-hover:text-stone-500',
    icon: MapTrifold,
  },
];

/** Tiny looping screen recording; plays only while the card is on screen. */
function PhoneVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.3 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className="w-full aspect-[600/1298] object-cover object-top rounded-[1.1rem] bg-white"
    />
  );
}

const hideOnError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = 'none';
};

/**
 * Split card: text on a light surface, photo framed in the case colour.
 * `panel` is the full-height desktop version, `stack` the mobile one.
 */
function Card({ c, index, size }: { c: CaseCard; index: number; size: 'panel' | 'stack' }) {
  const { t } = useT();
  const Icon = c.icon;
  const panel = size === 'panel';
  const [loaded, setLoaded] = useState(false);

  const frame = (
    <div className={`relative overflow-hidden rounded-[1.5rem] ${c.bg} ${panel ? 'h-full' : 'aspect-[16/10]'}`}>
      {c.art ? (
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]">
          <c.art />
        </div>
      ) : c.phones ? (
        // Own product: real screens in phone frames instead of a photo.
        <div className="absolute inset-0 flex items-center justify-center gap-[4%] px-[6%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]">
          {c.phones.map((src, i) => (
            <div
              key={src}
              className={`w-[26%] rounded-[1.4rem] bg-slate-950 p-[5px] shadow-xl shadow-stone-900/25 ${
                i === 1 ? 'w-[29%] z-10' : i === 0 ? 'translate-y-[10%] -rotate-[4deg] card-float' : 'translate-y-[10%] rotate-[4deg] card-float card-float-late'
              }`}
            >
              {i === 1 && c.phoneVideo ? (
                <PhoneVideo {...c.phoneVideo} />
              ) : (
                <img src={src} alt="" loading="lazy" className="w-full aspect-[390/844] object-cover object-top rounded-[1.1rem]" />
              )}
            </div>
          ))}
        </div>
      ) : (
      /* Wrapper fades the photo in once loaded; the img itself owns the slow hover zoom. */
      <div className={`img-reveal absolute inset-0 ${loaded ? 'loaded' : ''}`}>
        <img
          ref={(el) => {
            // Cached images can finish before onLoad is attached.
            if (el?.complete && el.naturalWidth > 0) setLoaded(true);
          }}
          src={panel && c.imagePanel ? c.imagePanel : c.image}
          alt=""
          {...c.imageProps}
          onLoad={() => setLoaded(true)}
          onError={hideOnError}
          className={`h-full w-full object-cover opacity-90 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] ${c.imageClass ?? ''}`}
        />
      </div>
      )}
      {c.bg !== 'bg-transparent' && <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[1.5rem]" />}
      {/* sobre o fundo da página (imagem recortada) o selo do ícone fica escuro para aparecer */}
      <span
        className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md border ${
          c.bg === 'bg-transparent' ? 'bg-slate-900/5 border-slate-900/10 text-slate-700' : 'bg-white/15 border-white/25 text-white'
        }`}
      >
        <Icon />
      </span>
    </div>
  );

  const text = (
    <div className={`flex flex-col ${panel ? 'h-full justify-between py-4 pl-4 pr-2' : 'p-6 pt-5'}`}>
      <div>
        <span className="font-accent text-3xl leading-none text-stone-400">{String(index + 1).padStart(2, '0')}</span>
        <div className={`flex flex-wrap items-center gap-2 ${panel ? 'mt-10' : 'mt-3'} mb-4`}>
          {c.tagKeys.map((k) => (
            <span key={k} className={`text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border ${c.accent}`}>
              {t(k)}
            </span>
          ))}
          {c.year && <span className="text-[10px] font-mono uppercase text-slate-400">{c.year}</span>}
        </div>
        <h3 className={`font-bold text-slate-900 tracking-tight transition-colors ${c.hover} ${panel ? 'text-3xl xl:text-5xl leading-[1.08]' : 'text-xl'}`}>
          {t(c.titleKey)}
        </h3>
        <p className={`text-slate-500 leading-relaxed mt-4 ${panel ? 'text-base xl:text-lg' : 'text-sm line-clamp-3'}`}>
          {t(c.descKey)}
        </p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:gap-4 transition-all">
        {t('cases.cta')} <ArrowRight />
      </span>
    </div>
  );

  return (
    <Link
      to={c.path}
      className={`group block bg-white/70 backdrop-blur-sm border border-stone-200 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-stone-300 press-card ${
        panel ? 'h-full p-4 grid grid-cols-12 gap-6' : 'p-3 overflow-hidden'
      }`}
    >
      {panel ? (
        <>
          <div className="col-span-5">{text}</div>
          <div className="col-span-7 min-h-0">{frame}</div>
        </>
      ) : (
        <>
          {frame}
          {text}
        </>
      )}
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
            <span className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              {t('cases.portfolio')}
            </span>
            <h2 className="text-3xl font-semibold text-slate-900 tracking-tight mt-2">{t('cases.title')}</h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-stone-500">
              <ArrowDown className={`transition-opacity ${active === cases.length - 1 ? 'opacity-0' : ''}`} />
              {String(active + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}
            </span>
            <div className="w-32 h-px bg-stone-300 overflow-hidden">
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
      <span className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-700">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
        {t('cases.portfolio')}
      </span>
      <h2 className="text-4xl font-semibold text-slate-900 tracking-tight mt-3 mb-10">{t('cases.title')}</h2>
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
