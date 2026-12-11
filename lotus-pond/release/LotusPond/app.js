"use strict";(()=>{var de=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;function me(l,e,t,s){let i=l.createShader(e);if(l.shaderSource(i,t),l.compileShader(i),!l.getShaderParameter(i,l.COMPILE_STATUS)){let o=l.getShaderInfoLog(i)||"",r=t.split(`
`).map((n,a)=>`${String(a+1).padStart(4)}| ${n}`).join(`
`);throw console.error(`[shader:${s}] ${e===l.VERTEX_SHADER?"VS":"FS"} compile failed
${o}
${r}`),new Error(`shader ${s} failed: ${o}`)}return i}var E=class{constructor(e,t,s,i,o=""){this.gl=e;this.name=i;this.loc=new Map;this.texUnit=0;let r=o?o+`
`:"",n=me(e,e.VERTEX_SHADER,de+r+t,i),a=me(e,e.FRAGMENT_SHADER,de+r+s,i),c=e.createProgram();if(e.attachShader(c,n),e.attachShader(c,a),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS)){let h=e.getProgramInfoLog(c);throw console.error(`[program:${i}] link failed ${h}`),new Error(`program ${i} link failed: ${h}`)}e.deleteShader(n),e.deleteShader(a),this.prog=c}use(){return this.gl.useProgram(this.prog),this.texUnit=0,this}L(e){let t=this.loc.get(e);return t===void 0&&(t=this.gl.getUniformLocation(this.prog,e),this.loc.set(e,t)),t}f(e,t,s,i,o){let r=this.L(e);if(!r)return this;let n=this.gl;return s===void 0?n.uniform1f(r,t):i===void 0?n.uniform2f(r,t,s):o===void 0?n.uniform3f(r,t,s,i):n.uniform4f(r,t,s,i,o),this}i(e,t){let s=this.L(e);return s&&this.gl.uniform1i(s,t),this}v(e,t,s){let i=this.L(e);if(!i)return this;let o=t instanceof Float32Array?t:new Float32Array(t);return s===2?this.gl.uniform2fv(i,o):s===3?this.gl.uniform3fv(i,o):this.gl.uniform4fv(i,o),this}m4(e,t){let s=this.L(e);return s&&this.gl.uniformMatrix4fv(s,!1,t),this}tex(e,t){let s=this.L(e);if(!s)return this;let i=this.gl;return i.activeTexture(i.TEXTURE0+this.texUnit),i.bindTexture(i.TEXTURE_2D,t),i.uniform1i(s,this.texUnit),this.texUnit++,this}},T=class{constructor(e,t,s,i={}){this.gl=e;this.w=t;this.h=s;this.o=i;this.tex=[];this.depth=null;let o=i.internal??e.RGBA16F,r=i.format??e.RGBA,n=i.type??e.HALF_FLOAT,a=i.filter??e.LINEAR,c=i.wrap??e.CLAMP_TO_EDGE,h=i.count??1;this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo);let m=[];for(let f=0;f<h;f++){let y=e.createTexture();e.bindTexture(e.TEXTURE_2D,y),e.texImage2D(e.TEXTURE_2D,0,o,t,s,0,r,n,null);let x=i.mips?e.LINEAR_MIPMAP_LINEAR:a;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+f,e.TEXTURE_2D,y,0),m.push(e.COLOR_ATTACHMENT0+f),this.tex.push(y)}e.drawBuffers(m),i.depth&&(this.depth=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,this.depth),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,this.depth));let u=e.checkFramebufferStatus(e.FRAMEBUFFER);if(u!==e.FRAMEBUFFER_COMPLETE)throw new Error("framebuffer incomplete 0x"+u.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null)}bind(e=!0){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),e&&t.viewport(0,0,this.w,this.h)}genMips(e=0){let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.tex[e]),t.generateMipmap(t.TEXTURE_2D)}dispose(){let e=this.gl;e.deleteFramebuffer(this.fbo);for(let t of this.tex)e.deleteTexture(t);this.depth&&e.deleteRenderbuffer(this.depth)}},Z=class{constructor(e,t,s,i){this.gl=e;this.w=t;this.h=s;this.samples=i;let o=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES),r=e.getInternalformatParameter(e.RENDERBUFFER,e.DEPTH_COMPONENT24,e.SAMPLES);i=this.samples=o.find(a=>a<=i&&r.includes(a))??0,this.resolve=new T(e,t,s,{internal:e.RGBA16F,filter:e.LINEAR}),this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),this.color=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,this.color),e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.RGBA16F,t,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,this.color),this.depth=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,this.depth),e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.DEPTH_COMPONENT24,t,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,this.depth);let n=e.checkFramebufferStatus(e.FRAMEBUFFER);if(n!==e.FRAMEBUFFER_COMPLETE)throw new Error("MSAA framebuffer incomplete 0x"+n.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null)}bind(){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,this.fbo),this.gl.viewport(0,0,this.w,this.h)}blit(){let e=this.gl;e.bindFramebuffer(e.READ_FRAMEBUFFER,this.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,this.resolve.fbo),e.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null)}dispose(){let e=this.gl;e.deleteFramebuffer(this.fbo),e.deleteRenderbuffer(this.color),e.deleteRenderbuffer(this.depth),this.resolve.dispose()}},C=class{constructor(e,t,s,i){this.gl=e;this.bufs=[];this.ibo=null;this.count=0;this.instances=0;this.idxType=0;this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);for(let o of t){let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,o.data,i??e.STATIC_DRAW),e.enableVertexAttribArray(o.loc),e.vertexAttribPointer(o.loc,o.size,e.FLOAT,!1,0,0),o.divisor&&e.vertexAttribDivisor(o.loc,o.divisor),this.bufs.push(r),o.divisor?this.instances=o.data.length/o.size:this.count=o.data.length/o.size}s&&(this.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,s,e.STATIC_DRAW),this.count=s.length,this.idxType=s instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT),e.bindVertexArray(null)}draw(e,t){let s=this.gl;s.bindVertexArray(this.vao);let i=e??s.TRIANGLES,o=t??this.instances;this.ibo?o>0?s.drawElementsInstanced(i,this.count,this.idxType,0,o):s.drawElements(i,this.count,this.idxType,0):o>0?s.drawArraysInstanced(i,0,this.count,o):s.drawArrays(i,0,this.count),s.bindVertexArray(null)}updateBuffer(e,t){let s=this.gl;s.bindBuffer(s.ARRAY_BUFFER,this.bufs[e]),s.bufferSubData(s.ARRAY_BUFFER,0,t)}dispose(){let e=this.gl;e.deleteVertexArray(this.vao);for(let t of this.bufs)e.deleteBuffer(t);this.ibo&&e.deleteBuffer(this.ibo)}},L=`
out vec2 vUv;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Y=class{constructor(e){this.gl=e;this.vao=e.createVertexArray()}draw(){this.gl.bindVertexArray(this.vao),this.gl.drawArrays(this.gl.TRIANGLES,0,3),this.gl.bindVertexArray(null)}};var D=`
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
`;var pe=`
${D}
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
`,ve=`
${D}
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
`,be=`
${D}
in vec2 vUv; out vec4 o;
void main(){
  vec2 p = vUv;
  float r = pnoise(p * 64.0, 64.0) * 0.6 + pnoise(p * 128.0 + 3.1, 128.0) * 0.4;
  float g = pnoise(p * 48.0 + 11.0, 48.0) * 0.6 + pnoise(p * 96.0 + 5.7, 96.0) * 0.4;
  float b = pnoise(p * 32.0 + 23.0, 32.0) * 0.55 + pnoise(p * 80.0 + 9.3, 80.0) * 0.45;
  float a = pnoise(p * 16.0 + 31.0, 16.0) * 0.6 + pnoise(p * 40.0 + 1.9, 40.0) * 0.4;
  o = vec4(r, g, b, a);
}
`;var I=2.6,xe=1,ue=.85,K=class{constructor(e,t,s,i=3.7){this.gl=e;this.fs=t;this.res=s;this.lowres=new Float32Array(0);this.lowN=128;this.done=!1;this.tile=0;this.tiles=4;this.progA=new E(e,L,pe,"bedA"),this.progB=new E(e,L,ve,"bedB"),this.progD=new E(e,L,be,"detail"),this.seed=i,this.begin()}begin(){let e=this.gl;this.rtA=new T(e,this.res,this.res,{internal:e.RGBA16F,filter:e.LINEAR,wrap:e.MIRRORED_REPEAT}),this.albedo=new T(e,this.res,this.res,{internal:e.RGBA16F,filter:e.LINEAR,wrap:e.MIRRORED_REPEAT,mips:!0});let t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RG16F,this.res,this.res,0,e.RG,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.MIRRORED_REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.MIRRORED_REPEAT),e.bindFramebuffer(e.FRAMEBUFFER,this.albedo.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,t,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let s=e.checkFramebufferStatus(e.FRAMEBUFFER);if(s!==e.FRAMEBUFFER_COMPLETE)throw new Error("bed MRT incomplete 0x"+s.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null),this.slopes={tex:[t]},this.detail=new T(e,512,512,{internal:e.RGBA8,type:e.UNSIGNED_BYTE,filter:e.LINEAR,wrap:e.REPEAT,mips:!0}),this.detail.bind(),this.progD.use(),this.fs.draw(),this.detail.genMips()}bakeStep(e=1){if(this.done)return!0;let t=this.gl,s=Math.ceil(this.res/this.tiles);t.enable(t.SCISSOR_TEST);for(let i=0;i<e&&this.tile<this.tiles*2;i++){let o=this.tile<this.tiles?0:1,r=this.tile%this.tiles;t.scissor(0,r*s,this.res,s),o===0?(this.rtA.bind(),this.progA.use().f("uHalf",I).f("uSeed",this.seed),this.fs.draw()):(this.albedo.bind(),this.progB.use().tex("uA",this.rtA.tex[0]).f("uHalf",I).f("uTexelW",2*I/this.res).f("uDepthScale",ue),this.fs.draw()),this.tile++}return t.disable(t.SCISSOR_TEST),this.tile>=this.tiles*2&&this.finish(),this.done}finish(){let e=this.gl;this.albedo.genMips();let t=this.lowN,s=new T(e,t,t,{internal:e.RGBA32F,type:e.FLOAT,filter:e.NEAREST}),i=new E(e,L,`
      in vec2 vUv; out vec4 o; uniform sampler2D uA;
      void main(){ o = texture(uA, vUv); }`,"bedBlit");s.bind(),i.use().tex("uA",this.rtA.tex[0]),this.fs.draw(),this.lowres=new Float32Array(t*t*4),e.readPixels(0,0,t,t,e.RGBA,e.FLOAT,this.lowres),e.bindFramebuffer(e.FRAMEBUFFER,null),s.dispose(),e.deleteProgram(i.prog),e.deleteProgram(this.progA.prog),e.deleteProgram(this.progB.prog),e.deleteProgram(this.progD.prog),this.rtA.dispose(),this.done=!0}sample(e,t){let s=this.lowN,i=(e/(2*I)+.5)*s,o=(t/(2*I)+.5)*s,r=Math.max(0,Math.min(s-1,Math.floor(i))),a=(Math.max(0,Math.min(s-1,Math.floor(o)))*s+r)*4,c=this.lowres;return[c[a],c[a+1],c[a+2],c[a+3]]}};var ye=`
