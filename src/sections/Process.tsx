import { useRef, type CSSProperties } from "react";
import { steps } from "../content";
import { useSeen } from "../lib/hooks";
import { TILE_RATIO } from "../lib/tileEngine";

const SIDE = 26;
const ROW = SIDE * TILE_RATIO;
const COLOURS = ["#0088D1", "#03A9F5", "#0088D1", "#0079BD"];

/** A stack of logo triangles, `rows` high. The capstone is gold. */
function Pyramid({ rows, delay }: { rows: number; delay: number }) {
  const tiles = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < r * 2 + 1; c++) {
      const x = ((rows - 1 - r) * SIDE) / 2 + (c * SIDE) / 2;
      const y = r * ROW;
      const d =
        c % 2 === 0
          ? `M${x} ${y + ROW}h${SIDE}L${x + SIDE / 2} ${y}Z`
          : `M${x} ${y}h${SIDE}L${x + SIDE / 2} ${y + ROW}Z`;
      const fill = r === 0 ? "#F6B93B" : COLOURS[(r + c) % COLOURS.length];
      const wait = delay + (rows - 1 - r) * 130 + c * 35;
      tiles.push(
        <path key={`${r}-${c}`} d={d} fill={fill} style={{ "--wait": `${wait}ms` } as CSSProperties} />,
      );
    }
  }
  const w = rows * SIDE;
  const h = rows * ROW;
  return (
    <svg className="pyramid" viewBox={`0 0 ${w} ${h}`} style={{ "--rows": rows } as CSSProperties} aria-hidden="true">
      {tiles}
    </svg>
  );
}

export default function Process() {
  const list = useRef<HTMLOListElement>(null);
  const seen = useSeen(list, 0.15);
  return (
    <section className="process">
      <div className="wrap">
        <h2>Each stage stands on the one before it</h2>
        <ol ref={list} className="steps" data-seen={seen}>
          {steps.map((s, i) => (
            <li key={s.name}>
              <div className="step-art">
                <Pyramid rows={i + 1} delay={i * 320} />
              </div>
              <h3>{i + 1}. {s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
