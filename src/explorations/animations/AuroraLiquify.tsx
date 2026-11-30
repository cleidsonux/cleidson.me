import { useEffect, useRef } from 'react';
import { VERT, FRAG_BASE, FRAG_BLUR, FRAG_FINAL } from './auroraShaders';

/**
 * "Aurora líquida" — two soft light beams with flowing silk bands, film grain,
 * and a fabric-like liquify + colour trail that follow the cursor.
 *
 * Reverse-engineered from the wonder.design footer with reanimate: the shader
 * composition, every constant and both cursor simulations (spring lattice and
 * ChromaFlow) are ported from the original WebGPU code to WebGL2 + JS.
 */

// ── Composition (from the reference) ─────────────────────────────────────────
const BG = '#0F0217';
const BEAM1 = { start: [0.22, 0.5], end: [0.73, 0.4], thick: [0.33, 0.6], soft: [27.22, 14.26], inside: '#3a90e0', outside: '#479ce6' };
const BEAM2 = { start: [0.19, 0.69], end: [0.78, 0.66], thick: [0.21, 0.7], soft: [27.67, 2.97], inside: '#e872bb', outside: '#e872bb' };
const BANDS = { colorA: '#e7cfc5', colorB: '#ffffff00', detail: 1.5, blend: 67, opacity: 0.86, speed: 0.4 };
const BLUR = 60;
const LIQUIFY = { intensity: 7.7, stiffness: 3, damping: 3, radius: 2 };
const GRAIN = { strength: 0.5, bias: 2 };
const CHROMA = { base: '#3a90e0', up: '#e7cfc5', down: '#e7cfc5', left: '#e872bb61', right: '#3a90e066', intensity: 1, radius: 3, momentum: 30 };
const RENDER_SCALE = 0.667; // the reference renders at 2/3 of its CSS size
const FALLBACK =
  'radial-gradient(at 30% 40%, rgba(58,144,224,.3), transparent 65%), radial-gradient(at 65% 65%, rgba(232,114,187,.3), transparent 65%), #0F0217';

/** Hex (#rgb[a] / #rrggbb[aa]) → linear Display-P3 rgba, as the library feeds its uniforms. */
function color(hex: string): [number, number, number, number] {
  let h = hex.replace('#', '');
  if (h.length <= 4) h = [...h].map((c) => c + c).join('');
  const v = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  const [r, g, b] = v.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return [r * 0.8224621 + g * 0.177538, r * 0.0331941 + g * 0.9668058, r * 0.0170826 + g * 0.0723974 + b * 0.9105199, a];
}

