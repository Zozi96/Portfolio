import { FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";
import { useLanguage } from "../../context/LanguageContext";
import { getStyledCvFile } from "../../lib/cvDownload";

export function Footer() {
  const { t, locale } = useLanguage();
  const styledCv = getStyledCvFile(locale);

  return (
    <footer className="site-footer night">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div>
            <p className="font-heading text-2xl font-extrabold tracking-tight text-(--ink)">
              Zozimo Fernández
            </p>
            <p className="mt-2 max-w-[46ch]">{t("footer.description")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://${t("footer.github")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href={`https://${t("footer.linkedin")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a href={styledCv.href} download={styledCv.filename} className="button button-secondary">
              <FileText aria-hidden="true" />
              {t("footer.illustratedCv")}
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-(--line) pt-6 text-[0.9375rem]">
          <p>
            © {new Date().getFullYear()} Zozimo Fernández. {t("footer.rights")}.
          </p>
          <p className="max-md:hidden">{t("hero.terminalHint")}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
