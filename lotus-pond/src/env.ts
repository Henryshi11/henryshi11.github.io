import { clamp, lerp, smoothstep, mulberry32 } from './math';

export type V3 = [number, number, number];
const mix3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];

export type WeatherMode = 'auto' | 'sunny' | 'rain';
export type LightMode = 'cycle' | 'day' | 'gold' | 'moon';

export interface Env {
  time: number;
  moon: number;
  gold: number;
  w: number;          // 0 sunny .. 1 rain (smoothed)
  rain: number;       // 0..1 rain intensity
  sun: V3;            // unit vector toward the sun (air)
  sunW: V3;           // same, refracted into water
  sunCol: V3;
  skyAmb: V3;
  skyZen: V3;
  skyHor: V3;
  scatter: V3;
  sigma: V3;
  fogCol: V3;
  fog: number;
  caustic: number;
  cloud: number;
  cloudBright: number;
  wind: number;
  ambAmp: number;
  rough: number;
  specI: number;
  wet: number;
  exposure: number;
  saturation: number;
  grade: V3;          // multiplicative tint
  rainRate: number;   // drops per second (whole domain)
  lightK: number;     // overall light level 0..1 (for plants / fish shading)
}

export class Weather {
  mode: WeatherMode = 'auto';
  light: LightMode = 'cycle';
  // An uninterrupted twelve-minute day runs behind every manually selected sky.
  private moon = 0;
  private gold = 0;
  w = 0;
  private target = 0;
  private t = 0;
  private rng = mulberry32(1234);
  private seg: { name: string; dur: number }[] = [];
  private segIdx = 0;
  private segT = 0;
  rainStrength = 1; // user scale for rain amount
  fixed: number | null = null; // test hook: pin the weather value
  /** seconds of sun before the first rain in auto mode (kept long so the sunny look is seen first) */
  constructor() {
    this.buildCycle(true);
  }
  private buildCycle(first = false): void {
    const r = this.rng;
    this.seg = [
      { name: 'sun', dur: first ? 200 + r() * 80 : 240 + r() * 180 },
      { name: 'toRain', dur: 45 + r() * 25 },
      { name: 'rain', dur: 110 + r() * 80 },
      { name: 'toSun', dur: 55 + r() * 35 },
    ];
    this.segIdx = 0;
    this.segT = 0;
  }
  setMode(m: WeatherMode): void {
    this.mode = m;
  }
  /** jump the smoothed value (used by tests) */
  force(w: number): void {
    this.w = w;
    this.target = w;
  }
  update(dt: number): void {
    this.t += dt;
    const daylight = Math.cos(this.t * Math.PI / 360);
    const night = 1 - smoothstep(-0.44, 0.01, daylight);
    const dusk = (1 - smoothstep(0.02, 0.58, daylight)) * (1 - night);
    const blend = 1 - Math.exp(-dt * 2.4);
    this.moon = lerp(this.moon, this.light === 'cycle' ? night : Number(this.light === 'moon'), blend);
    this.gold = lerp(this.gold, this.light === 'cycle' ? dusk : Number(this.light === 'gold'), blend);
    if (this.fixed !== null) { this.w = this.fixed; this.target = this.fixed; return; }
    if (this.mode === 'auto') {
      this.segT += dt;
      let s = this.seg[this.segIdx];
      while (this.segT >= s.dur) {
        this.segT -= s.dur;
        this.segIdx++;
        if (this.segIdx >= this.seg.length) this.buildCycle();
        s = this.seg[this.segIdx];
      }
      const u = this.segT / s.dur;
      const e = u * u * (3 - 2 * u);
      this.target = s.name === 'sun' ? 0 : s.name === 'rain' ? 1 : s.name === 'toRain' ? e : 1 - e;
    } else {
      this.target = this.mode === 'rain' ? 1 : 0;
    }
    this.w += (this.target - this.w) * (1 - Math.exp(-dt * 1.4));
  }

