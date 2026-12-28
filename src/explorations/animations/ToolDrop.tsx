import { useEffect, useRef, useState, type ComponentType } from 'react';
import { FigmaLogo, NotionLogo, SlackLogo, GithubLogo, FramerLogo, type IconProps } from '@phosphor-icons/react';
import { L } from '../../i18n/lang';

/**
 * "Ferramentas soltas" — app icons drop into the card when it scrolls into view,
 * bounce off each other and the walls, and can be tossed (click) or thrown (drag).
 *
 * Reverse-engineered from flora.so (integrations card) with reanimate: the tiny
 * circle-body physics engine and every constant are ported from the original;
 * the icons and copy are ours.
 */

type Icon = ComponentType<IconProps>;
const ICONS: { id: string; name: string; Icon: Icon; bg: string; fg: string }[] = [
  { id: 'figma', name: 'Figma', Icon: FigmaLogo, bg: '#1E1E1E', fg: '#F24E1E' },
  { id: 'notion', name: 'Notion', Icon: NotionLogo, bg: '#FFFFFF', fg: '#111111' },
  { id: 'framer', name: 'Framer', Icon: FramerLogo, bg: '#0055FF', fg: '#FFFFFF' },
  { id: 'slack', name: 'Slack', Icon: SlackLogo, bg: '#4A154B', fg: '#FFFFFF' },
  { id: 'github', name: 'GitHub', Icon: GithubLogo, bg: '#181717', fg: '#FFFFFF' },
];

// ── Physics constants (from the reference; the tweak-panel values win over the defaults) ──
const P = {
  iconSize: 100,
  wallInset: 4,
  restitution: 0.5,
  wallRestitution: 0.02,
  friction: 0.15,
  wallFriction: 0.05,
  linearDamping: 0.3,
  angularDamping: 0.5,
  baseDownward: 12,
  spawnStagger: 0.05,
  spawnHeightOffset: 8,
  spawnJitterX: 120,
};
const STEP = 1 / 120;
const LOGICAL_W = 552;

type Body = { id: string; x: number; y: number; vx: number; vy: number; angle: number; av: number; delay: number; born: boolean; grabbed: boolean };
type Box = { width: number; height: number };

const clamp = (v: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));

function keepInside(b: Body, box: Box) {
  const half = (P.iconSize / 2) * (Math.abs(Math.cos(b.angle)) + Math.abs(Math.sin(b.angle)));
  b.x = clamp(b.x, P.wallInset + half, box.width - P.wallInset - half);
  b.y = clamp(b.y, P.wallInset + half, box.height - P.wallInset - half);
}

/** Impulse + friction between a body and another body (or a wall when `o` is null). */
function resolve(a: Body, o: Body | null, nx: number, ny: number, r: number, restitution: number, friction: number) {
  const wa = +!a.grabbed, wb = o && !o.grabbed ? 1 : 0, w = wa + wb;
  if (!w) return;
  const rvx = (o?.vx ?? 0) - a.vx, rvy = (o?.vy ?? 0) - a.vy;
  const vn = rvx * nx + rvy * ny;
  if (vn >= 0) return;
  const j = (-(1 + (vn < -15 ? restitution : 0)) * vn) / w;
  a.vx -= j * nx * wa; a.vy -= j * ny * wa;
  if (o) { o.vx += j * nx * wb; o.vy += j * ny * wb; }
  const tx = -ny, ty = nx;
  const vt = rvx * tx + rvy * ty - r * (a.av + (o?.av ?? 0));
  const ia = (2 * wa) / (r * r), ib = (2 * wb) / (r * r);
  const jt = clamp(-vt / (w + r * r * (ia + ib)), -friction * j, friction * j);
  a.vx -= jt * tx * wa; a.vy -= jt * ty * wa; a.av -= r * jt * ia;
  if (o) { o.vx += jt * tx * wb; o.vy += jt * ty * wb; o.av -= r * jt * ib; }
}

