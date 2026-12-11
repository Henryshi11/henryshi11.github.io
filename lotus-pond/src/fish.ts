import { GL, Program, Mesh } from './gl';
import { GLSL_COMMON } from './shaders/common';
import { Noise1D, mulberry32, clamp, lerp, wrapAngle, TAU } from './math';

// ------------------------------------------------------------------------------------------
// Koi / pond fish. Every fish is a skinned 2D mesh (top-down view): a spine curve driven by a
// travelling wave + turning curvature, a width profile, a flowing tail fin and two pairs of
// flapping fins. The mesh is drawn into the "fish layer" which the water pass refracts.
// ------------------------------------------------------------------------------------------

const FISH_VS = `
layout(location = 0) in vec2 aG;                       // (u along part 0..1, v across -1..1)
uniform int uPart;                // 0 body, 1 tail, 2 pectoral, 3 pelvic
uniform float uSide;              // fin side (-1 / +1)
uniform vec2 uPos;
uniform float uHead, uL, uPhase, uAmp, uBend, uFinPh, uWid;
uniform vec2 uHalf;
uniform float uCamH, uDepth;
uniform int uMode;                // 0 = screen layer, 1 = shadow into the dyn rect
uniform vec4 uDyn;
uniform vec2 uShadowOff;
out vec2 vG;
out float vS;
out vec2 vNrm;

vec2 spineP(float s){
  float env = 0.10 + 0.90 * pow(clamp(s / 1.34, 0.0, 1.0), 1.5);
  float lat = uAmp * env * sin(uPhase - 6.2831853 * 0.8 * s) + uBend * s * s;
  return vec2(-s, lat);
}
vec2 spineT(float s){ return normalize(spineP(s + 0.012) - spineP(max(s - 0.012, 0.0))); }
float bodyW(float s){
  float a = s < 0.30 ? sqrt(max(0.0, 1.0 - pow(1.0 - s / 0.30, 2.0))) : 1.0 - 0.88 * pow(smoothstep(0.30, 1.0, s), 0.9);
  return 0.108 * a * uWid;
}

void main(){
  float u = aG.x, v = aG.y;
  vec2 p; vec2 nrm = vec2(0.0, 1.0);
  float sBody = 0.0;
  if (uPart == 0){
    float s = u;
    vec2 T = spineT(s); vec2 N = vec2(T.y, -T.x);
    p = spineP(s) + N * v * bodyW(s);
    nrm = N; sBody = s;
  } else if (uPart == 1){
    float lenV = 0.42 * (0.78 + 0.22 * pow(abs(v), 1.4));
    float s = 1.0 + u * lenV;
    vec2 sp = spineP(s);
    sp.y += 0.035 * sin(uPhase * 1.0 - 6.2831853 * 0.8 * s + v * 1.9) * u * u;
    vec2 T = spineT(1.0 + u * 0.3); vec2 N = vec2(T.y, -T.x);
    float hw = 0.012 + 0.165 * pow(u, 0.80) * uWid;
    p = sp + N * v * hw; nrm = N; sBody = s;
  } else {
    float sb = uPart == 2 ? 0.30 : 0.60;
    float sc = uPart == 2 ? 1.0 : 0.62;
    vec2 T = spineT(sb); vec2 N = vec2(T.y, -T.x);
    vec2 base = spineP(sb) + N * uSide * bodyW(sb) * 0.85;
    float beta = (uPart == 2 ? 0.62 : 0.50) + 0.30 * sin(uFinPh + (uSide > 0.0 ? 0.8 : 0.0)) * (uPart == 2 ? 1.0 : 0.6);
    vec2 d = normalize(T * cos(beta) + N * uSide * sin(beta));
    vec2 pd = vec2(-d.y, d.x);
    float Lf = 0.20 * sc;
    float hw = 0.052 * sc * pow(sin(3.14159 * pow(max(u, 0.001), 0.62)), 0.8) * uWid;
    float fl = 0.022 * sin(uFinPh * 1.3 - u * 3.0 + uSide) * u * u;
    p = base + d * (u * Lf) + pd * (v * hw + fl);
    nrm = N * uSide; sBody = sb;
  }
  vec2 loc = (p - spineP(0.30)) * uL;
  float c = cos(uHead), s2 = sin(uHead);
  mat2 R = mat2(c, s2, -s2, c);
  vec2 w = uPos + R * loc;
  vNrm = R * nrm;
  vG = aG; vS = sBody;
  vec2 ndc;
  if (uMode == 0) ndc = w * (uCamH / (uCamH + uDepth)) / uHalf;
  else ndc = ((w + uShadowOff) - uDyn.xy) / uDyn.zw * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
}`;

