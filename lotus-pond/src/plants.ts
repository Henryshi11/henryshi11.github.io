import { GL, Program, Mesh } from './gl';
import { GLSL_COMMON } from './shaders/common';
import { mulberry32, clamp, lerp, TAU } from './math';
import { Bed } from './bed';

// ------------------------------------------------------------------------------------------
// Surface plants (lotus leaves, flowers, buds) and underwater weeds.
// Everything is analytic: leaves and petals are shaded procedurally (cupped height field, veins,
// translucency, waxy highlights) and move with the *simulated* water slope, so a click ripple
// visibly rocks the leaves that it passes under.
// ------------------------------------------------------------------------------------------

export interface SurfEnv {
  sun: number[]; sunCol: number[]; skyAmb: number[]; skyZen: number[];
  wet: number; wind: number; w: number;
}
export interface SurfCtx {
  halfW: number; halfH: number; camH: number; time: number;
  domMin: number[]; domSize: number[]; d1: WebGLTexture;
  dyn: number[]; env: SurfEnv; fade: number;
}

const SURF_COMMON = `
uniform vec2 uHalf;
uniform float uCamH, uTime, uWind;
uniform vec4 uDom, uDyn;
uniform sampler2D uD1;
uniform int uMode;       // 0 = visible surface pass, 1 = shadow footprint into the occlusion target
uniform vec2 uLxy;       // sun xy / z (air)
vec2 slopeAt(vec2 p){ return textureLod(uD1, (p - uDom.xy) / uDom.zw, 0.0).gb; }
vec2 driftOf(vec2 c, float seed, vec2 sl){
  return vec2(sin(uTime * 0.11 + seed * 6.283), cos(uTime * 0.093 + seed * 9.1)) * 0.009 * uWind - sl * 0.55;
}
vec4 projectWorld(vec2 w, float z){
  vec2 ndc;
  if (uMode == 0) ndc = w * (uCamH / (uCamH - z)) / uHalf;
  else ndc = ((w - uLxy * z) - uDyn.xy) / uDyn.zw * 2.0 - 1.0;
  return vec4(ndc, 0.0, 1.0);
}
`;

// ---------------------------------------------------------------- lotus leaf
const PAD_VS = `
layout(location = 0) in vec2 aC;
layout(location = 1) in vec4 iA;   // x, y, R, rot
layout(location = 2) in vec4 iB;   // seed, tint, curl, z
${SURF_COMMON}
out vec2 vP; out vec4 vB; out vec2 vRot; out vec2 vTilt;
void main(){
  vec2 c = iA.xy;
  vec2 sl = slopeAt(c);
  vec2 d = driftOf(c, iB.x, sl);
  float rot = iA.w + 0.05 * sin(uTime * 0.17 + iB.x * 20.0) + (sl.x - sl.y) * 0.5;
  float cr = cos(rot), sr = sin(rot);
  vec2 p = aC * 1.16;
  vec2 w = c + d + mat2(cr, sr, -sr, cr) * (p * iA.z);
  vP = p; vB = iB; vRot = vec2(cr, sr); vTilt = sl;
  gl_Position = projectWorld(w, iB.w);
}`;

