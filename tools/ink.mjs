// The studio's inks and drawing helpers. Every picture is made of these.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import opentype from 'opentype.js';
const here = path.dirname(fileURLToPath(import.meta.url));
const buf = fs.readFileSync(path.join(here, 'fonts/RammettoOne.ttf'));
export const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
export const C = { ink: '#23102f', gold: '#ffb71b', red: '#d4142a', orange: '#f2641b', sea: '#0ca3a3', deep: '#056a76', pink: '#ff86ad', leaf: '#0e7a46', lime: '#7fb82e', cream: '#fff1cf', white: '#ffffff', sand: '#f3c67c', road: '#4a3a55', indigo: '#2f2b8c', grey: '#a9a3b3', wood: '#a8602c', bread: '#e6a653',
  s1: '#5a2f1c', s2: '#7b4326', s3: '#94562f' };
export const r = n => Math.round(n * 10) / 10;
const at = o => Object.entries(o).map(([k, v]) => ` ${k}="${v}"`).join('');
export const el = (n, o, inner = '') => inner ? `<${n}${at(o)}>${inner}</${n}>` : `<${n}${at(o)}/>`;
// a filled shape with the dark key line round it
export const p = (d, fill, sw = 4, o = {}) => el('path', { d, fill, ...(sw ? { stroke: C.ink, 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } : {}), ...o });
export const c = (x, y, rad, fill, sw = 4, o = {}) => el('circle', { cx: r(x), cy: r(y), r: r(rad), fill, ...(sw ? { stroke: C.ink, 'stroke-width': sw } : {}), ...o });
export const e = (x, y, a, b, fill, sw = 4, o = {}) => el('ellipse', { cx: r(x), cy: r(y), rx: r(a), ry: r(b), fill, ...(sw ? { stroke: C.ink, 'stroke-width': sw } : {}), ...o });
export const line = (d, col, w, o = {}) => el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o });
export const limb = (d, col, w, k = 7) => line(d, C.ink, w + k) + line(d, col, w);
export const g = (inner, t = '', o = {}) => el('g', { ...(t ? { transform: t } : {}), ...o }, inner);
export const poly = pts => 'M' + pts.map(q => q.map(r).join(',')).join('L') + 'Z';
export const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * Math.PI * 2, i)).join('');

// lettering -----------------------------------------------------------------
export function text(s, size, { warp = (x, y) => [x, y], x = 0, track = 0, anchor = 'start' } = {}) {
  let w = 0; const gl = font.stringToGlyphs(s), k = size / font.unitsPerEm, pos = [];
  gl.forEach((a, i) => { pos.push(w); w += a.advanceWidth * k + track + (gl[i + 1] ? font.getKerningValue(a, gl[i + 1]) * k : 0); }); w -= track;
  const x0 = x - (anchor === 'middle' ? w / 2 : anchor === 'end' ? w : 0); let d = '';
  gl.forEach((a, i) => {
    let px = 0, py = 0; const P = (u, v) => warp(x0 + pos[i] + u, v).map(r).join(' ');
    for (const q of a.getPath(0, 0, size).commands) {
      if (q.type === 'M') d += 'M' + P(q.x, q.y);
      else if (q.type === 'L') { const n = Math.max(1, Math.ceil(Math.hypot(q.x - px, q.y - py) / 24)); for (let j = 1; j <= n; j++) d += 'L' + P(px + (q.x - px) * j / n, py + (q.y - py) * j / n); }
      else if (q.type === 'Q') d += 'Q' + P(q.x1, q.y1) + ' ' + P(q.x, q.y);
      else if (q.type === 'C') d += 'C' + P(q.x1, q.y1) + ' ' + P(q.x2, q.y2) + ' ' + P(q.x, q.y);
      else d += 'Z';
      if (q.type !== 'Z') { px = q.x; py = q.y; }
    }
  });
  return { d, w, x0 };
}
// painted sign lettering: white face, thick coloured side, dark line
export function sign(d, { face = C.white, side = C.red, depth = 12, dx = .6, line: lw = 7, extra = '' } = {}) {
  const st = Array.from({ length: depth }, (_, i) => depth - i), u = (i, a) => el('path', { d, transform: `translate(${r(i * dx)} ${i})`, ...a });
  return u(depth, { fill: C.ink, stroke: C.ink, 'stroke-width': lw * 2, 'stroke-linejoin': 'round' }) + u(depth / 2, { fill: C.ink, stroke: C.ink, 'stroke-width': lw * 2, 'stroke-linejoin': 'round' }) + u(0, { fill: C.ink, stroke: C.ink, 'stroke-width': lw * 2, 'stroke-linejoin': 'round' })
    + st.filter(i => i % 2 === 0).map(i => u(i, { fill: side, stroke: side, 'stroke-width': 2 })).join('') + u(0, { fill: face, stroke: C.ink, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }) + extra;
}
