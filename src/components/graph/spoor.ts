import portrait from "../../data/portrait.json";
import data from "../../data/spoor-graph.json";
import { buildDots, buildGraph, buildIndex } from "./model";

/** Import this file lazily: it carries the graph and portrait data. */
export const graph = buildGraph(data);
export const index = buildIndex(graph.labels);
export const dots = buildDots(portrait);
export const moduleNames = data.modules.map(({ name }) => name);
