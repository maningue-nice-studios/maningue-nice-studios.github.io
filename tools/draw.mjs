// Draws every picture on the page: node tools/draw.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { C, p, c, e, line, limb, g, el, r, text, sign, ring } from './ink.mjs'; import * as K from './cast.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), art = path.join(root, 'art'); fs.mkdirSync(art, { recursive: true });
const svg = (vb, inner, o = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${o}>${inner}</svg>`;
const save = (n, s) => { fs.writeFileSync(path.join(art, n), s.replace(/(\d\.\d)\d+/g, '$1')); };
const at = (s, x, y, k = 1, o = {}) => g(s, `translate(${x} ${y}) scale(${k})`, o);
const flip = (s, x, y, k = 1) => g(s, `translate(${x} ${y}) scale(${-k} ${k})`);

// ---- cloth: borders and all-over prints --------------------------------------
const eyes = (W, H, a, b, d, lw) => { // two crossing waves with an eye in each gap
  const w = s => `M${-W / 2},${H / 2}C${-W / 4},${H / 2 - s * H * .62} ${-W / 4},${H / 2 - s * H * .62} 0,${H / 2}S${W / 4},${H / 2 + s * H * .62} ${W / 2},${H / 2}S${W * .75},${H / 2 - s * H * .62} ${W},${H / 2}S${W * 1.25},${H / 2 + s * H * .62} ${W * 1.5},${H / 2}`;
  let o = ''; for (const x of [W / 4, W * .75]) { o += el('path', { d: `M${x - W * .17},${H / 2}Q${x},${H * .16} ${x + W * .17},${H / 2}Q${x},${H * .84} ${x - W * .17},${H / 2}Z`, fill: b }) + el('circle', { cx: x, cy: H / 2, r: H * .1, fill: d }); }
  return o + el('path', { d: w(1), fill: 'none', stroke: a, 'stroke-width': lw }) + el('path', { d: w(-1), fill: 'none', stroke: a, 'stroke-width': lw });
};
const bg = (w, h, f) => el('rect', { width: w, height: h, fill: f });
const border1 = (g0, a, b, d) => svg('0 0 120 60', bg(120, 60, g0) + g(eyes(120, 44, a, b, d, 6), 'translate(0 8)') + bg(120, 5, a) + el('rect', { y: 55, width: 120, height: 5, fill: a }), ' width="120" height="60"');
const border2 = (g0, a, b, d) => svg('0 0 60 60', bg(60, 60, g0) + el('path', { d: 'M0,8H60L30,40Z', fill: a }) + el('path', { d: 'M0,52L30,20L60,52Z', fill: b, opacity: 0 }) + el('path', { d: 'M-30,52L0,20L30,52ZM30,52L60,20L90,52Z', fill: b }) + el('circle', { cx: 30, cy: 18, r: 5, fill: d }) + el('circle', { cx: 0, cy: 42, r: 5, fill: d }) + el('circle', { cx: 60, cy: 42, r: 5, fill: d }) + bg(60, 5, a) + el('rect', { y: 55, width: 60, height: 5, fill: a }), ' width="60" height="60"');
const border3 = (g0, a, b, d) => svg('0 0 80 60', bg(80, 60, g0) + el('path', { d: 'M0,30L20,8L40,30L20,52ZM40,30L60,8L80,30L60,52Z', fill: a }) + el('path', { d: 'M8,30L20,17L32,30L20,43ZM48,30L60,17L72,30L60,43Z', fill: b }) + [20, 60].map(x => el('circle', { cx: x, cy: 30, r: 5, fill: d })).join('') + [0, 40, 80].map(x => el('circle', { cx: x, cy: 12, r: 3.4, fill: b }) + el('circle', { cx: x, cy: 48, r: 3.4, fill: b })).join('') + bg(80, 5, a) + el('rect', { y: 55, width: 80, height: 5, fill: a }), ' width="80" height="60"');
save('edge-road.svg', border1(C.red, C.ink, C.gold, C.ink)); save('edge-sea.svg', border1(C.cream, C.ink, C.red, C.gold)); save('edge-tri.svg', border2(C.gold, C.red, C.ink, C.cream)); save('edge-pink.svg', border3(C.pink, C.ink, C.gold, C.red)); save('edge-leaf.svg', border2(C.lime, C.ink, C.gold, C.red)); save('edge-dia.svg', border3(C.cream, C.red, C.gold, C.ink));
save('print-gold.svg', svg('0 0 140 110', eyes(140, 110, '#f7a200', '#f7a200', C.gold, 7) + [0, 70, 140].map(x => el('circle', { cx: x, cy: 0, r: 7, fill: '#f7a200' }) + el('circle', { cx: x, cy: 110, r: 7, fill: '#f7a200' })).join(''), ' width="140" height="110"'));
save('print-sea.svg', svg('0 0 180 80', eyes(180, 80, '#089090', '#089090', C.sea, 6) + [0, 90, 180].map(x => el('circle', { cx: x, cy: 0, r: 6, fill: '#089090' }) + el('circle', { cx: x, cy: 80, r: 6, fill: '#089090' })).join(''), ' width="180" height="80"'));
save('print-pink.svg', svg('0 0 90 90', [[22, 22], [67, 67]].map(([x, y]) => el('path', { d: `M${x},${y - 17}L${x + 17},${y}L${x},${y + 17}L${x - 17},${y}Z`, fill: '#ff74a0' }) + el('circle', { cx: x, cy: y, r: 6, fill: C.pink })).join('') + [[67, 22], [22, 67]].map(([x, y]) => el('circle', { cx: x, cy: y, r: 6, fill: '#ff74a0' })).join(''), ' width="90" height="90"'));

// ---- round frame, like the portraits on a commemorative capulana ----------------
function frame(cx, cy, a, b, { petal = C.red, band = C.ink, dot = C.gold, inner = C.white, n = 44, R = 15 } = {}) {
  const pts = []; let L = 0, prev = null; const M = 720;
  for (let i = 0; i <= M; i++) { const t = i / M * Math.PI * 2, q = [cx + (a + 24) * Math.cos(t), cy + (b + 24) * Math.sin(t)]; if (prev) L += Math.hypot(q[0] - prev[0], q[1] - prev[1]); pts.push([...q, L]); prev = q; }
  const along = (k, off = 0) => { const t = pts.find(q => q[2] >= L * k) || pts[M]; return t; };
  const dots = (N, f) => Array.from({ length: N }, (_, i) => f(along((i + .5) / N))).join('');
  return dots(n, q => c(q[0], q[1], R, petal, 5)) + e(cx, cy, a + 24, b + 24, band, 0) + dots(n, q => c(cx + (q[0] - cx) * (a + 12) / (a + 24), cy + (q[1] - cy) * (b + 12) / (b + 24), 5, dot, 0)) + e(cx, cy, a + 3, b + 3, inner, 0);
}

// ---- lettering -----------------------------------------------------------------
const arch = (cx, W, y0, cap, dropTop, dropBase) => (x, y) => { const u = (x - cx) / (W / 2), k = -y / cap; const base = y0 + dropBase * u * u, top = y0 - cap + dropTop * u * u; return [x, base + (top - base) * k]; };
function word(s, size, cx, y0, W, dt, db, o = {}) {
  let k = size; for (let i = 0; i < 4; i++) k *= W / text(s, k, { track: k * .02 }).w;
  const cap = k * .72, t = text(s, k, { x: cx, anchor: 'middle', track: k * .02, warp: arch(cx, W, y0, cap, dt, db) });
  return { cap, art: sign(t.d, o) };
}
const ribbon = (cx, y, s = 1) => { const t = text('STUDIOS', 30, { anchor: 'middle', track: 7 }); return at(p('M-138,-8L-104,-8L-104,34L-138,34L-122,13ZM138,-8L104,-8L104,34L138,34L122,13Z', '#9d0c1c', 5) + p('M-114,-20H114V24H-114Z', C.red, 5) + el('path', { d: t.d, fill: C.white, transform: 'translate(3 13)' }), cx, y, s); };

// ---- people --------------------------------------------------------------------
const cob = K.person({ skin: C.s2, top: C.orange, legs: C.indigo, back: [[30, -80], [40, -122]], front: [[-52, -62], [-86, -88]], legB: [[14, 24], [8, 48]], legF: [[-14, 20], [-12, 46]], sh: [-16, -62], hd: { cap: C.gold, open: true }, holdF: p('M-20,-12L6,-20L12,-6L-14,2Z', C.lime, 3) + p('M-24,-4L4,-10L8,3L-18,9Z', '#e8d9a0', 3) });
const push = K.person({ skin: C.s1, top: C.pink, legs: C.leaf, shorts: true, back: [[-40, -48], [-76, -46]], front: [[-44, -40], [-80, -34]], legB: [[34, 34], [64, 58], 40], legF: [[-22, 34], [-4, 72], 4], sh: [-34, -56], hd: {} });

// ---- the big picture --------------------------------------------------------------
const stars = [[330, 230], [390, 285], [460, 215], [540, 260], [610, 205], [760, 215], [830, 270], [900, 240], [960, 300], [690, 262], [300, 300]];
const waves = (x0, x1, y, gap, cls) => { let d = `M${x0},${y}`; for (let x = x0; x < x1; x += gap) d += `q${gap / 4},-9 ${gap / 2},0t${gap / 2},0`; return line(d, C.white, 4, { opacity: .55, class: cls }); };
function sky(cx, cy, a, b, hz, id, sun) {
  return el('clipPath', { id }, el('ellipse', { cx, cy, rx: a, ry: b })) + g(
    el('rect', { x: cx - a, y: cy - b, width: 2 * a, height: 2 * b, class: 'sky' })
    + g(ring(22, t => el('path', { d: `M${sun[0]},${sun[1]}L${r(sun[0] + 700 * Math.cos(t))},${r(sun[1] + 700 * Math.sin(t))}L${r(sun[0] + 700 * Math.cos(t + .14))},${r(sun[1] + 700 * Math.sin(t + .14))}Z` })), '', { class: 'rays' })
    + g(stars.map(([x, y], i) => c(cx - 650 + x, cy - 400 + y, i % 3 ? 3 : 5, C.cream, 0)).join(''), '', { class: 'stars' })
    + g(c(0, 0, sun[2], 'var(--sun)', 5) + g(c(-sun[2] * .3, -sun[2] * .2, sun[2] * .18, '#e3cf9a', 0) + c(sun[2] * .25, sun[2] * .25, sun[2] * .24, '#e3cf9a', 0) + c(sun[2] * .3, -sun[2] * .4, sun[2] * .1, '#e3cf9a', 0), '', { class: 'moon' }), `translate(${sun[0]} ${sun[1]})`, { id: id + 'sun', class: 'sun' })
    + el('rect', { x: cx - a, y: hz, width: 2 * a, height: 600, class: 'water' })
    + line(`M${cx - a},${hz}H${cx + a}`, C.ink, 4), '', { 'clip-path': `url(#${id})` });
}
// ---- who takes turns in the big picture ---------------------------------------------
// data-on names the turns (TURNS in games.js) a thing is there for. "drive" comes in from the right and leaves to the left, "fade" just appears.
const act = (on, cls, inner) => g(inner, '', { class: 'act ' + cls, 'data-on': on });
const tap = (href, label, inner) => el('a', { href, class: 'tap', 'aria-label': label, tabindex: -1 }, inner);
const giant = (id, label, ground, star) => act(id, 'fade', ground) + act(id, 'drive', tap('#giants', label, star));
const grass = (pts, h = 1) => pts.map(([x, y]) => line(`M${x},${y}q-6,${-16 * h} 2,${-32 * h}M${x + 8},${y}q8,${-12 * h} 6,${-26 * h}`, C.leaf, 5)).join('');
const plain = (cx, a, hz, trees) => el('rect', { x: cx - a, y: hz, width: 2 * a, height: 600, class: 'grass' }) + el('path', { d: `M${cx - a},${hz}C${cx - a * .7},${hz - a * .1} ${cx - a * .4},${hz - a * .11} ${cx - a * .1},${hz}S${cx + a * .5},${hz - a * .08} ${cx + a},${hz}Z`, fill: C.leaf, stroke: C.ink, 'stroke-width': 4 }) + line(`M${cx - a},${hz}H${cx + a}`, C.ink, 4) + trees.map(t => at(K.acacia(t[2]), t[0], t[1])).join('');
const beach = (cx, a, y) => el('path', { d: `M${cx - a},${y}C${cx - a * .5},${y - 14} ${cx - a * .1},${y + 14} ${cx + a * .3},${y}S${cx + a * .8},${y - 8} ${cx + a},${y}V${y + 500}H${cx - a}Z`, class: 'beach', stroke: C.ink, 'stroke-width': 4 });
const tracks = (x, y, n, d) => Array.from({ length: n }, (_, i) => line(`M${x + i * d},${r(y - i * d * .16)}l${d * .4},${-d * .7}M${x + i * d + 6},${r(y + d * .9 - i * d * .16)}l${d * .4},${d * .7}`, C.wood, 4)).join('');
const house = (x, y, w, h) => p(`M${x},${y}H${x + w}V${y + h}H${x}Z`, '#cfc7d6', 5) + p(`M${x - 14},${y - 16}H${x + w + 14}V${y + 4}H${x - 14}Z`, C.cream, 5) + [.12, .4, .68].map(k => p(`M${r(x + w * k)},${y + 34}h${r(w * .14)}v${r(w * .13)}h${r(-w * .14)}z`, C.ink, 0)).join('');
const lioness = K.lion({ mane: '', col: '#eab65c', dark: '#cf9640' });
const runner = K.person({ skin: C.s2, top: C.orange, legs: C.indigo, back: [[30, -50], [52, -74]], front: [[-48, -48], [-82, -72]], legB: [[34, 20], [72, 10], 70], legF: [[-36, 26], [-44, 68], -6], sh: [-18, -62], hd: { cap: C.gold, open: true }, holdF: at(K.sandwich(.74), -2, -16) });
const mamaBread = K.person({ skin: C.s1, top: C.pink, skirt: C.leaf, back: [[30, -44], [14, -26]], front: [[-38, -62], [-52, -96]], sh: [-4, -66], hd: { hair: 'wrap', cap: C.red, open: true }, apron: C.white });
const breadStall = p('M508,300H640V372H508Z', C.wood, 4) + line('M508,320H640', C.ink, 3) + p('M480,186C500,130 560,112 584,112C610,112 668,130 690,186C668,176 650,176 636,186C620,176 604,176 584,186C566,176 550,176 534,186C518,176 500,176 480,186Z', C.red, 5) + p('M534,186C540,150 562,118 584,112C606,118 630,150 636,186C620,176 604,176 584,186C566,176 550,176 534,186Z', C.cream, 4) + line('M584,186V300', C.ink, 7) + [530, 552, 574, 596, 618].map((x, i) => c(x, 292 - (i % 2) * 3, 11, '#8a4513', 3.5)).join('') + [541, 563, 585, 607].map(x => c(x, 276, 11, '#8a4513', 3.5)).join('');
const breadTable = el('rect', { x: 498, y: 316, width: 150, height: 56, fill: C.wood, stroke: C.ink, 'stroke-width': 4 }) + line('M498,336H648M548,318V370M598,318V370', C.ink, 3);
const beachRunner = K.person({ skin: C.s3, top: C.gold, stripe: C.red, legs: C.sea, back: [[-38, -84], [-32, -122]], front: [[34, -40], [40, -8]], legB: [[34, 20], [72, 10], 70], legF: [[-36, 26], [-44, 68], -6], sh: [-14, -62], hd: { hair: 'braids', open: true }, holdF: g(p('M-16,8C-30,40 -22,62 2,62C28,62 32,38 18,8L22,-4L-20,-4Z', C.cream, 4) + line('M-14,10H16', C.red, 5), 'translate(2 4)') });
const crowHat = at(beachRunner, 0, 0, 1.2) + at(K.crow({ fly: false }), -22, -178, .8);
const bin = p('M-34,-72H34L26,0H-26Z', C.leaf, 5) + p('M-40,-84H40V-70H-40Z', C.lime, 4) + line('M-14,-60L-11,-12M14,-60L11,-12', C.ink, 4);
const speed = line('M0,0h64M24,24h54M4,48h40', C.white, 7);
const bearing = (x, y, R = 17) => g(c(0, 0, R, C.grey, 5) + c(0, 0, R * .5, C.ink, 0) + g(ring(7, t => c(Math.cos(t) * R * .72, Math.sin(t) * R * .72, 2.4, C.white, 0)), '', { class: 'spin' }) + c(0, 0, R * .24, C.wood, 2), `translate(${x} ${y})`);
const spark = (x, y, a, s = 1) => g(p('M0,-4L26,0L0,4L-6,0Z', C.gold, 0) + p('M0,-2L15,0L0,2Z', C.white, 0), `translate(${x} ${y}) rotate(${a}) scale(${s})`);
const sparks = [[0, 0, -8, 1.5], [6, -6, -28, 1.25], [2, -10, -52, 1], [34, -8, -14, 1], [30, -24, -36, .8], [52, -2, 0, .9], [58, -22, -24, .7]].map(q => spark(...q)).join('');
const kid = limb('M26,-52L-20,-84L-66,-50', C.s2, 15) + limb('M26,-52L-8,-75', C.sea, 22) + p('M-60,-56L-78,-72C-86,-70 -86,-58 -80,-46L-66,-42Z', C.red, 4)
  + p('M12,-46C8,-74 16,-104 28,-114C42,-118 56,-110 58,-98C60,-78 54,-58 50,-46Z', C.orange, 5) + line('M20,-84C32,-80 46,-82 57,-86', C.gold, 7) + at(K.head(C.s2, { hair: 'short', open: true }), 36, -106, 1.32)
  + line('M-46,-84L-98,-36', C.ink, 7) + line('M-46,-84L-98,-36', C.cream, 3) + limb('M34,-100L2,-74L-42,-86', C.s2, 13) + limb('M34,-100L16,-86', C.orange, 18) + c(-46, -86, 9, C.s2, 4);
const cart = p('M-70,-26H-52V-8H-70ZM52,-26H70V-8H52Z', C.road, 4) + p('M-108,-44H84V-26H-108Z', C.wood, 5) + line('M-96,-35H-30M-10,-35H70', C.ink, 2.5) + kid + bearing(-61, -8) + bearing(61, -8);
const tchovaRun = g(K.tchova(), '', { class: 'jolt' }) + at(push, 282, -74);
const bus = (load) => at(g(K.chapa({ who: act(load, 'fade', cob) }) + at(K.crow({ fly: false }), 150, -34, .8), '', { class: 'idle' }) + g(p('M-16,132L-330,96L-330,196L-16,150Z', C.cream, 0, { opacity: .3 }), '', { class: 'beam' }), 0, 0);
const SEA = 'vilankulo bilene ponto tchova corvo rolamentos';
const shade = (x, y, a) => e(x, y, a, 9, C.ink, 0, { opacity: .4 });
{
  const W = word('MANINGUE NICE', 150, 650, 148, 1150, 34, 92, { depth: 14, line: 8 });
  const wide = frame(650, 408, 392, 232, { n: 58, R: 17 }) + sky(650, 408, 392, 232, 338, 'mw', [790, 290, 46])
    + g(act(SEA, 'fade', at(K.dhow(.62), 935, 342) + at(K.dhow(.38), 590, 340)) + waves(262, 1040, 372, 60, 'wv') + waves(240, 1060, 420, 84, 'wv w2') + waves(240, 1060, 500, 96, 'wv')
      + giant('vilankulo', 'Vilankulo', beach(650, 392, 548) + grass([[300, 566], [340, 572], [520, 570], [560, 574], [610, 570], [660, 572]]), at(K.dugong(), 560, 380, .5) + at(g(K.dugong(), '', { class: 'swim' }), 312, 448, 1.1))
      + giant('gorongosa', 'Gorongosa', plain(650, 392, 338, [[330, 372, .8], [930, 366, .7], [1000, 390, .9]]) + house(336, 476, 394, 130) + grass([[300, 574]]), at(lioness, 346, 459, .66) + at(K.lion(), 506, 459, .82))
      + giant('inhaca', 'Maputo to Inhaca', plain(650, 392, 338, [[318, 384, .8], [900, 362, .6], [980, 380, .8]]) + grass([[290, 520], [330, 570], [560, 560], [690, 540], [660, 480]]), at(K.elephant(), 590, 484, .7) + at(K.elephant(), 350, 440, 1.3))
      + giant('bilene', 'Bilene', beach(650, 392, 400) + tracks(560, 520, 13, 26), at(K.turtle(), 336, 476, 1.2)), '', { 'clip-path': 'url(#mw)' })
    + el('rect', { x: -3000, y: 574, width: 7300, height: 20, fill: C.cream, stroke: C.ink, 'stroke-width': 5 }) + line('M-3000,584H4300', C.red, 6, { 'stroke-dasharray': '22 22' })
    + at(K.palm(290), 84, 584) + at(K.palm(250, .9), 1206, 584) + at(K.palm(190, .8), -90, 584) + at(K.palm(300, .95), 1420, 584)
    + el('rect', { x: -3000, y: 594, width: 7300, height: 900, class: 'road' }) + line('M-3000,712H4300', C.gold, 9, { 'stroke-dasharray': '70 60', class: 'dash' })
    + ribbon(650, 182, 1.06) + W.art
    + tap('#giants', 'Giants of Mozambique', at(g(K.plane(), 'rotate(-5)', { class: 'bob' }), 158, 300, .98))
    + tap('#corvo', 'Crow game', at(g(K.crow({ open: true }), '', { class: 'bob b2' }), 1120, 318, .95) + at(g(K.crow(), '', { class: 'bob' }), 1010, 246, .62))
    + act('ponto', 'drive', tap('#ponto', 'Ponto Final', at(breadStall + at(mamaBread, 604, 322, 1) + breadTable, -300, 240) + shade(536, 690, 70) + flip(runner, 536, 610, 1.1)))
    + act('tchova', 'drive', tap('#tchova', 'Tchova Xita Duma Race!!', shade(330, 690, 150) + shade(530, 690, 60) + at(tchovaRun, 322, 690, .98)))
    + act('corvo', 'drive', tap('#corvo', 'Crow game', at(bin, 258, 690, 1.1) + shade(470, 690, 76) + at(crowHat, 470, 604, 1) + at(K.crow({ open: true }), 330, 470, .8)))
    + act('rolamentos', 'drive', tap('#rolamentos', 'Rolamentos', shade(420, 690, 120) + at(speed, 536, 540) + at(sparks, 500, 686) + at(cart, 412, 690, 1.24)))
    + g(shade(930, 694, 260) + at(bus('vilankulo gorongosa inhaca bilene tchova corvo rolamentos'), 702, 458, 1.06), '', { class: 'chapa', id: 'chapa-w' });
  const A = word('MANINGUE', 90, 195, 92, 366, 12, 40, { depth: 9, line: 6 }), B = word('NICE', 110, 195, 172, 214, 16, 26, { depth: 9, line: 6 }), withBus = 'ponto vilankulo gorongosa inhaca bilene';
  const tall = frame(195, 356, 158, 168, { n: 34, R: 13 }) + sky(195, 356, 158, 168, 316, 'mt', [283, 268, 25])
    + g(act(SEA, 'fade', at(K.dhow(.4), 128, 318)) + waves(30, 360, 336, 44, 'wv') + waves(20, 370, 408, 60, 'wv w2')
      + giant('vilankulo', 'Vilankulo', '', at(K.dugong(), 196, 336, .36) + at(g(K.dugong(), '', { class: 'swim' }), 74, 380, .82))
      + giant('gorongosa', 'Gorongosa', plain(195, 158, 316, [[86, 344, .5], [330, 340, .5]]) + house(104, 418, 238, 130), at(K.lion(), 116, 406, .72))
      + giant('inhaca', 'Maputo to Inhaca', plain(195, 158, 316, [[66, 340, .45], [336, 336, .4]]), at(K.elephant(), 262, 388, .44) + at(K.elephant(), 128, 372, .76))
      + giant('bilene', 'Bilene', beach(195, 158, 352) + tracks(262, 396, 6, 18), at(K.turtle(), 112, 382, .78)), '', { 'clip-path': 'url(#mt)' })
    + el('rect', { x: -900, y: 498, width: 2200, height: 14, fill: C.cream, stroke: C.ink, 'stroke-width': 4 }) + line('M-900,505H1300', C.red, 4, { 'stroke-dasharray': '14 14' })
    + at(K.palm(230, .8), -6, 505) + at(K.palm(180, .72), 356, 505)
    + el('rect', { x: -900, y: 512, width: 2200, height: 900, class: 'road' }) + line('M-900,628H1300', C.gold, 6, { 'stroke-dasharray': '44 38', class: 'dash' })
    + A.art + B.art + ribbon(195, 200, .72)
    + tap('#giants', 'Giants of Mozambique', at(g(K.plane(), 'rotate(-5)', { class: 'bob' }), 14, 262, .52))
    + tap('#corvo', 'Crow game', at(g(K.crow({ open: true }), '', { class: 'bob b2' }), 318, 334, .52))
    + act('tchova', 'drive', tap('#tchova', 'Tchova Xita Duma Race!!', shade(196, 606, 160) + at(tchovaRun, 108, 606, .78)))
    + act('corvo', 'drive', tap('#corvo', 'Crow game', at(bin, 64, 594, 1) + shade(212, 610, 90) + at(crowHat, 212, 502, 1.3) + at(K.crow({ open: true }), 88, 430, .7)))
    + act('rolamentos', 'drive', tap('#rolamentos', 'Rolamentos', shade(196, 608, 150) + at(speed, 312, 452, .8) + at(sparks, 300, 602) + at(cart, 206, 606, 1.55)))
    + act(withBus, 'drive', g(shade(196, 604, 170) + at(bus(withBus), 36, 444, .72), '', { class: 'chapa', id: 'chapa-t' }));
  const fix = (s, k) => s.replace(/id="(cb|cw)"/g, `id="$1${k}"`).replace(/url\(#(cb|cw)\)/g, `url(#$1${k})`);
  const hero = svg('0 0 1300 740', fix(wide, 'w'), ' class="wide" aria-hidden="true"') + '\n' + svg('0 0 390 660', fix(tall, 't'), ' class="tall" aria-hidden="true"');
  const f = path.join(root, 'index.html'); if (fs.existsSync(f)) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/<!--hero-->[\s\S]*<!--\/hero-->/, () => '<!--hero-->\n' + hero.replace(/(\d\.\d)\d+/g, '$1') + '\n<!--/hero-->'));
}

// ---- the street games -----------------------------------------------------------
const clipBox = (inner, w, h) => el('clipPath', { id: 'box' }, el('rect', { width: w, height: h })) + g(inner, '', { 'clip-path': 'url(#box)' });
{ // Ponto Final: green light, bread in hand, chapa already leaving
  const run = runner, mama = mamaBread, stall = breadStall;
  const sun = ring(20, t => el('path', { d: `M300,250L${r(300 + 700 * Math.cos(t))},${r(250 + 700 * Math.sin(t))}L${r(300 + 700 * Math.cos(t + .15))},${r(250 + 700 * Math.sin(t + .15))}Z`, fill: '#ffc94f' }));
  const shop = (x, w, h, f, n) => p(`M${x},330V${330 - h}H${x + w}V330Z`, f, 4) + Array.from({ length: n }, (_, i) => p(`M${x + 14 + i * 34},${330 - h + 18}h18v22h-18z`, '#22566a', 3)).join('');
  const light = p('M452,372V196h12V372Z', C.road, 4) + p('M432,80H484V200H432Z', C.ink, 4) + c(458, 104, 15, '#5b2430', 0) + c(458, 140, 15, '#5a4520', 0) + c(458, 176, 15, '#3dd66b', 0) + c(458, 176, 21, 'none', 0, { stroke: '#3dd66b', 'stroke-width': 4, opacity: .55 });
  save('ponto-final.svg', svg('0 0 640 460', clipBox(bg(640, 460, C.gold) + sun + shop(0, 120, 150, C.cream, 3) + shop(112, 96, 210, C.pink, 2) + shop(300, 120, 120, C.cream, 3) + shop(408, 260, 170, '#8fd8cf', 7) + at(K.palm(200, .8), 262, 332) + el('rect', { y: 326, width: 640, height: 20, fill: C.cream, stroke: C.ink, 'stroke-width': 4 }) + el('rect', { y: 346, width: 640, height: 120, fill: C.road }) + line('M-20,440H660', C.gold, 8, { 'stroke-dasharray': '56 44' }) + light + stall + at(mama, 604, 322, 1.05) + breadTable
    + e(60, 410, 220, 9, C.ink, 0, { opacity: .4 }) + at(K.chapa({ stripe: C.sea, route: '' }), -262, 170, 1.05) + at(line('M0,0h34M-8,20h46M4,40h28', C.white, 6), 222, 250) + e(372, 424, 70, 8, C.ink, 0, { opacity: .4 }) + at(run, 372, 332, 1.22) + at(line('M0,0h40M12,22h36M2,44h30', C.white, 6), 446, 254), 640, 460)));
}
{ // Tchova: loaded, fast, coconuts flying
  const car = (f, x, y, k) => at(p('M4,70L10,36C40,30 56,24 74,4H176C196,8 210,24 224,38C246,40 254,48 254,72Z', f, 5) + p('M62,36L86,12H122V36Z', '#22566a', 4) + p('M132,12H172C184,16 194,28 200,36H132Z', '#22566a', 4) + p('M6,44h14v12h-16z', C.gold, 3) + K.wheel(62, 74, 23) + K.wheel(196, 74, 23), x, y, k);
  const push2 = K.person({ skin: C.s1, top: C.red, legs: C.sea, shorts: true, back: [[-40, -48], [-76, -46]], front: [[-44, -40], [-80, -34]], legB: [[34, 30], [70, 44], 50], legF: [[-26, 32], [-6, 72], 4], sh: [-34, -56], hd: { cap: C.lime, open: true } });
  const stripes = Array.from({ length: 9 }, (_, i) => el('path', { d: `M${-60 + i * 90},0h45L${-160 + i * 90},300h-45Z`, fill: '#ff9b5c' })).join('');
  save('tchova.svg', svg('0 0 640 460', clipBox(bg(640, 460, C.orange) + stripes + at(K.palm(210, .86), 84, 286) + at(K.palm(170, .8), 560, 286) + p('M-10,196H130V290H-10ZM180,220H330V290H180ZM430,206H660V290H430Z', C.cream, 4) + p('M-10,196H136L126,222H-10ZM176,220H336L326,244H186ZM424,206H660V232H434Z', C.leaf, 4) + p('M30,240h34v48h-34zM220,252h30v36h-30zM500,244h40v44h-40z', C.ink, 0)
    + el('rect', { y: 286, width: 640, height: 180, fill: C.road }) + line('M-20,318H660', C.white, 5, { 'stroke-dasharray': '40 34' }) + car(C.sea, 340, 206, .8) + car(C.pink, -96, 218, .92) + e(270, 424, 170, 10, C.ink, 0, { opacity: .4 }) + g(at(K.tchova(), 236, 424, 1.14), 'rotate(4 236 424)') + at(push2, 566, 338, 1.16)
    + K.coconut(150, 142, 19) + K.coconut(268, 104, 19) + K.coconut(372, 150, 19, C.wood) + K.coconut(438, 92, 19) + K.coconut(82, 372, 19) + line('M182,164l14,18M286,134l4,24M396,176l-8,16M452,122l8,20', C.white, 5) + at(line('M0,0h44M14,24h30M4,48h40', C.white, 6), 372, 400), 640, 460)));
}
{ // The crow game: a crow for a hat, more on the way, a beach to clean
  const run = beachRunner;
  const sky2 = ring(18, t => el('path', { d: `M470,210L${r(470 + 700 * Math.cos(t))},${r(210 + 700 * Math.sin(t))}L${r(470 + 700 * Math.cos(t + .17))},${r(210 + 700 * Math.sin(t + .17))}Z`, fill: '#ff9dbd' }));
  const bottle = g(p('M-8,0V-30L-4,-38V-48H4V-38L8,-30V0Z', '#9fe3e6', 4) + p('M-8,-10H8V-24H-8Z', C.red, 0), 'rotate(70)'), can = p('M-10,0V-26H10V0Z', C.grey, 4) + p('M-10,-8H10V-18H-10Z', C.red, 3);
  save('corvo.svg', svg('0 0 640 460', clipBox(bg(640, 460, C.pink) + sky2 + c(470, 210, 46, C.red, 5) + el('rect', { y: 214, width: 640, height: 90, fill: C.sea, stroke: C.ink, 'stroke-width': 4 }) + waves(-10, 660, 240, 60) + waves(-30, 680, 272, 78) + at(K.dhow(.55), 330, 218) + el('path', { d: 'M-10,300C100,286 220,306 330,296S560,290 650,300V470H-10Z', fill: C.sand, stroke: C.ink, 'stroke-width': 4 }) + line('M-10,316C100,302 220,322 330,312S560,306 650,316', C.white, 6)
    + at(K.palm(270), 580, 420) + at(bin, 108, 424, 1.1) + at(bottle, 236, 436) + at(can, 470, 440) + at(can, 196, 404, .8) + e(356, 430, 80, 8, C.ink, 0, { opacity: .3 }) + at(run, 356, 338, 1.24) + at(K.crow({ fly: false }), 334, 158, .82) + at(K.crow({ open: true }), 494, 96, 1) + at(K.crow({ open: true }), 236, 214, .5) + at(K.crow(), 168, 92, .8) + at(K.crow(), 78, 190, .56), 640, 460)));
}
{ // Rolamentos: a plank, four old ball bearings, and a steep pavement full of people
  const gy = x => 322 - (x - 320) * .2126, up = (s, x, k = 1, dy = 0) => at(s, x, r(gy(x) + dy), k);
  const rays = ring(16, t => el('path', { d: `M150,96L${r(150 + 800 * Math.cos(t))},${r(96 + 800 * Math.sin(t))}L${r(150 + 800 * Math.cos(t + .19))},${r(96 + 800 * Math.sin(t + .19))}Z`, fill: '#4fcfc4' }));
  const block = (x, w, h, col, door) => { const b = gy(x) + 30, t = gy(x + w / 2) - h; let o = p(`M${x},${r(b)}V${r(t)}H${x + w}V${r(b)}Z`, col, 4) + p(`M${x - 5},${r(t - 12)}H${x + w + 5}V${r(t + 2)}H${x - 5}Z`, C.cream, 4);
    for (let i = 0; i < 2; i++) for (let y = t + 20; y < gy(x + w) - 92; y += 50) o += el('rect', { x: r(x + w * (.16 + i * .42)), y: r(y), width: r(w * .26), height: 28, fill: '#22566a', stroke: C.ink, 'stroke-width': 4 }); return o; };
  const tomato = (x, y, R = 9) => c(x, y, R, C.red, 3.5) + line(`M${x - 3},${y - R + 1}l3,3l4,-3`, C.leaf, 3);
  const stall = line('M0,4V-150', C.ink, 9) + line('M0,4V-150', C.cream, 4) + p('M-74,-128C-62,-176 -26,-190 0,-190C26,-190 62,-176 74,-128C62,-136 50,-136 37,-128C25,-136 12,-136 0,-128C-12,-136 -25,-136 -37,-128C-50,-136 -62,-136 -74,-128Z', C.gold, 5) + p('M0,-190C-20,-172 -34,-150 -37,-128C-25,-136 -12,-136 0,-128C12,-136 25,-136 37,-128C34,-150 20,-172 0,-190Z', C.red, 4)
    + p('M-62,-46H62V14H-62Z', C.wood, 5) + line('M-62,-24H62M-22,-44V12M22,-44V12', C.ink, 3) + [[-44, -54], [-24, -54], [-4, -54], [-34, -69], [-14, -69], [-24, -84]].map(q => tomato(...q, 10)).join('') + [[24, -54], [44, -54], [34, -68]].map(q => c(q[0], q[1], 10, C.lime, 3.5)).join('');
  const mama = K.person({ skin: C.s2, top: C.pink, skirt: C.gold, sh: [2, -66], back: [[34, -86], [40, -122]], front: [[-30, -88], [-38, -124]], hd: { hair: 'wrap', cap: C.red, open: true } });
  const seller = K.person({ skin: C.s1, top: C.gold, legs: C.indigo, sh: [4, -66], back: [[34, -80], [30, -116]], front: [[-24, -48], [-44, -72]], legB: [[16, 34], [22, 72], 0], legF: [[-12, 34], [-20, 70], 0], hd: { cap: C.gold, open: true } });
  save('rolamentos.svg', svg('0 0 640 460', clipBox(bg(640, 460, '#27c0b6') + rays + c(150, 96, 40, C.red, 5) + at(K.palm(190, .9), 40, 400) + block(82, 120, 118, C.pink) + block(214, 104, 168, C.cream) + block(330, 132, 126, C.gold) + block(474, 178, 176, C.orange)
    + g(el('rect', { x: -60, y: 0, width: 800, height: 118, fill: '#cfc7d6', stroke: C.ink, 'stroke-width': 4 }) + line('M-60,40H740M-60,80H740', '#a79db3', 3) + line(Array.from({ length: 12 }, (_, i) => `M${-20 + i * 64},2l-26,114`).join(''), '#a79db3', 3) + el('rect', { x: -60, y: 118, width: 800, height: 16, fill: C.cream, stroke: C.ink, 'stroke-width': 4 }) + el('rect', { x: -60, y: 134, width: 800, height: 200, fill: C.road }), `translate(-12 ${r(gy(0))}) rotate(-12)`)
    + up(stall, 104, .92, 14) + up(e(0, 0, 34, 6, C.ink, 0, { opacity: .35 }), 222, 1, 22) + g(up(mama, 214, .98, -66), 'rotate(-8 214 300)') + up(seller, 566, 1, -46)
    + g(e(6, 12, 110, 9, C.ink, 0, { opacity: .35 }) + at(line('M0,0h64M24,24h54M4,48h40', C.white, 7), 104, -150) + at(sparks, 74, 2) + at(sparks, -48, 2, .8) + cart, 'translate(372 378) rotate(-12) scale(1.18)')
    + tomato(212, 420, 11) + line('M232,414q10,-4 14,-12', C.white, 4), 640, 460)));
}
// ---- flights to come, and the team ------------------------------------------------
const medal = (n, inner, o = {}, sk = C.sea) => save(n, svg('0 0 320 320', frame(160, 160, 116, 116, { n: 26, R: 14, ...o }) + el('clipPath', { id: 'm' }, el('circle', { cx: 160, cy: 160, r: 117 })) + g(bg(320, 320, sk) + inner, '', { 'clip-path': 'url(#m)' })));
medal('vilankulo.svg', waves(0, 330, 90, 50) + waves(-20, 330, 122, 70) + el('path', { d: 'M30,226C90,204 150,226 200,214S280,214 300,222V300H20Z', fill: C.sand }) + [60, 90, 120, 210, 236, 262].map(x => line(`M${x},244q-6,-16 2,-32M${x + 8},244q8,-12 6,-26`, C.leaf, 5)).join('') + at(K.dugong(), 44, 158, .78), { petal: C.gold, dot: C.pink }, '#27c0b6');
medal('inhaca.svg', c(210, 110, 30, C.red, 4) + el('rect', { y: 150, width: 320, height: 40, fill: C.sea }) + p('M40,152C70,132 110,136 140,152Z', C.leaf, 4) + line('M0,152H320M0,188H320', C.ink, 4) + el('rect', { y: 188, width: 320, height: 130, fill: C.lime }) + at(K.elephant(), 86, 184, .72) + line('M70,262q-2,-14 4,-20M80,262q4,-10 2,-18M240,262q-2,-14 4,-20M250,262q4,-10 8,-16', C.leaf, 5), { petal: C.pink, dot: C.lime }, C.gold);
medal('bilene.svg', c(160, 128, 44, C.gold, 5) + ring(1, () => '') + el('rect', { y: 128, width: 320, height: 52, fill: C.sea, stroke: C.ink, 'stroke-width': 4 }) + waves(0, 330, 150, 46) + el('path', { d: 'M0,176C70,166 150,184 210,174S300,170 330,176V330H0Z', fill: C.sand, stroke: C.ink, 'stroke-width': 4 }) + at(K.turtle(), 66, 204, .84), { petal: C.orange, dot: C.cream }, C.pink);
save('plane.svg', svg('0 0 320 150', flip(K.plane(), 302, 82, .98)));
save('ring.svg', svg('0 0 600 600', frame(300, 300, 258, 258, { n: 50, R: 15, petal: C.gold, dot: C.cream })));
save('icon.svg', svg('0 0 100 100', c(50, 50, 48, C.gold, 0) + c(50, 50, 45, 'none', 5) + at(K.crow({ fly: false }), 54, 50, .52)));
