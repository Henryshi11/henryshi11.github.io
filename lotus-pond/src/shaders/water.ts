import { GLSL_COMMON } from './common';

// The water surface pass. Everything the viewer sees of the pond is composed here:
//   surface normal (ambient wavelets + simulated ripples) -> real Snell refraction
//   -> height-field bed (parallax-correct) -> sun with height-field shadows, leaf shadows and caustics
//   -> underwater plants / fish -> absorption + in-scatter -> sky reflection + sun glints.
export const WATER_FS = `
${GLSL_COMMON}
in vec2 vUv; out vec4 o;

uniform vec2 uHalf;
uniform float uCamH, uTime;
uniform vec4 uDom;
uniform sampler2D uD1, uD2, uBed, uBedS, uDetail, uOcc, uWeed, uFish;
uniform float uBedHalf, uDepthMax, uDepthScale;
uniform vec4 uDyn;
uniform float uDynRes;
uniform vec3 uSun, uSunW, uSunCol, uSkyAmb, uSkyZen, uSkyHor, uScatter, uSigma, uFogCol;
uniform float uCaustic, uKc, uRefr, uSpec, uSimGain, uAmbAmp, uCloud, uCloudBright, uFog, uWet, uWind, uRough, uSpecI, uFishDepth, uFade;

const float WA[12] = float[12](0.15, 0.83, 1.37, 1.95, 2.31, 2.88, 3.52, 4.05, 4.61, 5.14, 5.58, 6.05);
const float WL[12] = float[12](0.70, 0.52, 0.41, 0.33, 0.27, 0.22, 0.18, 0.15, 0.125, 0.105, 0.088, 0.075);
const float WP[12] = float[12](0.0, 1.7, 3.1, 4.4, 5.9, 0.9, 2.6, 5.1, 3.8, 0.4, 2.2, 4.9);

// ambient wind wavelets: analytic slope and Hessian of the height
void ambient(vec2 p0, out vec2 sl, out vec3 hs){
  sl = vec2(0.0); hs = vec3(0.0);
  vec2 p = p0 + 0.05 * vec2(vnoise(p0 * 1.6 + uTime * 0.05), vnoise(p0 * 1.6 + 9.3 - uTime * 0.04)) - 0.025;
  float m1 = vnoise(p * 0.55 + vec2(0.0, uTime * 0.045));
  float m2 = vnoise(p * 0.85 + vec2(31.0, -uTime * 0.037));
  for (int i = 0; i < 12; i++){
    float k = 6.2831853 / WL[i];
    vec2 dir = vec2(cos(WA[i]), sin(WA[i]));
    float ph = dot(dir, p) * k + uTime * 1.1 * sqrt(k) + WP[i];
    float m = mix(m1, m2, fract(float(i) * 0.37));
    float amp = uAmbAmp * (0.42 + 1.0 * m * m) * 0.0085 * pow(WL[i] / 0.2, 0.25);
    float c = cos(ph), s = sin(ph);
    sl += dir * amp * c;
    float hk = -amp * k * s;
    hs += vec3(dir.x * dir.x, dir.y * dir.y, dir.x * dir.y) * hk;
  }
}

vec2 simUV(vec2 p){ return (p - uDom.xy) / uDom.zw; }
vec2 dynUV(vec2 p){ return (p - uDyn.xy) / uDyn.zw; }
vec2 bedUV(vec2 p){ return p / (2.0 * uBedHalf) + 0.5; }

vec2 limitSlope(vec2 s){ return s * min(1.0, 0.26 / (length(s) + 1e-5)); }
vec2 slopeAt(vec2 p){
  vec2 sa; vec3 ha; ambient(p, sa, ha);
  return limitSlope(sa + texture(uD1, simUV(p)).gb * uSimGain);
}
void surf(vec2 p, out vec2 sl, out vec3 hs){
  vec2 sa; vec3 ha; ambient(p, sa, ha);
  vec2 su = simUV(p);
  sl = sa + texture(uD1, su).gb * uSimGain;
  hs = ha + texture(uD2, su).rgb * uSimGain;
}

float bedH(vec2 p){ return texture(uBed, bedUV(p)).a; }

vec3 skyColor(vec3 d){
  float t = clamp(d.z, 0.0, 1.0);
  vec3 c = mix(uSkyHor, uSkyZen, pow(t, 0.55));
  vec2 cp = d.xy / (d.z + 0.35);
  float cl = fbm3(cp * 1.3 + vec2(uTime * 0.006 * uWind, uTime * 0.003));
  c = mix(c, vec3(uCloudBright), smoothstep(0.42, 0.78, cl) * uCloud);
  return c;
}

void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec2 P0 = ndc * uHalf;

  // --- surface -------------------------------------------------------------
  vec2 sl = slopeAt(P0);
  vec3 nR = normalize(vec3(-sl * uRefr, 1.0));
  vec3 nS = normalize(vec3(-sl * uSpec, 1.0));
  vec3 V = normalize(vec3(-P0, uCamH));
  vec3 R = refract(-V, nR, 0.75);
  vec2 rxy = R.xy / (-R.z);

  // --- bed intersection (two height refinements) ---------------------------------
  float dpt = uDepthMax - 0.30 * uDepthScale;
  vec2 q = P0 + rxy * dpt;
  dpt = uDepthMax - uDepthScale * bedH(q);
  q = P0 + rxy * dpt;
  dpt = uDepthMax - uDepthScale * bedH(q);
  q = P0 + rxy * dpt;
  vec2 buv = bedUV(q);
  vec4 bed = texture(uBed, buv);
  float Hq = bed.a;
  dpt = uDepthMax - uDepthScale * Hq;
  vec2 bslope = texture(uBedS, buv).rg;

  vec3 gr = texture(uDetail, q * 3.0).rgb;
  vec3 albedo = bed.rgb * (0.74 + 0.52 * gr.r);
  vec3 nb = normalize(vec3(-bslope * 1.4 + (gr.gb - 0.5) * 0.55, 1.0));

  // --- sun at the bed ------------------------------------------------------
  vec2 Lxy = uSunW.xy / uSunW.z;
  // height-field shadow from stones
  float hq = uDepthScale * Hq;
  float shade = 1.0;
  for (int i = 1; i <= 8; i++){
    float dh = 0.03 * float(i) * (1.0 + 0.2 * float(i));
    vec2 pp = q + Lxy * dh;
    float hh = uDepthScale * bedH(pp);
    shade = min(shade, smoothstep(-0.015, 0.03, hq + dh - hh));
  }
  // where the sun ray crosses the surface (follows the ripples -> moving caustics and shadow edges)
  vec2 sl1; vec3 hs1;
  vec2 pS = q + dpt * Lxy;
  surf(pS, sl1, hs1);
  pS = q + dpt * Lxy - dpt * uKc * sl1;
  surf(pS, sl1, hs1);
  float a = (0.30 + 0.35 * dpt) * uKc;
  float det = (1.0 + a * hs1.x) * (1.0 + a * hs1.y) - a * a * hs1.z * hs1.z;
  float cI = 1.0 / max(abs(det), 0.22);
  cI = clamp(cI, 0.0, 3.2);
  float caus = mix(1.0, cI, uCaustic * mix(1.0, 0.6, smoothstep(0.3, 0.9, dpt)));

  // large soft cloud dapple drifting over the pond
  float cd = fbm3(pS * 0.42 + vec2(uTime * 0.012 * uWind, -uTime * 0.006));
  float dapple = mix(1.0, 0.55 + 0.9 * cd, uCloud * 0.7 + 0.08);

  // shadows of leaves/flowers (at the surface) and fish (at depth)
  float blurW = 0.012 + 0.07 * dpt;
  float lod = log2(max(1.0, blurW * uDynRes));
  float leaf = textureLod(uOcc, dynUV(pS), lod).r;
  float fshadow = textureLod(uOcc, dynUV(q), 1.6).g;
  float wsh = textureLod(uWeed, dynUV(q + Lxy * 0.10), 1.5).a;
  float occl = (1.0 - 0.86 * leaf) * (1.0 - 0.45 * fshadow) * (1.0 - 0.45 * wsh);

  float tSun = 1.0;
  vec3 Tsun = exp(-uSigma * dpt / uSunW.z);
  float lam = max(dot(nb, uSunW), 0.0);
  vec3 sunL = uSunCol * Tsun * lam * shade * occl * caus * dapple;
  float skyOcc = (1.0 - 0.45 * leaf) * (0.60 + 0.40 * nb.z);
  vec3 amb = uSkyAmb * skyOcc * (0.8 + 0.2 * dapple);
  vec3 lit = albedo * (sunL + amb);

  // --- through the water -------------------------------------------------------
  float path = dpt / max(-R.z, 0.35);
  vec3 T = exp(-uSigma * path);
  vec3 scat = uScatter * (uSkyAmb * 1.3 + uSunCol * 0.10 * dapple * (1.0 - 0.8 * leaf)) ;
  vec3 under = lit * T + scat * (1.0 - T);

  // underwater weeds: they stand well above the bed, so they see less water (and more colour) than the bed does
  {
    float dwd = clamp(dpt * 0.5, 0.14, 0.42);
    vec4 weed = texture(uWeed, dynUV(P0 + rxy * dwd));
    if (weed.a > 0.002){
      vec3 wc = weed.rgb / weed.a;
      float cw = mix(1.0, cI, uCaustic * 0.6);
      vec3 wl = wc * (uSunCol * 0.55 * cw * dapple * (1.0 - 0.86 * leaf) + uSkyAmb * 0.85);
      vec3 Tw = exp(-uSigma * dwd / max(-R.z, 0.35));
      under = mix(under, wl * Tw + scat * (1.0 - Tw), weed.a);
    }
  }

  // fish layer (rendered in screen space at a nominal depth)
  vec2 Pf = P0 + rxy * uFishDepth;
  vec2 fuv = (Pf / (uCamH + uFishDepth) * uCamH / uHalf) * 0.5 + 0.5;
  vec2 fpx = vec2(1.25) / vec2(textureSize(uFish, 0));
  vec4 fish = texture(uFish, fuv) * 0.4 + (texture(uFish, fuv + vec2(fpx.x, 0.0)) + texture(uFish, fuv - vec2(fpx.x, 0.0)) + texture(uFish, fuv + vec2(0.0, fpx.y)) + texture(uFish, fuv - vec2(0.0, fpx.y))) * 0.15;
  if (fish.a > 0.001){
    float fl = 0.62 + 0.38 * mix(1.0, cI, uCaustic * 0.7);
    vec3 fcol = fish.rgb * fl * (0.55 + 0.45 * dapple);
    vec3 fscat = scat * (1.0 - exp(-uSigma * uFishDepth));
    under = under * (1.0 - fish.a) + fcol + fscat * 0.95 * fish.a;
  }

  // --- surface reflection / glints ---------------------------------------------
  vec3 Rf = reflect(-V, nS);
  vec3 sky = skyColor(Rf);
  float ndv = max(dot(nS, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
  vec3 col = under * (1.0 - F) + sky * F * (0.55 + 0.45 * dapple);

  // embossed ripple sheen: the sky's brightness gradient seen in the tilted facets (what makes rain rings readable from above)
  vec2 simSl = limitSlope(texture(uD1, simUV(P0)).gb * uSimGain);
  float rip = clamp(dot(simSl, normalize(vec2(0.62, 0.78))) * 4.0, -0.25, 0.25);
  col = col * (1.0 + rip * 1.2) + uSkyHor * rip * mix(0.45, 0.9, uCloud);

  vec3 Hh = normalize(V + uSun);
  float nh = max(dot(nS, Hh), 0.0);
  float a2 = uRough * uRough;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float Dg = a2 / (PI * dd * dd);
  float Fs = 0.02 + 0.98 * pow(1.0 - max(dot(V, Hh), 0.0), 5.0);
  col += uSunCol * Dg * Fs * uSpecI * dapple;

  // --- leaf contact: soft halo + thin meniscus line --------------------------------
  vec2 duv = dynUV(P0);
  float o0 = textureLod(uOcc, duv, 0.0).r;
  float o2 = textureLod(uOcc, duv, 2.2).r;
  float c1 = textureLod(uOcc, duv, 0.9).r;
  col *= 1.0 - 0.32 * o2 * (1.0 - o0);
  float ring = exp(-pow((c1 - 0.42) * 5.0, 2.0)) * (1.0 - o0);
  col += sky * 0.05 * ring * (0.5 + 0.5 * dapple);

  // rain haze / mist
  col = mix(col, uFogCol, uFog);
  col *= uFade;
  o = vec4(col, 1.0);
}
`;
