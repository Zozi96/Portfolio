import { useMemo } from "react";
import { SystemGraph } from "../components/graph/SystemGraph";
import { SectionHead } from "../components/ui/SectionHead";
import { useLanguage } from "../context/LanguageContext";
import { content } from "../data/content";
import { buildSystems } from "../data/systems";

export function Projects() {
  const { locale } = useLanguage();
  const { projects } = content[locale];
  const systems = useMemo(
    () => buildSystems(projects.before, projects.after),
    [projects.before, projects.after],
  );

  return (
    <section id="projects" className="band">
      <div className="wrap">
        <SectionHead title={projects.title} intro={projects.intro} />
        <div className="projects">
          {projects.items.map((project, index) => (
            <article key={project.title} className="project">
              <SystemGraph system={systems[index]} />
              <div className="project-text">
                <h3>{project.title}</h3>
                <p className="project-kind">{project.category}</p>
                <p>{project.description}</p>
                <p className="project-stack">{project.stack.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
