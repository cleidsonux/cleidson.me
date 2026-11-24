/**
 * Illustrative (not a screenshot) sketch of the UX Board: persona nodes linked
 * on a canvas, a sticky note and a research column. Drawn in the two-colour
 * palette so it never exposes data from a real project.
 */
export function BoardSketch() {
  const ink = '#0f172a';
  const stone = '#a8a29e';
  const soft = '#e7e5e4';
  const node = (x: number, y: number, label: number, w: number) => (
    <g>
      <circle cx={x} cy={y} r="22" fill="#fff" stroke={ink} strokeWidth="1.5" />
      <circle cx={x} cy={y - 5} r="6" fill={stone} />
      <path d={`M${x - 10} ${y + 12} q10 -12 20 0`} fill={stone} />
      <rect x={x - w / 2} y={y + 30} width={w} height="6" rx="3" fill={ink} />
      <rect x={x - w / 2 + 6} y={y + 41} width={w - 12} height="4" rx="2" fill={stone} opacity="0.7" />
      <text x={x + 16} y={y - 14} fontSize="9" fontFamily="JetBrains Mono, monospace" fill={stone}>
        0{label}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 520 340" className="w-full h-full" role="img" aria-label="UX Board">
      {/* window chrome */}
      <rect x="0.5" y="0.5" width="519" height="339" rx="18" fill="#fafaf9" stroke={soft} />
      <circle cx="22" cy="20" r="4" fill={soft} />
      <circle cx="36" cy="20" r="4" fill={soft} />
      <circle cx="50" cy="20" r="4" fill={soft} />
      <rect x="200" y="14" width="120" height="12" rx="6" fill={soft} />
      <line x1="0" y1="38" x2="520" y2="38" stroke={soft} />

      {/* sidebar of boards */}
      <rect x="14" y="52" width="96" height="274" rx="10" fill="#fff" stroke={soft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="24" y={66 + i * 26} width="10" height="10" rx="3" fill={i === 0 ? ink : soft} />
          <rect x="40" y={68 + i * 26} width={i === 0 ? 54 : 44 - i * 3} height="6" rx="3" fill={i === 0 ? ink : stone} opacity={i === 0 ? 1 : 0.6} />
        </g>
      ))}

      {/* connectors */}
      <g fill="none" stroke={ink} strokeWidth="1.25" strokeDasharray="4 4" className="sketch-flow">
        <path d="M200 120 C 250 120, 260 190, 300 200" />
        <path d="M200 120 C 230 70, 300 70, 340 96" />
        <path d="M340 96 C 390 110, 400 170, 420 200" />
        <path d="M300 200 C 340 230, 380 230, 420 200" />
      </g>

      {node(190, 112, 1, 46)}
      {node(350, 90, 2, 40)}
      {node(300, 205, 3, 50)}
      {node(424, 200, 4, 38)}

      {/* sticky note */}
      <g transform="rotate(-4 160 260)">
        <rect x="134" y="236" width="86" height="64" rx="6" fill={soft} />
        <rect x="144" y="248" width="60" height="5" rx="2.5" fill={ink} />
        <rect x="144" y="260" width="66" height="4" rx="2" fill={stone} />
        <rect x="144" y="270" width="50" height="4" rx="2" fill={stone} />
      </g>

      {/* research column */}
      <rect x="452" y="52" width="54" height="120" rx="10" fill="#fff" stroke={soft} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="460" y={64 + i * 34} width="38" height="26" rx="6" fill={i === 1 ? ink : soft} />
      ))}

      {/* search pill */}
      <g>
        <rect x="350" y="290" width="150" height="30" rx="15" fill={ink} />
        <text x="366" y="309" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#fff">⌘K</text>
        <rect x="392" y="302" width="92" height="6" rx="3" fill="#fff" opacity="0.35" />
      </g>
    </svg>
  );
}
