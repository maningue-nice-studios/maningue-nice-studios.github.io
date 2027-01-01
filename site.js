{
  const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
  const link = k => k.split('.').reduce((o, x) => o && o[x], LINKS) || '';
  const say = (v, l) => typeof v === 'string' ? v : v[l];
  let lang = 'en';
  try { lang = localStorage.getItem('mns-lang') || (navigator.language.startsWith('pt') ? 'pt' : 'en'); } catch { /* private window */ }

  function draw() {
    const W = WORDS[lang], board = s => s === 'play' ? '' : `<p class="board ${s}">${STATUS[s][lang]}</p>`,
      how = h => `<b>${W.how}</b> <span class="touch">${h.touch[lang]}</span><span class="keys">${h.keys[lang]}</span>`;
    document.documentElement.lang = lang;
    all('[data-t]').forEach(e => { e.textContent = W[e.dataset.t]; });
    all('[data-h]').forEach(e => { e.innerHTML = W[e.dataset.h]; });
    all('img[data-pt]').forEach(e => { e.dataset.en ??= e.alt; e.alt = e.dataset[lang]; });
    $('#giants-how').innerHTML = how(GIANTS_HOW);
    for (const l of ['pt', 'en']) $('#lang-' + l).setAttribute('aria-pressed', l === lang);
    $('#flights').innerHTML = FLIGHTS.map(f => `<li><img src="art/${f.art}" alt="" width="320" height="320"><h4>${say(f.name, lang)}</h4><p>${f.animal[lang]}</p>${board(f.status)}${f.status === 'play' ? `<p class="go"><a class="btn" href="${link('giants.play')}?place=${f.place}">${W.playNow}</a></p>` : ''}</li>`).join('');
    $('#planned').innerHTML = MORE_FLIGHTS.map(f => `<li><h4>${say(f.name, lang)}${f.place && f.find ? `<span>${f.find[lang]}</span>` : ''}</h4>${f.place ? `<a class="btn" href="${link('giants.play')}?place=${f.place}">${W.playNow}</a>` : `<p>${STATUS.planned[lang]}</p>`}</li>`).join('');
    $('#street').innerHTML = STREET.map(g => {
      const { play, code } = LINKS[g.id], go = (play && g.status === 'play' ? `<a class="btn" href="${play}">${W.playNow}</a>` : '') + (code && g.status !== 'build' ? `<a class="btn plain" href="${code}">${W.code}</a>` : '');
      return `<div class="cloth" id="${g.id}" style="background-image:url(art/${g.edge})"><img src="art/${g.art}" alt="${g.alt[lang]}" width="640" height="460"><div>${board(g.status)}<h3>${say(g.name, lang)}</h3><p>${g.text[lang]}</p><p class="how">${how(g.how)}</p>${go ? `<p class="go">${go}</p>` : ''}</div></div>`;
    }).join('');
    $('#people').innerHTML = TEAM.map(p => `<li><img src="art/${p.art}" alt="" width="320" height="320"><h3>${p.name}</h3><p>${p.role[lang]}</p></li>`).join('');
    all('[data-l]').forEach(e => { e.href = link(e.dataset.l); });
    $('#turns').innerHTML = turns.map(t => `<div class="turn"><p>${W.lead}</p><h2>${say(t.name, lang)}</h2><p>${t.line ? t.line[lang] : `${t.find[lang]} ${W.inGiants}.`}</p><a class="btn" href="${t.href}">${W.playNow}</a></div>`).join('');
    $('#pick').setAttribute('aria-label', W.turns);
    $('#pick').innerHTML = `<button type="button" id="stop"></button>` + turns.map((t, i) => `<button type="button" class="dot" data-i="${i}" aria-label="${say(t.name, lang)}"></button>`).join('');
    show(now);
  }

  // the big picture: the games and some of the giants take turns
  const turns = TURNS.map(t => {
    const g = STREET.find(x => x.id === t.id), f = g || [...FLIGHTS, ...MORE_FLIGHTS].find(x => x.place === t.id);
    return { ...t, name: f.name, find: f.find || f.animal, href: g ? link(t.id + '.play') : `${link('giants.play')}?place=${t.id}` };
  });
  const LONG = 7000; // how long each one stays, in thousandths of a second
  let now = 0, going = !matchMedia('(prefers-reduced-motion:reduce)').matches, seen = true, held = false, clock, turned = -1e4;
  try { now = (+localStorage.getItem('mns-turn') || 0) % turns.length; localStorage.setItem('mns-turn', now + 1); } catch { /* always the first, then */ }
  function show(i) {
    now = (i + turns.length) % turns.length;
    const id = turns[now].id, W = WORDS[lang];
    for (const a of all('.act')) {
      const was = a.classList.contains('on'), on = a.dataset.on.split(' ').includes(id);
      if (on && !was) { a.classList.remove('gone'); a.getBoundingClientRect(); a.classList.add('on'); } // back to the right-hand side first, then in
      else if (was && !on) a.classList.replace('on', 'gone');
    }
    all('.turn').forEach((t, k) => t.classList.toggle('on', k === now));
    all('.dot').forEach((d, k) => d.setAttribute('aria-current', k === now));
    $('#stop').className = going ? 'going' : ''; $('#stop').setAttribute('aria-label', going ? W.stop : W.start);
    clearTimeout(clock); if (going && seen && !held && !document.hidden) clock = setTimeout(() => { turned = performance.now(); show(now + 1); }, LONG);
  }
  function choose(i) { going = false; $('#turns').setAttribute('aria-live', 'polite'); show(i); }
  $('#pick').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'stop') { going = !going; $('#turns').removeAttribute('aria-live'); show(going ? now + 1 : now); } else choose(+b.dataset.i);
  });
  const hold = v => { held = v; show(now); }; // it waits while someone reads or is about to press
  $('#lead').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold(true); }); $('#lead').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hold(false); });
  // the first touch anywhere, or reaching the Play button with the keyboard, stops the turns, so Play can't change under a finger
  const rest = e => { if (going && !e.target.closest('#stop')) { going = false; show(now); } };
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') rest(e); }); $('#lead').addEventListener('focusin', rest);
  // pressed just as the picture changed: open the game that was there a moment ago
  $('#turns').addEventListener('click', e => {
    if (!e.target.closest('.btn') || e.timeStamp - turned > 500) return;
    e.preventDefault(); show(now - 1); location.href = turns[now].href;
  });
  document.addEventListener('visibilitychange', () => show(now));
  let x0, y0; $('.scene').addEventListener('touchstart', e => { [x0, y0] = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  $('.scene').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) choose(now + (dx < 0 ? 1 : -1)); });

  for (const l of ['pt', 'en']) $('#lang-' + l).addEventListener('click', () => { lang = l; try { localStorage.setItem('mns-lang', l); } catch { /* fine */ } draw(); });
  draw();

  // a game gets its Play button, and its GitHub link, the moment its own page is online
  for (const g of STREET) if (g.status !== 'play' && link(g.id + '.play')) fetch(link(g.id + '.play'), { cache: 'no-cache' })
    .then(r => r.ok ? r.text() : 'Jekyll').then(t => { if (!/jekyll/i.test(t)) { g.status = 'play'; draw(); } }) // GitHub shows the read-me, made with Jekyll, when it serves the wrong folder
    .catch(() => { /* not there yet */ });
  // and a flight gets its button once the game's own list of flights has it. The list is loaded, not read as text, so it may be written in any way
  if (FLIGHTS.some(f => f.status !== 'play') || MORE_FLIGHTS.some(f => !f.place)) import(link('giants.play') + 'js/which.js')
    .then(({ FLIGHTS: ids }) => {
      for (const f of FLIGHTS) if (ids.includes(f.place)) f.status = 'play';
      for (const f of MORE_FLIGHTS) f.place = f.place || ids.find(id => f.match.test(id));
      draw(); })
    .catch(() => { /* not there yet */ });

  // the chapa honks, and the cobrador shouts
  let ctx, n = 0, timer;
  function honk() {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
      for (const [at, len] of [[0, .13], [.2, .34]]) for (const f of [415, 523]) {
        const o = ctx.createOscillator(), v = ctx.createGain(), t = ctx.currentTime + at; o.type = 'square'; o.frequency.value = f;
        v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.05, t + .015); v.gain.setValueAtTime(.05, t + len - .03); v.gain.linearRampToValueAtTime(0, t + len);
        o.connect(v).connect(ctx.destination); o.start(t); o.stop(t + len);
      }
    } catch { /* no sound here, the shout still shows */ }
    const box = $('.scene').getBoundingClientRect(), bus = [...all('.chapa .idle')].find(b => b.getBoundingClientRect().width), b = bus.getBoundingClientRect(), s = $('#shout');
    s.textContent = SHOUTS[n++ % SHOUTS.length]; s.classList.remove('on');
    const half = s.offsetWidth / 2 + 10; s.style.left = Math.min(box.width - half, Math.max(half, b.left - box.left + b.width * .55)) + 'px'; s.style.top = b.top - box.top + b.height * .1 + 'px';
    void s.offsetWidth; s.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => s.classList.remove('on'), 2200);
  }
  all('.chapa').forEach(c => c.addEventListener('click', honk)); $('#honk').addEventListener('click', honk);
  // the sun and the moon take turns
  all('.sun').forEach(s => s.addEventListener('click', () => $('.hero').classList.toggle('night')));
  // things only move while you can see them
  new IntersectionObserver(([e]) => { $('.hero').classList.toggle('run', e.isIntersecting); if (seen !== e.isIntersecting) { seen = e.isIntersecting; show(now); } }).observe($('.scene'));
}
