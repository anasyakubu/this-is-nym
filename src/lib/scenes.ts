// Pictures the tile field can assemble. Each is drawn in a 100 x 100 box and
// then sampled once per triangle. Colour slots are filled in by a palette.
export type Slot = "a" | "b" | "c" | "d";
export type Palette = Record<Slot, string>;
type Shape = { slot: Slot; d: string };

export const scenes = {
  cap: [
    { slot: "a", d: "M24 44H76V72L62 84H38L24 72Z" },
    { slot: "b", d: "M50 8L104 36L50 64L-4 36Z" },
    { slot: "c", d: "M88 38H93V66L99 84H82L88 66Z" },
  ],
  shield: [
    { slot: "a", d: "M50 0L94 14V50C94 76 74 92 50 100C26 92 6 76 6 50V14Z" },
    { slot: "b", d: "M50 0L94 14V50C94 76 74 92 50 100Z" },
    // A hexagon, not a circle: a small circle samples as a six-pointed star
    { slot: "c", d: "M41 17H59L70 33L59 49H41L30 33Z" },
    { slot: "d", d: "M36 54H64L78 74V80L50 92L22 80V74Z" },
  ],
  house: [
    { slot: "d", d: "M16 46H84V98H16Z" },
    { slot: "b", d: "M50 0L104 50H-4Z" },
    { slot: "a", d: "M40 66H60V98H40Z" },
    { slot: "c", d: "M50 20L62 37H38Z" },
  ],
  bag: [
    { slot: "d", d: "M28 40V28C28 -6 72 -6 72 28V40H63V28C63 8 37 8 37 28V40Z" },
    { slot: "a", d: "M10 34H50V66H7Z" },
    { slot: "b", d: "M50 34H90L93 66H50Z" },
    { slot: "c", d: "M7 66H50V98H3Z" },
    { slot: "d", d: "M50 66H93L97 98H50Z" },
  ],
  code: [
    { slot: "a", d: "M28 18H44L20 50L44 82H28L2 50Z" },
    { slot: "b", d: "M72 18H56L80 50L56 82H72L98 50Z" },
    { slot: "c", d: "M52 26H61L48 74H39Z" },
  ],
  browser: [
    { slot: "a", d: "M0 10H100V90H0Z" },
    { slot: "b", d: "M0 10H100V27H0Z" },
    { slot: "d", d: "M8 35H92V82H8Z" },
    { slot: "c", d: "M14 42H48V76H14Z" },
    { slot: "b", d: "M56 42H86V52H56ZM56 60H78V70H56Z" },
  ],
  spark: [
    { slot: "b", d: "M42 6C46 40 54 48 86 54C54 60 46 68 42 102C38 68 30 60 -2 54C30 48 38 40 42 6Z" },
    { slot: "a", d: "M42 30C44 48 48 52 64 54C48 56 44 60 42 78C40 60 36 56 20 54C36 52 40 48 42 30Z" },
    { slot: "c", d: "M82 -2C84 13 88 17 102 19C88 21 84 25 82 40C80 25 76 21 62 19C76 17 80 13 82 -2Z" },
  ],
  robot: [
    { slot: "a", d: "M46 4H54V22H46Z" },
    { slot: "c", d: "M40 -3H60L50 13Z" },
    { slot: "a", d: "M12 20H88V72H12Z" },
    { slot: "b", d: "M0 36H12V58H0ZM88 36H100V58H88Z" },
    { slot: "d", d: "M20 29H80V63H20Z" },
    { slot: "a", d: "M28 36H42V52H28ZM58 36H72V52H58Z" },
    { slot: "b", d: "M26 78H74V100H26Z" },
  ],
  talk: [
    { slot: "a", d: "M0 6H66V50H32L14 68V50H0Z" },
    { slot: "b", d: "M38 38H100V80H88V98L70 80H38Z" },
    { slot: "c", d: "M50 52H88V64H50Z" },
    { slot: "d", d: "M12 20H54V32H12Z" },
  ],
  pyramids: [
    { slot: "b", d: "M66 20L108 92H24Z" },
    { slot: "a", d: "M34 38L66 92H2Z" },
    { slot: "c", d: "M34 38L45 57H23ZM66 20L78 41H54Z" },
  ],
} satisfies Record<string, Shape[]>;

export type SceneName = keyof typeof scenes;

export const palettes = {
  onDark: { a: "#0088D1", b: "#03A9F5", c: "#F6B93B", d: "#FFFFFF" },
  onVat: { a: "#16205E", b: "#03A9F5", c: "#F6B93B", d: "#FFFFFF" },
  onLight: { a: "#0088D1", b: "#03A9F5", c: "#F6B93B", d: "#16205E" },
  onGold: { a: "#16205E", b: "#0088D1", c: "#03A9F5", d: "#FFFFFF" },
} satisfies Record<string, Palette>;

const KEYS: [Slot, number, number, number][] = [
  ["a", 255, 0, 0],
  ["b", 0, 255, 0],
  ["c", 0, 0, 255],
  ["d", 255, 255, 0],
];

/** Rasterises a scene once and returns a lookup in 0..1 coordinates. */
const cache = new Map<SceneName, (u: number, v: number) => Slot | null>();

export function sampler(name: SceneName) {
  const hit = cache.get(name);
  if (hit) return hit;
  const N = 440;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = N;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  // 5% margin so shapes may poke slightly outside the box
  ctx.scale(N / 110, N / 110);
  ctx.translate(5, 5);
  for (const shape of scenes[name] as Shape[]) {
    const key = KEYS.find((k) => k[0] === shape.slot);
    if (!key) continue;
    ctx.fillStyle = `rgb(${key[1]},${key[2]},${key[3]})`;
    ctx.fill(new Path2D(shape.d));
  }
  const { data } = ctx.getImageData(0, 0, N, N);
  const lookup = (u: number, v: number): Slot | null => {
    const x = Math.floor(((u * 100 + 5) / 110) * N);
    const y = Math.floor(((v * 100 + 5) / 110) * N);
    if (x < 0 || y < 0 || x >= N || y >= N) return null;
    const i = (y * N + x) * 4;
    if (data[i + 3] < 128) return null;
    let best: Slot = "a";
    let bestDistance = Infinity;
    for (const [slot, r, g, b] of KEYS) {
      const d = (data[i] - r) ** 2 + (data[i + 1] - g) ** 2 + (data[i + 2] - b) ** 2;
      if (d < bestDistance) [bestDistance, best] = [d, slot];
    }
    return best;
  };
  cache.set(name, lookup);
  return lookup;
}
