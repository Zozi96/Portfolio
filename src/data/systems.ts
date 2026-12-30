/** Node-link drawings of the client systems, one per entry in `projects.items`. */

export interface SystemNode {
  x: number;
  y: number;
  r: number;
  /** Palette index; without one the node is drawn muted. */
  hue?: number;
  /** An outline marks something that is being replaced. */
  hollow?: boolean;
}

export interface SystemLabel {
  x: number;
  y: number;
  text: string;
}

export interface System {
  width: number;
  height: number;
  nodes: SystemNode[];
  /** Pairs of node positions in `nodes`. */
  links: [number, number][];
  labels: SystemLabel[];
}

class Drawing {
  readonly nodes: SystemNode[] = [];
  readonly links: [number, number][] = [];

  node(x: number, y: number, r: number, hue?: number, hollow?: boolean): number {
    return this.nodes.push({ x, y, r, hue, hollow }) - 1;
  }

  link(from: number, to: number) {
    this.links.push([from, to]);
  }

  /** Evenly spaced nodes around a centre. */
  ring(count: number, x: number, y: number, radius: number, r: number, hue?: number, turn = 0) {
    return Array.from({ length: count }, (_, i) => {
      const angle = turn + (i / count) * Math.PI * 2;
      return this.node(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, r, hue);
    });
  }
}

/** Stable pseudo-random number in [0, 1). */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

/** Clients, one gateway, many services, and a separate store for every tenant. */
function healthPlatform(): System {
  const d = new Drawing();
  const clients = [130, 232, 342, 444].map((y, i) => d.node(40 + (i % 2) * 26, y, 10, 3));
  const gateway = d.node(206, 288, 26, 1);
  clients.forEach((client) => d.link(client, gateway));

  const services = [
    [316, 108], [388, 52], [402, 166], [322, 216], [438, 254], [350, 304],
    [428, 352], [318, 396], [398, 446], [330, 502], [436, 530], [476, 132],
  ].map(([x, y], i) => d.node(x, y, 10 + noise(i) * 7, i % 3 === 0 ? 0 : 4));
  services.forEach((service, i) => {
    if (i !== 11) d.link(gateway, service);
  });
  for (const [a, b] of [[0, 1], [2, 11], [2, 4], [3, 5], [5, 6], [7, 8], [8, 10], [9, 10], [4, 6]]) {
    d.link(services[a], services[b]);
  }

  const stores = [
    { x: 628, y: 158, hue: 5, from: [1, 2, 4, 11] },
    { x: 628, y: 420, hue: 2, from: [5, 6, 8, 10] },
  ];
  for (const { x, y, hue, from } of stores) {
    const store = d.node(x, y, 23, hue);
    from.forEach((service) => d.link(services[service], store));
    d.ring(11, x, y, 68, 8, hue, 0.35).forEach((tenant) => d.link(store, tenant));
  }

  return {
    width: 720,
    height: 584,
    nodes: d.nodes,
    links: d.links,
    labels: [
      { x: 53, y: 492, text: "Blazor" },
      { x: 206, y: 342, text: "YARP" },
      { x: 384, y: 578, text: "C#, FastAPI" },
      { x: 628, y: 262, text: "PostgreSQL" },
      { x: 628, y: 524, text: "SQL Server" },
    ],
  };
}

/** One tangle on the left, replaceable copies on the right. */
function hospitalityBackend(before: string, after: string): System {
  const d = new Drawing();
  const tangle = Array.from({ length: 11 }, (_, i) => {
    const angle = i * 2.4;
    const radius = 14 + 44 * Math.sqrt(i / 11);
    return d.node(86 + Math.cos(angle) * radius, 116 + Math.sin(angle) * radius, 5 + noise(i + 3) * 5);
  });
  tangle.forEach((from, i) =>
    tangle.forEach((to, j) => {
      if (j === i + 1 || (j > i && noise(i * 13 + j) < 0.4)) d.link(from, to);
    }),
  );

  const database = d.node(356, 116, 15, 3);
  [44, 116, 188].forEach((y, group) => {
    const service = d.node(222, y, 12, [2, 1, 0][group]);
    d.link(service, database);
    d.ring(5, 222, y, 28, 5, [2, 1, 0][group], group).forEach((pod, i) => {
      d.link(service, pod);
      if (group === 1 && i === 2) d.nodes[pod].hollow = true;
    });
  });

  return {
    width: 420,
    height: 262,
    nodes: d.nodes,
    links: d.links,
    labels: [
      { x: 86, y: 252, text: before },
      { x: 222, y: 252, text: after },
      { x: 356, y: 156, text: "MySQL" },
    ],
  };
}

/** Files of every shape go in, an even grid comes out. */
function financePipeline(): System {
  const d = new Drawing();
  const files = Array.from({ length: 26 }, (_, i) =>
    d.node(24 + noise(i + 1) * 118, 18 + ((i + noise(i + 40)) / 26) * 194, 2.5 + noise(i + 80) * 7, i % 6),
  );
  const workers = [70, 116, 162].map((y) => d.node(216, y, 13, 1));
  files.forEach((file, i) => d.link(file, workers[Math.floor((i / files.length) * 3)]));
  for (let row = 0; row < 6; row++) {
    for (let column = 0; column < 5; column++) {
      const clean = d.node(300 + column * 25, 41 + row * 30, 5.5, 2);
      if (column === 0) d.link(workers[Math.floor(row / 2)], clean);
      else d.link(clean - 1, clean);
    }
  }
  return {
    width: 420,
    height: 262,
    nodes: d.nodes,
    links: d.links,
    labels: [
      { x: 84, y: 252, text: "Parquet, CSV" },
      { x: 216, y: 252, text: "PySpark" },
      { x: 350, y: 252, text: "AWS Glue" },
    ],
  };
}

export function buildSystems(before: string, after: string): System[] {
  return [healthPlatform(), hospitalityBackend(before, after), financePipeline()];
}