${D}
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
`,we=`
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
`;var J=class{constructor(e,t,s,i,o,r){this.gl=e;this.fs=t;this.stepIndex=0;this.clicks=[];this.ck=new Float32Array(16);this.mouse=null;this.dt=1/120;this.c=.58;this.gamma=.3;this.visc=18e-5;this.rainRate=0;this.rainAmp=.002;this.dx=o,this.margin=r;let n=2*s+2*r,a=2*i+2*r;this.w=Math.ceil(n/o),this.h=Math.ceil(a/o),this.domSize=[this.w*o,this.h*o],this.domMin=[-this.domSize[0]/2,-this.domSize[1]/2];let c={internal:e.RGBA32F,type:e.FLOAT,filter:e.NEAREST};this.a=new T(e,this.w,this.h,c),this.b=new T(e,this.w,this.h,c),this.d1=new T(e,this.w,this.h,{internal:e.RGBA16F,count:2,filter:e.LINEAR}),this.d2={tex:[this.d1.tex[1]]},this.step=new E(e,L,ye,"simStep"),this.derive=new E(e,L,we,"simDerive");for(let h of[this.a,this.b])h.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT)}addClick(e,t,s,i){this.clicks.length>=16&&this.clicks.shift(),this.clicks.push({x:e,y:t,amp:s,sigma:i})}setMouse(e,t,s,i,o){this.mouse={ax:e,ay:t,bx:s,by:i,amp:o}}advance(){let e=this.gl,t=this.step.use();t.tex("uS",this.a.tex[0]).v("uTexel",[1/this.w,1/this.h],2).v("uDomMin",this.domMin,2).v("uDomSize",this.domSize,2).f("uDt",this.dt).f("uC2",this.c*this.c).f("uGamma",this.gamma).f("uVisc",this.visc).f("uDx",this.dx).f("uMargin",this.margin*.9).f("uStep",this.stepIndex++%1e5),this.mouse&&this.mouse.amp>0?(t.f("uMouse",this.mouse.ax,this.mouse.ay,this.mouse.bx,this.mouse.by).f("uMouseAmp",this.mouse.amp,.028),this.mouse=null):t.f("uMouse",0,0,0,0).f("uMouseAmp",0,.03);let s=this.ck;s.fill(0);for(let a=0;a<4&&this.clicks.length;a++){let c=this.clicks.shift();s[a*4]=c.x,s[a*4+1]=c.y,s[a*4+2]=c.amp,s[a*4+3]=c.sigma}t.v("uClick",s,4);let i=this.domSize[0]*this.domSize[1],o=.07,r=this.rainRate>0?Math.min(.5,this.rainRate*this.dt*o*o/i):0;t.f("uRainP",r).f("uRainAmp",this.rainAmp).f("uCell",o),this.b.bind(),this.fs.draw();let n=this.a;this.a=this.b,this.b=n}update(){this.d1.bind(),this.derive.use().tex("uS",this.a.tex[0]).v("uTexel",[1/this.w,1/this.h],2).f("uDx",this.dx),this.fs.draw()}dispose(){this.gl.deleteProgram(this.step.prog),this.gl.deleteProgram(this.derive.prog),this.a.dispose(),this.b.dispose(),this.d1.dispose()}};var ge=`
${D}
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
  // Bilinear resampling preserves the fins and eyes on small screens.
  vec4 fish = texture(uFish, fuv);
  if (fish.a > 0.001){
    float fl = 0.62 + 0.38 * mix(1.0, cI, uCaustic * 0.7);
    vec3 fcol = fish.rgb * fl * (0.55 + 0.45 * dapple) * (1.0 + .48 * (1.0-smoothstep(.11,.32,uSkyAmb.g)));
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
  col += uSunCol * Dg * Fs * uSpecI * dapple * (1.0 - .65 * fish.a);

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
`;var Q=class{constructor(e,t){this.gl=e;this.fs=t;this.refr=2.4;this.spec=6;this.simGain=1;this.kc=1.5;this.fishDepth=.29;this.prog=new E(e,L,ge,"water")}draw(e){let{env:t,sim:s,bed:i,dyn:o}=e;this.prog.use().tex("uD1",s.d1.tex[0]).tex("uD2",s.d1.tex[1]).tex("uBed",i.albedo.tex[0]).tex("uBedS",i.slopes.tex[0]).tex("uDetail",i.detail.tex[0]).tex("uOcc",o.occ.tex[0]).tex("uWeed",o.weed.tex[0]).tex("uFish",e.fish).f("uHalf",e.halfW,e.halfH).f("uCamH",e.camH).f("uTime",e.time).f("uDom",s.domMin[0],s.domMin[1],s.domSize[0],s.domSize[1]).f("uBedHalf",I).f("uDepthMax",xe).f("uDepthScale",ue).f("uDyn",o.rect[0],o.rect[1],o.rect[2],o.rect[3]).f("uDynRes",o.res).f("uSun",t.sun[0],t.sun[1],t.sun[2]).f("uSunW",t.sunW[0],t.sunW[1],t.sunW[2]).f("uSunCol",t.sunCol[0],t.sunCol[1],t.sunCol[2]).f("uSkyAmb",t.skyAmb[0],t.skyAmb[1],t.skyAmb[2]).f("uSkyZen",t.skyZen[0],t.skyZen[1],t.skyZen[2]).f("uSkyHor",t.skyHor[0],t.skyHor[1],t.skyHor[2]).f("uScatter",t.scatter[0],t.scatter[1],t.scatter[2]).f("uSigma",t.sigma[0],t.sigma[1],t.sigma[2]).f("uFogCol",t.fogCol[0],t.fogCol[1],t.fogCol[2]).f("uCaustic",t.caustic).f("uKc",this.kc).f("uRefr",this.refr).f("uSpec",this.spec).f("uSimGain",this.simGain).f("uAmbAmp",t.ambAmp).f("uCloud",t.cloud).f("uCloudBright",t.cloudBright).f("uFog",t.fog).f("uWet",t.wet).f("uWind",t.wind).f("uRough",t.rough).f("uSpecI",t.specI).f("uFishDepth",this.fishDepth).f("uFade",e.fade),this.fs.draw()}};var Me=`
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
}`,Te=`
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec2 uDir;
void main(){
  vec3 s = texture(uTex, vUv).rgb * 0.2270270270;
  s += (texture(uTex, vUv + uDir * 1.3846153846).rgb + texture(uTex, vUv - uDir * 1.3846153846).rgb) * 0.3162162162;
  s += (texture(uTex, vUv + uDir * 3.2307692308).rgb + texture(uTex, vUv - uDir * 3.2307692308).rgb) * 0.0702702703;
  o = vec4(s, 1.0);
}`,Fe=`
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
}`,ee=class{constructor(e,t){this.gl=e;this.fs=t;this.w=0;this.h=0;this.bright=new E(e,L,Me,"bright"),this.blur=new E(e,L,Te,"blur"),this.fin=new E(e,L,Fe,"final")}resize(e,t){this.b0?.dispose(),this.b1?.dispose(),this.w=Math.max(8,Math.floor(e/4)),this.h=Math.max(8,Math.floor(t/4));let s={internal:this.gl.RGBA16F,filter:this.gl.LINEAR};this.b0=new T(this.gl,this.w,this.h,s),this.b1=new T(this.gl,this.w,this.h,s)}run(e,t,s,i,o,r,n,a=.35){let c=this.gl;this.b0.bind(),this.bright.use().tex("uScene",e).f("uTexel",1/t,1/s).f("uThresh",1.15),this.fs.draw();for(let h=0;h<2;h++)this.b1.bind(),this.blur.use().tex("uTex",this.b0.tex[0]).f("uDir",1/this.w*(1+h),0),this.fs.draw(),this.b0.bind(),this.blur.use().tex("uTex",this.b1.tex[0]).f("uDir",0,1/this.h*(1+h)),this.fs.draw();c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,r,n),this.fin.use().tex("uScene",e).tex("uBloom",this.b0.tex[0]).f("uExposure",i.exposure).f("uSat",i.saturation).f("uBloomK",a).f("uTime",o).f("uVig",.2).f("uGrade",i.grade[0],i.grade[1],i.grade[2]),this.fs.draw()}};function _(l){let e=l>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var R=(l,e,t)=>l<e?e:l>t?t:l,d=(l,e,t)=>l+(e-l)*t,U=(l,e,t)=>{let s=R((t-l)/(e-l),0,1);return s*s*(3-2*s)},S=Math.PI*2;function Se(l){for(;l>Math.PI;)l-=S;for(;l<-Math.PI;)l+=S;return l}var O=class{constructor(e){let t=_(e);this.t=new Float32Array(256);for(let s=0;s<256;s++)this.t[s]=t()*2-1}at(e){let t=Math.floor(e),s=e-t,i=s*s*s*(s*(s*6-15)+10),o=this.t[t&255],r=this.t[t+1&255];return o+(r-o)*i}fbm(e){return this.at(e)*.62+this.at(e*2.13+17.3)*.28+this.at(e*4.37+41.1)*.1}};var Pe=`
layout(location = 0) in vec2 aG;                       // (u along part 0..1, v across -1..1)
uniform int uPart;                // 0 body, 1 tail, 2 pectoral, 3 pelvic
uniform float uSide;              // fin side (-1 / +1)
uniform vec2 uPos;
uniform float uHead, uL, uPhase, uAmp, uBend, uFinPh, uWid;
uniform vec2 uHalf;
uniform float uCamH, uDepth;
uniform int uMode;                // 0 = screen layer, 1 = shadow into the dyn rect
uniform vec4 uDyn;
uniform vec2 uShadowOff;
out vec2 vG;
out float vS;
out vec2 vNrm;

