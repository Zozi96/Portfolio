/**
 * Extracts the call graph of Spoor's own source for the home page.
 *
 *   node scripts/generate-graph.mjs ../spoor
 *
 * Reads the .blood files tracked by git (tests excluded) and writes
 * src/data/spoor-graph.json: every function that calls or is called by another
 * one, with a force-directed position on the unit sphere's scale.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? "../spoor";
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const files = git("ls-files", "src/*.blood")
  .split("\n")
  .filter((file) => !file.includes("_tests"));

// One entry per module.function; a module is a directory under src/.
const functions = new Map();
for (const file of files) {
  const parts = file.split("/");
  const module = parts.length > 2 ? parts[1] : "main";
  let current = null;
  for (const line of readFileSync(join(root, file), "utf8").split("\n")) {
    const definition = line.match(/^\s*(?:pub )?fn ([a-z_0-9]+)/);
    if (definition) {
      const key = `${module}.${definition[1]}`;
      if (!functions.has(key)) functions.set(key, { module, name: definition[1], body: "" });
      current = functions.get(key);
    } else if (current && !/^\s*\/\//.test(line)) {
      current.body += `${line}\n`;
    }
  }
}

const modules = new Set([...functions.values()].map((fn) => fn.module));
const calls = new Map();
for (const [from, { module, body }] of functions) {
  for (const [, scope, name] of body.matchAll(/(?:([a-z_]+)\.)?([a-z_0-9]+)\(/g)) {
    if (scope && !modules.has(scope)) continue;
    const to = `${scope ?? module}.${name}`;
    if (to !== from && functions.has(to)) calls.set(`${from}>${to}`, [from, to]);
  }
}

const degree = new Map();
for (const pair of calls.values()) {
  for (const key of pair) degree.set(key, (degree.get(key) ?? 0) + 1);
}
const size = {};
for (const key of degree.keys()) {
  const { module } = functions.get(key);
  size[module] = (size[module] ?? 0) + 1;
}
const moduleNames = Object.keys(size).sort((a, b) => size[b] - size[a] || a.localeCompare(b));
const keys = [...degree.keys()].sort(
  (a, b) =>
    moduleNames.indexOf(functions.get(a).module) - moduleNames.indexOf(functions.get(b).module) ||
    degree.get(b) - degree.get(a) ||
    a.localeCompare(b),
);
const id = new Map(keys.map((key, index) => [key, index]));
const edges = [...calls.values()].map(([a, b]) => [id.get(a), id.get(b)]);
const moduleOf = keys.map((key) => moduleNames.indexOf(functions.get(key).module));

// Force layout. Modules start apart so that they stay readable as clouds.
let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const points = moduleOf.map((m) => {
  const y = 1 - (2 * m) / moduleNames.length;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const angle = m * 2.399963;
  return [Math.cos(angle) * r, y, Math.sin(angle) * r].map((v) => v * 5 + random());
});
const STEPS = 260;
for (let step = 0; step < STEPS; step++) {
  const heat = (0.9 * (1 - step / STEPS) + 0.03) * 4;
  const force = points.map((p) => p.map((v) => v * -0.035));
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const d = points[i].map((v, c) => v - points[j][c]);
      const q = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 + 0.05;
      if (q > 40) continue;
      for (let c = 0; c < 3; c++) {
        force[i][c] += (d[c] * 0.09) / q;
        force[j][c] -= (d[c] * 0.09) / q;
      }
    }
  }
  for (const [a, b] of edges) {
    const pull = moduleOf[a] === moduleOf[b] ? 0.05 : 0.012;
    for (let c = 0; c < 3; c++) {
      const d = points[b][c] - points[a][c];
      force[a][c] += d * pull;
      force[b][c] -= d * pull;
    }
  }
  points.forEach((p, i) => {
    for (let c = 0; c < 3; c++) p[c] += Math.max(-0.6, Math.min(0.6, force[i][c] * heat));
  });
}
const radii = points.map((p) => Math.hypot(...p)).sort((a, b) => a - b);
const scale = radii[Math.floor(radii.length * 0.95)];

const graph = {
  version: git("describe", "--tags", "--abbrev=0").replace(/^v/, ""),
  functions: functions.size,
  calls: calls.size,
  modules: moduleNames.map((name) => ({ name, size: size[name] })),
  names: keys.map((key) => functions.get(key).name),
  /** x, y, z per function, in thousandths. */
  positions: points.flatMap((p) => p.map((v) => Math.round((v / scale) * 1000))),
  /** Caller, callee, caller, callee… */
  edges: edges.flat(),
};
writeFileSync(new URL("../src/data/spoor-graph.json", import.meta.url), `${JSON.stringify(graph)}\n`);
console.log(
  `spoor ${graph.version}: ${graph.functions} functions, ${graph.calls} calls, ${keys.length} connected, ${moduleNames.length} modules`,
);
