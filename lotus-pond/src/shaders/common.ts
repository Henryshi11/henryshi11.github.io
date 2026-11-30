// GLSL snippets shared by several passes.

export const GLSL_COMMON = `
const float PI = 3.14159265359;

uint pcg(uint v){
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
uvec2 pcg2(uvec2 v){
  v = v * 1664525u + 1013904223u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  return v;
}
uvec3 pcg3(uvec3 v){
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
const float INV32 = 1.0 / 4294967296.0;
float h21(vec2 p){ return float(pcg2(uvec2(ivec2(floor(p)))).x) * INV32; }
vec2  h22(vec2 p){ uvec2 r = pcg2(uvec2(ivec2(floor(p)))); return vec2(r) * INV32; }
vec3  h33(vec3 p){ uvec3 r = pcg3(uvec3(ivec3(floor(p)))); return vec3(r) * INV32; }
vec4  h24(vec2 p){ return vec4(h22(p), h22(p + vec2(37.7, 91.3))); }

float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = h21(i), b = h21(i + vec2(1.0, 0.0)), c = h21(i + vec2(0.0, 1.0)), d = h21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.7); a *= 0.5; }
  return s / 0.96875;
}
float fbm3(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++){ s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.7); a *= 0.5; }
  return s / 0.875;
}
// periodic value noise (period in lattice cells) for tileable detail textures
float pnoise(vec2 p, float per){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 i0 = mod(i, per), i1 = mod(i + 1.0, per);
  float a = h21(vec2(i0.x, i0.y)), b = h21(vec2(i1.x, i0.y)), c = h21(vec2(i0.x, i1.y)), d = h21(vec2(i1.x, i1.y));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
vec3 srgb2lin(vec3 c){ return pow(c, vec3(2.2)); }
`;