vec2 spineP(float s){
  float env = 0.10 + 0.90 * pow(clamp(s / 1.34, 0.0, 1.0), 1.5);
  float lat = uAmp * env * sin(uPhase - 6.2831853 * 0.8 * s) + uBend * s * s;
  return vec2(-s, lat);
}
vec2 spineT(float s){ return normalize(spineP(s + 0.012) - spineP(max(s - 0.012, 0.0))); }
float bodyW(float s){
  float a = s < 0.30 ? sqrt(max(0.0, 1.0 - pow(1.0 - s / 0.30, 2.0))) : 1.0 - 0.88 * pow(smoothstep(0.30, 1.0, s), 0.9);
  return 0.108 * a * uWid;
}

void main(){
  float u = aG.x, v = aG.y;
  vec2 p; vec2 nrm = vec2(0.0, 1.0);
  float sBody = 0.0;
  if (uPart == 0){
    float s = u;
    vec2 T = spineT(s); vec2 N = vec2(T.y, -T.x);
    p = spineP(s) + N * v * bodyW(s);
    nrm = N; sBody = s;
  } else if (uPart == 1){
    float lenV = 0.42 * (0.78 + 0.22 * pow(abs(v), 1.4));
    float s = 1.0 + u * lenV;
    vec2 sp = spineP(s);
    sp.y += 0.035 * sin(uPhase * 1.0 - 6.2831853 * 0.8 * s + v * 1.9) * u * u;
    vec2 T = spineT(1.0 + u * 0.3); vec2 N = vec2(T.y, -T.x);
    float hw = 0.012 + 0.165 * pow(u, 0.80) * uWid;
    p = sp + N * v * hw; nrm = N; sBody = s;
  } else {
    float sb = uPart == 2 ? 0.30 : 0.60;
    float sc = uPart == 2 ? 1.0 : 0.62;
    vec2 T = spineT(sb); vec2 N = vec2(T.y, -T.x);
    vec2 base = spineP(sb) + N * uSide * bodyW(sb) * 0.85;
    float beta = (uPart == 2 ? 0.62 : 0.50) + 0.30 * sin(uFinPh + (uSide > 0.0 ? 0.8 : 0.0)) * (uPart == 2 ? 1.0 : 0.6);
    vec2 d = normalize(T * cos(beta) + N * uSide * sin(beta));
    vec2 pd = vec2(-d.y, d.x);
    float Lf = 0.20 * sc;
    float hw = 0.052 * sc * pow(sin(3.14159 * pow(max(u, 0.001), 0.62)), 0.8) * uWid;
    float fl = 0.022 * sin(uFinPh * 1.3 - u * 3.0 + uSide) * u * u;
    p = base + d * (u * Lf) + pd * (v * hw + fl);
    nrm = N * uSide; sBody = sb;
  }
  vec2 loc = (p - spineP(0.30)) * uL;
  float c = cos(uHead), s2 = sin(uHead);
  mat2 R = mat2(c, s2, -s2, c);
  vec2 w = uPos + R * loc;
  vNrm = R * nrm;
  vG = aG; vS = sBody;
  vec2 ndc;
  if (uMode == 0) ndc = w * (uCamH / (uCamH + uDepth)) / uHalf;
  else ndc = ((w + uShadowOff) - uDyn.xy) / uDyn.zw * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
}`,ke=`
${D}
in vec2 vG; in float vS; in vec2 vNrm;
out vec4 o;
uniform int uPart, uMode;
uniform vec3 uBase, uP1, uP2, uFinCol, uSunW, uSunCol, uSkyAmb;
uniform vec4 uPat;          // seed, amt1, amt2, tancho
uniform float uL;

