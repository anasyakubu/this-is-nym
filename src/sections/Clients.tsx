import { clients } from "../content";

export default function Clients() {
  return (
    <section id="clients" className="clients wrap">
      <h2>Who we've built for</h2>
      <ul>
        {clients.map((c) => (
          <li key={c.name}>
            <img src={c.logo} alt="" loading="lazy" />
            <div>
              <h3>{c.name}</h3>
              {c.kind && <p>{c.kind}</p>}
              {c.portal && (
                <a className="link" href={c.portal} target="_blank" rel="noreferrer">
                  Open their portal
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
