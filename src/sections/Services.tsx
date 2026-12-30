import { useState } from "react";
import TileField from "../components/TileField";
import { services } from "../content";

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="services">
      <div className="wrap services-grid">
        <div className="services-art">
          <TileField scene={services[active].scene} ground="sparse" tile={24} />
        </div>
        <div>
          <h2>What we can build with you</h2>
          <ul className="service-list">
            {services.map((s, i) => (
              <li key={s.id} data-open={i === active}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={i === active}
                    aria-controls={`service-${s.id}`}
                    onClick={() => setActive(i)}
                  >
                    {s.name}
                    <svg viewBox="0 0 26 20" aria-hidden="true"><path d="M0 0H26L13 20Z" /></svg>
                  </button>
                </h3>
                <div className="service-more" id={`service-${s.id}`}>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
