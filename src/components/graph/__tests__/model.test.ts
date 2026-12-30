import { describe, expect, it } from "vitest";
import graphJson from "../../../data/spoor-graph.json";
import portraitJson from "../../../data/portrait.json";
import {
  assignDots,
  buildDots,
  buildGraph,
  buildIndex,
  packModules,
  searchFunctions,
  TONE_COUNT,
} from "../model";
import { TONES } from "../palette";

const graph = buildGraph(graphJson);

describe("call graph data", () => {
  it("describes every function once and only links functions that exist", () => {
    expect(graph.count).toBe(graphJson.modules.reduce((sum, { size }) => sum + size, 0));
    expect(graphJson.positions).toHaveLength(graph.count * 3);
    expect(graphJson.edges).toHaveLength(graphJson.calls * 2);
    expect(Math.max(...graphJson.edges)).toBeLessThan(graph.count);
    expect(graph.neighbours.every((list) => list.length > 0)).toBe(true);
  });

  it("packs modules without overlaps", () => {
    const circles = packModules(graphJson.modules.map(({ size }) => size));
    circles.forEach((a, i) =>
      circles.slice(i + 1).forEach((b) => {
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(a.r + b.r);
      }),
    );
  });
});

describe("function search", () => {
  const index = buildIndex(graph.labels);
  const scan = (needle: string) =>
    graph.labels.flatMap((label, id) => (label.includes(needle) ? [id] : []));

  it.each(["trigram", "graph", "daemon", "parse", "ex", "a"])(
    "finds the same functions as a full scan for %s",
    (query) => {
      const hits = searchFunctions(index, query);
      expect(hits).toEqual(scan(query));
      expect(hits.length).toBeGreaterThan(0);
    },
  );

  it("ignores case and treats spaces as underscores", () => {
    expect(searchFunctions(index, " Lookup Trigram ")).toEqual(scan("lookup_trigram"));
  });

  it("finds nothing for an empty or unknown query", () => {
    expect(searchFunctions(index, "  ")).toEqual([]);
    expect(searchFunctions(index, "kubernetes")).toEqual([]);
  });
});

describe("portrait dots", () => {
  const dots = buildDots(portraitJson);

  it("keeps every dot inside the frame, with a colour for its tone", () => {
    expect(dots.count).toBeGreaterThan(3000);
    expect(TONES).toHaveLength(TONE_COUNT);
    for (let i = 0; i < dots.count; i++) {
      expect(Math.abs(dots.x[i])).toBeLessThanOrEqual(0.51);
      expect(Math.abs(dots.y[i])).toBeLessThanOrEqual(0.51);
      expect(dots.tone[i]).toBeLessThan(TONE_COUNT);
    }
  });

  it("sends at least one dot to every function", () => {
    const targets = new Set(assignDots(dots, graph.positions, graph.count));
    expect(targets.size).toBe(graph.count);
  });
});
