import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface SpotlightCardProps {
  className?: string;
  children: ReactNode;
}

/**
 * Card with a cursor-tracking spotlight: a soft accent glow inside the
 * surface plus a border that illuminates near the pointer. Both layers read
 * --spot-x / --spot-y / --spot-opacity, set imperatively on pointer events.
 * The glow never lives in React `style`, so re-renders can't reset it.
 * Disabled for reduced-motion users and on touch (pointermove already skips
 * touch; pointerenter is gated on fine-pointer capability instead).
 */
export function SpotlightCard({ className = "", children }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const last = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  // Initialise the spotlight vars once, outside React's render cycle.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
    el.style.setProperty("--spot-x", "50%");
    el.style.setProperty("--spot-y", "50%");
  }, []);

  // Cancel any pending frame on unmount.
  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  const canSpotlight = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) =>
      !prefersReduced &&
      event.pointerType !== "touch" &&
      window.matchMedia("(hover: hover)").matches,
    [prefersReduced],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!canSpotlight(event)) return;
      const el = ref.current;
      if (!el) return;

      // Keep the freshest coords; the pending frame picks them up.
      last.current = { x: event.clientX, y: event.clientY };
      if (frame.current !== null) return;

      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${last.current.x - rect.left}px`);
        el.style.setProperty("--spot-y", `${last.current.y - rect.top}px`);
      });
    },
    [canSpotlight],
  );

  const handlePointerEnter = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el || !canSpotlight(event)) return;
      el.style.setProperty("--spot-opacity", "1");
    },
    [canSpotlight],
  );

  const handlePointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
    el.style.setProperty("--spot-opacity", "0");
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`group/spot relative overflow-hidden rounded-card border border-border bg-surface shadow-card transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-raised ${className}`}
    >
      {/* Inner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500"
        style={{
          opacity: "var(--spot-opacity)",
          background:
            "radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--color-glow), transparent 70%)",
        }}
      />
      {/* Border illumination: the border itself only shows near the cursor.
          `mask` (standard) + WebkitMask cover Firefox + Chromium/WebKit. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500"
        style={{
          opacity: "var(--spot-opacity)",
          padding: 1,
          background:
            "radial-gradient(220px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--color-accent-primary), transparent 70%)",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
