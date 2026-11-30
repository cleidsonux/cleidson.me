import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { X } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { AgentFace } from './AgentFace';
import { agentColor, agentsCopy, type Agent } from '../data/agents';

type Phase = 'grow' | 'blink' | 'info';

/** Share of the tile the face occupies (viewBox 384 of 512). */
const FACE_IN_TILE = 384 / 512;

/**
 * Full-screen intro of one agent: the face grows from the card to fill the
 * screen, blinks twice, then steps aside while a page explains who they are.
 */
export function AgentReveal({ agent, from, onClose }: { agent: Agent; from: DOMRect; onClose: () => void }) {
  const { lang } = useT();
  const [phase, setPhase] = useState<Phase>('grow');
  const [blink, setBlink] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const desktop = vw >= 768;
  const size = Math.min(vw, vh) * 0.62;

  // Where the face starts (over the card's mascot), where it settles big, and where it rests beside the text.
  const start = {
    x: from.left + from.width / 2 - vw / 2,
    y: from.top + from.height / 2 - vh / 2,
    scale: (from.width * FACE_IN_TILE) / size,
  };
  const rest = desktop
    ? { x: -vw * 0.24, y: 0, scale: Math.min(0.75, (vw * 0.4) / size) }
    : { x: 0, y: -vh / 2 + vh * 0.17, scale: (vh * 0.24) / size };

  useEffect(() => {
    const timers = [
      window.setTimeout(() => { setPhase('blink'); setBlink(1); }, 850),
      window.setTimeout(() => setPhase('info'), 2000),
    ];
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Once the page is open, blink every few seconds so the face stays alive.
  useEffect(() => {
    if (phase !== 'info') return;
    closeRef.current?.focus();
    const t = window.setInterval(() => setBlink((b) => b + 1), 4200);
    return () => clearInterval(t);
  }, [phase]);

  const close = () => setLeaving(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const color = agentColor[agent.id];
  const line = agent.lines[0][lang];

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${agent.name}: ${agent.role[lang]}`}
      className="fixed inset-0 z-[60] overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.25 }}
      onAnimationComplete={() => leaving && onClose()}
    >
      {/* Coloured tile expanding from the card to the whole screen */}
      <motion.div
        className="absolute"
        style={{ background: color }}
        initial={{ left: from.left, top: from.top, width: from.width, height: from.height, borderRadius: from.width * 0.22 }}
        animate={{ left: 0, top: 0, width: vw, height: vh, borderRadius: 0 }}
        transition={{ duration: 0.75, ease: [0.65, 0, 0.25, 1] }}
      />

      {/* The face */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2"
        style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
        initial={start}
        animate={phase === 'info' ? rest : { x: 0, y: 0, scale: 1 }}
        transition={phase === 'info' ? { type: 'spring', stiffness: 120, damping: 20 } : { duration: 0.75, ease: [0.65, 0, 0.25, 1] }}
      >
        <AgentFace id={agent.id} blink={blink} className="h-full w-full" />
      </motion.div>

      {/* The page */}
      {phase === 'info' && (
        <motion.div
          className="absolute inset-x-0 bottom-0 top-[34vh] overflow-y-auto px-6 pb-12 md:inset-y-0 md:left-1/2 md:right-0 md:flex md:items-center md:px-0 md:pr-12 lg:pr-20"
          initial="hidden"
          animate="shown"
          variants={{ shown: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
        >
          <div className="max-w-lg text-slate-900">
            {[
              <p key="role" className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-900/70">{agent.role[lang]}</p>,
              <h2 key="name" className="mt-2 text-6xl md:text-8xl font-semibold tracking-tight leading-none">{agent.name}</h2>,
              <p key="say" className="mt-6 inline-block rounded-2xl bg-slate-900 px-4 py-2.5 text-[15px] text-white">“{line}”</p>,
              <p key="intro" className="mt-6 text-lg leading-relaxed text-slate-900/80">{agent.intro[lang]}</p>,
              <div key="does" className="mt-8">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-900/70">{agentsCopy.does[lang]}</p>
                <ul className="mt-3 space-y-2 text-base">
                  {agent.does.map((d) => (
                    <li key={d.pt} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
                      {d[lang]}
                    </li>
                  ))}
                </ul>
              </div>,
              <p key="limit" className="mt-8 border-t border-slate-900/20 pt-5 text-sm leading-relaxed text-slate-900/80">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-900/70">{agentsCopy.limit[lang]}</span>{' '}
                {agent.limit[lang]}
              </p>,
            ].map((el, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } } }}
              >
                {el}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.2 }}
        ref={closeRef}
        type="button"
        onClick={close}
        aria-label={agentsCopy.close[lang]}
        className="press absolute right-4 top-4 md:right-8 md:top-8 grid h-11 w-11 place-items-center rounded-full bg-slate-900 text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        <X weight="bold" />
      </motion.button>
    </motion.div>,
    document.body,
  );
}