const PAD_FS = `
${GLSL_COMMON}
in vec2 vP; in vec4 vB; in vec2 vRot; in vec2 vTilt;
out vec4 o;
uniform int uMode;
uniform vec3 uSun, uSunCol, uSkyAmb, uSkyZen;
uniform float uWet, uFade;

float angd(float a, float b){ return abs(mod(a - b + 3.14159265, 6.2831853) - 3.14159265); }
float hsh(float x){ return fract(sin(x * 127.1 + 311.7) * 43758.5453); }

// per-leaf character derived from its seed
float oval(float th){ return 0.07 * (hsh(vB.x * 3.1) - 0.3) * cos(2.0 * (th - hsh(vB.x * 5.7) * 6.2831853)); }
float notchAmt(float th){
  float has = step(0.62, hsh(vB.x * 9.3));
  return has * smoothstep(0.17, 0.0, angd(th, hsh(vB.x * 11.9) * 6.2831853));
}
float curlAmt(float th){
  float has = step(0.45, hsh(vB.x * 13.7));
  return has * smoothstep(0.75, 0.05, angd(th, hsh(vB.x * 17.3) * 6.2831853));
}
float rimR(float th){
  float sd = vB.x;
  float e = 1.0 + oval(th) + 0.050 * sin(th * 5.0 + sd * 40.0) + 0.036 * sin(th * 8.0 + sd * 71.0 + 1.3)
            + 0.022 * sin(th * 13.0 + sd * 23.0) + 0.016 * sin(th * 3.0 + sd * 9.0);
  e -= 0.34 * notchAmt(th);
  return e;
}
// vein network: unevenly spaced, uneven strength, some veins fork
float veinF(vec2 p){
  float r = length(p);
  float th0 = atan(p.y, p.x);
  float th = th0 + 0.06 * sin(r * 8.0 + vB.x * 7.0) + 0.03 * sin(r * 21.0 + th0 * 3.0);
  float a1 = th / 6.2831853 * 15.0;
  float i1 = floor(a1 + 0.5);
  float j1 = mod(i1, 15.0);
  float d1 = abs(a1 - i1) * 6.2831853 * r / 15.0;
  float s1 = 0.55 + 0.9 * hsh(j1 + vB.x * 50.0);
  float l1 = exp(-pow(d1 / (0.0085 * s1), 2.0)) * s1;
  float a2 = th / 6.2831853 * 30.0;
  float i2 = floor(a2 + 0.5);
  float j2 = mod(i2, 30.0);
  float d2 = abs(a2 - i2) * 6.2831853 * r / 30.0;
  float f2 = step(0.45, hsh(j2 * 1.7 + vB.x * 31.0));
  float l2 = exp(-pow(d2 / 0.0058, 2.0)) * smoothstep(0.26, 0.46, r) * f2;
  float a3 = th / 6.2831853 * 60.0;
  float i3 = floor(a3 + 0.5);
  float j3 = mod(i3, 60.0);
  float d3 = abs(a3 - i3) * 6.2831853 * r / 60.0;
  float f3 = step(0.55, hsh(j3 * 2.3 + vB.x * 17.0));
  float l3 = exp(-pow(d3 / 0.0042, 2.0)) * smoothstep(0.55, 0.74, r) * f3;
  return max(l1, max(l2 * 0.7, l3 * 0.45)) * smoothstep(0.03, 0.12, r);
}
float heightF(vec2 p){
  float sd = vB.x;
  float r = length(p), th = atan(p.y, p.x);
  float rr = r / rimR(th);
  float bowl = 0.10 * rr * rr;
  float up = smoothstep(0.60, 1.0, rr);
  float cl = up * up * (vB.z + 0.12 * sin(th * 3.0 + sd * 13.0));
  float ruf = smoothstep(0.40, 1.0, rr) * (0.050 * sin(th * (7.0 + floor(sd * 5.0)) + sd * 30.0 + r * 3.0)
            + 0.030 * sin(th * 11.0 + sd * 70.0 + r * 6.0));
  float fold = curlAmt(th) * smoothstep(0.76, 0.98, rr) * 0.42;
  float sag = -0.05 * smoothstep(0.0, 0.5, rr) * (1.0 - smoothstep(0.5, 1.0, rr)) * fbm3(p * 3.0 + sd * 20.0);
  return bowl + cl + ruf + fold + sag + veinF(p) * 0.006;
}

void main(){
  vec2 p = vP;
  float r = length(p), th = atan(p.y, p.x);
  float edge = rimR(th);
  float ed = edge - r;
  float aa = smoothstep(0.0, max(fwidth(r) * 1.3, 1e-4), ed);
  if (aa <= 0.0) discard;
  if (uMode == 1){ o = vec4(aa * 0.97, 0.0, 0.0, 0.0); return; }

  float e = 0.016;
  float hx = heightF(p + vec2(e, 0.0)) - heightF(p - vec2(e, 0.0));
  float hy = heightF(p + vec2(0.0, e)) - heightF(p - vec2(0.0, e));
  vec3 n = vec3(-vec2(hx, hy) / (2.0 * e) * 2.0, 1.0);
  // waxy micro-relief
  vec2 mic = vec2(vnoise(p * 70.0 + vB.x * 13.0), vnoise(p * 70.0 + 41.0 + vB.x * 7.0)) - 0.5;
  n.xy += mic * 0.10;
  mat2 Rt = mat2(vRot.x, -vRot.y, vRot.y, vRot.x);       // world -> leaf
  vec2 tilt = (vec2(hsh(vB.x * 21.3), hsh(vB.x * 27.1)) - 0.5) * 0.85;
  n = normalize(vec3(n.xy - Rt * vTilt * 1.6 + tilt, n.z));
  vec3 L = normalize(vec3(Rt * uSun.xy, uSun.z));

  float rr = r / edge;
  float vein = veinF(p);
  vec3 cCol = srgb2lin(vec3(0.33, 0.46, 0.21));
  vec3 mCol = srgb2lin(vec3(0.14, 0.32, 0.15));
  vec3 eCol = srgb2lin(vec3(0.20, 0.41, 0.18));
  vec3 leaf = mix(cCol, mCol, smoothstep(0.0, 0.48, rr));
  leaf = mix(leaf, eCol, smoothstep(0.72, 1.0, rr));
  leaf = mix(leaf, leaf * vec3(1.18, 0.96, 0.78), vB.y * 0.6);
  leaf = mix(leaf, leaf * vec3(0.80, 1.0, 1.12), (1.0 - vB.y) * 0.3);
  // large blotches + fine mottling, plus the greyish waxy bloom of real lotus leaves
  float blot = fbm(p * 2.4 + vB.x * 41.0);
  leaf *= 0.78 + 0.5 * blot;
  leaf *= 0.9 + 0.2 * fbm3(p * 9.0 + vB.x * 31.0);
  leaf = mix(leaf, leaf * 0.78 + vec3(0.035, 0.05, 0.045), 0.28 * smoothstep(0.45, 0.8, fbm3(p * 3.4 + vB.x * 5.0)));
  leaf = mix(leaf, leaf * 1.32 + 0.005, vein * 0.42);
  leaf = mix(leaf, srgb2lin(vec3(0.58, 0.62, 0.28)), smoothstep(0.06, 0.012, r) * 0.75);
  // older leaves: yellowing and browning at the rim, with ragged edge
  float rag = fbm3(p * 8.0 + 5.0 + vB.x * 11.0);
  float age = smoothstep(0.55, 0.95, vB.y) * smoothstep(0.78 + 0.1 * rag, 1.0, rr);
  leaf = mix(leaf, srgb2lin(vec3(0.46, 0.40, 0.14)), age * 0.8);
  leaf = mix(leaf, srgb2lin(vec3(0.36, 0.25, 0.09)), age * smoothstep(0.55, 0.9, rag) * 0.6);

  // folded-over sector shows the pale underside
  float cl = curlAmt(th);
  float underMask = cl * smoothstep(0.90, 0.935, rr);
  vec3 under = srgb2lin(vec3(0.58, 0.66, 0.40)) * (1.0 + 0.5 * vein);
  leaf = mix(leaf, under, underMask);
  // water washing over the low edge of a tilted leaf
  vec2 tdir = normalize(-tilt + 1e-4);
  float lowSide = max(dot(normalize(p + 1e-4), tdir), 0.0) * smoothstep(0.72, 1.0, rr);
  leaf = mix(leaf, leaf * vec3(0.55, 0.9, 0.85), lowSide * 0.55);

  float dif = max(dot(n, L), 0.0);
  vec3 lit = leaf * (uSunCol * dif * 0.80 + uSkyAmb * (0.95 + 0.2 * n.z));
  // light passing through the thin blade (strongest at the rim and on the underside)
  float thin = 0.10 + 0.10 * smoothstep(0.86, 1.0, rr) + 0.30 * underMask;
  lit += leaf * vec3(0.7, 1.0, 0.38) * uSunCol * thin * (1.0 - dif * 0.6);
  // sparse waxy glints: sun on tiny facets, soft sky sheen on the rest
  vec3 Hh = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, Hh), 0.0), 26.0);
  float Fr = 0.03 + 0.5 * pow(1.0 - n.z, 3.0);
  lit += uSunCol * spec * (0.07 + 0.30 * uWet) * (0.4 + 0.9 * blot) + uSkyZen * Fr * 0.38;
  // dark underside lip, thin bright meniscus on the sunny side
  lit *= 1.0 - 0.40 * (1.0 - smoothstep(0.0, 0.028, ed)) * (1.0 - underMask);
  lit += uSunCol * 0.03 * smoothstep(0.03, 0.0, abs(ed - 0.012)) * max(dot(normalize(p + 1e-4), uSun.xy * 0.0 + vec2(Rt * uSun.xy)), 0.0);

  // rain beads (lotus effect)
  if (uWet > 0.02){
    vec2 g = p * 8.0 + vB.x * 31.0;
    vec2 cell = floor(g);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++){
      vec2 cc = cell + vec2(float(i), float(j));
      vec4 hh = h24(cc);
      if (hh.x < uWet * 0.6){
        vec2 ctr = cc + 0.15 + 0.7 * hh.yz;
        float rad = mix(0.07, 0.24, hh.w * hh.w);
        vec2 dv = (g - ctr) / rad;
        float d = length(dv);
        if (d < 1.0){
          vec3 bead = lit * (0.62 + 0.55 * (1.0 - d)) + uSkyZen * 0.10;
          float hl = smoothstep(0.38, 0.0, length(dv - L.xy * 0.45));
          bead += uSunCol * hl * 0.9;
          float rim = smoothstep(0.65, 1.0, d);
          bead *= 1.0 - 0.45 * rim;
          lit = mix(lit, bead, smoothstep(1.0, 0.86, d));
        }
      }
    }
  }
  o = vec4(lit * uFade, aa);
}`;

