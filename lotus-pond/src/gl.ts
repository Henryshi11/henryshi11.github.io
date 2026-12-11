// Thin WebGL2 helpers: programs, render targets, meshes. No dependencies.

export type GL = WebGL2RenderingContext;

const HEADER = '#version 300 es\nprecision highp float;\nprecision highp int;\nprecision highp sampler2D;\n';

export function compile(gl: GL, type: number, src: string, name: string): WebGLShader {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh) || '';
    const lines = src.split('\n').map((l, i) => `${String(i + 1).padStart(4)}| ${l}`).join('\n');
    console.error(`[shader:${name}] ${type === gl.VERTEX_SHADER ? 'VS' : 'FS'} compile failed\n${log}\n${lines}`);
    throw new Error(`shader ${name} failed: ${log}`);
  }
  return sh;
}

export class Program {
  prog: WebGLProgram;
  private loc = new Map<string, WebGLUniformLocation | null>();
  private texUnit = 0;
  constructor(public gl: GL, vs: string, fs: string, public name: string, defines = '') {
    const d = defines ? defines + '\n' : '';
    const v = compile(gl, gl.VERTEX_SHADER, HEADER + d + vs, name);
    const f = compile(gl, gl.FRAGMENT_SHADER, HEADER + d + fs, name);
    const p = gl.createProgram()!;
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(p);
      console.error(`[program:${name}] link failed ${log}`);
      throw new Error(`program ${name} link failed: ${log}`);
    }
    gl.deleteShader(v);
    gl.deleteShader(f);
    this.prog = p;
  }
  use(): this {
    this.gl.useProgram(this.prog);
    this.texUnit = 0;
    return this;
  }
  private L(n: string): WebGLUniformLocation | null {
    let l = this.loc.get(n);
    if (l === undefined) {
      l = this.gl.getUniformLocation(this.prog, n);
      this.loc.set(n, l);
    }
    return l;
  }
  f(n: string, a: number, b?: number, c?: number, d?: number): this {
    const l = this.L(n);
    if (!l) return this;
    const gl = this.gl;
    if (b === undefined) gl.uniform1f(l, a);
    else if (c === undefined) gl.uniform2f(l, a, b);
    else if (d === undefined) gl.uniform3f(l, a, b, c);
    else gl.uniform4f(l, a, b, c, d);
    return this;
  }
  i(n: string, a: number): this {
    const l = this.L(n);
    if (l) this.gl.uniform1i(l, a);
    return this;
  }
  v(n: string, arr: ArrayLike<number>, size: 2 | 3 | 4): this {
    const l = this.L(n);
    if (!l) return this;
    const a = arr instanceof Float32Array ? arr : new Float32Array(arr as ArrayLike<number>);
    if (size === 2) this.gl.uniform2fv(l, a);
    else if (size === 3) this.gl.uniform3fv(l, a);
    else this.gl.uniform4fv(l, a);
    return this;
  }
  m4(n: string, m: Float32Array): this {
    const l = this.L(n);
    if (l) this.gl.uniformMatrix4fv(l, false, m);
    return this;
  }
  tex(n: string, t: WebGLTexture): this {
    const l = this.L(n);
    if (!l) return this;
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0 + this.texUnit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.uniform1i(l, this.texUnit);
    this.texUnit++;
    return this;
  }
}

export interface RTOpts {
  internal?: number; // e.g. gl.RGBA16F
  format?: number;
  type?: number;
  filter?: number; // gl.LINEAR / gl.NEAREST
  wrap?: number;
  mips?: boolean;
  count?: number; // number of color attachments
  depth?: boolean;
}

export class RT {
  fbo: WebGLFramebuffer;
  tex: WebGLTexture[] = [];
  depth: WebGLRenderbuffer | null = null;
  constructor(public gl: GL, public w: number, public h: number, public o: RTOpts = {}) {
    const internal = o.internal ?? gl.RGBA16F;
    const format = o.format ?? gl.RGBA;
    const type = o.type ?? gl.HALF_FLOAT;
    const filter = o.filter ?? gl.LINEAR;
    const wrap = o.wrap ?? gl.CLAMP_TO_EDGE;
    const count = o.count ?? 1;
    this.fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    const bufs: number[] = [];
    for (let k = 0; k < count; k++) {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, null);
      const minF = o.mips ? gl.LINEAR_MIPMAP_LINEAR : filter;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minF);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + k, gl.TEXTURE_2D, t, 0);
      bufs.push(gl.COLOR_ATTACHMENT0 + k);
      this.tex.push(t);
    }
    gl.drawBuffers(bufs);
    if (o.depth) {
      this.depth = gl.createRenderbuffer()!;
      gl.bindRenderbuffer(gl.RENDERBUFFER, this.depth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.depth);
    }
    const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (st !== gl.FRAMEBUFFER_COMPLETE) throw new Error('framebuffer incomplete 0x' + st.toString(16));
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  bind(viewport = true): void {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    if (viewport) gl.viewport(0, 0, this.w, this.h);
  }
  genMips(i = 0): void {
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, this.tex[i]);
    gl.generateMipmap(gl.TEXTURE_2D);
  }
  dispose(): void {
    const gl = this.gl;
    gl.deleteFramebuffer(this.fbo);
    for (const t of this.tex) gl.deleteTexture(t);
    if (this.depth) gl.deleteRenderbuffer(this.depth);
  }
}

