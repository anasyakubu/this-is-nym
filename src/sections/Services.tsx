import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCode, FiCompass, FiCpu, FiGlobe, FiMessageSquare } from "react-icons/fi";
import { services } from "../content";

const icons: Record<string, ReactNode> = {
  software: <FiCode />,
  web: <FiGlobe />,
  ai: <FiMessageSquare />,
  robotics: <FiCpu />,
  consultancy: <FiCompass />,
};

export default function Services() {
  return (
    <section id="services" className="panel">
      <p className="chip">Services</p>
      <h2 className="mixed">
        We work on a simple idea: <span>software should fit the people using it,</span> not the other
        way round.
      </h2>
      <div className="tiles">
        {services.map((s) => (
          <article key={s.id}>
            <i aria-hidden="true">{icons[s.id]}</i>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </article>
        ))}
        <Link to="/contact" className="tile-dark">
          <i aria-hidden="true"><FiArrowUpRight /></i>
          <h3>Not sure which one?</h3>
          <p>Tell us the problem and we'll tell you what it needs.</p>
        </Link>
      </div>
    </section>
  );
}
