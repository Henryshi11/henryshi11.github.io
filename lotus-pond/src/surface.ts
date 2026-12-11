import { GL, Mesh, Program } from './gl';
import { Env } from './env';
import { Grain } from './fish';
import { mulberry32, smoothstep, TAU } from './math';

// A pair of small point batches. Floating objects are occluded by pads;
// the airborne lights are drawn after the lotus canopy and before bloom.
const VS = `
layout(location = 0) in vec4 aParticle;
uniform vec2 uHalf;
uniform float uPixels;
out float vPower;
void main(){
  gl_Position = vec4(aParticle.xy / uHalf, 0., 1.);
  gl_PointSize = max(5., aParticle.z * uPixels);
  vPower = aParticle.w;
}`;
const FS = `
in float vPower;
out vec4 o;
uniform float uKind;
uniform float uFade;
void main(){
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p,p);
  if (uKind < .5){
    float d = length(p * vec2(.98,1.17));
    float edge = 1.-smoothstep(.56,.78,d);
    float shade = 1.-smoothstep(.24,.86,length(p-vec2(.08,.13)));
    vec3 c = mix(vec3(.18,.051,.013),vec3(2.05,1.13,.39),shade);
    float a = edge + (1.-edge)*(.37-.37*smoothstep(.67,1.,d));
    o = vec4(c * edge * uFade, 1.) * a * vPower;
  } else {
    float glow = exp(-rr*5.6)*.16 + exp(-rr*30.)*.8;
    float core = 1. - smoothstep(.033,.104,sqrt(rr));
    vec3 c = vec3(1.06,.87,.101)*glow + vec3(4.1,3.85,1.9)*core;
    o = vec4(c * vPower * uFade, 0.);
  }
}`;
export class Surface {
  private program: Program;
  private points: Mesh;
  private data = new Float32Array(40 * 4);
  private lights: { x: number; y: number; a: number; speed: number }[];
  constructor(private gl: GL) {
    this.program = new Program(gl, VS, FS, 'pond lights');
    this.points = new Mesh(gl, [{ loc: 0, size: 4, data: this.data }], undefined, gl.DYNAMIC_DRAW);
    const rand = mulberry32(173);
    this.lights = Array.from({length: 19}, () => ({
      x: rand() * 1.88 - .94, y: rand() * 1.82 - .91, a: rand() * TAU, speed: .45 + rand() * .57
    }));
  }

  private draw(w: number, h: number, n: number, kind: number, fade: number) {
    if (!n) return;
    const gl = this.gl;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.program.use().f('uHalf', w, h).f('uPixels', gl.drawingBufferHeight / (2 * h))
      .f('uKind', kind).f('uFade', fade);
    this.points.count = n;
    this.points.updateBuffer(0, this.data);
    this.points.draw(gl.POINTS);
    gl.disable(gl.BLEND);
  }

  grains(w: number, h: number, grains: Grain[], fade: number) {
    let i = 0;
    for (const g of grains) {
      this.data[i++] = g.x;
      this.data[i++] = g.y;
      this.data[i++] = .025 + .003 * Math.sin(4 * g.age);
      this.data[i++] = smoothstep(0, 1.3, g.life - g.age);
    }
    this.draw(w, h, grains.length, 0, fade);
  }

  fireflies(w: number, h: number, env: Env, fade: number) {
    const strength = (.66 * env.gold + env.moon) * (1 - .91 * env.w);
    if (strength < .01) return;
    let i = 0;
    for (const light of this.lights) {
      const t = env.time * light.speed, a = light.a;
      const pulse = strength * (.08 + 1.47 * Math.pow(.5 + .5 * Math.sin(t * 2.3 + a), 3));
      const x = light.x * w + .121 * Math.sin(a + t * .81) + .032 * Math.sin(t * 1.62);
      const y = light.y * h + .101 * Math.cos(t + a) + .044 * Math.sin(t * .37);
      this.data[i++] = x; this.data[i++] = y;
      this.data[i++] = .17 + .043 * Math.cos(a); this.data[i++] = pulse;
      this.data[i++] = x + .014 * Math.sin(4.41 * t);
      this.data[i++] = y - .056 - .017 * Math.sin(t * .93);
      this.data[i++] = .094; this.data[i++] = pulse * (.15 + .08 * Math.sin(5.38 * t));
    }
    this.draw(w, h, i / 4, 1, fade);
  }
}

