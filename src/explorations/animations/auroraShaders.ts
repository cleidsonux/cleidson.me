/**
 * GLSL ES 3.0 port of the wonder.design footer shader (built with the "Shaders"
 * WebGPU library). Three passes, as in the original:
 *   A  base:  solid colour + two tapered light beams + flowing bands masked by the beams (OKLab blend)
 *   B  blur:  DiffuseBlur (random per-pixel offset) of A
 *   F  final: Liquify (spring-lattice displacement) + FilmGrain + ChromaFlow (cursor colour trail)
 *
 * uv convention matches WebGPU (y = 0 at the top). Render-target textures are
 * stored bottom-up in WebGL, so they are sampled with `flipY`.
 */

export const VERT = /* glsl */ `#version 300 es
out vec2 vUv;
void main() {
  vec2 pos[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
  vec2 uv[3] = vec2[3](vec2(0.0, 1.0), vec2(2.0, 1.0), vec2(0.0, -1.0));
  vUv = uv[gl_VertexID];
  gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
}`;

const COMMON = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uViewport;

vec2 flipY(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }

vec4 overComposite(vec4 base, vec3 blended, float a) {
  float bw = base.w * (1.0 - a);
  return vec4(blended * a + base.xyz * bw, a + bw);
}
vec4 blendNormal(vec4 base, vec4 over, float opacity) { return overComposite(base, over.xyz, over.w * opacity); }
`;

export const FRAG_BASE = /* glsl */ `${COMMON}
uniform vec4 uBg;
uniform vec2 uB1Start, uB1End; uniform vec4 uB1Shape; uniform vec4 uB1In, uB1Out;
uniform vec2 uB2Start, uB2End; uniform vec4 uB2Shape; uniform vec4 uB2In, uB2Out;
uniform vec4 uColA, uColB;
uniform float uDetail, uBlend, uFlowOpacity, uAnimTime;

