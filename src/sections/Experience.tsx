import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { SectionHead } from "../components/ui/SectionHead";
import { useLanguage } from "../context/LanguageContext";
import { buildCareer } from "../data/career";
import { content } from "../data/content";
import { useMediaQuery } from "../hooks/useMediaQuery";

type Selection = { role: number } | { tool: string } | null;

interface Line {
  role: number;
  tool: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Roles on one side, tools on the other, and a line for every use. */
export function Experience() {
  const { locale } = useLanguage();
  const { experience, education, projects } = content[locale];
  const { roles } = experience;
  const career = useMemo(() => buildCareer(roles, projects.items), [roles, projects.items]);

  const wide = useMediaQuery("(min-width: 64rem)");
  const graphRef = useRef<HTMLDivElement>(null);
  const roleDots = useRef<(HTMLElement | null)[]>([]);
  const toolDots = useRef(new Map<string, HTMLElement>());
  const [lines, setLines] = useState<Line[]>([]);
  const [selected, setSelected] = useState<Selection>({ role: 0 });
  const [peek, setPeek] = useState<Selection>(null);
  const active = peek ?? selected;

  useLayoutEffect(() => {
    if (!wide) return;
    const graph = graphRef.current!;
    const measure = () => {
      const origin = graph.getBoundingClientRect();
      const centre = (element: HTMLElement) => {
        const box = element.getBoundingClientRect();
        return [box.left + box.width / 2 - origin.left, box.top + box.height / 2 - origin.top];
      };
      setLines(
        career.byRole.flatMap((tools, role) => {
          const from = roleDots.current[role];
          if (!from) return [];
          const [x1, y1] = centre(from);
          return [...tools].flatMap((tool) => {
            const to = toolDots.current.get(tool);
            if (!to) return [];
            const [x2, y2] = centre(to);
            return [{ role, tool, x1, y1, x2, y2 }];
          });
        }),
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(graph);
    graph.querySelectorAll("details").forEach((role) => observer.observe(role));
    return () => observer.disconnect();
  }, [career, wide]);

  const roleIsLit = (role: number) =>
    active !== null && ("role" in active ? active.role === role : career.byRole[role].has(active.tool));
  const toolIsLit = (tool: string) =>
    active !== null && ("tool" in active ? active.tool === tool : career.byRole[active.role].has(tool));
  const lineIsLit = (line: Line) =>
    active !== null && ("role" in active ? active.role === line.role : active.tool === line.tool);

  let status = "";
  if (selected && "role" in selected) {
    status = `${roles[selected.role].company}: ${career.byRole[selected.role].size} ${experience.toolCount}`;
  } else if (selected) {
    const users = roles.filter((_, role) => career.byRole[role].has(selected.tool));
    const names = new Intl.ListFormat(locale).format(users.map(({ company }) => company));
    status = `${selected.tool}: ${names}`;
  }

  return (
    <section id="experience" className="band">
      <div className="wrap">
        <SectionHead title={experience.title} intro={experience.intro} />

        <div ref={graphRef} className="career">
          {wide && (
            <svg className="career-lines" aria-hidden="true">
              {[...lines]
                .sort((a, b) => Number(lineIsLit(a)) - Number(lineIsLit(b)))
                .map((line) => (
                  <line
                    key={`${line.role} ${line.tool}`}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    data-hue={line.role}
                    className={lineIsLit(line) ? "is-lit" : undefined}
                  />
                ))}
            </svg>
          )}

          <div className="career-roles">
            {roles.map((role, index) => (
              <details
                key={role.company}
                name="roles"
                data-hue={index}
                className={`role ${roleIsLit(index) ? "is-lit" : ""}`}
                onToggle={(event) => {
                  if (event.currentTarget.open) setSelected({ role: index });
                  else {
                    setSelected((now) =>
                      now && "role" in now && now.role === index ? null : now,
                    );
                  }
                }}
              >
                <summary>
                  <Plus className="role-toggle" aria-hidden="true" />
                  <span className="role-company">{role.company}</span>
                  <span className="role-title">
                    {role.title}, <span className="whitespace-nowrap">{role.period}</span>
                  </span>
                  <span className="role-summary">{role.summary}</span>
                  <i
                    ref={(element) => {
                      roleDots.current[index] = element;
                    }}
                    className="career-dot"
                  />
                </summary>
                <div className="role-body">
                  <ul>
                    {role.description.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="role-tools">
                    <strong>{experience.toolsLabel}:</strong> {role.tools.join(", ")}
                  </p>
                </div>
              </details>
            ))}
            <div className="career-education">
              <h3>{education.title}</h3>
              {education.items.map((item) => (
                <p key={item.degree}>
                  {item.degree}, {item.institution}
                </p>
              ))}
            </div>
          </div>

          <div className="career-tools">
            <p role="status" className="career-status">
              {status}
            </p>
            {career.groups.map((tools, group) => (
              <div key={experience.groups[group]}>
                <h3>{experience.groups[group]}</h3>
                <ul>
                  {tools.map((tool) => {
                    const pinned = selected !== null && "tool" in selected && selected.tool === tool;
                    return (
                      <li key={tool}>
                        <button
                          type="button"
                          className={`tool ${toolIsLit(tool) ? "is-lit" : ""}`}
                          aria-pressed={pinned}
                          data-hue={active && "role" in active ? active.role : undefined}
                          onClick={() => setSelected(pinned ? null : { tool })}
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") setPeek({ tool });
                          }}
                          onPointerLeave={() => setPeek(null)}
                        >
                          <i
                            ref={(element) => {
                              if (element) toolDots.current.set(tool, element);
                              else toolDots.current.delete(tool);
                            }}
                            className="career-dot"
                          />
                          {tool}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <p className="career-others">
              {experience.alsoLabel} {new Intl.ListFormat(locale).format(career.others)}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
