import { motion, type TargetAndTransition } from 'motion/react';
import type { AgentId } from '../data/agents';

/** Nina's fuzzy ring: the bubbles around her body (same drawing as the SVG files). */
const ring: [number, number, number][] = [
  [379.4, 280.4, 37], [361.8, 332.7, 32], [323.2, 372.2, 34], [271.4, 391.0, 37], [216.5, 385.5, 32],
  [169.4, 356.7, 34], [139.5, 310.4, 37], [132.6, 255.6, 32], [150.2, 203.3, 34], [188.8, 163.8, 37],
  [240.6, 145.0, 32], [295.5, 150.5, 34], [342.6, 179.3, 37], [372.5, 225.6, 32],
];

const eyes: Record<AgentId, { cy: number; cx: [number, number]; rx: number; ry: number }> = {
  nina: { cy: 218, cx: [260, 330], rx: 22, ry: 30 },
  teo: { cy: 300, cx: [262, 330], rx: 21, ry: 29 },
};

const shut: TargetAndTransition = {
  scaleY: [1, 0.08, 1, 1, 0.08, 1],
  transition: { duration: 0.9, times: [0, 0.12, 0.28, 0.6, 0.72, 0.9], ease: 'easeInOut' },
};

/**
 * The agent's face without its coloured tile, drawn inline so the page can
 * make it blink on cue. Change `blink` to a new number to trigger a double blink.
 */
export function AgentFace({ id, blink, className = '' }: { id: AgentId; blink: number; className?: string }) {
  const e = eyes[id];
  return (
    <svg viewBox="64 64 384 384" overflow="visible" className={className} aria-hidden>
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: id === 'nina' ? '256px 268px' : '256px 422px' }}
        animate={id === 'nina' ? { scale: [1, 1.035, 1] } : { scaleX: [1, 1.025, 1], scaleY: [1, 0.975, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {id === 'nina' ? (
          <g fill="#000">
            <circle cx="256" cy="268" r="126" />
            {ring.map(([cx, cy, r], i) => (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.17 }}
              />
            ))}
          </g>
        ) : (
          <path
            d="M268 104 C274 98 280 102 282 112 C292 168 368 222 368 306 C368 372 318 422 256 422 C194 422 146 374 146 308 C146 236 228 178 258 116 C261 109 264 106 268 104 Z"
            fill="#000"
          />
        )}
        <g fill="#fff">
          {e.cx.map((cx) => (
            <motion.ellipse
              key={`${cx}-${blink}`}
              cx={cx}
              cy={e.cy}
              rx={e.rx}
              ry={e.ry}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={blink > 0 ? shut : undefined}
            />
          ))}
        </g>
      </motion.g>
    </svg>
  );
}
