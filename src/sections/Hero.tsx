import { ArrowRight, Download } from "lucide-react";
import { GitHubIcon } from "../components/ui/icons";
import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import { useLanguage } from "../context/LanguageContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { downloadCvFile } from "../lib/cvDownload";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

function AccentedTitle({ title, accent }: { title: string; accent: string }) {
  const index = accent ? title.indexOf(accent) : -1;
  if (index === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, index)}
      <em className="not-italic text-accent-primary underline decoration-accent-primary/40 decoration-[0.06em] underline-offset-[0.14em] [text-decoration-skip-ink:none]">
        {accent}
      </em>
      {title.slice(index + accent.length)}
    </>
  );
}

export function Hero() {
  const { t, locale } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleScrollToProjects = useCallback(() => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleDownloadCV = () => {
    setIsDownloading(true);
    try {
      downloadCvFile(locale);
    } finally {
      window.setTimeout(() => setIsDownloading(false), 500);
    }
  };

  const availabilityRows = [
    {
      label: t("hero.card.statusLabel"),
      value: (
        <span className="inline-flex items-center gap-1.5 font-semibold text-success">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          {t("hero.card.statusValue")}
        </span>
      ),
    },
    { label: t("hero.card.roleLabel"), value: t("hero.card.roleValue") },
    { label: t("hero.card.locationLabel"), value: t("hero.card.locationValue") },
    {
      label: t("hero.card.emailLabel"),
      value: (
        <a
          href={`mailto:${t("footer.email")}`}
          className="focus-ring rounded-md break-all underline decoration-transparent underline-offset-2 transition-colors hover:text-accent-primary hover:decoration-accent-primary"
        >
          {t("footer.email")}
        </a>
      ),
    },
  ];

  const stats: Array<{ value: string; label: string }> = [
    { value: "5+", label: t("hero.stats.years") },
    { value: "12+", label: t("hero.stats.projects") },
    { value: "4", label: t("hero.stats.industries") },
  ];

  return (
    <Section id="home" className="relative pt-16 pb-20 md:pt-28 md:pb-24">
      <motion.div
        variants={prefersReduced ? undefined : containerVariants}
        initial={prefersReduced ? false : "hidden"}
        animate="visible"
        className="grid items-center gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-20"
      >
        <div>
          <motion.span
            variants={prefersReduced ? undefined : itemVariants}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-[13px] font-semibold tracking-[0.02em] text-text-secondary backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            {t("hero.badge")}
          </motion.span>

          <motion.h1
            variants={prefersReduced ? undefined : itemVariants}
            className="mb-7 max-w-3xl text-[clamp(44px,6.2vw,74px)] font-bold leading-[1.02] tracking-[-0.04em]"
          >
            <AccentedTitle title={t("hero.title")} accent={t("hero.titleAccent")} />
          </motion.h1>

          <motion.p
            variants={prefersReduced ? undefined : itemVariants}
            className="mb-10 max-w-[540px] text-lg leading-8 text-text-secondary"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            variants={prefersReduced ? undefined : itemVariants}
            className="flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Button variant="primary" onClick={handleScrollToProjects}>
              {t("hero.cta1")}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="secondary" href="https://github.com/Zozi96">
              <GitHubIcon className="h-4 w-4" />
              {t("hero.cta2")}
            </Button>
          </motion.div>

          <motion.dl
            variants={prefersReduced ? undefined : itemVariants}
            className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-7"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 mt-1.5 text-[12.5px] font-medium leading-snug text-text-muted">
                  {stat.label}
                </dt>
                <dd className="order-1 font-heading text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.03em] text-text-primary tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.aside
          variants={prefersReduced ? undefined : itemVariants}
          className="relative rounded-[18px] border border-border bg-surface-raised p-8 shadow-raised"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent-primary/60 to-transparent"
          />
          <p className="mb-5 text-[12px] font-bold uppercase tracking-[0.14em] text-text-muted">
            {t("hero.card.title")}
          </p>
          <dl>
            {availabilityRows.map((row, index) => (
              <div
                key={row.label}
                className={`flex items-center justify-between gap-3 py-3 text-[14.5px] ${
                  index === 0 ? "" : "border-t border-border"
                }`}
              >
                <dt className="text-text-secondary">{row.label}</dt>
                <dd className="text-right font-semibold text-text-primary">{row.value}</dd>
              </div>
            ))}
          </dl>
          <Button
            variant="primary"
            className="mt-6 w-full"
            onClick={handleDownloadCV}
            disabled={isDownloading}
          >
            {isDownloading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {t("hero.card.downloadCv")}
          </Button>
        </motion.aside>
      </motion.div>
    </Section>
  );
}

export default Hero;
