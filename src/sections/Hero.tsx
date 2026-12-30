import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TileField from "../components/TileField";
import { products } from "../content";
import { useMedia, useReducedMotion } from "../lib/hooks";
import { palettes } from "../lib/scenes";

const WIDE = { x: 0.765, y: 0.45, w: 0.38, h: 0.66 };
const NARROW = { x: 0.5, y: 0.5, w: 0.72, h: 0.66 };

export default function Hero() {
  const [index, setIndex] = useState(0);
  const still = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const narrow = useMedia("(max-width: 899px)");
  const playing = !paused && !still;
  const product = products[index];

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % products.length), 4800);
    return () => window.clearTimeout(id);
  }, [index, playing]);

  return (
    <section className="hero">
      <div className="wrap hero-copy">
        <h1>Custom software, shaped around your business.</h1>
        <p className="lede">
          NYM Technologies designs and builds software for schools, clinics and companies in
          Nigeria. We have made four products of our own, too.
        </p>
        <div className="actions">
          <Link to="/contact" className="btn">Start a project</Link>
          <Link to="/#products" className="link">See our products</Link>
        </div>
      </div>
      <TileField
        className="hero-field"
        scene={product.scene}
        palette={palettes.onDark}
        ground={narrow ? "bottom" : "right"}
        tile={narrow ? 18 : 30}
        box={narrow ? NARROW : WIDE}
      />
      <div className="hero-caption">
        <p>
          <strong>{product.name}</strong>
          <span>{product.short}</span>
        </p>
        <div className="hero-controls" role="group" aria-label="Choose a product to show">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className="tri-btn"
              aria-label={p.name}
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setPaused(true);
              }}
            >
              <svg viewBox="0 0 26 20" aria-hidden="true"><path d="M0 0H26L13 20Z" /></svg>
            </button>
          ))}
          {!still && (
            <button type="button" className="pause" onClick={() => setPaused((v) => !v)}>
              {paused ? "Play" : "Pause"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
