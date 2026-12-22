/**
 * The iron mask: a tiny ray-marched head, lit once and ordered-dithered down
 * to a handful of colours, the way a 1997 demo would have done it.
 */
type P = [number, number, number];
const box = (x: number, y: number, z: number, a: number, b: number, c: number, r: number) => {
  const X = Math.abs(x) - a + r, Y = Math.abs(y) - b + r, Z = Math.abs(z) - c + r;
  return Math.hypot(Math.max(X, 0), Math.max(Y, 0), Math.max(Z, 0)) + Math.min(Math.max(X, Y, Z), 0) - r;
};
const ell = (x: number, y: number, z: number, a: number, b: number, c: number) => {
  const k = Math.hypot(x / a, y / b, z / c), g = Math.hypot(x / (a * a), y / (b * b), z / (c * c));
  return g < 1e-6 ? -Math.min(a, b, c) : (k * (k - 1)) / g;
};
let mat = 0; // 0 iron, 1 cloth, 2 shadow inside the holes
function map(x: number, y: number, z: number): number {
  const ax = Math.abs(x);
  // plate: a skull shape with the front beaten flat, tapering to the jaw
  const w = y < 0 ? 0.7 + y * 0.2 : 0.7;
  let f = Math.max(ell(x, y, z, w, 0.94, 0.72), z - 0.6 + ax * ax * 0.35);
  f = Math.min(f, box(ax - 0.28, y - 0.3 - ax * 0.16, z - 0.55, 0.23, 0.055, 0.1, 0.03));      // brows
  f = Math.min(f, box(x, y + 0.02, z - 0.56 + y * 0.12, 0.085 - y * 0.06, 0.24, 0.13, 0.04));   // nose
  f = Math.min(f, box(ax - 0.42, y + 0.28, z - 0.42, 0.09, 0.2, 0.1, 0.05));                    // cheek plates
  const eye = box(ax - 0.27, y - 0.15 - ax * 0.12, z - 0.6, 0.15, 0.06, 0.3, 0.02);
  const mouth = box(x, y + 0.5, z - 0.6, 0.27, 0.1, 0.24, 0.02);
  const cut = Math.min(eye, mouth);
  let d = Math.max(f, -cut);
  const bars = box(((ax + 0.055) % 0.11) - 0.055, y + 0.5, z - 0.53 + ax * ax * 0.35, 0.026, 0.12, 0.03, 0.01);
  if (ax < 0.27) d = Math.min(d, bars);
  for (const [rx, ry] of [[0.52, 0.42], [0.56, -0.02], [0.36, -0.68], [0.12, 0.62]]) d = Math.min(d, Math.hypot(ax - rx, y - ry, z - (0.6 - rx * rx * 0.62 - ry * ry * 0.16)) - 0.045);
  mat = cut < 0.03 && f < -0.05 ? 2 : 0;
  // hood: a shell of cloth, opened at the front, with a soft point
  const o = ell(x, y - 0.1, z + 0.12, 1.0, 1.24 - Math.max(0, -y) * 0.1, 0.98);
  let h = Math.max(Math.abs(o) - 0.045 - 0.015 * Math.sin(ax * 14 + y * 5), -ell(x, y + 0.06, z - 0.75, 0.75, 1.03, 0.8));
  h = Math.min(h, Math.max(ell(x, y + 1.5, z + 0.1, 1.5, 0.62, 0.8) - 0.03 * Math.sin(x * 11), -(ell(x, y, z, 0.66, 1.1, 0.7))));
  if (h < d) { mat = 1; return h; }
  return d;
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);
const IRON: P[] = [[8, 10, 18], [38, 44, 60], [84, 94, 112], [140, 150, 164], [200, 206, 212], [255, 255, 255]];
const CLOTH: P[] = [[4, 14, 8], [6, 40, 18], [12, 84, 32], [28, 136, 52], [92, 196, 88], [180, 240, 150]];
const L: P = [-0.5, 0.62, 0.6];

/** Draw one frame. yaw and pitch in radians; glow 0..1 lights the eyes. */
export function drawMask(ctx: CanvasRenderingContext2D, img: ImageData, yaw: number, pitch: number, glow: number) {
  const { width: W, height: H, data } = img;
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const toObj = (x: number, y: number, z: number): P => { const y1 = y * cp - z * sp, z1 = y * sp + z * cp; return [x * cy - z1 * sy, y1, x * sy + z1 * cy]; };
  const [lx, ly, lz] = toObj(...L), [dx, dy, dz] = toObj(0, 0, -1);
  const e = 0.004;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const u = ((i + 0.5) / W - 0.5) * 2.9 * (W / H), v = (0.5 - (j + 0.5) / H) * 2.9;
    const q = (j * W + i) * 4;
    data[q + 3] = 0;
    if (u * u / 1.9 + v * v / 2.3 > 1) continue;
    const o = toObj(u, v, 1.6);
    let t = 0, hit = false;
    for (let s = 0; s < 64; s++) { const d = map(o[0] + dx * t, o[1] + dy * t, o[2] + dz * t); if (d < 0.004) { hit = true; break; } t += d * 0.8; if (t > 3.1) break; }
    if (!hit) continue;
    const x = o[0] + dx * t, y = o[1] + dy * t, z = o[2] + dz * t, m = mat;
    const a = map(x + e, y - e, z - e), b = map(x - e, y - e, z + e), c = map(x - e, y + e, z - e), d = map(x + e, y + e, z + e);
    let nx = a - b - c + d, ny = -a - b + c + d, nz = -a + b - c + d; const n = Math.hypot(nx, ny, nz) || 1; nx /= n; ny /= n; nz /= n;
    const di = Math.max(0, nx * lx + ny * ly + nz * lz);
    const hx = lx - dx, hy = ly - dy, hz = lz - dz, hn = Math.hypot(hx, hy, hz);
    const spc = Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hn), m === 1 ? 6 : 26);
    const th = BAYER[(j & 3) * 4 + (i & 3)];
    let r: P;
    if (m === 2 && y > 0) { const g = Math.max(0, 1 - Math.hypot(Math.abs(x) - 0.27, (y - 0.18) * 1.6) * 6) * glow + th * 0.3; r = g > 0.6 ? [230, 255, 190] : g > 0.3 ? [57, 255, 20] : g > 0.12 ? [10, 100, 20] : [2, 6, 4]; }
    else if (m === 2) r = [2, 6, 4];
    else { const k = m === 1 ? 0.08 + di * 0.62 + spc * 0.12 : 0.12 + di * 0.6 + spc * 0.55; const p = m === 1 ? CLOTH : IRON; r = p[Math.max(0, Math.min(5, Math.round(k * 5 + th)))]; }
    data[q] = r[0]; data[q + 1] = r[1]; data[q + 2] = r[2]; data[q + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}
