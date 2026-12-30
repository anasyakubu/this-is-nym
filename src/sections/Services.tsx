import type { ReactNode } from "react";
import { FiCheck } from "react-icons/fi";
import factory from "../assets/photos/factory.webp";
import { services } from "../content";

/** Tilted interface cards, floating over a faint floor grid. */
function Sheets() {
  return (
    <div className="iso" aria-hidden="true">
      <div className="iso-floor">
        <div className="iso-card iso-a">
          <b>Stock running low</b>
          <span>Exercise books, 12 left</span>
          <em>Reorder</em>
        </div>
        <div className="iso-card iso-b">
          <b>Attendance, Tuesday</b>
          {["Primary 3", "Primary 4", "Primary 5"].map((c) => (
            <span key={c}><i><FiCheck /></i>{c}</span>
          ))}
        </div>
        <div className="iso-card iso-c"><i><FiCheck /></i> Payment received, ₦45,000</div>
      </div>
    </div>
  );
}

const art: Record<string, ReactNode> = {
  software: <Sheets />,
  web: (
    <svg className="tile-art art-web" viewBox="0 0 300 190" aria-hidden="true">
      <rect x="24" y="30" width="300" height="200" rx="18" fill="#fff" />
      <path d="M24 48a18 18 0 0 1 18-18h300v36H24z" fill="#8FD3A9" />
      <circle cx="46" cy="48" r="5" fill="#fff" /><circle cx="63" cy="48" r="5" fill="#fff" />
      <g className="art-lines" fill="#CDEBD7">
        <rect x="46" y="86" width="130" height="16" rx="8" />
        <rect x="46" y="112" width="90" height="16" rx="8" />
        <rect x="46" y="146" width="76" height="26" rx="13" fill="#1F9D55" />
        <rect x="198" y="86" width="120" height="110" rx="14" />
      </g>
    </svg>
  ),
  ai: (
    <svg className="tile-art art-ai" viewBox="0 0 300 190" aria-hidden="true">
      <g fill="none" stroke="#8A7BE0" strokeWidth="18">
        <ellipse cx="236" cy="104" rx="104" ry="84" opacity=".35" />
        <ellipse cx="236" cy="104" rx="70" ry="56" opacity=".6" />
        <ellipse cx="236" cy="104" rx="36" ry="28" />
      </g>
    </svg>
  ),
  consultancy: (
    <svg className="tile-art art-talk" viewBox="0 0 300 190" aria-hidden="true">
      <circle className="art-sun" cx="214" cy="62" r="40" fill="#F4C24B" />
      <circle cx="96" cy="206" r="106" fill="#F7D987" />
      <circle cx="250" cy="216" r="76" fill="#EFB52E" opacity=".75" />
    </svg>
  ),
  robotics: <img className="tile-photo" src={factory} alt="A robot arm working on a car body in a factory" loading="lazy" />,
};

export default function Services() {
  return (
    <section id="services" className="services wrap">
      <div className="split">
        <h2>What we can build with you</h2>
        <p>
          One team for the whole job, from the first sketch to the people using it on a Monday
          morning.
        </p>
      </div>
      <div className="tiles">
        {services.map((s) => (
          <article key={s.id} className={`tile tile-${s.id}`}>
            {art[s.id]}
            <div className="tile-text">
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
