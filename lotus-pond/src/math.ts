// Small math helpers: seeded RNG, 1D smooth noise, camera matrices.

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const TAU = Math.PI * 2;

export function wrapAngle(a: number): number {
  while (a > Math.PI) a -= TAU;
  while (a < -Math.PI) a += TAU;
  return a;
}

/** Smooth 1D value noise (period-free) built from a small random table. */
export class Noise1D {
  private t: Float32Array;
  constructor(seed: number) {
    const r = mulberry32(seed);
    this.t = new Float32Array(256);
    for (let i = 0; i < 256; i++) this.t[i] = r() * 2 - 1;
  }
  at(x: number): number {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * f * (f * (f * 6 - 15) + 10);
    const a = this.t[i & 255];
    const b = this.t[(i + 1) & 255];
    return a + (b - a) * u;
  }
  fbm(x: number): number {
    return this.at(x) * 0.62 + this.at(x * 2.13 + 17.3) * 0.28 + this.at(x * 4.37 + 41.1) * 0.10;
  }
}

/** Column-major 4x4 matrix for a camera at (0,0,h) looking down -z with +y up. */
export function viewProj(halfW: number, halfH: number, camH: number, near: number, far: number): Float32Array {
  const tx = halfW / camH;
  const ty = halfH / camH;
  const m = new Float32Array(16);
  // clip = P * T(0,0,-camH) * world
  m[0] = 1 / tx;
  m[5] = 1 / ty;
  m[10] = -(far + near) / (far - near);
  m[11] = -1;
  m[14] = -2 * far * near / (far - near);
  // translate: z_view = z - camH  -> add column 2 * (-camH)
  // clip.z = m10*(z-camH) + m14 ; clip.w = -(z-camH)
  // fold into world->clip: m[14] += m10*(-camH) ; m[15] = camH
  m[14] += m[10] * -camH;
  m[15] = camH;
  return m;
}

/** World rect -> clip space (ortho, z squashed to 0). */
export function orthoRect(minX: number, minY: number, sx: number, sy: number): Float32Array {
  const m = new Float32Array(16);
  m[0] = 2 / sx;
  m[5] = 2 / sy;
  m[10] = 0.0001;
  m[12] = -1 - (2 * minX) / sx;
  m[13] = -1 - (2 * minY) / sy;
  m[15] = 1;
  return m;
}

export function dist2(ax: number, ay: number, bx: number, by: number): number {
  const dx = ax - bx;
  const dy = ay - by;
  return Math.sqrt(dx * dx + dy * dy);
}
