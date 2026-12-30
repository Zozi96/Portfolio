import type { System } from "../../data/systems";

/** A client system in the same dots and lines as the call graph. */
export function SystemGraph({ system }: { system: System }) {
  const { width, height, nodes, links, labels } = system;
  const ends = links.map(([from, to]) => ({
    x1: nodes[from].x,
    y1: nodes[from].y,
    x2: nodes[to].x,
    y2: nodes[to].y,
    "data-hue": nodes[from].hue,
  }));

  return (
    <svg className="system" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {ends.map((end, i) => (
        <line key={i} {...end} />
      ))}
      {ends.map((end, i) => (
        <line key={i} {...end} className="flow" pathLength={1} />
      ))}
      {nodes.map(({ x, y, r, hue, hollow }, i) => (
        <circle key={i} cx={x} cy={y} r={r} data-hue={hue} className={hollow ? "hollow" : undefined} />
      ))}
      {labels.map(({ x, y, text }) => (
        <text key={text} x={x} y={y} textAnchor="middle">
          {text}
        </text>
      ))}
    </svg>
  );
}
