import { useRef, type CSSProperties } from "react";
import Button from "../components/Button";
import { useSeen } from "../lib/hooks";

type Column = { x: number; w: number; h: number; tone: string; pin?: boolean };

// Back row first, so nearer columns overlap the ones behind
const columns: Column[] = [
  { x: 0, w: 130, h: 250, tone: "sky" },
  { x: 190, w: 140, h: 300, tone: "gold" },
  { x: 1010, w: 150, h: 320, tone: "green" },
  { x: 1290, w: 150, h: 290, tone: "blue" },
  { x: 90, w: 150, h: 210, tone: "blue", pin: true },
  { x: 290, w: 150, h: 220, tone: "green" },
  { x: 890, w: 160, h: 215, tone: "gold" },
  { x: 1130, w: 170, h: 250, tone: "sky", pin: true },
  { x: -50, w: 150, h: 130, tone: "gold" },
  { x: 210, w: 130, h: 120, tone: "sky" },
  { x: 420, w: 150, h: 130, tone: "blue" },
  { x: 560, w: 150, h: 80, tone: "gold" },
  { x: 700, w: 140, h: 140, tone: "green", pin: true },
  { x: 820, w: 130, h: 90, tone: "blue" },
  { x: 1040, w: 140, h: 120, tone: "blue" },
  { x: 1330, w: 170, h: 130, tone: "green" },
];

const tones: Record<string, [string, string]> = {
  blue: ["#0088D1", "#8CCBEE"],
  sky: ["#4CC0F8", "#BFE7FC"],
  gold: ["#F4BE45", "#FBE3AE"],
  green: ["#3FAE6B", "#B3E0C4"],
};

export default function CallToAction() {
  const ref = useRef<HTMLElement>(null);
  const seen = useSeen(ref, 0.3);
  return (
    <section ref={ref} className="cta" data-seen={seen}>
      <div className="centre wrap">
        <h2>Tell us what slows your team down</h2>
        <p>Describe it in your own words. Turning that into a plan is our job.</p>
        <Button to="/contact" tone="blue">Start a project</Button>
      </div>
      <svg className="skyline" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          {Object.entries(tones).map(([k, [, side]]) => (
            <linearGradient key={k} id={`side-${k}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={side} />
              <stop offset="1" stopColor="#fff" stopOpacity=".75" />
            </linearGradient>
          ))}
        </defs>
        {columns.map((c, i) => {
          const top = 400 - c.h;
          const ry = c.w * 0.27;
          return (
            <g key={i} style={{ "--order": i } as CSSProperties}>
              <rect x={c.x} y={top} width={c.w} height={c.h + 40} fill="#fff" />
              <rect x={c.x} y={top} width={c.w} height={c.h + 40} fill={`url(#side-${c.tone})`} />
              <ellipse cx={c.x + c.w / 2} cy={top} rx={c.w / 2} ry={ry} fill={tones[c.tone][0]} />
              {c.pin && (
                <path
                  d={`M${c.x} ${top}C${c.x} ${top - ry * 0.75} ${c.x + c.w * 0.32} ${top - ry * 1.3} ${c.x + c.w / 2} ${top - ry * 2.1}C${c.x + c.w * 0.68} ${top - ry * 1.3} ${c.x + c.w} ${top - ry * 0.75} ${c.x + c.w} ${top}Z`}
                  fill={tones[c.tone][0]}
                />
              )}
            </g>
          );
        })}
      </svg>
    </section>
  );
}