const FISH_FS = `
${GLSL_COMMON}
in vec2 vG; in float vS; in vec2 vNrm;
out vec4 o;
uniform int uPart, uMode;
uniform vec3 uBase, uP1, uP2, uFinCol, uSunW, uSunCol, uSkyAmb;
uniform vec4 uPat;          // seed, amt1, amt2, tancho
uniform float uL;

void main(){
  float u = vG.x, v = vG.y, av = abs(v);
  float a;
  if (uPart == 0) a = smoothstep(1.0, 0.80, av);
  else if (uPart == 1) {
    float ray = 0.86 + 0.14 * cos(v * 22.0 + 2.0 * vnoise(vec2(u * 6.0, v * 3.0 + uPat.x)));
    a = 0.50 * smoothstep(0.0, 0.10, u) * (1.0 - 0.94 * smoothstep(0.35, 1.0, u)) * smoothstep(1.0, 0.55, av) * ray;
  } else {
    float ray = 0.88 + 0.12 * cos(v * 16.0 + 1.5 * vnoise(vec2(u * 5.0, v * 2.0 + uPat.x)));
    a = 0.45 * smoothstep(0.0, 0.14, u) * (1.0 - 0.92 * smoothstep(0.45, 1.0, u)) * smoothstep(1.0, 0.55, av) * ray;
  }
  if (uMode == 1){ o = vec4(0.0, a * (uPart == 0 ? 0.95 : 0.25), 0.0, 0.0); return; }
  vec3 albedo;
  float nz = 1.0;
  vec3 n3 = vec3(0.0, 0.0, 1.0);
  if (uPart == 0){
    vec2 q = vec2(vS * 3.1, v * 0.9) + uPat.x * 17.0;
    q += 0.85 * vec2(fbm3(q * 1.3 + 3.1), fbm3(q * 1.3 + 8.7)) - 0.4;
    float n1 = fbm(q * 1.05);
    float t1 = mix(0.66, 0.44, uPat.y);
    float m1 = smoothstep(t1, t1 + 0.055, n1);
    float n2 = fbm(q * 1.9 + 11.0);
    float t2 = mix(0.74, 0.50, uPat.z);
    float m2 = smoothstep(t2, t2 + 0.05, n2) * (0.35 + 0.65 * m1);
    albedo = mix(uBase, uP1, m1);
    albedo = mix(albedo, uP2, m2 * step(0.001, uPat.z));
    // tancho spot on the head
    float hd = length(vec2((vS - 0.12) * 3.0, v * 1.1));
    albedo = mix(albedo, uP1, uPat.w * smoothstep(0.62, 0.50, hd));
    // dorsal ridge is slightly deeper / more saturated, flanks lighter
    albedo *= 1.0 - 0.16 * smoothstep(0.55, 0.0, av);
    // scales: soft lattice
    vec2 sc = vec2(vS * uL * 95.0, v * uL * 38.0);
    sc.x += floor(sc.y) * 0.5;
    vec2 f = fract(sc) - 0.5;
    albedo *= 1.0 - 0.10 * smoothstep(0.30, 0.52, length(f)) * smoothstep(0.1, 0.4, vS);
    // eyes
    vec2 e = vec2((vS - 0.14) * 13.0, (av - 0.72) * 9.0);
    albedo = mix(albedo, vec3(0.012, 0.012, 0.015), smoothstep(1.0, 0.6, length(e)) * smoothstep(0.55, 0.68, av));
    nz = sqrt(max(0.0, 1.0 - v * v));
    n3 = normalize(vec3(vNrm * v * 0.95, nz + 0.05));
  } else {
    albedo = mix(uFinCol, uBase, 0.25);
    nz = 0.8;
    n3 = vec3(0.0, 0.0, 1.0);
  }
  float dif = max(dot(n3, uSunW), 0.0);
  vec3 lit = albedo * (uSkyAmb * (0.85 + 0.25 * nz) + uSunCol * dif * 0.50);
  // wet sheen along the back + soft rim of belly shadow
  if (uPart == 0){
    lit += uSunCol * 0.10 * pow(max(dot(n3, normalize(uSunW + vec3(0.0, 0.0, 1.0))), 0.0), 18.0);
    lit *= 0.72 + 0.28 * nz;
  } else {
    lit += albedo * uSkyAmb * 0.2;
  }
  o = vec4(lit * a, a);
}`;

