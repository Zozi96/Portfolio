import { useEffect, useRef, useState } from "react";
import { Download, Pause, Play } from "lucide-react";
import type { GraphScene } from "../components/graph/GraphScene";
import { FunctionSearch } from "../components/graph/FunctionSearch";
import { GitHubIcon } from "../components/ui/icons";
import { useLanguage } from "../context/LanguageContext";
import { content } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { getCvFile } from "../lib/cvDownload";

/** How long the portrait holds before it dissolves into the graph. */
const PORTRAIT_MS = 2200;

/**
 * The introduction and Spoor share one canvas. Scrolling from the first to the
 * second sorts the call graph into modules.
 */
export function SpoorStage() {
  const { locale } = useLanguage();
  const { hero, spoor } = content[locale];
  const still = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<GraphScene | null>(null);
  const introRef = useRef(0);
  const [ready, setReady] = useState(false);
  const [face, setFace] = useState(!still);
  const [paused, setPaused] = useState(false);

  const showFace = (shown: boolean) => {
    window.clearTimeout(introRef.current);
    setFace(shown);
    sceneRef.current?.setFace(shown);
  };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const stage = stageRef.current!;
    let cancelled = false;
    let cleanUp = () => {};

    const scrolled = () => -stage.getBoundingClientRect().top / (window.innerHeight * 0.9);

    void Promise.all([
      import("../components/graph/GraphScene"),
      import("../components/graph/spoor"),
    ]).then(([{ GraphScene }, { graph, dots, moduleNames }]) => {
      if (cancelled) return;
      const startWithFace = !still && scrolled() < 0.2;
      const scene = new GraphScene(canvas, { graph, dots, moduleNames, still, startWithFace });
      sceneRef.current = scene;
      setFace(startWithFace);
      setReady(true);

      const hideFace = () => {
        window.clearTimeout(introRef.current);
        setFace(false);
        scene.setFace(false);
      };
      if (startWithFace) introRef.current = window.setTimeout(hideFace, PORTRAIT_MS);

      const onScroll = () => {
        const amount = scrolled();
        scene.setSorted(amount);
        if (amount > 0.3) hideFace();
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });

      const resize = new ResizeObserver(() => scene.resize());
      resize.observe(canvas);
      const visibility = new IntersectionObserver(([entry]) =>
        scene.setVisible(entry.isIntersecting),
      );
      visibility.observe(canvas);

      cleanUp = () => {
        window.clearTimeout(introRef.current);
        window.removeEventListener("scroll", onScroll);
        resize.disconnect();
        visibility.disconnect();
        scene.destroy();
        sceneRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      cleanUp();
    };
  }, [still]);

  useEffect(() => {
    sceneRef.current?.setPaused(paused);
  }, [paused, ready]);

  const cv = getCvFile(locale);

  return (
    <div ref={stageRef} className="stage night">
      <div className="stage-view">
        <canvas
          ref={canvasRef}
          className={`stage-canvas ${ready ? "is-ready" : ""} ${face ? "is-face" : ""}`}
          role="img"
          aria-label={face ? hero.faceLabel : hero.codeLabel}
        />
      </div>

      <div className="stage-text">
        <section id="home" className="stage-screen">
          <div className="wrap">
            <div className="stage-copy">
              <h1>{hero.name}</h1>
              <p className="stage-role">{hero.card.roleValue}</p>
              <p className="stage-lead">{hero.lead}</p>
              <div className="actions">
                <a href="#spoor" className="button button-primary">
                  {hero.cta1}
                </a>
                <a href={cv.href} download={cv.filename} className="button button-secondary">
                  <Download aria-hidden="true" />
                  {hero.cta3}
                </a>
              </div>
              <div className="stage-caption">
                <p>{face ? hero.faceCaption : hero.codeCaption}</p>
                <div className="flex items-center gap-1">
                  <button type="button" className="link-button" onClick={() => showFace(!face)}>
                    {face ? hero.showCode : hero.showFace}
                  </button>
                  {!still && (
                    <button
                      type="button"
                      className="tool-button"
                      aria-label={paused ? hero.play : hero.pause}
                      title={paused ? hero.play : hero.pause}
                      onClick={() => setPaused(!paused)}
                    >
                      {paused ? (
                        <Play className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Pause className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="spoor" className="stage-screen">
          <div className="wrap">
            <div className="stage-copy">
              <h2>{spoor.title}</h2>
              <p className="stage-lead">{spoor.body}</p>
              <FunctionSearch copy={spoor} onHits={(ids) => sceneRef.current?.setHits(ids)} />
              <div className="actions">
                <a
                  href="https://getspoor.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  {spoor.site}
                </a>
                <a
                  href="https://github.com/Zozi96/spoor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  <GitHubIcon />
                  {spoor.source}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SpoorStage;
