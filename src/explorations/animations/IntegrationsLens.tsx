import { useEffect, useRef, useState, type ComponentType } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  FigmaLogo,
  NotionLogo,
  SlackLogo,
  GithubLogo,
  FramerLogo,
  DribbbleLogo,
  BehanceLogo,
  GoogleLogo,
  AppleLogo,
  AndroidLogo,
  CodepenLogo,
  DiscordLogo,
  LinkedinLogo,
  YoutubeLogo,
  SpotifyLogo,
  MediumLogo,
  OpenAiLogo,
  GoogleDriveLogo,
  PinterestLogo,
  InstagramLogo,
  SketchLogo,
  PenNib,
  Palette,
  Cursor,
  Sparkle,
  Lightning,
  Cube,
  Swatches,
  TextAa,
  BezierCurve,
  Flask,
  Compass,
  Atom,
  TerminalWindow,
  MagicWand,
  Kanban,
  type IconProps,
} from '@phosphor-icons/react';
import { L } from '../../i18n/lang';

/**
 * "Integrations lens" — a honeycomb of tool icons seen through a fisheye lens.
 * The grid drifts on its own and, while hovered, pans away from the pointer.
 *
 * Motion reverse-engineered from ramp.com (integrations card) with reanimate:
 * every constant below was read from the original, the icons are our own.
 */

type Icon = ComponentType<IconProps>;

const ICONS: [Icon, string][] = [
  [FigmaLogo, '#F24E1E'],
  [NotionLogo, '#111111'],
  [SlackLogo, '#4A154B'],
  [GithubLogo, '#181717'],
  [FramerLogo, '#0055FF'],
  [DribbbleLogo, '#EA4C89'],
  [BehanceLogo, '#1769FF'],
  [GoogleLogo, '#4285F4'],
  [AppleLogo, '#111111'],
  [AndroidLogo, '#3DDC84'],
  [CodepenLogo, '#111111'],
  [DiscordLogo, '#5865F2'],
  [LinkedinLogo, '#0A66C2'],
  [YoutubeLogo, '#FF0000'],
  [SpotifyLogo, '#1DB954'],
  [MediumLogo, '#111111'],
  [OpenAiLogo, '#10A37F'],
  [GoogleDriveLogo, '#1FA463'],
  [PinterestLogo, '#E60023'],
  [InstagramLogo, '#E4405F'],
  [SketchLogo, '#F7B500'],
  [PenNib, '#7C3AED'],
  [Palette, '#F97316'],
  [Cursor, '#0F172A'],
  [Sparkle, '#EAB308'],
  [Lightning, '#F59E0B'],
  [Cube, '#0EA5E9'],
  [Swatches, '#EC4899'],
  [TextAa, '#334155'],
  [BezierCurve, '#6366F1'],
  [Flask, '#059669'],
  [Compass, '#DC2626'],
  [Atom, '#61DAFB'],
  [TerminalWindow, '#0F172A'],
  [MagicWand, '#A855F7'],
  [Kanban, '#2563EB'],
];

// ── Constants (from the reference) ───────────────────────────────────────────
const COLS = 15;
const ROWS = 19;
const STEP = 46;
const ROW_STEP = 46 * Math.sin(Math.PI / 3);
const ODD_OFFSET = 23;
const WRAP_X = COLS * STEP; // 690
const WRAP_Y = ROWS * ROW_STEP;
const HALF_X = WRAP_X / 2;
const HALF_Y = WRAP_Y / 2;
const COUNT = COLS * ROWS; // 285
const SPRITE = 88; // 44px tile drawn at 2x
const FRAME_MS = 1000 / 60;
const MAX_D2 = HALF_X * HALF_X + HALF_Y * HALF_Y;
const FALLOFF = 33800;
const MASK =
  'radial-gradient(ellipse 60% 55% at 50% 53%, black 50%, rgba(0,0,0,0.90) 50%, rgba(0,0,0,0.15) 80%, transparent 100%)';

const LUT = (() => {
  const t = new Float32Array(512);
  for (let i = 0; i < 512; i++) t[i] = Math.exp(-((i / 511) * MAX_D2) / FALLOFF);
  return t;
})();
const lens = (d2: number) => {
  const f = 511 * Math.min(d2 / MAX_D2, 1);
  const i = f | 0;
  const j = Math.min(i + 1, 511);
  return LUT[i] + (LUT[j] - LUT[i]) * (f - i);
};

const CELLS = (() => {
  const out: { x: number; y: number }[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) out.push({ x: c * STEP + (r % 2 ? ODD_OFFSET : 0), y: r * ROW_STEP });
  return out;
})();

