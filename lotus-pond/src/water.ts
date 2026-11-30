import { GL, Program, RT, FullScreen, FULLSCREEN_VS } from './gl';
import { WATER_FS } from './shaders/water';
import { Bed, BED_HALF, DEPTH_MAX, DEPTH_SCALE } from './bed';
import { WaterSim } from './sim';
import { Env } from './env';

export interface Dyn {
  rect: [number, number, number, number]; // minX, minY, sizeX, sizeY
  res: number;                            // texels per world unit
  occ: RT;                                // R pads/flowers, G fish shadow
  weed: RT;                               // rgb albedo, a coverage
}

export class WaterPass {
  prog: Program;
  // tunables (stylised physics gains)
  refr = 2.4;
  spec = 6.0;
  simGain = 1.0;
  kc = 1.5;
  fishDepth = 0.40;
  constructor(private gl: GL, private fs: FullScreen) {
    this.prog = new Program(gl, FULLSCREEN_VS, WATER_FS, 'water');
  }
  draw(opts: {
    halfW: number; halfH: number; camH: number; time: number; fade: number;
    sim: WaterSim; bed: Bed; dyn: Dyn; fish: WebGLTexture; env: Env;
  }): void {
    const { env, sim, bed, dyn } = opts;
    const p = this.prog.use();
    p.tex('uD1', sim.d1.tex[0])
      .tex('uD2', sim.d1.tex[1])
      .tex('uBed', bed.albedo.tex[0])
      .tex('uBedS', bed.slopes.tex[0])
      .tex('uDetail', bed.detail.tex[0])
      .tex('uOcc', dyn.occ.tex[0])
      .tex('uWeed', dyn.weed.tex[0])
      .tex('uFish', opts.fish)
      .f('uHalf', opts.halfW, opts.halfH)
      .f('uCamH', opts.camH)
      .f('uTime', opts.time)
      .f('uDom', sim.domMin[0], sim.domMin[1], sim.domSize[0], sim.domSize[1])
      .f('uBedHalf', BED_HALF)
      .f('uDepthMax', DEPTH_MAX)
      .f('uDepthScale', DEPTH_SCALE)
      .f('uDyn', dyn.rect[0], dyn.rect[1], dyn.rect[2], dyn.rect[3])
      .f('uDynRes', dyn.res)
      .f('uSun', env.sun[0], env.sun[1], env.sun[2])
      .f('uSunW', env.sunW[0], env.sunW[1], env.sunW[2])
      .f('uSunCol', env.sunCol[0], env.sunCol[1], env.sunCol[2])
      .f('uSkyAmb', env.skyAmb[0], env.skyAmb[1], env.skyAmb[2])
      .f('uSkyZen', env.skyZen[0], env.skyZen[1], env.skyZen[2])
      .f('uSkyHor', env.skyHor[0], env.skyHor[1], env.skyHor[2])
      .f('uScatter', env.scatter[0], env.scatter[1], env.scatter[2])
      .f('uSigma', env.sigma[0], env.sigma[1], env.sigma[2])
      .f('uFogCol', env.fogCol[0], env.fogCol[1], env.fogCol[2])
      .f('uCaustic', env.caustic)
      .f('uKc', this.kc)
      .f('uRefr', this.refr)
      .f('uSpec', this.spec)
      .f('uSimGain', this.simGain)
      .f('uAmbAmp', env.ambAmp)
      .f('uCloud', env.cloud)
      .f('uCloudBright', env.cloudBright)
      .f('uFog', env.fog)
      .f('uWet', env.wet)
      .f('uWind', env.wind)
      .f('uRough', env.rough)
      .f('uSpecI', env.specI)
      .f('uFishDepth', this.fishDepth)
      .f('uFade', opts.fade);
    this.fs.draw();
  }
}
