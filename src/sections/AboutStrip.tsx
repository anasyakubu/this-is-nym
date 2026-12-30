import { useEffect, useRef, useState } from "react";
import { FiClock, FiCompass, FiMapPin, FiPhone, FiTool } from "react-icons/fi";
import classroom from "../assets/photos/classroom.webp";
import clinic from "../assets/photos/clinic.webp";
import meeting from "../assets/photos/meeting.webp";
import shop from "../assets/photos/shop.webp";
import PairButton from "../components/Button";
import { clients, products, services } from "../content";
import { useReducedMotion, useSeen } from "../lib/hooks";

const stats = [
  { value: clients.length, label: "organisations worked with" },
  { value: products.length, label: "products built" },
  { value: 3, label: "apps on the App Store" },
  { value: services.length, label: "kinds of work we take on" },
];

function Count({ to, run }: { to: number; run: boolean }) {
  const still = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run || still || n >= to) return;
    const id = window.setTimeout(() => setN(n + 1), 420 / to);
    return () => window.clearTimeout(id);
  }, [run, n, to, still]);
  return <>{still ? to : n}</>;
}

export default function AboutStrip() {
  const row = useRef<HTMLDivElement>(null);
  const seen = useSeen(row, 0.25);
  return (
    <section className="about-strip wrap">
      <div className="intro">
        <p className="chip">About NYM</p>
        <h2>
          We're a software company on Zoo Road, Kano. We build for schools, clinics and shops{" "}
          <span>and we run products of our own, so we know what happens after launch day.</span>
        </h2>
      </div>
      <div className="trio" ref={row} data-seen={seen}>
        <div className="card trio-info">
          <FiCompass aria-hidden="true" />
          <p>
            Start with a conversation about the problem. You get a written plan and a price before
            any work begins.
          </p>
          <ul>
            <li><FiMapPin aria-hidden="true" /> Visit us in Kano</li>
            <li><FiPhone aria-hidden="true" /> Or call first</li>
            <li><FiTool aria-hidden="true" /> Support after launch</li>
          </ul>
          <PairButton to="/contact">Contact us</PairButton>
        </div>
        <div className="card trio-photo">
          <img src={meeting} alt="A team meeting around a long table" loading="lazy" />
          <h3>We listen first</h3>
        </div>
        <div className="card trio-fan">
          <div aria-hidden="true">
            <img src={classroom} alt="" loading="lazy" />
            <img src={clinic} alt="" loading="lazy" />
            <img src={shop} alt="" loading="lazy" />
          </div>
          <p><FiClock aria-hidden="true" /> Made for classrooms, front desks and shop floors, where nobody has time to waste.</p>
        </div>
      </div>
      <dl className="stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd><Count to={s.value} run={seen} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
