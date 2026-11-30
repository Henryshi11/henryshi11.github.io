import { GLSL_COMMON } from './common';

// Pass A: bed height + masks. Output: R height(0..1), G stone mask, B stone id, A sand-bar mask.
export const BED_A_FS = `
${GLSL_COMMON}
in vec2 vUv; out vec4 o;
uniform float uHalf;
uniform float uSeed;

// Dome field (boulders / pebbles). Returns (height, mask, id).
vec3 domes(vec2 p, float cell, float rmin, float rmax, float prob, float hAmp, float seed){
  vec2 ci = floor(p / cell);
  float best = 0.0, bmask = 0.0, bid = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++){
    vec2 c = ci + vec2(float(i), float(j));
    vec4 r = h24(c + seed);
    vec4 r2 = h24(c + seed + 71.3);
    vec2 ctr = (c + 0.12 + 0.76 * r.xy) * cell;
    // placement weight: more stones away from the middle of the view, fewer on the open sand
    float away = smoothstep(0.55, 1.5, length(ctr / vec2(1.55, 1.0)));
    float pr = prob * (0.25 + 0.75 * away);
    if (r2.x > pr) continue;
    float R = mix(rmin, rmax, r.z * r.z);
    float ang = r.w * 6.2831853;
    vec2 dv = p - ctr;
    vec2 q = vec2(dot(dv, vec2(cos(ang), sin(ang))), dot(dv, vec2(-sin(ang), cos(ang))));
    q.y *= 1.0 + 0.55 * r2.y;
    // lumpy outline
    float th = atan(q.y, q.x);
    float lump = 1.0 + 0.10 * sin(th * 3.0 + r2.z * 6.0) + 0.06 * sin(th * 5.0 + r2.w * 6.0);
    float t = 1.0 - dot(q, q) / (R * R * lump * lump);
    if (t <= 0.0) continue;
    float hh = hAmp * (0.55 + 0.45 * r.z) * pow(t, 0.52) * (0.9 + 0.2 * vnoise(dv * 22.0 + r.xy * 30.0));
    if (hh > best){ best = hh; bmask = smoothstep(0.0, 0.09, t); bid = r2.w; }
  }
  return vec3(best, bmask, bid);
}

void main(){
  vec2 p = (vUv * 2.0 - 1.0) * uHalf;
  // diagonal sand bar crossing the view from lower-left to upper-right
  float a = 0.50;
  vec2 ax = vec2(cos(a), sin(a)), pr = vec2(-ax.y, ax.x);
  float s = dot(p, ax), d = dot(p, pr);
  float warp = 0.50 * (vnoise(vec2(s * 0.45 + 3.7, 1.3)) - 0.5) * 2.0 + 0.14 * sin(s * 1.15 + 0.8);
  float dd = d - 0.05 - warp;
  float wid = 0.46 + 0.30 * vnoise(vec2(s * 0.6, 7.1));
  float bar = 1.0 - smoothstep(wid * 0.40, wid * 1.55, abs(dd));
  bar *= 0.70 + 0.30 * smoothstep(0.25, 0.6, fbm(p * 1.4 + 4.0));

  float deep = 0.08 + 0.15 * fbm(p * 0.9 + 2.0);
  float sand = bar * (0.50 + 0.10 * fbm(p * 2.2 + 9.0));
  float H = deep + sand;
  // soft sand ripples, aligned roughly with the bar
  float rp = dot(p, vec2(cos(a + 1.45), sin(a + 1.45))) * 30.0 + 5.0 * fbm(p * 2.6);
  H += 0.0085 * sin(rp) * smoothstep(0.30, 0.85, bar);
  H += 0.010 * (fbm(p * 7.0) - 0.5) * smoothstep(0.2, 0.7, bar);

  vec3 big = domes(p, 0.70, 0.07, 0.25, 0.50, 0.34, uSeed);
  vec3 mid = domes(p + 5.5, 0.30, 0.025, 0.085, 0.32, 0.12, uSeed + 11.0);
  vec3 peb = domes(p + 9.1, 0.13, 0.011, 0.034, 0.17 * (0.35 + 0.65 * bar), 0.040, uSeed + 29.0);
  peb.y *= 0.6;

  float st = big.x, mask = big.y, id = big.z;
  if (mid.x > st){ st = mid.x; mask = mid.y; id = mid.z; }
  if (peb.x > st){ st = peb.x; mask = peb.y; id = peb.z; }
  // stones rest on the local ground; dome height falls to zero at its rim so the join is continuous
  H += st;
  o = vec4(clamp(H, 0.0, 1.0), mask, id, bar);
}
`;

