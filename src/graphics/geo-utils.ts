export type Point = readonly [number, number];

/**
 * A single quadratic-Bézier arc between two points, bowed perpendicular to the
 * chord by `bow` (fraction of chord length; positive bows "up" in SVG space,
 * i.e. toward smaller y). Hand-authored curvature, not a geodesic — the routes
 * here are art-directed, not cartographically derived.
 */
export function arcPath(p0: Point, p1: Point, bow: number): string {
  const control = arcControlPoint(p0, p1, bow);
  return `M ${p0[0]} ${p0[1]} Q ${control[0]} ${control[1]} ${p1[0]} ${p1[1]}`;
}

export function arcControlPoint(p0: Point, p1: Point, bow: number): Point {
  const [x0, y0] = p0;
  const [x1, y1] = p1;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  // perpendicular unit vector
  const nx = -dy / len;
  const ny = dx / len;
  return [mx + nx * len * bow, my + ny * len * bow];
}

/** Point and tangent angle (degrees, 0 = pointing toward +x) at parameter t on a quadratic Bézier. */
export function pointOnQuadratic(p0: Point, control: Point, p1: Point, t: number) {
  const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * control[0] + t ** 2 * p1[0];
  const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * control[1] + t ** 2 * p1[1];
  const tx = 2 * (1 - t) * (control[0] - p0[0]) + 2 * t * (p1[0] - control[0]);
  const ty = 2 * (1 - t) * (control[1] - p0[1]) + 2 * t * (p1[1] - control[1]);
  const angle = (Math.atan2(ty, tx) * 180) / Math.PI;
  return { point: [x, y] as Point, angle };
}

/** Chains several points into one smooth path of quadratic-Bézier segments. */
export function multiArcPath(points: readonly Point[], bows: readonly number[]): string {
  if (points.length < 2) return '';
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const control = arcControlPoint(points[i], points[i + 1], bows[i] ?? bows[0] ?? 0);
    d += ` Q ${control[0]} ${control[1]} ${points[i + 1][0]} ${points[i + 1][1]}`;
  }
  return d;
}

export function percent(value: number, total: number): string {
  return `${(value / total) * 100}%`;
}
