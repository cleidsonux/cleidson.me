import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useT } from '../i18n/LangContext';
import { AgentMascot } from './AgentMascot';
import { agents, agentsCopy, type AgentId, type AgentMood } from '../data/agents';

const FIRST_MS = 6000;
const GAP_MS: [number, number] = [14000, 28000];
const STAY_MS = 5200;
const SIZE = 112;
const SIDEBAR = 288; // lg:pl-72 — the fixed sidebar on desktop

/** Pages where the agents hide; elsewhere (cases, long reads) they stay out of the way. */
const PAGES = ['/', '/exploracoes'];
const onPeekPage = (path: string) =>
  PAGES.some((p) => (p === '/' ? path === '/' : path === p || path.startsWith(p + '/')));

type Side = 'bottom' | 'left' | 'right';
type Spot = { side: Side; x: number; y: number; tilt: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** A random hiding place along the bottom or a side edge of the content area. */
function pickSpot(prev: Side | null): Spot {
  const sides = (['bottom', 'left', 'right'] as Side[]).filter((s) => s !== prev);
  const side = sides[Math.floor(Math.random() * sides.length)];
  const w = window.innerWidth - (window.innerWidth >= 1024 ? SIDEBAR : 0);
  const h = window.innerHeight;
  if (side === 'bottom') return { side, x: rand(40, w - SIZE - 40), y: 0, tilt: rand(-8, 8) };
  return { side, x: 0, y: rand(h * 0.2, h * 0.7), tilt: rand(10, 18) };
}

/**
 * How far the character sits off screen. The drawings look to the right, so
 * on the left edge only the eyes poke out, and on the right edge the
 * character is mirrored to look back into the page.
 */
function offset(id: AgentId, side: Side, stage: 'hidden' | 'peek' | 'out') {
  if (side === 'bottom') {
    const y = { hidden: SIZE, peek: SIZE * (id === 'teo' ? 0.32 : 0.45), out: SIZE * 0.1 }[stage];
    return { x: 0, y };
  }
  const x = { hidden: SIZE, peek: SIZE * 0.42, out: SIZE * 0.16 }[stage];
  return { x: side === 'left' ? -x : x, y: 0 };
}

/**
 * Nina and Teo hide around the edges: every so often one of them peeks out of
 * a random spot, looks around and hides again. Clicking leads to their page.
 */
export function AgentPeek() {
  const { lang } = useT();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const active = onPeekPage(pathname);
  const [turn, setTurn] = useState(-1);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [stage, setStage] = useState<'peek' | 'out'>('peek');
  const [mood, setMood] = useState<AgentMood>('pensando');
  const hovered = useRef(false);
  const count = useRef(0);
  const lastSide = useRef<Side | null>(null);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    let alive = true;
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const next = () => at(rand(...GAP_MS), show);

    function show() {
      if (!alive) return;
      if (document.hidden) return next();
      const s = pickSpot(lastSide.current);
      lastSide.current = s.side;
      setSpot(s);
      setTurn(count.current++);
      setStage('peek');
      setMood('pensando');
      // Shy look first, then a bolder one with a little chatter, then calm.
      at(1500, () => { setStage('out'); setMood('falando'); });
      at(3300, () => setMood('parado'));
      const hide = () => {
        if (hovered.current) return at(1200, hide);
        setTurn(-1);
        next();
      };
      at(STAY_MS, hide);
    }

    at(FIRST_MS, show);
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      setTurn(-1);
    };
  }, [active]);

  const agent = active && turn >= 0 ? agents[turn % 2] : null;

  const anchor: React.CSSProperties = !spot
    ? {}
    : spot.side === 'bottom'
      ? { left: spot.x, bottom: 0 }
      : spot.side === 'left'
        ? { left: 0, top: spot.y }
        : { right: 0, top: spot.y };

  // Mirror on the right edge so the eyes face the page; lean toward the screen.
  const flip = spot?.side === 'right' ? -1 : 1;
  // Positive tilt leans the top into the page on the left; the mirror carries it over to the right.
  const tilt = spot?.tilt ?? 0;

  return (
    // Clipping stage over the content area: hidden parts never show over the sidebar.
    <div className="pointer-events-none fixed inset-0 lg:left-72 z-40 overflow-hidden">
      <AnimatePresence>
        {agent && spot && (
          <motion.button
            key={turn}
            type="button"
            onClick={() => navigate('/time-de-ia')}
            onMouseEnter={() => (hovered.current = true)}
            onMouseLeave={() => (hovered.current = false)}
            aria-label={`${agent.name}: ${agentsCopy.peekCta[lang]}`}
            className="pointer-events-auto absolute cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-900"
            style={{ ...anchor, width: SIZE, height: SIZE }}
            initial={offset(agent.id, spot.side, 'hidden')}
            animate={offset(agent.id, spot.side, stage)}
            exit={offset(agent.id, spot.side, 'hidden')}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          >
            <span className="block" style={{ transform: `scaleX(${flip}) rotate(${tilt}deg)` }}>
              <AgentMascot id={agent.id} mood={mood} size={SIZE} solo />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