// ── Liquify: 64×64 spring lattice (2 sub-steps per frame) ───────────────────
function createLattice() {
  const G = 64;
  let read = new Float32Array(G * G * 4);
  let write = new Float32Array(G * G * 4);
  let lastX = 0.5, lastY = 0.5, idleMs = 0;
  const settleMs = Math.min(30000, 5000 / LIQUIFY.damping);

  const sub = (p: { cx: number; cy: number; dx: number; dy: number; speed: number; dt: number; subDt: number; damp: number; radius: number; aspect: number }) => {
    const k = LIQUIFY.stiffness, shear = k * 0.35, infl = p.radius * 3;
    for (let cy = 1; cy < G - 1; cy++) {
      for (let cx = 1; cx < G - 1; cx++) {
        const i = (cy * G + cx) * 4;
        const x = read[i], y = read[i + 1];
        const L = i - 4, R = i + 4, U = i - G * 4, D = i + G * 4;
        let fx = k * (read[L] - x + read[R] - x + read[U] - x + read[D] - x);
        let fy = k * (read[L + 1] - y + read[R + 1] - y + read[U + 1] - y + read[D + 1] - y);
        fx += shear * (read[U - 4] - x + read[U + 4] - x + read[D - 4] - x + read[D + 4] - x);
        fy += shear * (read[U - 3] - y + read[U + 5] - y + read[D - 3] - y + read[D + 5] - y);
        fx -= k * 0.1 * x;
        fy -= k * 0.1 * y;
        let vx = read[i + 2] * p.damp + fx * p.subDt;
        let vy = read[i + 3] * p.damp + fy * p.subDt;
        if (p.speed > 0.01) {
          const cellX = (cx + 0.5) / G, cellY = (cy + 0.5) / G;
          const ddx = p.aspect >= 1 ? (cellX - p.cx) * p.aspect : cellX - p.cx;
          const ddy = p.aspect >= 1 ? cellY - p.cy : (cellY - p.cy) / p.aspect;
          const d2 = ddx * ddx + ddy * ddy;
          if (d2 < infl * infl) {
            const f = Math.exp(-d2 / (p.radius * p.radius)) * p.speed * p.dt * 2;
            vx += p.dx * f;
            vy += p.dy * f;
          }
        }
        write[i] = Math.max(-0.5, Math.min(0.5, x + vx * p.subDt));
        write[i + 1] = Math.max(-0.5, Math.min(0.5, y + vy * p.subDt));
        write[i + 2] = vx;
        write[i + 3] = vy;
      }
    }
    [read, write] = [write, read];
  };

  return {
    size: G,
    get data() { return read; },
    /** Returns false when settled (nothing to upload). */
    step(px: number, py: number, dt: number, aspect: number) {
      const vx = (px - lastX) / dt, vy = (py - lastY) / dt;
      const mag = Math.sqrt(vx * vx + vy * vy);
      const speed = Math.min(mag, 3);
      lastX = px; lastY = py;
      if (speed > 0.01) idleMs = 0;
      else if (idleMs > settleMs) return false;
      else idleMs += 1000 * dt;
      const subDt = dt / 2;
      const p = { cx: px, cy: py, dx: mag > 0.01 ? vx / mag : 0, dy: mag > 0.01 ? vy / mag : 0, speed, dt, subDt,
        damp: Math.max(0, Math.min(1, 1 - LIQUIFY.damping * subDt)), radius: 0.08 * LIQUIFY.radius, aspect };
      sub(p);
      sub(p);
      return true;
    },
  };
}

// ── ChromaFlow: 128×128 advected colour field ───────────────────────────────
function createChroma() {
  const N = 128;
  const n = new Float32Array(N * N * 4);
  const l = new Float32Array(N * N * 4);
  let vx = 0, vy = 0, lastX = 0.5, lastY = 0.5, settled = 0;
  return {
    size: N,
    data: n,
    step(px: number, py: number, dt: number, aspect: number) {
      const tx = dt > 0 ? (px - lastX) / dt : 0, ty = dt > 0 ? (py - lastY) / dt : 0;
      vx = 0.85 * vx + 0.15 * tx;
      vy = 0.85 * vy + 0.15 * ty;
      lastX = px; lastY = py;
      const moving = Math.abs(tx) + Math.abs(ty) > 0.01;
      if (!moving && settled < 1e-4) return false;

      const keep = 1 - dt, back = 50 * CHROMA.momentum * dt;
      let peak = 0;
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const o = (N * y + x) * 4, fx = n[o], fy = n[o + 1];
          l[o] = fx * keep;
          l[o + 1] = fy * keep;
          l[o + 2] = n[o + 2] * keep;
          if (Math.abs(fx) > 0.001 || Math.abs(fy) > 0.001) {
            const sx = x - fx * back, sy = y - fy * back;
            const x0 = Math.floor(sx), y0 = Math.floor(sy), x1 = x0 + 1, y1 = y0 + 1;
            if (x0 >= 0 && y0 >= 0 && x1 < N && y1 < N) {
              const ax = sx - x0, ay = sy - y0;
              const v = n[(N * y0 + x0) * 4 + 2] * (1 - ax) * (1 - ay) + n[(N * y0 + x1) * 4 + 2] * ax * (1 - ay) +
                n[(N * y1 + x0) * 4 + 2] * (1 - ax) * ay + n[(N * y1 + x1) * 4 + 2] * ax * ay;
              l[o + 2] = v * keep;
            }
          }
          const m = Math.max(Math.abs(l[o]), Math.abs(l[o + 1]), l[o + 2]);
          if (m > peak) peak = m;
        }
      }
      if (moving) {
        const speed = Math.sqrt(vx * vx + vy * vy);
        const r = 0.05 * CHROMA.radius * Math.min(speed * speed * 20, 1);
        const reach = 4 * r * r, s = r * r, amt = CHROMA.intensity * dt, liquid = Math.min(10 * speed, 1);
        for (let y = 0; y < N; y++) {
          for (let x = 0; x < N; x++) {
            const cx = (x + 0.5) / N, cy = (y + 0.5) / N;
            const dx = aspect >= 1 ? (cx - px) * aspect : cx - px;
            const dy = aspect >= 1 ? cy - py : (cy - py) / aspect;
            const d2 = dx * dx + dy * dy;
            if (d2 < reach) {
              const o = (N * y + x) * 4, e = Math.exp(-d2 / s);
              l[o] = Math.max(-1, Math.min(1, l[o] + vx * e * amt));
              l[o + 1] = Math.max(-1, Math.min(1, l[o + 1] + vy * e * amt));
              l[o + 2] = Math.max(0, Math.min(1, l[o + 2] + e * amt * liquid));
            }
          }
        }
      }
      settled = moving ? 1 : peak;
      n.set(l);
      return true;
    },
  };
}