// ---------------------------------------------------------------- flower petals
const PETAL_VS = `
layout(location = 0) in vec2 aG;
layout(location = 1) in vec4 a0;   // cx, cy, angle, length
layout(location = 2) in vec4 a1;   // halfwidth, lift, layer, kind (0 petal, 1 stamen, 2 pod)
layout(location = 3) in vec4 a2;   // seed, tint, leanx, leany
layout(location = 4) in vec4 a3;   // z0, flower seed, open, scale
${SURF_COMMON}
out vec2 vG; out vec3 vN; out vec4 vA; out float vZ;

vec3 petalPos(float u, float v){
  float L = a0.w, W = a1.x, seed = a2.x, kind = a1.w;
  if (kind > 1.5){
    float r = u * L, t = (v + 1.0) * 3.14159265;
    return vec3(r * cos(t), r * sin(t), L * 0.22 * (1.0 - u * u));
  }
  float ang = a0.z + 0.035 * sin(uTime * 0.5 + seed * 30.0);
  vec2 dir = vec2(cos(ang), sin(ang)), perp = vec2(-dir.y, dir.x);
  float lift = a1.y + 0.035 * sin(uTime * 0.45 + seed * 17.0 + a3.y * 9.0);
  float e = lift * (0.62 + 0.78 * u);
  float r = L * u * cos(e * 0.85);
  float z = L * u * sin(e * 0.85) * 0.9;
  float shape = pow(max(sin(3.14159265 * pow(max(u, 1e-3), 0.78)), 0.0), 0.8);
  float hw = W * (0.10 + 0.90 * shape) * (1.0 + 0.10 * sin(u * 9.0 + seed * 40.0) + 0.06 * sin(u * 17.0 + seed * 13.0));
  if (kind > 0.5) hw = W * (1.0 - u * 0.6);
  float bend = (fract(seed * 7.31) - 0.5) * 0.50;
  float lat = v * hw + bend * L * u * u;
  float cup = 0.55 * W * v * v * (0.25 + 0.75 * u);
  return vec3(dir * r + perp * lat, z + cup);
}

void main(){
  vec2 c = a0.xy;
  vec2 sl = slopeAt(c);
  vec2 d = driftOf(c, a3.y, sl);
  float u = aG.x, v = aG.y;
  vec3 p0 = petalPos(u, v);
  float eps = 0.02;
  vec3 pu = petalPos(min(u + eps, 1.0), v) - petalPos(max(u - eps, 0.0), v);
  vec3 pv = petalPos(u, min(v + eps, 1.0)) - petalPos(u, max(v - eps, -1.0));
  vec3 n = cross(pu, pv);
  if (a1.w > 1.5) n = vec3(0.0, 0.0, 1.0);
  n = normalize(n);
  if (n.z < 0.0) n = -n;
  vec2 lean = a2.zw * p0.z;
  vec2 w = c + d + p0.xy + lean;
  float zt = a3.x + p0.z;
  vG = aG; vN = n; vA = vec4(a1.z, a1.w, a2.y, a2.x); vZ = zt;
  if (uMode == 2) gl_Position = vec4((w - uLxy * zt * 0.85) / uHalf, 0.0, 1.0);
  else gl_Position = projectWorld(w, zt);
}`;

