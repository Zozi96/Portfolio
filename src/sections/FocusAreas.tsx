import { Server, Database, Zap } from "lucide-react";
import { Section, SectionHeader, Reveal } from "../components/ui/Section";
import { SpotlightCard } from "../components/ui/SpotlightCard";
import { useLanguage } from "../context/LanguageContext";

const icons = [Server, Database, Zap];

export function FocusAreas() {
  const { t } = useLanguage();

  return (
    <Section id="focus">
      <SectionHeader
        eyebrow={t("sectionLabels.focus")}
        title={t("focus.title")}
        intro={t("focus.intro")}
      />

      {/* Broken grid: the first area owns the full left half on desktop,
          the other two stack beside it — no three identical columns. */}
      <div className="grid gap-6 lg:grid-cols-2">
        {[0, 1, 2].map((index) => {
          const Icon = icons[index];
          const featured = index === 0;

          return (
            <Reveal
              key={index}
              delay={Math.min(index * 0.08, 0.24)}
              className={featured ? "h-full lg:row-span-2" : "h-full"}
            >
              <SpotlightCard
                className={featured ? "h-full bg-surface-raised p-9 md:p-11" : "h-full p-7"}
              >
                <div className="flex h-full flex-col">
                  <span
                    className={`mb-6 inline-flex w-fit rounded-[12px] bg-accent-soft text-accent-primary ${
                      featured ? "p-3.5" : "p-3"
                    }`}
                  >
                    <Icon className={featured ? "h-6 w-6" : "h-5 w-5"} />
                  </span>
                  <h3
                    className={
                      featured
                        ? "max-w-md text-2xl font-semibold leading-snug tracking-[-0.015em] md:text-[28px]"
                        : "text-xl font-semibold tracking-[-0.01em]"
                    }
                  >
                    {t(`focus.areas.${index}.title`)}
                  </h3>
                  <p
                    className={`mt-3 leading-7 text-text-secondary ${
                      featured ? "max-w-md text-[16px]" : "text-[15px]"
                    }`}
                  >
                    {t(`focus.areas.${index}.description`)}
                  </p>
                  {featured && (
                    <span
                      aria-hidden="true"
                      className="mt-auto hidden pt-8 text-accent-primary/25 lg:block"
                    >
                      <svg width="120" height="32" viewBox="0 0 120 32" fill="none">
                        <path
                          d="M2 22C22 8 42 28 62 14C82 2 100 20 118 8"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default FocusAreas;
