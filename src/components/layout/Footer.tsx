import { ArrowUpRight, FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";
import { useLanguage } from "../../context/LanguageContext";
import { getStyledCvFile } from "../../lib/cvDownload";

export function Footer() {
  const { t, locale } = useLanguage();
  const currentYear = new Date().getFullYear();
  const styledCv = getStyledCvFile(locale);

  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* Closing statement */}
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-20 lg:px-12 xl:px-16">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-accent-primary">
          {t("footer.contact")}
        </p>
        <a
          href={`mailto:${t("footer.email")}`}
          className="focus-ring mt-4 inline-block rounded-md font-heading text-[clamp(26px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em] text-text-primary transition-colors hover:text-accent-primary"
        >
          {t("footer.email")}
          <ArrowUpRight
            className="mb-2 ml-2 inline h-[0.6em] w-[0.6em] text-accent-primary"
            aria-hidden="true"
          />
        </a>
        <p className="mt-5 max-w-xl text-[15px] leading-7 text-text-secondary">
          {t("footer.description")}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`https://${t("footer.github")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-[10px] border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-accent-primary"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={`https://${t("footer.linkedin")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-[10px] border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-accent-primary"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={styledCv.href}
            download={styledCv.filename}
            className="focus-ring inline-flex items-center gap-2 rounded-[10px] border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-accent-primary"
          >
            <FileText className="h-4 w-4" />
            {t("footer.illustratedCv")}
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-text-muted md:flex-row md:items-center md:justify-between md:px-8 lg:px-12 xl:px-16">
          <p>
            © {currentYear} Zozimo Fernández · {t("footer.rights")}
          </p>
          <p className="hidden md:block">{t("hero.terminalHint")}</p>
          <p className="max-w-sm md:text-right">{t("footer.signature")}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