const PETAL_FS = `
${GLSL_COMMON}
in vec2 vG; in vec3 vN; in vec4 vA; in float vZ;
out vec4 o;
uniform int uMode;
uniform vec3 uSun, uSunCol, uSkyAmb, uSkyZen;
uniform float uFade;

void main(){
  float u = vG.x, v = vG.y;
  float kind = vA.y, layer = vA.x, tint = vA.z, seed = vA.w;
  float aa;
  if (kind > 1.5) aa = 1.0;
  else aa = 1.0 - smoothstep(1.0 - max(fwidth(v) * 1.6, 0.02), 1.0, abs(v));
  if (kind < 0.5) aa *= smoothstep(0.0, 0.03, u) ;
  if (aa <= 0.0) discard;
  if (uMode == 1){ o = vec4(aa * (kind > 0.5 ? 0.0 : 0.88), 0.0, 0.0, 0.0); return; }
  if (uMode == 2){ o = vec4(0.01, 0.03, 0.02, aa * (kind > 1.5 ? 0.0 : 0.30) * smoothstep(0.0, 0.25, u)); return; }

  vec3 n = normalize(vN);
  vec3 col;
  float trans = 0.0;
  if (kind > 1.5){
    // receptacle: pale green-yellow disc with a honeycomb of seed pits
    vec2 q = vec2(u * cos((v + 1.0) * 3.14159), u * sin((v + 1.0) * 3.14159)) * 7.0;
    q.x += floor(q.y) * 0.5;
    vec2 f = fract(q) - 0.5;
    float pit = smoothstep(0.28, 0.12, length(f));
    col = mix(srgb2lin(vec3(0.74, 0.76, 0.30)), srgb2lin(vec3(0.45, 0.50, 0.16)), pit * 0.9);
    col = mix(col, srgb2lin(vec3(0.60, 0.64, 0.22)), smoothstep(0.7, 1.0, u));
  } else if (kind > 0.5){
    col = mix(srgb2lin(vec3(0.96, 0.72, 0.16)), srgb2lin(vec3(0.99, 0.90, 0.46)), u);
    col = mix(col, srgb2lin(vec3(0.98, 0.84, 0.30)), step(0.82, u));
  } else {
    vec3 white = srgb2lin(vec3(0.995, 0.955, 0.945));
    vec3 pink  = srgb2lin(vec3(0.93, 0.40, 0.60));
    vec3 deep  = srgb2lin(vec3(0.82, 0.24, 0.48));
    float tipw = smoothstep(0.10, 1.0, u);
    // watercolour-like, uneven pink wash that runs up from the tip and along the margin
    float wash = 0.65 + 0.7 * fbm3(vec2(u * 3.0, v * 1.6) + seed * 9.0);
    col = mix(white, pink, clamp(pow(tipw, 0.9) * tint * wash, 0.0, 1.0));
    col = mix(col, deep, smoothstep(0.60, 1.0, abs(v)) * 0.34 * tint * tipw * wash);
    col = mix(col, srgb2lin(vec3(0.95, 0.93, 0.68)), (1.0 - smoothstep(0.0, 0.16, u)) * 0.70);
    // fine longitudinal veins: darker pink lines fanning out from the base
    float vv = v * (5.0 + 8.0 * u) + 0.6 * vnoise(vec2(u * 5.0, v * 3.0) + seed * 5.0);
    float line = exp(-pow((fract(vv * 1.6) - 0.5) / 0.14, 2.0));
    col = mix(col, col * vec3(0.96, 0.66, 0.78), 0.30 * line * smoothstep(0.08, 0.45, u));
    // thin, pale margin
    col = mix(col, white, smoothstep(0.86, 1.0, abs(v)) * 0.35);
    trans = 0.20 + 0.45 * smoothstep(0.4, 1.0, abs(v)) + 0.25 * smoothstep(0.7, 1.0, u);
  }
  vec3 L = normalize(uSun);
  float dw = (dot(n, L) + 0.45) / 1.45;
  dw = clamp(dw, 0.0, 1.0);
  float ao = mix(0.50 + 0.07 * layer, 1.0, smoothstep(0.05, 0.85, u));
  if (kind > 0.5) ao = 0.9;
  vec3 lit = col * (uSkyAmb * 0.85 * ao + uSunCol * dw * 0.62 * mix(0.6, 1.0, ao));
  lit += col * vec3(1.0, 0.55, 0.68) * uSunCol * trans * 0.26 * mix(0.6, 1.0, ao) + col * vec3(1.0, 0.7, 0.78) * uSkyAmb * trans * 0.10;
  vec3 Hh = normalize(L + vec3(0.0, 0.0, 1.0));
  lit += uSunCol * pow(max(dot(n, Hh), 0.0), 40.0) * 0.07 * step(kind, 0.5);
  o = vec4(lit * uFade, aa);
}`;