void main(){
  float u = vG.x, v = vG.y, av = abs(v);
  float a;
  if (uPart == 0) a = smoothstep(1.0, 0.80, av);
  else if (uPart == 1) {
    float ray = 0.86 + 0.14 * cos(v * 22.0 + 2.0 * vnoise(vec2(u * 6.0, v * 3.0 + uPat.x)));
    a = 0.50 * smoothstep(0.0, 0.10, u) * (1.0 - 0.94 * smoothstep(0.35, 1.0, u)) * smoothstep(1.0, 0.55, av) * ray;
  } else {
    float ray = 0.88 + 0.12 * cos(v * 16.0 + 1.5 * vnoise(vec2(u * 5.0, v * 2.0 + uPat.x)));
    a = 0.45 * smoothstep(0.0, 0.14, u) * (1.0 - 0.92 * smoothstep(0.45, 1.0, u)) * smoothstep(1.0, 0.55, av) * ray;
  }
  if (uMode == 1){ o = vec4(0.0, a * (uPart == 0 ? 0.95 : 0.25), 0.0, 0.0); return; }
  vec3 albedo;
  float nz = 1.0;
  vec3 n3 = vec3(0.0, 0.0, 1.0);
  if (uPart == 0){
    vec2 q = vec2(vS * 3.1, v * 0.9) + uPat.x * 17.0;
    q += 0.85 * vec2(fbm3(q * 1.3 + 3.1), fbm3(q * 1.3 + 8.7)) - 0.4;
    float n1 = fbm(q * 1.05);
    float t1 = mix(0.66, 0.44, uPat.y);
    float m1 = smoothstep(t1, t1 + 0.055, n1);
    float n2 = fbm(q * 1.9 + 11.0);
    float t2 = mix(0.74, 0.50, uPat.z);
    float m2 = smoothstep(t2, t2 + 0.05, n2) * (0.35 + 0.65 * m1);
    albedo = mix(uBase, uP1, m1);
    albedo = mix(albedo, uP2, m2 * step(0.001, uPat.z));
    // tancho spot on the head
    float hd = length(vec2((vS - 0.12) * 3.0, v * 1.1));
    albedo = mix(albedo, uP1, uPat.w * smoothstep(0.62, 0.50, hd));
    // dorsal ridge is slightly deeper / more saturated, flanks lighter
    albedo *= 1.0 - 0.16 * smoothstep(0.55, 0.0, av);
    // scales: soft lattice
    vec2 sc = vec2(vS * uL * 95.0, v * uL * 38.0);
    sc.x += floor(sc.y) * 0.5;
    vec2 f = fract(sc) - 0.5;
    albedo *= 1.0 - 0.10 * smoothstep(0.30, 0.52, length(f)) * smoothstep(0.1, 0.4, vS);
    // eyes
    vec2 e = vec2((vS - 0.14) * 13.0, (av - 0.72) * 9.0);
    albedo = mix(albedo, vec3(0.012, 0.012, 0.015), smoothstep(1.0, 0.6, length(e)) * smoothstep(0.55, 0.68, av));
    nz = sqrt(max(0.0, 1.0 - v * v));
    n3 = normalize(vec3(vNrm * v * 0.95, nz + 0.05));
  } else {
    albedo = mix(uFinCol, uBase, 0.25);
    nz = 0.8;
    n3 = vec3(0.0, 0.0, 1.0);
  }
  float dif = max(dot(n3, uSunW), 0.0);
  vec3 lit = albedo * (uSkyAmb * (0.85 + 0.25 * nz) + uSunCol * dif * 0.50);
  // wet sheen along the back + soft rim of belly shadow
  if (uPart == 0){
    lit += uSunCol * 0.10 * pow(max(dot(n3, normalize(uSunW + vec3(0.0, 0.0, 1.0))), 0.0), 18.0);
    lit *= 0.72 + 0.28 * nz;
  } else {
    lit += albedo * uSkyAmb * 0.2;
  }
  o = vec4(lit * a, a);
}`,w=(l,e,t)=>[Math.pow(l,2.2),Math.pow(e,2.2),Math.pow(t,2.2)],te=[{base:w(.93,.92,.88),p1:w(.88,.3,.1),p2:w(.1,.1,.1),fin:w(.95,.88,.8),amt1:.55,amt2:0,tancho:0},{base:w(.92,.91,.86),p1:w(.9,.38,.12),p2:w(.06,.06,.07),fin:w(.9,.86,.8),amt1:.45,amt2:.45,tancho:0},{base:w(.86,.62,.2),p1:w(.94,.76,.34),p2:w(.1,.1,.1),fin:w(.95,.78,.45),amt1:.5,amt2:0,tancho:0},{base:w(.92,.45,.14),p1:w(.96,.62,.26),p2:w(.1,.1,.1),fin:w(.96,.62,.34),amt1:.5,amt2:0,tancho:0},{base:w(.5,.4,.2),p1:w(.66,.54,.26),p2:w(.1,.1,.1),fin:w(.66,.56,.34),amt1:.5,amt2:0,tancho:0},{base:w(.94,.93,.9),p1:w(.88,.22,.12),p2:w(.1,.1,.1),fin:w(.96,.92,.88),amt1:0,amt2:0,tancho:1},{base:w(.95,.86,.6),p1:w(.96,.62,.26),p2:w(.1,.1,.1),fin:w(.96,.9,.7),amt1:.3,amt2:0,tancho:0}];function le(l,e){let t=new Float32Array((l+1)*(e+1)*2),s=0;for(let o=0;o<=e;o++)for(let r=0;r<=l;r++)t[s++]=r/l,t[s++]=o/e*2-1;let i=[];for(let o=0;o<e;o++)for(let r=0;r<l;r++){let n=o*(l+1)+r,a=n+1,c=n+l+1,h=c+1;i.push(n,a,c,a,h,c)}return{g:t,idx:new Uint16Array(i)}}var ie=class{constructor(e,t,s=77){this.gl=e;this.fish=[];this.grains=[];this.feedRng=_(14821);this.wakes=[];this.halfW=1.78;this.halfH=1;this.time=0;this.regionX=1;this.regionY=1;this.placed=!1;this.prog=new E(e,Pe,ke,"fish");let i=le(30,8),o=le(12,10),r=le(8,6);this.body=new C(e,[{loc:0,size:2,data:i.g}],i.idx),this.tail=new C(e,[{loc:0,size:2,data:o.g}],o.idx),this.fin=new C(e,[{loc:0,size:2,data:r.g}],r.idx),this.rng=_(s),this.spawn(t)}spawn(e){let t=this.rng;this.fish=[];let s=0;for(let i=0;i<e;i++){let o=te[Math.floor(t()*te.length*.999)],r=d(.2,.34,Math.pow(t(),.8)),n=i>0&&t()<.3;n||s++;let a=!n,c={x:(t()*2-1)*1.5,y:(t()*2-1)*.9,th:t()*S,speed:.1,tSpeed:.1,wx:0,wy:0,wpT:0,panic:0,phase:t()*S,finPh:t()*S,turn:0,kappa:0,L:r,wid:d(.85,1.12,t()),amp0:d(.8,1.2,t()),type:o,seed:t()*10,nz:new O(1e3+i*7),nz2:new O(2e3+i*13),t:t()*100,group:s,leader:a,dx:(t()-.5)*.5,dy:(t()-.5)*.5,rank:t()};this.fish.push(c)}for(let i of this.fish)if(!i.leader){let o=this.leaderOf(i);i.x=o.x+i.dx,i.y=o.y+i.dy,i.th=o.th+(this.rng()-.5)*.6}this.fish.sort((i,o)=>i.rank-o.rank)}leaderOf(e){let t=this.fish.find(s=>s.group===e.group&&s.leader);return t||(e.leader=!0,e)}setBounds(e,t){if(this.halfW=e,this.halfH=t,this.regionX=e*1.02,this.regionY=t*.96,!this.placed){this.placed=!0;let s=this.rng;for(let i of this.fish)i.leader&&(i.x=(s()*2-1)*this.regionX*.9,i.y=(s()*2-1)*this.regionY*.9);for(let i of this.fish)if(!i.leader){let o=this.leaderOf(i);i.x=o.x+i.dx,i.y=o.y+i.dy}}for(let s of this.fish)this.pickWaypoint(s,!0)}setCount(e){if(e===this.fish.length)return;if(e<this.fish.length){this.fish.length=e;return}let t=this.rng,s=e-this.fish.length,i=this.fish.reduce((o,r)=>Math.max(o,r.group),0);for(let o=0;o<s;o++){let r=te[Math.floor(t()*te.length*.999)],n=t()<.5?-1:1,a={x:n*(this.regionX+.3),y:(t()*2-1)*this.regionY*.8,th:n<0?0:Math.PI,speed:.15,tSpeed:.15,wx:0,wy:0,wpT:0,panic:0,phase:t()*S,finPh:t()*S,turn:0,kappa:0,L:d(.2,.34,Math.pow(t(),.8)),wid:d(.85,1.12,t()),amp0:d(.8,1.2,t()),type:r,seed:t()*10,nz:new O(5e3+this.fish.length*7),nz2:new O(6e3+this.fish.length*13),t:t()*100,group:i+1+o,leader:!0,dx:0,dy:0,rank:t()};this.pickWaypoint(a,!0),this.fish.push(a)}this.fish.sort((o,r)=>o.rank-r.rank)}pickWaypoint(e,t=!1){let s=this.rng,i=this.regionX,o=this.regionY,r=e.leader?null:this.fish.find(a=>a.group===e.group&&a.leader)??null;if(!e.leader&&!r&&(e.leader=!0),r){e.wx=r.wx+e.dx,e.wy=r.wy+e.dy,e.wpT=4+s()*6,e.dx=(s()-.5)*.55,e.dy=(s()-.5)*.55;return}let n=null;for(let a=0;a<14;a++){let c,h;if(t||a>9)c=(s()*2-1)*i,h=(s()*2-1)*o;else{let u=.5+s()*1.3,f=e.th+(s()-.5)*2.4;c=e.x+Math.cos(f)*u,h=e.y+Math.sin(f)*u}if(c*c/(i*i)+h*h/(o*o)>=.92)continue;let m=9;for(let u of this.fish)u!==e&&(m=Math.min(m,Math.hypot(u.x-c,u.y-h),Math.hypot(u.wx-c,u.wy-h)));(!n||m>n.s)&&(n={x:c,y:h,s:m})}if(n){e.wx=n.x,e.wy=n.y,e.wpT=7+s()*14;return}e.wx=(s()-.5)*i,e.wy=(s()-.5)*o,e.wpT=8}feed(e,t){let s=this.feedRng;this.grains.length>25&&this.grains.splice(0,this.grains.length-25);for(let i=0;i<7;i++){let o=(i+s())*S/7,r=.018+.084*s(),n=Math.cos(o)*r,a=Math.sin(o)*r;this.grains.push({x:e+n,y:t+a,vx:n,vy:a,age:0,life:10+s()*5})}}scare(e,t,s=.95){for(let i of this.fish){let o=i.x-e,r=i.y-t,n=Math.hypot(o,r);if(n<s){let a=1-n/s;i.panic<.3&&this.wakes.length<12&&this.wakes.push({x:i.x,y:i.y,k:a}),i.panic=Math.max(i.panic,.55+.45*a),i.wx=i.x+o/(n+.001)*(1.1+this.rng()*.8)+(this.rng()-.5)*.4,i.wy=i.y+r/(n+.001)*(1.1+this.rng()*.8)+(this.rng()-.5)*.4,i.wpT=3.5+this.rng()*2}}}update(e){this.time+=e;let t=this.wakes;this.wakes=[];for(let o=this.grains.length-1;o>=0;--o){let r=this.grains[o];if(r.age+=e,r.age>=r.life){this.grains.splice(o,1);continue}let n=1.5*Math.exp(-1.7*r.age);r.x+=e*(r.vx*n+.006*Math.cos(r.y*5+this.time*.8)),r.y+=e*(r.vy*n+.008*Math.sin(r.x*7-this.time*.81))}let s=this.regionX,i=this.regionY;for(let o of this.fish){o.t+=e;let r=o.panic;o.panic=Math.max(0,o.panic-e/2.6),o.wpT-=e;let n=Math.hypot(o.wx-o.x,o.wy-o.y);(o.wpT<=0||n<.12)&&this.pickWaypoint(o);let a=Math.atan2(o.wy-o.y,o.wx-o.x)+o.nz.fbm(o.t*.23)*.7,c=-1,h=1.06+o.rank*.92;if(o.panic<.02)for(let g=0;g<this.grains.length;g++){let B=this.grains[g],X=Math.hypot(B.x-o.x,B.y-o.y);X<h&&(h=X,c=g)}if(c!==-1){let g=this.grains[c];a=Math.atan2(g.y-o.y,g.x-o.x);let B=o.L*.3;g.age>.38&&Math.hypot(o.x+Math.cos(o.th)*B-g.x,o.y+Math.sin(o.th)*B-g.y)<.061&&(t.push({x:g.x,y:g.y,k:1.5}),this.grains.splice(c,1))}let m=0,u=0;for(let g of this.fish){if(g===o)continue;let B=o.x-g.x,X=o.y-g.y,j=Math.hypot(B,X),fe=.26+.7*(o.L+g.L)*.5;if(j<fe&&j>1e-4){let $=1-j/fe;m+=B/j*$*$,u+=X/j*$*$}}let f=Math.abs(o.x)/(s*1.12),y=Math.abs(o.y)/(i*1.1),x=Math.max(f,y),p=0;x>.92&&(p=R((x-.92)/.2,0,1));let b=Math.cos(a),A=Math.sin(a),v=c===-1?1.6:.43;if(b+=m*v,A+=u*v,p>0){let g=Math.atan2(-o.y*.8,-o.x);b=b*(1-p)+Math.cos(g)*p*1.5,A=A*(1-p)+Math.sin(g)*p*1.5}o.panic>.02&&r>0&&(b=Math.cos(Math.atan2(o.wy-o.y,o.wx-o.x)),A=Math.sin(Math.atan2(o.wy-o.y,o.wx-o.x)));let M=Math.atan2(A,b),P=Se(M-o.th),F=c===-1?o.panic:.46,k=d(1.25,7.5,R(F*1.4,0,1))*(.55+.45*R(o.speed/.12,0,1)),q=R(P*d(1.6,6,F),-k,k);o.turn+=(q-o.turn)*(1-Math.exp(-e*d(2.2,9,F))),o.th+=o.turn*e;let N=.5+.5*o.nz2.fbm(o.t*.11+3),W=d(.045,.19,N*N*1.2+.1)*(1-.35*R(Math.abs(P)/1.2,0,1));if(!o.leader){let g=this.leaderOf(o),B=Math.hypot(g.x-o.x,g.y-o.y);W=d(g.speed,W,.3)*(.85+.35*R(B/.8,0,1))}W=Math.max(W,.04),c!==-1&&(W=R(h*.95,.06,.28+.16*o.rank)*(1-.68*R(Math.abs(P),0,1))),o.tSpeed=d(W,.95+.4*o.panic,R(o.panic*1.5,0,1));let z=c!==-1?4.6:o.tSpeed>o.speed?o.panic>.3?6.5:1.1:1;o.speed+=(o.tSpeed-o.speed)*(1-Math.exp(-e*z)),o.x+=Math.cos(o.th)*o.speed*e,o.y+=Math.sin(o.th)*o.speed*e;let ne=.75+3.4*R(o.speed/.45,0,1.7)+0;o.phase+=e*S*ne,o.finPh+=e*S*(.9+.9*R(o.speed/.3,0,1.4));let ae=R(o.turn/Math.max(o.speed,.06),-3.2,3.2);o.kappa+=(ae-o.kappa)*(1-Math.exp(-e*4))}return t}setUniforms(e,t,s,i,o,r,n){let a=this.prog,c=R(e.speed/.5,0,1.6),h=(.03+.085*Math.min(c,1))*e.amp0,m=R(e.kappa*.5*e.L,-.3,.3);a.f("uPos",e.x,e.y).f("uHead",e.th).f("uL",e.L).f("uPhase",e.phase).f("uAmp",h).f("uBend",m).f("uFinPh",e.finPh).f("uWid",e.wid).f("uHalf",this.halfW,this.halfH).f("uCamH",t).f("uDepth",s).i("uMode",i).f("uShadowOff",o[0],o[1]),r&&a.f("uDyn",r[0],r[1],r[2],r[3]);let u=e.type;a.f("uBase",u.base[0],u.base[1],u.base[2]).f("uP1",u.p1[0],u.p1[1],u.p1[2]).f("uP2",u.p2[0],u.p2[1],u.p2[2]).f("uFinCol",u.fin[0],u.fin[1],u.fin[2]).f("uPat",e.seed,u.amt1,u.amt2,u.tancho).f("uSunW",n.sunW[0],n.sunW[1],n.sunW[2]).f("uSunCol",n.sunCol[0],n.sunCol[1],n.sunCol[2]).f("uSkyAmb",n.skyAmb[0],n.skyAmb[1],n.skyAmb[2])}drawParts(e,t){let s=this.prog;if(!t){for(let i of[-1,1])s.i("uPart",3).f("uSide",i),this.fin.draw();for(let i of[-1,1])s.i("uPart",2).f("uSide",i),this.fin.draw();s.i("uPart",1),this.tail.draw()}s.i("uPart",0),this.body.draw(),t&&(s.i("uPart",1),this.tail.draw())}drawLayer(e,t,s){let i=this.gl;i.enable(i.BLEND),i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA),this.prog.use();for(let o of this.fish)this.setUniforms(o,e,t,0,[0,0],null,s),this.prog.f("uL",o.L),this.drawParts(o,!1);i.disable(i.BLEND)}drawShadows(e,t,s){let i=this.gl;i.enable(i.BLEND),i.blendEquation(i.MAX),i.blendFunc(i.ONE,i.ONE),i.colorMask(!1,!0,!1,!1),this.prog.use();let o=[-t[0]*.17,-t[1]*.17];for(let r of this.fish)this.setUniforms(r,s,0,1,o,e,{sunW:[0,0,1],sunCol:[0,0,0],skyAmb:[0,0,0]}),this.drawParts(r,!0);i.colorMask(!0,!0,!0,!0),i.blendEquation(i.FUNC_ADD),i.disable(i.BLEND)}};var Ee=`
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
`,Le=`
layout(location = 0) in vec2 aC;
layout(location = 1) in vec4 iA;   // x, y, R, rot
layout(location = 2) in vec4 iB;   // seed, tint, curl, z
${Ee}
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
}`,De=`
${D}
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
}`,Ce=`
layout(location = 0) in vec2 aG;
layout(location = 1) in vec4 a0;   // cx, cy, angle, length
layout(location = 2) in vec4 a1;   // halfwidth, lift, layer, kind (0 petal, 1 stamen, 2 pod)
layout(location = 3) in vec4 a2;   // seed, tint, leanx, leany
layout(location = 4) in vec4 a3;   // z0, flower seed, open, scale
${Ee}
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
}`,_e=`
${D}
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
}`,Be=`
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
}`,ze=`
in vec2 vG; in vec3 vC;
out vec4 o;
void main(){
  float u = vG.x, v = vG.y;
  float a = smoothstep(1.0, 0.7, abs(v)) * 0.96;
  vec3 col = mix(vC * 0.55, vC * 1.05 + vec3(0.01, 0.01, 0.0), smoothstep(0.0, 1.0, u));
  col *= 1.0 + 0.22 * smoothstep(0.4, 0.0, abs(v));
  o = vec4(col * a, a);
}`;function Ue(l,e,t){let s=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]);return new C(l,[{loc:0,size:2,data:s},{loc:1,size:4,data:e,divisor:1},{loc:2,size:4,data:t,divisor:1}])}function Re(l,e){let t=new Float32Array((l+1)*(e+1)*2),s=0;for(let o=0;o<=e;o++)for(let r=0;r<=l;r++)t[s++]=r/l,t[s++]=o/e*2-1;let i=[];for(let o=0;o<e;o++)for(let r=0;r<l;r++){let n=o*(l+1)+r,a=n+1,c=n+l+1,h=c+1;i.push(n,a,c,a,h,c)}return{g:t,idx:new Uint16Array(i)}}var se=class{constructor(e){this.gl=e;this.padMesh=null;this.petalLayers=[];this.weedMesh=null;this.weedCount=0;this.padCount=0;this.petalCount=0;this.pads=[];this.padProg=new E(e,Le,De,"pad"),this.petalProg=new E(e,Ce,_e,"petal"),this.weedProg=new E(e,Be,ze,"weed"),this.petalGrid=Re(9,8),this.weedGrid=Re(10,2)}layout(e,t,s,i){this.layoutSurface(e,t),this.layoutWeeds(e,t,s,i)}layoutSurface(e,t){let s=_(2024),i=[],o=[{x:-.9,y:.68,n:4,f:"open"},{x:.94,y:.52,n:3,f:"half"},{x:.66,y:-.9,n:4,f:"open"},{x:-.7,y:-.94,n:3,f:"bud"},{x:-1.04,y:-.18,n:1,f:""},{x:.2,y:1.04,n:1,f:""},{x:1.04,y:-.36,n:1,f:""}],r=[],n=0;for(let u of o){let f=u.x*e,y=u.y*t,x=[];for(let p=0,b=0;p<u.n&&b<200;b++){let A=p===0?d(.19,.26,s()):d(.11,.22,s()),v=s()*S,M=(p===0?0:.26+s()*.3)*(.8+.3*s()),P=f+Math.cos(v)*M,F=y+Math.sin(v)*M*.9,k=!0;for(let N of x)if(Math.hypot(N.x-P,N.y-F)<(N.R+A)*.8){k=!1;break}if(Math.abs(P)<e*.62&&Math.abs(F)<t*.62&&(k=!1),!k)continue;let q={x:P,y:F,R:A,rot:s()*S,seed:s(),tint:s(),curl:d(.1,.3,s()),z:.01+.004*(n++%3)};x.push(q),p++}if(i.push(...x),u.f){let p=null;for(let b=0;b<70;b++){let A=s()*S,v=.1+s()*.42,M=f+Math.cos(A)*v,P=y+Math.sin(A)*v;if(Math.abs(M)<e*.6&&Math.abs(P)<t*.6||Math.abs(M)>e*.84||Math.abs(P)>t*.84)continue;let F=9;for(let k of x)F=Math.min(F,Math.hypot(k.x-M,k.y-P)/k.R);(!p||F>p.s)&&(p={x:M,y:P,s:F})}if(p&&r.push({x:p.x,y:p.y,R:u.f==="bud"?.085:d(.155,.185,s()),kind:u.f,seed:s()}),u.f==="half"||u.f==="open"){let b=s()*S;p&&r.push({x:p.x+Math.cos(b)*.28,y:p.y+Math.sin(b)*.24,R:.07,kind:"bud",seed:s()})}}}this.pads=i,this.padCount=i.length;let a=new Float32Array(i.length*4),c=new Float32Array(i.length*4);i.forEach((u,f)=>{a.set([u.x,u.y,u.R,u.rot],f*4),c.set([u.seed,u.tint,u.curl,u.z],f*4)}),this.padMesh?.dispose(),this.padMesh=Ue(this.gl,a,c);let h=[];for(let u of r)this.buildFlower(h,u,_(Math.floor(u.seed*1e6)+5));this.petalCount=h.length;for(let u of this.petalLayers)u.mesh.dispose();this.petalLayers=[];let m=this.gl;for(let u=0;u<=6;u++){let f=h.filter(v=>v.layer===u);if(!f.length)continue;let y=new Float32Array(f.length*4),x=new Float32Array(f.length*4),p=new Float32Array(f.length*4),b=new Float32Array(f.length*4);f.forEach((v,M)=>{y.set([v.cx,v.cy,v.ang,v.len],M*4),x.set([v.wid,v.lift,v.layer,v.kind],M*4),p.set([v.seed,v.tint,v.lx,v.ly],M*4),b.set([v.z0,v.fs,v.open,v.sc],M*4)});let A=new C(m,[{loc:0,size:2,data:this.petalGrid.g},{loc:1,size:4,data:y,divisor:1},{loc:2,size:4,data:x,divisor:1},{loc:3,size:4,data:p,divisor:1},{loc:4,size:4,data:b,divisor:1}],this.petalGrid.idx);this.petalLayers.push({mesh:A,count:f.length})}}buildFlower(e,t,s){let i=t.R,o=t.kind,r=.03,n=t.seed,a=o==="bud"?[(s()-.5)*.7,(s()-.5)*.7]:[(s()-.5)*.1,(s()-.5)*.1],c=s()*S,h=o==="bud"?.95:.8+.2*s(),m;if(o==="open"?m=[{n:10,len:1,wid:.27,lift:.18,z:0},{n:9,len:.93,wid:.26,lift:.34,z:.008},{n:8,len:.82,wid:.24,lift:.56,z:.016},{n:7,len:.68,wid:.21,lift:.84,z:.024},{n:5,len:.5,wid:.17,lift:1.1,z:.032}]:o==="half"?m=[{n:9,len:.96,wid:.28,lift:.5,z:0},{n:8,len:.88,wid:.26,lift:.68,z:.008},{n:7,len:.76,wid:.23,lift:.88,z:.016},{n:6,len:.62,wid:.2,lift:1.08,z:.024},{n:5,len:.48,wid:.17,lift:1.24,z:.032}]:m=[{n:6,len:1,wid:.34,lift:1.1,z:0},{n:5,len:.86,wid:.3,lift:1.28,z:.01},{n:4,len:.62,wid:.24,lift:1.42,z:.02}],m.forEach((u,f)=>{let y=f%2*(S/u.n)*.5+s()*.2;for(let x=0;x<u.n;x++){let p=c+y+x/u.n*S+(s()-.5)*(S/u.n)*.28,b=i*u.len*d(.9,1.08,s());e.push({cx:t.x,cy:t.y,ang:p,len:b,wid:i*u.wid*d(.9,1.1,s())*(o==="bud"?.9:1),lift:u.lift+(s()-.5)*.14,layer:f,kind:0,seed:s(),tint:R(h*d(.75,1,s())*(1-.1*f),0,1),lx:a[0],ly:a[1],z0:r+u.z*i,fs:n,open:1,sc:i})}}),o!=="bud"){let u=r+.1*i;for(let f=0;f<34;f++){let y=c+f/34*S+(s()-.5)*.2,x=.09*i;e.push({cx:t.x+Math.cos(y)*x,cy:t.y+Math.sin(y)*x,ang:y,len:.34*i*d(.8,1.1,s()),wid:.02*i,lift:1.2+(s()-.5)*.3,layer:5,kind:1,seed:s(),tint:0,lx:a[0],ly:a[1],z0:u,fs:n,open:1,sc:i})}e.push({cx:t.x,cy:t.y,ang:0,len:.15*i,wid:0,lift:0,layer:6,kind:2,seed:s(),tint:0,lx:a[0],ly:a[1],z0:u,fs:n,open:1,sc:i})}}layoutWeeds(e,t,s,i){let o=_(99),r=[],n=e+.25,a=t+.25,c=Math.round(R(n*a*3,10,34));for(let y=0;y<3e3&&r.length<c;y++){let x=(o()*2-1)*n,p=(o()*2-1)*a,b=s.sample(x,p);if(b[0]>.34||b[0]<.01||b[1]>.1||b[3]>.5)continue;let A=!0;for(let v of r)if(Math.hypot(v.x-x,v.y-p)<.46){A=!1;break}A&&r.push({x,y:p})}let h=[],m=[],u=[],f=[[.045,.16,.06],[.08,.2,.06],[.04,.14,.08],[.1,.22,.07],[.06,.17,.07]];for(let y of r){let x=12+Math.floor(o()*16),p=o()*S,b=Math.floor(o()*f.length);for(let A=0;A<x;A++){let v=.035*Math.sqrt(o()),M=o()*S,P=o()<.7?p+(o()+o()+o()-1.5)*1.5:o()*S;h.push(y.x+Math.cos(M)*v,y.y+Math.sin(M)*v,P,d(.22,.62,Math.pow(o(),1.3))),m.push(d(.01,.021,o()),o()*6.28,(o()-.5)*1.1,0);let F=f[(b+(o()<.25?1:0))%f.length],k=d(.85,1.2,o());u.push(F[0]*k,F[1]*k,F[2]*k,1)}}this.weedCount=h.length/4,this.weedMesh?.dispose(),this.weedMesh=new C(this.gl,[{loc:0,size:2,data:this.weedGrid.g},{loc:1,size:4,data:new Float32Array(h),divisor:1},{loc:2,size:4,data:new Float32Array(m),divisor:1},{loc:3,size:4,data:new Float32Array(u),divisor:1}],this.weedGrid.idx)}common(e,t,s){let i=t.env;e.f("uHalf",t.halfW,t.halfH).f("uCamH",t.camH).f("uTime",t.time).f("uWind",i.wind).f("uDom",t.domMin[0],t.domMin[1],t.domSize[0],t.domSize[1]).f("uDyn",t.dyn[0],t.dyn[1],t.dyn[2],t.dyn[3]).i("uMode",s).f("uLxy",i.sun[0]/i.sun[2],i.sun[1]/i.sun[2]).tex("uD1",t.d1).f("uSun",i.sun[0],i.sun[1],i.sun[2]).f("uSunCol",i.sunCol[0],i.sunCol[1],i.sunCol[2]).f("uSkyAmb",i.skyAmb[0],i.skyAmb[1],i.skyAmb[2]).f("uSkyZen",i.skyZen[0],i.skyZen[1],i.skyZen[2]).f("uWet",i.wet).f("uFade",t.fade)}drawFootprints(e){let t=this.gl;if(t.enable(t.BLEND),t.blendEquation(t.MAX),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!1,!1,!1),this.padMesh&&(this.common(this.padProg.use(),e,1),this.padMesh.draw(t.TRIANGLES,this.padCount)),this.petalLayers.length){this.common(this.petalProg.use(),e,1);for(let s of this.petalLayers)s.mesh.draw(t.TRIANGLES,s.count)}t.colorMask(!0,!0,!0,!0),t.blendEquation(t.FUNC_ADD),t.disable(t.BLEND)}drawSurface(e){let t=this.gl;t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA),this.padMesh&&(this.common(this.padProg.use(),e,0),this.padMesh.draw(t.TRIANGLES,this.padCount));for(let s of this.petalLayers)this.common(this.petalProg.use(),e,2),s.mesh.draw(t.TRIANGLES,s.count),this.common(this.petalProg.use(),e,0),s.mesh.draw(t.TRIANGLES,s.count);t.disable(t.BLEND)}drawWeeds(e){let t=this.gl;this.weedMesh&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.weedProg.use().f("uTime",e.time).f("uWind",e.env.wind).f("uDyn",e.dyn[0],e.dyn[1],e.dyn[2],e.dyn[3]).f("uDom",e.domMin[0],e.domMin[1],e.domSize[0],e.domSize[1]).tex("uD1",e.d1),this.weedMesh.draw(t.TRIANGLES,this.weedCount),t.disable(t.BLEND))}};var H=(l,e,t)=>[d(l[0],e[0],t),d(l[1],e[1],t),d(l[2],e[2],t)],Ae=(l,e)=>[l[0]*e,l[1]*e,l[2]*e],oe=class{constructor(){this.mode="auto";this.light="cycle";this.moon=0;this.gold=0;this.w=0;this.target=0;this.t=0;this.rng=_(1234);this.seg=[];this.segIdx=0;this.segT=0;this.rainStrength=1;this.fixed=null;this.buildCycle(!0)}buildCycle(e=!1){let t=this.rng;this.seg=[{name:"sun",dur:e?200+t()*80:240+t()*180},{name:"toRain",dur:45+t()*25},{name:"rain",dur:110+t()*80},{name:"toSun",dur:55+t()*35}],this.segIdx=0,this.segT=0}setMode(e){this.mode=e}force(e){this.w=e,this.target=e}update(e){this.t+=e;let t=Math.cos(this.t*Math.PI/360),s=1-U(-.44,.01,t),i=(1-U(.02,.58,t))*(1-s),o=1-Math.exp(-e*2.4);if(this.moon=d(this.moon,this.light==="cycle"?s:+(this.light==="moon"),o),this.gold=d(this.gold,this.light==="cycle"?i:+(this.light==="gold"),o),this.fixed!==null){this.w=this.fixed,this.target=this.fixed;return}if(this.mode==="auto"){this.segT+=e;let r=this.seg[this.segIdx];for(;this.segT>=r.dur;)this.segT-=r.dur,this.segIdx++,this.segIdx>=this.seg.length&&this.buildCycle(),r=this.seg[this.segIdx];let n=this.segT/r.dur,a=n*n*(3-2*n);this.target=r.name==="sun"?0:r.name==="rain"?1:r.name==="toRain"?a:1-a}else this.target=this.mode==="rain"?1:0;this.w+=(this.target-this.w)*(1-Math.exp(-e*1.4))}compute(e){let t=this.w,s=U(0,.55,t),i=U(.22,1,t)*this.rainStrength,{gold:o,moon:r}=this,n=2.45+.16*Math.sin(e/57)-o*.64-r*1.63,a=.76+.02*Math.sin(e/83+1)-o*.35+r*.19,c=Math.sqrt(1-a*a),h=[Math.cos(n)*c,Math.sin(n)*c,a],m=c/1.333,u=Math.sqrt(1-m*m),f=[Math.cos(n)*m,Math.sin(n)*m,u],y=[1.85,1.62,1.28],x=[.22,.24,.25],p=[.26,.35,.48],b=[.2,.25,.27],A=[.1,.27,.62],v=[.21,.25,.28],M=[.58,.74,.93],P=[.36,.41,.43],F=[.04,.62,.52],k=[.05,.26,.22],q=[.95,.46,.52],N=[1.25,.4,.42],he=[1.02,1,.97],W=[.96,1,1],z=(ne,ae,g)=>H(H(ne,ae,o/Math.max(1e-4,1-r)),g,r);return{time:e,moon:r,gold:o,w:t,rain:i,sun:h,sunW:f,sunCol:z(H(y,x,s),Ae([2.48,1.13,.48],1-s*.79),Ae([.118,.204,.36],1-s*.63)),skyAmb:z(H(p,b,s),[.265,.235,.32],[.069,.093,.173]),skyZen:z(H(A,v,s),[.65,.26,.28],[.014,.025,.09]),skyHor:z(H(M,P,s),[1.35,.57,.22],[.19,.32,.57]),scatter:z(H(F,k,s),[.08,.5,.59],[.085,.37,.59]),sigma:H(q,N,s),fogCol:z([.095,.15,.15],[.27,.14,.12],[.018,.046,.097]),fog:.2*U(.1,1,t),caustic:d(1,.06,U(.05,.75,t)),cloud:d(.18,1,s),cloudBright:d(.95,.34,s)*(1-r*.88),wind:d(1,2.2,s),ambAmp:d(1,1.9,s),rough:d(.16-.073*r,.3,s),specI:d(.3+.24*r,.05,s),wet:i,exposure:d(1,1.16,s)*(1-.16*r),saturation:d(1.08,.88,s),grade:z(H(he,W,s),[1.15,.98,.93],[.86,.95,1.1]),rainRate:520*i,lightK:d(1,.38,s)}}};var He=`
layout(location = 0) in vec4 aParticle;
uniform vec2 uHalf;
uniform float uPixels;
out float vPower;
void main(){
  gl_Position = vec4(aParticle.xy / uHalf, 0., 1.);
  gl_PointSize = max(5., aParticle.z * uPixels);
  vPower = aParticle.w;
}`,Ne=`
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
}`,re=class{constructor(e){this.gl=e;this.data=new Float32Array(40*4);this.program=new E(e,He,Ne,"pond lights"),this.points=new C(e,[{loc:0,size:4,data:this.data}],void 0,e.DYNAMIC_DRAW);let t=_(173);this.lights=Array.from({length:19},()=>({x:t()*1.88-.94,y:t()*1.82-.91,a:t()*S,speed:.45+t()*.57}))}draw(e,t,s,i,o){if(!s)return;let r=this.gl;r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),this.program.use().f("uHalf",e,t).f("uPixels",r.drawingBufferHeight/(2*t)).f("uKind",i).f("uFade",o),this.points.count=s,this.points.updateBuffer(0,this.data),this.points.draw(r.POINTS),r.disable(r.BLEND)}grains(e,t,s,i){let o=0;for(let r of s)this.data[o++]=r.x,this.data[o++]=r.y,this.data[o++]=.025+.003*Math.sin(4*r.age),this.data[o++]=U(0,1.3,r.life-r.age);this.draw(e,t,s.length,0,i)}fireflies(e,t,s,i){let o=(.66*s.gold+s.moon)*(1-.91*s.w);if(o<.01)return;let r=0;for(let n of this.lights){let a=s.time*n.speed,c=n.a,h=o*(.08+1.47*Math.pow(.5+.5*Math.sin(a*2.3+c),3)),m=n.x*e+.121*Math.sin(c+a*.81)+.032*Math.sin(a*1.62),u=n.y*t+.101*Math.cos(a+c)+.044*Math.sin(a*.37);this.data[r++]=m,this.data[r++]=u,this.data[r++]=.17+.043*Math.cos(c),this.data[r++]=h,this.data[r++]=m+.014*Math.sin(4.41*a),this.data[r++]=u-.056-.017*Math.sin(a*.93),this.data[r++]=.094,this.data[r++]=h*(.15+.08*Math.sin(5.38*a))}this.draw(e,t,r/4,1,i)}};var G=new URLSearchParams(location.search),V=G.has("test"),We=()=>({weather:"auto",light:"cycle",feed:!1,rainAmount:1,fishCount:15,renderScale:1,fpsCap:60,interactive:!0,ripple:1,bloom:.35}),ce=class{constructor(e){this.canvas=e;this.weather=new oe;this.settings=We();this.halfW=1.78;this.halfH=1;this.camH=4;this.time=0;this.fade=0;this.W=0;this.H=0;this.simAcc=0;this.compact=matchMedia("(pointer: coarse)").matches;this.adaptiveScale=1;this.dirty=!0;this.userPaused=!1;this.laidOut=!1;this.ready=!1;this.pointer={x:0,y:0,px:0,py:0,has:!1,moved:!1};this.hostPaused=!1;this.last=0;this.acc=0;this.slowT=0;this.slowN=0;let t=e.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:V});if(!t)throw new Error("WebGL2 not available");if(!t.getExtension("EXT_color_buffer_float"))throw new Error("EXT_color_buffer_float missing");if(t.getExtension("EXT_color_buffer_half_float"),t.getExtension("OES_texture_float_linear"),this.gl=t,this.fs=new Y(t),this.post=new ee(t,this.fs),this.water=new Q(t,this.fs),this.bedRes=R(Number(G.get("bed"))||(V||this.compact?1024:2048),128,2048),this.dxTarget=R(Number(G.get("dx"))||(V||this.compact?.011:.0085),.008,.025),this.bed=new K(t,this.fs,this.bedRes),this.settings.fishCount=R(Math.floor(Number(G.get("fish"))||15),8,18),this.fish=new ie(t,this.settings.fishCount),this.plants=new se(t),this.surface=new re(t),this.resize(e.clientWidth||1280,e.clientHeight||720,Math.min(devicePixelRatio||1,2)),V){for(;!this.bed.bakeStep(1););this.ready=!0,this.fade=1}let s=i=>i.target===e||i.target===window;window.addEventListener("mousemove",i=>{s(i)&&this.onMove(i)}),window.addEventListener("mousedown",i=>{i.button===0&&s(i)&&this.onDown(i)}),e.addEventListener("pointerdown",i=>{i.pointerType==="mouse"||!i.isPrimary||(i.preventDefault(),this.pointer.has=!1,this.onDown(i))}),e.addEventListener("pointermove",i=>{i.pointerType!=="mouse"&&i.isPrimary&&this.onMove(i)}),e.addEventListener("pointerleave",()=>{this.pointer.has=!1})}resize(e,t,s){let i=this.gl,o=this.settings.renderScale*this.adaptiveScale,r=Math.max(64,Math.round(e*s)),n=Math.max(64,Math.round(t*s));V&&G.has("w")&&(r=Number(G.get("w")),n=Number(G.get("h")));let a=this.compact?125e4:32e5;if(r*n>a){let b=Math.sqrt(a/(r*n));r=Math.round(r*b),n=Math.round(n*b)}if(r=Math.max(64,Math.round(r*o)),n=Math.max(64,Math.round(n*o)),r===this.W&&n===this.H)return;let c=!this.W||Math.abs(r/n-this.W/this.H)>.005;this.dirty=!0,this.W=r,this.H=n,this.canvas.width=r,this.canvas.height=n;let h=r/n;h>=1?(this.halfH=1,this.halfW=h):(this.halfW=1,this.halfH=1/h),c&&(this.sim?.dispose(),this.sim=new J(i,this.fs,this.halfW,this.halfH,this.dxTarget,.3),this.fish.setBounds(this.halfW,this.halfH),this.laidOut=!1,this.pointer.has=!1),this.dyn?.occ.dispose(),this.dyn?.weed.dispose();let m=.75,u=[-this.halfW-m,-this.halfH-m,2*(this.halfW+m),2*(this.halfH+m)],f=Math.min(420,n/(2*this.halfH)*.75),y=Math.ceil(u[2]*f),x=Math.ceil(u[3]*f),p={internal:i.RGBA8,type:i.UNSIGNED_BYTE,filter:i.LINEAR,mips:!0};this.dyn={rect:u,res:f,occ:new T(i,y,x,p),weed:new T(i,y,x,p)},this.fishRT?.dispose(),this.fishRT=new T(i,r,n,{internal:i.RGBA8,type:i.UNSIGNED_BYTE,filter:i.LINEAR}),this.scene?.dispose(),this.scene=new Z(i,r,n,this.compact||o<.72?0:r*n>26e5?2:4),this.post.resize(r,n),this.ensureLayout()}ensureLayout(){this.laidOut||!this.bed.done||(this.plants.layout(this.halfW,this.halfH,this.bed,this.dyn.rect),this.laidOut=!0)}toWorld(e){let t=this.canvas.getBoundingClientRect(),s=(e.clientX-t.left)/t.width,i=(e.clientY-t.top)/t.height;return[(s*2-1)*this.halfW,(1-i*2)*this.halfH]}onMove(e){if(!this.settings.interactive||this.userPaused)return;let[t,s]=this.toWorld(e);this.pointer.x=t,this.pointer.y=s,this.pointer.has||(this.pointer.px=t,this.pointer.py=s,this.pointer.has=!0),this.pointer.moved=!0}onDown(e){if(!this.settings.interactive)return;let[t,s]=this.toWorld(e);this.click(t,s)}hostPointer(e,t){this.settings.interactive&&this.pointerAt(e,t)}hostClick(e,t){this.settings.interactive&&this.click((e*2-1)*this.halfW,(1-t*2)*this.halfH)}click(e,t){if(!this.userPaused){if(this.settings.feed){this.fish.feed(e,t),this.sim.addClick(e,t,.0031*this.settings.ripple,.052);return}this.sim.addClick(e,t,.0055*this.settings.ripple,.085),this.fish.scare(e,t)}}pointerAt(e,t){let s=(e*2-1)*this.halfW,i=(1-t*2)*this.halfH;this.pointer.has||(this.pointer.px=s,this.pointer.py=i,this.pointer.has=!0),this.pointer.x=s,this.pointer.y=i,this.pointer.moved=!0}clickAt(e,t){this.click((e*2-1)*this.halfW,(1-t*2)*this.halfH)}step(e){let t=R(e,0,.1);this.time+=t,this.weather.rainStrength=this.settings.rainAmount,this.weather.light=this.settings.light,this.weather.setMode(this.settings.weather),this.weather.update(t);let s=this.env=this.weather.compute(this.time),i=this.pointer;if(i.has&&i.moved){let n=i.x-i.px,a=i.y-i.py,h=Math.hypot(n,a)/Math.max(t,.001),m=R(h*.012,0,.05)*this.settings.ripple;m>8e-4&&this.sim.setMouse(i.px,i.py,i.x,i.y,m),i.px=i.x,i.py=i.y,i.moved=!1}let o=this.fish.update(t);for(let n of o)this.sim.addClick(n.x,n.y,.0016*n.k*this.settings.ripple,.06);this.sim.rainRate=s.rainRate,this.simAcc+=t;let r=0;for(;this.simAcc>=this.sim.dt&&r<4;)this.sim.advance(),this.simAcc-=this.sim.dt,r++;this.simAcc>this.sim.dt*4&&(this.simAcc=0)}advanceSim(e,t=1/60){let s=Math.max(1,Math.round(e/t));for(let i=0;i<s;i++)this.step(t)}render(){let e=this.gl;if(!this.bed.done)return;let t=this.env??this.weather.compute(this.time);this.sim.update(),this.ensureLayout();let s=[t.sunW[0]/t.sunW[2],t.sunW[1]/t.sunW[2]],i={halfW:this.halfW,halfH:this.halfH,camH:this.camH,time:this.time,domMin:this.sim.domMin,domSize:this.sim.domSize,d1:this.sim.d1.tex[0],dyn:this.dyn.rect,env:t,fade:this.fade};e.disable(e.BLEND),e.clearColor(0,0,0,0),this.dyn.occ.bind(),e.clear(e.COLOR_BUFFER_BIT),this.plants.drawFootprints(i),this.fish.drawShadows(this.dyn.rect,s,this.camH),this.dyn.occ.genMips(),this.dyn.weed.bind(),e.clear(e.COLOR_BUFFER_BIT),this.plants.drawWeeds(i),this.dyn.weed.genMips(),this.fishRT.bind(),e.clear(e.COLOR_BUFFER_BIT),this.fish.drawLayer(this.camH,this.water.fishDepth,t),this.scene.bind(),e.disable(e.DEPTH_TEST),this.water.draw({halfW:this.halfW,halfH:this.halfH,camH:this.camH,time:this.time,fade:this.fade,sim:this.sim,bed:this.bed,dyn:this.dyn,fish:this.fishRT.tex[0],env:t}),this.surface.grains(this.halfW,this.halfH,this.fish.grains,this.fade),this.plants.drawSurface(i),this.surface.fireflies(this.halfW,this.halfH,t,this.fade),this.scene.blit(),this.post.run(this.scene.resolve.tex[0],this.W,this.H,t,this.time,this.W,this.H,this.settings.bloom)}pause(e){this.userPaused=e,this.pointer.has=!1}applyScale(e){this.settings.renderScale=e,this.adaptiveScale=1,this.resize(this.canvas.clientWidth||window.innerWidth,this.canvas.clientHeight||window.innerHeight,Math.min(window.devicePixelRatio||1,2))}start(){let e=t=>{if(requestAnimationFrame(e),document.hidden||this.hostPaused){this.last=t;return}if(!this.bed.done){this.bed.bakeStep(1),this.last=t,this.bed.done&&(this.ready=!0);return}if(this.userPaused&&!this.dirty){this.last=t;return}let s=Math.min(.25,(t-this.last)/1e3);this.last=t;let i=this.settings.fpsCap;if(this.acc+=s,i>0&&this.acc<1/i-.002)return;let o=this.acc;this.acc=0,o>.055?(this.slowT+=o,this.slowN++):(this.slowT=Math.max(0,this.slowT-o*2),this.slowN=0),this.slowT>3&&this.slowN>=5&&this.adaptiveScale>.55&&(this.slowT=0,this.adaptiveScale=Math.max(.55,this.adaptiveScale-.15),this.resize(this.canvas.clientWidth,this.canvas.clientHeight,Math.min(devicePixelRatio||1,2))),this.fade=1,(!this.userPaused||!this.env)&&this.step(o),this.render(),this.dirty&&(this.canvas.dataset.ready="true"),this.dirty=!1};requestAnimationFrame(t=>{this.last=t,e(t)})}};function Ge(l){let e=l.settings,t=["auto","sunny","rain"],s=["cycle","day","gold","moon"],i=[.6,.8,1],o=(n,a)=>{switch(n){case"weather":e.weather=t[Math.max(0,Math.min(2,Number(a)|0))];break;case"light":e.light=s[R(Number(a)|0,0,3)];break;case"feed":e.feed=!!a;break;case"rainAmount":e.rainAmount=Math.max(.2,Math.min(1.6,Number(a)/100));break;case"fishCount":e.fishCount=Math.round(Math.max(8,Math.min(18,Number(a)))),l.fish.setCount(e.fishCount);break;case"quality":l.applyScale(i[Math.max(0,Math.min(2,Number(a)|0))]);break;case"fps":e.fpsCap=Number(a)===0?30:60;break;case"interactive":e.interactive=!!a;break;case"ripple":e.ripple=Math.max(0,Math.min(2,Number(a)/100));break}},r=window;r.livelyPropertyListener=(n,a)=>o(n,a),r.wallpaperPropertyListener={applyUserProperties:n=>{for(let a of Object.keys(n))o(a,n[a].value)}}}function Ie(l){let e=G.get("host");if(!e||location.protocol!=="file:"||!/^\d{1,5}$/.test(e)||Number(e)>65535)return;let t=`http://127.0.0.1:${e}/`,s=!1,i=!1,o=0,r=async()=>{if(!i){i=!0;try{let a=await(await fetch(t,{cache:"no-store"})).json();o=0,l.hostPaused=!!a.p,a.a&&!a.p&&(l.hostPointer(a.x,a.y),a.d&&!s&&l.hostClick(a.x,a.y)),s=!!a.d}catch{o++}i=!1}};window.setInterval(r,33)}function Oe(){let l=document.getElementById("pond"),e;try{e=new ce(l)}catch(s){console.warn("LivingPond is showing the still image.",s);return}window.__pond=e;let t=()=>e.resize(l.clientWidth||window.innerWidth,l.clientHeight||window.innerHeight,Math.min(window.devicePixelRatio||1,2));if(!V){let s=0;window.addEventListener("resize",()=>{clearTimeout(s),s=window.setTimeout(t,120)}),e.start()}Ge(e),Ie(e),window.addEventListener("keydown",s=>{if(!(s.altKey||s.ctrlKey||s.metaKey||s.repeat||s.target?.matches?.("input, select, textarea"))){if((s.key==="f"||s.key==="F")&&(e.settings.feed=!e.settings.feed),s.key==="l"||s.key==="L"){let i=["cycle","day","gold","moon"];e.settings.light=i[(i.indexOf(e.settings.light)+1)%i.length]}if(s.key==="w"||s.key==="W"){let i=["auto","sunny","rain"];e.settings.weather=i[(i.indexOf(e.settings.weather)+1)%i.length]}}})}Oe();})();
