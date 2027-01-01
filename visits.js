// Counts visits to this page and to every game with GoatCounter (https://www.goatcounter.com). No cookies, and nothing a player types is sent.
// Every game loads this one file, so the name below is the only thing to fill in, for the page and all the games together.
// It is the first part of the GoatCounter address: for https://example.goatcounter.com write 'example'. While it is empty, nothing is loaded or sent.
(function () {
  const SITE = 'maningue-nice-studios';

  // Only the real web address counts: not a copy on someone's computer, and not somebody else's version of a game.
  if (!SITE || location.hostname !== 'maningue-nice-studios.github.io') return;

  // GoatCounter does not see the web address, only the path, and each game has its own: /rolamentos/, /crow-game/ and so on.
  const folder = location.pathname.split('/')[1], game = /^[a-z-]+$/.test(folder) ? folder : '', home = game ? `/${game}/` : '/', name = game || 'studio page';

  // A game says VISITS.push('play') or VISITS.push('finish'), and may add one plain word, as in 'play/vilankulo'.
  // Anything else is thrown away, so that no name a player types can ever be sent.
  const waiting = Array.isArray(window.VISITS) ? window.VISITS : [];
  const count = vars => { try { window.goatcounter.count(vars); } catch { /* the game matters more than the numbers */ } };
  const tell = what => { if (/^(play|finish)(\/[a-z]{1,20})?$/.test(what)) count({ path: `${name}/${what}`, title: `${name}: ${what.replace('/', ' ')}`, event: true }); };

  window.goatcounter = { no_onload: true, endpoint: `https://${SITE}.goatcounter.com/count`, path: home, title: name };
  const script = document.createElement('script');
  script.async = true; script.crossOrigin = 'anonymous';
  // This exact version, and no other: the browser refuses the file if a single letter of it has changed.
  script.src = 'https://gc.zgo.at/count.v5.js'; script.integrity = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
  script.onload = () => {
    // Of what follows the ? in the address, only the labels we put in our own links are passed on (?ref=whatsapp).
    const all = window.goatcounter.get_data;
    window.goatcounter.get_data = vars => { const data = all(vars), q = new URLSearchParams(location.search), ours = new URLSearchParams(); for (const k of ['ref', 'utm_source', 'utm_campaign']) if (q.get(k)) ours.set(k, q.get(k)); data.q = String(ours) && '?' + ours; return data; };
    // A page opened in a background tab is a visit once somebody looks at it.
    const visit = () => { if (document.visibilityState !== 'visible') return; document.removeEventListener('visibilitychange', visit); count(); };
    document.addEventListener('visibilitychange', visit); visit();
    waiting.forEach(tell); window.VISITS = { push: tell };
  };
  document.head.append(script);
})();
