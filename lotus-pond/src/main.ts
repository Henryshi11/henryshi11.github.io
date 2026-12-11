import { GL, FullScreen, MSAATarget, RT } from './gl';
import { Bed } from './bed';
import { WaterSim } from './sim';
import { WaterPass, Dyn } from './water';
import { Post } from './post';
import { FishSystem } from './fish';
import { Plants, SurfCtx } from './plants';
import { Weather, WeatherMode, Env, LightMode } from './env';
import { Surface } from './surface';
import { clamp } from './math';

const params = new URLSearchParams(location.search);
const TEST = params.has('test');

export interface Settings {
  weather: WeatherMode;
  light: LightMode;
  feed: boolean;
  rainAmount: number;      // 0..1.5
  fishCount: number;       // 8..18
  renderScale: number;     // 0.5..1
  fpsCap: number;          // 30 / 60 / 0 (= display rate)
  interactive: boolean;
  ripple: number;          // pointer ripple strength 0..2
  bloom: number;
}

const defaultSettings = (): Settings => ({
  weather: 'auto', light: 'cycle', feed: false, rainAmount: 1, fishCount: 15, renderScale: 1, fpsCap: 60, interactive: true, ripple: 1, bloom: 0.35,
});

export class Pond {
  gl: GL;
  fs: FullScreen;
  post: Post;
  water: WaterPass;
  weather = new Weather();
  bed!: Bed;
  sim!: WaterSim;
  dyn!: Dyn;
  fishRT!: RT;
  scene!: MSAATarget;
  settings = defaultSettings();
  halfW = 1.78;
  halfH = 1;
  camH = 4.0;
  time = 0;
  fade = 0;
  W = 0;
  H = 0;
  simAcc = 0;
  env!: Env;
  fish!: FishSystem;
  plants!: Plants;
  surface!: Surface;
  private compact = matchMedia('(pointer: coarse)').matches;
  private adaptiveScale = 1;
  private dirty = true;
  private userPaused = false;
  private laidOut = false;
  ready = false;
  private bedRes: number;
  private dxTarget: number;
  private pointer = { x: 0, y: 0, px: 0, py: 0, has: false, moved: false };