// ------------------------------------------------------------------------------------------

export interface FishType { base: number[]; p1: number[]; p2: number[]; fin: number[]; amt1: number; amt2: number; tancho: number }
const rgb = (r: number, g: number, b: number) => [Math.pow(r, 2.2), Math.pow(g, 2.2), Math.pow(b, 2.2)];

const TYPES: FishType[] = [
  // kohaku: white with red-orange
  { base: rgb(0.93, 0.92, 0.88), p1: rgb(0.88, 0.30, 0.10), p2: rgb(0.1, 0.1, 0.1), fin: rgb(0.95, 0.88, 0.8), amt1: 0.55, amt2: 0, tancho: 0 },
  // sanke: white, red, black
  { base: rgb(0.92, 0.91, 0.86), p1: rgb(0.90, 0.38, 0.12), p2: rgb(0.06, 0.06, 0.07), fin: rgb(0.9, 0.86, 0.8), amt1: 0.45, amt2: 0.45, tancho: 0 },
  // ogon: metallic gold
  { base: rgb(0.86, 0.62, 0.20), p1: rgb(0.94, 0.76, 0.34), p2: rgb(0.1, 0.1, 0.1), fin: rgb(0.95, 0.78, 0.45), amt1: 0.5, amt2: 0, tancho: 0 },
  // orange (hi)
  { base: rgb(0.92, 0.45, 0.14), p1: rgb(0.96, 0.62, 0.26), p2: rgb(0.1, 0.1, 0.1), fin: rgb(0.96, 0.62, 0.34), amt1: 0.5, amt2: 0, tancho: 0 },
  // chagoi: olive bronze
  { base: rgb(0.50, 0.40, 0.20), p1: rgb(0.66, 0.54, 0.26), p2: rgb(0.1, 0.1, 0.1), fin: rgb(0.66, 0.56, 0.34), amt1: 0.5, amt2: 0, tancho: 0 },
  // tancho: white with a red head crown
  { base: rgb(0.94, 0.93, 0.90), p1: rgb(0.88, 0.22, 0.12), p2: rgb(0.1, 0.1, 0.1), fin: rgb(0.96, 0.92, 0.88), amt1: 0.0, amt2: 0, tancho: 1 },
  // yellow-white cream
  { base: rgb(0.95, 0.86, 0.60), p1: rgb(0.96, 0.62, 0.26), p2: rgb(0.1, 0.1, 0.1), fin: rgb(0.96, 0.9, 0.7), amt1: 0.3, amt2: 0, tancho: 0 },
];

interface FishState {
  x: number; y: number; th: number;
  speed: number; tSpeed: number;
  wx: number; wy: number; wpT: number;
  panic: number; phase: number; finPh: number;
  turn: number; kappa: number;
  L: number; wid: number; amp0: number;
  type: FishType; seed: number;
  nz: Noise1D; nz2: Noise1D; t: number;
  group: number; leader: boolean; dx: number; dy: number;
  rank: number;
}

function buildGrid(nu: number, nv: number): { g: Float32Array; idx: Uint16Array } {
  const g = new Float32Array((nu + 1) * (nv + 1) * 2);
  let k = 0;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { g[k++] = i / nu; g[k++] = (j / nv) * 2 - 1; }
  const idx: number[] = [];
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  return { g, idx: new Uint16Array(idx) };
}

export interface Grain { x: number; y: number; vx: number; vy: number; age: number; life: number }

export class FishSystem {
  fish: FishState[] = [];
  readonly grains: Grain[] = [];
  private feedRng = mulberry32(14821);
  private wakes: { x: number; y: number; k: number }[] = [];
  private prog: Program;
  private body: Mesh; private tail: Mesh; private fin: Mesh;
  halfW = 1.78; halfH = 1;
  private rng: () => number;
  private time = 0;
  /** soft swim region is a little larger than the visible view so that fish glide on and off screen */
  private regionX = 1; private regionY = 1;

