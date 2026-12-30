import { useCallback, useEffect, useRef } from "react";
import { clients } from "../content";
import { useMedia, useReducedMotion } from "../lib/hooks";

const N = clients.length;

/** A curved wall of client logos. Scrolling, dragging or the buttons turn it. */
export default function Clients() {
  const wall = useRef<HTMLUListElement>(null);
  const turn = useRef({ value: 0, target: 0, frame: 0 });
  const still = useReducedMotion();
  const narrow = useMedia("(max-width: 899px)");
  const step = narrow ? 19 : 17.5;
  const radius = narrow ? 520 : 860;

  const render = useCallback(() => {
    const t = turn.current;
    t.value += still ? t.target - t.value : (t.target - t.value) * 0.12;
    const items = wall.current?.children;
    if (items) {
      for (let i = 0; i < N; i++) {
        // Keep every panel within half a turn of the middle so the wall never ends
        const slot = ((((i - t.value + N / 2) % N) + N) % N) - N / 2;
        const el = items[i] as HTMLElement;
        el.style.transform = `translateZ(${radius}px) rotateY(${-slot * step}deg) translateZ(${-radius}px)`;
        el.style.opacity = String(Math.min(1, Math.max(0, (N / 2 - Math.abs(slot)) * 2.5)));
      }
    }
    t.frame = Math.abs(t.target - t.value) > 0.001 ? requestAnimationFrame(render) : 0;
  }, [radius, step, still]);

  const move = useCallback(
    (by: number) => {
      turn.current.target += by;
      if (!turn.current.frame) turn.current.frame = requestAnimationFrame(render);
    },
    [render],
  );

  useEffect(() => {
    const t = turn.current;
    render();
    return () => {
      cancelAnimationFrame(t.frame);
      t.frame = 0;
    };
  }, [render]);

  useEffect(() => {
    if (still) return;
    let last = window.scrollY;
    const onScroll = () => {
      const delta = window.scrollY - last;
      last = window.scrollY;
      const r = wall.current!.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) move(delta / 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [move, still]);

  const drag = useRef<number | null>(null);

  return (
    <section id="clients" className="clients">
      <div className="wrap centre-head">
        <h2>Schools, clinics and shops we've worked with</h2>
      </div>
      <div
        className="wall"
        onPointerDown={(e) => {
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          move((drag.current - e.clientX) / (narrow ? 150 : 250));
          drag.current = e.clientX;
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <ul ref={wall}>
          {clients.map((c) => (
            <li key={c.name} className="client">
              <div className="client-logo" data-fill={c.fill}>
                <img src={c.logo} alt="" draggable={false} />
              </div>
              <p>
                <strong>{c.name}</strong>
                {c.kind && <span>{c.kind}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="wall-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous client">
          <svg viewBox="0 0 20 26" aria-hidden="true"><path d="M20 0V26L0 13Z" /></svg>
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next client">
          <svg viewBox="0 0 20 26" aria-hidden="true"><path d="M0 0V26L20 13Z" /></svg>
        </button>
      </div>
    </section>
  );
}