  constructor(public canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', {
      antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance',
      preserveDrawingBuffer: TEST,
    }) as GL | null;
    if (!gl) throw new Error('WebGL2 not available');
    if (!gl.getExtension('EXT_color_buffer_float')) throw new Error('EXT_color_buffer_float missing');
    gl.getExtension('EXT_color_buffer_half_float');
    gl.getExtension('OES_texture_float_linear');
    this.gl = gl;
    this.fs = new FullScreen(gl);
    this.post = new Post(gl, this.fs);
    this.water = new WaterPass(gl, this.fs);
    this.bedRes = clamp(Number(params.get('bed')) || (TEST || this.compact ? 1024 : 2048), 128, 2048);
    this.dxTarget = clamp(Number(params.get('dx')) || (TEST || this.compact ? 0.011 : 0.0085), .008, .025);
    this.bed = new Bed(gl, this.fs, this.bedRes);
    this.settings.fishCount = clamp(Math.floor(Number(params.get('fish')) || 15), 8, 18);
    this.fish = new FishSystem(gl, this.settings.fishCount);
    this.plants = new Plants(gl);
    this.surface = new Surface(gl);
    this.resize(canvas.clientWidth || 1280, canvas.clientHeight || 720, Math.min(devicePixelRatio || 1, 2));
    if (TEST) {
      while (!this.bed.bakeStep(1)) { /* synchronous in tests */ }
      this.ready = true;
      this.fade = 1;
    }
    // Hosts forward mouse events. Suppress compatibility mouse events on touch,
    // and scope desktop input to the pond so UI clicks cannot scare the koi.
    const pondTarget = (e: MouseEvent) => e.target === canvas || e.target === window;
    window.addEventListener('mousemove', e => { if (pondTarget(e)) this.onMove(e); });
    window.addEventListener('mousedown', e => { if (e.button === 0 && pondTarget(e)) this.onDown(e); });
    canvas.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' || !e.isPrimary) return;
      e.preventDefault();
      this.pointer.has = false;
      this.onDown(e);
    });
    canvas.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && e.isPrimary) this.onMove(e); });
    canvas.addEventListener('pointerleave', () => { this.pointer.has = false; });
  }

  // ---------------------------------------------------------------- sizing
  resize(cssW: number, cssH: number, dpr: number): void {
    const gl = this.gl;
    const s = this.settings.renderScale * this.adaptiveScale;
    let w = Math.max(64, Math.round(cssW * dpr));
    let h = Math.max(64, Math.round(cssH * dpr));
    if (TEST && params.has('w')) { w = Number(params.get('w')); h = Number(params.get('h')); }
    // cap the internal resolution (the water is soft; 4K desktops do not need 4K shading)
    const maxPix = this.compact ? 1.25e6 : 3.2e6;
    if (w * h > maxPix) { const k = Math.sqrt(maxPix / (w * h)); w = Math.round(w * k); h = Math.round(h * k); }
    w = Math.max(64, Math.round(w * s)); h = Math.max(64, Math.round(h * s));
    if (w === this.W && h === this.H) return;
    const reframe = !this.W || Math.abs(w / h - this.W / this.H) > .005;
    this.dirty = true;
    this.W = w; this.H = h;
    this.canvas.width = w; this.canvas.height = h;
    const aspect = w / h;
    if (aspect >= 1) { this.halfH = 1; this.halfW = aspect; } else { this.halfW = 1; this.halfH = 1 / aspect; }

    if (reframe) {
      this.sim?.dispose();
      this.sim = new WaterSim(gl, this.fs, this.halfW, this.halfH, this.dxTarget, 0.30);
      this.fish.setBounds(this.halfW, this.halfH);
      this.laidOut = false;
      this.pointer.has = false;
    }

    // dynamic world-space layers (leaf shadows, fish shadows, plants)
    this.dyn?.occ.dispose();
    this.dyn?.weed.dispose();
    const m = 0.75;
    const rect: [number, number, number, number] = [-this.halfW - m, -this.halfH - m, 2 * (this.halfW + m), 2 * (this.halfH + m)];
    const res = Math.min(420, (h / (2 * this.halfH)) * 0.75);
    const dw = Math.ceil(rect[2] * res), dh = Math.ceil(rect[3] * res);
    const o = { internal: gl.RGBA8, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR, mips: true } as const;
    this.dyn = { rect, res, occ: new RT(gl, dw, dh, o), weed: new RT(gl, dw, dh, o) };

    this.fishRT?.dispose();
    this.fishRT = new RT(gl, w, h, { internal: gl.RGBA8, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR });

    this.scene?.dispose();
    this.scene = new MSAATarget(gl, w, h, this.compact || s < .72 ? 0 : w * h > 2.6e6 ? 2 : 4);
    this.post.resize(w, h);
    this.ensureLayout();
  }

  private ensureLayout(): void {
    if (this.laidOut || !this.bed.done) return;
    this.plants.layout(this.halfW, this.halfH, this.bed, this.dyn.rect);
    this.laidOut = true;
  }

  // ---------------------------------------------------------------- input
  private toWorld(e: MouseEvent): [number, number] {
    const r = this.canvas.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    return [(nx * 2 - 1) * this.halfW, (1 - ny * 2) * this.halfH];
  }
  private onMove(e: MouseEvent): void {
    if (!this.settings.interactive || this.userPaused) return;
    const [x, y] = this.toWorld(e);
    this.pointer.x = x; this.pointer.y = y;
    if (!this.pointer.has) { this.pointer.px = x; this.pointer.py = y; this.pointer.has = true; }
    this.pointer.moved = true;
  }
  private onDown(e: MouseEvent): void {
    if (!this.settings.interactive) return;
    const [x, y] = this.toWorld(e);
    this.click(x, y);
  }
  /** pointer given in 0..1 screen coordinates (desktop launcher) */
  hostPointer(u: number, v: number): void {
    if (!this.settings.interactive) return;
    this.pointerAt(u, v);
  }
  hostClick(u: number, v: number): void {
    if (!this.settings.interactive) return;
    this.click((u * 2 - 1) * this.halfW, (1 - v * 2) * this.halfH);
  }
  click(x: number, y: number): void {
    if (this.userPaused) return;
    if (this.settings.feed) {
      this.fish.feed(x, y);
      this.sim.addClick(x, y, 0.0031 * this.settings.ripple, .052);
      return;
    }
    this.sim.addClick(x, y, 0.0055 * this.settings.ripple, 0.085);
    this.fish.scare(x, y);
  }
  /** pointer in 0..1 screen coordinates (tests) */
  pointerAt(u: number, v: number): void {
    const x = (u * 2 - 1) * this.halfW, y = (1 - v * 2) * this.halfH;
    if (!this.pointer.has) { this.pointer.px = x; this.pointer.py = y; this.pointer.has = true; }
    this.pointer.x = x; this.pointer.y = y; this.pointer.moved = true;
  }
  clickAt(u: number, v: number): void {
    this.click((u * 2 - 1) * this.halfW, (1 - v * 2) * this.halfH);
  }

  // ---------------------------------------------------------------- update
  step(dtReal: number): void {
    const dt = clamp(dtReal, 0, 0.1);
    this.time += dt;
    this.weather.rainStrength = this.settings.rainAmount;
    this.weather.light = this.settings.light;
    this.weather.setMode(this.settings.weather);
    this.weather.update(dt);
    const env = this.env = this.weather.compute(this.time);

    // pointer wake
    const pt = this.pointer;
    if (pt.has && pt.moved) {
      const dx = pt.x - pt.px, dy = pt.y - pt.py;
      const dist = Math.hypot(dx, dy);
      const speed = dist / Math.max(dt, 1e-3);
      const amp = clamp(speed * 0.012, 0, 0.05) * this.settings.ripple;
      if (amp > 0.0008) this.sim.setMouse(pt.px, pt.py, pt.x, pt.y, amp);
      pt.px = pt.x; pt.py = pt.y; pt.moved = false;
    }

    const wakes = this.fish.update(dt);
    for (const k of wakes) this.sim.addClick(k.x, k.y, 0.0016 * k.k * this.settings.ripple, 0.06);

    this.sim.rainRate = env.rainRate;
    this.simAcc += dt;
    let n = 0;
    while (this.simAcc >= this.sim.dt && n < 4) { this.sim.advance(); this.simAcc -= this.sim.dt; n++; }
    if (this.simAcc > this.sim.dt * 4) this.simAcc = 0;
  }

  /** test hook: advance simulation by `seconds` in fixed `dt` increments without drawing */
  advanceSim(seconds: number, dt = 1 / 60): void {
    const n = Math.max(1, Math.round(seconds / dt));
    for (let i = 0; i < n; i++) this.step(dt);
  }

  // ---------------------------------------------------------------- render
  render(): void {
    const gl = this.gl;
    if (!this.bed.done) return;
    const env = this.env ?? this.weather.compute(this.time);
    this.sim.update();

    this.ensureLayout();
    const sunLxy: [number, number] = [env.sunW[0] / env.sunW[2], env.sunW[1] / env.sunW[2]];
    const ctx: SurfCtx = {
      halfW: this.halfW, halfH: this.halfH, camH: this.camH, time: this.time,
      domMin: this.sim.domMin, domSize: this.sim.domSize, d1: this.sim.d1.tex[0],
      dyn: this.dyn.rect, env, fade: this.fade,
    };
    // dynamic world-space layers: leaf / fish shadows, weeds, the fish layer itself
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    this.dyn.occ.bind(); gl.clear(gl.COLOR_BUFFER_BIT);
    this.plants.drawFootprints(ctx);
    this.fish.drawShadows(this.dyn.rect, sunLxy, this.camH);
    this.dyn.occ.genMips();
    this.dyn.weed.bind(); gl.clear(gl.COLOR_BUFFER_BIT);
    this.plants.drawWeeds(ctx);
    this.dyn.weed.genMips();
    this.fishRT.bind(); gl.clear(gl.COLOR_BUFFER_BIT);
    this.fish.drawLayer(this.camH, this.water.fishDepth, env);

    this.scene.bind();
    gl.disable(gl.DEPTH_TEST);
    this.water.draw({
      halfW: this.halfW, halfH: this.halfH, camH: this.camH, time: this.time, fade: this.fade,
      sim: this.sim, bed: this.bed, dyn: this.dyn, fish: this.fishRT.tex[0], env,
    });
    this.surface.grains(this.halfW, this.halfH, this.fish.grains, this.fade);
    this.plants.drawSurface(ctx);
    this.surface.fireflies(this.halfW, this.halfH, env, this.fade);
    this.scene.blit();
    this.post.run(this.scene.resolve.tex[0], this.W, this.H, env, this.time, this.W, this.H, this.settings.bloom);
  }

  // ---------------------------------------------------------------- loop
  hostPaused = false;
  private last = 0;
  private acc = 0;
  private slowT = 0;
  private slowN = 0;
  pause(value: boolean): void {
    this.userPaused = value;
    this.pointer.has = false;
  }
  /** user-selected render scale ceiling; the auto-governor may only go below it */
  applyScale(scale: number): void {
    this.settings.renderScale = scale;
    this.adaptiveScale = 1;
    this.resize(this.canvas.clientWidth || window.innerWidth, this.canvas.clientHeight || window.innerHeight, Math.min(window.devicePixelRatio || 1, 2));
  }
  start(): void {
    const tick = (now: number) => {
      requestAnimationFrame(tick);
      if (document.hidden || this.hostPaused) { this.last = now; return; }
      if (!this.bed.done) {
        this.bed.bakeStep(1);
        this.last = now;
        if (this.bed.done) this.ready = true;
        return;
      }
      if (this.userPaused && !this.dirty) { this.last = now; return; }
      const dt = Math.min(.25, (now - this.last) / 1000);
      this.last = now;
      const cap = this.settings.fpsCap;
      this.acc += dt;
      if (cap > 0 && this.acc < 1 / cap - 0.002) return;
      const step = this.acc;
      this.acc = 0;
      // governor: only reacts to genuine overload (< ~18 fps for a few seconds), never to a host-imposed 30 fps cap
      if (step > 0.055) { this.slowT += step; this.slowN++; } else { this.slowT = Math.max(0, this.slowT - step * 2); this.slowN = 0; }
      if (this.slowT > 3 && this.slowN >= 5 && this.adaptiveScale > .55) {
        this.slowT = 0;
        this.adaptiveScale = Math.max(.55, this.adaptiveScale - .15);
        this.resize(this.canvas.clientWidth, this.canvas.clientHeight, Math.min(devicePixelRatio || 1, 2));
      }
      this.fade = 1;
      if (!this.userPaused || !this.env) this.step(step);
      this.render();
      if (this.dirty) this.canvas.dataset.ready = 'true';
      this.dirty = false;
    };
    requestAnimationFrame((t) => { this.last = t; tick(t); });
  }
}