// ---------------------------------------------------------------- underwater weeds (drawn into a world-space texture)
const WEED_VS = `
layout(location = 0) in vec2 aG;
layout(location = 1) in vec4 iA;   // x, y, angle, length
layout(location = 2) in vec4 iB;   // width, seed, curve, _
layout(location = 3) in vec4 iC;   // colour
uniform float uTime, uWind;
uniform vec4 uDyn, uDom;
uniform sampler2D uD1;
out vec2 vG; out vec3 vC;
void main(){
  float u = aG.x, v = aG.y;
  float seed = iB.y, L = iA.w;
  vec2 base = iA.xy;
  vec2 dir = vec2(cos(iA.z), sin(iA.z)), perp = vec2(-dir.y, dir.x);
  // the water surface slope (ripples, clicks) shoves the blades; a slow coherent current leans the whole bed
  vec2 sl = textureLod(uD1, (base - uDom.xy) / uDom.zw, 0.0).gb;
  vec2 cur = vec2(sin(uTime * 0.21 + base.x * 1.3 + base.y * 0.7), cos(uTime * 0.17 + base.y * 1.1 - base.x * 0.5)) * 0.55
           + vec2(sin(uTime * 0.07 + seed), cos(uTime * 0.05 + seed * 1.7)) * 0.30;
  float k = u * u;                                  // fixed at the root, free at the tip
  float f1 = 0.7 + 0.6 * fract(seed * 3.7), f2 = 0.35 + 0.4 * fract(seed * 7.1);
  // waves travelling up the blade (phase lag) so it undulates instead of swinging stiffly
  float w1 = sin(uTime * f1 * uWind - u * (3.2 + 2.2 * fract(seed * 5.3)) + seed * 20.0);
  float w2 = sin(uTime * f2 - u * 2.0 + seed * 9.0);
  vec2 off = cur * 0.24 * L * k * uWind - sl * 1.7 * L * k
           + perp * (w1 * 0.085 + w2 * 0.06) * L * (0.25 * u + 0.75 * k) * 1.5
           + dir * w2 * 0.035 * L * k
           + perp * iB.z * L * k;
  // a ribbon that twists: it narrows as it turns edge-on
  float tw = 0.45 + 0.55 * abs(cos(seed * 30.0 + u * 5.0 + uTime * 0.35 * f2 + w1 * 0.6));
  float w = iB.x * pow(1.0 - u, 0.65) * (0.45 + 0.55 * smoothstep(0.0, 0.12, u)) * tw;
  vec2 pos = base + dir * (L * u * (1.0 - 0.12 * u)) + off + perp * (v * w);
  vG = aG; vC = iC.rgb * (0.85 + 0.3 * tw);
  gl_Position = vec4((pos - uDyn.xy) / uDyn.zw * 2.0 - 1.0, 0.0, 1.0);
}`;
const WEED_FS = `
in vec2 vG; in vec3 vC;
out vec4 o;
void main(){
  float u = vG.x, v = vG.y;
  float a = smoothstep(1.0, 0.7, abs(v)) * 0.96;
  vec3 col = mix(vC * 0.55, vC * 1.05 + vec3(0.01, 0.01, 0.0), smoothstep(0.0, 1.0, u));
  col *= 1.0 + 0.22 * smoothstep(0.4, 0.0, abs(v));
  o = vec4(col * a, a);
}`;

// ------------------------------------------------------------------------------------------

function quadMesh(gl: GL, instA: Float32Array, instB: Float32Array): Mesh {
  const corners = new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]);
  return new Mesh(gl, [
    { loc: 0, size: 2, data: corners },
    { loc: 1, size: 4, data: instA, divisor: 1 },
    { loc: 2, size: 4, data: instB, divisor: 1 },
  ]);
}

