import { assignDots, lens, type Circle, type Dots, type Graph } from "./model";
import { CREAM, HUES, LABEL, NIGHT, TONES } from "./palette";

const FULL_CIRCLE = Math.PI * 2;
const FACE_SECONDS = 1.7;
const PULSES = 18;
const HIT_RADIUS = 14;
/** The header floats over the top of the canvas (4.5rem in site.css). */
const HEADER = 72;
/** How far the cloud reaches past its radius: outliers, perspective and dot size. */
const CLOUD_REACH = 1.15;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
/** Stable pseudo-random number in [0, 1) for an index. */
const noise = (index: number) => ((index * 2654435761) % 4294967296) / 4294967296;

interface SceneOptions {
  graph: Graph;
  moduleNames: string[];
  dots: Dots;
  /** Reduced motion: nothing moves by itself and changes land at once. */
  still: boolean;
  startWithFace: boolean;
}

interface Frame {
  small: boolean;
  /** Centre and radius of the cloud. */
  cloud: Circle;
  /** Maps packed module coordinates to the canvas. */
  cluster: { x: number; y: number; scale: number };
  /** Centre and side of the portrait. */
  face: { x: number; y: number; size: number };
}

/**
 * One canvas, three states: a portrait made of dots, Spoor's call graph as a
 * cloud, and the same functions sorted by module.
 */
export class GraphScene {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly graph: Graph;
  private readonly moduleNames: string[];
  private readonly dots: Dots;
  private readonly dotTarget: Uint16Array;
  private readonly callers: number[];
  private readonly extent: { left: number; right: number; top: number; bottom: number };
  private readonly still: boolean;
  private readonly pulses = Array.from({ length: PULSES }, () => ({ from: 0, to: 0, at: 1 }));
  private readonly x: Float32Array;
  private readonly y: Float32Array;
  private readonly z: Float32Array;

  private width = 0;
  private height = 0;
  private ratio = 1;
  private frame!: Frame;
  private request = 0;
  private lastTime = 0;
  private visible = true;
  private paused = false;

  private face: number;
  private faceTarget: number;
  private sorted = 0;
  private yaw = 0.4;
  private pitch = -0.18;
  private spin = 0;
  private pointer: { x: number; y: number } | null = null;
  private drag: { x: number; y: number } | null = null;
  private push = 0;
  private pushAt = { x: 0, y: 0 };
  private hits: Set<number> | null = null;
  private dim = 0;

  constructor(
    canvas: HTMLCanvasElement,
    { graph, moduleNames, dots, still, startWithFace }: SceneOptions,
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.graph = graph;
    this.moduleNames = moduleNames;
    this.dots = dots;
    this.dotTarget = assignDots(dots, graph.positions, graph.count);
    this.callers = graph.callees.flatMap((callees, id) => (callees.length ? [id] : []));
    this.still = still;
    this.face = startWithFace ? 1 : 0;
    this.faceTarget = this.face;
    this.x = new Float32Array(graph.count);
    this.y = new Float32Array(graph.count);
    this.z = new Float32Array(graph.count);
    this.extent = {
      left: Math.min(...graph.clusters.map((c) => c.x - c.r)),
      right: Math.max(...graph.clusters.map((c) => c.x + c.r)),
      top: Math.min(...graph.clusters.map((c) => c.y - c.r)),
      bottom: Math.max(...graph.clusters.map((c) => c.y + c.r)),
    };

    canvas.addEventListener("pointermove", this.onMove);
    canvas.addEventListener("pointerdown", this.onDown);
    canvas.addEventListener("pointerleave", this.onLeave);
    window.addEventListener("pointerup", this.onUp);
    window.addEventListener("pointercancel", this.onUp);
    this.resize();
  }

  destroy() {
    cancelAnimationFrame(this.request);
    this.canvas.removeEventListener("pointermove", this.onMove);
    this.canvas.removeEventListener("pointerdown", this.onDown);
    this.canvas.removeEventListener("pointerleave", this.onLeave);
    window.removeEventListener("pointerup", this.onUp);
    window.removeEventListener("pointercancel", this.onUp);
  }

  resize() {
    this.ratio = Math.min(2, window.devicePixelRatio || 1);
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.canvas.width = Math.round(this.width * this.ratio);
    this.canvas.height = Math.round(this.height * this.ratio);
    this.frame = this.measure();
    this.invalidate();
  }

  setVisible(visible: boolean) {
    this.visible = visible;
    if (visible) this.invalidate();
  }

  setPaused(paused: boolean) {
    this.paused = paused;
    this.invalidate();
  }