// ---------------------------------------------------------------- host properties (Lively / Wallpaper Engine)
function installHostProperties(pond: Pond): void {
  const S = pond.settings;
  const modes: WeatherMode[] = ['auto', 'sunny', 'rain'];
  const skies: LightMode[] = ['cycle', 'day', 'gold', 'moon'];
  const scales = [0.6, 0.8, 1.0];
  const apply = (name: string, v: unknown) => {
    switch (name) {
      case 'weather': S.weather = modes[Math.max(0, Math.min(2, Number(v) | 0))]; break;
      case 'light': S.light = skies[clamp(Number(v) | 0, 0, 3)]; break;
      case 'feed': S.feed = !!v; break;
      case 'rainAmount': S.rainAmount = Math.max(0.2, Math.min(1.6, Number(v) / 100)); break;
      case 'fishCount': S.fishCount = Math.round(Math.max(8, Math.min(18, Number(v)))); pond.fish.setCount(S.fishCount); break;
      case 'quality': pond.applyScale(scales[Math.max(0, Math.min(2, Number(v) | 0))]); break;
      case 'fps': S.fpsCap = Number(v) === 0 ? 30 : 60; break;
      case 'interactive': S.interactive = !!v; break;
      case 'ripple': S.ripple = Math.max(0, Math.min(2, Number(v) / 100)); break;
    }
  };
  const w = window as unknown as Record<string, unknown>;
  // Lively Wallpaper
  w.livelyPropertyListener = (name: string, val: unknown) => apply(name, val);
  // Wallpaper Engine
  w.wallpaperPropertyListener = {
    applyUserProperties: (p: Record<string, { value: unknown }>) => {
      for (const k of Object.keys(p)) apply(k, p[k].value);
    },
  };
}

