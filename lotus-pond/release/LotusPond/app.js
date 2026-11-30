"use strict";(()=>{var ae=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;function ue(l,e,t,i){let s=l.createShader(e);if(l.shaderSource(s,t),l.compileShader(s),!l.getShaderParameter(s,l.COMPILE_STATUS)){let o=l.getShaderInfoLog(s)||"",r=t.split(`
`).map((n,a)=>`${String(a+1).padStart(4)}| ${n}`).join(`
`);throw console.error(`[shader:${i}] ${e===l.VERTEX_SHADER?"VS":"FS"} compile failed
${o}
${r}`),new Error(`shader ${i} failed: ${o}`)}return s}var S=class{constructor(e,t,i,s,o=""){this.gl=e;this.name=s;this.loc=new Map;this.texUnit=0;let r=o?o+`
`:"",n=ue(e,e.VERTEX_SHADER,ae+r+t,s),a=ue(e,e.FRAGMENT_SHADER,ae+r+i,s),c=e.createProgram();if(e.attachShader(c,n),e.attachShader(c,a),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS)){let h=e.getProgramInfoLog(c);throw console.error(`[program:${s}] link failed ${h}`),new Error(`program ${s} link failed: ${h}`)}e.deleteShader(n),e.deleteShader(a),this.prog=c}use(){return this.gl.useProgram(this.prog),this.texUnit=0,this}L(e){let t=this.loc.get(e);return t===void 0&&(t=this.gl.getUniformLocation(this.prog,e),this.loc.set(e,t)),t}f(e,t,i,s,o){let r=this.L(e);if(!r)return this;let n=this.gl;return i===void 0?n.uniform1f(r,t):s===void 0?n.uniform2f(r,t,i):o===void 0?n.uniform3f(r,t,i,s):n.uniform4f(r,t,i,s,o),this}i(e,t){let i=this.L(e);return i&&this.gl.uniform1i(i,t),this}v(e,t,i){let s=this.L(e);if(!s)return this;let o=t instanceof Float32Array?t:new Float32Array(t);return i===2?this.gl.uniform2fv(s,o):i===3?this.gl.uniform3fv(s,o):this.gl.uniform4fv(s,o),this}m4(e,t){let i=this.L(e);return i&&this.gl.uniformMatrix4fv(i,!1,t),this}tex(e,t){let i=this.L(e);if(!i)return this;let s=this.gl;return s.activeTexture(s.TEXTURE0+this.texUnit),s.bindTexture(s.TEXTURE_2D,t),s.uniform1i(i,this.texUnit),this.texUnit++,this}},T=class{constructor(e,t,i,s={}){this.gl=e;this.w=t;this.h=i;this.o=s;this.tex=[];this.depth=null;let o=s.internal??e.RGBA16F,r=s.format??e.RGBA,n=s.type??e.HALF_FLOAT,a=s.filter??e.LINEAR,c=s.wrap??e.CLAMP_TO_EDGE,h=s.count??1;this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo);let x=[];for(let f=0;f<h;f++){let v=e.createTexture();e.bindTexture(e.TEXTURE_2D,v),e.texImage2D(e.TEXTURE_2D,0,o,t,i,0,r,n,null);let b=s.mips?e.LINEAR_MIPMAP_LINEAR:a;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,b),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+f,e.TEXTURE_2D,v,0),x.push(e.COLOR_ATTACHMENT0+f),this.tex.push(v)}e.drawBuffers(x),s.depth&&(this.depth=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,this.depth),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,this.depth));let u=e.checkFramebufferStatus(e.FRAMEBUFFER);if(u!==e.FRAMEBUFFER_COMPLETE)throw new Error("framebuffer incomplete 0x"+u.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null)}bind(e=!0){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),e&&t.viewport(0,0,this.w,this.h)}genMips(e=0){let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.tex[e]),t.generateMipmap(t.TEXTURE_2D)}dispose(){let e=this.gl;e.deleteFramebuffer(this.fbo);for(let t of this.tex)e.deleteTexture(t);this.depth&&e.deleteRenderbuffer(this.depth)}},X=class{constructor(e,t,i,s){this.gl=e;this.w=t;this.h=i;this.samples=s;this.resolve=new T(e,t,i,{internal:e.RGBA16F,filter:e.LINEAR}),this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),this.color=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,this.color),e.renderbufferStorageMultisample(e.RENDERBUFFER,s,e.RGBA16F,t,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,this.color),this.depth=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,this.depth),e.renderbufferStorageMultisample(e.RENDERBUFFER,s,e.DEPTH_COMPONENT24,t,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,this.depth);let o=e.checkFramebufferStatus(e.FRAMEBUFFER);if(o!==e.FRAMEBUFFER_COMPLETE)throw new Error("MSAA framebuffer incomplete 0x"+o.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null)}bind(){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,this.fbo),this.gl.viewport(0,0,this.w,this.h)}blit(){let e=this.gl;e.bindFramebuffer(e.READ_FRAMEBUFFER,this.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,this.resolve.fbo),e.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null)}dispose(){let e=this.gl;e.deleteFramebuffer(this.fbo),e.deleteRenderbuffer(this.color),e.deleteRenderbuffer(this.depth),this.resolve.dispose()}},C=class{constructor(e,t,i,s){this.gl=e;this.bufs=[];this.ibo=null;this.count=0;this.instances=0;this.idxType=0;this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);for(let o of t){let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,o.data,s??e.STATIC_DRAW),e.enableVertexAttribArray(o.loc),e.vertexAttribPointer(o.loc,o.size,e.FLOAT,!1,0,0),o.divisor&&e.vertexAttribDivisor(o.loc,o.divisor),this.bufs.push(r),o.divisor?this.instances=o.data.length/o.size:this.count=o.data.length/o.size}i&&(this.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW),this.count=i.length,this.idxType=i instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT),e.bindVertexArray(null)}draw(e,t){let i=this.gl;i.bindVertexArray(this.vao);let s=e??i.TRIANGLES,o=t??this.instances;this.ibo?o>0?i.drawElementsInstanced(s,this.count,this.idxType,0,o):i.drawElements(s,this.count,this.idxType,0):o>0?i.drawArraysInstanced(s,0,this.count,o):i.drawArrays(s,0,this.count),i.bindVertexArray(null)}updateBuffer(e,t){let i=this.gl;i.bindBuffer(i.ARRAY_BUFFER,this.bufs[e]),i.bufferSubData(i.ARRAY_BUFFER,0,t)}dispose(){let e=this.gl;e.deleteVertexArray(this.vao);for(let t of this.bufs)e.deleteBuffer(t);this.ibo&&e.deleteBuffer(this.ibo)}},L=`
out vec2 vUv;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,j=class{constructor(e){this.gl=e;this.vao=e.createVertexArray()}draw(){this.gl.bindVertexArray(this.vao),this.gl.drawArrays(this.gl.TRIANGLES,0,3),this.gl.bindVertexArray(null)}};var D=`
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
`;var le=`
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
`,ce=`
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
`,he=`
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
`;var U=2.6,fe=1,ie=.85,$=class{constructor(e,t,i,s=3.7){this.gl=e;this.fs=t;this.res=i;this.lowres=new Float32Array(0);this.lowN=128;this.done=!1;this.tile=0;this.tiles=4;this.progA=new S(e,L,le,"bedA"),this.progB=new S(e,L,ce,"bedB"),this.progD=new S(e,L,he,"detail"),this.seed=s,this.begin()}begin(){let e=this.gl;this.rtA=new T(e,this.res,this.res,{internal:e.RGBA16F,filter:e.LINEAR,wrap:e.MIRRORED_REPEAT}),this.albedo=new T(e,this.res,this.res,{internal:e.RGBA16F,filter:e.LINEAR,wrap:e.MIRRORED_REPEAT,mips:!0});let t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RG16F,this.res,this.res,0,e.RG,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.MIRRORED_REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.MIRRORED_REPEAT),e.bindFramebuffer(e.FRAMEBUFFER,this.albedo.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,t,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let i=e.checkFramebufferStatus(e.FRAMEBUFFER);if(i!==e.FRAMEBUFFER_COMPLETE)throw new Error("bed MRT incomplete 0x"+i.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null),this.slopes={tex:[t]},this.detail=new T(e,512,512,{internal:e.RGBA8,type:e.UNSIGNED_BYTE,filter:e.LINEAR,wrap:e.REPEAT,mips:!0}),this.detail.bind(),this.progD.use(),this.fs.draw(),this.detail.genMips()}bakeStep(e=1){if(this.done)return!0;let t=this.gl,i=Math.ceil(this.res/this.tiles);t.enable(t.SCISSOR_TEST);for(let s=0;s<e&&this.tile<this.tiles*2;s++){let o=this.tile<this.tiles?0:1,r=this.tile%this.tiles;t.scissor(0,r*i,this.res,i),o===0?(this.rtA.bind(),this.progA.use().f("uHalf",U).f("uSeed",this.seed),this.fs.draw()):(this.albedo.bind(),this.progB.use().tex("uA",this.rtA.tex[0]).f("uHalf",U).f("uTexelW",2*U/this.res).f("uDepthScale",ie),this.fs.draw()),this.tile++}return t.disable(t.SCISSOR_TEST),this.tile>=this.tiles*2&&this.finish(),this.done}finish(){let e=this.gl;this.albedo.genMips();let t=this.lowN,i=new T(e,t,t,{internal:e.RGBA32F,type:e.FLOAT,filter:e.NEAREST}),s=new S(e,L,`
      in vec2 vUv; out vec4 o; uniform sampler2D uA;
      void main(){ o = texture(uA, vUv); }`,"bedBlit");i.bind(),s.use().tex("uA",this.rtA.tex[0]),this.fs.draw(),this.lowres=new Float32Array(t*t*4),e.readPixels(0,0,t,t,e.RGBA,e.FLOAT,this.lowres),e.bindFramebuffer(e.FRAMEBUFFER,null),i.dispose(),this.rtA.dispose(),this.done=!0}sample(e,t){let i=this.lowN,s=(e/(2*U)+.5)*i,o=(t/(2*U)+.5)*i,r=Math.max(0,Math.min(i-1,Math.floor(s))),a=(Math.max(0,Math.min(i-1,Math.floor(o)))*i+r)*4,c=this.lowres;return[c[a],c[a+1],c[a+2],c[a+3]]}};var de=`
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
`,me=`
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
`;var Z=class{constructor(e,t,i,s,o,r){this.gl=e;this.fs=t;this.stepIndex=0;this.clicks=[];this.ck=new Float32Array(16);this.mouse=null;this.dt=1/120;this.c=.58;this.gamma=.3;this.visc=18e-5;this.rainRate=0;this.rainAmp=.002;this.dx=o,this.margin=r;let n=2*i+2*r,a=2*s+2*r;this.w=Math.ceil(n/o),this.h=Math.ceil(a/o),this.domSize=[this.w*o,this.h*o],this.domMin=[-this.domSize[0]/2,-this.domSize[1]/2];let c={internal:e.RGBA32F,type:e.FLOAT,filter:e.NEAREST};this.a=new T(e,this.w,this.h,c),this.b=new T(e,this.w,this.h,c),this.d1=new T(e,this.w,this.h,{internal:e.RGBA16F,count:2,filter:e.LINEAR}),this.d2={tex:[this.d1.tex[1]]},this.step=new S(e,L,de,"simStep"),this.derive=new S(e,L,me,"simDerive");for(let h of[this.a,this.b])h.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT)}addClick(e,t,i,s){this.clicks.push({x:e,y:t,amp:i,sigma:s})}setMouse(e,t,i,s,o){this.mouse={ax:e,ay:t,bx:i,by:s,amp:o}}advance(){let e=this.gl,t=this.step.use();t.tex("uS",this.a.tex[0]).v("uTexel",[1/this.w,1/this.h],2).v("uDomMin",this.domMin,2).v("uDomSize",this.domSize,2).f("uDt",this.dt).f("uC2",this.c*this.c).f("uGamma",this.gamma).f("uVisc",this.visc).f("uDx",this.dx).f("uMargin",this.margin*.9).f("uStep",this.stepIndex++%1e5),this.mouse&&this.mouse.amp>0?(t.f("uMouse",this.mouse.ax,this.mouse.ay,this.mouse.bx,this.mouse.by).f("uMouseAmp",this.mouse.amp,.028),this.mouse=null):t.f("uMouse",0,0,0,0).f("uMouseAmp",0,.03);let i=this.ck;i.fill(0);for(let a=0;a<4&&this.clicks.length;a++){let c=this.clicks.shift();i[a*4]=c.x,i[a*4+1]=c.y,i[a*4+2]=c.amp,i[a*4+3]=c.sigma}t.v("uClick",i,4);let s=this.domSize[0]*this.domSize[1],o=.07,r=this.rainRate>0?Math.min(.5,this.rainRate*this.dt*o*o/s):0;t.f("uRainP",r).f("uRainAmp",this.rainAmp).f("uCell",o),this.b.bind(),this.fs.draw();let n=this.a;this.a=this.b,this.b=n}update(){this.d1.bind(),this.derive.use().tex("uS",this.a.tex[0]).v("uTexel",[1/this.w,1/this.h],2).f("uDx",this.dx),this.fs.draw()}dispose(){this.a.dispose(),this.b.dispose(),this.d1.dispose()}};var pe=`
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
`;var Y=class{constructor(e,t){this.gl=e;this.fs=t;this.refr=2.4;this.spec=6;this.simGain=1;this.kc=1.5;this.fishDepth=.4;this.prog=new S(e,L,pe,"water")}draw(e){let{env:t,sim:i,bed:s,dyn:o}=e;this.prog.use().tex("uD1",i.d1.tex[0]).tex("uD2",i.d1.tex[1]).tex("uBed",s.albedo.tex[0]).tex("uBedS",s.slopes.tex[0]).tex("uDetail",s.detail.tex[0]).tex("uOcc",o.occ.tex[0]).tex("uWeed",o.weed.tex[0]).tex("uFish",e.fish).f("uHalf",e.halfW,e.halfH).f("uCamH",e.camH).f("uTime",e.time).f("uDom",i.domMin[0],i.domMin[1],i.domSize[0],i.domSize[1]).f("uBedHalf",U).f("uDepthMax",fe).f("uDepthScale",ie).f("uDyn",o.rect[0],o.rect[1],o.rect[2],o.rect[3]).f("uDynRes",o.res).f("uSun",t.sun[0],t.sun[1],t.sun[2]).f("uSunW",t.sunW[0],t.sunW[1],t.sunW[2]).f("uSunCol",t.sunCol[0],t.sunCol[1],t.sunCol[2]).f("uSkyAmb",t.skyAmb[0],t.skyAmb[1],t.skyAmb[2]).f("uSkyZen",t.skyZen[0],t.skyZen[1],t.skyZen[2]).f("uSkyHor",t.skyHor[0],t.skyHor[1],t.skyHor[2]).f("uScatter",t.scatter[0],t.scatter[1],t.scatter[2]).f("uSigma",t.sigma[0],t.sigma[1],t.sigma[2]).f("uFogCol",t.fogCol[0],t.fogCol[1],t.fogCol[2]).f("uCaustic",t.caustic).f("uKc",this.kc).f("uRefr",this.refr).f("uSpec",this.spec).f("uSimGain",this.simGain).f("uAmbAmp",t.ambAmp).f("uCloud",t.cloud).f("uCloudBright",t.cloudBright).f("uFog",t.fog).f("uWet",t.wet).f("uWind",t.wind).f("uRough",t.rough).f("uSpecI",t.specI).f("uFishDepth",this.fishDepth).f("uFade",e.fade),this.fs.draw()}};var we=`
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
}`,ge=`
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec2 uDir;
void main(){
  vec3 s = texture(uTex, vUv).rgb * 0.2270270270;
  s += (texture(uTex, vUv + uDir * 1.3846153846).rgb + texture(uTex, vUv - uDir * 1.3846153846).rgb) * 0.3162162162;
  s += (texture(uTex, vUv + uDir * 3.2307692308).rgb + texture(uTex, vUv - uDir * 3.2307692308).rgb) * 0.0702702703;
  o = vec4(s, 1.0);
}`,Se=`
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
}`,K=class{constructor(e,t){this.gl=e;this.fs=t;this.w=0;this.h=0;this.bright=new S(e,L,we,"bright"),this.blur=new S(e,L,ge,"blur"),this.fin=new S(e,L,Se,"final")}resize(e,t){this.b0?.dispose(),this.b1?.dispose(),this.w=Math.max(8,Math.floor(e/4)),this.h=Math.max(8,Math.floor(t/4));let i={internal:this.gl.RGBA16F,filter:this.gl.LINEAR};this.b0=new T(this.gl,this.w,this.h,i),this.b1=new T(this.gl,this.w,this.h,i)}run(e,t,i,s,o,r,n,a=.35){let c=this.gl;this.b0.bind(),this.bright.use().tex("uScene",e).f("uTexel",1/t,1/i).f("uThresh",1.15),this.fs.draw();for(let h=0;h<2;h++)this.b1.bind(),this.blur.use().tex("uTex",this.b0.tex[0]).f("uDir",1/this.w*(1+h),0),this.fs.draw(),this.b0.bind(),this.blur.use().tex("uTex",this.b1.tex[0]).f("uDir",0,1/this.h*(1+h)),this.fs.draw();c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,r,n),this.fin.use().tex("uScene",e).tex("uBloom",this.b0.tex[0]).f("uExposure",s.exposure).f("uSat",s.saturation).f("uBloomK",a).f("uTime",o).f("uVig",.2).f("uGrade",s.grade[0],s.grade[1],s.grade[2]),this.fs.draw()}};function _(l){let e=l>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var R=(l,e,t)=>l<e?e:l>t?t:l,d=(l,e,t)=>l+(e-l)*t,O=(l,e,t)=>{let i=R((t-l)/(e-l),0,1);return i*i*(3-2*i)},g=Math.PI*2;function ve(l){for(;l>Math.PI;)l-=g;for(;l<-Math.PI;)l+=g;return l}var W=class{constructor(e){let t=_(e);this.t=new Float32Array(256);for(let i=0;i<256;i++)this.t[i]=t()*2-1}at(e){let t=Math.floor(e),i=e-t,s=i*i*i*(i*(i*6-15)+10),o=this.t[t&255],r=this.t[t+1&255];return o+(r-o)*s}fbm(e){return this.at(e)*.62+this.at(e*2.13+17.3)*.28+this.at(e*4.37+41.1)*.1}};var Re=`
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
}`,Ee=`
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
}`,y=(l,e,t)=>[Math.pow(l,2.2),Math.pow(e,2.2),Math.pow(t,2.2)],J=[{base:y(.93,.92,.88),p1:y(.88,.3,.1),p2:y(.1,.1,.1),fin:y(.95,.88,.8),amt1:.55,amt2:0,tancho:0},{base:y(.92,.91,.86),p1:y(.9,.38,.12),p2:y(.06,.06,.07),fin:y(.9,.86,.8),amt1:.45,amt2:.45,tancho:0},{base:y(.86,.62,.2),p1:y(.94,.76,.34),p2:y(.1,.1,.1),fin:y(.95,.78,.45),amt1:.5,amt2:0,tancho:0},{base:y(.92,.45,.14),p1:y(.96,.62,.26),p2:y(.1,.1,.1),fin:y(.96,.62,.34),amt1:.5,amt2:0,tancho:0},{base:y(.5,.4,.2),p1:y(.66,.54,.26),p2:y(.1,.1,.1),fin:y(.66,.56,.34),amt1:.5,amt2:0,tancho:0},{base:y(.94,.93,.9),p1:y(.88,.22,.12),p2:y(.1,.1,.1),fin:y(.96,.92,.88),amt1:0,amt2:0,tancho:1},{base:y(.95,.86,.6),p1:y(.96,.62,.26),p2:y(.1,.1,.1),fin:y(.96,.9,.7),amt1:.3,amt2:0,tancho:0}];function se(l,e){let t=new Float32Array((l+1)*(e+1)*2),i=0;for(let o=0;o<=e;o++)for(let r=0;r<=l;r++)t[i++]=r/l,t[i++]=o/e*2-1;let s=[];for(let o=0;o<e;o++)for(let r=0;r<l;r++){let n=o*(l+1)+r,a=n+1,c=n+l+1,h=c+1;s.push(n,a,c,a,h,c)}return{g:t,idx:new Uint16Array(s)}}var Q=class{constructor(e,t,i=77){this.gl=e;this.fish=[];this.halfW=1.78;this.halfH=1;this.time=0;this.regionX=1;this.regionY=1;this.placed=!1;this.prog=new S(e,Re,Ee,"fish");let s=se(30,8),o=se(12,10),r=se(8,6);this.body=new C(e,[{loc:0,size:2,data:s.g}],s.idx),this.tail=new C(e,[{loc:0,size:2,data:o.g}],o.idx),this.fin=new C(e,[{loc:0,size:2,data:r.g}],r.idx),this.rng=_(i),this.spawn(t)}spawn(e){let t=this.rng;this.fish=[];let i=0;for(let s=0;s<e;s++){let o=J[Math.floor(t()*J.length*.999)],r=d(.2,.34,Math.pow(t(),.8)),n=s>0&&t()<.3;n||i++;let a=!n,c={x:(t()*2-1)*1.5,y:(t()*2-1)*.9,th:t()*g,speed:.1,tSpeed:.1,wx:0,wy:0,wpT:0,panic:0,phase:t()*g,finPh:t()*g,turn:0,kappa:0,L:r,wid:d(.85,1.12,t()),amp0:d(.8,1.2,t()),type:o,seed:t()*10,nz:new W(1e3+s*7),nz2:new W(2e3+s*13),t:t()*100,group:i,leader:a,dx:(t()-.5)*.5,dy:(t()-.5)*.5,rank:t()};this.fish.push(c)}for(let s of this.fish)if(!s.leader){let o=this.leaderOf(s);s.x=o.x+s.dx,s.y=o.y+s.dy,s.th=o.th+(this.rng()-.5)*.6}this.fish.sort((s,o)=>s.rank-o.rank)}leaderOf(e){let t=this.fish.find(i=>i.group===e.group&&i.leader);return t||(e.leader=!0,e)}setBounds(e,t){if(this.halfW=e,this.halfH=t,this.regionX=e*1.02,this.regionY=t*.96,!this.placed){this.placed=!0;let i=this.rng;for(let s of this.fish)s.leader&&(s.x=(i()*2-1)*this.regionX*.9,s.y=(i()*2-1)*this.regionY*.9);for(let s of this.fish)if(!s.leader){let o=this.leaderOf(s);s.x=o.x+s.dx,s.y=o.y+s.dy}}for(let i of this.fish)this.pickWaypoint(i,!0)}setCount(e){if(e===this.fish.length)return;if(e<this.fish.length){this.fish.length=e;return}let t=this.rng,i=e-this.fish.length,s=this.fish.reduce((o,r)=>Math.max(o,r.group),0);for(let o=0;o<i;o++){let r=J[Math.floor(t()*J.length*.999)],n=t()<.5?-1:1,a={x:n*(this.regionX+.3),y:(t()*2-1)*this.regionY*.8,th:n<0?0:Math.PI,speed:.15,tSpeed:.15,wx:0,wy:0,wpT:0,panic:0,phase:t()*g,finPh:t()*g,turn:0,kappa:0,L:d(.2,.34,Math.pow(t(),.8)),wid:d(.85,1.12,t()),amp0:d(.8,1.2,t()),type:r,seed:t()*10,nz:new W(5e3+this.fish.length*7),nz2:new W(6e3+this.fish.length*13),t:t()*100,group:s+1+o,leader:!0,dx:0,dy:0,rank:t()};this.pickWaypoint(a,!0),this.fish.push(a)}this.fish.sort((o,r)=>o.rank-r.rank)}pickWaypoint(e,t=!1){let i=this.rng,s=this.regionX,o=this.regionY,r=e.leader?null:this.fish.find(a=>a.group===e.group&&a.leader)??null;if(!e.leader&&!r&&(e.leader=!0),r){e.wx=r.wx+e.dx,e.wy=r.wy+e.dy,e.wpT=4+i()*6,e.dx=(i()-.5)*.55,e.dy=(i()-.5)*.55;return}let n=null;for(let a=0;a<14;a++){let c,h;if(t||a>9)c=(i()*2-1)*s,h=(i()*2-1)*o;else{let u=.5+i()*1.3,f=e.th+(i()-.5)*2.4;c=e.x+Math.cos(f)*u,h=e.y+Math.sin(f)*u}if(c*c/(s*s)+h*h/(o*o)>=.92)continue;let x=9;for(let u of this.fish)u!==e&&(x=Math.min(x,Math.hypot(u.x-c,u.y-h),Math.hypot(u.wx-c,u.wy-h)));(!n||x>n.s)&&(n={x:c,y:h,s:x})}if(n){e.wx=n.x,e.wy=n.y,e.wpT=7+i()*14;return}e.wx=(i()-.5)*s,e.wy=(i()-.5)*o,e.wpT=8}scare(e,t,i=.95){for(let s of this.fish){let o=s.x-e,r=s.y-t,n=Math.hypot(o,r);if(n<i){let a=1-n/i;s.panic=Math.max(s.panic,.55+.45*a),s.th=s.th,s.wx=s.x+o/(n+.001)*(1.1+this.rng()*.8)+(this.rng()-.5)*.4,s.wy=s.y+r/(n+.001)*(1.1+this.rng()*.8)+(this.rng()-.5)*.4,s.wpT=3.5+this.rng()*2}}}update(e){this.time+=e;let t=[],i=this.regionX,s=this.regionY;for(let o of this.fish){o.t+=e;let r=o.panic;o.panic=Math.max(0,o.panic-e/2.6),o.wpT-=e;let n=Math.hypot(o.wx-o.x,o.wy-o.y);(o.wpT<=0||n<.12)&&this.pickWaypoint(o);let a=Math.atan2(o.wy-o.y,o.wx-o.x)+o.nz.fbm(o.t*.23)*.7,c=0,h=0;for(let P of this.fish){if(P===o)continue;let V=o.x-P.x,re=o.y-P.y,I=Math.hypot(V,re),ne=.26+.7*(o.L+P.L)*.5;if(I<ne&&I>1e-4){let q=1-I/ne;c+=V/I*q*q,h+=re/I*q*q}}let x=Math.abs(o.x)/(i*1.12),u=Math.abs(o.y)/(s*1.1),f=Math.max(x,u),v=0;f>.92&&(v=R((f-.92)/.2,0,1));let b=Math.cos(a),m=Math.sin(a);if(b+=c*1.6,m+=h*1.6,v>0){let P=Math.atan2(-o.y*.8,-o.x);b=b*(1-v)+Math.cos(P)*v*1.5,m=m*(1-v)+Math.sin(P)*v*1.5}o.panic>.02&&r>0&&(b=Math.cos(Math.atan2(o.wy-o.y,o.wx-o.x)),m=Math.sin(Math.atan2(o.wy-o.y,o.wx-o.x)));let w=Math.atan2(m,b),M=ve(w-o.th),p=d(1.25,7.5,R(o.panic*1.4,0,1))*(.55+.45*R(o.speed/.12,0,1)),E=R(M*d(1.6,6,o.panic),-p,p);o.turn+=(E-o.turn)*(1-Math.exp(-e*d(2.2,9,o.panic))),o.th+=o.turn*e;let F=.5+.5*o.nz2.fbm(o.t*.11+3),A=d(.045,.19,F*F*1.2+.1)*(1-.35*R(Math.abs(M)/1.2,0,1));if(!o.leader){let P=this.leaderOf(o),V=Math.hypot(P.x-o.x,P.y-o.y);A=d(P.speed,A,.3)*(.85+.35*R(V/.8,0,1))}A=Math.max(A,.04),o.tSpeed=d(A,.95+.4*o.panic,R(o.panic*1.5,0,1));let G=o.tSpeed>o.speed?o.panic>.3?6.5:1.1:1;o.speed+=(o.tSpeed-o.speed)*(1-Math.exp(-e*G)),o.x+=Math.cos(o.th)*o.speed*e,o.y+=Math.sin(o.th)*o.speed*e;let z=.75+3.4*R(o.speed/.45,0,1.7)+0;o.phase+=e*g*z,o.finPh+=e*g*(.9+.9*R(o.speed/.3,0,1.4));let ye=R(o.turn/Math.max(o.speed,.06),-3.2,3.2);o.kappa+=(ye-o.kappa)*(1-Math.exp(-e*4)),r<.3&&o.panic>.5&&t.push({x:o.x,y:o.y,k:o.panic})}return t}setUniforms(e,t,i,s,o,r,n){let a=this.prog,c=R(e.speed/.5,0,1.6),h=(.03+.085*Math.min(c,1))*e.amp0,x=R(e.kappa*.5*e.L,-.3,.3);a.f("uPos",e.x,e.y).f("uHead",e.th).f("uL",e.L).f("uPhase",e.phase).f("uAmp",h).f("uBend",x).f("uFinPh",e.finPh).f("uWid",e.wid).f("uHalf",this.halfW,this.halfH).f("uCamH",t).f("uDepth",i).i("uMode",s).f("uShadowOff",o[0],o[1]),r&&a.f("uDyn",r[0],r[1],r[2],r[3]);let u=e.type;a.f("uBase",u.base[0],u.base[1],u.base[2]).f("uP1",u.p1[0],u.p1[1],u.p1[2]).f("uP2",u.p2[0],u.p2[1],u.p2[2]).f("uFinCol",u.fin[0],u.fin[1],u.fin[2]).f("uPat",e.seed,u.amt1,u.amt2,u.tancho).f("uSunW",n.sunW[0],n.sunW[1],n.sunW[2]).f("uSunCol",n.sunCol[0],n.sunCol[1],n.sunCol[2]).f("uSkyAmb",n.skyAmb[0],n.skyAmb[1],n.skyAmb[2])}drawParts(e,t){let i=this.prog;if(!t){for(let s of[-1,1])i.i("uPart",3).f("uSide",s),this.fin.draw();for(let s of[-1,1])i.i("uPart",2).f("uSide",s),this.fin.draw();i.i("uPart",1),this.tail.draw()}i.i("uPart",0),this.body.draw(),t&&(i.i("uPart",1),this.tail.draw())}drawLayer(e,t,i){let s=this.gl;s.enable(s.BLEND),s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA),this.prog.use();for(let o of this.fish)this.setUniforms(o,e,t,0,[0,0],null,i),this.prog.f("uL",o.L),this.drawParts(o,!1);s.disable(s.BLEND)}drawShadows(e,t,i){let s=this.gl;s.enable(s.BLEND),s.blendEquation(s.MAX),s.blendFunc(s.ONE,s.ONE),s.colorMask(!1,!0,!1,!1),this.prog.use();let o=[-t[0]*.17,-t[1]*.17];for(let r of this.fish)this.setUniforms(r,i,0,1,o,e,{sunW:[0,0,1],sunCol:[0,0,0],skyAmb:[0,0,0]}),this.drawParts(r,!0);s.colorMask(!0,!0,!0,!0),s.blendEquation(s.FUNC_ADD),s.disable(s.BLEND)}};var xe=`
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
`,Ae=`
layout(location = 0) in vec2 aC;
layout(location = 1) in vec4 iA;   // x, y, R, rot
layout(location = 2) in vec4 iB;   // seed, tint, curl, z
${xe}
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
}`,Te=`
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
}`,Me=`
layout(location = 0) in vec2 aG;
layout(location = 1) in vec4 a0;   // cx, cy, angle, length
layout(location = 2) in vec4 a1;   // halfwidth, lift, layer, kind (0 petal, 1 stamen, 2 pod)
layout(location = 3) in vec4 a2;   // seed, tint, leanx, leany
layout(location = 4) in vec4 a3;   // z0, flower seed, open, scale
${xe}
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
}`,Fe=`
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
}`,ke=`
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
}`,Le=`
in vec2 vG; in vec3 vC;
out vec4 o;
void main(){
  float u = vG.x, v = vG.y;
  float a = smoothstep(1.0, 0.7, abs(v)) * 0.96;
  vec3 col = mix(vC * 0.55, vC * 1.05 + vec3(0.01, 0.01, 0.0), smoothstep(0.0, 1.0, u));
  col *= 1.0 + 0.22 * smoothstep(0.4, 0.0, abs(v));
  o = vec4(col * a, a);
}`;function De(l,e,t){let i=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]);return new C(l,[{loc:0,size:2,data:i},{loc:1,size:4,data:e,divisor:1},{loc:2,size:4,data:t,divisor:1}])}function be(l,e){let t=new Float32Array((l+1)*(e+1)*2),i=0;for(let o=0;o<=e;o++)for(let r=0;r<=l;r++)t[i++]=r/l,t[i++]=o/e*2-1;let s=[];for(let o=0;o<e;o++)for(let r=0;r<l;r++){let n=o*(l+1)+r,a=n+1,c=n+l+1,h=c+1;s.push(n,a,c,a,h,c)}return{g:t,idx:new Uint16Array(s)}}var ee=class{constructor(e){this.gl=e;this.padMesh=null;this.petalLayers=[];this.weedMesh=null;this.weedCount=0;this.padCount=0;this.petalCount=0;this.pads=[];this.padProg=new S(e,Ae,Te,"pad"),this.petalProg=new S(e,Me,Fe,"petal"),this.weedProg=new S(e,ke,Le,"weed"),this.petalGrid=be(9,8),this.weedGrid=be(10,2)}layout(e,t,i,s){this.layoutSurface(e,t),this.layoutWeeds(e,t,i,s)}layoutSurface(e,t){let i=_(2024),s=[],o=[{x:-.9,y:.68,n:4,f:"open"},{x:.94,y:.52,n:3,f:"half"},{x:.66,y:-.9,n:4,f:"open"},{x:-.7,y:-.94,n:3,f:"bud"},{x:-1.04,y:-.18,n:1,f:""},{x:.2,y:1.04,n:1,f:""},{x:1.04,y:-.36,n:1,f:""}],r=[],n=0;for(let u of o){let f=u.x*e,v=u.y*t,b=[];for(let m=0,w=0;m<u.n&&w<200;w++){let M=m===0?d(.19,.26,i()):d(.11,.22,i()),p=i()*g,E=(m===0?0:.26+i()*.3)*(.8+.3*i()),F=f+Math.cos(p)*E,k=v+Math.sin(p)*E*.9,A=!0;for(let z of b)if(Math.hypot(z.x-F,z.y-k)<(z.R+M)*.8){A=!1;break}if(Math.abs(F)<e*.62&&Math.abs(k)<t*.62&&(A=!1),!A)continue;let G={x:F,y:k,R:M,rot:i()*g,seed:i(),tint:i(),curl:d(.1,.3,i()),z:.01+.004*(n++%3)};b.push(G),m++}if(s.push(...b),u.f){let m=null;for(let w=0;w<70;w++){let M=i()*g,p=.1+i()*.42,E=f+Math.cos(M)*p,F=v+Math.sin(M)*p;if(Math.abs(E)<e*.6&&Math.abs(F)<t*.6||Math.abs(E)>e*.84||Math.abs(F)>t*.84)continue;let k=9;for(let A of b)k=Math.min(k,Math.hypot(A.x-E,A.y-F)/A.R);(!m||k>m.s)&&(m={x:E,y:F,s:k})}if(m&&r.push({x:m.x,y:m.y,R:u.f==="bud"?.085:d(.155,.185,i()),kind:u.f,seed:i()}),u.f==="half"||u.f==="open"){let w=i()*g;m&&r.push({x:m.x+Math.cos(w)*.28,y:m.y+Math.sin(w)*.24,R:.07,kind:"bud",seed:i()})}}}this.pads=s,this.padCount=s.length;let a=new Float32Array(s.length*4),c=new Float32Array(s.length*4);s.forEach((u,f)=>{a.set([u.x,u.y,u.R,u.rot],f*4),c.set([u.seed,u.tint,u.curl,u.z],f*4)}),this.padMesh?.dispose(),this.padMesh=De(this.gl,a,c);let h=[];for(let u of r)this.buildFlower(h,u,_(Math.floor(u.seed*1e6)+5));this.petalCount=h.length;for(let u of this.petalLayers)u.mesh.dispose();this.petalLayers=[];let x=this.gl;for(let u=0;u<=6;u++){let f=h.filter(p=>p.layer===u);if(!f.length)continue;let v=new Float32Array(f.length*4),b=new Float32Array(f.length*4),m=new Float32Array(f.length*4),w=new Float32Array(f.length*4);f.forEach((p,E)=>{v.set([p.cx,p.cy,p.ang,p.len],E*4),b.set([p.wid,p.lift,p.layer,p.kind],E*4),m.set([p.seed,p.tint,p.lx,p.ly],E*4),w.set([p.z0,p.fs,p.open,p.sc],E*4)});let M=new C(x,[{loc:0,size:2,data:this.petalGrid.g},{loc:1,size:4,data:v,divisor:1},{loc:2,size:4,data:b,divisor:1},{loc:3,size:4,data:m,divisor:1},{loc:4,size:4,data:w,divisor:1}],this.petalGrid.idx);this.petalLayers.push({mesh:M,count:f.length})}}buildFlower(e,t,i){let s=t.R,o=t.kind,r=.03,n=t.seed,a=o==="bud"?[(i()-.5)*.7,(i()-.5)*.7]:[(i()-.5)*.1,(i()-.5)*.1],c=i()*g,h=o==="bud"?.95:.8+.2*i(),x;if(o==="open"?x=[{n:10,len:1,wid:.27,lift:.18,z:0},{n:9,len:.93,wid:.26,lift:.34,z:.008},{n:8,len:.82,wid:.24,lift:.56,z:.016},{n:7,len:.68,wid:.21,lift:.84,z:.024},{n:5,len:.5,wid:.17,lift:1.1,z:.032}]:o==="half"?x=[{n:9,len:.96,wid:.28,lift:.5,z:0},{n:8,len:.88,wid:.26,lift:.68,z:.008},{n:7,len:.76,wid:.23,lift:.88,z:.016},{n:6,len:.62,wid:.2,lift:1.08,z:.024},{n:5,len:.48,wid:.17,lift:1.24,z:.032}]:x=[{n:6,len:1,wid:.34,lift:1.1,z:0},{n:5,len:.86,wid:.3,lift:1.28,z:.01},{n:4,len:.62,wid:.24,lift:1.42,z:.02}],x.forEach((u,f)=>{let v=f%2*(g/u.n)*.5+i()*.2;for(let b=0;b<u.n;b++){let m=c+v+b/u.n*g+(i()-.5)*(g/u.n)*.28,w=s*u.len*d(.9,1.08,i());e.push({cx:t.x,cy:t.y,ang:m,len:w,wid:s*u.wid*d(.9,1.1,i())*(o==="bud"?.9:1),lift:u.lift+(i()-.5)*.14,layer:f,kind:0,seed:i(),tint:R(h*d(.75,1,i())*(1-.1*f),0,1),lx:a[0],ly:a[1],z0:r+u.z*s,fs:n,open:1,sc:s})}}),o!=="bud"){let u=r+.1*s;for(let f=0;f<34;f++){let v=c+f/34*g+(i()-.5)*.2,b=.09*s;e.push({cx:t.x+Math.cos(v)*b,cy:t.y+Math.sin(v)*b,ang:v,len:.34*s*d(.8,1.1,i()),wid:.02*s,lift:1.2+(i()-.5)*.3,layer:5,kind:1,seed:i(),tint:0,lx:a[0],ly:a[1],z0:u,fs:n,open:1,sc:s})}e.push({cx:t.x,cy:t.y,ang:0,len:.15*s,wid:0,lift:0,layer:6,kind:2,seed:i(),tint:0,lx:a[0],ly:a[1],z0:u,fs:n,open:1,sc:s})}}layoutWeeds(e,t,i,s){let o=_(99),r=[],n=e+.25,a=t+.25,c=Math.round(R(n*a*3,10,34));for(let v=0;v<3e3&&r.length<c;v++){let b=(o()*2-1)*n,m=(o()*2-1)*a,w=i.sample(b,m);if(w[0]>.34||w[0]<.01||w[1]>.1||w[3]>.5)continue;let M=!0;for(let p of r)if(Math.hypot(p.x-b,p.y-m)<.46){M=!1;break}M&&r.push({x:b,y:m})}let h=[],x=[],u=[],f=[[.045,.16,.06],[.08,.2,.06],[.04,.14,.08],[.1,.22,.07],[.06,.17,.07]];for(let v of r){let b=12+Math.floor(o()*16),m=o()*g,w=Math.floor(o()*f.length);for(let M=0;M<b;M++){let p=.035*Math.sqrt(o()),E=o()*g,F=o()<.7?m+(o()+o()+o()-1.5)*1.5:o()*g;h.push(v.x+Math.cos(E)*p,v.y+Math.sin(E)*p,F,d(.22,.62,Math.pow(o(),1.3))),x.push(d(.01,.021,o()),o()*6.28,(o()-.5)*1.1,0);let k=f[(w+(o()<.25?1:0))%f.length],A=d(.85,1.2,o());u.push(k[0]*A,k[1]*A,k[2]*A,1)}}this.weedCount=h.length/4,this.weedMesh?.dispose(),this.weedMesh=new C(this.gl,[{loc:0,size:2,data:this.weedGrid.g},{loc:1,size:4,data:new Float32Array(h),divisor:1},{loc:2,size:4,data:new Float32Array(x),divisor:1},{loc:3,size:4,data:new Float32Array(u),divisor:1}],this.weedGrid.idx)}common(e,t,i){let s=t.env;e.f("uHalf",t.halfW,t.halfH).f("uCamH",t.camH).f("uTime",t.time).f("uWind",s.wind).f("uDom",t.domMin[0],t.domMin[1],t.domSize[0],t.domSize[1]).f("uDyn",t.dyn[0],t.dyn[1],t.dyn[2],t.dyn[3]).i("uMode",i).f("uLxy",s.sun[0]/s.sun[2],s.sun[1]/s.sun[2]).tex("uD1",t.d1).f("uSun",s.sun[0],s.sun[1],s.sun[2]).f("uSunCol",s.sunCol[0],s.sunCol[1],s.sunCol[2]).f("uSkyAmb",s.skyAmb[0],s.skyAmb[1],s.skyAmb[2]).f("uSkyZen",s.skyZen[0],s.skyZen[1],s.skyZen[2]).f("uWet",s.wet).f("uFade",t.fade)}drawFootprints(e){let t=this.gl;if(t.enable(t.BLEND),t.blendEquation(t.MAX),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!1,!1,!1),this.padMesh&&(this.common(this.padProg.use(),e,1),this.padMesh.draw(t.TRIANGLES,this.padCount)),this.petalLayers.length){this.common(this.petalProg.use(),e,1);for(let i of this.petalLayers)i.mesh.draw(t.TRIANGLES,i.count)}t.colorMask(!0,!0,!0,!0),t.blendEquation(t.FUNC_ADD),t.disable(t.BLEND)}drawSurface(e){let t=this.gl;t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA),this.padMesh&&(this.common(this.padProg.use(),e,0),this.padMesh.draw(t.TRIANGLES,this.padCount));for(let i of this.petalLayers)this.common(this.petalProg.use(),e,2),i.mesh.draw(t.TRIANGLES,i.count),this.common(this.petalProg.use(),e,0),i.mesh.draw(t.TRIANGLES,i.count);t.disable(t.BLEND)}drawWeeds(e){let t=this.gl;this.weedMesh&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.weedProg.use().f("uTime",e.time).f("uWind",e.env.wind).f("uDyn",e.dyn[0],e.dyn[1],e.dyn[2],e.dyn[3]).f("uDom",e.domMin[0],e.domMin[1],e.domSize[0],e.domSize[1]).tex("uD1",e.d1),this.weedMesh.draw(t.TRIANGLES,this.weedCount),t.disable(t.BLEND))}};var H=(l,e,t)=>[d(l[0],e[0],t),d(l[1],e[1],t),d(l[2],e[2],t)];var te=class{constructor(){this.mode="auto";this.w=0;this.target=0;this.t=0;this.rng=_(1234);this.seg=[];this.segIdx=0;this.segT=0;this.rainStrength=1;this.fixed=null;this.buildCycle(!0)}buildCycle(e=!1){let t=this.rng;this.seg=[{name:"sun",dur:e?200+t()*80:240+t()*180},{name:"toRain",dur:45+t()*25},{name:"rain",dur:110+t()*80},{name:"toSun",dur:55+t()*35}],this.segIdx=0,this.segT=0}setMode(e){this.mode=e}force(e){this.w=e,this.target=e}update(e){if(this.t+=e,this.fixed!==null){this.w=this.fixed,this.target=this.fixed;return}if(this.mode==="auto"){this.segT+=e;let t=this.seg[this.segIdx];for(;this.segT>=t.dur;)this.segT-=t.dur,this.segIdx++,this.segIdx>=this.seg.length&&this.buildCycle(),t=this.seg[this.segIdx];let i=this.segT/t.dur,s=i*i*(3-2*i);t.name==="sun"?this.w=0:t.name==="rain"?this.w=1:t.name==="toRain"?this.w=s:this.w=1-s,this.target=this.w}else{this.target=this.mode==="rain"?1:0;let t=1-Math.exp(-e/7);this.w+=(this.target-this.w)*t}}compute(e){let t=this.w,i=O(0,.55,t),s=O(.22,1,t)*this.rainStrength,o=2.45+.16*Math.sin(e/57),r=.76+.02*Math.sin(e/83+1),n=Math.sqrt(1-r*r),a=[Math.cos(o)*n,Math.sin(o)*n,r],c=n/1.333,h=Math.sqrt(1-c*c),x=[Math.cos(o)*c,Math.sin(o)*c,h],u=[1.85,1.62,1.28],f=[.22,.24,.25],v=[.26,.35,.48],b=[.2,.25,.27],m=[.1,.27,.62],w=[.21,.25,.28],M=[.58,.74,.93],p=[.36,.41,.43],E=[.04,.62,.52],F=[.05,.26,.22],k=[.95,.46,.52],A=[1.25,.4,.42],G=[1.02,1,.97],z=[.96,1,1];return{time:e,w:t,rain:s,sun:a,sunW:x,sunCol:H(u,f,i),skyAmb:H(v,b,i),skyZen:H(m,w,i),skyHor:H(M,p,i),scatter:H(E,F,i),sigma:H(k,A,i),fogCol:[.095,.15,.15],fog:.2*O(.1,1,t),caustic:d(1,.06,O(.05,.75,t)),cloud:d(.18,1,i),cloudBright:d(.95,.34,i),wind:d(1,2.2,i),ambAmp:d(1,1.9,i),rough:d(.16,.3,i),specI:d(.3,.05,i),wet:s,exposure:d(1,1.16,i),saturation:d(1.08,.88,i),grade:H(G,z,i),rainRate:520*s,lightK:d(1,.38,i)}}};var B=new URLSearchParams(location.search),N=B.has("test"),Pe=()=>({weather:"auto",rainAmount:1,fishCount:15,renderScale:1,fpsCap:60,interactive:!0,ripple:1,bloom:.35}),oe=class{constructor(e){this.canvas=e;this.weather=new te;this.settings=Pe();this.halfW=1.78;this.halfH=1;this.camH=4;this.time=0;this.fade=0;this.W=0;this.H=0;this.simAcc=0;this.laidOut=!1;this.ready=!1;this.pointer={x:0,y:0,px:0,py:0,has:!1,moved:!1};this.hostPaused=!1;this.last=0;this.acc=0;this.slowT=0;this.slowN=0;let t=e.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:N});if(!t)throw new Error("WebGL2 not available");if(!t.getExtension("EXT_color_buffer_float"))throw new Error("EXT_color_buffer_float missing");if(t.getExtension("EXT_color_buffer_half_float"),t.getExtension("OES_texture_float_linear"),this.gl=t,this.fs=new j(t),this.post=new K(t,this.fs),this.water=new Y(t,this.fs),this.bedRes=Number(B.get("bed")||(N?1024:2048)),this.dxTarget=Number(B.get("dx")||(N?.011:.0085)),this.bed=new $(t,this.fs,this.bedRes),this.fish=new Q(t,Number(B.get("fish")||15)),this.plants=new ee(t),this.resize(e.clientWidth||1280,e.clientHeight||720,1),N){for(;!this.bed.bakeStep(1););this.ready=!0,this.fade=1}window.addEventListener("mousemove",i=>this.onMove(i)),window.addEventListener("mousedown",i=>this.onDown(i)),window.addEventListener("pointerdown",i=>{i.pointerType==="touch"&&this.onDown(i)})}resize(e,t,i){let s=this.gl,o=this.settings.renderScale,r=Math.max(64,Math.round(e*i*o)),n=Math.max(64,Math.round(t*i*o));N&&B.has("w")&&(r=Number(B.get("w")),n=Number(B.get("h")));let a=32e5;if(r*n>a){let m=Math.sqrt(a/(r*n));r=Math.round(r*m),n=Math.round(n*m)}this.W=r,this.H=n,this.canvas.width=r,this.canvas.height=n;let c=r/n;c>=1?(this.halfH=1,this.halfW=c):(this.halfW=1,this.halfH=1/c),this.sim?.dispose(),this.sim=new Z(s,this.fs,this.halfW,this.halfH,this.dxTarget,.3),this.dyn?.occ.dispose(),this.dyn?.weed.dispose();let h=.75,x=[-this.halfW-h,-this.halfH-h,2*(this.halfW+h),2*(this.halfH+h)],u=Math.min(420,n/(2*this.halfH)*.75),f=Math.ceil(x[2]*u),v=Math.ceil(x[3]*u),b={internal:s.RGBA8,type:s.UNSIGNED_BYTE,filter:s.LINEAR,mips:!0};this.dyn={rect:x,res:u,occ:new T(s,f,v,b),weed:new T(s,f,v,b)},this.fishRT?.dispose(),this.fishRT=new T(s,Math.round(r*.85),Math.round(n*.85),{internal:s.RGBA8,type:s.UNSIGNED_BYTE,filter:s.LINEAR,depth:!0}),this.scene?.dispose(),this.scene=new X(s,r,n,r*n>26e5?2:4),this.post.resize(r,n),this.fish.setBounds(this.halfW,this.halfH),this.laidOut=!1,this.ensureLayout()}ensureLayout(){this.laidOut||!this.bed.done||(this.plants.layout(this.halfW,this.halfH,this.bed,this.dyn.rect),this.laidOut=!0)}toWorld(e){let t=this.canvas.getBoundingClientRect(),i=(e.clientX-t.left)/t.width,s=(e.clientY-t.top)/t.height;return[(i*2-1)*this.halfW,(1-s*2)*this.halfH]}onMove(e){if(!this.settings.interactive)return;let[t,i]=this.toWorld(e);this.pointer.x=t,this.pointer.y=i,this.pointer.has||(this.pointer.px=t,this.pointer.py=i,this.pointer.has=!0),this.pointer.moved=!0}onDown(e){if(!this.settings.interactive)return;let[t,i]=this.toWorld(e);this.click(t,i)}hostPointer(e,t){this.settings.interactive&&this.pointerAt(e,t)}hostClick(e,t){this.settings.interactive&&this.click((e*2-1)*this.halfW,(1-t*2)*this.halfH)}click(e,t){this.sim.addClick(e,t,.0055*this.settings.ripple,.085),this.fish.scare(e,t)}pointerAt(e,t){let i=(e*2-1)*this.halfW,s=(1-t*2)*this.halfH;this.pointer.has||(this.pointer.px=i,this.pointer.py=s,this.pointer.has=!0),this.pointer.x=i,this.pointer.y=s,this.pointer.moved=!0}clickAt(e,t){this.click((e*2-1)*this.halfW,(1-t*2)*this.halfH)}step(e){let t=R(e,0,.1);this.time+=t,this.weather.rainStrength=this.settings.rainAmount,this.weather.setMode(this.settings.weather),this.weather.update(t);let i=this.env=this.weather.compute(this.time),s=this.pointer;if(s.has&&s.moved){let n=s.x-s.px,a=s.y-s.py,h=Math.hypot(n,a)/Math.max(t,.001),x=R(h*.012,0,.05)*this.settings.ripple;x>8e-4&&this.sim.setMouse(s.px,s.py,s.x,s.y,x),s.px=s.x,s.py=s.y,s.moved=!1}let o=this.fish.update(t);for(let n of o)this.sim.addClick(n.x,n.y,.0016*n.k*this.settings.ripple,.06);this.sim.rainRate=i.rainRate,this.simAcc+=t;let r=0;for(;this.simAcc>=this.sim.dt&&r<4;)this.sim.advance(),this.simAcc-=this.sim.dt,r++;this.simAcc>this.sim.dt*4&&(this.simAcc=0)}advanceSim(e,t=1/60){let i=Math.max(1,Math.round(e/t));for(let s=0;s<i;s++)this.step(t)}render(){let e=this.gl;if(!this.bed.done)return;let t=this.env??this.weather.compute(this.time);this.sim.update(),this.ensureLayout();let i=[t.sunW[0]/t.sunW[2],t.sunW[1]/t.sunW[2]],s={halfW:this.halfW,halfH:this.halfH,camH:this.camH,time:this.time,domMin:this.sim.domMin,domSize:this.sim.domSize,d1:this.sim.d1.tex[0],dyn:this.dyn.rect,env:t,fade:this.fade};e.disable(e.BLEND),e.clearColor(0,0,0,0),this.dyn.occ.bind(),e.clear(e.COLOR_BUFFER_BIT),this.plants.drawFootprints(s),this.fish.drawShadows(this.dyn.rect,i,this.camH),this.dyn.occ.genMips(),this.dyn.weed.bind(),e.clear(e.COLOR_BUFFER_BIT),this.plants.drawWeeds(s),this.dyn.weed.genMips(),this.fishRT.bind(),e.clear(e.COLOR_BUFFER_BIT),this.fish.drawLayer(this.camH,this.water.fishDepth,t),this.scene.bind(),e.disable(e.DEPTH_TEST),this.water.draw({halfW:this.halfW,halfH:this.halfH,camH:this.camH,time:this.time,fade:this.fade,sim:this.sim,bed:this.bed,dyn:this.dyn,fish:this.fishRT.tex[0],env:t}),this.plants.drawSurface(s),this.scene.blit(),this.post.run(this.scene.resolve.tex[0],this.W,this.H,t,this.time,this.W,this.H,this.settings.bloom)}applyScale(e){this.settings.renderScale=e,this.resize(this.canvas.clientWidth||window.innerWidth,this.canvas.clientHeight||window.innerHeight,Math.min(window.devicePixelRatio||1,2))}start(){let e=t=>{if(requestAnimationFrame(e),document.hidden||this.hostPaused){this.last=t;return}if(!this.bed.done){this.bed.bakeStep(1),this.last=t,this.bed.done&&(this.ready=!0);return}let i=(t-this.last)/1e3;this.last=t;let s=this.settings.fpsCap;if(this.acc+=i,s>0&&this.acc<1/s-.002)return;let o=this.acc;this.acc=0,o>.055?(this.slowT+=o,this.slowN++):(this.slowT=Math.max(0,this.slowT-o*2),this.slowN=0),this.slowT>3&&this.settings.renderScale>.5&&(this.slowT=0,this.applyScale(Math.max(.5,this.settings.renderScale-.1))),this.fade=Math.min(1,this.fade+o/2.5),this.step(o),this.render()};requestAnimationFrame(t=>{this.last=t,e(t)})}};function Ce(l){let e=l.settings,t=["auto","sunny","rain"],i=[.6,.8,1],s=(r,n)=>{switch(r){case"weather":e.weather=t[Math.max(0,Math.min(2,Number(n)|0))];break;case"rainAmount":e.rainAmount=Math.max(.2,Math.min(1.6,Number(n)/100));break;case"fishCount":e.fishCount=Math.round(Math.max(8,Math.min(18,Number(n)))),l.fish.setCount(e.fishCount);break;case"quality":l.applyScale(i[Math.max(0,Math.min(2,Number(n)|0))]);break;case"fps":e.fpsCap=Number(n)===0?30:60;break;case"interactive":e.interactive=!!n;break;case"ripple":e.ripple=Math.max(0,Math.min(2,Number(n)/100));break}},o=window;o.livelyPropertyListener=(r,n)=>s(r,n),o.wallpaperPropertyListener={applyUserProperties:r=>{for(let n of Object.keys(r))s(n,r[n].value)}}}function _e(l){let e=B.get("host");if(!e)return;let t=`http://127.0.0.1:${e}/`,i=!1,s=!1,o=0,r=async()=>{if(!s){s=!0;try{let a=await(await fetch(t,{cache:"no-store"})).json();o=0,l.hostPaused=!!a.p,a.a&&!a.p&&(l.hostPointer(a.x,a.y),a.d&&!i&&l.hostClick(a.x,a.y)),i=!!a.d}catch{o++}s=!1}};window.setInterval(r,33)}function Be(){let l=document.getElementById("pond"),e;try{e=new oe(l)}catch(i){document.body.style.background="#0e3b3a",console.error(i);return}window.__pond=e;let t=()=>e.resize(l.clientWidth||window.innerWidth,l.clientHeight||window.innerHeight,Math.min(window.devicePixelRatio||1,2));if(!N){let i=0;window.addEventListener("resize",()=>{clearTimeout(i),i=window.setTimeout(t,120)}),e.start()}Ce(e),_e(e),window.addEventListener("keydown",i=>{if(i.key==="w"||i.key==="W"){let s=["auto","sunny","rain"];e.settings.weather=s[(s.indexOf(e.settings.weather)+1)%s.length]}})}Be();})();
