import { SectionHead } from "../components/ui/SectionHead";
import { useLanguage } from "../context/LanguageContext";
import { content } from "../data/content";

/** What Spoor left behind, each entry with its reason and its replacement. */
export function SpoorDecisions() {
  const { locale } = useLanguage();
  const { spoor } = content[locale];

  return (
    <section id="spoor-decisions" className="band">
      <div className="wrap">
        <SectionHead title={spoor.droppedTitle} intro={spoor.droppedIntro} />
        <div className="decisions">
          <ul>
            {spoor.dropped.map(({ what, why, instead }) => (
              <li key={what}>
                <h3>
                  <s>{what}</s>
                </h3>
                <p>{why}</p>
                <p className="decision-instead">{instead}</p>
              </li>
            ))}
          </ul>
          <figure>
            <a href="https://getspoor.dev/" target="_blank" rel="noopener noreferrer">
              <img
                src="/images/getspoor.webp"
                srcSet="/images/getspoor-800.webp 800w, /images/getspoor.webp 1600w"
                sizes="(min-width: 64rem) 46vw, 92vw"
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
                alt={spoor.shotAlt}
              />
            </a>
            <figcaption>{spoor.facts}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default SpoorDecisions;