  compute(time: number): Env {
    const w = this.w;
    const cl = smoothstep(0.0, 0.55, w);       // cloudiness comes first
    const rn = smoothstep(0.22, 1.0, w) * this.rainStrength;

    // slow drift of the sun direction (about +-9 degrees over ~6 minutes)
    const { gold, moon } = this;
    const az = 2.45 + 0.16 * Math.sin(time / 57) - gold * 0.64 - moon * 1.63;
    const el = 0.76 + 0.02 * Math.sin(time / 83 + 1) - gold * 0.35 + moon * 0.19;
    const sxy = Math.sqrt(1 - el * el);
    const sun: V3 = [Math.cos(az) * sxy, Math.sin(az) * sxy, el];
    const sinW = sxy / 1.333;
    const cosW = Math.sqrt(1 - sinW * sinW);
    const sunW: V3 = [Math.cos(az) * sinW, Math.sin(az) * sinW, cosW];

    const sunSun: V3 = [1.85, 1.62, 1.28];
    const sunRain: V3 = [0.22, 0.24, 0.25];
    const ambSun: V3 = [0.26, 0.35, 0.48];
    const ambRain: V3 = [0.20, 0.25, 0.27];
    const zenSun: V3 = [0.10, 0.27, 0.62];
    const zenRain: V3 = [0.21, 0.25, 0.28];
    const horSun: V3 = [0.58, 0.74, 0.93];
    const horRain: V3 = [0.36, 0.41, 0.43];
    const scatSun: V3 = [0.04, 0.62, 0.52];
    const scatRain: V3 = [0.05, 0.26, 0.22];
    const sigSun: V3 = [0.95, 0.46, 0.52];
    const sigRain: V3 = [1.25, 0.40, 0.42];

    const gradeSun: V3 = [1.02, 1.0, 0.97];
    const gradeRain: V3 = [0.96, 1.0, 1.0];

    // Blend illumination before refraction and shadowing, not just a screen tint.
    const sky = (base: V3, dusk: V3, night: V3) =>
      mix3(mix3(base, dusk, gold / Math.max(0.0001, 1 - moon)), night, moon);
    return {
      time, moon, gold,
      w,
      rain: rn,
      sun,
      sunW,
      sunCol: sky(mix3(sunSun, sunRain, cl), mul3([2.48, 1.13, 0.48], 1 - cl * .79), mul3([.118, .204, .36], 1 - cl * .63)),
      skyAmb: sky(mix3(ambSun, ambRain, cl), [.265, .235, .32], [.069, .093, .173]),
      skyZen: sky(mix3(zenSun, zenRain, cl), [.65, .26, .28], [.014, .025, .09]),
      skyHor: sky(mix3(horSun, horRain, cl), [1.35, .57, .22], [.19, .32, .57]),
      scatter: sky(mix3(scatSun, scatRain, cl), [.08, .50, .59], [.085, .37, .59]),
      sigma: mix3(sigSun, sigRain, cl),
      fogCol: sky([.095, .15, .15], [.27, .14, .12], [.018, .046, .097]),
      fog: 0.20 * smoothstep(0.1, 1.0, w),
      caustic: lerp(1.0, 0.06, smoothstep(0.05, 0.75, w)),
      cloud: lerp(0.18, 1.0, cl),
      cloudBright: lerp(0.95, 0.34, cl) * (1 - moon * .88),
      wind: lerp(1.0, 2.2, cl),
      ambAmp: lerp(1.0, 1.9, cl),
      rough: lerp(0.16 - .073 * moon, 0.30, cl),
      specI: lerp(0.30 + .24 * moon, 0.05, cl),
      wet: rn,
      exposure: lerp(1.0, 1.16, cl) * (1 - .16 * moon),
      saturation: lerp(1.08, 0.88, cl),
      grade: sky(mix3(gradeSun, gradeRain, cl), [1.15, .98, .93], [.86, .95, 1.1]),
      rainRate: 520 * rn,
      lightK: lerp(1.0, 0.38, cl),
    };
  }
}