  setFace(shown: boolean) {
    this.faceTarget = shown ? 1 : 0;
    if (this.still) this.face = this.faceTarget;
    this.invalidate();
  }

  /** 0 is the cloud, 1 is sorted by module. */
  setSorted(amount: number) {
    this.sorted = smooth(clamp(this.still ? Math.round(amount) : amount));
    this.invalidate();
  }

  setHits(ids: number[] | null) {
    this.hits = ids && new Set(ids);
    if (this.still) this.dim = ids ? 1 : 0;
    this.invalidate();
  }

  private measure(): Frame {
    const { width: w, height: h, extent } = this;
    const small = w < 900;
    // Phones leave less than half the screen to the drawing; tablets, more.
    const share = w < 600 ? 0.44 : 0.54;
    const boxWidth = small ? w - 24 : Math.min(w * 0.47, 860);
    // The strip between the header and the text; module names hang below it.
    const strip = Math.max(0, h * (share + 0.015) - HEADER);
    const boxHeight = small ? Math.max(0, strip - 24) : h * 0.84;
    const scale = Math.min(
      boxWidth / (extent.right - extent.left),
      boxHeight / (extent.bottom - extent.top),
    );
    const clusterX = small ? w / 2 : w * 0.735;
    const clusterY = small ? HEADER + strip / 2 : h / 2;
    const faceSize = small ? Math.min(w * 0.88, h * (share - 0.07)) : Math.min(w * 0.5, h * 0.96);

    return {
      small,
      cloud: small
        ? { x: w / 2, y: clusterY, r: Math.min(w * 0.42, strip / 2 / CLOUD_REACH) }
        : { x: w * 0.735, y: h * 0.49, r: Math.min(w * 0.25, h * 0.43) },
      cluster: {
        x: clusterX - ((extent.left + extent.right) / 2) * scale,
        y: clusterY - ((extent.top + extent.bottom) / 2) * scale,
        scale,
      },
      face: small
        ? { x: w / 2, y: h * (share + 0.015) - faceSize / 2, size: faceSize }
        : { x: w * 0.735, y: h - faceSize / 2, size: faceSize },
    };
  }

  private readonly onMove = (event: PointerEvent) => {
    const box = this.canvas.getBoundingClientRect();
    const point = { x: event.clientX - box.left, y: event.clientY - box.top };
    if (this.drag) {
      this.spin = (point.x - this.drag.x) * 0.005;
      this.yaw += this.spin;
      this.pitch = clamp(this.pitch + (point.y - this.drag.y) * 0.003, -0.9, 0.9);
      this.drag = point;
    }
    this.pointer = point;
    this.invalidate();
  };

  private readonly onDown = (event: PointerEvent) => {
    this.onMove(event);
    if (this.face > 0.5) return;
    this.drag = this.pointer;
    this.canvas.setPointerCapture(event.pointerId);
  };

  private readonly onUp = () => {
    this.drag = null;
  };

  private readonly onLeave = () => {
    this.pointer = null;
    this.invalidate();
  };

  private invalidate() {
    if (!this.visible || this.request) return;
    this.request = requestAnimationFrame(this.tick);
  }

  private readonly tick = (time: number) => {
    this.request = 0;
    const seconds = Math.min(0.05, (time - this.lastTime) / 1000 || 0.016);
    this.lastTime = time;
    this.advance(seconds);
    this.project();
    this.draw();
    if (!this.still) this.invalidate();
  };

  private advance(seconds: number) {
    const step = seconds / FACE_SECONDS;
    this.face += clamp(this.faceTarget - this.face, -step, step);

    const pushing = this.pointer !== null && !this.still;
    this.push += ((pushing ? 1 : 0) - this.push) * Math.min(1, seconds * 9);
    if (this.pointer) this.pushAt = this.pointer;

    if (!this.still) this.dim += ((this.hits ? 1 : 0) - this.dim) * Math.min(1, seconds * 8);

    if (!this.drag) {
      this.yaw += this.spin;
      this.spin *= 0.95;
      if (!this.still && !this.paused) this.yaw += seconds * 0.1;
    }
    if (!this.still && !this.paused) this.movePulses(seconds);
  }

  /** Pulses follow real calls from one function into the next. */
  private movePulses(seconds: number) {
    const { callees } = this.graph;
    for (const pulse of this.pulses) {
      pulse.at += seconds * 1.35;
      if (pulse.at < 1) continue;
      const next = callees[pulse.to];
      if (next.length && Math.random() < 0.85) {
        pulse.from = pulse.to;
      } else {
        pulse.from = this.callers[Math.floor(Math.random() * this.callers.length)];
      }
      const options = callees[pulse.from];
      pulse.to = options[Math.floor(Math.random() * options.length)];
      pulse.at = 0;
    }
  }

