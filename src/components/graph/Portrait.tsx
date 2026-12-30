import { useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";
import { dots } from "./spoor";

/** The dot portrait. It gathers when it comes into view and yields to the pointer. */
export function Portrait({ label }: { label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const scene = new PortraitScene(canvas, dots, still);
    const resize = new ResizeObserver(() => scene.resize());
    resize.observe(canvas);
    const arrival = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        arrival.disconnect();
        scene.gather();
      },
      { threshold: 0.35 },
    );
    arrival.observe(canvas);
    return () => {
      resize.disconnect();
      arrival.disconnect();
      scene.destroy();
    };
  }, [still]);

  return <canvas ref={canvasRef} className="portrait" role="img" aria-label={label} />;
}
