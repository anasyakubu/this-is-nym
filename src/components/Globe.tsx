import { useEffect, useRef } from "react";
import { useReducedMotion } from "../lib/hooks";

const COUNT = 760;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** A turning sphere of dots. The pointer nudges its tilt. */
export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let frame = 0;
    let size = 0;
    let visible = false;
    let tilt = 0.35;
    let goal = 0.35;

    const draw = (time: number) => {
      const spin = still ? 0.6 : time / 5200;
      tilt += (goal - tilt) * 0.06;
      ctx.clearRect(0, 0, size, size);
      const R = size * 0.39;
      const sinT = Math.sin(tilt);
      const cosT = Math.cos(tilt);
      for (let i = 0; i < COUNT; i++) {
        const y = 1 - (i / (COUNT - 1)) * 2;
        const ring = Math.sqrt(1 - y * y);
        const a = i * GOLDEN + spin;
        const x = Math.cos(a) * ring;
        const z = Math.sin(a) * ring;
        const y2 = y * cosT - z * sinT;
        const z2 = y * sinT + z * cosT;
        const depth = (z2 + 1) / 2;
        // A band of brighter, larger dots sweeps round with the sphere
        const wave = Math.max(0, Math.sin(a - spin + y * 5));
        ctx.globalAlpha = 0.12 + depth * 0.88;
        ctx.fillStyle = wave > 0.72 ? "#03A9F5" : "#fff";
        ctx.beginPath();
        ctx.arc(size / 2 + x * R, size / 2 + y2 * R, (0.0022 + depth * 0.0052) * size, 0, 7);
        ctx.fill();
      }
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    };

    const start = () => {
      if (!frame && size) frame = requestAnimationFrame(draw);
    };
    const sizes = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    });
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    seen.observe(canvas);
    const onMove = (e: PointerEvent) => {
      goal = 0.35 + (e.clientY / window.innerHeight - 0.5) * 0.9;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [still]);

  return <canvas ref={ref} className="globe" aria-hidden="true" />;
}
