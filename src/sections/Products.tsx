import { useState } from "react";
import TileField from "../components/TileField";
import { products, type Product } from "../content";
import { palettes } from "../lib/scenes";

const palette: Record<Product["tone"], (typeof palettes)[keyof typeof palettes]> = {
  indigo: palettes.onDark,
  vat: palettes.onVat,
  ice: palettes.onLight,
  gold: palettes.onGold,
};

export default function Products() {
  const [open, setOpen] = useState(products[0].id);
  return (
    <section id="products" className="products">
      <div className="wrap split-head">
        <h2>Four products of our own</h2>
        <p>
          Building for clients teaches you to listen. Building for yourself teaches you what
          happens after launch.
        </p>
      </div>
      <div className="slabs">
        {products.map((p) => (
          <article
            key={p.id}
            className={`slab slab-${p.tone}`}
            data-open={open === p.id}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(p.id)}
          >
            <div className="slab-inner">
              <TileField
                className="slab-art"
                scene={p.scene}
                palette={palette[p.tone]}
                tile={19}
              />
              <span className="slab-logo">
                <img src={p.logo} alt="" loading="lazy" />
              </span>
              <div className="slab-text">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open === p.id}
                    aria-controls={`${p.id}-text`}
                    onClick={() => setOpen(p.id)}
                  >
                    {p.name}
                  </button>
                </h3>
                <div className="slab-more" id={`${p.id}-text`}>
                  <p>{p.text}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