  constructor(private gl: GL, count: number, seed = 77) {
    this.prog = new Program(gl, FISH_VS, FISH_FS, 'fish');
    const b = buildGrid(30, 8), t = buildGrid(12, 10), f = buildGrid(8, 6);
    this.body = new Mesh(gl, [{ loc: 0, size: 2, data: b.g }], b.idx);
    this.tail = new Mesh(gl, [{ loc: 0, size: 2, data: t.g }], t.idx);
    this.fin = new Mesh(gl, [{ loc: 0, size: 2, data: f.g }], f.idx);
    this.rng = mulberry32(seed);
    this.spawn(count);
  }

  private spawn(count: number): void {
    const r = this.rng;
    this.fish = [];
    let group = 0;
    for (let i = 0; i < count; i++) {
      const type = TYPES[Math.floor(r() * TYPES.length * 0.999)];
      const L = lerp(0.20, 0.34, Math.pow(r(), 0.8));
      const inGroup = i > 0 && r() < 0.30;
      if (!inGroup) group++;
      const leader = !inGroup;
      const f: FishState = {
        x: (r() * 2 - 1) * 1.5, y: (r() * 2 - 1) * 0.9, th: r() * TAU,
        speed: 0.1, tSpeed: 0.1, wx: 0, wy: 0, wpT: 0,
        panic: 0, phase: r() * TAU, finPh: r() * TAU, turn: 0, kappa: 0,
        L, wid: lerp(0.85, 1.12, r()), amp0: lerp(0.8, 1.2, r()),
        type, seed: r() * 10, nz: new Noise1D(1000 + i * 7), nz2: new Noise1D(2000 + i * 13), t: r() * 100,
        group, leader, dx: (r() - 0.5) * 0.5, dy: (r() - 0.5) * 0.5, rank: r(),
      };
      this.fish.push(f);
    }
    // fish in a group start near their leader
    for (const f of this.fish) {
      if (!f.leader) {
        const l = this.leaderOf(f);
        f.x = l.x + f.dx; f.y = l.y + f.dy; f.th = l.th + (this.rng() - 0.5) * 0.6;
      }
    }
    this.fish.sort((a, b) => a.rank - b.rank);
  }

  private leaderOf(f: FishState): FishState {
    const l = this.fish.find((o) => o.group === f.group && o.leader);
    if (!l) { f.leader = true; return f; }
    return l;
  }
  private placed = false;
  setBounds(halfW: number, halfH: number): void {
    this.halfW = halfW; this.halfH = halfH;
    this.regionX = halfW * 1.02; this.regionY = halfH * 0.96;
    if (!this.placed) {
      // first layout: spread the school over the actual swim region
      this.placed = true;
      const r = this.rng;
      for (const f of this.fish) if (f.leader) { f.x = (r() * 2 - 1) * this.regionX * 0.9; f.y = (r() * 2 - 1) * this.regionY * 0.9; }
      for (const f of this.fish) if (!f.leader) { const l = this.leaderOf(f); f.x = l.x + f.dx; f.y = l.y + f.dy; }
    }
    for (const f of this.fish) this.pickWaypoint(f, true);
  }

  /** change the school size at run time; newcomers swim in from outside the view */
  setCount(n: number): void {
    if (n === this.fish.length) return;
    if (n < this.fish.length) { this.fish.length = n; return; }
    const r = this.rng;
    const add = n - this.fish.length;
    const grp = this.fish.reduce((m, f) => Math.max(m, f.group), 0);
    for (let i = 0; i < add; i++) {
      const type = TYPES[Math.floor(r() * TYPES.length * 0.999)];
      const side = r() < 0.5 ? -1 : 1;
      const f: FishState = {
        x: side * (this.regionX + 0.3), y: (r() * 2 - 1) * this.regionY * 0.8, th: side < 0 ? 0 : Math.PI, speed: 0.15, tSpeed: 0.15,
        wx: 0, wy: 0, wpT: 0, panic: 0, phase: r() * TAU, finPh: r() * TAU, turn: 0, kappa: 0,
        L: lerp(0.20, 0.34, Math.pow(r(), 0.8)), wid: lerp(0.85, 1.12, r()), amp0: lerp(0.8, 1.2, r()),
        type, seed: r() * 10, nz: new Noise1D(5000 + this.fish.length * 7), nz2: new Noise1D(6000 + this.fish.length * 13), t: r() * 100,
        group: grp + 1 + i, leader: true, dx: 0, dy: 0, rank: r(),
      };
      this.pickWaypoint(f, true);
      this.fish.push(f);
    }
    this.fish.sort((a, b) => a.rank - b.rank);
  }