function step(bodies: Body[], dt: number, time: number, box: Box) {
  const live = bodies.filter((b) => {
    if (!b.born && time >= b.delay) b.born = true;
    return b.born;
  });
  const r = (0.92 * P.iconSize) / 2;
  const maxV = Math.max(0, ...live.map((b) => Math.hypot(b.vx, b.vy)));
  const n = Math.max(1, Math.ceil((dt * maxV) / (0.3 * r)));
  const h = dt / n;
  for (let s = 0; s < n; s++) {
    for (const b of live) {
      if (b.grabbed) continue;
      b.vy += 150 * P.baseDownward * h;
      b.vx /= 1 + P.linearDamping * h;
      b.vy /= 1 + P.linearDamping * h;
      b.av /= 1 + P.angularDamping * h;
      b.x += b.vx * h;
      b.y += b.vy * h;
      b.angle += b.av * h;
    }
    for (let it = 0; it < 12; it++) {
      for (let i = 0; i < live.length; i++) {
        for (let k = i + 1; k < live.length; k++) {
          const a = live[i], o = live[k];
          const dx = o.x - a.x, dy = o.y - a.y, d = Math.hypot(dx, dy);
          if (d > 2 * r + 0.01) continue;
          const nx = d > 1e-4 ? dx / d : 1, ny = d > 1e-4 ? dy / d : 0;
          const wa = +!a.grabbed, wb = +!o.grabbed, w = wa + wb;
          if (!w) continue;
          const push = Math.max(0, 2 * r - d - 0.005) / w;
          a.x -= nx * push * wa; a.y -= ny * push * wa;
          o.x += nx * push * wb; o.y += ny * push * wb;
          resolve(a, o, nx, ny, r, P.restitution, P.friction);
        }
      }
      for (const b of live) {
        if (b.grabbed) continue;
        const lo = P.wallInset + r, hiX = box.width - lo, hiY = box.height - lo;
        const f = Math.sqrt(P.friction * P.wallFriction), e = Math.max(P.restitution, P.wallRestitution);
        if (b.x <= lo) { b.x = lo; resolve(b, null, -1, 0, r, e, f); }
        if (b.x >= hiX) { b.x = hiX; resolve(b, null, 1, 0, r, e, f); }
        if (b.y <= lo) { b.y = lo; resolve(b, null, 0, -1, r, e, f); }
        if (b.y >= hiY) { b.y = hiY; resolve(b, null, 0, 1, r, e, f); }
      }
    }
  }
}

function toss(b: Body, box: Box) {
  const dir = b.x < box.width / 2 ? 1 : -1;
  b.vx = 220 * dir;
  b.vy = -780;
  b.av = 3 * dir;
}

/** Capture route only (/lab/…?spawn=x,y,angle;…): start from given positions to verify against the reference. */
function fixedSpawn(): number[][] | null {
  if (typeof window === 'undefined' || !window.location.pathname.startsWith('/lab/')) return null;
  const raw = new URLSearchParams(window.location.search).get('spawn');
  return raw ? raw.split(';').map((t) => t.split(',').map(Number)) : null;
}

function spawn(box: Box): Body[] {
  const half = (P.iconSize / 2) * Math.SQRT2;
  const fixed = fixedSpawn();
  if (fixed) {
    return ICONS.map(({ id }, i) => ({
      id, x: fixed[i][0], y: fixed[i][1], vx: 0, vy: 0, angle: fixed[i][2], av: 0,
      delay: ((i * (i + 1)) / 2) * P.spawnStagger, born: false, grabbed: false,
    }));
  }
  return ICONS.map(({ id }, i) => ({
    id,
    x: clamp(box.width / 2 + (2 * Math.random() - 1) * P.spawnJitterX, P.wallInset + half, box.width - P.wallInset - half),
    y: clamp(P.wallInset + half + P.spawnHeightOffset + (20 * Math.random() - 10), P.wallInset + half + 2, box.height - P.wallInset - half - 2),
    vx: 0,
    vy: 0,
    angle: -(0.7 * Math.random() - 0.35),
    av: 0,
    delay: ((i * (i + 1)) / 2) * P.spawnStagger,
    born: false,
    grabbed: false,
  }));
}

