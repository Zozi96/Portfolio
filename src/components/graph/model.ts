/** Pure data work behind the call graph: no canvas, no DOM. */

export interface GraphData {
  version: string;
  functions: number;
  calls: number;
  modules: { name: string; size: number }[];
  names: string[];
  /** x, y, z per function, in thousandths of the cloud's radius. */
  positions: number[];
  /** Caller, callee, caller, callee… */
  edges: number[];
}

export interface PortraitData {
  columns: number;
  /** One character per dot: "." is empty, "a" (black) to "p" (white). */
  rows: string[];
}

export interface Circle {
  x: number;
  y: number;
  r: number;
}

export interface Graph {
  count: number;
  /** Module index of every function. */
  module: number[];
  /** `module.function`, the way a call is written in the source. */
  labels: string[];
  neighbours: number[][];
  callees: number[][];
  positions: number[];
  edges: number[];
  /** Position of every function inside its module's unit ball. */
  local: number[];
  /** One circle per module, packed without overlaps around the origin. */
  clusters: Circle[];
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Point `index` of `count` spread evenly over a unit sphere. */
export function spherePoint(index: number, count: number): [number, number, number] {
  const y = count > 1 ? 1 - (2 * index) / (count - 1) : 0;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  return [Math.cos(index * GOLDEN_ANGLE) * r, y, Math.sin(index * GOLDEN_ANGLE) * r];
}

/** Places circles sized by √n on a spiral, biggest first. */
export function packModules(sizes: number[], gap = 0.05): Circle[] {
  const placed: Circle[] = [];
  for (const size of sizes) {
    const r = Math.sqrt(size) * 0.036 + 0.03;
    for (let step = 0; ; step++) {
      const x = Math.cos(step * 0.35) * step * 0.0067;
      const y = Math.sin(step * 0.35) * step * 0.006;
      if (placed.every((other) => Math.hypot(other.x - x, other.y - y) > other.r + r + gap)) {
        placed.push({ x, y, r });
        break;
      }
    }
  }
  return placed;
}

export function buildGraph(data: GraphData): Graph {
  const module: number[] = [];
  const local: number[] = [];
  data.modules.forEach(({ size }, index) => {
    for (let i = 0; i < size; i++) {
      module.push(index);
      local.push(...spherePoint(i, size));
    }
  });

  const count = data.names.length;
  const neighbours: number[][] = Array.from({ length: count }, () => []);
  const callees: number[][] = Array.from({ length: count }, () => []);
  for (let i = 0; i < data.edges.length; i += 2) {
    const from = data.edges[i];
    const to = data.edges[i + 1];
    callees[from].push(to);
    neighbours[from].push(to);
    neighbours[to].push(from);
  }

  return {
    count,
    module,
    labels: data.names.map((name, i) => `${data.modules[module[i]].name}.${name}`),
    neighbours,
    callees,
    positions: data.positions,
    edges: data.edges,
    local,
    clusters: packModules(data.modules.map(({ size }) => size)),
  };
}

export interface TrigramIndex {
  labels: string[];
  postings: Map<string, Set<number>>;
}

export function buildIndex(labels: string[]): TrigramIndex {
  const postings: TrigramIndex["postings"] = new Map();
  labels.forEach((label, id) => {
    for (let i = 0; i + 3 <= label.length; i++) {
      const gram = label.slice(i, i + 3);
      const ids = postings.get(gram);
      if (ids) ids.add(id);
      else postings.set(gram, new Set([id]));
    }
  });
  return { labels, postings };
}

/**
 * Searches the way Spoor does: three-letter pieces nominate candidates, and
 * every candidate is then checked against the real text.
 */
export function searchFunctions({ labels, postings }: TrigramIndex, query: string): number[] {
  const needle = query.trim().toLowerCase().replace(/\s+/g, "_");
  if (!needle) return [];

  let nominated: number[] = labels.map((_, id) => id);
  for (let i = 0; i + 3 <= needle.length; i++) {
    const ids = postings.get(needle.slice(i, i + 3));
    if (!ids) return [];
    nominated = nominated.filter((id) => ids.has(id));
  }
  return nominated.filter((id) => labels[id].includes(needle));
}

export interface Dots {
  count: number;
  /** Centre of every dot, with the portrait spanning -0.5 to 0.5. */
  x: Float32Array;
  y: Float32Array;
  r: Float32Array;
  /** Index into the portrait palette, shadows first. */
  tone: Uint8Array;
}

/** Upper brightness limit of every tone but the last. */
const TONE_LIMITS = [0.13, 0.27, 0.4, 0.55, 0.84];
export const TONE_COUNT = TONE_LIMITS.length + 1;

export function buildDots({ columns, rows }: PortraitData): Dots {
  const step = 1 / columns;
  const rowStep = (step * Math.sqrt(3)) / 2;
  const cells: [number, number, number][] = [];
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] === ".") continue;
      const light = (row.charCodeAt(i) - 97) / 15;
      cells.push([(i + 0.5 + (j % 2) * 0.5) * step - 0.5, (j + 0.5) * rowStep - 0.5, light]);
    }
  });

  const dots: Dots = {
    count: cells.length,
    x: new Float32Array(cells.length),
    y: new Float32Array(cells.length),
    r: new Float32Array(cells.length),
    tone: new Uint8Array(cells.length),
  };
  cells.forEach(([x, y, light], i) => {
    dots.x[i] = x;
    dots.y[i] = y;
    // The photo ends at the shoulders; shrinking the last columns hides the cut.
    const edge = Math.min(1, (0.5 - Math.abs(x)) / 0.09);
    dots.r[i] = step * (0.13 + 0.41 * light ** 0.62) * (0.15 + 0.85 * edge);
    const tone = TONE_LIMITS.findIndex((limit) => light < limit);
    dots.tone[i] = tone < 0 ? TONE_LIMITS.length : tone;
  });
  return dots;
}

/**
 * Strength of the magnifying glass under the pointer, from 1 at its centre to 0
 * at its rim. A dot moves outwards by this share of its distance and grows by
 * the same share, so the picture swells without tearing.
 */
export function lens(distance: number, reach: number): number {
  return distance < reach ? (1 - distance / reach) ** 2 : 0;
}

/** Gives every dot a function to travel to, matching both by angle so paths rarely cross. */
export function assignDots(dots: Dots, positions: number[], count: number): Uint16Array {
  const byAngle = (n: number, angle: (i: number) => number) =>
    Array.from({ length: n }, (_, i) => i).sort((a, b) => angle(a) - angle(b));
  const dotOrder = byAngle(dots.count, (i) => Math.atan2(dots.y[i], dots.x[i]));
  const nodeOrder = byAngle(count, (i) => Math.atan2(positions[i * 3 + 1], positions[i * 3]));

  const target = new Uint16Array(dots.count);
  dotOrder.forEach((dot, rank) => {
    target[dot] = nodeOrder[Math.floor((rank / dots.count) * count)];
  });
  return target;
}