// Pass B: albedo (AO baked in) + height in alpha; second target holds height-field slopes.
export const BED_B_FS = `
${GLSL_COMMON}
in vec2 vUv;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
uniform sampler2D uA;
uniform float uHalf;
uniform float uTexelW;   // world size of one texel
uniform float uDepthScale;

vec4 A(vec2 p){ return texture(uA, p / (2.0 * uHalf) + 0.5); }

void main(){
  vec2 p = (vUv * 2.0 - 1.0) * uHalf;
  vec4 c = A(p);
  float H = c.r, stone = c.g, id = c.b, bar = c.a;

  // cavity / ambient occlusion from two blur radii
  float b1 = 0.0, b2 = 0.0;
  for (int i = 0; i < 8; i++){
    float an = float(i) * 0.785398;
    vec2 dir = vec2(cos(an), sin(an));
    b1 += A(p + dir * 0.030).r;
    b2 += A(p + dir * 0.100).r;
  }
  b1 *= 0.125; b2 *= 0.125;
  float cav = clamp((b1 - H) * 9.0, 0.0, 1.0);
  float cav2 = clamp((b2 - H) * 3.2, 0.0, 1.0);
  float ao = (1.0 - 0.55 * cav) * (1.0 - 0.38 * cav2);

  // slopes of the world height (depthScale * H)
  float e = uTexelW * 1.5;
  float hx = (A(p + vec2(e, 0.0)).r - A(p - vec2(e, 0.0)).r) / (2.0 * e);
  float hy = (A(p + vec2(0.0, e)).r - A(p - vec2(0.0, e)).r) / (2.0 * e);

  // palette (linear)
  vec3 sandA = srgb2lin(vec3(0.90, 0.78, 0.55));
  vec3 sandB = srgb2lin(vec3(0.80, 0.64, 0.40));
  vec3 sandC = srgb2lin(vec3(0.95, 0.86, 0.66));
  vec3 silt0 = srgb2lin(vec3(0.17, 0.25, 0.15));
  vec3 silt1 = srgb2lin(vec3(0.26, 0.31, 0.19));
  vec3 rock0 = srgb2lin(vec3(0.40, 0.38, 0.34));
  vec3 rock1 = srgb2lin(vec3(0.28, 0.31, 0.31));
  vec3 rock2 = srgb2lin(vec3(0.46, 0.39, 0.31));
  vec3 mossA = srgb2lin(vec3(0.20, 0.34, 0.12));
  vec3 mossB = srgb2lin(vec3(0.12, 0.24, 0.10));
  vec3 algae = srgb2lin(vec3(0.22, 0.40, 0.18));

  float n1 = fbm(p * 3.0 + 1.7);
  float n2 = fbm(p * 11.0 + 6.2);
  vec3 sandCol = mix(sandB, sandA, smoothstep(0.25, 0.75, n1));
  sandCol = mix(sandCol, sandC, smoothstep(0.55, 0.9, n2) * 0.6);
  vec3 siltCol = mix(silt0, silt1, fbm(p * 2.2 + 3.0));

  float sandMix = smoothstep(0.22, 0.58, bar + 0.28 * (fbm(p * 5.0 + 8.0) - 0.5));
  vec3 col = mix(siltCol, sandCol, sandMix);
  // green film of algae on the edges of the sand and in the deep
  float alg = smoothstep(0.50, 0.78, fbm(p * 8.5 + 2.2)) * (1.0 - 0.6 * sandMix);
  col = mix(col, algae, 0.55 * alg);

  // stones
  vec3 rock = mix(rock0, rock1, smoothstep(0.2, 0.6, id));
  rock = mix(rock, rock2, smoothstep(0.6, 0.95, id) * 0.7);
  rock *= 0.82 + 0.36 * fbm(p * 26.0 + id * 40.0);
  float mossN = fbm(p * 9.0 + id * 13.0);
  float moss = smoothstep(0.40, 0.68, mossN + 0.18 * (1.0 - stone) + 0.10 * (H - 0.5)) * smoothstep(0.7, 0.95, stone);
  vec3 mossCol = mix(mossB, mossA, fbm(p * 20.0 + 4.0));
  rock = mix(rock, mossCol, moss * 0.9);
  col = mix(col, rock, stone);

  col *= ao;
  // convex edges catch a touch more light
  col *= 1.0 + 0.5 * clamp((H - b1) * 5.0, 0.0, 0.5);

  o0 = vec4(col, H);
  o1 = vec4(hx * uDepthScale, hy * uDepthScale, 0.0, 0.0);
}
`;

// Tileable detail noise (4 independent channels).
export const DETAIL_FS = `
${GLSL_COMMON}
in vec2 vUv; out vec4 o;
void main(){
  vec2 p = vUv;
  float r = pnoise(p * 64.0, 64.0) * 0.6 + pnoise(p * 128.0 + 3.1, 128.0) * 0.4;
  float g = pnoise(p * 48.0 + 11.0, 48.0) * 0.6 + pnoise(p * 96.0 + 5.7, 96.0) * 0.4;
  float b = pnoise(p * 32.0 + 23.0, 32.0) * 0.55 + pnoise(p * 80.0 + 9.3, 80.0) * 0.45;
  float a = pnoise(p * 16.0 + 31.0, 16.0) * 0.6 + pnoise(p * 40.0 + 1.9, 40.0) * 0.4;
  o = vec4(r, g, b, a);
}
`;