  private pickWaypoint(f: FishState, any = false): void {
    const r = this.rng;
    const rx = this.regionX, ry = this.regionY;
    const lead = !f.leader ? (this.fish.find((o) => o.group === f.group && o.leader) ?? null) : null;
    if (!f.leader && !lead) f.leader = true;
    if (lead) {
      f.wx = lead.wx + f.dx; f.wy = lead.wy + f.dy; f.wpT = 4 + r() * 6;
      f.dx = (r() - 0.5) * 0.55; f.dy = (r() - 0.5) * 0.55;
      return;
    }
    let best: { x: number; y: number; s: number } | null = null;
    for (let k = 0; k < 14; k++) {
      let wx: number, wy: number;
      if (any || k > 9) { wx = (r() * 2 - 1) * rx; wy = (r() * 2 - 1) * ry; }
      else {
        const dist = 0.5 + r() * 1.3;
        const ang = f.th + (r() - 0.5) * 2.4;
        wx = f.x + Math.cos(ang) * dist; wy = f.y + Math.sin(ang) * dist;
      }
      if ((wx * wx) / (rx * rx) + (wy * wy) / (ry * ry) >= 0.92) continue;
      // prefer open water: far from where the others are / are heading
      let m = 9;
      for (const o of this.fish) {
        if (o === f) continue;
        m = Math.min(m, Math.hypot(o.x - wx, o.y - wy), Math.hypot(o.wx - wx, o.wy - wy));
      }
      if (!best || m > best.s) best = { x: wx, y: wy, s: m };
    }
    if (best) { f.wx = best.x; f.wy = best.y; f.wpT = 7 + r() * 14; return; }
    f.wx = (r() - 0.5) * rx; f.wy = (r() - 0.5) * ry; f.wpT = 8;
  }

  feed(x: number, y: number): void {
    const rnd = this.feedRng;
    // Cap the flock's search cost even if the pointer stays down.
    if (this.grains.length > 25) this.grains.splice(0, this.grains.length - 25);
    for (let i = 0; i < 7; i++) {
      const angle = (i + rnd()) * TAU / 7, r = .018 + .084 * rnd();
      const vx = Math.cos(angle) * r, vy = Math.sin(angle) * r;
      this.grains.push({ x: x + vx, y: y + vy, vx, vy, age: 0, life: 10 + rnd() * 5 });
    }
  }

  /** a click: nearby fish bolt away */
  scare(x: number, y: number, radius = 0.95): void {
    for (const f of this.fish) {
      const dx = f.x - x, dy = f.y - y;
      const d = Math.hypot(dx, dy);
      if (d < radius) {
        const k = 1 - d / radius;
        if (f.panic < .3 && this.wakes.length < 12) this.wakes.push({x: f.x, y: f.y, k});
        f.panic = Math.max(f.panic, 0.55 + 0.45 * k);
        f.wx = f.x + (dx / (d + 1e-3)) * (1.1 + this.rng() * 0.8) + (this.rng() - 0.5) * 0.4;
        f.wy = f.y + (dy / (d + 1e-3)) * (1.1 + this.rng() * 0.8) + (this.rng() - 0.5) * 0.4;
        f.wpT = 3.5 + this.rng() * 2;
      }
    }
  }