// ---------------------------------------------------------------- desktop launcher bridge
// When started by the Windows launcher the page sits behind the desktop icons and cannot receive mouse events,
// so the launcher serves the cursor state on a localhost port and the page polls it.
function installLauncherBridge(pond: Pond): void {
  const port = params.get('host');
  if (!port || location.protocol !== 'file:' || !/^\d{1,5}$/.test(port) || Number(port) > 65535) return;
  const url = `http://127.0.0.1:${port}/`;
  let prevDown = false, busy = false, fails = 0;
  const poll = async () => {
    if (busy) return;
    busy = true;
    try {
      const r = await fetch(url, { cache: 'no-store' });
      const j = await r.json() as { a: number; d: number; p: number; x: number; y: number };
      fails = 0;
      pond.hostPaused = !!j.p;
      if (j.a && !j.p) {
        pond.hostPointer(j.x, j.y);
        if (j.d && !prevDown) pond.hostClick(j.x, j.y);
      }
      prevDown = !!j.d;
    } catch { fails++; }
    busy = false;
  };
  window.setInterval(poll, 33);
}

// ---------------------------------------------------------------- boot
function boot(): void {
  const canvas = document.getElementById('pond') as HTMLCanvasElement;
  let pond: Pond;
  try {
    pond = new Pond(canvas);
  } catch (e) {
    // Keep the bundled poster visible on machines without a floating-point GPU.
    console.warn('LivingPond is showing the still image.', e);
    return;
  }
  (window as unknown as { __pond: Pond }).__pond = pond;

  const onResize = () => pond.resize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, Math.min(window.devicePixelRatio || 1, 2));
  if (!TEST) {
    let to = 0;
    window.addEventListener('resize', () => { clearTimeout(to); to = window.setTimeout(onResize, 120); });
    pond.start();
  }
  installHostProperties(pond);
  installLauncherBridge(pond);
  window.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || (e.target as Element)?.matches?.('input, select, textarea')) return;
    if (e.key === 'f' || e.key === 'F') pond.settings.feed = !pond.settings.feed;
    if (e.key === 'l' || e.key === 'L') {
      const order: LightMode[] = ['cycle', 'day', 'gold', 'moon'];
      pond.settings.light = order[(order.indexOf(pond.settings.light) + 1) % order.length];
    }
    if (e.key === 'w' || e.key === 'W') {
      const order: WeatherMode[] = ['auto', 'sunny', 'rain'];
      pond.settings.weather = order[(order.indexOf(pond.settings.weather) + 1) % order.length];
    }
  });
}
boot();
