import { describe, expect, it } from "vitest";
import { content } from "../content";
import graph from "../spoor-graph.json";

/** Fails after `scripts/generate-graph.mjs` until the copy quotes the new numbers. */
describe("numbers quoted about Spoor's code", () => {
  it.each(["en", "es"] as const)("match the generated graph in %s", (locale) => {
    const { hero, spoor } = content[locale];
    expect(hero.codeCaption).toContain(`${graph.functions} `);
    expect(hero.codeCaption).toContain(graph.calls.toLocaleString("en-US"));
    expect(spoor.facts).toContain(graph.version.split(".").slice(0, 2).join("."));
  });
});
