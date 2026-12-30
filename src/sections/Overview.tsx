import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck, FiChevronLeft, FiChevronRight, FiUsers, FiZap } from "react-icons/fi";
import developers from "../assets/photos/developers.webp";
import Logo from "../components/Logo";
import { clients, company } from "../content";

/** Pick a day for a first call. The day is carried to the contact form. */
function CallCalendar() {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  // Late in a month there are few days left to pick, so open on the next one
  const first = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7).getMonth() === today.getMonth() ? 0 : 1;
  const [offset, setOffset] = useState(first);
  const [picked, setPicked] = useState<Date | null>(null);
  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array<null>(month.getDay()).fill(null),
    ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
  ];
  const name = (d: Date) =>
    d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="calendar">
      <div className="dots" aria-hidden="true"><i /><i /><i /></div>
      <div className="calendar-head">
        <h3>Pick a day for a call</h3>
        <span>
          <button type="button" disabled={offset === 0} onClick={() => setOffset(offset - 1)} aria-label="Previous month"><FiChevronLeft /></button>
          <b aria-live="polite">{month.toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</b>
          <button type="button" disabled={offset === first + 2} onClick={() => setOffset(offset + 1)} aria-label="Next month"><FiChevronRight /></button>
        </span>
      </div>
      <div className="calendar-grid">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i} aria-hidden="true">{d}</span>)}
        {cells.map((d, i) =>
          d ? (
            <button
              key={i}
              type="button"
              disabled={d <= today || d.getDay() === 0}
              aria-pressed={picked?.getTime() === d.getTime()}
              aria-label={name(d)}
              onClick={() => setPicked(d)}
            >
              {d.getDate()}
            </button>
          ) : (
            <span key={i} />
          ),
        )}
      </div>
      {picked ? (
        <Link className="btn" to="/contact" state={{ day: name(picked) }}>
          Ask for {picked.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} <FiArrowRight aria-hidden="true" />
        </Link>
      ) : (
        <p>Choose a date and we'll ask for the rest.</p>
      )}
    </div>
  );
}

export default function Overview() {
  return (
    <section className="overview wrap" aria-label="At a glance">
      <div className="overview-grid">
        <div className="card overview-calendar"><CallCalendar /></div>
        <div className="card overview-photo">
          <img src={developers} alt="Two developers working through code together" loading="lazy" />
          <div className="toast">
            <i><FiCheck /></i>
            <p><s>Publish report cards</s><small>Done today</small></p>
          </div>
        </div>
        <div className="card overview-project">
          <div className="project">
            <div className="dots" aria-hidden="true"><i /><i /><i /></div>
            <h3>MyGradeCard V2</h3>
            <p>On the way</p>
            <ul>
              <li><FiUsers aria-hidden="true" /> Schools, teachers, parents and students</li>
              <li><FiZap aria-hidden="true" /> The next version of our school system</li>
            </ul>
            <div className="project-foot">Built by <Logo /></div>
          </div>
        </div>
        <a className="banner" href={company.appStore} target="_blank" rel="noreferrer">
          <strong>3 apps</strong>
          <span>published by NYM on the App Store. Have a look at them.</span>
          <Logo />
        </a>
      </div>
      <h2 className="logos-title">Schools, clinics and businesses that have worked with NYM.</h2>
      <ul className="logos">
        {clients.map((c) => (
          <li key={c.name}><img src={c.logo} alt={c.name} loading="lazy" data-fill={c.fill} /></li>
        ))}
      </ul>
    </section>
  );
}
