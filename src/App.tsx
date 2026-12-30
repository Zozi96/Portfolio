import { lazy, Suspense, useState, useEffect, useCallback } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { ServiceProvider } from "./shared/context/ServiceContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { SkipLink } from "./components/a11y/SkipLink";
import { setTranslations } from "./utils/translations";
import { content } from "./data/content";
import Navbar from "./components/layout/Navbar";
import SpoorStage from "./sections/SpoorStage";
import SpoorDecisions from "./sections/SpoorDecisions";
import HashForge from "./sections/HashForge";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Footer from "./components/layout/Footer";
import { usePreloadSection } from "./hooks/usePreloadSection";
import { useDocumentMeta } from "./hooks/useDocumentMeta";

const Contact = lazy(() => import("./sections/Contact"));
const Terminal = lazy(() =>
  import("./components/ui/Terminal").then((m) => ({ default: m.Terminal })),
);

setTranslations(content);

function AppContent() {
  const { t, locale } = useLanguage();
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hasOpenedTerminal, setHasOpenedTerminal] = useState(false);

  const openTerminal = useCallback(() => {
    setIsTerminalOpen(true);
    setHasOpenedTerminal(true);
  }, []);
  const closeTerminal = useCallback(() => setIsTerminalOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        setHasOpenedTerminal(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useDocumentMeta({
    title: t("seo.title"),
    description: t("seo.description"),
    keywords: t("seo.keywords"),
    author: t("seo.author"),
    ogTitle: t("seo.ogTitle"),
    ogDescription: t("seo.ogDescription"),
    ogType: "website",
    twitterCard: "summary_large_image",
    twitterTitle: t("seo.ogTitle"),
    twitterDescription: t("seo.ogDescription"),
    canonical:
      locale === "es"
        ? "https://zozi.dev/?lang=es"
        : "https://zozi.dev/",
  });

  const preloadContact = useCallback(() => import("./sections/Contact"), []);
  const contactRef = usePreloadSection<HTMLElement>(preloadContact);

  return (
    <>
      <SkipLink />
      <Navbar onTerminalOpen={openTerminal} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <SpoorStage />
        <SpoorDecisions />
        <HashForge />
        <Projects />
        <Experience />
        {/* The section exists before its chunk does, so #contact always resolves. */}
        <section id="contact" ref={contactRef} className="band night contact-band">
          <Suspense fallback={<div className="min-h-[44rem]" />}>
            <Contact />
          </Suspense>
        </section>
      </main>
      <Footer />

      {hasOpenedTerminal && (
        <Suspense fallback={null}>
          <Terminal isOpen={isTerminalOpen} onClose={closeTerminal} />
        </Suspense>
      )}
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <ServiceProvider>
            <AppContent />
          </ServiceProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