  /** returns positions of fish that just started a dash (for wake ripples) */
  update(dt: number): { x: number; y: number; k: number }[] {
    this.time += dt;
    const wakes = this.wakes;
    this.wakes = [];
    for (let i = this.grains.length - 1; i >= 0; --i) {
      const g = this.grains[i];
      g.age += dt;
      if (g.age >= g.life) { this.grains.splice(i, 1); continue; }
      const speed = 1.5 * Math.exp(-1.7 * g.age);
      g.x += dt * (g.vx * speed + .006 * Math.cos(g.y * 5 + this.time * .8));
      g.y += dt * (g.vy * speed + .008 * Math.sin(g.x * 7 - this.time * .81));
    }
    const rx = this.regionX, ry = this.regionY;
    for (const f of this.fish) {
      f.t += dt;
      const wasPanic = f.panic;
      f.panic = Math.max(0, f.panic - dt / 2.6);
      f.wpT -= dt;
      const toW = Math.hypot(f.wx - f.x, f.wy - f.y);
      if (f.wpT <= 0 || toW < 0.12) this.pickWaypoint(f);

      // desired heading: waypoint + wander
      let des = Math.atan2(f.wy - f.y, f.wx - f.x) + f.nz.fbm(f.t * 0.23) * 0.7;
      // Target a single morsel. Use the tip of the head for the bite,
      // allowing the rest of the body and the tail to follow in an arc.
      let morsel = -1, distance = 1.06 + f.rank * .92;
      if (f.panic < .02) for (let i = 0; i < this.grains.length; i++) {
        const g = this.grains[i];
        const d = Math.hypot(g.x - f.x, g.y - f.y);
        if (d < distance) { distance = d; morsel = i; }
      }
      if (morsel !== -1) {
        const g = this.grains[morsel];
        des = Math.atan2(g.y - f.y, g.x - f.x);
        const tip = f.L * .30;
        if (g.age > .38 && Math.hypot(f.x + Math.cos(f.th) * tip - g.x, f.y + Math.sin(f.th) * tip - g.y) < .061) {
          wakes.push({x: g.x, y: g.y, k: 1.5});
          this.grains.splice(morsel, 1);
        }
      }
      // separation from neighbours
      let sx = 0, sy = 0;
      for (const o of this.fish) {
        if (o === f) continue;
        const dx = f.x - o.x, dy = f.y - o.y, d = Math.hypot(dx, dy);
        const sep = 0.26 + 0.7 * (f.L + o.L) * 0.5;
        if (d < sep && d > 1e-4) { const w = (1 - d / sep); sx += (dx / d) * w * w; sy += (dy / d) * w * w; }
      }
      // soft containment (only well outside the swim region)
      const ex = Math.abs(f.x) / (rx * 1.12), ey = Math.abs(f.y) / (ry * 1.10);
      const ex2 = Math.max(ex, ey);
      let wCont = 0;
      if (ex2 > 0.92) wCont = clamp((ex2 - 0.92) / 0.2, 0, 1);
      let vx = Math.cos(des), vy = Math.sin(des);
      const separation = morsel === -1 ? 1.6 : .43;
      vx += sx * separation; vy += sy * separation;
      if (wCont > 0) {
        const ca = Math.atan2(-f.y * 0.8, -f.x);
        vx = vx * (1 - wCont) + Math.cos(ca) * wCont * 1.5; vy = vy * (1 - wCont) + Math.sin(ca) * wCont * 1.5;
      }
      if (f.panic > 0.02 && wasPanic > 0) {
        // flight heading toward the escape waypoint, ignores neighbours
        vx = Math.cos(Math.atan2(f.wy - f.y, f.wx - f.x)); vy = Math.sin(Math.atan2(f.wy - f.y, f.wx - f.x));
      }
      const target = Math.atan2(vy, vx);
      const diff = wrapAngle(target - f.th);
      const intent = morsel === -1 ? f.panic : .46;
      const maxTurn = lerp(1.25, 7.5, clamp(intent * 1.4, 0, 1)) * (0.55 + 0.45 * clamp(f.speed / 0.12, 0, 1));
      let tr = clamp(diff * lerp(1.6, 6, intent), -maxTurn, maxTurn);
      f.turn += (tr - f.turn) * (1 - Math.exp(-dt * lerp(2.2, 9, intent)));
      f.th += f.turn * dt;

      // speed: slow cruising with glides, quick darts when scared
      const glide = 0.5 + 0.5 * f.nz2.fbm(f.t * 0.11 + 3.0);
      const cruise = lerp(0.045, 0.19, glide * glide * 1.2 + 0.1);
      let ts = cruise * (1 - 0.35 * clamp(Math.abs(diff) / 1.2, 0, 1));
      if (!f.leader) {
        const l = this.leaderOf(f);
        const dl = Math.hypot(l.x - f.x, l.y - f.y);
        ts = lerp(l.speed, ts, 0.3) * (0.85 + 0.35 * clamp(dl / 0.8, 0, 1));
      }
      ts = Math.max(ts, 0.04);
      if (morsel !== -1) ts = clamp(distance * .95, .06, .28 + .16 * f.rank) * (1 - .68 * clamp(Math.abs(diff), 0, 1));
      f.tSpeed = lerp(ts, 0.95 + 0.4 * f.panic, clamp(f.panic * 1.5, 0, 1));
      const ac = morsel !== -1 ? 4.6 : f.tSpeed > f.speed ? (f.panic > 0.3 ? 6.5 : 1.1) : 1.0;
      f.speed += (f.tSpeed - f.speed) * (1 - Math.exp(-dt * ac));
      f.x += Math.cos(f.th) * f.speed * dt;
      f.y += Math.sin(f.th) * f.speed * dt;

      // body motion state
      const freq = 0.75 + 3.4 * clamp(f.speed / 0.45, 0, 1.7) + 0.0;
      f.phase += dt * TAU * freq;
      f.finPh += dt * TAU * (0.9 + 0.9 * clamp(f.speed / 0.3, 0, 1.4));
      const kap = clamp(f.turn / Math.max(f.speed, 0.06), -3.2, 3.2);
      f.kappa += (kap - f.kappa) * (1 - Math.exp(-dt * 4));
    }
    return wakes;
  }

