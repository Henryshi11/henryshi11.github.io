import { GL, Program, RT, FullScreen, FULLSCREEN_VS } from './gl';
import { Env } from './env';

const BRIGHT_FS = `
in vec2 vUv; out vec4 o;
uniform sampler2D uScene; uniform vec2 uTexel; uniform float uThresh;
void main(){
  vec3 s = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++){
    vec2 off = (vec2(float(i), float(j)) - 0.5) * 2.0 * uTexel;
    vec3 c = texture(uScene, vUv + off).rgb;
    float l = max(c.r, max(c.g, c.b));
    s += c * clamp((l - uThresh) / max(l, 1e-3), 0.0, 1.0);
  }
  o = vec4(s * 0.25, 1.0);
}`;

const BLUR_FS = `
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec2 uDir;
void main(){
  vec3 s = texture(uTex, vUv).rgb * 0.2270270270;
  s += (texture(uTex, vUv + uDir * 1.3846153846).rgb + texture(uTex, vUv - uDir * 1.3846153846).rgb) * 0.3162162162;
  s += (texture(uTex, vUv + uDir * 3.2307692308).rgb + texture(uTex, vUv - uDir * 3.2307692308).rgb) * 0.0702702703;
  o = vec4(s, 1.0);
}`;

const FINAL_FS = `
in vec2 vUv; out vec4 o;
uniform sampler2D uScene, uBloom;
uniform float uExposure, uSat, uBloomK, uTime, uVig;
uniform vec3 uGrade;
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec3 c = texture(uScene, vUv).rgb + texture(uBloom, vUv).rgb * uBloomK;
  c *= uExposure * uGrade;
  c = aces(c);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, uSat);
  // very soft vignette
  vec2 q = vUv - 0.5;
  float v = 1.0 - uVig * smoothstep(0.30, 0.95, length(q * vec2(1.0, 1.05)));
  c *= v;
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  // blue-noise-ish dither to keep smooth water gradients free of banding
  float n = hash12(gl_FragCoord.xy + fract(uTime) * 91.7) + hash12(gl_FragCoord.xy * 1.37 + 7.1) - 1.0;
  c += n / 255.0;
  o = vec4(c, 1.0);
}`;

export class Post {
  private bright: Program;
  private blur: Program;
  private fin: Program;
  private b0!: RT;
  private b1!: RT;
  private w = 0;
  private h = 0;
  constructor(private gl: GL, private fs: FullScreen) {
    this.bright = new Program(gl, FULLSCREEN_VS, BRIGHT_FS, 'bright');
    this.blur = new Program(gl, FULLSCREEN_VS, BLUR_FS, 'blur');
    this.fin = new Program(gl, FULLSCREEN_VS, FINAL_FS, 'final');
  }
  resize(w: number, h: number): void {
    this.b0?.dispose();
    this.b1?.dispose();
    this.w = Math.max(8, Math.floor(w / 4));
    this.h = Math.max(8, Math.floor(h / 4));
    const o = { internal: this.gl.RGBA16F, filter: this.gl.LINEAR };
    this.b0 = new RT(this.gl, this.w, this.h, o);
    this.b1 = new RT(this.gl, this.w, this.h, o);
  }
  run(scene: WebGLTexture, srcW: number, srcH: number, env: Env, time: number, canvasW: number, canvasH: number, bloom = 0.35): void {
    const gl = this.gl;
    this.b0.bind();
    this.bright.use().tex('uScene', scene).f('uTexel', 1 / srcW, 1 / srcH).f('uThresh', 1.15);
    this.fs.draw();
    for (let i = 0; i < 2; i++) {
      this.b1.bind();
      this.blur.use().tex('uTex', this.b0.tex[0]).f('uDir', (1 / this.w) * (1 + i), 0);
      this.fs.draw();
      this.b0.bind();
      this.blur.use().tex('uTex', this.b1.tex[0]).f('uDir', 0, (1 / this.h) * (1 + i));
      this.fs.draw();
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvasW, canvasH);
    this.fin.use()
      .tex('uScene', scene)
      .tex('uBloom', this.b0.tex[0])
      .f('uExposure', env.exposure)
      .f('uSat', env.saturation)
      .f('uBloomK', bloom)
      .f('uTime', time)
      .f('uVig', 0.20)
      .f('uGrade', env.grade[0], env.grade[1], env.grade[2]);
    this.fs.draw();
  }
}
