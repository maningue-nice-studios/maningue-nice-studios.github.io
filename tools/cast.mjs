// The cast: chapa, tchova, crow, plane, whale shark and people. Everything on the road faces left, because Mozambique
// drives on the left and the sliding door opens on the kerb side, where we are standing.
import { C, p, c, e, line, limb, g, el, r, poly, ring, text } from './ink.mjs';

export const wheel = (x, y, R, cls = '') => g(c(0, 0, R, C.ink, 0) + c(0, 0, R * .6, C.grey, 4) + ring(5, a => c(Math.cos(a) * R * .36, Math.sin(a) * R * .36, R * .09, C.ink, 0)) + c(0, 0, R * .16, C.white, 3), `translate(${x} ${y})`).replace('<g', `<g`) .replace(/^<g([^>]*)>(.*)<\/g>$/s, (_, a, b) => `<g${a}><g class="spin ${cls}">${b}</g></g>`);

const smile = (x, y, s = 1) => line(`M${x - 7 * s},${y}q${5 * s},${7 * s} ${11 * s},${2 * s}`, C.white, 3.4 * s);
// a head in three-quarter view, looking left. (0,0) is the chin side of the neck.
export function head(skin, { hair = 'short', cap, open = false, s = 1 } = {}) {
  let o = line('M4,4L3,-10', C.ink, 21) + line('M4,4L3,-10', skin, 14);
  if (hair === 'puff') o += c(13, -52, 14, C.ink, 0) + c(24, -36, 9, C.ink, 0);
  if (hair === 'wrap') o += p('M-16,-38C-20,-62 4,-74 22,-62C40,-66 40,-44 26,-38Z', cap || C.pink, 4) + c(24, -61, 8, cap || C.pink, 4);
  o += p('M-17,-32C-17,-50 -4,-58 8,-56C22,-54 28,-42 26,-28C24,-12 14,-4 2,-4C-10,-4 -17,-14 -17,-32Z', skin, 4);
  if (hair === 'short' || hair === 'puff') o += p('M-14,-42C-12,-56 0,-61 10,-58C24,-55 29,-43 26,-28C22,-30 22,-38 18,-42C8,-44 -4,-46 -14,-42Z', C.ink, 2);
  if (hair === 'braids') o += p('M-14,-42C-12,-57 0,-62 10,-59C26,-56 33,-40 31,-12C31,-2 24,-2 23,-10C23,-24 22,-38 17,-43C8,-44 -4,-46 -14,-42Z', C.ink, 2) + c(27, 0, 4, C.gold, 2);
  if (hair === 'wrap') o += p('M-17,-38C-10,-52 14,-56 27,-38C20,-42 0,-44 -17,-38Z', cap || C.pink, 3);
  if (cap && hair !== 'wrap') o += p('M-15,-42C-14,-60 2,-66 12,-63C25,-60 28,-50 27,-42Z', cap, 4) + p('M-13,-43C-24,-44 -32,-42 -35,-37C-26,-35 -14,-37 -8,-41Z', cap, 4);
  o += p('M20,-34C27,-36 30,-24 22,-21', skin, 3) + e(-7, -30, 2.6, 3.8, C.ink, 0) + e(5, -30, 2.6, 3.8, C.ink, 0) + line('M-11,-38q4,-3 8,0M2,-38q4,-3 8,0', C.ink, 2.4);
  o += open ? p('M-9,-20C-4,-18 4,-18 7,-21C7,-10 -7,-8 -9,-20Z', '#8d1020', 2.5) + line('M-7,-19.5q7,2 12,0', C.white, 2.6) : smile(-1, -18, .95);
  return g(o, `scale(${s})`);
}
// joints are [x,y]; hip is the origin. arms and legs: [joint, end]
export function person({ skin = C.s2, top = C.red, legs = C.indigo, shorts = false, back = [], front = [], legB, legF, lean = 0, sh = [-6, -66], headAt, hd = {}, skirt, shoe = C.white, stripe, holdB = '', holdF = '', apron }) {
  const L = (a, b, col) => { const d = `M${b[0]},-2L${a[0].join(',')}L${a[1].join(',')}`; const knee = a[0]; const f = a[1], foot = a[2] ?? 0;
    return (shorts ? limb(`M${knee.join(',')}L${f.join(',')}`, skin, 11) : '') + g(p('M8,-7L8,6L-20,6C-21,-1 -12,-3 -7,-8Z', shoe, 4), `translate(${f.join(' ')}) rotate(${foot})`) + (shorts ? limb(`M${b[0]},-2L${r(b[0] + (knee[0] - b[0]) * .95)},${r(-2 + (knee[1] + 2) * .95)}`, col, 19) : limb(d, col, 16)); };
  const A = (a, x) => { const [el1, h] = a, s = [sh[0] + x, sh[1] + 9]; const m = [s[0] + (el1[0] - s[0]) * .75, s[1] + (el1[1] - s[1]) * .75];
    return limb(`M${s.join(',')}L${el1.join(',')}L${h.join(',')}`, skin, 10) + c(h[0], h[1], 7, skin, 3.5) + limb(`M${s.join(',')}L${m.map(r).join(',')}`, top, 15); };
  let o = '';
  if (back.length) o += A(back, 10) + g(holdB, `translate(${back[1].join(' ')})`);
  if (!skirt) o += L(legB, [6], legs) ; if (!skirt) o += L(legF, [-3], legs);
  if (skirt) o += line('M-6,40L-6,62M10,40L10,62', C.ink, 17) + line('M-6,40L-6,62M10,40L10,62', skin, 10) + p('M-14,62h16v8h-24zM2,62h16v8h-24z', C.red, 3) + p('M-17,-14C-24,10 -24,34 -22,50L26,50C27,30 24,6 17,-14Z', skirt, 4) + ring(1, () => '') + [[-10, 4], [6, 8], [-14, 24], [2, 28], [17, 22], [-8, 42], [10, 43]].map(q => c(q[0], q[1], 4, C.white, 0) + c(q[0], q[1], 1.8, C.red, 0)).join('');
  const [sx, sy] = sh;
  o += p(`M${sx - 15},${sy + 6}C${sx - 8},${sy - 4} ${sx + 14},${sy - 4} ${sx + 21},${sy + 6}L18,4C8,9 -8,9 -16,4Z`, top, 4);
  if (stripe) o += line(`M${sx - 11},${sy + 26}L${sx + 22},${sy + 26}`, stripe, 7);
  if (apron) o += p(`M${sx - 9},${sy + 18}L${sx + 13},${sy + 18}L14,20L-14,20Z`, apron, 3);
  const h = headAt || [sx + 1, sy - 2]; o += g(head(skin, hd), `translate(${h.join(' ')})`);
  if (front.length) o += A(front, -6) + g(holdF, `translate(${front[1].join(' ')})`);
  return o;
}

