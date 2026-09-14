import { describe, expect, it } from "vitest";
import { content } from "../content";

const byCompany = (locale: "en" | "es") =>
  Object.fromEntries(content[locale].experience.roles.map((role) => [role.company, role]));

describe("experience tools", () => {
  it("gives every role a tools list in both locales", () => {
    for (const locale of ["en", "es"] as const) {
      for (const role of content[locale].experience.roles) {
        expect(role.tools.length, `${locale} ${role.company}`).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("keeps English tool tokens identical across locales", () => {
    const en = byCompany("en");
    const es = byCompany("es");
    expect(Object.keys(en)).toEqual(Object.keys(es));
    for (const company of Object.keys(en)) {
      expect(es[company].tools).toEqual(en[company].tools);
    }
  });

  it("includes confirmed tokens per company and omits unconfirmed ones", () => {
    const roles = byCompany("en");

    expect(roles["mediQó"].tools).toEqual(
      expect.arrayContaining([
        "Next.js",
        "Django REST Framework",
        "Bitbucket",
        "Google Maps",
        "AWS EC2",
      ]),
    );
    expect(roles["XID - Digital Services"].tools).toEqual(
      expect.arrayContaining(["SQLAlchemy", "MySQL", "Docker", "Flask"]),
    );
    expect(roles["Binary Systems"].tools).toEqual(
      expect.arrayContaining(["Bootstrap", "jQuery", "DigitalOcean", "Reporting"]),
    );
    expect(roles["Adinfi"].tools).toEqual(
      expect.arrayContaining(["Angular", "AWS ECS", "MySQL", "SQL Server"]),
    );
    expect(roles["FlowSiti"].tools).toEqual(
      expect.arrayContaining(["FastAPI", "MongoDB"]),
    );

    expect(roles["FlowSiti"].tools).not.toContain("TypeScript");
    expect(roles["Binary Systems"].tools).not.toContain("Docker");
    expect(roles["Binary Systems"].tools).not.toContain("Celery");
    expect(roles["Adinfi"].tools).not.toContain("Celery");
    expect(roles["XID - Digital Services"].tools).not.toContain("Redis");
  });
});