// ── WebGL plumbing ───────────────────────────────────────────────────────────
function program(gl: WebGL2RenderingContext, frag: string) {
  const mk = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, mk(gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, mk(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
  const u = (name: string) => gl.getUniformLocation(p, name);
  return { p, u };
}

function dataTexture(gl: WebGL2RenderingContext, size: number) {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, size, size, 0, gl.RGBA, gl.FLOAT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

export function AuroraCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: true, alpha: true });
    if (!gl) return; // CSS fallback stays visible
    try {
      if ('drawingBufferColorSpace' in gl) gl.drawingBufferColorSpace = 'display-p3';
    } catch {
      /* not supported — sRGB output */
    }
    const floatRT = !!gl.getExtension('EXT_color_buffer_float');

    let progs: { base: ReturnType<typeof program>; blur: ReturnType<typeof program>; final: ReturnType<typeof program> };
    try {
      progs = { base: program(gl, FRAG_BASE), blur: program(gl, FRAG_BLUR), final: program(gl, FRAG_FINAL) };
    } catch (err) {
      console.warn('[aurora] shader error', err);
      return;
    }
    const vao = gl.createVertexArray();
    const lattice = createLattice();
    const chroma = createChroma();
    const latticeTex = dataTexture(gl, lattice.size);
    const chromaTex = dataTexture(gl, chroma.size);

    // Render targets A (base) and B (blurred)
    const targets = [0, 1].map(() => ({ tex: gl.createTexture()!, fbo: gl.createFramebuffer()! }));
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = Math.max(1, Math.round(r.width * dpr * RENDER_SCALE));
      const nh = Math.max(1, Math.round(r.height * dpr * RENDER_SCALE));
      if (nw === w && nh === h) return;
      w = nw; h = nh;
      canvas.width = w;
      canvas.height = h;
      for (const t of targets) {
        gl.bindTexture(gl.TEXTURE_2D, t.tex);
        if (floatRT) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
        else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    // Static uniforms
    {
      const { p, u } = progs.base;
      gl.useProgram(p);
      gl.uniform4fv(u('uBg'), color(BG));
      gl.uniform2fv(u('uB1Start'), BEAM1.start); gl.uniform2fv(u('uB1End'), BEAM1.end);
      gl.uniform4fv(u('uB1Shape'), [...BEAM1.thick, ...BEAM1.soft]);
      gl.uniform4fv(u('uB1In'), color(BEAM1.inside)); gl.uniform4fv(u('uB1Out'), color(BEAM1.outside));
      gl.uniform2fv(u('uB2Start'), BEAM2.start); gl.uniform2fv(u('uB2End'), BEAM2.end);
      gl.uniform4fv(u('uB2Shape'), [...BEAM2.thick, ...BEAM2.soft]);
      gl.uniform4fv(u('uB2In'), color(BEAM2.inside)); gl.uniform4fv(u('uB2Out'), color(BEAM2.outside));
      gl.uniform4fv(u('uColA'), color(BANDS.colorA)); gl.uniform4fv(u('uColB'), color(BANDS.colorB));
      gl.uniform1f(u('uDetail'), BANDS.detail); gl.uniform1f(u('uBlend'), BANDS.blend);
      gl.uniform1f(u('uFlowOpacity'), BANDS.opacity);
    }
    {
      const { p, u } = progs.blur;
      gl.useProgram(p);
      gl.uniform1i(u('uSrc'), 0);
      gl.uniform1f(u('uIntensity'), BLUR);
    }
    {
      const { p, u } = progs.final;
      gl.useProgram(p);
      gl.uniform1i(u('uSrc'), 0); gl.uniform1i(u('uLattice'), 1); gl.uniform1i(u('uChroma'), 2);
      gl.uniform1f(u('uLiquify'), LIQUIFY.intensity);
      gl.uniform2f(u('uGrain'), GRAIN.strength, GRAIN.bias);
      gl.uniform4fv(u('uBase'), color(CHROMA.base)); gl.uniform4fv(u('uUp'), color(CHROMA.up));
      gl.uniform4fv(u('uDown'), color(CHROMA.down)); gl.uniform4fv(u('uLeft'), color(CHROMA.left));
      gl.uniform4fv(u('uRight'), color(CHROMA.right));
    }

    const pointer = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) / (r.width || 1);
      pointer.y = (e.clientY - r.top) / (r.height || 1);
    };

    const render = (animTime: number) => {
      gl.bindVertexArray(vao);
      gl.viewport(0, 0, w, h);
      // A
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[0].fbo);
      gl.useProgram(progs.base.p);
      gl.uniform2f(progs.base.u('uViewport'), w, h);
      gl.uniform1f(progs.base.u('uAnimTime'), animTime);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // B
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[1].fbo);
      gl.useProgram(progs.blur.p);
      gl.uniform2f(progs.blur.u('uViewport'), w, h);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, targets[0].tex);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // Final
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.useProgram(progs.final.p);
      gl.uniform2f(progs.final.u('uViewport'), w, h);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, targets[1].tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, latticeTex);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, chromaTex);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const upload = (tex: WebGLTexture, size: number, data: Float32Array) => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, size, size, gl.RGBA, gl.FLOAT, data);
    };

    resize();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = 0, time = 0, visible = true;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const realDt = last ? (now - last) / 1000 : 0;
      last = now;
      if (!visible || realDt <= 0) return;
      time += realDt;
      const dt = Math.min(realDt, 0.016);
      const aspect = w / h;
      if (lattice.step(pointer.x, pointer.y, dt, aspect)) upload(latticeTex, lattice.size, lattice.data);
      if (chroma.step(pointer.x, pointer.y, dt, aspect)) upload(chromaTex, chroma.size, chroma.data);
      render(time * BANDS.speed);
    };

    if (reduced) render(3 * BANDS.speed);
    else raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) render(3 * BANDS.speed);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = 0;
    });
    io.observe(canvas);
    document.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('pointermove', onMove);
      // Free GPU objects but keep the context: StrictMode remounts on the same canvas.
      for (const t of targets) {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      }
      gl.deleteTexture(latticeTex);
      gl.deleteTexture(chromaTex);
      Object.values(progs).forEach(({ p }) => gl.deleteProgram(p));
    };
  }, []);

  return <canvas ref={canvasRef} className={`block size-full ${className}`} style={{ background: FALLBACK }} />;
}

/** Square card for the animation lab. */
export function AuroraLiquify() {
  return (
    <div data-lab="aurora-liquify" className="relative size-full overflow-hidden rounded-xl bg-[#0F0217]">
      <AuroraCanvas />
    </div>
  );
}

/** The reference framing (wonder.design footer): 40 % opacity, faded toward the top, on #0a0a0a. */
export function AuroraFooterFrame() {
  return (
    <div className="absolute inset-0" style={{ opacity: 0.4, maskImage: 'radial-gradient(65% 100% at 50% 100%, #000 10%, transparent 90%)', WebkitMaskImage: 'radial-gradient(65% 100% at 50% 100%, #000 10%, transparent 90%)' }}>
      <AuroraCanvas />
    </div>
  );
}