export function chapa({ stripe = C.leaf, route = 'COSTA DO SOL', open = true, who = '', load = true } = {}) {
  const body = 'M12,182L8,132C9,116 16,108 30,100L74,26C82,13 92,9 108,9L424,6C444,6 451,14 453,32L460,150C460,172 458,182 448,182Z';
  let o = '';
  if (load) o += p('M190,8L196,-4L420,-4L424,8Z', C.grey, 4) + p('M206,-4C200,-30 214,-40 244,-38C276,-42 290,-28 286,-4Z', C.pink, 4) + line('M226,-38C232,-24 230,-14 226,-4M262,-39C270,-26 268,-14 264,-4', C.ink, 3) + p('M292,-4L296,-34L366,-34L370,-4Z', C.gold, 4) + line('M296,-24H367M294,-13H369', C.red, 5) + e(394, -18, 21, 14, C.leaf, 4) + line('M394,-32v28', C.ink, 3);
  o += p(body, C.white, 6);
  o += el('clipPath', { id: 'cb' }, el('path', { d: body })) + g(el('rect', { x: 0, y: 118, width: 470, height: 26, fill: stripe }) + el('rect', { x: 0, y: 148, width: 470, height: 6, fill: C.red }) + el('rect', { x: 0, y: 166, width: 470, height: 20, fill: C.grey }), '', { 'clip-path': 'url(#cb)' });
  o += p(body, 'none', 6);
  // windscreen and driver
  o += p('M34,98L76,30L84,30L52,98Z', '#9fe3e6', 4) + p('M62,98L92,34L136,34L136,98Z', '#22566a', 4) + g(head(C.s1, { s: .72, cap: C.red }), 'translate(108 98)') + limb('M92,92L78,84', C.s1, 7, 5) + line('M70,96L82,74', C.ink, 5) + line('M142,24V176', C.ink, 3.5);
  o += p('M14,120h20v16h-22z', C.gold, 4) + p('M2,160H30V178H4C0,176 0,163 2,160Z', C.road, 4) + p('M30,86h14v20h-14z', C.ink, 0) + line('M118,112h12', C.ink, 4);
  // passengers
  const w = (x, x2) => p(`M${x},34H${x2}V98H${x}Z`, '#22566a', 4);
  o += w(262, 318) + w(326, 384) + p('M392,34H436Q440,34 441,42L445,98H392Z', '#22566a', 4);
  o += el('clipPath', { id: 'cw' }, el('path', { d: 'M264,36H316V96H264ZM328,36H382V96H328ZM394,36H440V96H394Z' })) + g(g(head(C.s3, { hair: 'puff', s: .72 }), 'translate(286 100)') + g(head(C.s2, { hair: 'wrap', cap: C.orange, s: .74 }), 'translate(352 100)') + g(head(C.s1, { s: .72 }), 'translate(414 101)'), '', { 'clip-path': 'url(#cw)' });
  if (open) o += p('M150,24H254V178H150Z', C.ink, 4) + p('M158,146H250V178H158Z', C.road, 0) + p('M206,112H250V146H206Z', C.red, 3) + p('M236,72H252V116H236Z', C.red, 3) + p('M252,20H262V180H252Z', C.white, 4);
  else o += w(152, 252) + line('M256,24V178', C.ink, 3.5);
  const t = text(route, 19, {}); o += el('path', { d: t.d, transform: 'translate(270 138)', fill: C.white });
  o += p('M446,112h12v26h-10z', C.red, 3);
  o += g(who, 'translate(196 150)');
  const arch = x => el('path', { d: `M${x - 45},184A45,45 0 0 1 ${x + 45},184Z`, fill: C.ink });
  o += arch(88) + arch(372) + wheel(88, 186, 35) + wheel(372, 186, 35);
  return o;
}
export const coconut = (x, y, R = 17, col = C.lime) => g(e(0, 0, R, R * .92, col, 4) + line(`M${-R * .5},${-R * .35}q${R * .4},${-R * .3} ${R * .7},0`, col === C.lime ? '#c6e36b' : '#c98a55', 4) + c(R * .35, R * .3, 2, C.ink, 0) + c(R * .1, R * .45, 2, C.ink, 0), `translate(${r(x)} ${r(y)})`);
export function tchova({ pile = 1 } = {}) { // moves left; the pole comes out to the right, 0,0 is the axle on the ground line
  let o = '', a = [];
  const rows = [[-104, -124, 8, 27], [-88, -146, 7, 27], [-66, -167, 5, 27], [-40, -186, 3, 27]];
  rows.slice(0, pile ? 4 : 2).reverse().forEach(([x, y, n, s], j) => { for (let i = 0; i < n; i++) o += coconut(x + i * s, y + (i % 2) * 3, 17, (i * 3 + j * 2) % 7 === 0 ? C.wood : C.lime); });
  o += limb('M100,-88L250,-100', C.grey, 8) + limb('M238,-118L250,-82', C.grey, 8);
  o += limb('M-60,-84L-14,-44M60,-84L14,-44', C.road, 7) + limb('M-96,-84L-92,-20', C.road, 7);
  o += p('M-124,-116H118V-78H-124Z', C.wood, 5) + line('M-122,-97H116', C.ink, 3) + line('M-64,-114V-80M-4,-114V-80M56,-114V-80', C.ink, 3) + p('M-124,-116H-112V-78H-124ZM106,-116H118V-78H106Z', C.gold, 4);
  const t = text('XITA DUMA', 19, {}); o += p('M-52,-109H70V-85H-52Z', C.red, 3) + el('path', { d: t.d, transform: `translate(${r(9 - t.w / 2)} -90)`, fill: C.white });
  return o + wheel(0, -40, 40);
}
export function crow({ fly = true, open = false } = {}) { // Indian house crow: black, with a grey neck. faces left
  let o = '';
  if (fly) o += g(p('M4,-6C20,-46 50,-64 86,-66C78,-56 82,-52 72,-46C78,-42 70,-34 62,-32C62,-24 50,-14 38,-4Z', '#3d2a4a', 4), '', { class: 'flap b' });
  o += p('M34,4L84,-2L78,8L88,14L76,18L34,20Z', C.ink, 4) + p('M-34,-4C-24,-16 6,-14 30,-4C48,4 48,16 30,20C6,26 -20,20 -34,8Z', C.ink, 4);
  o += p('M-36,-12C-22,-18 -8,-14 -4,2C-6,14 -20,16 -32,10Z', C.grey, 0) + c(-38, -4, 15, C.ink, 4);
  o += open ? p('M-50,-12L-80,-10L-52,-2Z', C.ink, 3) + p('M-50,0L-74,8L-46,8Z', C.ink, 3) : p('M-50,-10C-64,-10 -74,-4 -80,3C-68,4 -56,5 -48,3Z', C.ink, 3);
  o += c(-42, -8, 4.4, C.white, 0) + c(-43, -8, 2.2, C.ink, 0);
  if (fly) o += g(p('M-6,2C-6,-40 6,-76 38,-98C36,-84 44,-84 40,-72C50,-72 46,-58 42,-54C48,-48 42,-34 36,-28C38,-16 30,-2 20,6Z', C.ink, 4) + line('M10,-10C12,-36 20,-56 30,-70M18,-8C22,-24 28,-36 34,-44', C.grey, 2.5), '', { class: 'flap a' }) + line('M8,20L18,32M18,20L30,30', C.ink, 4);
  else o += p('M-4,-6C14,-14 38,-2 52,14C36,20 8,18 -4,-6Z', '#3d2a4a', 3) + line('M0,20V36M10,20V36M-8,37H4M4,37H16', C.ink, 4.5);
  return o;
}
export function plane() { // high-wing two-seater, flying left, a long lens out of the window
  return p('M214,-4L252,-62L276,-62L268,2Z', C.orange, 5) + p('M-6,-10C6,-34 40,-40 62,-58L128,-60C146,-42 200,-22 272,-12C276,-4 274,4 268,8C190,30 70,42 24,32C2,28 -10,8 -6,-10Z', C.white, 5)
    + p('M-6,2C60,16 180,6 274,-6C275,0 273,5 268,8C190,30 70,42 24,32C6,28 -4,16 -6,2Z', C.orange, 4) + p('M44,-34L66,-52H94V-14H48C40,-18 40,-28 44,-34Z', '#9fe3e6', 4) + p('M100,-52H126C136,-40 146,-32 156,-28L150,-14H100Z', '#9fe3e6', 4)
    + g(head(C.s2, { hair: 'wrap', cap: C.pink, s: .58 }), 'translate(74 -12)') + g(head(C.s3, { hair: 'puff', s: .56 }), 'translate(122 -12)') + p('M94,-24h-18v-5h-20v15h20v-5h18z', C.ink, 0) + c(57, -21, 5, C.sea, 2)
    + limb('M90,18L104,-58', C.grey, 5, 5) + p('M20,-66C60,-78 180,-78 206,-66C210,-58 200,-54 190,-54L36,-54C22,-54 14,-60 20,-66Z', C.red, 5) + line('M50,-65H180', C.white, 4)
    + limb('M70,34L62,54M110,32L120,54', C.grey, 5, 5) + c(60, 60, 11, C.ink, 0) + c(122, 60, 11, C.ink, 0) + c(60, 60, 4, C.white, 0) + c(122, 60, 4, C.white, 0) + p('M224,-10L292,-16L290,-6L232,2Z', C.red, 4)
    + p('M-6,-12C-18,-10 -18,10 -6,10Z', C.red, 4) + e(-14, 0, 5, 44, C.cream, 0, { opacity: .75, class: 'prop' });
}
export function whaleshark({ col = '#0a5b74', belly = '#cfeee6' } = {}) { // swims left
  const body = 'M0,8C6,-24 60,-46 130,-42C210,-38 270,-18 330,-6C352,-30 372,-62 398,-78C396,-48 388,-22 380,0C386,20 388,34 384,52C368,44 350,24 334,14C260,34 160,52 80,44C34,40 4,28 0,8Z';
  const sp = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const x = 66 + i * 28 + (j % 2) * 13, h = 26 - i * 1.7, y = -28 + j * 13 + i * 2.2; if (Math.abs(y + 2) < h + 4) sp.push(c(x, y, 4.2 - i * .22, C.white, 0)); }
  return p('M150,-38C166,-66 184,-78 204,-82C200,-62 204,-46 214,-34Z', col, 5) + p(body, col, 5) + p('M2,14C30,24 120,30 200,22C150,46 110,48 80,44C36,40 8,30 2,14Z', belly, 0) + p(body, 'none', 5)
    + p('M96,26C90,56 104,80 134,96C138,70 144,46 142,28Z', col, 5) + sp.join('') + line('M66,-14q8,14 2,30M78,-16q8,16 2,32M90,-18q8,18 2,34', C.ink, 3) + line('M2,6C14,14 26,14 40,8', C.ink, 4) + c(40, -8, 5, C.white, 2) + c(39, -8, 2.4, C.ink, 0) + [[14, -8], [24, -18], [38, -26], [54, -32]].map(q => c(q[0], q[1], 2.6, C.white, 0)).join('');
}
export function palm(h = 260, s = 1) {
  const f = (a, l, col) => g(p(`M0,0C${l * .3},${-l * .26} ${l * .75},${-l * .2} ${l},${l * .22}C${l * .86},${l * .12} ${l * .8},${l * .16} ${l * .74},${l * .04}C${l * .66},${l * .14} ${l * .56},${l * .1} ${l * .5},${-l * .01}C${l * .42},${l * .08} ${l * .3},${l * .08} ${l * .26},0C${l * .18},${l * .07} ${l * .08},${l * .06} 0,0Z`, col, 4), a[1] ? `scale(-1 1) rotate(${a[0]})` : `rotate(${a[0]})`);
  return g(p(`M-9,0C-6,${-h * .4} 4,${-h * .7} 18,${-h}L30,${-h + 2}C20,${-h * .65} 12,${-h * .4} 13,0Z`, C.wood, 4) + [.15, .3, .45, .6, .75, .9].map(t => line(`M${r(-7 + t * 20)},${r(-h * t)}q9,5 17,0`, C.ink, 3)).join('')
    + g([[[42, 0], 104], [[42, 1], 104], [[-52, 0], 84], [[-52, 1], 84]].map(a => f(a[0], a[1], '#0a5f38')).join('') + [[[14, 0], 128], [[14, 1], 128], [[-20, 0], 118], [[-20, 1], 118]].map(a => f(a[0], a[1], C.leaf)).join('') + coconut(-8, 10, 11, C.wood) + coconut(12, 12, 11, C.lime), `translate(24 ${-h})`, { class: 'sway' }), `scale(${s})`);
}
export const dhow = (s = 1) => g(p('M-40,0C-30,14 28,14 46,-2L30,-3Z', C.wood, 4) + line('M0,-2V-70', C.ink, 5) + p('M-34,-6C-20,-40 10,-80 40,-92C32,-60 34,-30 30,-8Z', C.cream, 4) + line('M-18,-14C0,-46 14,-64 30,-76', C.red, 4), `scale(${s})`);
export const sandwich = (s = 1) => g([-20, -7, 7, 20].map(x => c(x, -4, 9, '#8a4513', 3.5) + line(`M${x - 4},-8q3,-3 6,0`, '#c77a35', 2.5)).join('') + p('M-37,0C-38,14 -26,17 0,17C26,17 38,14 37,0C24,5 -24,5 -37,0Z', C.bread, 4) + p('M-34,-6C-36,-20 -20,-27 0,-27C20,-27 36,-20 34,-6C24,-12 -24,-12 -34,-6Z', C.bread, 4) + line('M-20,-19l6,5M-4,-22l6,5M12,-21l6,5', C.cream, 3), `scale(${r(s * 1.16)} ${r(s * .92)})`);
export const dugong = () => p('M0,2C8,-26 50,-40 100,-36C160,-32 210,-14 250,-6C270,-30 296,-38 306,-34C298,-16 298,0 300,20C284,24 262,14 246,8C200,34 120,44 66,34C40,44 6,36 2,20C-2,14 -2,8 0,2Z', '#b9a7a0', 5) + p('M80,24C70,50 82,70 104,78C112,58 118,40 116,24Z', '#9b8780', 5) + c(40, -8, 4.5, C.ink, 0) + line('M2,20C12,24 24,22 32,16', C.ink, 4) + line('M8,2v5M16,-3v5', C.ink, 4) + line('M130,-20q30,2 56,12M140,-6q20,1 38,8', '#e0d3cd', 4);
export const turtle = () => p('M44,-14C24,-44 -4,-58 -30,-56C-22,-30 6,-4 40,8Z', '#263a5c', 5) + p('M190,-10L228,-26L220,2L236,18L190,12Z', '#263a5c', 5) + p('M26,2C30,-40 80,-56 126,-46C170,-36 196,-12 210,2C186,24 140,34 96,32C54,32 28,22 26,2Z', '#33507c', 5) + line('M40,-14C90,-36 150,-28 204,0M32,2C90,-10 150,-6 206,3M40,18C90,14 150,14 194,10', C.pink, 4) + p('M30,-10C10,-26 -22,-20 -26,-2C-26,12 0,18 28,14Z', '#33507c', 5) + c(-8, -6, 4.5, C.white, 0) + c(-9, -6, 2.4, C.ink, 0) + line('M-26,2C-18,8 -8,8 0,5', C.ink, 3.5) + p('M66,20C50,44 40,70 46,92C72,86 98,58 108,30Z', '#263a5c', 5) + [[70, -28], [110, -34], [150, -22], [84, -10], [130, -14], [172, -8], [60, 8], [110, 8], [150, 10]].map(q => c(q[0], q[1], 2.8, C.white, 0)).join('');
export const elephant = () => p('M192,-60C214,-56 220,-34 214,-14', 'none', 6) + p('M196,30V92H164V46L98,46V92H66V20Z', '#6f6478', 5) + p('M50,-30C70,-74 150,-86 190,-60C214,-44 212,0 206,34V92H176V44C150,50 128,50 112,46V92H80V30C60,20 46,0 50,-30Z', '#8c8096', 5) + p('M92,-52C84,-86 40,-96 14,-76C-8,-60 -12,-30 -8,0C-6,30 -14,52 -30,60C-24,74 -2,70 8,46C14,30 14,20 24,18C52,22 90,-6 92,-52Z', '#8c8096', 5) + p('M66,-74C96,-92 124,-70 118,-34C114,-6 92,12 74,8C62,-14 56,-46 66,-74Z', '#a99db3', 5) + p('M18,16C4,30 -12,34 -26,28C-18,24 -2,16 6,2Z', C.white, 4) + c(28, -42, 5, C.ink, 0) + line('M-8,8q8,3 14,0M-10,24q7,3 13,1M-14,40q7,4 13,3', C.ink, 3) + line('M84,86h20M180,86h20', C.white, 4);

