import { useRef, useState, type KeyboardEvent } from "react";
import PhoneScreen from "../components/PhoneScreen";
import { products } from "../content";

export default function Products() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const p = products[index];

  const onKey = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const to = (index + by + products.length) % products.length;
    setIndex(to);
    tabs.current?.querySelectorAll("button")[to].focus();
  };

  return (
    <section id="products" className="products wrap">
      <div className="centre">
        <h2>Four products of our own</h2>
        <p>
          We build for ourselves as well as for clients. If one of these already solves your
          problem, start there.
        </p>
      </div>
      <div ref={tabs} className="tabs" role="tablist" aria-label="Products" onKeyDown={onKey}>
        {products.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={i === index}
            aria-controls="product-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div
        id="product-panel"
        role="tabpanel"
        aria-labelledby={`tab-${p.id}`}
        className={`stage stage-${p.id}`}
      >
        <p className="stage-note stage-note-left" key={`${p.id}-l`}>{p.notes[0]}</p>
        <PhoneScreen id={p.id} />
        <p className="stage-note stage-note-right" key={`${p.id}-r`}>{p.notes[1]}</p>
        <div className="stage-card" key={p.id}>
          <img src={p.logo} alt="" />
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      </div>
      <p className="stage-small">Sample screens with made-up names and figures.</p>
    </section>
  );
}
