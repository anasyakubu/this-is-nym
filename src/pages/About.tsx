import type { ReactNode } from "react";
import { FiArrowUpRight, FiMessageCircle, FiRefreshCw, FiTarget } from "react-icons/fi";
import corridor from "../assets/photos/corridor.webp";
import { products } from "../content";
import Closing from "../sections/Closing";

const principles: { icon: ReactNode; name: string; text: string }[] = [
  {
    icon: <FiMessageCircle />,
    name: "Listen",
    text: "We learn how the work is done today from the people who do it.",
  },
  {
    icon: <FiTarget />,
    name: "Keep it simple",
    text: "The right tool beats the newest one. We add only what the job needs.",
  },
  {
    icon: <FiRefreshCw />,
    name: "Stay",
    text: "Software changes after launch. We train your team and keep improving it.",
  },
];

export default function About() {
  return (
    <>
      <section className="dark banner-dark">
        <img src={corridor} alt="" />
        <h1>About us</h1>
      </section>
      <section className="panel">
        <p className="chip">Principles</p>
        <h2 className="mixed">
          NYM is a software company in Kano. <span>We build for schools, clinics and shops,</span> and
          we stay to keep it running.
        </h2>
        <div className="tiles">
          {principles.map((p) => (
            <article key={p.name}>
              <i aria-hidden="true">{p.icon}</i>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="own">
        <p className="chip">Our products</p>
        <h2 className="mixed">What we've built and run ourselves</h2>
        <ul>
          {products.map((p) => (
            <li key={p.name}>
              <div><img src={p.logo} alt="" loading="lazy" /></div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              {p.href && (
                <a href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
      <Closing />
    </>
  );
}