  private setUniforms(f: FishState, camH: number, depth: number, mode: number, sw: [number, number], dyn: number[] | null, env: { sunW: number[]; sunCol: number[]; skyAmb: number[] }): void {
    const p = this.prog;
    const spd = clamp(f.speed / 0.5, 0, 1.6);
    const amp = (0.030 + 0.085 * Math.min(spd, 1)) * f.amp0;
    const bend = clamp(f.kappa * 0.5 * f.L, -0.3, 0.3);
    p.f('uPos', f.x, f.y).f('uHead', f.th).f('uL', f.L).f('uPhase', f.phase).f('uAmp', amp)
      .f('uBend', bend).f('uFinPh', f.finPh).f('uWid', f.wid)
      .f('uHalf', this.halfW, this.halfH).f('uCamH', camH).f('uDepth', depth).i('uMode', mode)
      .f('uShadowOff', sw[0], sw[1]);
    if (dyn) p.f('uDyn', dyn[0], dyn[1], dyn[2], dyn[3]);
    const t = f.type;
    p.f('uBase', t.base[0], t.base[1], t.base[2]).f('uP1', t.p1[0], t.p1[1], t.p1[2]).f('uP2', t.p2[0], t.p2[1], t.p2[2])
      .f('uFinCol', t.fin[0], t.fin[1], t.fin[2])
      .f('uPat', f.seed, t.amt1, t.amt2, t.tancho)
      .f('uSunW', env.sunW[0], env.sunW[1], env.sunW[2]).f('uSunCol', env.sunCol[0], env.sunCol[1], env.sunCol[2])
      .f('uSkyAmb', env.skyAmb[0], env.skyAmb[1], env.skyAmb[2]);
  }

  private drawParts(f: FishState, shadow: boolean): void {
    const p = this.prog;
    if (!shadow) {
      for (const sd of [-1, 1]) { p.i('uPart', 3).f('uSide', sd); this.fin.draw(); }
      for (const sd of [-1, 1]) { p.i('uPart', 2).f('uSide', sd); this.fin.draw(); }
      p.i('uPart', 1); this.tail.draw();
    }
    p.i('uPart', 0); this.body.draw();
    if (shadow) { p.i('uPart', 1); this.tail.draw(); }
  }

  /** draws the fish layer (premultiplied) into the currently bound target */
  drawLayer(camH: number, depth: number, env: { sunW: number[]; sunCol: number[]; skyAmb: number[] }): void {
    const gl = this.gl;
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.prog.use();
    for (const f of this.fish) {
      this.setUniforms(f, camH, depth, 0, [0, 0], null, env);
      this.prog.f('uL', f.L);
      this.drawParts(f, false);
    }
    gl.disable(gl.BLEND);
  }

  /** soft shadows on the bed -> G channel of the occlusion target */
  drawShadows(dynRect: number[], sunLxy: [number, number], camH: number): void {
    const gl = this.gl;
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.MAX);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.colorMask(false, true, false, false);
    this.prog.use();
    const sw: [number, number] = [-sunLxy[0] * 0.17, -sunLxy[1] * 0.17];
    for (const f of this.fish) {
      this.setUniforms(f, camH, 0, 1, sw, dynRect, { sunW: [0, 0, 1], sunCol: [0, 0, 0], skyAmb: [0, 0, 0] });
      this.drawParts(f, true);
    }
    gl.colorMask(true, true, true, true);
    gl.blendEquation(gl.FUNC_ADD);
    gl.disable(gl.BLEND);
  }
}
