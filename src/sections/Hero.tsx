import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheck, FiPlus } from "react-icons/fi";
import Button from "../components/Button";
import Globe from "../components/Globe";
import developers from "../assets/photos/developers.webp";
import robot from "../assets/photos/robot.webp";
import servers from "../assets/photos/servers.webp";
import { mergeCells, type Block } from "../lib/cells";
import { useMedia, useReducedMotion } from "../lib/hooks";

type Layout = {
  cols: number;
  rows: number;
  /** Blocks that merge into the white shape. The first holds the headline. */
  white: Block[];
  globe: Block;
  framed: Block;
  notice?: Block;
  photos: Block[];
};

const wide: Layout = {
  cols: 14,
  rows: 7,
  white: [
    { c: 0, r: 0, w: 7, h: 4 },
    { c: 7, r: 0, w: 2, h: 1 },
    { c: 9, r: 1, w: 2, h: 2 },
    { c: 7, r: 3, w: 2, h: 2 },
    { c: 4, r: 4, w: 1, h: 1 },
  ],
  globe: { c: 7, r: 1, w: 2, h: 2 },
  framed: { c: 7, r: 3, w: 2, h: 2 },
  notice: { c: 9, r: 1, w: 2, h: 2 },
  photos: [
    { c: 12, r: 0, w: 2, h: 2 },
    { c: 9, r: 5, w: 2, h: 2 },
  ],
};

const medium: Layout = {
  cols: 8,
  rows: 6,
  white: [
    { c: 0, r: 0, w: 6, h: 4 },
    { c: 4, r: 4, w: 2, h: 2 },
  ],
  globe: { c: 6, r: 2, w: 2, h: 2 },
  framed: { c: 4, r: 4, w: 2, h: 2 },
  photos: [
    { c: 6, r: 0, w: 2, h: 2 },
    { c: 2, r: 4, w: 2, h: 2 },
  ],
};

const small: Layout = {
  cols: 6,
  rows: 11,
  white: [
    { c: 0, r: 0, w: 6, h: 5 },
    { c: 0, r: 5, w: 3, h: 3 },
  ],
  globe: { c: 3, r: 5, w: 3, h: 3 },
  framed: { c: 0, r: 5, w: 3, h: 3 },
  photos: [
    { c: 0, r: 8, w: 3, h: 3 },
    { c: 3, r: 8, w: 3, h: 3 },
  ],
};

const notices = [
  { who: "Amina", what: "arrived at school", when: "7:42" },
  { who: "Report cards", what: "ready for Primary 4", when: "9:15" },
  { who: "New order", what: "from Mall84", when: "11:03" },
];

function Notice() {
  const still = useReducedMotion();
  const [count, setCount] = useState(still ? notices.length : 0);
  useEffect(() => {
    if (count >= notices.length) return;
    const id = window.setTimeout(() => setCount((n) => n + 1), count ? 900 : 1700);
    return () => window.clearTimeout(id);
  }, [count]);
  return (
    <div className="notices" aria-hidden="true">
      {notices.slice(0, count).map((n) => (
        <div className="notice" key={n.who}>
          <span className="tick"><FiCheck /></span>
          <p>
            <b>{n.who}</b> {n.what}
          </p>
        </div>
      ))}
    </div>
  );
}

function Feature({ to, title, children }: { to: string; title: string; children: ReactNode }) {
  return (
    <Link to={to} className="hero-feature">
      <FiPlus aria-hidden="true" />
      <strong>{title}</strong>
      <span>{children}</span>
    </Link>
  );
}

export default function Hero() {
  const isWide = useMedia("(min-width: 1100px)");
  const isMedium = useMedia("(min-width: 700px)");
  const layout = isWide ? wide : isMedium ? medium : small;
  const outline = useMemo(() => mergeCells(layout.white), [layout]);

  const place = (b: Block, order = 0): CSSProperties =>
    ({
      left: `${(b.c / layout.cols) * 100}%`,
      top: `${(b.r / layout.rows) * 100}%`,
      width: `${(b.w / layout.cols) * 100}%`,
      height: `${(b.h / layout.rows) * 100}%`,
      "--order": order,
    }) as CSSProperties;

  return (
    <section className="hero">
      <div
        className="hero-board"
        key={layout.cols}
        style={{ aspectRatio: `${layout.cols} / ${layout.rows}` }}
      >
        {layout.white.map((b, i) => (
          <div key={i} className="cell cell-white" style={place(b, i)} />
        ))}
        <svg className="hero-shape" viewBox={`0 0 ${layout.cols} ${layout.rows}`} aria-hidden="true">
          <path d={outline} fill="#fff" />
        </svg>

        <div className="hero-head" style={place(layout.white[0])}>
          <h1>Software that fits the way you work.</h1>
          <Button to="/contact">Start a project</Button>
        </div>

        <div className="cell cell-globe" style={place(layout.globe, 3)}>
          <Globe />
        </div>
        <div className="cell cell-framed" style={place(layout.framed, 5)}>
          <img src={developers} alt="Two developers working through code together" />
        </div>
        {layout.notice && (
          <div className="cell-free" style={place(layout.notice)}>
            <Notice />
          </div>
        )}
        <Link
          to="/#services"
          className="cell cell-photo"
          style={place(layout.photos[0], 6)}
          aria-label="See our services"
        >
          <img src={robot} alt="" />
          <span className="corner-arrow"><FiArrowUpRight /></span>
        </Link>
        <div className="cell cell-photo" style={place(layout.photos[1], 7)}>
          <img src={servers} alt="An engineer with a laptop beside a row of servers" />
        </div>
      </div>

      <div className="hero-notes">
        <p className="hero-lede">
          NYM Technologies builds custom software, websites and AI tools for schools, clinics and
          businesses across Nigeria.
        </p>
        <Feature to="/#services" title="Built to order">
          Systems made around your process, from records to payments.
        </Feature>
        <Feature to="/#products" title="Our own products">
          Four of them, for schools, parents, property and shops.
        </Feature>
        <Feature to="/#work" title="Here afterwards">
          We train your team and keep improving what we ship.
        </Feature>
      </div>
    </section>
  );
}