function gridData(nu: number, nv: number): { g: Float32Array; idx: Uint16Array } {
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

interface PadI { x: number; y: number; R: number; rot: number; seed: number; tint: number; curl: number; z: number }
interface PetalI { cx: number; cy: number; ang: number; len: number; wid: number; lift: number; layer: number; kind: number; seed: number; tint: number; lx: number; ly: number; z0: number; fs: number; open: number; sc: number }

export class Plants {
  private padProg: Program;
  private petalProg: Program;
  private weedProg: Program;
  private padMesh: Mesh | null = null;
  private petalLayers: { mesh: Mesh; count: number }[] = [];
  private weedMesh: Mesh | null = null;
  private weedCount = 0;
  private petalGrid: { g: Float32Array; idx: Uint16Array };
  private weedGrid: { g: Float32Array; idx: Uint16Array };
  padCount = 0; petalCount = 0;
  pads: PadI[] = [];

  constructor(private gl: GL) {
    this.padProg = new Program(gl, PAD_VS, PAD_FS, 'pad');
    this.petalProg = new Program(gl, PETAL_VS, PETAL_FS, 'petal');
    this.weedProg = new Program(gl, WEED_VS, WEED_FS, 'weed');
    this.petalGrid = gridData(9, 8);
    this.weedGrid = gridData(10, 2);
  }

  // ------------------------------------------------------------ layout
  layout(halfW: number, halfH: number, bed: Bed, dyn: number[]): void {
    this.layoutSurface(halfW, halfH);
    this.layoutWeeds(halfW, halfH, bed, dyn);
  }

  private layoutSurface(halfW: number, halfH: number): void {
    const r = mulberry32(2024);
    const pads: PadI[] = [];
    // clusters hug the frame so the middle stays open water
    const anchors = [
      { x: -0.90, y: 0.68, n: 4, f: 'open' }, { x: 0.94, y: 0.52, n: 3, f: 'half' },
      { x: 0.66, y: -0.90, n: 4, f: 'open' }, { x: -0.70, y: -0.94, n: 3, f: 'bud' },
      { x: -1.04, y: -0.18, n: 1, f: '' }, { x: 0.20, y: 1.04, n: 1, f: '' },
      { x: 1.04, y: -0.36, n: 1, f: '' },
    ];
    const flowers: { x: number; y: number; R: number; kind: string; seed: number }[] = [];
    let id = 0;
    for (const a of anchors) {
      const cx = a.x * halfW, cy = a.y * halfH;
      const placed: PadI[] = [];
      for (let k = 0, tries = 0; k < a.n && tries < 200; tries++) {
        const R = k === 0 ? lerp(0.19, 0.26, r()) : lerp(0.11, 0.22, r());
        const ang = r() * TAU, dist = (k === 0 ? 0 : 0.26 + r() * 0.30) * (0.8 + 0.3 * r());
        const x = cx + Math.cos(ang) * dist, y = cy + Math.sin(ang) * dist * 0.9;
        let ok = true;
        for (const q of placed) if (Math.hypot(q.x - x, q.y - y) < (q.R + R) * 0.80) { ok = false; break; }
        // keep the central open-water area free
        if (Math.abs(x) < halfW * 0.62 && Math.abs(y) < halfH * 0.62) ok = false;
        if (!ok) continue;
        const p: PadI = { x, y, R, rot: r() * TAU, seed: r(), tint: r(), curl: lerp(0.10, 0.30, r()), z: 0.010 + 0.004 * (id++ % 3) };
        placed.push(p); k++;
      }
      pads.push(...placed);
      if (a.f) {
        // flower in the gap of the cluster that is furthest from every leaf centre
        let best: { x: number; y: number; s: number } | null = null;
        for (let t = 0; t < 70; t++) {
          const ang = r() * TAU, dist = 0.10 + r() * 0.42;
          const x = cx + Math.cos(ang) * dist, y = cy + Math.sin(ang) * dist;
          if (Math.abs(x) < halfW * 0.60 && Math.abs(y) < halfH * 0.60) continue;
          if (Math.abs(x) > halfW * 0.84 || Math.abs(y) > halfH * 0.84) continue;
          let m = 9;
          for (const q of placed) m = Math.min(m, Math.hypot(q.x - x, q.y - y) / q.R);
          if (!best || m > best.s) best = { x, y, s: m };
        }
        if (best) flowers.push({ x: best.x, y: best.y, R: a.f === 'bud' ? 0.085 : lerp(0.155, 0.185, r()), kind: a.f, seed: r() });
        if (a.f === 'half' || a.f === 'open') {
          // a bud close to the open flower
          const ang = r() * TAU;
          if (best) flowers.push({ x: best.x + Math.cos(ang) * 0.28, y: best.y + Math.sin(ang) * 0.24, R: 0.07, kind: 'bud', seed: r() });
        }
      }
    }
    this.pads = pads;
    this.padCount = pads.length;
    const A = new Float32Array(pads.length * 4), B = new Float32Array(pads.length * 4);
    pads.forEach((p, i) => {
      A.set([p.x, p.y, p.R, p.rot], i * 4);
      B.set([p.seed, p.tint, p.curl, p.z], i * 4);
    });
    this.padMesh?.dispose();
    this.padMesh = quadMesh(this.gl, A, B);

    // flowers -> petals
    const pet: PetalI[] = [];
    for (const f of flowers) this.buildFlower(pet, f, mulberry32(Math.floor(f.seed * 1e6) + 5));
    this.petalCount = pet.length;
    for (const l of this.petalLayers) l.mesh.dispose();
    this.petalLayers = [];
    const gl = this.gl;
    for (let L = 0; L <= 6; L++) {
      const sub = pet.filter((q) => q.layer === L);
      if (!sub.length) continue;
      const a0 = new Float32Array(sub.length * 4), a1 = new Float32Array(sub.length * 4), a2 = new Float32Array(sub.length * 4), a3 = new Float32Array(sub.length * 4);
      sub.forEach((p, i) => {
        a0.set([p.cx, p.cy, p.ang, p.len], i * 4);
        a1.set([p.wid, p.lift, p.layer, p.kind], i * 4);
        a2.set([p.seed, p.tint, p.lx, p.ly], i * 4);
        a3.set([p.z0, p.fs, p.open, p.sc], i * 4);
      });
      const mesh = new Mesh(gl, [
        { loc: 0, size: 2, data: this.petalGrid.g },
        { loc: 1, size: 4, data: a0, divisor: 1 },
        { loc: 2, size: 4, data: a1, divisor: 1 },
        { loc: 3, size: 4, data: a2, divisor: 1 },
        { loc: 4, size: 4, data: a3, divisor: 1 },
      ], this.petalGrid.idx);
      this.petalLayers.push({ mesh, count: sub.length });
    }
  }

  private buildFlower(out: PetalI[], f: { x: number; y: number; R: number; kind: string; seed: number }, r: () => number): void {
    const R = f.R, kind = f.kind;
    const z0 = 0.030;
    const fs = f.seed;
    const lean: [number, number] = kind === 'bud' ? [(r() - 0.5) * 0.7, (r() - 0.5) * 0.7] : [(r() - 0.5) * 0.10, (r() - 0.5) * 0.10];
    const rot0 = r() * TAU;
    const tintBase = kind === 'bud' ? 0.95 : 0.80 + 0.2 * r();
    type Layer = { n: number; len: number; wid: number; lift: number; z: number };
    let layers: Layer[];
    if (kind === 'open') layers = [
      { n: 10, len: 1.0, wid: 0.27, lift: 0.18, z: 0 }, { n: 9, len: 0.93, wid: 0.26, lift: 0.34, z: 0.008 },
      { n: 8, len: 0.82, wid: 0.24, lift: 0.56, z: 0.016 }, { n: 7, len: 0.68, wid: 0.21, lift: 0.84, z: 0.024 },
      { n: 5, len: 0.50, wid: 0.17, lift: 1.10, z: 0.032 }];
    else if (kind === 'half') layers = [
      { n: 9, len: 0.96, wid: 0.28, lift: 0.50, z: 0 }, { n: 8, len: 0.88, wid: 0.26, lift: 0.68, z: 0.008 },
      { n: 7, len: 0.76, wid: 0.23, lift: 0.88, z: 0.016 }, { n: 6, len: 0.62, wid: 0.20, lift: 1.08, z: 0.024 },
      { n: 5, len: 0.48, wid: 0.17, lift: 1.24, z: 0.032 }];
    else layers = [
      { n: 6, len: 1.0, wid: 0.34, lift: 1.10, z: 0 }, { n: 5, len: 0.86, wid: 0.30, lift: 1.28, z: 0.01 }, { n: 4, len: 0.62, wid: 0.24, lift: 1.42, z: 0.02 }];
    layers.forEach((ly, li) => {
      const off = (li % 2) * (TAU / ly.n) * 0.5 + r() * 0.2;
      for (let i = 0; i < ly.n; i++) {
        const ang = rot0 + off + (i / ly.n) * TAU + (r() - 0.5) * (TAU / ly.n) * 0.28;
        const len = R * ly.len * lerp(0.9, 1.08, r());
        out.push({
          cx: f.x, cy: f.y, ang, len, wid: R * ly.wid * lerp(0.9, 1.1, r()) * (kind === 'bud' ? 0.9 : 1),
          lift: ly.lift + (r() - 0.5) * 0.14, layer: li, kind: 0, seed: r(), tint: clamp(tintBase * lerp(0.75, 1.0, r()) * (1 - 0.1 * li), 0, 1),
          lx: lean[0], ly: lean[1], z0: z0 + ly.z * R, fs, open: 1, sc: R,
        });
      }
    });
    if (kind !== 'bud') {
      const podZ = z0 + 0.10 * R;
      for (let i = 0; i < 34; i++) {
        const ang = rot0 + (i / 34) * TAU + (r() - 0.5) * 0.2;
        const rad = 0.09 * R;
        out.push({
          cx: f.x + Math.cos(ang) * rad, cy: f.y + Math.sin(ang) * rad, ang, len: 0.34 * R * lerp(0.8, 1.1, r()), wid: 0.020 * R,
          lift: 1.2 + (r() - 0.5) * 0.3, layer: 5, kind: 1, seed: r(), tint: 0, lx: lean[0], ly: lean[1], z0: podZ, fs, open: 1, sc: R,
        });
      }
      out.push({ cx: f.x, cy: f.y, ang: 0, len: 0.15 * R, wid: 0, lift: 0, layer: 6, kind: 2, seed: r(), tint: 0, lx: lean[0], ly: lean[1], z0: podZ, fs, open: 1, sc: R });
    }
  }

  private layoutWeeds(halfW: number, halfH: number, bed: Bed, dyn: number[]): void {
    const r = mulberry32(99);
    const cl: { x: number; y: number }[] = [];
    const ex = halfW + 0.25, ey = halfH + 0.25;
    const target = Math.round(clamp(ex * ey * 3.0, 10, 34));
    for (let t = 0; t < 3000 && cl.length < target; t++) {
      const x = (r() * 2 - 1) * ex, y = (r() * 2 - 1) * ey;
      const s = bed.sample(x, y);
      // deeper bed, off the stones, never in the sand-bar core
      if (s[0] > 0.34 || s[0] < 0.01 || s[1] > 0.1 || s[3] > 0.5) continue;
      let ok = true;
      for (const c of cl) if (Math.hypot(c.x - x, c.y - y) < 0.46) { ok = false; break; }
      if (ok) cl.push({ x, y });
    }
    const A: number[] = [], B: number[] = [], C: number[] = [];
    const greens = [[0.045, 0.16, 0.06], [0.08, 0.20, 0.06], [0.04, 0.14, 0.08], [0.10, 0.22, 0.07], [0.06, 0.17, 0.07]];
    for (const c of cl) {
      const n = 12 + Math.floor(r() * 16);
      const base = r() * TAU;               // this clump leans with the current
      const gi = Math.floor(r() * greens.length);
      for (let i = 0; i < n; i++) {
        const rad = 0.035 * Math.sqrt(r());
        const a = r() * TAU;
        const ang = r() < 0.7 ? base + (r() + r() + r() - 1.5) * 1.5 : r() * TAU;
        A.push(c.x + Math.cos(a) * rad, c.y + Math.sin(a) * rad, ang, lerp(0.22, 0.62, Math.pow(r(), 1.3)));
        B.push(lerp(0.010, 0.021, r()), r() * 6.28, (r() - 0.5) * 1.1, 0);
        const g = greens[(gi + (r() < 0.25 ? 1 : 0)) % greens.length];
        const k = lerp(0.85, 1.2, r());
        C.push(g[0] * k, g[1] * k, g[2] * k, 1);
      }
    }
    this.weedCount = A.length / 4;
    this.weedMesh?.dispose();
    this.weedMesh = new Mesh(this.gl, [
      { loc: 0, size: 2, data: this.weedGrid.g },
      { loc: 1, size: 4, data: new Float32Array(A), divisor: 1 },
      { loc: 2, size: 4, data: new Float32Array(B), divisor: 1 },
      { loc: 3, size: 4, data: new Float32Array(C), divisor: 1 },
    ], this.weedGrid.idx);
  }

  // ------------------------------------------------------------ drawing
  private common(p: Program, c: SurfCtx, mode: number): void {
    const e = c.env;
    p.f('uHalf', c.halfW, c.halfH).f('uCamH', c.camH).f('uTime', c.time).f('uWind', e.wind)
      .f('uDom', c.domMin[0], c.domMin[1], c.domSize[0], c.domSize[1])
      .f('uDyn', c.dyn[0], c.dyn[1], c.dyn[2], c.dyn[3])
      .i('uMode', mode)
      .f('uLxy', e.sun[0] / e.sun[2], e.sun[1] / e.sun[2])
      .tex('uD1', c.d1)
      .f('uSun', e.sun[0], e.sun[1], e.sun[2])
      .f('uSunCol', e.sunCol[0], e.sunCol[1], e.sunCol[2])
      .f('uSkyAmb', e.skyAmb[0], e.skyAmb[1], e.skyAmb[2])
      .f('uSkyZen', e.skyZen[0], e.skyZen[1], e.skyZen[2])
      .f('uWet', e.wet).f('uFade', c.fade);
  }

  /** leaf / flower footprints for the shadow-and-contact target (R channel, MAX blended) */
  drawFootprints(c: SurfCtx): void {
    const gl = this.gl;
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.MAX);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.colorMask(true, false, false, false);
    if (this.padMesh) { this.common(this.padProg.use(), c, 1); this.padMesh.draw(gl.TRIANGLES, this.padCount); }
    if (this.petalLayers.length) { this.common(this.petalProg.use(), c, 1); for (const l of this.petalLayers) l.mesh.draw(gl.TRIANGLES, l.count); }
    gl.colorMask(true, true, true, true);
    gl.blendEquation(gl.FUNC_ADD);
    gl.disable(gl.BLEND);
  }

  /** the visible leaves and flowers (alpha blended over the water) */
  drawSurface(c: SurfCtx): void {
    const gl = this.gl;
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (this.padMesh) { this.common(this.padProg.use(), c, 0); this.padMesh.draw(gl.TRIANGLES, this.padCount); }
    // petals ring by ring: each ring first casts a soft shadow on the rings beneath it
    for (const l of this.petalLayers) {
      this.common(this.petalProg.use(), c, 2); l.mesh.draw(gl.TRIANGLES, l.count);
      this.common(this.petalProg.use(), c, 0); l.mesh.draw(gl.TRIANGLES, l.count);
    }
    gl.disable(gl.BLEND);
  }

  drawWeeds(c: SurfCtx): void {
    const gl = this.gl;
    if (!this.weedMesh) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.weedProg.use().f('uTime', c.time).f('uWind', c.env.wind).f('uDyn', c.dyn[0], c.dyn[1], c.dyn[2], c.dyn[3])
      .f('uDom', c.domMin[0], c.domMin[1], c.domSize[0], c.domSize[1]).tex('uD1', c.d1);
    this.weedMesh.draw(gl.TRIANGLES, this.weedCount);
    gl.disable(gl.BLEND);
  }
}
