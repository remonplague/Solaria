/* Solaria - avvio della skin nuova (solariaprove.forumfree.it). Codice di Skylark.
   Si carica per primo dal riquadro "in cima": i dati salvati, il tema (Notte o Meriggio), l'ora di Tucana
   e le porte chiuse: chi non ha un account vede solo il cancello. */
(function () {
  /* i dati salvati prendono il prefisso "sol:", cosi' non si mescolano con quelli degli altri forum
     sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^um[:-]/;
    [window.Storage && Storage.prototype].forEach(function (S) {
      if (!S) return;
      ["getItem", "setItem", "removeItem"].forEach(function (m) {
        var o = S[m];
        S[m] = function (k) {
          var a = [].slice.call(arguments);
          if (typeof k === "string" && P.test(k)) a[0] = "sol:" + k;
          return o.apply(this, a);
        };
      });
    });
  } catch (e) {}
  /* la copertina sta su GitHub accanto a questo file */
  var BASE = "";
  try { BASE = (document.currentScript && document.currentScript.src || "").replace(/[^\/?#]*([?#].*)?$/, ""); } catch (e) {}
  var H = document.documentElement, t = null, h = new Date().getHours();
  try { t = localStorage.getItem("um:tema"); } catch (e) {}
  if (h < 5) h += 24;
  /* sol-skin spegne la base di emergenza scritta in "Colori e stili" */
  H.classList.add("um-on", "sol-skin", "sol-v6", t === "candele" ? "um-candele" : "um-ossidiana");
  H.setAttribute("data-ora", h < 9 ? "alba" : h < 17 ? "giorno" : h < 21 ? "vespro" : "notte");
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy|Validate|Auth)/i.test(location.search)) return;
  H.classList.add("um-locked");
  var light = t === "candele", acc = light ? "#a8761c" : "#e8b04a";
  var css = document.createElement("style");
  css.textContent =
    "html.um-locked body>*:not(#um-gate){display:none!important}" +
    "html.um-locked,html.um-locked body{overflow:hidden!important;margin:0!important;padding:0!important;background:" + (light ? "#f1ebdf" : "#0a0a0b") + "!important}" +
    "#um-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:hidden;font-family:'Space Mono',monospace;color:" + (light ? "#3a3226" : "#e6e1d6") + "}" +
    "#um-gate:before{content:'';position:absolute;inset:-30px;background:url('" + (BASE ? BASE + "copertina.jpg" : "") + "') 62% 50%/cover;filter:blur(3px) brightness(" + (light ? "1.15" : ".5") + ");opacity:" + (light ? ".4" : ".95") + "}" +
    "#um-gate:after{content:'';position:absolute;inset:0;background:radial-gradient(60% 55% at 50% 45%,transparent," + (light ? "rgba(241,235,223,.92)" : "rgba(10,10,11,.9)") + ")}" +
    "#um-gate .ug{position:relative;z-index:1;width:min(470px,88vw);padding:42px 38px 34px;text-align:center;border:1px solid " + (light ? "#d8c9a8" : "rgba(232,176,74,.35)") + ";background:" + (light ? "rgba(251,247,238,.92)" : "rgba(12,11,10,.88)") + ";animation:ugIn .9s cubic-bezier(.2,.8,.2,1)}" +
    "#um-gate svg{width:64px;height:64px;fill:none;stroke:" + acc + ";stroke-width:2;stroke-linecap:round}" +
    "#um-gate svg .f{fill:" + acc + ";stroke:none}" +
    "#um-gate small{display:block;margin-top:16px;font-size:10.5px;letter-spacing:.3em;text-transform:uppercase;color:" + acc + "}" +
    "#um-gate h1{margin:10px 0 0;font:900 54px/.95 'Playfair Display',Georgia,serif;text-transform:uppercase;color:" + (light ? "#1a140c" : "#fbf5ea") + ";text-shadow:3px 3px 0 " + (light ? "#e6cf9c" : "#b47b1c") + "}" +
    "#um-gate p{margin:20px 0 24px;font:italic 400 17px/1.6 'Source Serif 4',Georgia,serif}" +
    "#um-gate .ub{display:flex;gap:10px;justify-content:center}" +
    "#um-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:132px;height:42px;font-size:11px;letter-spacing:.22em;text-transform:uppercase;text-decoration:none;color:" + (light ? "#1a140c" : "#fbf5ea") + ";border:1px solid " + (light ? "#c9b48a" : "rgba(232,176,74,.4)") + "}" +
    "#um-gate a.on,#um-gate a:hover{background:" + acc + ";color:#0a0a0b;border-color:" + acc + "}" +
    "@keyframes ugIn{from{opacity:0;transform:translateY(18px) scale(.98)}}@media (prefers-reduced-motion:reduce){#um-gate .ug{animation:none}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "um-gate";
  g.innerHTML = '<div class="ug"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="15"/><path d="M50 14v14M50 72v14M14 50h14M72 50h14M24.5 24.5l10 10M65.5 65.5l10 10M24.5 75.5l10-10M65.5 34.5l10-10"/><circle class="f" cx="50" cy="50" r="5"/></svg>' +
    "<small>Zodiac Academy · Tucana</small><h1>Solaria</h1>" +
    "<p>Il cancello è chiuso.<br>L'Accademia si sta preparando, e si entra solo su invito.</p>" +
    '<div class="ub"><a class="on" href="/?act=Login">Entra</a><a href="https://accounts.forumfree.it/?act=Reg&amp;cid=1084099">Registrati</a></div></div>';
  b.appendChild(g);
})();