/** Multisampled colour+depth target, resolved into a normal RT. */
export class MSAATarget {
  fbo: WebGLFramebuffer;
  color: WebGLRenderbuffer;
  depth: WebGLRenderbuffer;
  resolve: RT;
  constructor(public gl: GL, public w: number, public h: number, public samples: number) {
    // Some mobile GPUs support float targets without supporting float MSAA.
    const supported = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) as Int32Array;
    const depthModes = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, gl.SAMPLES) as Int32Array;
    samples = this.samples = supported.find(n => n <= samples && depthModes.includes(n)) ?? 0;
    this.resolve = new RT(gl, w, h, { internal: gl.RGBA16F, filter: gl.LINEAR });
    this.fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    this.color = gl.createRenderbuffer()!;
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.color);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA16F, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, this.color);
    this.depth = gl.createRenderbuffer()!;
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.depth);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.depth);
    const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (st !== gl.FRAMEBUFFER_COMPLETE) throw new Error('MSAA framebuffer incomplete 0x' + st.toString(16));
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  bind(): void {
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.fbo);
    this.gl.viewport(0, 0, this.w, this.h);
  }
  blit(): void {
    const gl = this.gl;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fbo);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.resolve.fbo);
    gl.blitFramebuffer(0, 0, this.w, this.h, 0, 0, this.w, this.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  dispose(): void {
    const gl = this.gl;
    gl.deleteFramebuffer(this.fbo);
    gl.deleteRenderbuffer(this.color);
    gl.deleteRenderbuffer(this.depth);
    this.resolve.dispose();
  }
}

export interface Attrib {
  loc: number;
  size: number;
  data: Float32Array;
  divisor?: number;
}

export class Mesh {
  vao: WebGLVertexArrayObject;
  bufs: WebGLBuffer[] = [];
  ibo: WebGLBuffer | null = null;
  count = 0;
  instances = 0;
  constructor(public gl: GL, attribs: Attrib[], indices?: Uint16Array | Uint32Array, usage?: number) {
    this.vao = gl.createVertexArray()!;
    gl.bindVertexArray(this.vao);
    for (const a of attribs) {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, a.data, usage ?? gl.STATIC_DRAW);
      gl.enableVertexAttribArray(a.loc);
      gl.vertexAttribPointer(a.loc, a.size, gl.FLOAT, false, 0, 0);
      if (a.divisor) gl.vertexAttribDivisor(a.loc, a.divisor);
      this.bufs.push(b);
      if (!a.divisor) this.count = a.data.length / a.size;
      else this.instances = a.data.length / a.size;
    }
    if (indices) {
      this.ibo = gl.createBuffer()!;
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
      this.count = indices.length;
      this.idxType = indices instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
    }
    gl.bindVertexArray(null);
  }
  idxType = 0;
  draw(mode?: number, instances?: number): void {
    const gl = this.gl;
    gl.bindVertexArray(this.vao);
    const m = mode ?? gl.TRIANGLES;
    const inst = instances ?? this.instances;
    if (this.ibo) {
      if (inst > 0) gl.drawElementsInstanced(m, this.count, this.idxType, 0, inst);
      else gl.drawElements(m, this.count, this.idxType, 0);
    } else {
      if (inst > 0) gl.drawArraysInstanced(m, 0, this.count, inst);
      else gl.drawArrays(m, 0, this.count);
    }
    gl.bindVertexArray(null);
  }
  updateBuffer(i: number, data: Float32Array): void {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufs[i]);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
  }
  dispose(): void {
    const gl = this.gl;
    gl.deleteVertexArray(this.vao);
    for (const b of this.bufs) gl.deleteBuffer(b);
    if (this.ibo) gl.deleteBuffer(this.ibo);
  }
}

export const FULLSCREEN_VS = `
out vec2 vUv;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

export class FullScreen {
  vao: WebGLVertexArrayObject;
  constructor(public gl: GL) {
    this.vao = gl.createVertexArray()!;
  }
  draw(): void {
    this.gl.bindVertexArray(this.vao);
    this.gl.drawArrays(this.gl.TRIANGLES, 0, 3);
    this.gl.bindVertexArray(null);
  }
}

export function makeTexture(gl: GL, w: number, h: number, internal: number, format: number, type: number,
  data: ArrayBufferView | null, filter: number, wrap: number, mips = false): WebGLTexture {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  if (mips) gl.generateMipmap(gl.TEXTURE_2D);
  return t;
}
