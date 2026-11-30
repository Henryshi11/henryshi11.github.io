import { GLSL_COMMON } from './common';

// Height-field wave equation with viscosity, edge sponge and impulse sources.
// State texture (RGBA32F): R = height, G = vertical velocity.
export const SIM_FS = `
${GLSL_COMMON}
in vec2 vUv; out vec4 o;
uniform sampler2D uS;
uniform vec2 uTexel;
uniform vec2 uDomMin, uDomSize;
uniform float uDt, uC2, uGamma, uVisc, uDx, uMargin, uStep;
uniform vec4 uMouse;        // segment a.xy, b.xy (world)
uniform vec2 uMouseAmp;     // amplitude (velocity impulse), sigma
uniform vec4 uClick[4];     // x, y, amplitude, sigma
uniform float uRainP, uRainAmp, uCell;

vec2 S(vec2 o_){ return texture(uS, vUv + o_ * uTexel).rg; }

void main(){
  vec2 c = texture(uS, vUv).rg;
  vec2 l = S(vec2(-1.0, 0.0)), r = S(vec2(1.0, 0.0)), u = S(vec2(0.0, 1.0)), d = S(vec2(0.0, -1.0));
  vec2 ul = S(vec2(-1.0, 1.0)), ur = S(vec2(1.0, 1.0)), dl = S(vec2(-1.0, -1.0)), dr = S(vec2(1.0, -1.0));
  vec2 lap = (4.0 * (l + r + u + d) + (ul + ur + dl + dr) - 20.0 * c) / (6.0 * uDx * uDx);

  float h = c.x, v = c.y;
  vec2 wp = uDomMin + vUv * uDomSize;
  vec2 e = min(vUv, 1.0 - vUv) * uDomSize;
  float sp = 1.0 - smoothstep(0.0, uMargin, min(e.x, e.y));
  float gamma = uGamma + 36.0 * sp * sp;

  v += uDt * (uC2 * lap.x + uVisc * lap.y);
  v *= exp(-gamma * uDt);
  h += uDt * v;
  h *= 1.0 - 0.25 * uDt;

  // pointer wake
  if (uMouseAmp.x > 0.0){
    vec2 pa = wp - uMouse.xy, ba = uMouse.zw - uMouse.xy;
    float t = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    vec2 dv = pa - ba * t;
    v += uMouseAmp.x * exp(-dot(dv, dv) / (uMouseAmp.y * uMouseAmp.y));
  }
  // clicks: a displaced Mexican-hat profile -> clean expanding ring with a trailing wake
  for (int i = 0; i < 4; i++){
    vec4 k = uClick[i];
    if (k.z != 0.0){
      vec2 dv = wp - k.xy;
      float r = length(dv);
      float q = (r * r) / (k.w * k.w);
      // short wave packet: several crisp crests that travel outward and fade
      h += k.z * (cos(r * 62.0) * 0.8 + 0.2) * exp(-q);
    }
  }
  // rain: stateless per-cell random drops
  if (uRainP > 0.0){
    vec2 cid = floor(wp / uCell);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++){
      vec2 cc = cid + vec2(float(i), float(j));
      vec3 rnd = h33(vec3(cc, uStep));
      if (rnd.x < uRainP){
        float w4 = fract(rnd.x * 977.0 + rnd.y * 31.0);
        vec2 dp = (cc + rnd.yz) * uCell;
        vec2 dv = wp - dp;
        float sg = mix(0.014, 0.026, w4 * w4);
        float rd = length(dv);
        float q = (rd * rd) / (sg * sg);
        h += uRainAmp * (0.35 + 0.65 * w4) * (cos(rd * 105.0) * 0.8 + 0.2) * exp(-q);
      }
    }
  }
  o = vec4(h, v, 0.0, 1.0);
}
`;

// Derived fields at sim resolution: slopes and Hessian of the height.
export const DERIVE_FS = `
in vec2 vUv;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
uniform sampler2D uS;
uniform vec2 uTexel;
uniform float uDx;
float H(vec2 o_){ return texture(uS, vUv + o_ * uTexel).r; }
void main(){
  float c = H(vec2(0.0));
  float l = H(vec2(-1.0, 0.0)), r = H(vec2(1.0, 0.0)), u = H(vec2(0.0, 1.0)), d = H(vec2(0.0, -1.0));
  float ul = H(vec2(-1.0, 1.0)), ur = H(vec2(1.0, 1.0)), dl = H(vec2(-1.0, -1.0)), dr = H(vec2(1.0, -1.0));
  float hx = ((ur + 2.0 * r + dr) - (ul + 2.0 * l + dl)) / (8.0 * uDx);
  float hy = ((ul + 2.0 * u + ur) - (dl + 2.0 * d + dr)) / (8.0 * uDx);
  float hxx = ((ur - 2.0 * u + ul) + 2.0 * (r - 2.0 * c + l) + (dr - 2.0 * d + dl)) / (4.0 * uDx * uDx);
  float hyy = ((ur - 2.0 * r + dr) + 2.0 * (u - 2.0 * c + d) + (ul - 2.0 * l + dl)) / (4.0 * uDx * uDx);
  float hxy = (ur - ul - dr + dl) / (4.0 * uDx * uDx);
  o0 = vec4(c, hx, hy, 0.0);
  o1 = vec4(hxx, hyy, hxy, 0.0);
}
`;