/** Deterministic shuffle + coprime stride so neighbours rarely repeat. */
const ASSIGN = (() => {
  const n = ICONS.length;
  const order = Array.from({ length: n }, (_, i) => i);
  let seed = 7919;
  const rnd = () => (seed = (16807 * seed) % 0x7fffffff) / 0x7fffffff;
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  let stride = Math.min(19, Math.max(1, n - 1));
  while (stride > 1 && gcd(stride, n) !== 1) stride--;
  const out: number[] = [];
  for (let i = 0, k = 0; i < COUNT; i++, k = (k + stride) % n) out.push(order[k]);
  return out;
})();

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function LensCanvas({ hovered }: { hovered: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(hovered);
  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const iconsEl = iconsRef.current;
    if (!wrap || !canvas || !iconsEl) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const state = { panX: -(322 + ODD_OFFSET), panY: -(9 * ROW_STEP), velX: 0, velY: 0, tvX: 0, tvY: 0, cx: 0, cy: 0, w: 0, h: 0 };
    let atlas: HTMLCanvasElement | null = null;
    let raf = 0;
    let last = 0;
    let visible = true;
    let disposed = false;
    const reduced = prefersReducedMotion();
    const lgQuery = window.matchMedia('(min-width: 1024px)');

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!r.width || !r.height) return;
      state.w = r.width;
      state.h = r.height;
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.cx = r.width / 2;
      state.cy = r.height / 2 + 32;
    };

    const draw = () => {
      if (!atlas || !state.w) return;
      ctx.clearRect(0, 0, state.w, state.h);
      for (let i = 0; i < COUNT; i++) {
        const cell = CELLS[i];
        let dx = cell.x + state.panX - HALF_X;
        let dy = cell.y + state.panY - HALF_Y;
        dx = ((dx % WRAP_X) + WRAP_X) % WRAP_X - HALF_X;
        dy = ((dy % WRAP_Y) + WRAP_Y) % WRAP_Y - HALF_Y;
        const u = lens(dx * dx + dy * dy);
        const scale = 0.18 + (1.35 - 0.18) * u;
        const push = 1 + (scale - 0.18) * 0.5;
        const x = dx * push + state.cx;
        const y = dy * push + state.cy;
        const size = 44 * scale;
        const half = size / 2;
        if (x + half < 0 || x - half > state.w || y + half < 0 || y - half > state.h) continue;
        ctx.globalAlpha = 0.35 + 0.65 * u;
        ctx.drawImage(atlas, ASSIGN[i] * SPRITE, 0, SPRITE, SPRITE, x - half, y - half, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? now - last : FRAME_MS;
      last = now;
      if (!visible || dt <= 0) return;
      const r = Math.min(dt / FRAME_MS, 3);
      // Not hovered: rest on desktop (lg+), slow drift on touch-sized screens.
      if (!hoveredRef.current) {
        const desktop = lgQuery.matches;
        state.tvX = desktop ? 0 : 0.35;
        state.tvY = desktop ? 0 : 0.12;
      }
      const k = 1 - 0.94 ** r;
      state.velX += (state.tvX - state.velX) * k;
      state.velY += (state.tvY - state.velY) * k;
      state.panX += state.velX * r;
      state.panY += state.velY * r;
      draw();
    };

    const onMove = (e: PointerEvent) => {
      if (!hoveredRef.current) return;
      const r = wrap.getBoundingClientRect();
      const hx = r.width / 2 || 1;
      const hy = r.height / 2 || 1;
      state.tvX = -5 * ((e.clientX - r.left - hx) / hx);
      state.tvY = -5 * ((e.clientY - r.top - hy) / hy);
    };

    // Build the sprite atlas from the (hidden) rendered Phosphor icons.
    const buildAtlas = async () => {
      const svgs = Array.from(iconsEl.querySelectorAll('svg'));
      const ser = new XMLSerializer();
      const imgs = await Promise.all(
        svgs.map(
          (svg) =>
            new Promise<HTMLImageElement>((resolve) => {
              const img = new Image();
              img.onload = () => resolve(img);
              img.onerror = () => resolve(img);
              img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ser.serializeToString(svg));
            }),
        ),
      );
      if (disposed) return;
      const a = document.createElement('canvas');
      a.width = SPRITE * imgs.length;
      a.height = SPRITE;
      const actx = a.getContext('2d');
      if (!actx) return;
      actx.scale(2, 2);
      actx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      imgs.forEach((img, i) => {
        const x = 44 * i;
        actx.beginPath();
        actx.roundRect(x, 0, 44, 44, 12);
        actx.fill();
        if (img.naturalWidth) actx.drawImage(img, x + 12, 12, 20, 20);
      });
      atlas = a;
      resize();
      draw();
      if (!reduced) raf = requestAnimationFrame(tick);
    };

    resize();
    buildAtlas();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
    });
    io.observe(wrap);
    document.addEventListener('pointermove', onMove);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 overflow-hidden select-none pointer-events-none"
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <div ref={iconsRef} aria-hidden className="hidden">
        {ICONS.map(([I, color], i) => (
          <I key={i} size={40} color={color} weight="fill" />
        ))}
      </div>
    </div>
  );
}

export function IntegrationsLens({
  title = L('Ferramentas', 'Tools'),
  hushed = L('que uso no dia a dia', 'I use every day'),
  className = '',
}: {
  title?: string;
  hushed?: string;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [arrowRun, setArrowRun] = useState(0);

  return (
    <motion.div
      data-lab="integrations-lens"
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24, mass: 0.8 }}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        setHovered(true);
        setArrowRun((n) => n + 1);
      }}
      onPointerLeave={() => setHovered(false)}
      className={`relative overflow-hidden rounded-xl border border-black/10 bg-[#f4f2f0] flex h-full w-full flex-col cursor-pointer text-left ${className}`}
    >
      <div className="relative z-10 flex items-start justify-between gap-2 py-8 pl-6 lg:pl-8 pr-6">
        <h3 className="max-w-[300px] text-2xl leading-7 tracking-tight text-slate-900">
          {title}
          <span className="text-slate-900/60"> {hushed}</span>
        </h3>
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white border border-black/10">
          <span key={arrowRun} className={arrowRun ? 'lab-arrow-out-45' : undefined}>
            <ArrowUpRight weight="bold" className="size-4" />
          </span>
        </div>
      </div>
      <LensCanvas hovered={hovered} />
    </motion.div>
  );
}
