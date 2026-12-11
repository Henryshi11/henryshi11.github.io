import { GL, Program, RT, FullScreen, FULLSCREEN_VS } from './gl';
import { SIM_FS, DERIVE_FS } from './shaders/sim';

export interface Click { x: number; y: number; amp: number; sigma: number }

/** GPU wave-equation height field. All sources are injected in-shader so waves are always physical. */
export class WaterSim {
  w: number;
  h: number;
  dx: number;
  domMin: [number, number];
  domSize: [number, number];
  margin: number;
  private a: RT;
  private b: RT;
  d1: RT; // (h, hx, hy)
  d2: RT; // (hxx, hyy, hxy)
  private step: Program;
  private derive: Program;
  private stepIndex = 0;
  private clicks: Click[] = [];
  private ck = new Float32Array(16);
  private mouse: { ax: number; ay: number; bx: number; by: number; amp: number } | null = null;
  readonly dt = 1 / 120;
  c = 0.58;
  gamma = 0.30;
  visc = 0.00018;
  rainRate = 0;     // drops per second over the whole domain
  rainAmp = 0.0020;

  constructor(private gl: GL, private fs: FullScreen, halfW: number, halfH: number, dx: number, margin: number) {
    this.dx = dx;
    this.margin = margin;
    const sx = 2 * halfW + 2 * margin;
    const sy = 2 * halfH + 2 * margin;
    this.w = Math.ceil(sx / dx);
    this.h = Math.ceil(sy / dx);
    // keep texels square
    this.domSize = [this.w * dx, this.h * dx];
    this.domMin = [-this.domSize[0] / 2, -this.domSize[1] / 2];
    const opt = { internal: gl.RGBA32F, type: gl.FLOAT, filter: gl.NEAREST };
    this.a = new RT(gl, this.w, this.h, opt);
    this.b = new RT(gl, this.w, this.h, opt);
    this.d1 = new RT(gl, this.w, this.h, { internal: gl.RGBA16F, count: 2, filter: gl.LINEAR });
    this.d2 = { tex: [this.d1.tex[1]] } as unknown as RT;
    this.step = new Program(gl, FULLSCREEN_VS, SIM_FS, 'simStep');
    this.derive = new Program(gl, FULLSCREEN_VS, DERIVE_FS, 'simDerive');
    for (const r of [this.a, this.b]) {
      r.bind();
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
  }

  addClick(x: number, y: number, amp: number, sigma: number): void {
    if (this.clicks.length >= 16) this.clicks.shift();
    this.clicks.push({ x, y, amp, sigma });
  }
  /** Pointer segment for this frame (consumed by the next step). */
  setMouse(ax: number, ay: number, bx: number, by: number, amp: number): void {
    this.mouse = { ax, ay, bx, by, amp };
  }

  /** Advance one fixed step. */
  advance(): void {
    const gl = this.gl;
    const p = this.step.use();
    p.tex('uS', this.a.tex[0])
      .v('uTexel', [1 / this.w, 1 / this.h], 2)
      .v('uDomMin', this.domMin, 2)
      .v('uDomSize', this.domSize, 2)
      .f('uDt', this.dt)
      .f('uC2', this.c * this.c)
      .f('uGamma', this.gamma)
      .f('uVisc', this.visc)
      .f('uDx', this.dx)
      .f('uMargin', this.margin * 0.9)
      .f('uStep', this.stepIndex++ % 100000);
    // mouse: only first step of a frame consumes it
    if (this.mouse && this.mouse.amp > 0) {
      p.f('uMouse', this.mouse.ax, this.mouse.ay, this.mouse.bx, this.mouse.by).f('uMouseAmp', this.mouse.amp, 0.028);
      this.mouse = null;
    } else {
      p.f('uMouse', 0, 0, 0, 0).f('uMouseAmp', 0, 0.03);
    }
    const ck = this.ck; ck.fill(0);
    for (let i = 0; i < 4 && this.clicks.length; i++) {
      const c = this.clicks.shift()!;
      ck[i * 4] = c.x; ck[i * 4 + 1] = c.y; ck[i * 4 + 2] = c.amp; ck[i * 4 + 3] = c.sigma;
    }
    p.v('uClick', ck, 4);
    const area = this.domSize[0] * this.domSize[1];
    const cell = 0.07;
    const pr = this.rainRate > 0 ? Math.min(0.5, (this.rainRate * this.dt * cell * cell) / area) : 0;
    p.f('uRainP', pr).f('uRainAmp', this.rainAmp).f('uCell', cell);
    this.b.bind();
    this.fs.draw();
    const t = this.a; this.a = this.b; this.b = t;
  }

  /** Refresh slope / Hessian textures from the latest state. */
  update(): void {
    this.d1.bind();
    this.derive.use().tex('uS', this.a.tex[0]).v('uTexel', [1 / this.w, 1 / this.h], 2).f('uDx', this.dx);
    this.fs.draw();
  }

  dispose(): void {
    this.gl.deleteProgram(this.step.prog);
    this.gl.deleteProgram(this.derive.prog);
    this.a.dispose(); this.b.dispose(); this.d1.dispose();
  }
}
