// Utilitários para os traçados (caminhos SVG "M x y L x y ... Z").

export interface Pt { x: number; y: number }

export function parsePath(d: string): Pt[] {
  const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
  const pts: Pt[] = [];
  for (let i = 0; i + 1 < nums.length; i += 2) pts.push({ x: nums[i], y: nums[i + 1] });
  if (pts.length && /Z\s*$/i.test(d)) pts.push(pts[0]);
  return pts;
}

/** Pontos do traçado e posição relativa (0–1) de cada um ao longo da volta. */
export function samplePath(d: string) {
  const pts = parsePath(d);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  const total = cum[cum.length - 1] || 1;
  const t = cum.map((c) => c / total);
  // A interpolação exige entradas estritamente crescentes.
  for (let i = 1; i < t.length; i++) if (t[i] <= t[i - 1]) t[i] = t[i - 1] + 1e-6;
  return { pts, t, total };
}