  private project() {
    const { graph, frame, sorted } = this;
    const { cloud, cluster } = frame;
    const cosYaw = Math.cos(this.yaw);
    const sinYaw = Math.sin(this.yaw);
    const cosPitch = Math.cos(this.pitch);
    const sinPitch = Math.sin(this.pitch);

    for (let i = 0; i < graph.count; i++) {
      const at = i * 3;
      const rotate = (px: number, py: number, pz: number): [number, number, number] => {
        const rx = px * cosYaw + pz * sinYaw;
        const rz = pz * cosYaw - px * sinYaw;
        return [rx, py * cosPitch - rz * sinPitch, rz * cosPitch + py * sinPitch];
      };

      const [cx, cy, cz] = rotate(
        graph.positions[at] / 1000,
        graph.positions[at + 1] / 1000,
        graph.positions[at + 2] / 1000,
      );
      const near = cloud.r / (1 - cz * 0.28);
      const [mx, my, mz] = rotate(graph.local[at], graph.local[at + 1], graph.local[at + 2]);
      const home = graph.clusters[graph.module[i]];

      const cloudX = cloud.x + cx * near;
      const cloudY = cloud.y + cy * near;
      const moduleX = cluster.x + (home.x + mx * home.r) * cluster.scale;
      const moduleY = cluster.y + (home.y + my * home.r) * cluster.scale;
      this.x[i] = cloudX + (moduleX - cloudX) * sorted;
      this.y[i] = cloudY + (moduleY - cloudY) * sorted;
      this.z[i] = cz + (mz - cz) * sorted;
    }
  }

  private draw() {
    const { ctx } = this;
    ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    const code = 1 - smooth(clamp(this.face * 1.4));
    if (code > 0) this.drawGraph(code);
    if (this.face > 0) this.drawFace();
    ctx.globalAlpha = 1;
  }

  private nodeRadius(i: number) {
    const depth = 1 + this.z[i] * 0.28;
    return (1.3 + Math.sqrt(this.graph.neighbours[i].length) * 0.75) * depth;
  }

  private circle(x: number, y: number, r: number) {
    this.ctx.moveTo(x + r, y);
    this.ctx.arc(x, y, r, 0, FULL_CIRCLE);
  }

  private drawGraph(code: number) {
    const { ctx, graph, x, y, z, hits, dim, sorted } = this;
    const { edges, module } = graph;

    ctx.lineWidth = 0.8;
    ctx.globalAlpha = (0.32 - 0.18 * sorted) * code * code * (1 - 0.75 * dim);
    HUES.forEach((hue, h) => {
      ctx.strokeStyle = hue;
      ctx.beginPath();
      for (let i = 0; i < edges.length; i += 2) {
        const from = edges[i];
        if (module[from] % HUES.length !== h) continue;
        ctx.moveTo(x[from], y[from]);
        ctx.lineTo(x[edges[i + 1]], y[edges[i + 1]]);
      }
      ctx.stroke();
    });

    for (let i = 0; i < graph.count; i++) {
      const lit = hits?.has(i) ?? false;
      ctx.globalAlpha = (0.45 + (0.55 * (z[i] + 1)) / 2) * code * (lit ? 1 : 1 - 0.8 * dim);
      ctx.fillStyle = HUES[module[i] % HUES.length];
      ctx.beginPath();
      this.circle(x[i], y[i], Math.max(0.1, this.nodeRadius(i) * code));
      ctx.fill();
    }

    if (!this.still) {
      ctx.fillStyle = "#fff";
      ctx.globalAlpha = 0.95 * code * (1 - 0.8 * dim);
      ctx.beginPath();
      for (const { from, to, at } of this.pulses) {
        this.circle(x[from] + (x[to] - x[from]) * at, y[from] + (y[to] - y[from]) * at, 2.1);
      }
      ctx.fill();
    }

    if (sorted > 0.5) this.drawModuleNames((sorted - 0.5) * 2 * code * (1 - 0.6 * dim));
    if (hits && dim > 0.05) this.drawHits(hits, dim * code);
    else if (code > 0.9) this.drawPointed();
  }

  private font(size: number) {
    this.ctx.font = `600 ${size}px "Red Hat Text", system-ui, sans-serif`;
  }

