/* rete.js — menu "Altri giochi" con i siti e le pagine Instagram dello stesso sviluppatore.
   Uso su qualsiasi sito:
     <div data-rete></div>                       (dove deve comparire il pulsante; se manca, va in fondo al <header>)
     <script src="https://romemon.github.io/rete.js" defer></script>
   Per aggiungere o togliere un link basta cambiare LINK qui sotto: si aggiornano tutti i siti. */
(() => {
  const LINK = [
    ['Siti', [
      ['Romemon', 'https://romemon.github.io/'],
      ['Torbellamonaca', 'https://torbellacity.github.io/'],
      ['Enrico Potte', 'https://enricopotte.github.io/'],
    ]],
    ['Instagram', [
      ['@romemon.game', 'https://www.instagram.com/romemon.game/'],
      ['@torbellacity.game', 'https://www.instagram.com/torbellacity.game/'],
      ['@enricopotte.maghetto', 'https://www.instagram.com/enricopotte.maghetto/'],
    ]],
  ];
  if (document.querySelector('.rete')) return;
  const css = `.rete{position:relative;font-family:inherit}
.rete-btn{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;border:1.5px solid rgba(243,193,75,.6);background:rgba(20,13,10,.55);color:#fff;cursor:pointer;padding:0}
.rete-btn:hover,.rete-btn[aria-expanded=true]{background:rgba(243,193,75,.18)}
.rete-btn svg{width:18px;height:18px}
.rete-menu{position:absolute;right:0;top:calc(100% + 8px);min-width:220px;max-width:calc(100vw - 24px);padding:8px;border-radius:14px;background:#1d140e;border:1px solid rgba(243,193,75,.35);box-shadow:0 18px 50px rgba(0,0,0,.55);z-index:100;opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .18s,transform .18s}
.rete.aperto .rete-menu{opacity:1;transform:none;pointer-events:auto}
.rete-menu b{display:block;padding:8px 10px 4px;font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;color:#f3c14b}
.rete-menu a{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;border-radius:9px;color:#fff4e0;text-decoration:none;font-weight:600;font-size:.92rem;white-space:nowrap}
.rete-menu a:hover,.rete-menu a:focus-visible{background:rgba(243,193,75,.14);outline:none}
.rete-menu a.qui{color:#f3c14b}
.rete-menu a.qui::after{content:'sei qui';font-size:.7rem;font-weight:500;opacity:.7}`;
  const qui = h => { try { return new URL(h).hostname === location.hostname; } catch { return false; } };
  const box = document.createElement('div');
  box.className = 'rete';
  box.innerHTML = `<style>${css}</style>
<button class="rete-btn" type="button" aria-expanded="false" aria-haspopup="true" aria-label="Altri giochi e pagine Instagram">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
<nav class="rete-menu" aria-label="Altri giochi">${LINK.map(([t, l]) => `<b>${t}</b>` + l.map(([n, h]) =>
    `<a href="${h}"${qui(h) ? ' class="qui" aria-current="page"' : ' rel="noopener"'}>${n}</a>`).join('')).join('')}</nav>`;
  const posto = document.querySelector('[data-rete]') || document.querySelector('header');
  (posto || document.body).appendChild(box);
  const btn = box.querySelector('.rete-btn');
  const apri = v => { box.classList.toggle('aperto', v); btn.setAttribute('aria-expanded', v); };
  btn.addEventListener('click', e => { e.stopPropagation(); apri(!box.classList.contains('aperto')); });
  document.addEventListener('click', e => { if (!box.contains(e.target)) apri(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { apri(false); btn.focus(); } });
})();
