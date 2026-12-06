const lanes = [
  { id: 'ios', label: 'iOS', y: 34 },
  { id: 'macos', label: 'macOS', y: 86 },
  { id: 'android', label: 'Android', y: 138 },
  { id: 'windows', label: 'Windows', y: 190 },
  { id: 'harmonyos', label: 'HarmonyOS', y: 242 },
  { id: 'linux', label: 'Linux', y: 294 }
];

export function PlatformDiagram() {
  return (
    <svg
      viewBox="0 0 560 340"
      width="100%"
      role="img"
      aria-label="Six platform lanes converging into one goal and then into a task tree"
      style={{ maxWidth: 560, height: 'auto' }}
    >
      <style>{`
        .lane-label { font-family: var(--font-mono); font-size: 10px; fill: var(--muted); letter-spacing: .04em; }
        .node-label { font-family: var(--font-mono); font-size: 10px; fill: var(--muted); letter-spacing: .04em; }
        .lane-path { fill: none; stroke: var(--line); stroke-width: 1; }
      `}</style>

      {lanes.map((lane) => (
        <g key={lane.id}>
          <text x="8" y={lane.y + 3} className="lane-label">
            {lane.label}
          </text>
          <circle cx="86" cy={lane.y} r="4.5" fill={`var(--${lane.id})`} />
          <path
            className="lane-path"
            d={`M92 ${lane.y} C 160 ${lane.y}, 170 160, 246 160`}
          />
        </g>
      ))}

      <path className="lane-path" d="M246 160 L300 160" strokeWidth="1.5" stroke="var(--ink)" />
      <circle cx="322" cy="160" r="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M313 160 l6 7 l12 -14" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="322" y="198" textAnchor="middle" className="node-label">
        goal
      </text>

      <path className="lane-path" d="M344 160 C 384 160, 384 90, 430 90" />
      <path className="lane-path" d="M344 160 L430 160" />
      <path className="lane-path" d="M344 160 C 384 160, 384 230, 430 230" />

      {[90, 160, 230].map((y) => (
        <g key={y}>
          <circle cx="448" cy={y} r="7" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
          <path className="lane-path" d={`M455 ${y} L486 ${y}`} />
          <circle cx="494" cy={y} r="3.5" fill="var(--ink)" />
        </g>
      ))}

      <text x="448" y="276" textAnchor="middle" className="node-label">
        task tree
      </text>
      <text x="322" y="220" textAnchor="middle" className="node-label">
        unlimited depth
      </text>
    </svg>
  );
}