vec2 pointToSegment(vec2 p, vec2 a, vec2 b) {
  vec2 lv = b - a; vec2 tp = p - a;
  float t = clamp(dot(tp, lv) / max(dot(lv, lv), 1e-4), 0.0, 1.0);
  return vec2(t, length(p - (a + lv * t)));
}
vec2 taperedGlow(float dist, float t, float st, float et, float ss, float es) {
  float thickness = mix(st, et, t);
  float softness = max(mix(ss, es, t), 1e-4);
  float nd = dist / max(thickness, 1e-4);
  float alphaBase = 1.0 - smoothstep(1.0, 1.0 + softness, nd);
  float alpha = pow(alphaBase, 1.0 + softness * 1.5);
  float colorT = smoothstep(1.0 - softness, 1.0 + softness, nd);
  return vec2(colorT, alpha);
}
vec2 beamField(vec2 uv, vec2 s, vec2 e, vec4 shape) {
  float aspect = uViewport.x / max(uViewport.y, 1e-6);
  vec2 a = vec2(s.x * aspect, 1.0 - s.y);
  vec2 b = vec2(e.x * aspect, 1.0 - e.y);
  vec2 proj = pointToSegment(vec2(uv.x * aspect, uv.y), a, b);
  return taperedGlow(proj.y, proj.x, shape.x * 0.25, shape.y * 0.25, shape.z, shape.w);
}
float flowLayers(vec2 uv, float detail, float t) {
  float f1 = detail;
  vec2 d1 = vec2(uv.x + sin(uv.y * f1 * 1.7 + t * 0.8) * 0.12 + cos(uv.x * f1 * 0.9 - t * 0.5) * 0.05,
                 uv.y + cos(uv.x * f1 * 1.3 - t * 0.6) * 0.12 + sin(uv.y * f1 * 1.1 + t * 0.7) * 0.05);
  float p1 = sin(d1.x * f1 * 2.1 + d1.y * f1 * 1.8 + t * 0.4);
  float f2 = detail * 2.1;
  vec2 d2 = vec2(d1.x + cos(d1.y * f2 * 2.7 - t * 0.45) * 0.07 + sin(d1.x * f2 * 1.9 + t * 0.6) * 0.04,
                 d1.y + sin(d1.x * f2 * 2.3 + t * 0.65) * 0.07 + cos(d1.y * f2 * 1.6 - t * 0.4) * 0.04);
  float p2 = cos(d2.x * f2 * 1.4 - d2.y * f2 * 1.9 + t * 0.35);
  float f3 = detail * 3.7;
  vec2 d3 = vec2(d2.x + sin(d2.y * f3 * 1.8 + t * 0.85) * 0.04 + cos(d2.x * f3 * 1.3 - t * 0.55) * 0.025 + sin((d2.x + d2.y) * f3 * 0.7 + t * 0.9) * 0.02,
                 d2.y + cos(d2.x * f3 * 1.6 - t * 0.75) * 0.04 + sin(d2.y * f3 * 1.1 + t * 0.5) * 0.025 + cos((d2.x + d2.y) * f3 * 0.8 - t * 0.95) * 0.02);
  float p3 = sin(d3.x * f3 * 1.1 + d3.y * f3 * 1.5 - t * 0.55);
  return p1 * 0.45 + p2 * 0.35 + p3 * 0.2;
}
vec3 p3ToSRGB(vec3 c) {
  return vec3(c.x * 1.2249401 - c.y * 0.2249404, c.x * -0.0420569 + c.y * 1.0420571, c.x * -0.0196376 - c.y * 0.0786361 + c.z * 1.0982735);
}
vec3 sRGBToP3(vec3 c) {
  return vec3(c.x * 0.8224621 + c.y * 0.177538, c.x * 0.0331941 + c.y * 0.9668058, c.x * 0.0170826 + c.y * 0.0723974 + c.z * 0.9105199);
}
vec3 cbrtS(vec3 v) { return sign(v) * pow(abs(v), vec3(1.0 / 3.0)); }
vec3 rgbToOklab(vec3 c) {
  vec3 lms = vec3(dot(c, vec3(0.4122214708, 0.5363325363, 0.0514459929)),
                  dot(c, vec3(0.2119034982, 0.6806995451, 0.1073969566)),
                  dot(c, vec3(0.0883024619, 0.2817188376, 0.6299787005)));
  vec3 q = cbrtS(lms);
  return vec3(q.x * 0.2104542553 + q.y * 0.793617785 - q.z * 0.0040720468,
              q.x * 1.9779984951 - q.y * 2.428592205 + q.z * 0.4505937099,
              q.x * 0.0259040371 + q.y * 0.7827717662 - q.z * 0.808675766);
}
vec3 oklabToRgb(vec3 lab) {
  float l_ = lab.x + lab.y * 0.3963377774 + lab.z * 0.2158037573;
  float m_ = lab.x - lab.y * 0.1055613458 - lab.z * 0.0638541728;
  float s_ = lab.x - lab.y * 0.0894841775 - lab.z * 1.291485548;
  float l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  return vec3(l * 4.0767416621 - m * 3.3077115913 + s * 0.2309699292,
              l * -1.2684380046 + m * 2.6097574011 - s * 0.3413193965,
              l * -0.0041960863 - m * 0.7034186147 + s * 1.707614701);
}
vec4 blendNormalOklab(vec4 base, vec4 over, float opacity) {
  float a = over.w * opacity;
  float bw = base.w * (1.0 - a);
  vec3 lab = rgbToOklab(p3ToSRGB(over.xyz)) * a + rgbToOklab(p3ToSRGB(base.xyz)) * bw;
  return vec4(sRGBToP3(oklabToRgb(lab)), a + bw);
}
vec4 mixColors(vec4 a, vec4 b, float t) {
  float wa = a.w * (1.0 - t), wb = b.w * t, tw = wa + wb;
  return vec4((a.xyz * wa + b.xyz * wb) / max(tw, 1e-3), tw);
}
vec4 mixColorsOklab(vec4 a, vec4 b, float t) {
  float wa = a.w * (1.0 - t), wb = b.w * t, tw = wa + wb;
  vec3 lab = (rgbToOklab(p3ToSRGB(a.xyz)) * wa + rgbToOklab(p3ToSRGB(b.xyz)) * wb) / max(tw, 1e-3);
  return vec4(sRGBToP3(oklabToRgb(lab)), tw);
}