export const lion = ({ mane = '#8a4513', col = '#e3a23c', dark = '#c58528' } = {}) => limb('M232,-14C266,-12 262,-46 290,-46', col, 8) + e(296, -48, 13, 9, mane, 4) // lies on its belly and looks left. 0,0 is under the front paws
  + p('M44,0C34,-34 64,-66 116,-60C168,-66 224,-60 242,-30C250,-14 246,0 238,0Z', col, 5) + p('M164,0C154,-34 178,-56 208,-52C240,-46 250,-16 238,0Z', dark, 5) + p('M150,0C146,-12 154,-18 166,-18L204,-16C214,-14 214,0 206,0Z', col, 4)
  + p('M-14,0C-22,-14 -10,-21 4,-19L84,-26L92,0Z', col, 5) + line('M-10,-8q5,-2 9,0M-6,-15q5,-2 9,0', C.ink, 3)
  + (mane ? ring(13, t => c(44 + Math.cos(t) * 38, -74 + Math.sin(t) * 38, 16, mane, 5)) + c(44, -74, 42, mane, 0) : '') + c(18, -108, 11, col, 4) + c(66, -110, 11, col, 4)
  + p('M8,-82C8,-104 28,-112 44,-110C64,-110 76,-94 72,-72C70,-54 54,-42 36,-42C18,-42 8,-58 8,-82Z', col, 4) + p('M2,-66C2,-76 14,-78 24,-74C36,-76 44,-70 42,-60C40,-48 24,-42 14,-46C6,-48 2,-56 2,-66Z', C.cream, 3.5)
  + p('M8,-75H26L17,-65Z', C.ink, 2) + line('M17,-65V-59M7,-59q5,6 10,0q6,6 13,-1', C.ink, 3) + e(20, -86, 3, 4.2, C.ink, 0) + e(44, -86, 3, 4.2, C.ink, 0) + line('M13,-95q6,-4 11,0M38,-95q6,-4 12,0', C.ink, 3);
// the flat-topped tree of the bush
export const acacia = (s = 1) => g(p('M-5,0C-3,-34 -6,-50 -22,-72L-14,-76C-4,-62 0,-58 2,-50C6,-64 14,-70 26,-80L32,-74C16,-60 8,-40 9,0Z', C.wood, 4) + p('M-66,-72C-62,-92 -30,-104 4,-102C40,-104 66,-92 68,-74C40,-64 -40,-62 -66,-72Z', C.leaf, 5) + p('M-30,-98C-22,-114 26,-118 40,-98C22,-90 -14,-90 -30,-98Z', '#0a5f38', 4), `scale(${s})`);
