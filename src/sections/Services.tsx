import { services } from "../content";

export default function Services() {
  return (
    <section id="services" className="services wrap">
      <h2>What you can hire us for</h2>
      <dl>
        {services.map((s) => (
          <div key={s.id}>
            <dt>{s.name}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
