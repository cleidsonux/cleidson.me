import { useEffect } from 'react';
import { agentSrc, type AgentId, type AgentMood } from '../data/agents';

const moods: AgentMood[] = ['parado', 'pensando', 'falando', 'pulando'];
const preloaded = new Set<string>();

/** Warms the browser cache so switching moods never flashes an empty frame. */
function preload(id: AgentId, solo: boolean) {
  const key = `${id}-${solo}`;
  if (preloaded.has(key)) return;
  preloaded.add(key);
  moods.forEach((m) => {
    const img = new Image();
    img.src = agentSrc(id, m, solo);
  });
}

/**
 * One of the two agents, drawn by its animated SVG for the given mood.
 * `solo` drops the coloured tile and leaves just the character.
 */
export function AgentMascot({
  id,
  mood,
  size,
  solo = false,
  className = '',
}: {
  id: AgentId;
  mood: AgentMood;
  size: number;
  solo?: boolean;
  className?: string;
}) {
  useEffect(() => preload(id, solo), [id, solo]);
  return (
    <img
      src={agentSrc(id, mood, solo)}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={`select-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
