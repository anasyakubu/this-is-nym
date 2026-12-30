import { useCallback, useEffect, useRef } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Button from "../components/Button";
import { sectors, steps } from "../content";
import { useMedia, useReducedMotion } from "../lib/hooks";

const N = sectors.length;

/** Photos on the inside of a cylinder. Scroll, drag or use the buttons to turn it. */
export default function Work() {
  const wall = useRef<HTMLUListElement>(null);
  const turn = useRef({ value: 0, target: 0, frame: 0 });
  const drag = useRef<number | null>(null);
  const still = useReducedMotion();
  const narrow = useMedia("(max-width: 899px)");
  const step = narrow ? 20 : 17;
  const radius = narrow ? 470 : 790;

  const render = useCallback(() => {
    const t = turn.current;
    t.value += still ? t.target - t.value : (t.target - t.value) * 0.1;
    const items = wall.current?.children;
    if (items)
      for (let i = 0; i < N; i++) {
        const slot = ((((i - t.value + N / 2) % N) + N) % N) - N / 2;
        const el = items[i] as HTMLElement;
        el.style.transform = `translateZ(${radius}px) rotateY(${-slot * step}deg) translateZ(${-radius}px)`;
        el.style.opacity = String(Math.min(1, Math.max(0, (N / 2 - Math.abs(slot)) * 3)));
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
      if (r.bottom > 0 && r.top < window.innerHeight) move(delta / 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [move, still]);

  const release = () => (drag.current = null);

  return (
    <section id="work" className="work">
      <div className="centre wrap">
        <h2>Made for places where people are busy</h2>
        <p>Classrooms, front desks, shop floors and store rooms. That is where our software lives.</p>
        <Button to="/contact" tone="light">Tell us about yours</Button>
      </div>
      <div
        className="wall"
        onPointerDown={(e) => {
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          move((drag.current - e.clientX) / (narrow ? 150 : 230));
          drag.current = e.clientX;
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <ul ref={wall}>
          {sectors.map((s) => (
            <li key={s.name}>
              <img src={s.photo} alt={s.alt} draggable={false} loading="lazy" />
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="wall-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Turn left"><FiArrowLeft /></button>
        <button type="button" onClick={() => move(1)} aria-label="Turn right"><FiArrowRight /></button>
      </div>
      <ol className="steps wrap">
        {steps.map((s, i) => (
          <li key={s.name}>
            <h3><span>#0{i + 1}</span> {s.name}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
