import { sampler, type Palette, type SceneName } from "./scenes";

/** Height over width of the light-blue triangle in the NYM logo. */
export const TILE_RATIO = 101 / 130;

export type Ground = "right" | "bottom" | "sparse" | "none";

export type FieldOptions = {
  scene: SceneName;
  palette: Palette;
  ground: Ground;
  /** Tile side in CSS pixels. */
  tile: number;
  /** Picture centre and size, as fractions of the field. */
  box: { x: number; y: number; w: number; h: number };
};

type Tile = {
  x: number;
  y: number;
  down: boolean;
  cx: number;
  cy: number;
  from: string | null;
  to: string | null;
  start: number;
  heat: number;
};

const FLIP_MS = 460;
const MASS = ["#16205E", "#16205E", "#1A2569", "#131B52"];
const PALE = ["#DCEFFA", "#EAF5FC", "#EAF5FC"];

const hash = (a: number, b: number, c = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return s - Math.floor(s);
};

export class TileEngine {
  private ctx: CanvasRenderingContext2D;
  private tiles: Tile[] = [];
  private rowHeight = 1;
  private w = 0;
  private h = 0;
  private frame = 0;
  private pointer: { x: number; y: number } | null = null;
  private lit = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private options: FieldOptions,
    private still: boolean,
  ) {
    this.ctx = canvas.getContext("2d")!;
  }

  /** `enter` plays the assembling animation; otherwise tiles appear in place. */
  resize(w: number, h: number, enter: boolean) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const side = this.options.tile;
    // Stretch rows very slightly so a whole number of them fills the height
    const rows = Math.max(1, Math.round(h / (side * TILE_RATIO)));
    const rowHeight = (this.rowHeight = h / rows);
    this.tiles = [];
    const cols = Math.ceil((w / side) * 2) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = -1; c < cols; c++) {
        const down = (r + c) % 2 === 0;
        const x = (c * side) / 2;
        const y = r * rowHeight;
        this.tiles.push({
          x,
          y,
          down,
          cx: x + side / 2,
          cy: y + rowHeight * (down ? 1 / 3 : 2 / 3),
          from: null,
          to: null,
          start: 0,
          heat: 0,
        });
      }
    }
    this.assign(enter, w, h);
  }

  update(options: FieldOptions) {
    const relayout = options.tile !== this.options.tile;
    this.options = options;
    if (relayout) this.resize(this.w, this.h, false);
    else this.assign(true, this.w * options.box.x, this.h * options.box.y);
  }

  setPointer(p: { x: number; y: number } | null) {
    if (this.still) return;
    this.pointer = p;
    if (p) this.wake();
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private groundColour(t: Tile, seed: number): string | null {
    const { ground, tile } = this.options;
    if (ground === "none") return null;
    const n = hash(Math.round(t.cx), Math.round(t.cy));
    if (ground === "sparse") {
      return hash(t.cx, t.cy, seed) > 0.86 ? PALE[Math.floor(n * PALE.length)] : null;
    }
    const along = ground === "right" ? t.cy : t.cx;
    const across = ground === "right" ? t.cx : t.cy;
    const extent = ground === "right" ? this.w : this.h;
    const step = Math.floor(along / (tile * 1.7));
    const base = ground === "right" ? 0.5 : 0.1;
    const edge =
      extent * base +
      (hash(step, seed) - 0.3) * tile * 4.2 +
      (hash(Math.floor(step / 3), seed + 5) - 0.4) * tile * 4;
    const past = across - edge;
    if (past > 0) {
      // A few holes just inside the edge
      if (past < tile * 1.6 && hash(t.cx, t.cy, seed) > 0.84) return null;
      return MASS[Math.floor(n * MASS.length)];
    }
    // Loose tiles, kept clear of the headline
    if (ground === "right" && t.x < extent * 0.485) return null;
    if (past > -tile * 3 && hash(t.cx, t.cy, seed + 1) > 0.9) {
      return n > 0.6 ? "#03A9F5" : MASS[0];
    }
    return null;
  }

  private assign(animate: boolean, ox: number, oy: number) {
    const { scene, palette, box } = this.options;
    const look = sampler(scene);
    const size = Math.min(this.w * box.w, this.h * box.h);
    // Snap to the grid so symmetrical pictures come out symmetrical
    const half = this.options.tile / 2;
    const left = Math.round((this.w * box.x) / half) * half - size / 2;
    const top = Math.round((this.h * box.y - size / 2) / this.rowHeight) * this.rowHeight;
    const seed = scene.length * 3 + scene.charCodeAt(0);
    const now = performance.now();
    const spread = Math.hypot(this.w, this.h) || 1;
    for (const t of this.tiles) {
      const slot = look((t.cx - left) / size, (t.cy - top) / size);
      const next = slot ? palette[slot] : this.groundColour(t, seed);
      const current = this.colourAt(t, now);
      if (next === current && next === t.to) continue;
      t.from = animate && !this.still ? current : next;
      t.to = next;
      t.start =
        animate && !this.still
          ? now + (Math.hypot(t.cx - ox, t.cy - oy) / spread) * 900 + hash(t.cx, t.cy) * 160
          : 0;
    }
    this.wake();
  }

  private colourAt(t: Tile, now: number) {
    return (now - t.start) / FLIP_MS >= 0.5 ? t.to : t.from;
  }

  private wake() {
    if (!this.frame) this.frame = requestAnimationFrame(this.draw);
  }

  private draw = (now: number) => {
    const { ctx } = this;
    const side = this.options.tile;
    const rowHeight = this.rowHeight;
    const reach = side * 2.6;
    let busy = false;
    ctx.clearRect(0, 0, this.w, this.h);
    this.lit = false;
    for (const t of this.tiles) {
      const p = Math.min(Math.max((now - t.start) / FLIP_MS, 0), 1);
      if (p < 1) busy = true;
      const colour = p < 0.5 ? t.from : t.to;
      if (this.pointer) {
        const d = Math.hypot(t.cx - this.pointer.x, t.cy - this.pointer.y);
        if (d < reach) t.heat = Math.max(t.heat, 1 - d / reach);
      }
      if (t.heat > 0.02) {
        t.heat *= 0.93;
        this.lit = true;
      } else t.heat = 0;
      if (!colour && !t.heat) continue;
      const k = t.from === t.to ? 1 : Math.abs(Math.cos(Math.PI * p));
      const top = t.cy + (t.y - t.cy) * k;
      const bottom = t.cy + (t.y + rowHeight - t.cy) * k;
      ctx.beginPath();
      if (t.down) {
        ctx.moveTo(t.x, top);
        ctx.lineTo(t.x + side, top);
        ctx.lineTo(t.x + side / 2, bottom);
      } else {
        ctx.moveTo(t.x, bottom);
        ctx.lineTo(t.x + side, bottom);
        ctx.lineTo(t.x + side / 2, top);
      }
      ctx.closePath();
      if (colour) {
        ctx.fillStyle = colour;
        ctx.fill();
      }
      if (t.heat) {
        ctx.globalAlpha = t.heat * (colour ? 0.85 : 0.5);
        ctx.fillStyle = "#03A9F5";
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    this.frame = busy || this.lit ? requestAnimationFrame(this.draw) : 0;
  };
}