void main() {
  vec2 uv = vUv;
  vec2 f0 = beamField(uv, uB1Start, uB1End, uB1Shape);
  vec2 f1 = beamField(uv, uB2Start, uB2End, uB2Shape);
  vec4 beam1 = vec4(mixColors(uB1In, uB1Out, f0.x).rgb, (uB1In.a + uB1Out.a) * 0.5 * f0.y);
  vec4 beam2 = vec4(mixColors(uB2In, uB2Out, f1.x).rgb, (uB2In.a + uB2Out.a) * 0.5 * f1.y);
  vec4 group = blendNormal(beam1, beam2, 1.0);
  vec4 layer = blendNormal(uBg, group, 1.0);
  float field = flowLayers(uv, uDetail, uAnimTime);
  float th = smoothstep(0.3, 0.7, field * 0.5 + 0.5 + (uBlend - 50.0) * 0.006);
  vec4 bands = mixColorsOklab(uColA, uColB, th) * (sin(uAnimTime * 2.5 + field * 8.0) * 0.015 + 1.0);
  bands = vec4(bands.xyz, bands.w * group.w);
  vec4 r = blendNormalOklab(layer, bands, uFlowOpacity);
  fragColor = blendNormal(vec4(0.0), r, 1.0);
}`;

export const FRAG_BLUR = /* glsl */ `${COMMON}
uniform sampler2D uSrc;
uniform float uIntensity;
vec2 hash22(vec2 p) {
  uvec2 u = floatBitsToUint(p * vec2(141421360.0, 2718281728.0));
  uint h = u.x ^ u.y;
  uvec2 prod = uvec2(h, h) * uvec2(3141592653u, 1618033988u);
  return vec2(float(prod.x), float(prod.y)) / 4294967296.0;
}
void main() {
  vec2 uv = vUv;
  vec2 off = (hash22(uv * 1000.0) * 2.0 - 1.0) * uIntensity / uViewport;
  vec4 c = texture(uSrc, flipY(uv + off));
  vec3 straight = c.w > 1e-3 ? c.xyz / c.w : vec3(0.0);
  fragColor = blendNormal(vec4(0.0), vec4(straight, c.w), 1.0);
}`;

export const FRAG_FINAL = /* glsl */ `${COMMON}
uniform sampler2D uSrc;
uniform sampler2D uLattice;
uniform sampler2D uChroma;
uniform float uLiquify;
uniform vec2 uGrain; // strength, bias
uniform vec4 uBase, uUp, uDown, uLeft, uRight;

float hash12(vec2 p) {
  uvec2 u = floatBitsToUint(p * vec2(141421360.0, 2718281728.0));
  return float((u.x ^ u.y) * 3141592653u) / 4294967296.0;
}
vec4 filmGrain(vec4 color, vec2 uv, float strength, float bias) {
  float n = hash12(uv * uViewport);
  float grain = n * 2.0 - 1.0;
  float brightness = clamp(dot(color.xyz, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
  float darkFactor = pow(1.0 - brightness + 1e-6, bias);
  return vec4(color.xyz + grain * darkFactor * strength * 0.1, color.w);
}
vec4 flowDirectionColor(vec4 s0, vec4 s1, vec4 s2, vec4 s3, vec4 s4) {
  float liquid = (s0.z + s1.z + s2.z + s3.z + s4.z) * 0.2;
  float liquidIntensity = smoothstep(0.0, 0.1, liquid);
  vec2 flow = (s0.xy + s1.xy + s2.xy + s3.xy + s4.xy) * 0.2;
  float mag = length(flow);
  float hasFlow = smoothstep(0.01, 0.1, mag);
  float nx = flow.x / (mag + 1e-3), ny = flow.y / (mag + 1e-3);
  float right = smoothstep(0.0, 0.7, max(nx, 0.0));
  float left = smoothstep(0.0, 0.7, max(-nx, 0.0));
  float up = smoothstep(0.0, 0.7, max(ny, 0.0));
  float down = smoothstep(0.0, 0.7, max(-ny, 0.0));
  vec4 h = uLeft * left + uRight * right;
  vec4 v = uDown * down + uUp * up;
  float hw = left + right, vw = up + down, tw = hw + vw + 1e-3;
  vec4 dir = h * (hw / tw) + v * (vw / tw);
  return mix(uBase, dir, vec4(hasFlow)) * liquidIntensity;
}
vec3 linearToSrgb(vec3 c) {
  vec3 a = pow(max(c, 0.0), vec3(0.41666001081466675)) * 1.055 - 0.055;
  vec3 b = c * 12.92;
  return mix(a, b, vec3(lessThanEqual(c, vec3(0.0031308))));
}

void main() {
  vec2 uv = vUv;
  vec2 disp = texture(uLattice, uv).xy;
  vec2 luv = clamp(uv - clamp(disp * (uLiquify * 0.1), vec2(-0.15), vec2(0.15)), 0.0, 1.0);
  vec4 src = texture(uSrc, flipY(luv));
  vec4 grained = filmGrain(src, uv, uGrain.x, uGrain.y);
  const float d = 0.0078125;
  vec4 chroma = flowDirectionColor(texture(uChroma, uv), texture(uChroma, uv + vec2(d, 0.0)),
    texture(uChroma, uv + vec2(0.0, d)), texture(uChroma, uv + vec2(-d, 0.0)), texture(uChroma, uv + vec2(0.0, -d)));
  vec4 c = blendNormal(grained, chroma, 1.0);
  fragColor = vec4(linearToSrgb(c.rgb) * c.a, c.a);
}`;
