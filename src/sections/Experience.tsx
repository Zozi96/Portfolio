import { Section, SectionHeader, Reveal } from "../components/ui/Section";
import { useLanguage } from "../context/LanguageContext";

export function Experience() {
  const { t } = useLanguage();

  const roles: number[] = [];
  let index = 0;
  while (true) {
    const title = t(`experience.roles.${index}.title`);
    if (title === `experience.roles.${index}.title`) break;
    roles.push(index);
    index++;
  }

  const getRoleTools = (roleIndex: number) => {
    const toolItems: string[] = [];
    for (let i = 0; i < 24; i++) {
      const key = `experience.roles.${roleIndex}.tools.${i}`;
      const tool = t(key);
      if (!tool || tool === key) break;
      toolItems.push(tool);
    }
    return toolItems;
  };

  return (
    <Section id="experience">
      <SectionHeader
        eyebrow={t("sectionLabels.experience")}
        title={t("experience.title")}
        intro={t("experience.intro")}
      />

      {/* Vertical timeline: rail on the left, node per role. */}
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[5px] top-2 w-px bg-border md:left-[197px]"
        />
        {roles.map((roleIndex) => {
          const current = roleIndex === 0;
          const tools = getRoleTools(roleIndex);
          return (
            <Reveal key={roleIndex}>
              <div className="relative grid gap-1.5 py-7 pl-8 md:grid-cols-[180px_1fr] md:gap-6 md:pl-0">
                {/* timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-9 h-[11px] w-[11px] rounded-full border-2 md:left-48 md:ml-[6.5px] ${
                    current
                      ? "border-accent-primary bg-accent-primary shadow-[0_0_0_4px_var(--color-accent-soft)]"
                      : "border-border-strong bg-background"
                  }`}
                />
                <p className="text-sm font-medium text-text-muted tabular-nums md:pt-0.5">
                  {t(`experience.roles.${roleIndex}.period`)}
                </p>
                <div className="md:pl-10">
                  <h3 className="text-lg font-semibold tracking-[-0.01em]">
                    {t(`experience.roles.${roleIndex}.title`)}
                  </h3>
                  <p className="mb-1 text-[15px] font-semibold text-accent-primary">
                    {t(`experience.roles.${roleIndex}.company`)}
                  </p>
                  {tools.length > 0 ? (
                    <p className="mb-2 text-[13px] leading-5 text-text-muted">
                      {tools.join(" · ")}
                    </p>
                  ) : null}
                  <ul className="space-y-1.5">
                    {[0, 1, 2, 3].map((descIndex) => {
                      const desc = t(`experience.roles.${roleIndex}.description.${descIndex}`);
                      return desc && desc !== `experience.roles.${roleIndex}.description.${descIndex}` ? (
                        <li
                          key={descIndex}
                          className="flex items-start gap-2.5 text-[15px] leading-7 text-text-secondary"
                        >
                          <span
                            className="mt-[13px] h-1 w-1 flex-shrink-0 rounded-full bg-text-muted"
                            aria-hidden="true"
                          />
                          <span>{desc}</span>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default Experience;
