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
  /* tema: la notte stellata (predefinita) o il giorno solare */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo il cancello */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var css = document.createElement('style');
  var bars = '';
  for (var i = 0; i < 9; i++) bars += '<i style="left:' + (6 + i * 11) + '%"></i>';
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#070815!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:radial-gradient(ellipse 80% 60% at 50% 100%,#2a1f3d 0,#0d0e24 45%,#05060f 100%);font-family:"Cormorant Garamond",Georgia,serif;color:#f3ecdc}' +
    /* le stelle */
    '#al-gate .cg-st{position:absolute;inset:0;background-image:radial-gradient(1.2px 1.2px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 27% 42%,#dfe6ff,transparent),radial-gradient(1.4px 1.4px at 44% 12%,#fff4d8,transparent),radial-gradient(1px 1px at 63% 30%,#fff,transparent),radial-gradient(1.3px 1.3px at 78% 16%,#e9eeff,transparent),radial-gradient(1px 1px at 88% 44%,#fff,transparent),radial-gradient(1.1px 1.1px at 8% 60%,#fff,transparent),radial-gradient(1px 1px at 35% 70%,#dfe6ff,transparent),radial-gradient(1.2px 1.2px at 92% 72%,#fff,transparent),radial-gradient(1px 1px at 55% 55%,#fff,transparent);background-size:340px 300px;animation:cg-tw 6s ease-in-out infinite alternate}' +
    '#al-gate .cg-st.is-b{background-size:520px 460px;opacity:.7;animation-duration:9s;animation-delay:-3s}' +
    '@keyframes cg-tw{from{opacity:.55}to{opacity:1}}' +
    /* la ruota dello zodiaco dietro il cancello */
    '#al-gate .cg-wh{position:absolute;left:50%;top:44%;width:min(980px,150vw);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:1px solid rgba(217,180,106,.16);box-shadow:inset 0 0 0 46px rgba(217,180,106,.035),inset 0 0 0 47px rgba(217,180,106,.14);animation:cg-spin 240s linear infinite}' +
    '#al-gate .cg-wh::before{content:"\\2648\\FE0E   \\2649\\FE0E   \\264A\\FE0E   \\264B\\FE0E   \\264C\\FE0E   \\264D\\FE0E   \\264E\\FE0E   \\264F\\FE0E   \\2650\\FE0E   \\2651\\FE0E   \\2652\\FE0E   \\2653\\FE0E";position:absolute;left:50%;top:10px;transform:translateX(-50%);font:22px/1 "Noto Sans Symbols","Segoe UI Symbol",serif;letter-spacing:.3em;color:rgba(217,180,106,.35);white-space:pre}' +
    '@keyframes cg-spin{to{transform:translate(-50%,-50%) rotate(360deg)}}' +
    /* la luce che passa tra le sbarre */
    '#al-gate .cg-glow{position:absolute;left:50%;bottom:-20%;width:70vw;height:80vh;transform:translateX(-50%);background:radial-gradient(ellipse at 50% 100%,rgba(255,206,120,.42),rgba(255,180,90,.12) 40%,transparent 70%);filter:blur(10px);animation:cg-br 7s ease-in-out infinite alternate}' +
    '@keyframes cg-br{from{opacity:.65}to{opacity:1}}' +
    /* il cancello di ferro: due ante che si aprono piano */
    '#al-gate .cg-gate{position:absolute;left:50%;bottom:0;width:min(760px,96vw);height:min(78vh,720px);transform:translateX(-50%);perspective:1400px}' +
    '#al-gate .cg-door{position:absolute;bottom:0;width:50%;height:100%;transform-origin:0 50%;animation:cg-open 3.2s cubic-bezier(.3,.6,.2,1) .4s forwards}' +
    '#al-gate .cg-door.is-r{right:0;transform-origin:100% 50%;animation-name:cg-open-r}' +
    '#al-gate .cg-door.is-l{left:0}' +
    '@keyframes cg-open{to{transform:rotateY(-58deg)}}' +
    '@keyframes cg-open-r{to{transform:rotateY(58deg)}}' +
    '#al-gate .cg-door i{position:absolute;top:14%;bottom:0;width:4px;background:linear-gradient(90deg,#0a0a12,#2a2433 45%,#0a0a12);box-shadow:0 0 0 1px rgba(217,180,106,.08)}' +
    '#al-gate .cg-door i::before{content:"";position:absolute;left:50%;top:-22px;width:12px;height:24px;transform:translateX(-50%);background:#1d1925;clip-path:polygon(50% 0,100% 70%,50% 100%,0 70%)}' +
    '#al-gate .cg-door.is-l::before,#al-gate .cg-door.is-r::before{content:"";position:absolute;left:0;right:0;top:14%;height:5px;background:#16131d;box-shadow:0 120px 0 #16131d,0 330px 0 #16131d}' +
    '#al-gate .cg-door.is-l::after,#al-gate .cg-door.is-r::after{content:"";position:absolute;top:2%;width:86%;aspect-ratio:2/1;border:5px solid #1a1622;border-bottom:0;border-radius:999px 999px 0 0}' +
    '#al-gate .cg-door.is-l::after{right:-43%}#al-gate .cg-door.is-r::after{display:none}' +
    /* il contenuto */
    '#al-gate .cg-box{position:absolute;left:50%;top:44%;z-index:3;width:min(600px,90vw);transform:translate(-50%,-50%);text-align:center;opacity:0;animation:cg-in 1.6s cubic-bezier(.2,.8,.2,1) 1.6s forwards}' +
    '@keyframes cg-in{from{opacity:0;transform:translate(-50%,-44%)}to{opacity:1;transform:translate(-50%,-50%)}}' +
    '#al-gate .cg-k{margin:0 0 16px;font:400 11px/1.4 "Josefin Sans","Trebuchet MS",sans-serif;letter-spacing:.42em;text-transform:uppercase;color:rgba(243,236,220,.72)}' +
    '#al-gate h1{margin:0;font:400 clamp(60px,11vw,128px)/.95 "Italiana",Didot,Georgia,serif;letter-spacing:.06em;color:#fbf3e0;text-shadow:0 0 40px rgba(255,214,140,.35),0 4px 30px rgba(0,0,0,.8)}' +
    '#al-gate .cg-s{margin:8px 0 0;font:400 clamp(26px,4vw,40px)/1 "Pinyon Script",cursive;color:#e3c27e}' +
    '#al-gate p.cg-t{margin:22px auto 30px;max-width:480px;font:italic 400 20px/1.5 "Cormorant Garamond",Georgia,serif;color:rgba(243,236,220,.9);text-shadow:0 1px 12px rgba(0,0,0,.85)}' +
    '#al-gate .cg-act{display:flex;gap:14px;justify-content:center}' +
    '#al-gate a.cg-btn{flex:1;max-width:200px;display:inline-block;padding:16px 18px 14px;font:400 12px/1 "Josefin Sans","Trebuchet MS",sans-serif;letter-spacing:.34em;text-transform:uppercase;text-decoration:none;color:#f3ecdc;background:rgba(8,9,22,.55);border:1px solid rgba(217,180,106,.55);border-radius:999px;transition:background .3s,color .3s,box-shadow .3s}' +
    '#al-gate a.cg-btn.is-main{background:linear-gradient(180deg,#f2d79a,#c79a4a);border-color:#f2d79a;color:#1b1406;box-shadow:0 0 30px rgba(242,215,154,.35)}' +
    '#al-gate a.cg-btn:hover{background:#f3ecdc;color:#140f05;box-shadow:0 0 40px rgba(255,220,160,.5)}' +
    '#al-gate small.cg-f{display:block;margin-top:28px;font:400 10px/1.6 "DM Mono","Courier New",monospace;letter-spacing:.18em;text-transform:uppercase;color:rgba(243,236,220,.5)}' +
    '@media (prefers-reduced-motion:reduce){#al-gate .cg-st,#al-gate .cg-wh,#al-gate .cg-glow{animation:none}#al-gate .cg-door{animation:none;transform:rotateY(-58deg)}#al-gate .cg-door.is-r{transform:rotateY(58deg)}#al-gate .cg-box{animation:none;opacity:1}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="cg-st"></div><div class="cg-st is-b"></div><div class="cg-wh"></div><div class="cg-glow"></div>' +
    '<div class="cg-gate" aria-hidden="true"><div class="cg-door is-l">' + bars + '</div><div class="cg-door is-r">' + bars + '</div></div>' +
    '<div class="cg-box"><p class="cg-k">Zodiac Academy &middot; Tucana &middot; ' + new Date().getFullYear() + '</p>' +
    '<h1>Solaria</h1><p class="cg-s">dove le stelle scelgono</p>' +
    '<p class="cg-t">Il cancello di ferro si apre una volta l&rsquo;anno, la notte del Risveglio. Dietro, quattro Case, dodici segni e un trono che aspetta. Per entrare basta un account: accedi, oppure registrati.</p>' +
    '<div class="cg-act"><a class="cg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="cg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1084099">Registrati</a></div>' +
    '<small class="cg-f">gdr play by forum &middot; urban fantasy &middot; personaggi originali</small></div>';
  b.appendChild(g);
})();