function DropField() {
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [size, setSize] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const boxOf = (): Box => ({ width: LOGICAL_W, height: (LOGICAL_W * root.clientHeight) / Math.max(1, root.clientWidth) });
    let box = boxOf();
    const bodies = spawn(box);
    let drag: { body: Body; pointerId: number; ox: number; oy: number; sx: number; sy: number; x: number; y: number; t: number; moved: boolean } | null = null;
    let raf = 0, last = 0, acc = 0, time = 0, inView = false, disposed = false;

    const paint = () => {
      const scale = root.clientWidth / LOGICAL_W;
      const px = P.iconSize * scale;
      for (const b of bodies) {
        const el = btnRefs.current[b.id];
        if (!el) continue;
        el.style.width = px + 'px';
        el.style.height = px + 'px';
        el.style.transform = `translate3d(${b.x * scale - px / 2}px, ${b.y * scale - px / 2}px, 0) rotate(${b.angle}rad)`;
        el.style.opacity = b.born ? '1' : '0';
        el.style.zIndex = b.grabbed ? '30' : '1';
        el.disabled = !b.born;
        el.style.cursor = b.grabbed ? 'grabbing' : 'grab';
      }
    };
    // Reduced motion: jump straight to the settled pile.
    const settle = () => {
      for (let i = 0; i < 600; i++) step(bodies, STEP, 10, box);
      for (const b of bodies) { b.vx = 0; b.vy = 0; b.av = 0; }
      paint();
    };
    const frame = (now: number) => {
      raf = 0;
      if (disposed || document.hidden || (!inView && !drag)) { last = 0; return; }
      if (last) acc += Math.min(0.05, (now - last) / 1000);
      last = now;
      if (drag && now - drag.t > 80) { drag.body.vx = 0; drag.body.vy = 0; }
      if (!reduced) {
        while (acc >= STEP) { time += STEP; step(bodies, STEP, time, box); acc -= STEP; }
      }
      paint();
      if (!reduced || drag) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (raf || disposed || document.hidden || (!inView && !drag)) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const toLogical = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const k = LOGICAL_W / Math.max(1, r.width);
      return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
    };
    const release = (cancel: boolean, t: number) => {
      if (!drag) return;
      const d = drag;
      drag = null;
      const b = d.body;
      b.grabbed = false;
      if (cancel || t - d.t > 80) { b.vx = 0; b.vy = 0; }
      if (!cancel && !d.moved) toss(b, box);
      keepInside(b, box);
      if (root.hasPointerCapture(d.pointerId)) root.releasePointerCapture(d.pointerId);
      if (reduced) settle();
      paint();
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || drag || !e.isPrimary) return;
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>('button[data-icon]') : null;
      const b = bodies.find((x) => x.id === el?.dataset.icon);
      if (!b?.born) return;
      e.preventDefault();
      el?.focus({ preventScroll: true });
      const p = toLogical(e);
      drag = { body: b, pointerId: e.pointerId, ox: b.x - p.x, oy: b.y - p.y, sx: p.x, sy: p.y, x: b.x, y: b.y, t: e.timeStamp, moved: false };
      b.grabbed = true;
      b.vx = 0; b.vy = 0; b.av = 0;
      root.setPointerCapture(e.pointerId);
      paint();
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const p = toLogical(e), b = drag.body;
      b.x = p.x + drag.ox;
      b.y = p.y + drag.oy;
      keepInside(b, box);
      const dt = Math.max(0.008, (e.timeStamp - drag.t) / 1000);
      b.vx = clamp((b.x - drag.x) / dt, -2500, 2500);
      b.vy = clamp((b.y - drag.y) / dt, -2500, 2500);
      drag.x = b.x; drag.y = b.y; drag.t = e.timeStamp;
      if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 4) drag.moved = true;
      if (reduced) settle();
      paint();
    };
    const onUp = (e: PointerEvent) => e.pointerId === drag?.pointerId && release(false, e.timeStamp);
    const onCancel = (e: PointerEvent) => e.pointerId === drag?.pointerId && release(true, e.timeStamp);
    const onBlur = () => release(true, performance.now());
    const onVis = () => (document.hidden ? onBlur() : wake());
    // Keyboard: Enter/Space on a focused icon tosses it.
    const onClick = (e: MouseEvent) => {
      if (e.detail !== 0) return;
      const id = (e.target as HTMLElement).closest<HTMLElement>('button[data-icon]')?.dataset.icon;
      const b = bodies.find((x) => x.id === id);
      if (b?.born && !b.grabbed) { toss(b, box); if (reduced) settle(); else wake(); }
    };

    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; wake(); }, { threshold: 0.45 });
    io.observe(root);
    const ro = new ResizeObserver(() => {
      box = boxOf();
      for (const b of bodies) keepInside(b, box);
      setSize(root.clientWidth);
      if (reduced) settle();
      paint();
      wake();
    });
    ro.observe(root);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onCancel);
    root.addEventListener('lostpointercapture', onCancel);
    root.addEventListener('click', onClick);
    window.addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onVis);
    if (reduced) { for (const b of bodies) b.born = true; settle(); }
    paint();
    return () => {
      disposed = true;
      release(true, performance.now());
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onCancel);
      root.removeEventListener('lostpointercapture', onCancel);
      root.removeEventListener('click', onClick);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const px = P.iconSize * (size > 0 ? size / LOGICAL_W : 1);
  return (
    <div ref={rootRef} role="group" aria-label={L('Ferramentas. Clique num ícone para arremessar, ou arraste e solte.', 'Tools. Click an icon to toss it, or drag and drop.')} className="absolute inset-0">
      {ICONS.map(({ id, name, Icon, bg, fg }) => (
        <button
          key={id}
          type="button"
          data-icon={id}
          aria-label={`${L('Arremessar', 'Toss')} ${name}. ${L('Arraste para mover.', 'Drag to move.')}`}
          ref={(el) => {
            btnRefs.current[id] = el;
          }}
          className="absolute top-0 left-0 cursor-grab touch-none select-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 active:cursor-grabbing"
          style={{ width: px, height: px, opacity: 0 }}
        >
          {/* App-icon tile: 86 % of the body, like the reference's artwork inside its 100 px box */}
          <span
            className="pointer-events-none absolute inset-[7%] grid place-items-center rounded-[24%] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] ring-1 ring-black/5"
            style={{ background: bg }}
          >
            <Icon weight="fill" color={fg} className="size-[55%]" />
          </span>
        </button>
      ))}
    </div>
  );
}

export function ToolDrop({
  title = L('Meu kit de ferramentas', 'My toolkit'),
  text = L('Figma, Notion, Framer e o resto da caixa. Clique para arremessar ou arraste.', 'Figma, Notion, Framer and the rest of the box. Click to toss, or drag.'),
}: {
  title?: string;
  text?: string;
}) {
  return (
    <article data-lab="tool-drop" className="relative size-full overflow-hidden rounded-3xl bg-[#f5f5f5] text-[#171717]">
      <div className="absolute inset-0 z-0 isolate">
        <DropField />
      </div>
      <div className="pointer-events-none absolute inset-x-[5.8%] top-[5.7%] z-10 flex flex-col gap-1">
        <div className="text-[18px] leading-7">
          <h2 className="font-semibold">{title}</h2>
          <p className="text-[#525252]">{text}</p>
        </div>
      </div>
    </article>
  );
}
