import { clients } from "../content";

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <h2 id="clients-title">Organisations we've worked with</h2>
      <div className="marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {clients.map((c) => (
              <li key={c.name}>
                <img src={c.logo} alt={copy === 0 ? c.name : ""} data-fill={c.fill} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
