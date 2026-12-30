export type Block = { c: number; r: number; w: number; h: number };

/**
 * Traces the outline of a set of grid blocks as one SVG path with rounded
 * corners, inside and out, so neighbouring blocks melt into a single shape.
 */
export function mergeCells(blocks: Block[], radius = 0.24): string {
  const filled = new Set<string>();
  for (const b of blocks)
    for (let r = b.r; r < b.r + b.h; r++)
      for (let c = b.c; c < b.c + b.w; c++) filled.add(`${c},${r}`);
  const has = (c: number, r: number) => filled.has(`${c},${r}`);

  type P = [number, number];
  const next = new Map<string, P[]>();
  const edge = (a: P, b: P) => {
    const k = a.join();
    next.set(k, [...(next.get(k) ?? []), b]);
  };
  for (const key of filled) {
    const [c, r] = key.split(",").map(Number);
    if (!has(c, r - 1)) edge([c, r], [c + 1, r]);
    if (!has(c + 1, r)) edge([c + 1, r], [c + 1, r + 1]);
    if (!has(c, r + 1)) edge([c + 1, r + 1], [c, r + 1]);
    if (!has(c - 1, r)) edge([c, r + 1], [c, r]);
  }

  let path = "";
  while (next.size) {
    const start = next.keys().next().value!.split(",").map(Number) as P;
    const points: P[] = [];
    let at = start;
    let dir: P = [0, 0];
    do {
      const k = at.join();
      const options = next.get(k)!;
      // Where two blocks touch at a corner, turn left so they join
      const pick =
        options.length > 1
          ? Math.max(
              0,
              options.findIndex(
                (o) => dir[0] * (o[1] - at[1]) - dir[1] * (o[0] - at[0]) < 0,
              ),
            )
          : 0;
      const [to] = options.splice(pick, 1);
      if (!options.length) next.delete(k);
      const turn: P = [to[0] - at[0], to[1] - at[1]];
      if (turn[0] !== dir[0] || turn[1] !== dir[1]) points.push(at);
      dir = turn;
      at = to;
    } while (at[0] !== start[0] || at[1] !== start[1]);

    points.forEach((p, i) => {
      const before = points[(i + points.length - 1) % points.length];
      const after = points[(i + 1) % points.length];
      const toward = (q: P): P => [
        p[0] + Math.sign(q[0] - p[0]) * radius,
        p[1] + Math.sign(q[1] - p[1]) * radius,
      ];
      const a = toward(before);
      const b = toward(after);
      const cross = (p[0] - before[0]) * (after[1] - p[1]) - (p[1] - before[1]) * (after[0] - p[0]);
      path += `${i ? "L" : "M"}${a.join(" ")}A${radius} ${radius} 0 0 ${cross > 0 ? 1 : 0} ${b.join(" ")}`;
    });
    path += "Z";
  }
  return path;
}
