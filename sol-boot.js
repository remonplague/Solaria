/* Solaria - avvio (solariaprove.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato:
   chi non ha un account vede solo il cancello di ferro di Zodiac Academy, sotto le stelle. */
(function () {
  /* I dati salvati nel browser prendono il prefisso "sol:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'sol:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'inc-skin', 'sol-skin');
  /* il menu vive nell'Atlas (il telefono): la barra mostra solo il marchio, l'ora e il pulsante */
  try { if (window.self === window.top) H.classList.add('so-atlas'); } catch (e) {}
  /* tema: la notte (predefinita) o il giorno */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo il cancello */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var css = document.createElement('style');
  var PH = 'https://images.unsplash.com/photo-1716840268887-6717c6b60902?w=2200&q=65&auto=format&fit=crop';
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#050506!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:#050506;font-family:Manrope,"Segoe UI",sans-serif;color:#f5f1e8}' +
    /* il regno di notte, dietro */
    '#al-gate .cg-ph{position:absolute;inset:-30px;background:url(' + PH + ') center 40%/cover no-repeat;filter:saturate(.85) brightness(.6);transform:scale(1.06);animation:cg-dr 40s ease-in-out infinite alternate}' +
    '@keyframes cg-dr{to{transform:scale(1.14) translate(-1.5%,-1%)}}' +
    '#al-gate::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,6,.6),rgba(5,5,6,.1) 35%,rgba(5,5,6,.85) 85%,#050506),linear-gradient(90deg,rgba(5,5,6,.7),transparent 70%)}' +
    /* il contenuto, in basso a sinistra */
    '#al-gate .cg-box{position:absolute;left:max(28px,7vw);bottom:9vh;z-index:3;width:min(640px,86vw);opacity:0;animation:cg-in 1.4s cubic-bezier(.2,.8,.2,1) .3s forwards}' +
    '@keyframes cg-in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}' +
    '#al-gate .cg-k{margin:0 0 22px;font:500 11px/1.4 "DM Mono","Courier New",monospace;letter-spacing:.18em;text-transform:uppercase;color:rgba(245,241,232,.7)}' +
    '#al-gate h1{margin:0;font:400 clamp(84px,14vw,200px)/.8 "Instrument Serif",Georgia,serif;letter-spacing:-.035em;color:#f5f1e8}' +
    '#al-gate .cg-s{margin:20px 0 0;font:italic 400 clamp(22px,2.6vw,32px)/1.2 "Instrument Serif",Georgia,serif;color:#e4c48c}' +
    '#al-gate p.cg-t{margin:20px 0 30px;max-width:520px;font:400 17px/1.6 Newsreader,Georgia,serif;color:rgba(245,241,232,.86)}' +
    '#al-gate .cg-act{display:flex;flex-wrap:wrap;gap:12px}' +
    '#al-gate a.cg-btn{display:inline-block;padding:17px 26px 16px;font:700 11px/1 Manrope,"Segoe UI",sans-serif;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;color:#f5f1e8;background:rgba(5,5,6,.3);border:1px solid rgba(245,241,232,.4);border-radius:2px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:background .3s,color .3s,border-color .3s}' +
    '#al-gate a.cg-btn.is-main{background:#d6b06c;border-color:#d6b06c;color:#120d05}' +
    '#al-gate a.cg-btn:hover{background:#f5f1e8;border-color:#f5f1e8;color:#050506}' +
    '#al-gate small.cg-f{display:block;margin-top:30px;font:500 10px/1.6 "DM Mono","Courier New",monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(245,241,232,.5)}' +
    '#al-gate .cg-brand{position:absolute;left:max(28px,7vw);top:30px;z-index:3;font:700 15px/1 Syncopate,Manrope,sans-serif;letter-spacing:.42em;color:#f5f1e8}' +
    '@media (prefers-reduced-motion:reduce){#al-gate .cg-ph{animation:none}#al-gate .cg-box{animation:none;opacity:1}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="cg-ph" aria-hidden="true"></div><span class="cg-brand">SOLARIA</span>' +
    '<div class="cg-box"><p class="cg-k">Tucana &middot; Zodiac Academy &middot; ' + new Date().getFullYear() + '</p>' +
    '<h1>Solaria</h1><p class="cg-s">Un regno accanto al nostro. Stesso secolo, altre regole.</p>' +
    '<p class="cg-t">Le stesse strade, gli stessi telefoni, lo stesso anno: ma qui comandano i Fae, e la magia decide chi sale e chi cade. Per entrare basta un account: accedi, oppure registrati.</p>' +
    '<div class="cg-act"><a class="cg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="cg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1084099">Registrati</a></div>' +
    '<small class="cg-f">gdr play by forum &middot; urban fantasy &middot; personaggi originali</small></div>';
  b.appendChild(g);
})();
