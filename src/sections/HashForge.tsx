import { useState } from "react";
import { GitHubIcon } from "../components/ui/icons";
import { Button } from "../components/ui/Button";
import { HashDemo } from "../components/ui/HashDemo";
import { useLanguage } from "../context/LanguageContext";
import { content } from "../data/content";
import { useProjectStats } from "../hooks/useProjectStats";

/** Web Crypto only exists on secure origins (https or localhost). */
const canHash = typeof crypto !== "undefined" && "subtle" in crypto;

export function HashForge() {
  const { locale } = useLanguage();
  const { title, items, demo } = content[locale].personalProjects;
  const project = items.find(({ liveStats }) => liveStats?.pypi === "hash-forge")!;
  const { pypi, github } = project.liveStats!;
  const stats = useProjectStats(pypi, github);
  const [copied, setCopied] = useState(false);
  const install = `pip install ${pypi}`;

  const copyInstall = async () => {
    await navigator.clipboard.writeText(install);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const facts = [
    stats.pypiVersion && `v${stats.pypiVersion}`,
    stats.githubStars !== null && stats.githubStars > 0 && `★ ${stats.githubStars}`,
  ].filter(Boolean);

  return (
    <section id="hash-forge" className="band">
      <div className="wrap forge">
        <div>
          <h2>{title}</h2>
          <p className="mt-6 max-w-[48ch]">{project.description}</p>
          <div className="code-line mt-7 max-w-md">
            <code>{install}</code>
            <button type="button" className="chip" onClick={copyInstall}>
              <span aria-live="polite">{copied ? demo.copied : demo.copy}</span>
            </button>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button variant="secondary" href={`https://github.com/${github}`}>
              <GitHubIcon />
              GitHub
            </Button>
            {facts.length > 0 && <p className="font-semibold text-(--ink)">{facts.join("   ")}</p>}
          </div>
        </div>
        {canHash && <HashDemo />}
      </div>
    </section>
  );
}

export default HashForge;