  private drawModuleNames(alpha: number) {
    const { ctx, frame, graph } = this;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = LABEL;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    this.font(frame.small ? 12 : 15);
    graph.clusters.forEach(({ x, y, r }, i) => {
      if (r * frame.cluster.scale < (frame.small ? 21 : 34)) return;
      ctx.fillText(
        this.moduleNames[i],
        frame.cluster.x + x * frame.cluster.scale,
        frame.cluster.y + (y + r) * frame.cluster.scale + (frame.small ? 13 : 18),
      );
    });
  }

  private highlight(ids: Iterable<number>, alpha: number) {
    const { ctx, graph, x, y } = this;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = CREAM;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (const id of ids) {
      for (const other of graph.neighbours[id]) {
        ctx.moveTo(x[id], y[id]);
        ctx.lineTo(x[other], y[other]);
      }
    }
    ctx.stroke();
  }

  private drawHits(hits: Set<number>, alpha: number) {
    const { ctx, x, y, frame, graph } = this;
    this.highlight(hits, alpha * (hits.size > 12 ? 0.25 : 0.6));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    for (const id of hits) this.circle(x[id], y[id], this.nodeRadius(id) + 2);
    ctx.fill();

    // Names go beside their dot, best connected first, wherever there is room.
    this.font(frame.small ? 12 : 14);
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.lineWidth = 5;
    ctx.lineJoin = "round";
    ctx.strokeStyle = NIGHT;
    const taken: number[][] = [];
    const ranked = [...hits].sort(
      (a, b) => graph.neighbours[b].length - graph.neighbours[a].length || a - b,
    );
    for (const id of ranked) {
      if (taken.length >= (frame.small ? 5 : 10)) break;
      const text = graph.labels[id];
      const w = ctx.measureText(text).width;
      const left = Math.min(x[id] + 11, this.width - w - 10);
      const line = [0, 20, -20]
        .map((shift) => y[id] + shift)
        .find((at) =>
          taken.every(([l, t, r]) => left > r + 8 || left + w < l - 8 || Math.abs(at - t) >= 20),
        );
      if (line === undefined) continue;
      taken.push([left, line, left + w]);
      ctx.strokeText(text, left, line);
      ctx.fillStyle = CREAM;
      ctx.fillText(text, left, line);
    }
  }

  private drawPointed() {
    const { ctx, graph, x, y, pointer } = this;
    if (!pointer || this.drag) return;
    let pointed = -1;
    let nearest = HIT_RADIUS ** 2;
    for (let i = 0; i < graph.count; i++) {
      const distance = (x[i] - pointer.x) ** 2 + (y[i] - pointer.y) ** 2;
      if (distance < nearest) {
        nearest = distance;
        pointed = i;
      }
    }
    if (pointed < 0) return;

    this.highlight([pointed], 1);
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    this.circle(x[pointed], y[pointed], 7);
    for (const other of graph.neighbours[pointed]) this.circle(x[other], y[other], 4);
    ctx.fill();

    this.font(14);
    const text = graph.labels[pointed];
    const w = ctx.measureText(text).width + 20;
    const left = clamp(x[pointed] - w / 2, 8, this.width - w - 8);
    const top = y[pointed] > 56 ? y[pointed] - 44 : y[pointed] + 16;
    ctx.beginPath();
    ctx.roundRect(left, top, w, 30, 6);
    ctx.fill();
    ctx.fillStyle = NIGHT;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, left + 10, top + 16);
  }

  private drawFace() {
    const { ctx, dots, dotTarget, frame, face, push, pushAt } = this;
    const { x: centreX, y: centreY, size } = frame.face;
    const reach = size * 0.2;

    ctx.globalAlpha = 1;
    TONES.forEach((tone, t) => {
      ctx.fillStyle = tone;
      ctx.beginPath();
      for (let i = 0; i < dots.count; i++) {
        if (dots.tone[i] !== t) continue;
        const lag = noise(i + 1);
        const e = smooth(clamp(face * 1.6 - lag * 0.6));
        if (e <= 0.01) continue;

        let px = centreX + dots.x[i] * size;
        let py = centreY + dots.y[i] * size;
        const swell = lens(Math.hypot(px - pushAt.x, py - pushAt.y), reach) * push * e;
        px += (px - pushAt.x) * swell;
        py += (py - pushAt.y) * swell;
        if (e < 1) {
          const node = dotTarget[i];
          const drift = Math.sin(e * Math.PI) * size * 0.09;
          px = this.x[node] + (px - this.x[node]) * e + Math.cos(lag * FULL_CIRCLE) * drift;
          py = this.y[node] + (py - this.y[node]) * e + Math.sin(lag * FULL_CIRCLE) * drift;
        }
        this.circle(px, py, dots.r[i] * size * (0.35 + 0.65 * e) * (1 + swell));
      }
      ctx.fill();
    });
  }
}
