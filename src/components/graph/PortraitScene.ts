import { lens, type Dots } from "./model";
import { TONES } from "./palette";

const FULL_CIRCLE = Math.PI * 2;
const GATHER_SECONDS = 1.5;

/** The dot portrait on its own: it gathers once, then only reacts to the pointer. */
export class PortraitScene {
  private readonly canvas: HTMLCanvasElement;
  private readonly dots: Dots;
  private readonly still: boolean;
  private readonly ctx: CanvasRenderingContext2D;
  private size = 0;
  private ratio = 1;
  private request = 0;
  private lastTime = 0;
  private gathered: number;
  private gathering = false;
  private push = 0;
  private pointer: { x: number; y: number } | null = null;
  private pushAt = { x: 0, y: 0 };

  constructor(canvas: HTMLCanvasElement, dots: Dots, still: boolean) {
    this.canvas = canvas;
    this.dots = dots;
    this.still = still;
    this.ctx = canvas.getContext("2d")!;
    this.gathered = still ? 1 : 0;
    canvas.addEventListener("pointermove", this.onMove);
    canvas.addEventListener("pointerleave", this.onLeave);
    this.resize();
  }

  destroy() {
    cancelAnimationFrame(this.request);
    this.canvas.removeEventListener("pointermove", this.onMove);
    this.canvas.removeEventListener("pointerleave", this.onLeave);
  }

  resize() {
    this.ratio = Math.min(2, window.devicePixelRatio || 1);
    this.size = this.canvas.clientWidth;
    this.canvas.width = Math.round(this.size * this.ratio);
    this.canvas.height = Math.round(this.size * this.ratio);
    this.invalidate();
  }

  gather() {
    this.gathering = true;
    this.invalidate();
  }

  private readonly onMove = (event: PointerEvent) => {
    if (this.still) return;
    const box = this.canvas.getBoundingClientRect();
    this.pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    this.pushAt = this.pointer;
    this.invalidate();
  };

  private readonly onLeave = () => {
    this.pointer = null;
    this.invalidate();
  };

  private invalidate() {
    if (!this.request) this.request = requestAnimationFrame(this.tick);
  }

  private readonly tick = (time: number) => {
    this.request = 0;
    const seconds = Math.min(0.05, (time - this.lastTime) / 1000 || 0.016);
    this.lastTime = time;
    if (this.gathering) this.gathered = Math.min(1, this.gathered + seconds / GATHER_SECONDS);
    this.push += ((this.pointer ? 1 : 0) - this.push) * Math.min(1, seconds * 9);
    this.draw();
    if ((this.gathering && this.gathered < 1) || (!this.pointer && this.push > 0.01)) {
      this.invalidate();
    } else if (this.pointer && this.push < 0.98) {
      this.invalidate();
    }
  };

  private draw() {
    const { ctx, dots, size, gathered, push, pushAt } = this;
    const reach = size * 0.2;
    ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    ctx.clearRect(0, 0, size, size);

    TONES.forEach((tone, t) => {
      ctx.fillStyle = tone;
      ctx.beginPath();
      for (let i = 0; i < dots.count; i++) {
        if (dots.tone[i] !== t) continue;
        const lag = ((i * 2654435761) % 4294967296) / 4294967296;
        const at = Math.min(1, Math.max(0, gathered * 1.7 - lag * 0.7));
        const e = 1 - (1 - at) ** 3;
        if (e <= 0) continue;
        const spread = 1 + (1 - e) * (0.6 + lag);
        let x = (0.5 + dots.x[i] * spread) * size;
        let y = (0.5 + dots.y[i] * spread) * size;
        const swell = lens(Math.hypot(x - pushAt.x, y - pushAt.y), reach) * push;
        x += (x - pushAt.x) * swell;
        y += (y - pushAt.y) * swell;
        const r = dots.r[i] * size * e * (1 + swell);
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, FULL_CIRCLE);
      }
      ctx.fill();
    });
  }
}
