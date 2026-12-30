import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, Terminal } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const navItems = ["spoor", "forge", "projects", "experience", "contact"] as const;

/** Section id of every nav item whose name differs from it. */
const sectionOf = (item: (typeof navItems)[number]) => (item === "forge" ? "hash-forge" : item);

/** Tracks which section currently owns the viewport. */
function useActiveSection(): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -58% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar({ onTerminalOpen }: { onTerminalOpen: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const active = useActiveSection();
  const inline = useMediaQuery("(min-width: 60rem)");
  const menuRef = useRef<HTMLUListElement>(null);

  const themeLabel = theme === "light" ? t("ui.toDark") : t("ui.toLight");

  return (
    <header className="site-header night">
      <div className="wrap site-header-row">
        <a href="#home" className="site-name">
          Zozimo Fernández
        </a>

        <nav aria-label={t("ui.primaryNav")} className="contents">
          {!inline && (
            <button
              type="button"
              className="tool-button order-last -mr-2"
              popoverTarget="site-menu"
              aria-label={t("nav.menu")}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          )}
          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            popover={inline ? undefined : "auto"}
          >
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${sectionOf(item)}`}
                  aria-current={active === sectionOf(item) ? "location" : undefined}
                  onClick={() => {
                    if (!inline) menuRef.current?.hidePopover();
                  }}
                >
                  {t(`nav.${item}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center">
          <button
            type="button"
            onClick={onTerminalOpen}
            className="tool-button tool-terminal"
            aria-label={t("ui.openTerminal")}
            title={`${t("ui.openTerminal")} (⌘K)`}
          >
            <Terminal className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "es" : "en")}
            className="tool-button"
            title={t("ui.switchLanguage")}
            lang={locale === "en" ? "es" : "en"}
          >
            {locale === "en" ? "ES" : "EN"}
            <span className="sr-only">: {t("ui.switchLanguage")}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="tool-button"
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Sun className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
