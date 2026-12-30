import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import servers from "../assets/photos/servers.webp";
import { clients } from "../content";
import { worldDots } from "../lib/world";

export default function Why() {
  return (
    <section id="work" className="why wrap">
      <p className="chip">Why NYM</p>
      <div className="why-head">
        <h2>Why organisations choose NYM</h2>
        <p>You talk to the people who build it, and they stay after it goes live.</p>
      </div>
      <div className="why-grid">
        <div className="card why-map">
          <svg viewBox="0 0 350 132" role="img" aria-label="A map of the world with Kano, Nigeria marked">
            <path d={worldDots} />
            <circle className="ping" cx="178.5" cy="62" r="4" />
            <circle className="pin" cx="178.5" cy="62" r="3" />
          </svg>
          <h3>Based in Kano</h3>
          <p>We build for how things work here: weak signal, older phones and power that comes and goes.</p>
        </div>
        <div className="card why-portals">
          <h3>Under your own name</h3>
          <p>Bradford College and Highflyers Academy have portals on their own addresses.</p>
          <p className="why-links">
            {clients.filter((c) => c.portal).map((c) => (
              <a key={c.name} href={c.portal} target="_blank" rel="noreferrer">{c.name}</a>
            ))}
          </p>
        </div>
        <div className="card why-people">
          <h3>Every size of team</h3>
          <div aria-hidden="true">{clients.map((c) => <img key={c.name} src={c.logo} alt="" />)}</div>
          <p>A dental clinic, a fashion house, a business hub, and schools from primary to college.</p>
        </div>
        <Link className="card why-photo" to="/about">
          <img src={servers} alt="" loading="lazy" />
          <span>Read more<br />about NYM</span>
          <i aria-hidden="true"><FiArrowUpRight /></i>
        </Link>
      </div>
    </section>
  );
}
