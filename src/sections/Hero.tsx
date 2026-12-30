import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import poster from "../assets/screens/hero.webp";
import { company, devices } from "../content";
import { useReducedMotion } from "../lib/hooks";
import type { DeviceScene } from "../scene/devices";

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<DeviceScene | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [selected, setSelected] = useState(-1);
  const still = useReducedMotion();

  useEffect(() => {
    let gone = false;
    import("../scene/devices")
      .then(({ createDeviceScene }) => {
        if (gone || !canvas.current) return;
        scene.current = createDeviceScene({
          canvas: canvas.current,
          devices,
          still,
          onReady: () => setState("ready"),
        });
      })
      .catch(() => !gone && setState("failed"));
    return () => {
      gone = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [still]);

  useEffect(() => scene.current?.focus(selected), [selected, state]);

  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>Software made in Kano</h1>
        <div>
          <p>
            NYM Technologies builds apps and systems for schools and businesses in Nigeria. These
            three are ours, and you can download them today.
          </p>
          <p className="hero-actions">
            <Link className="button" to="/contact">Start a project</Link>
            <a className="link" href={company.phoneHref}>Call {company.phone}</a>
          </p>
        </div>
      </div>
      <div className="hero-stage" data-state={state}>
        {state === "failed" ? (
          <img src={poster} alt="MyGradeCard, Attnd and Bradford Connect on two phones and a tablet" />
        ) : (
          <canvas
            key={String(still)}
            ref={canvas}
            role="img"
            aria-label="MyGradeCard, Attnd and Bradford Connect on two phones and a tablet"
          />
        )}
      </div>
      <div className="wrap hero-picker" role="group" aria-label="Look closer at an app">
        {devices.map((d, i) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(selected === i ? -1 : i)}
          >
            <strong>{d.name}</strong>
            <span>{d.text}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
