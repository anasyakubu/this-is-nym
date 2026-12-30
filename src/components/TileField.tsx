import { useEffect, useRef } from "react";
import { palettes, type Palette, type SceneName } from "../lib/scenes";
import { TileEngine, type FieldOptions, type Ground } from "../lib/tileEngine";
import { useReducedMotion } from "../lib/hooks";

type Props = {
  scene: SceneName;
  palette?: Palette;
  ground?: Ground;
  tile?: number;
  box?: FieldOptions["box"];
  className?: string;
};

const CENTRE = { x: 0.5, y: 0.5, w: 0.86, h: 0.86 };

/** Decorative canvas: a field of logo triangles that assembles into a picture. */
export default function TileField({
  scene,
  palette = palettes.onLight,
  ground = "none",
  tile = 32,
  box = CENTRE,
  className = "",
}: Props) {
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<TileEngine | null>(null);
  const still = useReducedMotion();
  const options = useRef<FieldOptions>({ scene, palette, ground, tile, box });

  useEffect(() => {
    const el = holder.current!;
    const instance = new TileEngine(canvas.current!, options.current, still);
    engine.current = instance;
    let entered = false;
    let visible = false;

    const measure = () => {
      if (!visible || !el.clientWidth) return;
      instance.resize(el.clientWidth, el.clientHeight, !entered);
      entered = true;
    };
    // Assemble the first time the field is actually seen
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        visible = true;
        measure();
        seen.disconnect();
      },
      { threshold: 0.15 },
    );
    seen.observe(el);
    const sizes = new ResizeObserver(measure);
    sizes.observe(el);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside = x > 0 && y > 0 && x < r.width && y < r.height;
      instance.setPointer(inside ? { x, y } : null);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      seen.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onMove);
      instance.destroy();
    };
  }, [still]);

  useEffect(() => {
    const next = { scene, palette, ground, tile, box };
    const prev = options.current;
    options.current = next;
    if (
      prev.scene !== scene ||
      prev.palette !== palette ||
      prev.ground !== ground ||
      prev.tile !== tile ||
      prev.box !== box
    )
      engine.current?.update(next);
  }, [scene, palette, ground, tile, box]);

  return (
    <div ref={holder} className={`tilefield ${className}`} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
