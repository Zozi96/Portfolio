import { describe, expect, it } from "vitest";
import { buildCareer, linkedTools, toolGroups, unlistedTools } from "../career";
import { content } from "../content";

const { experience, projects } = content.en;

describe("career graph", () => {
  it("has a heading per tool group in both languages and no repeated tool", () => {
    expect(content.en.experience.groups).toHaveLength(toolGroups.length);
    expect(content.es.experience.groups).toHaveLength(toolGroups.length);
    const all = toolGroups.flat();
    expect(new Set(all).size).toBe(all.length);
  });

  it("maps every tool of every role to a node, or lists it as unlisted", () => {
    for (const role of experience.roles) {
      for (const tool of role.tools) {
        const mapped = linkedTools([tool]).size > 0;
        expect(mapped || unlistedTools.has(tool), `${role.company}: ${tool}`).toBe(true);
      }
    }
  });

  it("maps every tool of the client projects to a node", () => {
    for (const { stack } of projects.items) {
      for (const tool of stack) expect(linkedTools([tool]).size, tool).toBeGreaterThan(0);
    }
  });

  it("links the language a framework settles", () => {
    expect(linkedTools(["FastAPI", "S3"])).toEqual(new Set(["FastAPI", "Python", "AWS S3"]));
  });

  it("splits tools between connected groups and the rest, losing none", () => {
    const career = buildCareer(experience.roles, projects.items);
    expect([...career.groups.flat(), ...career.others].sort()).toEqual(toolGroups.flat().sort());
    expect(career.others).toContain("TypeScript");
    expect(career.byRole[0]).toContain("Blazor");
    expect(career.byRole[1]).not.toContain("Blazor");
  });
});
