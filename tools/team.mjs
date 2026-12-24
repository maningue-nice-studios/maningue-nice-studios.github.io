// The team, drawn as cartoons: node tools/team.mjs
import fs from 'node:fs'; import path from 'node:path';
import { C, p, c, e, line, limb, g, el, r, ring } from './ink.mjs';
const out = path.join(import.meta.dirname, '../art'); fs.mkdirSync(out, { recursive: true });
const svg = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`;
const save = (n, s) => fs.writeFileSync(path.join(out, n), s.replace(/(\d\.\d)\d+/g, '$1'));
const bg = (w, h, f) => el('rect', { width: w, height: h, fill: f });
function frame(cx, cy, a, b, { petal = C.red, band = C.ink, dot = C.gold, inner = C.white, n = 44, R = 15 } = {}) {
  const pts = []; let L = 0, prev = null; const M = 720;
  for (let i = 0; i <= M; i++) { const t = i / M * Math.PI * 2, q = [cx + (a + 24) * Math.cos(t), cy + (b + 24) * Math.sin(t)]; if (prev) L += Math.hypot(q[0] - prev[0], q[1] - prev[1]); pts.push([...q, L]); prev = q; }
  const along = (k, off = 0) => { const t = pts.find(q => q[2] >= L * k) || pts[M]; return t; };
  const dots = (N, f) => Array.from({ length: N }, (_, i) => f(along((i + .5) / N))).join('');
  return dots(n, q => c(q[0], q[1], R, petal, 5)) + e(cx, cy, a + 24, b + 24, band, 0) + dots(n, q => c(cx + (q[0] - cx) * (a + 12) / (a + 24), cy + (q[1] - cy) * (b + 12) / (b + 24), 5, dot, 0)) + e(cx, cy, a + 3, b + 3, inner, 0);
}
const medal = (n, inner, o, sk) => save(n, svg('0 0 320 320', frame(160, 160, 116, 116, { n: 26, R: 14, ...o }) + el('clipPath', { id: 'm' }, el('circle', { cx: 160, cy: 160, r: 117 })) + g(bg(320, 320, sk) + g(inner, 'translate(27.2 9.5) scale(.83)'), '', { 'clip-path': 'url(#m)' })));

// ---- parts shared by the three faces
const eye = (x, y, a, b, look = 0, lash = 0) => e(x, y, a, b, C.white, 0) + c(x + look, y + .5, b * .82, '#3a1c14', 0) + c(x + look, y + .5, b * .45, C.ink, 0) + c(x + look + b * .28, y - b * .3, b * .24, C.white, 0)
  + line(`M${x - a - 1},${y + 1}C${x - a * .6},${y - b - 1.5} ${x + a * .6},${y - b - 1.5} ${x + a + 1},${y + 1}`, C.ink, 4) + (lash ? line(`M${x + lash * a},${y}l${lash * 5},-4`, C.ink, 3) : '');
const tee = (col, neck, w = 1) => p(`M${160 - 128 * w},340C${160 - 126 * w},262 ${160 - 92 * w},240 ${160 - 44},226C${160 - 30},${neck} ${160 + 30},${neck} ${160 + 44},226C${160 + 92 * w},240 ${160 + 126 * w},262 ${160 + 128 * w},340Z`, col, 5);
const collar = (neck, col) => line(`M116,226C130,${neck} 190,${neck} 204,226`, C.ink, 13) + line(`M117,227C131,${neck} 189,${neck} 203,227`, col, 6);

// ---- Natu: palm-leaf T-shirt, trimmed beard
const N = '#b87747', Nd = '#83492a', sage = '#93b38d', frond = '#4c6d55';
const leaf = (x, y, rot, s = 1) => g(line('M0,0C14,-22 30,-40 54,-54', frond, 3.4) + [.14, .28, .42, .56, .7, .84].map(t => { const X = 54 * t, Y = -54 * t - 8 * Math.sin(t * 3.1), k = 24 * (1 - t * .45); return el('path', { d: `M${r(X)},${r(Y)}q${r(k * .2)},${r(-k * .8)} ${r(k * -.1)},${r(-k * 1.2)}q${r(-k * .45)},${r(k * .4)} ${r(k * .1)},${r(k * 1.2)}ZM${r(X)},${r(Y)}q${r(k * .8)},${r(-k * .1)} ${r(k * 1.2)},${r(k * .25)}q${r(-k * .4)},${r(k * .35)} ${r(-k * 1.2)},${r(-k * .25)}Z`, fill: frond }); }).join(''), `translate(${x} ${y}) rotate(${rot}) scale(${s})`);
const natu = el('clipPath', { id: 'nt' }, el('path', { d: 'M32,340C34,262 68,240 116,226C130,256 190,256 204,226C252,240 286,262 288,340Z' }))
  + tee(sage, 256) + g(leaf(62, 292, -8) + leaf(118, 300, -34, .9) + leaf(176, 300, 4, .95) + leaf(236, 296, -30, 1) + leaf(214, 262, 30, .8) + leaf(84, 262, -60, .6) + leaf(146, 330, -20, .9) + leaf(204, 332, 14, .9) + leaf(40, 330, 6, 1) + leaf(262, 300, 10, .8), '', { 'clip-path': 'url(#nt)' })
  + p('M128,190V226C134,250 186,250 192,226V190Z', N, 4) + el('path', { d: 'M130,206C146,226 174,226 190,206V222C176,238 144,238 130,222Z', fill: Nd, opacity: .55 }) + collar(256, '#7f9f7b')
  + g(e(97, 146, 11, 17, N, 4) + e(223, 146, 11, 17, N, 4)
  + p('M101,128C99,82 126,58 160,58C194,58 221,82 219,128C219,152 219,166 213,182C203,208 184,222 160,222C136,222 117,208 107,182C101,166 101,152 101,128Z', N, 5)
  + p('M99,142C93,84 122,48 160,48C198,48 227,84 221,142C217,143 214,142 212,139C212,114 207,97 198,88C184,80 136,80 122,88C113,97 108,114 108,139C106,142 103,143 99,142Z', C.ink, 2)
  // beard along the jaw, up into the moustache
  + el('path', { d: 'M99,138C100,166 102,178 107,190C118,214 138,226 160,226C182,226 202,214 213,190C218,178 220,166 221,138L212,140C212,160 210,172 204,184C196,199 186,206 174,208C166,210 154,210 146,208C134,206 124,199 116,184C110,172 108,160 108,140Z', fill: C.ink })
  + el('path', { d: 'M130,193C129,179 143,169 160,173C177,169 191,179 190,193C187,196 184,195 183,192C179,182 170,180 160,181C150,180 141,182 137,192C136,195 133,196 130,193Z', fill: C.ink })
  + p('M139,184C150,190 170,190 181,184C178,201 142,201 139,184Z', C.white, 3.4) + line('M147,200C155,204 165,204 173,200', '#7c3b32', 4.5)
  + line('M147,160C141,166 146,171 152,168M173,160C179,166 174,171 168,168M155,170q5,3 10,0', Nd, 4.5)
  + eye(137, 138, 11.5, 8.6) + eye(183, 138, 11.5, 8.6)
  + line('M117,120C125,109 139,108 149,115M203,120C195,109 181,108 171,115', C.ink, 9), 'translate(-16 0) scale(1.1 1)');
medal('team-manager.svg', natu, { petal: C.leaf, dot: C.gold }, C.gold);

// ---- Vivianne: long blue-grey braids, red top with a festive print
const V = '#99592f', Vd = '#6b381f', sl = '#7f95b1', sld = '#4d617d', top = '#df2340';
const bez = (P, t) => { const u = 1 - t, a = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map(k => a.reduce((s, w, i) => s + w * P[i][k], 0)); };
const braid = (A, w = 11, B) => { const d = `M${A[0]}C${A[1]} ${A[2]} ${A[3]}` + (B ? `C${B[0]} ${B[1]} ${B[2]}` : ''), P2 = B && [A[3], ...B]; let L = 0, q = A[0]; const pts = [[...q, 0]]; for (let i = 1; i <= 200; i++) { const n = B ? (i <= 100 ? bez(A, i / 100) : bez(P2, i / 100 - 1)) : bez(A, i / 200); L += Math.hypot(n[0] - q[0], n[1] - q[1]); q = n; pts.push([...n, L]); }
  let marks = ''; for (let s = 5, k = 0; s < L - 2; s += 7.5, k++) { const i = pts.findIndex(o => o[2] >= s), a = pts[Math.max(0, i - 2)], b = pts[Math.min(200, i + 2)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / m, ty = (b[1] - a[1]) / m, h = w / 2, [x, y] = pts[i]; const sd = k % 2 ? 1 : -1;
    marks += `M${r(x - ty * h * sd - tx * 3)},${r(y + tx * h * sd - ty * 3)}L${r(x + ty * h * .25 * sd + tx * 3.5)},${r(y - tx * h * .25 * sd + ty * 3.5)}`; }
  return line(d, C.ink, w + 6) + line(d, sl, w) + line(marks, sld, 2.6); };
const holly = (x, y, a, s = 1) => g(el('path', { d: 'M0,0q-3,-6 -9,-5q2,-5 -2,-9q6,0 8,-5q5,3 9,0q0,6 4,9q-6,3 -5,9q-3,-1 -5,1Z', fill: '#1f9a55' }), `translate(${x} ${y}) rotate(${a}) scale(${s})`);
const cane = (x, y, a) => g(line('M0,16V-6a6,6 0 0 1 12,0V-2', C.white, 5.5) + line('M-2,10l4,-3M-2,2l4,-3M1,-9l4,2', C.pink, 2), `translate(${x} ${y}) rotate(${a})`);
const gift = (x, y, a) => g(el('path', { d: 'M-10,-8H10V9H-10Z', fill: '#ffd9e4' }) + line('M0,-8V9M-10,-1H10M0,-9q-7,-7 -7,0q3,2 7,0q7,-7 7,0q-3,2 -7,0', '#1f9a55', 2.8), `translate(${x} ${y}) rotate(${a})`);
const star = (x, y, s = 4) => el('path', { d: 'M' + Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2 - Math.PI / 2, k = i % 2 ? s * .45 : s; return `${r(x + Math.cos(a) * k)},${r(y + Math.sin(a) * k)}`; }).join('L') + 'Z', fill: '#ffb3cb' });
const frill = m => g(p('M92,236C78,236 62,244 54,256C46,258 44,266 49,271C43,276 44,284 51,287C49,294 55,299 62,296C68,300 76,298 78,292C84,280 90,262 96,250Z', top, 4) + line('M60,262q10,-2 18,-10M58,278q12,-2 22,-14M64,290q8,-4 14,-14', '#a8122c', 3), m ? 'translate(320 0) scale(-1 1)' : '');
const vivi = braid([[122, 96], [84, 130], [92, 190], [100, 262]], 11) + braid([[200, 96], [240, 130], [226, 190], [214, 262]], 11)
  + frill(0) + frill(1)
  + p('M82,340C80,280 82,250 100,236L118,230C126,262 194,262 202,230L220,236C238,250 240,280 238,340Z', top, 5)
  + holly(124, 270, -10, 1.05) + cane(148, 276, -18) + gift(176, 274, -8) + star(160, 262) + star(112, 252, 3.6) + holly(206, 262, 30, .95) + star(196, 280, 4.4) + holly(150, 306, 25, 1) + cane(180, 312, 14) + star(166, 292, 4) + star(130, 300, 4) + gift(130, 322, 10) + holly(198, 300, -20, .8) + star(76, 290, 0.1) + holly(228, 300, 10, .9) + star(90, 312, 4)
  + p('M136,190V228C140,248 180,248 184,228V190Z', V, 4) + el('path', { d: 'M138,206C150,222 170,222 182,206V218C172,234 148,234 138,220Z', fill: Vd, opacity: .55 }) + line('M118,231C126,261 194,261 202,231', C.ink, 12) + line('M118,231C126,261 194,261 202,231', '#ffe3ea', 5.5)
  + g(g(p('M104,126C100,80 128,56 160,56C192,56 220,80 216,126C222,140 222,150 216,160L104,160C98,150 98,140 104,126Z', C.ink, 3)
    + p('M108,134C107,92 130,74 160,74C190,74 213,92 212,134C214,160 209,180 195,192C185,201 174,205 160,205C146,205 135,201 125,192C111,180 106,160 108,134Z', V, 5)
    + el('path', { d: 'M109,120C108,86 130,66 160,66C190,66 212,86 211,120C206,100 190,84 160,84C130,84 114,100 109,120Z', fill: '#33202a' })
    + line('M151,158C147,163 151,167 155,165M169,158C173,163 169,167 165,165', Vd, 4.5)
    + line('M139,180C148,190 172,191 184,176', C.ink, 4.5) + line('M184,176q3,-1 4,-4M139,180q-3,-1 -4,-3', C.ink, 4) + line('M152,193q8,3 16,-1', Vd, 3.6)
    + eye(138, 141, 12, 12, 1) + eye(184, 141, 12, 12, 1)
    + line('M124,120C131,114 142,114 149,118M173,118C180,113 191,113 198,119', '#2b1518', 6)
    + e(126, 166, 8, 5, C.red, 0, { opacity: .16 }) + e(196, 166, 8, 5, C.red, 0, { opacity: .16 }), 'rotate(-4 160 150)')
  // braids from the parting, over the head and down in front
  + braid([[140, 61], [104, 66], [92, 112], [90, 165]], 11, [[88, 205], [98, 236], [90, 292]])
  + braid([[147, 62], [118, 68], [104, 96], [103, 140]], 11, [[102, 190], [114, 226], [106, 304]])
  + braid([[184, 60], [214, 66], [230, 112], [231, 165]], 11, [[233, 205], [224, 240], [233, 292]])
  + braid([[178, 60], [206, 68], [222, 100], [221, 145]], 11, [[220, 190], [210, 226], [217, 306]])
  + braid([[168, 60], [190, 68], [204, 96], [208, 134]], 11, [[214, 176], [196, 220], [203, 298]])
  + braid([[190, 59], [166, 50], [146, 52], [130, 66]], 10), 'translate(-16 5) scale(1.1 1)');
medal('team-design.svg', vivi, { petal: C.gold, dot: C.pink }, C.cream);

// ---- Carlos: navy T-shirt, eyes to the side, two thumbs up
const K = '#ae6d42', Kd = '#7b4427', navy = '#26386b';
const thumb = m => g(limb('M-34,66C-30,46 -16,34 -4,22', K, 24) + p('M-15,-6C-18,-20 -17,-34 -11,-40C-4,-45 3,-40 3,-31C3,-22 2,-14 4,-8Z', K, 4.5) + p('M-20,-6C-20,-13 -12,-15 -4,-13L20,-12C28,-11 28,0 21,1C28,2 28,12 20,13C26,15 25,24 17,24C20,28 17,34 10,34C-6,36 -18,30 -21,18Z', K, 4.5) + line('M4,1H20M4,13H19M4,24H16', C.ink, 3.6), m ? 'translate(228 238) scale(-1 1) rotate(-6)' : 'translate(92 238) rotate(-6)');
const carlos = tee(navy, 252, .98) + line('M70,276C74,290 74,300 72,320M250,276C246,290 246,300 248,320', C.ink, 4)
  + p('M133,180V222C139,244 181,244 187,222V180Z', K, 4) + el('path', { d: 'M135,196C148,214 172,214 185,196V212C174,228 146,228 135,212Z', fill: Kd, opacity: .55 }) + collar(250, '#1a274d')
  + g(e(214, 138, 11, 16, K, 4) + line('M212,132q6,2 3,11', Kd, 3)
    + p('M106,122C104,82 128,60 158,60C190,60 212,82 211,124C211,148 209,166 201,180C192,198 176,209 157,209C140,209 124,199 115,182C108,168 106,148 106,122Z', K, 5)
    + p('M104,122C98,82 124,53 160,53C197,54 221,84 214,132C212,136 208,136 206,132C205,112 202,102 195,94C176,83 138,83 119,94C113,101 110,110 109,122C108,125 105,125 104,122Z', C.ink, 2)
    + line('M140,157C134,163 139,168 145,165M165,157C171,163 166,168 160,165M148,167q4,2.5 8,0', Kd, 4.5)
    + p('M123,172C139,180 169,179 185,169C181,184 169,190 155,190C141,190 128,185 123,172Z', C.white, 4) + line('M145,198q10,3 19,-1', Kd, 4)
    + line('M119,173q2,-5 5,-6M189,171q-1,-6 -5,-7', C.ink, 4) + line('M136,168C143,165 149,167 155,168.5C161,167 168,165 174,166', '#3a1c14', 3)
    + eye(131, 136, 11, 8.5, -4.5) + eye(177, 136, 11, 8.5, -4.5)
    + line('M118,119C124,111 138,110 146,116M163,116C171,109 186,110 193,118', C.ink, 7.5), 'translate(1 -4) rotate(-4 160 140)')
  + thumb(0) + thumb(1);
medal('team-test.svg', carlos, { petal: C.orange, dot: C.lime }, '#8fd8cf');
