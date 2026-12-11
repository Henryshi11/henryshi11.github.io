import { GL, Program, RT, FullScreen, FULLSCREEN_VS } from './gl';
import { BED_A_FS, BED_B_FS, DETAIL_FS } from './shaders/bed';

export const BED_HALF = 2.6;
export const DEPTH_MAX = 1.0;
export const DEPTH_SCALE = 0.85;

/** Baked procedural pond bed: albedo+height, slopes and a tileable grain texture. */
export class Bed {
  albedo!: RT;    // rgb albedo (AO baked), a = height 0..1
  slopes!: RT;    // rg = d(worldHeight)/dx,dy  (second attachment of the same FBO)
  detail!: RT;
  /** low-res CPU copy of (height, stoneMask, id, bar) used to place plants */
  lowres: Float32Array = new Float32Array(0);
  lowN = 128;
  done = false;
  private progA: Program;
  private progB: Program;
  private progD: Program;
  private rtA!: RT;
  private tile = 0;
  private tiles = 4;

  constructor(private gl: GL, private fs: FullScreen, public res: number, seed = 3.7) {
    this.progA = new Program(gl, FULLSCREEN_VS, BED_A_FS, 'bedA');
    this.progB = new Program(gl, FULLSCREEN_VS, BED_B_FS, 'bedB');
    this.progD = new Program(gl, FULLSCREEN_VS, DETAIL_FS, 'detail');
    this.seed = seed;
    this.begin();
  }
  private seed: number;

  private begin(): void {
    const gl = this.gl;
    this.rtA = new RT(gl, this.res, this.res, { internal: gl.RGBA16F, filter: gl.LINEAR, wrap: gl.MIRRORED_REPEAT });
    // two attachments with different formats: build manually
    this.albedo = new RT(gl, this.res, this.res, { internal: gl.RGBA16F, filter: gl.LINEAR, wrap: gl.MIRRORED_REPEAT, mips: true });
    // slopes texture bolted onto the albedo FBO as attachment 1
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, this.res, this.res, 0, gl.RG, gl.HALF_FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.albedo.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, t, 0);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (st !== gl.FRAMEBUFFER_COMPLETE) throw new Error('bed MRT incomplete 0x' + st.toString(16));
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.slopes = { tex: [t] } as unknown as RT;

    // detail grain texture (tileable)
    this.detail = new RT(gl, 512, 512, { internal: gl.RGBA8, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR, wrap: gl.REPEAT, mips: true });
    this.detail.bind();
    this.progD.use();
    this.fs.draw();
    this.detail.genMips();
  }

  /** Bake in horizontal bands (a few per frame) so start-up never stalls the desktop. Returns true when finished. */
  bakeStep(bandsPerCall = 1): boolean {
    if (this.done) return true;
    const gl = this.gl;
    const bandH = Math.ceil(this.res / this.tiles);
    gl.enable(gl.SCISSOR_TEST);
    for (let n = 0; n < bandsPerCall && this.tile < this.tiles * 2; n++) {
      const pass = this.tile < this.tiles ? 0 : 1;
      const band = this.tile % this.tiles;
      gl.scissor(0, band * bandH, this.res, bandH);
      if (pass === 0) {
        this.rtA.bind();
        this.progA.use().f('uHalf', BED_HALF).f('uSeed', this.seed);
        this.fs.draw();
      } else {
        this.albedo.bind();
        this.progB.use()
          .tex('uA', this.rtA.tex[0])
          .f('uHalf', BED_HALF)
          .f('uTexelW', (2 * BED_HALF) / this.res)
          .f('uDepthScale', DEPTH_SCALE);
        this.fs.draw();
      }
      this.tile++;
    }
    gl.disable(gl.SCISSOR_TEST);
    if (this.tile >= this.tiles * 2) this.finish();
    return this.done;
  }

  private finish(): void {
    const gl = this.gl;
    this.albedo.genMips();
    // downsample (height, mask, id, bar) to a small float RT and read it back for plant placement
    const N = this.lowN;
    const small = new RT(gl, N, N, { internal: gl.RGBA32F, type: gl.FLOAT, filter: gl.NEAREST });
    const blit = new Program(gl, FULLSCREEN_VS, `
      in vec2 vUv; out vec4 o; uniform sampler2D uA;
      void main(){ o = texture(uA, vUv); }`, 'bedBlit');
    // a LINEAR sampler on the half-float source gives a box-ish average
    small.bind();
    blit.use().tex('uA', this.rtA.tex[0]);
    this.fs.draw();
    this.lowres = new Float32Array(N * N * 4);
    gl.readPixels(0, 0, N, N, gl.RGBA, gl.FLOAT, this.lowres);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    small.dispose();
    gl.deleteProgram(blit.prog);
    gl.deleteProgram(this.progA.prog);
    gl.deleteProgram(this.progB.prog);
    gl.deleteProgram(this.progD.prog);
    this.rtA.dispose();
    this.done = true;
  }

  /** CPU lookup of baked info at a world position: (height, stoneMask, id, bar). */
  sample(x: number, y: number): [number, number, number, number] {
    const N = this.lowN;
    const u = (x / (2 * BED_HALF) + 0.5) * N;
    const v = (y / (2 * BED_HALF) + 0.5) * N;
    const ix = Math.max(0, Math.min(N - 1, Math.floor(u)));
    const iy = Math.max(0, Math.min(N - 1, Math.floor(v)));
    const k = (iy * N + ix) * 4;
    const d = this.lowres;
    return [d[k], d[k + 1], d[k + 2], d[k + 3]];
  }
}
