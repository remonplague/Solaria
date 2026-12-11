/* SOLARIA - Zodiac Academy, anno accademico 2026-2027. Motore del forum (solariaprove.forumfree.it).
   Codice di Skylark. Urban fantasy ispirato a Zodiac Academy.
   Stessa impaginazione di Oltre la Foschia, Cronache dei Sette Regni, Prythian e Lilac & Gooseberries (motore: fork di quest'ultimo).
   Con localStorage "um:dev" = "1" il motore si ferma: serve per provare una copia nuova. */
(function () {
  "use strict";
  var W = window, d = document, H = d.documentElement;
  var UM = W.UM = W.UM || {};
  if (UM.started) return;
  try { if (localStorage.getItem("um:dev") === "1" && !UM.dev) return; } catch (e) {}
  UM.started = 1;
  /* da dove arrivano i file (jsDelivr, versione fissata): le immagini caricate su GitHub stanno accanto al codice */
  var BASE = (function () { try { var s = d.currentScript && d.currentScript.src; return s ? s.replace(/[^\/?#]*([?#].*)?$/, "") : ""; } catch (e) { return ""; } })();

  /* ---------- attrezzi ---------- */
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " ").replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function param(name, url) {
    var m = String(url || location.search).match(new RegExp("[?&]" + name + "=([^&#]*)"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function num(t) { var m = String(t || "").replace(/\./g, "").match(/-?\d+/); return m ? +m[0] : 0; }
  var ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
  var store = {
    get: function (k, ttl) {
      try { var o = JSON.parse(localStorage.getItem("um:" + k)); if (o && (!ttl || Date.now() - o.t < ttl)) return o.v; } catch (e) {}
      return null;
    },
    set: function (k, v) { try { localStorage.setItem("um:" + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("um:" + k); } catch (e) {} },
    wipe: function (pre) { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("um:" + pre) === 0) localStorage.removeItem(k); }); } catch (e) {} }
  };
  /* le pagine del forum sono in windows-1252 */
  function getDoc(url) {
    return fetch(url, { credentials: "same-origin" })
      .then(function (r) { return r.arrayBuffer(); })
      .then(function (b) { return new DOMParser().parseFromString(new TextDecoder("windows-1252").decode(b), "text/html"); });
  }
  /* dadi uguali per tutti: il seme e' il numero del messaggio */
  function seeded(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
      var t = (h ^= h >>> 16) >>> 0;
      return t / 4294967296;
    };
  }
  function onScroll(fn) {
    var busy = false;
    W.addEventListener("scroll", function () {
      if (busy) return;
      busy = true;
      requestAnimationFrame(function () { busy = false; fn(); });
    }, { passive: true });
    fn();
  }
  function ready(fn) { if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn); else fn(); }
  function plural(n, a, b) { return n + " " + (n === 1 ? a : b); }
  /* ======================================================================
     IL MONDO: il Regno di Solaria e Zodiac Academy, anno accademico 2026-2027.
     Luoghi, regni, ore, il cielo, gli eventi celesti (testi originali, in italiano)
     ====================================================================== */
  /* le immagini: le icone 200x200 di darleygraphs (tumblr), fatte per il gioco "Heaven in Hiding".
     Ogni luogo ha la sua serie: sulla prima pagina diventano un muro di icone, in bianco e nero finche' non arriva la luce */
  function tb(p) { return "https://64.media.tumblr.com/" + p; }
  var SET = {
    mente: ["5f459fcc3bab0aea2f41dc61a527a188/6a03fdcc224b367c-fa/s250x400/305d4aba3027c171e0b3b176eda3241082ce8f86.jpg", "95fb86073b67d31164d9f7856fd0f08a/6a03fdcc224b367c-ff/s250x400/49138d552aa00eff44df7bf34c867726316014b8.jpg", "c55b315ad426c77bf2b464ddf69ddb71/6a03fdcc224b367c-29/s250x400/28f7b91cabc1c5366398f45105474d79831e207f.jpg", "9b2922e28234460aea2f486b6aabb999/6a03fdcc224b367c-55/s250x400/498edef33239a02870781dd98e838ef5f1129345.jpg", "b4e3cb66a2444ca6729a6e23714d0c9f/6a03fdcc224b367c-2c/s250x400/1ed7237bb75ab08a22e961f37c639f6c561015ee.jpg", "e87da00260ec68e1d4676367381f8ab9/6a03fdcc224b367c-59/s250x400/9c07799bde1b57803d25c9e5ffc74e4ebfd037ab.jpg", "133e6bd89198de4bef07ccf3c659195d/6a03fdcc224b367c-13/s250x400/71d6640299993df7766c17a9354515ab75bc0fb9.jpg", "1510e51214e4512a7911a3273c8689c1/6a03fdcc224b367c-1a/s250x400/897f82ec5fb7b5c49bf21c24538f7a7d1fcb1068.jpg", "538b274e3251f20afefc69315ed69538/6a03fdcc224b367c-16/s250x400/ae0a14fd795511b535c857e13cba4b6a1c0fa948.jpg"],
    magix: ["db10706106389f1fb70f559209c5aea8/9d6fcf09c1891dc9-b2/s250x400/037d0ce07e263d0918d5b83c031a218262551674.jpg", "2af2c4f9f916e79c979057c9630da578/9d6fcf09c1891dc9-ce/s250x400/d96708eaa895febd721947b14100dfc1f00f9ac0.jpg", "c2ed4ed52714eb1f1f180033513a96cd/9d6fcf09c1891dc9-4f/s250x400/d78572df353ac38bcb1364e2253bac1c9b451dd6.jpg", "22ca8fde5c1a52164306c1331ef25d18/9d6fcf09c1891dc9-fb/s250x400/a0545e0dbb4222f33373ccfc6b3cbc392c58d039.jpg", "697f2f56c2c3bd8769534476bbd15ae2/9d6fcf09c1891dc9-e2/s250x400/fcdc013ea862ed7988af3da8c45313d0010a190f.jpg", "75fc590920d0829a72063edef9594b2e/9d6fcf09c1891dc9-a0/s250x400/6b7ec42622018d75df793605cd03a5d92440f62d.jpg", "df95efdbd5db9dad4a8803e567d001b1/9d6fcf09c1891dc9-64/s250x400/b6f957e30755e1084c53d30811f97305dd5944eb.jpg", "69e7bb35fd5bb307a5c5402f74caafb6/9d6fcf09c1891dc9-8f/s250x400/5a2751a4a285c0d9d2ea55cfafd45d67d6dbc337.jpg", "d0f6084c583058eb03e9507cfd6b5d3d/9d6fcf09c1891dc9-d7/s250x400/a7df8a5213d86ffa6480b03d525809399117cf69.jpg"],
    alfea: ["814215430029d4d03dc45d33727e43e9/a9de8f8e70b55354-c2/s250x400/d2b41614f541956c9735e66f780ad237eedd68b8.jpg", "75de1d60fe740b693074de53040880bc/a9de8f8e70b55354-d7/s250x400/0b43390ade371ce1d5fb8022147a186e959c9ec6.jpg", "71c6d06aa4e45ec4d40cd092fa6e98a3/a9de8f8e70b55354-4e/s250x400/aa8fd238179311050abc120fe401a2c613eadf9f.jpg", "5b7aad70be07b40a3c12dea82c69e2c8/a9de8f8e70b55354-07/s250x400/ed848454bec251445d12c5904546caafd2aea1e2.jpg", "1a727a6a8cadafb4a6f571664165f60b/a9de8f8e70b55354-18/s250x400/1d41a70b42c99583175ddfbb74dc10b6e83facfa.jpg", "11b8e66b04cc4824962b30b4642c3e30/a9de8f8e70b55354-bc/s250x400/8cb56585282f52636bfd14d732237a9c3878d848.jpg", "d2af66c27e79c68754e772370d482ca3/a9de8f8e70b55354-1c/s250x400/5a2c0f0a0e510f8a0eba584653863e2cd582868f.jpg", "274d39c33227671e9352717daa4990a9/a9de8f8e70b55354-85/s250x400/6c8c2ec396de9ab2ea0a6f497e14c95c2b83eb34.jpg", "01a453983d1d923222b6808fe42d1487/a9de8f8e70b55354-3c/s250x400/5aeca38df7def4f2bf40c034bb170f80ed55e7d1.jpg"],
    eraklyon: ["13de8e130d94791563999296eb9fe0c6/465a95a87fddc919-24/s250x400/ad0648596f40b672c5548763d82225f956cc0e06.jpg", "adae780d84047778e855f25f75f7e208/465a95a87fddc919-e5/s250x400/e108503e3284b8854490fde797682265fae86297.jpg", "c87790a0d5b01e7474869658f55b20ec/465a95a87fddc919-6a/s250x400/66babe1682deed22ae2fc46801298a9e155f4fee.jpg", "9bb25b9d250af5e03f8665e95a58cd33/465a95a87fddc919-6f/s250x400/4c42928ffc26923d1336944615281d29d7a56938.jpg", "adb770a35aef94f08ca6881b878e0274/465a95a87fddc919-3c/s250x400/ef20b44f0a59937c44e64a3bdbc6063b8a016aed.jpg", "582db8b3cf6d6dd210f0d034b8458fd2/465a95a87fddc919-2a/s250x400/026e87b58381e8a244f9c912ca4681634cef7ea9.jpg", "d472324628a47418870a527d0ecde585/465a95a87fddc919-a5/s250x400/180053a43516f7eb1e57f1c3a84f105ca5f5e19c.jpg", "53810c7476560d101e0ea169b8ddb7d9/465a95a87fddc919-26/s250x400/cdecfbc97f4635a0cfd60fa55229ae243968b0c2.jpg", "1a54c10df3b5bd577d71594b70acd039/465a95a87fddc919-7f/s250x400/b6c82da4507866a782239c27c5ac0d4459355f0c.jpg"],
    linphea: ["0dfb79eecc078799ffa83710a18b52f1/207b895411ba52f1-1c/s250x400/219ab248df6eb860ccbc90374e85b009fa35debc.jpg", "f5c2ca483e4c42b9838df7b92197bfc9/207b895411ba52f1-07/s250x400/f6f540587cba050b5c9ee53094dac09cb67407c1.jpg", "025cc6519d29fcd0d2634f4299d81511/207b895411ba52f1-88/s250x400/339b63e6f83473e2c00bfd73b511ffc5334a54cf.jpg", "704a7e4f73384d6ee8c04d785417f260/207b895411ba52f1-cf/s250x400/64cec9cf76e13f8f953aeab8a04b46980a0793c9.jpg", "a62b7fd3fe2a77c503131187c4c66d0d/207b895411ba52f1-42/s250x400/e2c3637a1d77404246ea01dc55fdaa979176eac0.jpg", "02e627eaec9611fef918a5b004bb685d/207b895411ba52f1-d1/s250x400/0007f9394d44f2f40931851a03cdf909440c1fdd.jpg", "7f3eac676ba3ef98d744a48678ac6393/207b895411ba52f1-15/s250x400/1568ac212ba0d4d0278799767303728451f957d7.jpg", "1f785276511a392b04ba41736138bde0/207b895411ba52f1-f2/s250x400/644766057c561eb68cf6925f12e301301f09a944.jpg", "2f78b9d412968aca67e5b9077b8672f8/207b895411ba52f1-39/s250x400/597fc4632d98eec1718a7b75b3bd55e16fc184e9.jpg"],
    domino: ["d474bd3b19d5b3afde774a8a941c5ca9/b88fc41bedd2a464-22/s250x400/86cc058249dcefdcfdc2656202bcf4322919b81e.jpg", "6b8de49dbe4e274043d6cd033796f8ad/b88fc41bedd2a464-24/s250x400/0afa7a277d9c1afffed68387d7152d43ba370b83.jpg", "7e38f3f8bae0df38622f93cf9a166e67/b88fc41bedd2a464-af/s250x400/39fe2186a92e1b648dfa1f219dbf6f4ed94425d3.jpg", "6de27b401ca81b936486c1dd58fb9f73/b88fc41bedd2a464-c0/s250x400/aa36a5fad4ea1f1add2a3ede0790778d19dd5034.jpg", "aefe5abc6500eec711562755456a2180/b88fc41bedd2a464-ba/s250x400/208de549d77ff5103e1fe065585b976ddc0a5ba0.jpg", "5aa3c294e36fd45b5c489dfe2789ce2d/b88fc41bedd2a464-e7/s250x400/d68955cd3ce5523d3d51438fa37f749a191b4667.jpg", "680d55d54d8b517e2dc88705e4352024/b88fc41bedd2a464-12/s250x400/950f1da9b0c83a1d6654136246933bb0093157f8.jpg", "02609e9c9f2eb31330075fe1eade6454/b88fc41bedd2a464-12/s250x400/91c81013f7913dd9b0f1641d4fc3a967686bd734.jpg", "13f433a6248695a627bdaea612865835/b88fc41bedd2a464-94/s250x400/4057afa6010fcbe2425e1468c9910f5d63182f4a.jpg"],
    solaria: ["ee13ca1246c75a6f6a5dc17d715f32b5/b6246dc4f94bdf70-95/s250x400/8f27432950d469e67edb31dae23aa9514ee1939e.jpg", "9805429d363579caf8c55e2777bf9f43/b6246dc4f94bdf70-36/s250x400/40ca1de9a2de1e5f050ffdf49d60e51c2323c0b0.jpg", "779efffaef1176e7b69d862c55be187c/b6246dc4f94bdf70-96/s250x400/bfcef6dc32583f1fbb01ae076be0312d6b2725bb.jpg", "1dc9c4a8630f64d5a2c74e9b252a77d5/b6246dc4f94bdf70-0f/s250x400/3033489b310e5386f3e251f00fbb77198ab121a4.jpg", "9751e7f277b175fcc93cf284d580a422/b6246dc4f94bdf70-bf/s250x400/932402a2c8e1f4ef7e5fb686aba63f0f03c15ed0.jpg", "105cbd63cfa0fff6c082f3b0005770d4/b6246dc4f94bdf70-88/s250x400/6f5b0782252b0a6a7577189acec8f652c3931f32.jpg", "2b4373350b9dccc08dbe3b1a8686f24a/b6246dc4f94bdf70-fd/s250x400/aa1ec372d07b9bcdda94ee403581715501142694.jpg", "ccf6f8bbbf4717b3edceb18a59b1f65b/b6246dc4f94bdf70-7d/s250x400/7a9c21e1ee7d098398a0e92f3754ba74633dd777.jpg", "ee8b0f5fa48faf1cc32c6685b7e2f2b3/b6246dc4f94bdf70-1d/s250x400/cacd676024037996e5042d9f5a843c70780fe6a4.jpg"],
    specialisti: ["51cb35af1df869bd51806a6724e76fb3/a1c815ab6ad706af-a1/s250x400/70046e0c1223034e3e15becafec664e8d9262eed.jpg", "c0b90c94c2de250364c7d7aa40d3648f/a1c815ab6ad706af-66/s250x400/42584c067cb8d6a080fa8ee674839bd226ed0149.jpg", "4ba062d9956fbdd7f22a3906c8b6a670/a1c815ab6ad706af-85/s250x400/f6102888d4f9e77508778efc0f730c5674235624.jpg", "c39cab9d5930f4b3ac6237b1659bfa8d/a1c815ab6ad706af-51/s250x400/a938d0da7a7d1f05c59c942951c7ae2448ca6c36.jpg", "9531339c962b3a64b558b24578eb0c61/a1c815ab6ad706af-17/s250x400/4bb604d6fe26c984ced11e1148c37ccca7a6df4d.jpg", "901ff4b00a527a94cc1e978c648d327e/a1c815ab6ad706af-37/s250x400/d2bd7168c0b9a4436789f17836f2182905918779.jpg", "ed539bf1e284b6d5d07a38bc1349324e/a1c815ab6ad706af-ea/s250x400/4c2ba60b4b48cd274cd9978bb96a8a439ab2c12f.jpg", "c5f76aee5d937d32d7f6ebb0fd1b26d6/a1c815ab6ad706af-e2/s250x400/fc87c509de4f0b4574e8ded3d0eeecfaa63ee1b2.jpg", "9bb845a2fceefe50e808d2a4bbcf27fc/a1c815ab6ad706af-da/s250x400/b0efa7eeeb7cfb5abbecf051f667a6e47ec05266.jpg"],
    fate: ["a339ffd7b64fb724413b0083267d68db/ee7cd1a7452ee61d-63/s250x400/c8ab3f5ce65f46b2711c9c7997278eda395dee0c.jpg", "d8633f2c1ea750141653702eee5545e1/ee7cd1a7452ee61d-0a/s250x400/c1e1e6d105c0d5e77d65d41a42034455e8398cb0.jpg", "34c27a9c378fe26f24734537cd6f1bcc/ee7cd1a7452ee61d-d2/s250x400/577eee7c76669b798941a74b4568cfb5cc26ae63.jpg", "2e354fe9b29a2b86a657e9db42f45f9f/ee7cd1a7452ee61d-46/s250x400/05d31a2577dbd1c06483e99007e1e21e84402a72.jpg", "862b2e4c110f1d094e09ecb3f3306753/ee7cd1a7452ee61d-05/s250x400/1c3f7d035d617e66fb4670b10ea2ba3ae493f998.jpg", "26d302220ea324ff845b3c2734410b7d/ee7cd1a7452ee61d-05/s250x400/aed6f4a5b3707e0dfa5c3cf0b2098ac4b38847a0.jpg", "73f5ea4ff26504b12643c946e5740f55/ee7cd1a7452ee61d-14/s250x400/709609e245ded32c0a67a58670f210d20add36b9.jpg", "d9c292f4f9e23741f371048869fe6c98/ee7cd1a7452ee61d-50/s250x400/31144374f5e450135a6e8f284094f3fcbaadefe3.jpg", "bf84d2e280f532f5b94f1aecdbcb2ff8/ee7cd1a7452ee61d-03/s250x400/7c0ff2cfd9840d644d5fa7211a140d9496c4269d.jpg"],
    streghe: ["0657d69bb12f70864bb3eed5166b056d/18b0639282894e68-a7/s250x400/00cd5acab80613f407c7864da21df1de552b2099.jpg", "70579e63733de674b310aab7604d8c8e/18b0639282894e68-14/s250x400/cf4458e013859deb2a7587ac9cd3cc7295e4c617.jpg", "8020cba2465b8b6a9587ec5d6d31b2e7/18b0639282894e68-f5/s250x400/63288f877815b900ccec33514a8df257bc47c9b5.jpg", "caa1cd834c4a450bd5d5e9f401b23ea9/18b0639282894e68-a7/s250x400/eb4ac78dc9ef834d136a102bb7ebda8cef62fb7c.jpg", "75e776e87356bc8064145b70fcb09181/18b0639282894e68-26/s250x400/49ede4b527d180f7db217524c85f13cd71b5abe0.jpg", "339d38a34a4571b51ee484d2bbdb74ed/18b0639282894e68-0f/s250x400/c65577aba27490b3491909227f8ea7953b9b1fad.jpg", "a204d39547a4df33ae88153e4dabf9fd/18b0639282894e68-07/s250x400/d2880a1eabb2979d7ee416bf7639fa7f642b9751.jpg", "166bcfa72b8f2820f5d816320d1a0408/18b0639282894e68-b2/s250x400/5cddbd967719258b0b5c7d2104ae9a81dee3a429.jpg", "3dcfc79678b0031fc24729ac14f547ba/18b0639282894e68-19/s250x400/128c5f3deda50c653e70ea1b01a5b893b881717c.jpg"],
    neon: ["7ec796bf416e662a3901450369d4b7f2/9c4e68db33553b8b-d1/s250x400/9c90f63b1e763d3e345c4a0800d17a767a68ca6e.jpg", "914b6f4c96395ca619f84254107875a4/9c4e68db33553b8b-10/s250x400/03a667b404661c9f08d259376b482414ad4f65d0.jpg", "252b28cf7c709c2200ad060d69b695a6/9c4e68db33553b8b-07/s250x400/b6c2cb8c1d31bf5f241e459dec163ef3e7eca898.jpg", "5b2f97e1cf8ff5c14a6196dbf35efc6a/9c4e68db33553b8b-f0/s250x400/5a89d7e750334f6feed4d7e2ee6adb0c557a44da.jpg", "9703e11894522ac3fefda1cb0816b2fa/9c4e68db33553b8b-91/s250x400/cc218c030b602aecf3795037dc2d68544350e1a0.jpg", "6417c86468d9f650fd1cee11e0c838aa/9c4e68db33553b8b-df/s250x400/a7cd7f82c32e519599ab9d3ef0b4230a886c33ad.jpg", "0ff6f61a95c1807fb38b415d69b2f276/9c4e68db33553b8b-0e/s250x400/7cca6be625a1a3d30cf6191e15c4747e14b2717a.jpg", "d389dcbbb3984f4df320158ae541851c/9c4e68db33553b8b-5a/s250x400/6739139ae43ed5e45a371d5110b3db3363d0c55a.jpg", "ef98378a37711cc234d1f947d4a78061/9c4e68db33553b8b-01/s250x400/3438cd93f42dd8050f4b56c10d353e63f188a338.jpg"],
    telecinesi: ["d5c9a00217f5bf0a82108f0987eb36e9/45d332939919920b-46/s250x400/c47b86ce614d9cd166386bfbc828dc9b2eb5dcf2.jpg", "6e76b33668a7877c2aae6339a67f3517/45d332939919920b-2a/s250x400/92e117f2c617242590a1f5326ec5c0e28681ca92.jpg", "6e17355e3c9a6a3067be0ed347e69082/45d332939919920b-74/s250x400/b3a40a493a7cb201ccf715f9c47ecffdb61381f8.jpg", "45a7575fc3843a94da48aca272d4baf2/45d332939919920b-9b/s250x400/fb911b9314ba3d584bdca20785c383c2d4b4ac1a.jpg", "118f11853676ce1bf5a089b171d6f22c/45d332939919920b-0e/s250x400/095637b7994dc01ab05d9adabc6f9256c847fb98.jpg", "0fa0cbd5424510c21d737d9fbaa85bca/45d332939919920b-1c/s250x400/2daee75c171bcdce8c3a79b2fa30651ad8d7c20e.jpg", "68c43b08c97ea7c4b8d256f4f5b80b50/45d332939919920b-79/s250x400/6d189bf9284a568bd795f7ac73435cb39e2a4ccb.jpg", "eca846671e237d740896ded804f92e70/45d332939919920b-87/s250x400/e1b454f6662f2dbb495dd7dc45688324bea686e2.jpg", "0efce36d2318501cf4a6ad53c9b2e9a3/45d332939919920b-6a/s250x400/4c9a8c2935b99bade2bbb13ccaaa6818a3f1de16.jpg"],
    aria: ["8f0dd370c2fb0289308bfc2755d81965/abfd10d1e19c777d-8d/s250x400/046fadaea0faecbf6c164eb3bf2569775e445261.jpg", "393a655598441a9dc3711d72ddbb8945/abfd10d1e19c777d-08/s250x400/93eacdfe5e46181034c183d3ef2440a3dbac3879.jpg", "2dd93079102f79dec6416f0eb8c209bb/abfd10d1e19c777d-08/s250x400/8a9bc6b4a883475bef5de88653ec479952df3d1e.jpg", "35936e37a9d792927026c521bbdecf9a/abfd10d1e19c777d-0a/s250x400/84dc07f8d8895517c3163e473b15d49e2ddbcf54.jpg", "1f6b464d06280d4eb70f5d963b56f8c2/abfd10d1e19c777d-21/s250x400/4975182ba816bec2b8456f4b5c325411eb1bdfbf.jpg", "9c64d9f175c33c1aed2b0fbfac81ff76/abfd10d1e19c777d-b8/s250x400/43dada9da260c95ced980c71fa3a220e01d7f2b9.jpg", "d796bbd1c105cfd40eead5a6525f058c/abfd10d1e19c777d-96/s250x400/b383956a3c1384b810c00fbd867160466cde4334.jpg", "15fdc76cdcbbc0114b679c50d842f40b/abfd10d1e19c777d-1f/s250x400/69d24c59064f79e51108c772bd7e1e53797388d1.jpg", "4b5db6d757cb53429934454559b050c8/abfd10d1e19c777d-a8/s250x400/e376606c5d9e5f6dbad7b569cd0cfbef4af6d633.jpg"],
    terra: ["6a24c1af4efba3b7f4dea33d61406c34/08114ba0188ba4a5-cf/s250x400/7f9b172d9768dd33eb8c5b36111f4d3e0374c7f3.jpg", "eabc3136f59248f720e544f38a03bdd1/08114ba0188ba4a5-5c/s250x400/21e88cfa0196db49c89080e80d79e31c3c2eac0a.jpg", "6af359c391b51eff5f29ba8add620108/08114ba0188ba4a5-77/s250x400/219d88dbc9ace573ef78dde4ff41d688d22c6150.jpg", "7932d3d9cbd859d0fed36c1e96bde550/08114ba0188ba4a5-2c/s250x400/c589b24117928037e0d8b52c9c810fd744d6787a.jpg", "b8310482644c971ffa686979982b7e63/08114ba0188ba4a5-48/s250x400/c8456a84fa3aca55240226cb6ffb25e3812eb8b0.jpg", "26022568cd1cf6e94e80b4ba03cc0487/08114ba0188ba4a5-5b/s250x400/949a1749369f7fa40330a94fb1f1d03f5bbe8ddf.jpg", "892e0d7ba17949dd81ac449281be9c3d/08114ba0188ba4a5-a4/s250x400/0ca32b87b3ea8ae63e77680a348fc65aa48d0d75.jpg", "da13973ea282fd8e62784982c160eb05/08114ba0188ba4a5-fb/s250x400/ed4e73b492f7d30a96fe69d6a11ccb4bf3e919cb.jpg", "21404d5abe2ee09d7743c9a447087b01/08114ba0188ba4a5-2d/s250x400/42d8fa07e8daf71eae11d160c168ab83f81ba753.jpg"],
    luce: ["6368c929c9ed642257b2448853820983/4900a51a697f5ba1-9c/s250x400/11c3a12b8874f82c75cdff8e311ce6cfd3f259ff.jpg", "1b8774b1484886b20c16cbc5f727d1d5/4900a51a697f5ba1-49/s250x400/b403063d46877c9559fba3b96527762997f8413d.jpg", "50e82fa03571ba4408972c0153e7eb3d/4900a51a697f5ba1-a3/s250x400/57d77227a30036262de480522bf3d8890c70e35e.jpg", "a0a5a439e2914ede3d83e96fa57c0723/4900a51a697f5ba1-77/s250x400/e4ae1c402562adc90e749eff42a67137cbe07795.jpg", "0c38c07741fb02163fd839e2cbfb6a73/4900a51a697f5ba1-b5/s250x400/76a0202c29f1ab425a0f30c294a030afeb426d08.jpg", "3e104ee710c0a0294cf75527db2b894e/4900a51a697f5ba1-6b/s250x400/1654cde9189f045c91083d4b95c036907f25c547.jpg", "2df5cfad5dbd1f838ae5c1f11deda106/4900a51a697f5ba1-5c/s250x400/9dfdaeee8391e18954f3d908d7491723328a2dce.jpg", "2a861e45ab921717432c142c7582f274/4900a51a697f5ba1-2f/s250x400/a10251fea3fe145779d34639726cb2e585036ec0.jpg", "99b3f6e03977890ab73149bc32364afa/4900a51a697f5ba1-41/s250x400/3f0582a77930e1bdbf3ead69557e20c088dd0c0c.jpg"],
    acqua: ["2eee6e183bc95c6b7d8630255d5c9ebd/23f1f32d4eef4bbe-c3/s250x400/dcfc811d968833174c863d56b11547b31cb20b1f.jpg", "8d55aca7b169393d195b58f678b3aaca/23f1f32d4eef4bbe-cd/s250x400/26c56a442f436f14531d25b334508c85cc000331.jpg", "504b2773402667c97c36d3808cfb7257/23f1f32d4eef4bbe-01/s250x400/828e4b58a611a6e96eb7a0f302b0331e04c46d3f.jpg", "db6676d603b131566126819b220084cc/23f1f32d4eef4bbe-c2/s250x400/406c3b4b54890488c5678f5db961e220148508ca.jpg", "327bdc8a71df187476f08271c9f010fb/23f1f32d4eef4bbe-50/s250x400/47e3ca9fd9300a74994170c4e33f840f1275cfa5.jpg", "87825c4a79b7695ce4ffaf3c192f0a6c/23f1f32d4eef4bbe-2c/s250x400/bec8736810e990038134ad2479adaf61b9f7fee7.jpg", "66864c15e8d4cdf2a2cf445135360eeb/23f1f32d4eef4bbe-e2/s250x400/557cc05209912cc2abbed1662f509220f3b83a2a.jpg", "ae4f2ebb21b83eb3c6d5788bf10e5a44/23f1f32d4eef4bbe-10/s250x400/3c740147c87f8cc7769f10d568f5143955487b7c.jpg", "0f9fc35b7c8cc9ab1611a0300f0f0f0b/23f1f32d4eef4bbe-95/s250x400/3eb98992a1c5906253e7805b90ba9e49716ecd3c.jpg"],
    fulmine: ["f113501ffe690414d10434a400b00e7f/43f0f276d648a37c-3a/s250x400/39672c7a81ba26460478ad7952439d1db5db9869.jpg", "84ca10db715f4e13119885960cb8498a/43f0f276d648a37c-6e/s250x400/14693b0c3b7eb1a9255248937d81006b4f24263b.jpg", "2c45a0862d04a5744ca36c33ccbc49b6/43f0f276d648a37c-ca/s250x400/231d8670d0e1e2db9343264be743e9b7bd156567.jpg", "4948a64c9793b6ac9d5fb3bf07c10510/43f0f276d648a37c-fe/s250x400/15f135199ef55999b1b355c681c024d7a040e112.jpg", "b3a7794853ca1d29e84fcbc4107ef527/43f0f276d648a37c-1b/s250x400/8e2fd21328cd393b062594818c7d5d194afce513.jpg", "51fe768bd202ce513f936ffa20be38b8/43f0f276d648a37c-24/s250x400/3c97e9f77886eea668050784ad8330561a373be1.jpg", "130ddcaf2d69617ace4ef4a6f70f7e9a/43f0f276d648a37c-af/s250x400/a1b23fdd41afd1c460a9d75243a32da5e68bab12.jpg", "ddde29f8ce8548e8747386fff437f97b/43f0f276d648a37c-3d/s250x400/4846e65a1c23bbcb8d63c225c625b9d15f9ca85c.jpg", "d494334ae73e3646c254f94aed87ee4a/43f0f276d648a37c-99/s250x400/f4d9d237a3abb2be2f5a8bf2c502ce21f105dbfd.jpg"],
    ghiaccio: ["bea1b1cc797571b8fbf8666cc996d5b2/d9510be00cf0f091-f2/s250x400/7473877c2a5a762fcb7c985817fc7b37630e8e26.jpg", "989251a8a2aef6e05e124143a5e8a5b1/d9510be00cf0f091-7f/s250x400/237e410865dc86be199f34e6003f872355d11b1c.jpg", "2072e6d267deb9700ae175ef33ce0b1b/d9510be00cf0f091-9f/s250x400/6242c41c56176b63ed321a494022b93400df86b2.jpg", "79d78acc818cc6ad2790e548eeb6201b/d9510be00cf0f091-7c/s250x400/1d9be341a601d396bdeb98ed77bd16da887c8769.jpg", "c6ca6abd2e0dbeae586918383d642f4f/d9510be00cf0f091-d8/s250x400/bdb657618aa621244e91914cce5a9e6403db12fd.jpg", "5ba11ecf3496745aecb395a974506bf4/d9510be00cf0f091-d8/s250x400/4725ed6a3183e06c01d4316e4377c32f7f46b1ff.jpg", "103f6bbf72aec79b387ee0f0e145fc15/d9510be00cf0f091-c2/s250x400/6f3e87620dfb594febc90c65f6e46b9bbac77f6e.jpg", "90ba76553b9eb6405242f56fc79f3226/d9510be00cf0f091-3f/s250x400/69c29abe110c75ff71e497029659802d05f94029.jpg", "03153b3fe54607b081f2e8197b23e0de/d9510be00cf0f091-dd/s250x400/d51f2524247a259cb80c5cfc45eb41e552804421.jpg"],
    fuoco: ["10235c060e1a8b8d851aa2f66c5cf9a8/a2fbcf657d8a5f52-77/s250x400/37ce4b7b5b54863a24c1609f576067c90824fc49.jpg", "ddea1aa629c8119bbc16dc9df7a8727b/a2fbcf657d8a5f52-43/s250x400/00a039268c639b7b9e6afb3343e63afd0f5b5c74.jpg", "e6e40bb62288f8023a637250c0edfc32/a2fbcf657d8a5f52-01/s250x400/3d1e1095ba25a965ab5b12d74504436f3106b312.jpg", "52f4a74715b9a0503227a9938a17da88/a2fbcf657d8a5f52-dc/s250x400/fa59da73ebae09f41e56e7841d870a017a67a3e1.jpg", "73fb099ec153e91ad413bbc3472db7c5/a2fbcf657d8a5f52-24/s250x400/23189f9f505e268438474a89100e8d75d96602c0.jpg", "f4efcb4cd2f222717910c96d1928086c/a2fbcf657d8a5f52-3d/s250x400/b88476a0ee73a0bffc71afe5be2257dcf6948420.jpg", "b99f9e3e4bf28d6cc78085d3dd5de19a/a2fbcf657d8a5f52-1f/s250x400/d4b7eef4f4ef9ebe8022ed364fb40ef550e46186.jpg", "e7c76ba3730b95e3ff62c6ab5113ec8a/a2fbcf657d8a5f52-37/s250x400/7cfd2d5b33679ebdbb08ae7bd97c420041f4c5db.jpg", "dbb4131d7b5135f3a07d0f76bb3b7073/a2fbcf657d8a5f52-5a/s250x400/3f1985a4c45edec42050e2d10a2b296393e876c6.jpg"]
  };
  Object.keys(SET).forEach(function (k) { SET[k] = SET[k].map(tb); });
  /* un muro di icone: n icone della serie, a partire da "da" (giro su se stesso) */
  function scelte(set, ix) { var a = SET[set] || []; return ix.map(function (i) { return a[i % a.length]; }); }
  function muro(set, da, n) { var s = SET[set] || [], o = []; for (var i = 0; i < (n || 9); i++) o.push(s[((da || 0) + i) % s.length]); return o; }
  var CITY = {
    hero: BASE ? BASE + "copertina.jpg" : "https://images.unsplash.com/photo-1495316364083-b5916626072e?auto=format&fit=crop&w=2000&q=70",
    schedario: scelte("solaria", [2]).concat(scelte("fate", [0, 4, 6])).concat(scelte("mente", [7, 0, 2]), scelte("solaria", [2, 1, 3, 5])),
    gate: SET.solaria[1]
  };

  /* ---------- i luoghi di gioco: l'Accademia, le Quattro Case, il Regno di Solaria ----------
     k chiave, n nome, b etichetta breve, g capitolo, col colore, imgs il muro di icone, fx l'effetto sull'immagine,
     lv quanto e' forte la magia (1-4), mo chi si incontra, chi/cap/terra/oggi/teme/luoghi la scheda del luogo */
  /* le fotografie dei luoghi: Unsplash (licenza libera), una per sezione, scelte per ogni luogo */
  var FOTO = { "orbe": "photo-1765106893132-f57d311b2e3a", "venere": "photo-1663729222408-13f44951492c", "osservatorio": "photo-1727034393564-dc7b0275686d", "jupiter": "photo-1736066330610-c102cab4e942", "marte": "photo-1583607264434-2d8e199b3a17", "urano": "photo-1704499260423-d70621d960fd", "lunar": "photo-1776763255370-544f0a293bc7", "pitball": "photo-1679391029864-d46f366a456b", "bosco": "photo-1544039161-b0c20826c6f6", "aer": "photo-1601807274234-9c51315a4513", "ignis": "photo-1668595146039-919f2f288f80", "terra": "photo-1761487580515-b96a17452f03", "aqua": "photo-1766048513907-e16c40902a4d", "tucana": "photo-1723469862318-5685c49559ae", "palazzo": "photo-1505567959736-13553ce10cb4", "alestria": "photo-1615828055135-18004ed15196", "terre": "photo-1764867265761-7f3bb48d1acd", "mortale": "photo-1571366657764-16ca342d3284", "nymph": "photo-1564750575890-a7f5c5e690a9", "bacheca": "photo-1642069526127-75907e007187", "presentazioni": "photo-1784568804809-e2165dc8583c", "alleanze": "photo-1532980210220-1d5b19dec081", "tomo": "photo-1685478237940-b6c36fe15b3b", "libro": "photo-1787181236114-a31ca64cc2c2", "attesa": "photo-1643377525032-0fb68a40f237", "ritratti": "photo-1703621297687-e9a6c1c7426d", "legami": "photo-1725023813699-139ab1260cef", "chiacchiere": "photo-1605472878388-32446ae9a869", "giochi": "photo-1694144167581-8bc49479f6b7", "concluse": "photo-1613324766451-2d03b2ea8190", "schedario": "photo-1787181237109-070ea1c57ef0", "el_fuoco": "photo-1618325508550-951512a1e82d", "el_acqua": "photo-1474267119072-677dd7959e96", "el_aria": "photo-1690762733108-cb8a0ed72880", "el_terra": "photo-1565121374183-30d0bceae7eb" };
  function foto(k, w) { return FOTO[k] ? "https://images.unsplash.com/" + FOTO[k] + "?auto=format&fit=crop&w=" + (w || 1100) + "&q=70" : ""; }
  CITY.schedario = [foto("schedario")].concat(CITY.schedario || []);
  var REGNI = [
    /* Zodiac Academy */
    { k: "orbe", giorno: "la mensa. Con un divano rosso.", notte: "il trono degli Eredi: chi si siede dove, qui, è politica.", fx: "sparks", lv: 2, mo: ["tutti", "gli Eredi", "il divano rosso"], n: "L'Orbe", b: "Accademia", g: "accademia", col: "#e8b04a", imgs: scelte("solaria", [7]).concat(scelte("solaria", [4, 1, 6, 0, 3, 7, 5, 8, 2])),
      chi: "Gli Eredi, dal divano rosso", cap: "Al centro del campus",
      terra: "La cupola d'oro al centro di Zodiac Academy: colazioni, cene, annunci e il divano rosso che nessuno osa toccare. Chi si siede dove, qui, è politica.",
      oggi: "L'anno accademico è cominciato e i primini cercano un tavolo libero. Non ce ne sono.",
      teme: "Gli Eredi di cattivo umore.", luoghi: "le tavolate, il divano rosso, il bancone della colazione" },
    { k: "jupiter", giorno: "aule di pietra bianca e professori puntuali.", notte: "dopo mezzanotte, dicono, le scale cambiano piano.", fx: "dust", lv: 2, mo: ["professori", "primini", "ritardatari"], n: "Jupiter Hall", b: "Lezioni", g: "accademia", col: "#e6d4b0", imgs: scelte("alfea", [0, 4, 1, 3, 8, 2, 6, 5, 7]),
      chi: "I professori della Magia Cardinale", cap: "L'ala delle lezioni",
      terra: "Pietra bianca e luce obliqua: Magia Cardinale, Tarocchi, Numerologia e lezioni che non perdonano.",
      oggi: "Le prime verifiche di Magia Cardinale sono in calendario.", teme: "Le interrogazioni a sorpresa.", luoghi: "le aule, i corridoi, la scalinata" },
    { k: "venere", giorno: "una biblioteca. Silenzio, prego.", notte: "il globo cambia colore quando qualcuno mente.", fx: "dust", lv: 1, mo: ["secchioni", "coppie", "chi si nasconde"], n: "Biblioteca di Venere", b: "Biblioteca", g: "accademia", col: "#d6a6b8", imgs: scelte("alfea", [3]).concat(scelte("mente", [1, 8, 6]), scelte("luce", [8, 6]), scelte("fate", [4, 7, 1])),
      chi: "La bibliotecaria", cap: "Accanto a Jupiter Hall",
      terra: "Un cielo dipinto sul pavimento, un globo che cambia colore e angoli perfetti per sparire.",
      oggi: "Qualcuno ha preso in prestito l'unico libro sugli Ordini estinti.", teme: "Il silenzio rotto.", luoghi: "il globo, gli scaffali alti, gli angoli nascosti" },
    { k: "osservatorio", giorno: "telescopi e mappe del cielo.", notte: "la macchina degli oroscopi non sbaglia mai. Quasi.", fx: "sparks", lv: 3, mo: ["astrologi", "insonni"], n: "L'Osservatorio", b: "Stelle", g: "accademia", col: "#a9c1f0", imgs: scelte("telecinesi", [5, 3]).concat(scelte("aria", [6, 7]), scelte("luce", [3, 7]), scelte("mente", [3, 5]), scelte("fulmine", [2])),
      chi: "Il professore di Astrologia", cap: "La torre più alta dell'Accademia",
      terra: "Cupole, telescopi e la macchina che ogni mattina calcola il tuo oroscopo.",
      oggi: "Il Sole è in Sagittario. L'oroscopo di oggi promette guai.", teme: "Le nuvole.", luoghi: "la cupola, i telescopi, la macchina degli oroscopi" },
    { k: "marte", giorno: "pozioni, calderoni, grembiuli.", notte: "qualcosa fuma sugli scaffali alti, e non è un esperimento.", fx: "embers", lv: 3, mo: ["alchimisti", "pasticcioni"], n: "Laboratori di Marte", b: "Laboratori", g: "accademia", col: "#d36b5c", imgs: scelte("streghe", [2, 5, 0, 7, 3, 8]).concat(scelte("fuoco", [5, 3, 8])),
      chi: "Il professore di Pozioni", cap: "L'edificio di mattoni rossi",
      terra: "Mattoni rossi, pozioni che fumano e scaffali che è meglio non rovesciare.",
      oggi: "Un calderone è esploso al secondo piano. Di nuovo.", teme: "Gli ingredienti sbagliati.", luoghi: "i banconi, la serra delle erbe, il magazzino" },
    { k: "urano", giorno: "l'infermeria, con le tende tirate.", notte: "i ritratti dorati sussurrano il nome dei pazienti.", fx: "mist", lv: 1, mo: ["guaritori", "feriti", "chi finge"], n: "Infermeria di Urano", b: "Infermeria", g: "accademia", col: "#9fd0c8", imgs: scelte("fate", [6, 2, 8]).concat(scelte("acqua", [0, 7]), scelte("luce", [5, 0]), scelte("ghiaccio", [4, 1])),
      chi: "La guaritrice dell'Accademia", cap: "Il maniero sul lato est",
      terra: "Un maniero più che un ospedale: guarigione, ritratti dorati e silenzi lunghi.",
      oggi: "Dopo l'ultima partita di Pitball, i letti sono tutti occupati.", teme: "Le ferite fatte con la magia oscura.", luoghi: "le corsie, la sala dei ritratti, il giardino" },
    { k: "lunar", giorno: "palestra, piscina e un allenatore che urla.", notte: "la piscina riflette una luna che in cielo non c'è.", fx: "rain", lv: 1, mo: ["atleti", "nuotatori", "rivali"], n: "Lunar Leisure", b: "Palestra", g: "accademia", col: "#8fb6e0", imgs: scelte("specialisti", [2, 0, 6]).concat(scelte("acqua", [4, 3, 5]), scelte("specialisti", [4, 7, 3])),
      chi: "Gli allenatori", cap: "La mezzaluna di pietra",
      terra: "La mezzaluna di pietra: palestra, piscina e allenamenti che lasciano il segno.",
      oggi: "La piscina è prenotata dalla squadra di Pitball fino a mezzanotte.", teme: "Il coach.", luoghi: "la palestra, la piscina, gli spogliatoi" },
    { k: "pitball", giorno: "uno stadio e gli spalti pieni.", notte: "il pozzo al centro non ha fondo. Lo giurano i giocatori.", fx: "lights", lv: 2, mo: ["giocatori", "tifosi", "scommettitori"], n: "Lo Stadio di Pitball", b: "Pitball", g: "accademia", col: "#e0a040", imgs: scelte("specialisti", [1, 5, 8]).concat(scelte("fulmine", [4, 6]), scelte("neon", [2, 4]), scelte("fuoco", [1, 3])),
      chi: "Il capitano della squadra", cap: "La cupola d'argento",
      terra: "Una cupola d'argento, quattro piramidi, un pozzo al centro. E l'Accademia intera sugli spalti.",
      oggi: "Le selezioni per la squadra sono aperte. Si scommette già.", teme: "Il pozzo.", luoghi: "il campo, le piramidi, gli spalti" },
    { k: "bosco", giorno: "un bosco. Non entrateci.", notte: "la Radura degli Ululati, quando la luna è piena.", fx: "mist", lv: 4, mo: ["lupi mannari", "Ordini", "chi non dovrebbe esserci"], n: "Il Bosco dei Lamenti", b: "Bosco", g: "accademia", col: "#7fae6a", imgs: scelte("linphea", [7, 6, 5]).concat(scelte("eraklyon", [8]), scelte("terra", [8, 6]), scelte("alfea", [7]), scelte("linphea", [0, 2])),
      chi: "Nessuno. Per questo è vietato", cap: "Oltre il campus, fino alla Radura degli Ululati",
      terra: "Alberi che sussurrano, la Radura degli Ululati sotto la luna piena, sentieri che non portano dove credi.",
      oggi: "Stanotte c'è la luna piena. Il coprifuoco vale anche per gli Ordini.", teme: "La luna piena.", luoghi: "i sentieri, la Radura degli Ululati, il lago" },
    /* le Quattro Case */
    { k: "aer", giorno: "una torre sulla scogliera.", notte: "la turbina gira anche quando il vento tace.", fx: "lights", lv: 2, mo: ["Fae dell'Aria"], n: "Casa Aer", b: "Aria", g: "case", col: "#cfe0f5", imgs: scelte("aria", [0, 2, 6, 8, 3, 1, 7, 4, 5]),
      chi: "Il Capo della Casa Aer", cap: "La torre sulla scogliera",
      terra: "Aria. Una torre sulla scogliera, il vento nelle finestre e una turbina che non smette mai di girare.",
      oggi: "La Coppa delle Case è aperta.", teme: "La calma piatta.", luoghi: "la torre, la turbina, la sala comune" },
    { k: "ignis", giorno: "una fortezza di pietra lavica.", notte: "il braciere al centro non si è mai spento.", fx: "embers", lv: 3, mo: ["Fae del Fuoco"], n: "Casa Ignis", b: "Fuoco", g: "case", col: "#ff8040", imgs: scelte("fuoco", [3, 0, 4, 6, 1, 5, 8, 2, 7]),
      chi: "Il Capo della Casa Ignis", cap: "Sotto la pietra calda",
      terra: "Fuoco. Sotto la pietra calda batte un cuore di brace: qui non si entra con il cuore tiepido.",
      oggi: "La Coppa delle Case è aperta.", teme: "La pioggia.", luoghi: "la sala del focolare, le stanze, le cantine" },
    { k: "terra", giorno: "stanze nella collina, radici nei muri.", notte: "la porta riconosce chi è dei suoi. E chi no.", fx: "dust", lv: 2, mo: ["Fae della Terra"], n: "Casa Terra", b: "Terra", g: "case", col: "#8cc070", imgs: scelte("terra", [8, 1, 5, 6, 0, 7, 3, 2, 4]),
      chi: "Il Capo della Casa Terra", cap: "Dentro la collina",
      terra: "Terra. Stanze scavate nella collina, radici nei muri e una porta che riconosce chi è dei suoi.",
      oggi: "La Coppa delle Case è aperta.", teme: "Il fuoco.", luoghi: "la porta, le stanze nella roccia, la serra" },
    { k: "aqua", giorno: "cupole di vetro sul lago.", notte: "di notte i pesci passano sopra i letti.", fx: "rain", lv: 2, mo: ["Fae dell'Acqua"], n: "Casa Aqua", b: "Acqua", g: "case", col: "#60aaff", imgs: scelte("acqua", [3, 0, 4, 6, 2, 8, 1, 5, 7]),
      chi: "Il Capo della Casa Aqua", cap: "Sotto le cupole sul lago",
      terra: "Acqua. Cupole di vetro sul lago, corridoi che respirano la marea, luce verde e silenzio profondo.",
      oggi: "La Coppa delle Case è aperta.", teme: "La siccità.", luoghi: "le cupole, i corridoi sommersi, la sala comune" },
    /* il Regno di Solaria */
    { k: "tucana", giorno: "caffè, locali, vicoli.", notte: "i weekend lontani dalle regole cominciano qui.", fx: "lights", lv: 1, mo: ["studenti in libera uscita", "baristi", "locali"], n: "Tucana", b: "Città", g: "regno", col: "#f0a86a", imgs: scelte("magix", [3]).concat(scelte("solaria", [5, 3]).concat(scelte("luce", [6, 8]), scelte("magix", [3, 5]), scelte("fate", [8]), scelte("alfea", [2, 5]))),
      chi: "Il sindaco, e la barista che sa tutto", cap: "Ai piedi dell'Accademia",
      terra: "La città ai piedi dell'Accademia: caffè, locali, vicoli e fine settimana lontani dalle regole.",
      oggi: "Weekend: i locali di Tucana sono pieni di studenti.", teme: "Gli studenti il sabato sera.", luoghi: "i caffè, i locali, la piazza" },
    { k: "palazzo", giorno: "la corona, la corte, i giardini.", notte: "il Consiglio Celeste decide mentre la corte dorme.", fx: "sparks", lv: 3, mo: ["la corte", "il Consiglio Celeste", "spie"], n: "Il Palazzo delle Anime", b: "Corona", g: "regno", col: "#f2c96a", imgs: scelte("solaria", [8, 7, 4, 6]).concat(scelte("eraklyon", [1, 4, 0]), scelte("luce", [8]), scelte("alfea", [4])),
      chi: "La corona e il Consiglio Celeste", cap: "La capitale",
      terra: "La corona, la corte e il Consiglio Celeste. Ogni sorriso è una mossa.",
      oggi: "La corte aspetta. Il trono è conteso.", teme: "Il trono vuoto, e chi lo vuole.", luoghi: "la sala del trono, la camera del Consiglio, i giardini" },
    { k: "alestria", giorno: "neon e sabbia sulla costa.", notte: "due clan e una luna con i denti.", fx: "rain", lv: 3, mo: ["la Fratellanza Lunare", "gli Oscura", "chi si nasconde"], n: "Alestria", b: "Alestria", g: "regno", col: "#b48ae0", imgs: scelte("magix", [7]).concat(scelte("neon", [0, 6, 8]).concat(scelte("magix", [7, 8, 6, 4]), scelte("fulmine", [5]), scelte("neon", [3]))),
      chi: "Due clan, nessuna legge", cap: "La città sulla costa",
      terra: "Neon, sabbia e due clan in guerra: la Fratellanza Lunare e gli Oscura. Qui la luna ha i denti.",
      oggi: "La tregua tra i clan è finita.", teme: "La luna piena.", luoghi: "i locali, la spiaggia, i vicoli" },
    { k: "terre", giorno: "dalla Capitale Polare alla Baia di Skybour.", notte: "nel deserto si vedono stelle che non hanno nome.", fx: "snow", lv: 2, mo: ["viaggiatori", "nobili", "Ordini"], n: "Le Terre di Solaria", b: "Regno", g: "regno", col: "#9ec7e8", imgs: scelte("domino", [6, 0, 4]).concat(scelte("solaria", [0, 5]), scelte("linphea", [8]), scelte("ghiaccio", [0, 3]), scelte("terra", [7])),
      chi: "Le casate del regno", cap: "Dalla Capitale Polare alla Baia di Skybour",
      terra: "Dalla Capitale Polare alla Baia di Skybour, dal deserto alle montagne: il resto del regno.",
      oggi: "Le strade del regno sono aperte.", teme: "Le Ninfe.", luoghi: "la Capitale Polare, la Baia di Skybour, il deserto, le montagne" },
    { k: "mortale", giorno: "il mondo specchio, senza magia.", notte: "qualcuno qui è nato Fae e non lo sa ancora.", fx: "rain", lv: 1, mo: ["mortali", "Fae in incognito"], n: "Il Regno Mortale", b: "Mortali", g: "mondo", col: "#e0739a", imgs: scelte("magix", [6]).concat(scelte("mente", [4, 0, 2]).concat(scelte("magix", [1, 2, 0]), scelte("neon", [5, 1, 7]))),
      chi: "I mortali, che non sanno niente", cap: "Il mondo specchio",
      terra: "Il mondo specchio, senza magia. Ci si nasconde, ci si perde, a volte ci si nasce.",
      oggi: "Strani blackout in città. I telegiornali parlano di guasti.", teme: "Di essere scoperti.", luoghi: "la città, i tetti, la metropolitana" }
    ,
    { k: "nymph", giorno: "foreste grigie oltre i confini.", notte: "alberi che camminano e nebbia che ascolta.", lore: 1, fx: "mist", lv: 4, mo: ["Ninfe", "chi si perde"], n: "Le Terre delle Ninfe", b: "Ninfe", g: "mondo", col: "#7fa391", imgs: scelte("eraklyon", [8, 6]).concat(scelte("linphea", [6])),
      chi: "Nessuno, e nessuno lo vuole", cap: "Oltre i confini del regno",
      terra: "Dove la magia si spegne: alberi che camminano, nebbia che ascolta. Le Ninfe rubano la magia ai Fae e la piegano in Ombra; chi torna da lì non torna uguale.",
      oggi: "Nessuno ci va. Qualcuno ne è tornato.", teme: "Niente. Sono loro a far paura.", luoghi: "le foreste grigie, i confini, le rovine" }
  ];
  var RK = {};
  REGNI.forEach(function (r, i) { if (FOTO[r.k]) r.imgs = [foto(r.k)].concat(r.imgs || []); r.i = i; r.img = r.imgs ? r.imgs[0] : ""; RK[r.k] = r; });
  var PERICOLO = ["", "Quieta", "Viva", "Forte", "Eclisse"];
  var CONTINENTE = { k: "solaria", n: "Il Regno di Solaria", b: "Solaria", col: "#e8b04a", img: CITY.hero };

  /* ---------- le patrie: da dove viene un personaggio (campo Patria della scheda) ---------- */
  var PATRIE = [
    { k: "tucana", n: "Tucana", c: "#f0a86a", re: /tucana/ },
    { k: "alestria", n: "Alestria", c: "#b48ae0", re: /alestria/ },
    { k: "polare", n: "Capitale Polare", c: "#9ec7e8", re: /polare/ },
    { k: "skybour", n: "Baia di Skybour", c: "#60aaff", re: /skybour/ },
    { k: "corte", n: "La Corte", c: "#f2c96a", re: /corte|palazzo|vega|consiglio|nobil/ },
    { k: "terre", n: "Altre terre", c: "#8cc070", re: /solaria|deserto|montagn/ },
    { k: "mortale", n: "Regno Mortale", c: "#e0739a", re: /mortal|umano|italia|london|new york/ },
    { k: "ignoto", n: "Sconosciuta", c: "#b4aac6", re: /sconosciut|ignot|nessun/ }
  ];
  var PK = {};
  PATRIE.forEach(function (p) { PK[p.k] = p; });

  /* gli Elementi: li sceglie il segno di nascita */
  var VIE = [
    { k: "fuoco", n: "Fuoco", s: "Ariete, Leone, Sagittario", c: "#ff8040", imgs: [foto("el_fuoco")].concat(scelte("fuoco", [5, 7, 0])) },
    { k: "terra", n: "Terra", s: "Toro, Vergine, Capricorno", c: "#8cc070", imgs: [foto("el_terra")].concat(scelte("terra", [5, 2, 4])) },
    { k: "aria", n: "Aria", s: "Gemelli, Bilancia, Acquario", c: "#cfe0f5", imgs: [foto("el_aria")].concat(scelte("aria", [4, 1, 5])) },
    { k: "acqua", n: "Acqua", s: "Cancro, Scorpione, Pesci", c: "#60aaff", imgs: [foto("el_acqua")].concat(scelte("acqua", [5, 1, 8])) }
  ];

  /* le ore di Solaria */
  var ORE = [
    { k: "alba", da: 5, a: 9, n: "l'alba", luce: "rosa" },
    { k: "giorno", da: 9, a: 17, n: "il meriggio", luce: "oro" },
    { k: "vespro", da: 17, a: 21, n: "il tramonto", luce: "ambra" },
    { k: "notte", da: 21, a: 29, n: "la notte, l'ora delle streghe", luce: "argento" }
  ];
  function oraDi(d) {
    var h = d.getHours(); if (h < 5) h += 24;
    for (var i = 0; i < ORE.length; i++) if (h >= ORE[i].da && h < ORE[i].a) return ORE[i];
    return ORE[3];
  }
  /* la stagione e' il segno in cui si trova il Sole */
  var SEGNI = [
    ["ariete", "Ariete", "♈", "Fuoco", 3, 21], ["toro", "Toro", "♉", "Terra", 4, 20], ["gemelli", "Gemelli", "♊", "Aria", 5, 21],
    ["cancro", "Cancro", "♋", "Acqua", 6, 21], ["leone", "Leone", "♌", "Fuoco", 7, 23], ["vergine", "Vergine", "♍", "Terra", 8, 23],
    ["bilancia", "Bilancia", "♎", "Aria", 9, 23], ["scorpione", "Scorpione", "♏", "Acqua", 10, 23], ["sagittario", "Sagittario", "♐", "Fuoco", 11, 22],
    ["capricorno", "Capricorno", "♑", "Terra", 12, 22], ["acquario", "Acquario", "♒", "Aria", 1, 20], ["pesci", "Pesci", "♓", "Acqua", 2, 19]
  ];
  var DETTI = {
    Fuoco: "I Fae del Fuoco dormono poco e litigano molto.", Terra: "Stagione di radici: si studia, si promette, si mantiene.",
    Aria: "Stagione di parole: si chiacchiera, si mente, si vola.", Acqua: "Stagione di sogni: alla Casa Aqua dicono che i presagi arrivino dal lago."
  };
  function segnoDi(d) {
    var m = d.getMonth() + 1, g = d.getDate(), r = SEGNI[9];
    SEGNI.forEach(function (s) { if (m === s[4] && g >= s[5]) r = s; });
    if (r === SEGNI[9] && !(m === 12 && g >= 22) && !(m === 1 && g < 20)) {
      SEGNI.forEach(function (s) { var nx = SEGNI[(SEGNI.indexOf(s) + 1) % 12]; if (m === nx[4] && g < nx[5]) r = s; });
    }
    return { k: r[0], n: r[1], g: r[2], el: r[3] };
  }
  function stagioneDi(d) {
    var s = segnoDi(d);
    return { k: s.k, n: "Sole in " + s.n, g: s.g, el: s.el, fino: "", t: DETTI[s.el] };
  }
  /* l'anno: lo decide lo staff nel riquadro homepage (data-anno); si gioca nei nostri anni */
  var ANNO = 2026;
  function annoDi() { return ANNO; }
  /* gli eventi del cielo */
  var FESTE = [
    [1, 3, "Le Quadrantidi, la prima pioggia di stelle"], [2, 1, "La Candelora del Sole"], [3, 20, "L'Equinozio, la notte del Risveglio"],
    [4, 30, "La Notte di Beltane"], [6, 21, "Il Solstizio d'estate, la Corona del Sole"], [8, 12, "Le Perseidi, la Pioggia di Stelle"],
    [9, 22, "L'Equinozio d'autunno"], [10, 31, "La Notte delle Streghe"], [12, 14, "Le Geminidi"], [12, 21, "Il Solstizio d'inverno, la notte più lunga"]
  ];
  function prossimaFesta(d) {
    var best = null;
    FESTE.forEach(function (f) {
      var x = new Date(d.getFullYear(), f[0] - 1, f[1], 21, 0, 0);
      if (x < d - 6 * 3600e3) x = new Date(d.getFullYear() + 1, f[0] - 1, f[1], 21, 0, 0);
      if (!best || x < best.d) best = { d: x, n: f[2] };
    });
    return best;
  }
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];

  /* ---------- il sistema: The Witcher, gioco di ruolo. Nove statistiche, da 1 a 10 ---------- */
  var STATS = [
    ["int", "INT", "Intelligenza", "capire, notare, studiare"],
    ["rif", "RIF", "Riflessi", "combattere, schivare, reagire"],
    ["des", "DES", "Destrezza", "tirare, arrampicarsi, essere precisi"],
    ["fis", "FIS", "Fisico", "forza e resistenza"],
    ["vel", "VEL", "Velocità", "correre e inseguire"],
    ["emp", "EMP", "Empatia", "piacere, convincere, capire gli altri"],
    ["man", "MAN", "Manualità", "costruire, riparare, curare"],
    ["vol", "VOL", "Volontà", "coraggio, magia, non cedere"],
    ["for", "FOR", "Fortuna", "punti da spendere sui tiri"]
  ];
  var SK = {};
  STATS.forEach(function (s) { SK[s[0]] = s; });
  /* le abilità, con la loro statistica */
  var ABIL = [
    ["Accortezza", "int", "Notare dettagli, trappole, cose fuori posto."], ["Bestiario", "int", "Sapere tutto dei mostri: abitudini e punti deboli."],
    ["Commercio", "int", "Contrattare, valutare, sapere chi compra che cosa."], ["Deduzione", "int", "Mettere insieme gli indizi."],
    ["Etichetta", "int", "Muoversi a corte senza offendere nessuno."], ["Insegnamento", "int", "Trasmettere un'abilità a qualcun altro."],
    ["Istruzione", "int", "Storia, legge, geografia, numeri."], ["Lingua Antica", "int", "La lingua degli elfi."],
    ["Lingua Comune", "int", "La lingua del Nord."], ["Lingua Nanica", "int", "La lingua dei nani."],
    ["Scaltrezza", "int", "Sapere come va la strada: chi chiamare, dove non andare."], ["Sopravvivenza", "int", "Orientarsi, cacciare, accendere un fuoco sotto la pioggia."],
    ["Tattica", "int", "Leggere una battaglia e prevedere il nemico."],
    ["Armi in Asta", "rif", "Lance, alabarde, bastoni."], ["Cavalcare", "rif", "Stare in sella, anche al galoppo e in battaglia."],
    ["Eludere", "rif", "Schivare, gettarsi a terra, scansarsi."], ["Lame Corte", "rif", "Pugnali e coltelli."],
    ["Mischia", "rif", "Asce, mazze, martelli."], ["Navigazione", "rif", "Governare una barca o una nave."],
    ["Rissa", "rif", "Pugni, calci, prese."], ["Scherma", "rif", "Le spade, di ogni misura."],
    ["Archi", "des", "Tirare con l'arco."], ["Atletica", "des", "Arrampicarsi, saltare, lanciare."], ["Balestre", "des", "Tirare con la balestra."],
    ["Nascondersi", "des", "Muoversi senza farsi vedere né sentire."], ["Rapidità di Mano", "des", "Borseggi, trucchi, oggetti che spariscono."],
    ["Prestanza", "fis", "Sollevare, spingere, sfondare."], ["Tempra", "fis", "Resistere a fame, freddo, veleni e malattie."],
    ["Autorità", "emp", "Guidare gli altri, anche quando hanno paura."], ["Belle Arti", "emp", "Dipingere, scolpire, comporre."],
    ["Carisma", "emp", "Piacere alla gente."], ["Eleganza", "emp", "Vestirsi e comportarsi come qualcuno che conta."],
    ["Esibirsi", "emp", "Cantare, suonare, recitare."], ["Gioco d'Azzardo", "emp", "Dadi, carte, gwent. E barare."],
    ["Inganno", "emp", "Mentire bene."], ["Persuasione", "emp", "Convincere con le parole giuste."],
    ["Seduzione", "emp", "Convincere con tutto il resto."], ["Sensibilità", "emp", "Capire che cosa prova qualcuno, e se mente."],
    ["Alchimia", "man", "Pozioni, decotti, bombe, veleni."], ["Camuffare", "man", "Trucco e travestimento."],
    ["Costruire Trappole", "man", "Trappole e congegni."], ["Falsificare", "man", "Firme, sigilli, lettere false."],
    ["Manifattura", "man", "Forgiare, cucire, costruire."], ["Pronto Soccorso", "man", "Fermare un'emorragia, steccare un braccio."],
    ["Scassinare", "man", "Aprire serrature."],
    ["Coraggio", "vol", "Non scappare."], ["Intessere Fatture", "vol", "Le maledizioni e le fatture."],
    ["Intimidire", "vol", "Far scappare gli altri."], ["Lanciare Incantesimi", "vol", "Incantesimi, segni e invocazioni."],
    ["Officiare Rituali", "vol", "I riti lunghi: cerchi, offerte, evocazioni."], ["Resistere a Coercizioni", "vol", "Non cedere a interrogatori e pressioni."],
    ["Resistere alla Magia", "vol", "Scrollarsi di dosso un incantesimo."]
  ];
  var AK = {};
  ABIL.forEach(function (a) { AK[norm(a[0])] = { n: a[0], s: a[1], d: a[2] }; });
  AK.lotta = AK.rissa; AK.gwent = AK["gioco d azzardo"];
  function findAbil(word) {
    var w = norm(word);
    if (!w || w.length < 3) return null;
    if (AK[w]) return AK[w];
    for (var k in AK) if (k.indexOf(w) === 0) return AK[k];
    return null;
  }
  /* le professioni del gioco di ruolo, con il Vigore e l'abilità esclusiva */
  var PROF = [
    { k: "armigero", n: "Armigero", vig: 0, ex: "Duro come una Roccia", g: "Soldati, mercenari, guardie, cavalieri senza terra: chi vive di spada." },
    { k: "artigiano", n: "Artigiano", vig: 0, ex: "Riparazione Rapida", g: "Fabbri, armaioli, sarti, costruttori: chi fa le cose che gli altri usano." },
    { k: "bardo", n: "Bardo", vig: 0, ex: "Busking", g: "Poeti, cantastorie, menestrelli: chi conosce tutti e da tutti è conosciuto." },
    { k: "criminale", n: "Criminale", vig: 0, ex: "Paranoia Pratica", g: "Ladri, contrabbandieri, ricettatori, assassini: la gente della notte." },
    { k: "mago", n: "Mago", vig: 5, ex: "Arte del Mago", g: "Maghe e maghi delle accademie, streghe di villaggio, druidi: chi sente il Caos e lo piega." },
    { k: "medico", n: "Medico", vig: 0, ex: "Mani Guaritrici", g: "Cerusici, levatrici, erboristi, studenti di Oxenfurt: chi tiene in vita gli altri." },
    { k: "mercante", n: "Mercante", vig: 0, ex: "Cosmopolita", g: "Mercanti, banchieri, carovanieri: chi conosce il prezzo di tutto." },
    { k: "prete", n: "Prete", vig: 2, ex: "Iniziato degli Dei", g: "Sacerdotesse di Melitele, druidi, preti del Fuoco Eterno: chi parla con gli dèi, o crede di farlo." },
    { k: "witcher", n: "Witcher", vig: 2, ex: "Arte del Witcher", g: "Mutati, addestrati per uccidere mostri. Pochi, temuti, pagati male." }
  ];
  var PFK = {};
  PROF.forEach(function (p) { PFK[p.k] = p; });
  function findProf(t) {
    var n = norm(t);
    if (!n) return null;
    if (/soldat|mercenar|cavalier|guardia|uomo d.arme/.test(n)) return PFK.armigero;
    if (/maga|strega|druid|incantat|stregon/.test(n)) return PFK.mago;
    if (/sacerdot|prete|sacerdotessa/.test(n)) return PFK.prete;
    for (var i = 0; i < PROF.length; i++) if (n.indexOf(PROF[i].k) >= 0) return PROF[i];
    return null;
  }
  var RAZZE = ["Umano", "Elfo", "Nano", "Witcher", "Halfling", "Mezzelfo"];
  var SCUOLE = ["del Lupo", "del Gatto", "del Grifone", "della Vipera", "dell'Orso", "della Manticora"];

  /* ---------- il modello di scheda ---------- */
  var MODELLO = [
    "Nome: ",
    "Titolo: ",
    "Età: ",
    "Razza: Umano / Elfo / Nano / Witcher / Halfling / Mezzelfo",
    "Patria: Cintra / Redania / Temeria / Kaedwen / Aedirn / Skellige / Kovir / Nilfgaard / Mahakam / Brokilon / ...",
    "Professione: Armigero / Artigiano / Bardo / Criminale / Mago / Medico / Mercante / Prete / Witcher",
    "Scuola: (solo per i witcher: del Lupo, del Gatto, del Grifone, della Vipera, dell'Orso)",
    "Prestavolto: ",
    "Ritratto: https://",
    "Citazione: ",
    "Giocatore: ",
    "",
    "Statistiche: INT 5, RIF 5, DES 5, FIS 5, VEL 5, EMP 5, MAN 5, VOL 5, FOR 5",
    "",
    "Abilità: Accortezza 4, Scherma 3, Eludere 3, ...",
    "Abilità esclusive: (quella della professione, con il suo valore)",
    "Magie: (incantesimi, segni, invocazioni, rituali, fatture: solo se il personaggio ne ha)",
    "Equipaggiamento: ",
    "Corone: 100",
    "",
    "Aspetto:",
    "Com'è, come si veste, che cosa si nota per primo.",
    "",
    "Carattere:",
    "Pregi, difetti, paure, desideri.",
    "",
    "Storia:",
    "Da dove viene, che cosa ha fatto fino al 1262, che cosa vuole.",
    "",
    "Legami:",
    "Persone importanti, alleati, nemici."
  ].join("\n");

  /* ======================================================================
     CONFIGURAZIONE: sezioni, foto, icone
     ====================================================================== */
  /* i numeri delle sezioni del forum (ForumFree): {"bacheca": "65083409", "tomo": "65115753", "presentazioni": "65115751", "alleanze": "65115752", "schedario": "65115754", "libro": "65123507", "attesa": "65123508", "ritratti": "65115755", "legami": "65115756", "orbe": "65123486", "jupiter": "65123487", "venere": "65123488", "osservatorio": "65123489", "marte": "65123490", "urano": "65123491", "lunar": "65123492", "pitball": "65123493", "bosco": "65123494", "aer": "65123495", "ignis": "65123496", "terra": "65123497", "aqua": "65123498", "tucana": "65123499", "palazzo": "65123500", "alestria": "65123501", "terre": "65123502", "mortale": "65123503", "chiacchiere": "65123504", "giochi": "65123505", "concluse": "65123506"} li scrive build.py */
  var S = {"bacheca": "65083409", "tomo": "65115753", "presentazioni": "65115751", "alleanze": "65115752", "schedario": "65115754", "libro": "65123507", "attesa": "65123508", "ritratti": "65115755", "legami": "65115756", "orbe": "65123486", "jupiter": "65123487", "venere": "65123488", "osservatorio": "65123489", "marte": "65123490", "urano": "65123491", "lunar": "65123492", "pitball": "65123493", "bosco": "65123494", "aer": "65123495", "ignis": "65123496", "terra": "65123497", "aqua": "65123498", "tucana": "65123499", "palazzo": "65123500", "alestria": "65123501", "terre": "65123502", "mortale": "65123503", "chiacchiere": "65123504", "giochi": "65123505", "concluse": "65123506"};
  var FORUM_CID = "1084099";

  var PH = {
    bacheca: muro("luce", 0, 6), tomo: muro("solaria", 1, 6), presentazioni: muro("fate", 3, 6), alleanze: muro("telecinesi", 0, 6),
    attesa: muro("fate", 6, 6), libro: muro("solaria", 3, 6), ritratti: muro("mente", 0, 6), legami: muro("neon", 0, 6), schedario: CITY.schedario,
    chiacchiere: muro("mente", 1, 6), giochi: muro("neon", 5, 6), concluse: muro("mente", 5, 6)
  };

  /* ogni sezione: chiave, nome, riga breve, icona */
  var SEC = {}, BYID = {};
  [
    ["bacheca", "Bacheca delle Stelle", "Annunci, eventi e assenze. Le stelle parlano piano: qui lo staff le mette per iscritto.", "bell"],
    ["tomo", "Il Libro delle Stelle", "Regolamento, ambientazione, magia, Ordini e sistema di gioco. Si legge prima del Risveglio.", "book"],
    ["presentazioni", "Presentazioni", "Ogni Fae ha un primo giorno. Il tuo comincia con un nome.", "star"],
    ["alleanze", "Costellazioni amiche", "Affiliazioni e forum alleati: altri cieli, la stessa notte.", "seal"],
    ["schedario", "Il Registro", "Le schede dei personaggi: chi sei, sotto quale segno sei nato, che cosa hai Risvegliato.", "scroll"],
    ["attesa", "Schede in revisione", "Le carte natali da leggere e approvare.", "quill"],
    ["libro", "Schede approvate", "Il segno è stato letto: da qui in poi, la tua stella brilla.", "scroll"],
    ["ritratti", "Prestavolti", "Un volto per ogni stella. Prenota il tuo prima che qualcun altro lo reclami.", "mask"],
    ["legami", "Legami e richieste", "Rivali, amanti, alleati, Legami Stellari. Le stelle intrecciano i fili: tu cercali.", "heart"],
    ["orbe", "L'Orbe", "La cupola d'oro al centro del campus: pasti, annunci e un divano rosso che nessuno osa toccare.", "sun"],
    ["jupiter", "Jupiter Hall", "Pietra bianca e luce obliqua: Magia Cardinale, Tarocchi, Numerologia e lezioni che non perdonano.", "castle"],
    ["venere", "Biblioteca di Venere", "Un cielo dipinto sul pavimento, un globo che cambia colore e angoli perfetti per sparire.", "book"],
    ["osservatorio", "L'Osservatorio", "Cupole, telescopi e la macchina che ogni mattina calcola il tuo oroscopo.", "star"],
    ["marte", "Laboratori di Marte", "Mattoni rossi, pozioni che fumano e scaffali che è meglio non rovesciare.", "flame"],
    ["urano", "Infermeria di Urano", "Un maniero più che un ospedale: guarigione, ritratti dorati e silenzi lunghi.", "heart"],
    ["lunar", "Lunar Leisure", "La mezzaluna di pietra: palestra, piscina e allenamenti che lasciano il segno.", "moon"],
    ["pitball", "Lo Stadio di Pitball", "Una cupola d'argento, quattro piramidi, un pozzo al centro. E l'Accademia intera sugli spalti.", "swords"],
    ["bosco", "Il Bosco dei Lamenti", "Alberi che sussurrano, la Radura degli Ululati sotto la luna piena, sentieri che non portano dove credi.", "tree"],
    ["aer", "Casa Aer", "Aria. Una torre sulla scogliera, il vento nelle finestre e una turbina che non smette mai di girare.", "wind"],
    ["ignis", "Casa Ignis", "Fuoco. Sotto la pietra calda batte un cuore di brace: qui non si entra con il cuore tiepido.", "flame"],
    ["terra", "Casa Terra", "Terra. Stanze scavate nella collina, radici nei muri e una porta che riconosce chi è dei suoi.", "tree"],
    ["aqua", "Casa Aqua", "Acqua. Cupole di vetro sul lago, corridoi che respirano la marea, luce verde e silenzio profondo.", "snow"],
    ["tucana", "Tucana", "La città ai piedi dell'Accademia: caffè, locali, vicoli e fine settimana lontani dalle regole.", "candle"],
    ["palazzo", "Il Palazzo delle Anime", "La corona, la corte e il Consiglio Celeste. Ogni sorriso è una mossa.", "crown"],
    ["alestria", "Alestria", "Neon, sabbia e due clan in guerra: la Fratellanza Lunare e gli Oscura. Qui la luna ha i denti.", "moon"],
    ["terre", "Le Terre di Solaria", "Dalla Capitale Polare alla Baia di Skybour, dal deserto alle montagne: il resto del regno.", "map"],
    ["mortale", "Il Regno Mortale", "Il mondo specchio, senza magia. Ci si nasconde, ci si perde, a volte ci si nasce.", "eye"],
    ["nymph", "Le Terre delle Ninfe", "Oltre i confini, dove la magia si spegne e diventa Ombra.", "tree"],
    ["chiacchiere", "Chiacchiere sotto le stelle", "Fuori gioco: libri, serie, playlist, teorie e meme celesti.", "chat"],
    ["giochi", "Giochi e contest", "Sfide, oroscopi impossibili e premi tra una giocata e l'altra.", "dice"],
    ["concluse", "Giocate concluse", "Storie finite, rilegate e consegnate alle stelle.", "book"]
  ].forEach(function (r) {
    var g = RK[r[0]];
    var imgs = g ? g.imgs : (FOTO[r[0]] ? [foto(r[0])] : []).concat(PH[r[0]] || []);
    SEC[r[0]] = { k: r[0], id: S[r[0]] || "", n: r[1], s: r[2], ic: r[3], imgs: imgs, img: imgs[0] || "", col: g ? g.col : "", regno: g || null };
    if (S[r[0]]) BYID[S[r[0]]] = SEC[r[0]];
  });
  var CATS = [
    { k: "soglia", n: "Il Cancello", sub: "per chi arriva", ids: ["bacheca", "presentazioni", "alleanze"] },
    { k: "schedario", n: "Le Effemeridi", sub: "il libro, le schede, i volti e i legami", ids: ["tomo", "attesa", "libro", "ritratti", "legami"] },
    { k: "accademia", n: "Zodiac Academy", sub: "lezioni, Pitball, coprifuoco e Eredi da evitare", ids: ["orbe", "jupiter", "venere", "osservatorio", "marte", "urano", "lunar", "pitball", "bosco"] },
    { k: "case", n: "Le Quattro Case", sub: "Aria, Fuoco, Terra, Acqua: e la Coppa", ids: ["aer", "ignis", "terra", "aqua"] },
    { k: "regno", n: "Il Regno di Solaria", sub: "la corona, i clan e le terre del Sole", ids: ["tucana", "palazzo", "alestria", "terre"] },
    { k: "mondo", n: "Oltre il Regno", sub: "il mondo dei mortali e le terre delle Ninfe", ids: ["mortale", "nymph"] },
    { k: "fuori", n: "Fuori dal Cielo", sub: "fuori dal personaggio", ids: ["chiacchiere", "giochi", "concluse"] }
  ];
  var CATOF = {};
  CATS.forEach(function (c) { c.ids.forEach(function (k) { CATOF[k] = c; }); });
  CATOF.schedario = CATS[1];
  var FUORI = CATS.length - 1;
  var GAMEK = {};
  REGNI.forEach(function (r) { GAMEK[r.k] = 1; });
  function secOf(id) { return BYID[id] || null; }
  function isGame(id) { var s = BYID[id]; return !!(s && GAMEK[s.k]); }
  function fHref(k) { return SEC[k] && SEC[k].id ? "/?f=" + SEC[k].id : "#"; }

  /* ---------- icone (disegnate per il forum, tratto sottile) ---------- */
  var IC = {
    /* le icone di Solaria: la cupola dell'Orbe, il libro con la stella, la carta del cielo, la ruota dello zodiaco... */
    orbe: '<path d="M3.5 20.5h17M5.5 20.5V14a6.5 6.5 0 0 1 13 0v6.5M5.5 14h13M9 20.5V17a3 3 0 0 1 6 0v3.5M12 7.5V4.6"/><path d="m12 1.8.55 1.15 1.25.18-.9.88.2 1.24L12 4.66l-1.1.59.2-1.24-.9-.88 1.25-.18Z"/>',
    libro: '<path d="M4.5 4.5h10.5a3 3 0 0 1 3 3v12.5H7.5a3 3 0 0 1-3-3Z"/><path d="M4.5 17a3 3 0 0 1 3-3h10.5"/><path d="m11.2 5.8.8 1.7 1.8.25-1.3 1.25.3 1.8-1.6-.85-1.6.85.3-1.8-1.3-1.25 1.8-.25Z"/>',
    carta: '<circle cx="12" cy="12" r="9"/><path d="m6.5 15 3.5-5.2 4 2.6 3.6-4.6"/><circle cx="6.5" cy="15" r="1"/><circle cx="10" cy="9.8" r="1"/><circle cx="14" cy="12.4" r="1"/><circle cx="17.6" cy="7.8" r="1"/>',
    ruota: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/><path d="M12 3v5.4M12 15.6V21M3 12h5.4M15.6 12H21M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M5.6 18.4l3.9-3.9M14.5 9.5l3.9-3.9"/>',
    penna: '<path d="M20 3.5C11 5 7 9.5 5.5 17L4 20.5"/><path d="M20 3.5c-1 5.4-4.2 9.4-12.6 10.4M8.6 11.6l3.4.2"/><path d="M17.5 15v4.6M15.2 17.3h4.6"/>',
    specchio: '<ellipse cx="12" cy="9.2" rx="5.6" ry="6.7"/><path d="M12 15.9V21M8.8 21h6.4M9.4 6.6a3.2 3.2 0 0 1 2.6-1.5"/>',
    cometa: '<circle cx="16.4" cy="7.6" r="3.1"/><path d="M14.2 9.8 3.8 20.2M12.4 7.3 4.6 12.8M16.7 10.7l-5.2 7.6"/>',
    legame: '<path d="m7 3.6.9 1.9 2.1.3-1.5 1.5.35 2.1L7 8.4l-1.85 1 .35-2.1L4 5.8l2.1-.3Z"/><path d="m17 13.6.9 1.9 2.1.3-1.5 1.5.35 2.1L17 18.4l-1.85 1 .35-2.1L14 15.8l2.1-.3Z"/><path d="M9.6 10.2 14.4 13.8" stroke-dasharray="1.6 1.8"/>',
    lunachat: '<path d="M4 5h16v11H9l-5 4Z"/><path d="M13.6 7.6a3 3 0 1 0 1.9 5 2.4 2.4 0 0 1-1.9-5Z"/>',
    atlas: '<rect x="6" y="2.5" width="12" height="19" rx="2.6"/><path d="M10.4 5h3.2M10.5 18.8h3"/><path d="m12 9.4.75 1.5 1.65.25-1.2 1.15.3 1.65-1.5-.8-1.5.8.3-1.65-1.2-1.15 1.65-.25Z"/>',
    posta: '<path d="M3 6h18v12H3Z"/><path d="m3 7 9 6.2L21 7"/><path d="m12 15.4.5 1 1.1.15-.8.8.2 1.1-1-.55-1 .55.2-1.1-.8-.8 1.1-.15Z"/>',
    pianeta: '<circle cx="12" cy="12" r="5.2"/><path d="M16.2 8.7c3-1.6 5.2-2 5.6-1.2.7 1.4-3.7 5-9.8 8.1S2.9 19.9 2.2 18.5c-.4-.8 1.2-2.6 4-4.4"/>',
    campana: '<path d="M6.2 16v-5a5.8 5.8 0 0 1 11.6 0v5l2 2H4.2Z"/><path d="M10 20.2a2 2 0 0 0 4 0"/><path d="M19.5 2.8v3M18 4.3h3"/>',
    firmamento: '<path d="M14.6 3.6a8.6 8.6 0 1 0 5.8 14.6 7 7 0 0 1-5.8-14.6Z"/><path d="m18.6 4.2.5 1.1 1.2.2-.9.8.2 1.2-1-.6-1.1.6.2-1.2-.9-.8 1.2-.2ZM21 10.5v2.4M19.8 11.7h2.4"/>',
    scintille: '<path d="m10 3 1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6Z"/><path d="m18 13 .8 2.2L21 16l-2.2.8L18 19l-.8-2.2L15 16l2.2-.8ZM17 3.5v3M15.5 5h3"/>',
    nota: '<path d="M9 18.5V6l11-2.5v12.5"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><path d="M9 9.5 20 7"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    corona: '<path d="M3.5 17.5 5 8l4.5 4.8L12 5.5l2.5 7.3L19 8l1.5 9.5Z"/><path d="M3.5 20.5h17"/><circle cx="12" cy="3.4" r=".9"/>',
    map: '<path d="M3.5 6.5 9 4l6 2.5 5.5-2.5v13L15 19.5 9 17l-5.5 2.5Z"/><path d="M9 4v13M15 6.5v13"/>',
    home: '<path d="M4 20.5V10l2-1.2V5h2.5v2.2h2V5h3v2.2h2V5H18v3.8l2 1.2v10.5Z"/><path d="M10 20.5v-4.2a2 2 0 0 1 4 0v4.2M3 20.5h18"/>',
    book: '<path d="M4.5 4.5h10.5a3 3 0 0 1 3 3v12.5H7.5a3 3 0 0 1-3-3Z"/><path d="M4.5 17a3 3 0 0 1 3-3h10.5M9 8h5.5M9 10.8h4"/>',
    seal: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><path d="M12 9.3v5.4M9.3 12h5.4"/>',
    mask: '<path d="M2.8 9.2c0-2.2 1.6-3 3.6-3 2.4 0 3.8 1 5.6 2.4 1.8-1.4 3.2-2.4 5.6-2.4 2 0 3.6.8 3.6 3 0 4.4-2.4 6.4-5 6.4-2.2 0-3.4-1.6-4.2-3.4-.8 1.8-2 3.4-4.2 3.4-2.6 0-5-2-5-6.4Z"/><circle cx="7.6" cy="10.6" r="1.4"/><circle cx="16.4" cy="10.6" r="1.4"/>',
    quill: '<path d="M20 3.5C11 5 7 9.5 5.5 17L4 20.5"/><path d="M20 3.5c-1 5.4-4.2 9.4-12.6 10.4M8.6 11.6l3.4.2"/>',
    scroll: '<path d="M7 3.5h11a2 2 0 0 1 2 2v11.5M7 3.5a2 2 0 0 0-2 2v12.5a2.5 2.5 0 0 0 2.5 2.5H18a2 2 0 0 0 2-2V17h-9.5v1.5A2.5 2.5 0 0 1 8 21M7 3.5a2 2 0 0 1 2 2V7H5"/><path d="M11.5 9.5h5M11.5 12.5h5"/>',
    crown: '<path d="M3.5 17.5 5 8l4.5 4.8L12 5.5l2.5 7.3L19 8l1.5 9.5Z"/><path d="M3.5 20.5h17"/>',
    candle: '<path d="M9.5 10h5v11h-5Z"/><path d="M12 2.8c1.6 1.6 2 3.6 0 5.4-2-1.8-1.6-3.8 0-5.4Z"/>',
    key: '<circle cx="8" cy="8" r="4.2"/><path d="m11 11 9.5 9.5M17.4 17.4l2-2M14.8 14.8l2-2"/>',
    eye: '<path d="M2 12c2.6-4.4 6-6.6 10-6.6S19.4 7.6 22 12c-2.6 4.4-6 6.6-10 6.6S4.6 16.4 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M12 9v6"/>',
    heart: '<path d="M12 20.2C5 15.2 3 12 3 8.8 3 6.4 4.8 4.8 7 4.8c2 0 3.6 1.2 5 3.2 1.4-2 3-3.2 5-3.2 2.2 0 4 1.6 4 4 0 3.2-2 6.4-9 11.4Z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.4-3.4 2.6-5.2 6-5.2s5.6 1.8 6 5.2"/><circle cx="17" cy="9" r="2.4"/><path d="M15.8 14.4c2.8.2 4.6 1.8 5.2 4.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/>',
    bell: '<path d="M6 16.5V11c0-3.6 2.4-6 6-6s6 2.4 6 6v5.5l1.8 1.8H4.2Z"/><path d="M10 20.5c.8 1 3.2 1 4 0"/>',
    sword: '<path d="M5 19 18.5 5.5M15 4h5v5M3.5 16.5l4 4M3 21l2-2"/>',
    swords: '<path d="M4 4l10.5 10.5M4 4h3.2L18 14.8M4 4v3.2L14.8 18M20 4 9.5 14.5M20 4h-3.2M20 4v3.2M15.5 16.5l3 3M8.5 16.5l-3 3M14.5 14.5l2.5 2.5-2 2M9.5 14.5 7 17l2 2"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6Z"/><path d="M12 3v18M4.2 11.5h15.6"/>',
    tower: '<path d="M7 21V8.5L5.5 7V3.5h2.2V5h2V3.5h4.6V5h2V3.5h2.2V7L17 8.5V21Z"/><path d="M4 21h16M10.5 21v-3.5a1.5 1.5 0 0 1 3 0V21M11 11h2"/>',
    mountain: '<path d="M2.5 20 9 8.5l3.6 6 2.9-4.3L21.5 20Z"/><path d="m7.4 11.4 1.6 1.4 1.6-1.2"/>',
    tree: '<path d="M12 21v-4.5M12 3 6 11h2.8L5 16.5h14L15.2 11H18Z"/>',
    ship: '<path d="M3 15.5h18l-2.4 4H5.4Z"/><path d="M12 15.5V3.5M12 4.5l6.5 9H12M12 6.5 6.5 13.5H12"/>',
    river: '<path d="M3 7c3-2 6 2 9 0s6-2 9 0M3 12c3-2 6 2 9 0s6-2 9 0M3 17c3-2 6 2 9 0s6-2 9 0"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.2"/><path d="M12 9.4v5.2"/>',
    hammer: '<path d="M13.5 6.5 9 2.8 5.5 6.3l4.4 4.2M9.9 10.5 19.5 20M13.5 6.5l3-3 4 4-3 3Z"/>',
    castle: '<path d="M4 21V9l2-1.5V5h2v2h2V5h4v2h2V5h2v2.5L20 9v12Z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4M3 21h18M7.5 12.5h1M15.5 12.5h1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    flag: '<path d="M5.5 21V3.5M5.5 4.5H18l-2.8 4 2.8 4H5.5"/>',
    road: '<path d="M8.5 3 4 21M15.5 3 20 21M12 4.5v2.5M12 10v3M12 16.5V20"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    dice: '<path d="M12 2.8 20.5 8v8L12 21.2 3.5 16V8Z"/><path d="M3.5 8 12 12.6 20.5 8M12 12.6v8.6"/><path d="M9.6 6.4h4.8"/>',
    flask: '<path d="M9.5 3.5h5M10.5 3.5v5L5.2 18a2 2 0 0 0 1.8 2.9h10A2 2 0 0 0 18.8 18l-5.3-9.5v-5"/><path d="M7.5 14h9"/>',
    skull: '<path d="M12 3.5c-4.4 0-7.5 3-7.5 7.3 0 2.5 1.2 4.2 3 5.2V19h9v-3c1.8-1 3-2.7 3-5.2 0-4.3-3.1-7.3-7.5-7.3Z"/><circle cx="9.2" cy="11" r="1.6"/><circle cx="14.8" cy="11" r="1.6"/><path d="M10.5 19v-2M13.5 19v-2"/>',
    claws: '<path d="M5 20c2-5 2.5-10 1-16M10.5 20c1.5-5 1.8-10 .5-16M16 20c1-5 1.2-10 0-16"/>',
    flame: '<path d="M12 2.5c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5Z"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.3"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    cloud: '<path d="M7 18.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.4A3.3 3.3 0 0 0 7 18.5Z"/>',
    snow: '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
    bolt: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z"/>',
    rain: '<path d="M7 15.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.4A3.3 3.3 0 0 0 7 15.5ZM9 18l-1 3M13 18l-1 3M17 18l-1 3"/>',
    fog: '<path d="M4 9h16M2.5 13h19M5 17h14"/>',
    wind: '<path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h8"/>',
    star: '<path d="M12 3 14 10l7 2-7 2-2 7-2-7-7-2 7-2Z"/>',
    moon: '<path d="M20 14.6A8.2 8.2 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6Z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 6 6"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    left: '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V4.5H4.5V16H8"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="1"/><path d="m3.6 6.4 8.4 6.6 8.4-6.6"/>',
    feather: '<path d="M20 4c-6 0-11 5-12 12l-3 4M8 16c4 0 8-2 10-6"/>',
    bag: '<path d="M5 9.5h14l-1.2 11H6.2Z"/><path d="M8.5 9.5V7a3.5 3.5 0 0 1 7 0v2.5M5 13h14"/>',
    tracks: '<ellipse cx="8" cy="15.5" rx="2.6" ry="3.2"/><circle cx="5" cy="10.5" r="1.1"/><circle cx="7.4" cy="9.2" r="1.1"/><circle cx="9.9" cy="9.6" r="1.1"/><ellipse cx="16.5" cy="8" rx="2.3" ry="2.8"/><circle cx="14" cy="3.8" r="1"/><circle cx="16.2" cy="2.8" r=".95"/><circle cx="18.4" cy="3.4" r=".95"/>',
    drop: '<path d="M12 3c3 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.8 6-11Z"/><path d="M9.2 14.5a2.8 2.8 0 0 0 2.4 2.8"/>',
    medal: '<circle cx="12" cy="14" r="6.5"/><path d="M9 3.5h6M12 3.5v4M9.5 12l2.5 4 2.5-4"/>'
  };
  function icon(k, cls) { return '<svg class="um-i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || "") + "</svg>"; }
  /* l'emblema del forum: un sole con l'anello dello zodiaco e una stella al centro */
  function emblem(cls) {
    var rays = "";
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, a1 = a - 0.09, a2 = a + 0.09;
      rays += "M" + (50 + Math.cos(a1) * 25).toFixed(1) + " " + (50 + Math.sin(a1) * 25).toFixed(1) + "L" + (50 + Math.cos(a) * (i % 3 ? 33 : 36)).toFixed(1) + " " + (50 + Math.sin(a) * (i % 3 ? 33 : 36)).toFixed(1) + "L" + (50 + Math.cos(a2) * 25).toFixed(1) + " " + (50 + Math.sin(a2) * 25).toFixed(1);
    }
    var ticks = "";
    for (var j = 0; j < 12; j++) { var b = j * Math.PI / 6 + Math.PI / 12; ticks += '<circle cx="' + (50 + Math.cos(b) * 41.5).toFixed(1) + '" cy="' + (50 + Math.sin(b) * 41.5).toFixed(1) + '" r="1.3"/>'; }
    return '<svg class="um-emb' + (cls ? " " + cls : "") + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="um-emb-l" cx="50" cy="50" r="46"/><circle class="um-emb-l um-emb-t" cx="50" cy="50" r="37"/>' +
      '<path class="um-emb-l" d="' + rays + '"/><circle class="um-emb-l" cx="50" cy="50" r="19"/>' +
      '<g class="um-emb-s">' + ticks + '<path d="M50 38 53 47 62 50 53 53 50 62 47 53 38 50 47 47Z"/></g>' +
      '<circle class="um-emb-d" cx="50" cy="4" r="2.2"/></svg>';
  }

  /* ======================================================================
     LA CORNICE: barra, la Carta del Cielo, ricerca, tema, l'ora di Tucana
     ====================================================================== */
  function me() {
    var a = $('.menuwrap a[class^="user"]');
    if (!a) return null;
    var m = a.className.match(/user(\d+)/);
    return { id: m ? m[1] : "", nick: ($(".nick", a) || a).textContent.trim(), href: a.getAttribute("href") };
  }
  function isAdmin() { return /(^|\s)admin(\s|$)/.test(d.body.className); }
  function theme(t) {
    if (t) { try { localStorage.setItem("um:tema", t); } catch (e) {} }
    else { try { t = localStorage.getItem("um:tema"); } catch (e) {} }
    t = t === "candele" ? "candele" : "ossidiana";
    H.classList.toggle("um-candele", t === "candele");
    H.classList.toggle("um-ossidiana", t !== "candele");
    $$(".um-theme").forEach(function (b) {
      b.innerHTML = icon(t === "candele" ? "moon" : "sun") + "<span>" + (t === "candele" ? "Notte" : "Meriggio") + "</span>";
      b.title = t === "candele" ? "Torna alla notte (tema scuro)" : "Passa al meriggio (tema chiaro)";
    });
    return t;
  }
  function setOra() {
    var now = new Date(), o = oraDi(now);
    H.setAttribute("data-ora", o.k);
    return o;
  }

  function frame() {
    var u = me(), now = new Date();
    var logo = el("a", "um-logo", "<b>Solaria</b>");
    logo.href = "/";
    logo.title = "La prima pagina";
    var find = el("button", "um-find", "<span>Ricerca</span><kbd>Ctrl K</kbd>");
    find.type = "button";
    find.setAttribute("data-um-find", "");
    find.title = "Cerca un luogo, un personaggio, un capitolo";
    var mw = $(".menuwrap:not(.Ghost)");
    if (mw) {
      mw.classList.add("um-mw");
      mw.insertBefore(logo, mw.firstChild);
      mw.appendChild(find);
      /* il tema si cambia dalla colonna a sinistra: nella barra non serve un secondo pulsante */
    }
    /* la colonna di icone a sinistra (come in Oltre la Foschia, nelle Cronache e a Prythian) */
    var f0 = param("f") || "", here = function (k) { return SEC[k] && SEC[k].id === f0 ? " on" : ""; };
    var lr = el("nav", "", (u ? '<button type="button" class="um-lr-me" title="Con chi entri?"><i>' + esc(String(u.nick).charAt(0)) + "</i></button>" : '<a class="um-lr-me" href="/?act=Login" title="Entra"><i></i></a>') + '<span class="um-lr-sep"></span>' +
      '<a class="um-lr-i' + (H.classList.contains("um-p-home") || !location.search ? " on" : "") + '" href="/" title="La prima pagina: l\'Orbe">' + icon("orbe") + "</a>" +
      '<a class="um-lr-i' + here("tomo") + '" href="' + fHref("tomo") + '" data-um-book="" title="Il Libro delle Stelle">' + icon("libro") + "</a>" +
      '<button type="button" class="um-lr-i" data-um-open="carnet" title="La Carta del Cielo: tutti i luoghi">' + icon("carta") + "</button>" +
      '<a class="um-lr-i' + (/[?&]sol=firmamento/.test(location.search) ? " on" : "") + '" href="/?sol=firmamento" title="Il Firmamento: segni, oroscopo, luna">' + icon("firmamento") + "</a><span class=\"um-lr-sep\"></span>" +
      '<a class="um-lr-i' + here("libro") + '" href="' + fHref("libro") + '" title="Il Registro: le carte natali approvate">' + icon("ruota") + "</a>" +
      '<a class="um-lr-i' + here("attesa") + '" href="' + fHref("attesa") + '" title="Scrivi la carta natale">' + icon("penna") + "</a>" +
      '<a class="um-lr-i' + here("ritratti") + '" href="' + fHref("ritratti") + '" title="Prestavolti: prenota un volto">' + icon("specchio") + "</a><span class=\"um-lr-sep\"></span>" +
      '<a class="um-lr-i' + here("bacheca") + '" href="' + fHref("bacheca") + '" title="Bacheca delle Stelle: annunci ed eventi">' + icon("cometa") + "</a>" +
      '<a class="um-lr-i' + here("legami") + '" href="' + fHref("legami") + '" title="Legami e richieste">' + icon("legame") + "</a>" +
      '<a class="um-lr-i' + here("chiacchiere") + '" href="' + fHref("chiacchiere") + '" title="Chiacchiere sotto le stelle">' + icon("lunachat") + "</a><span class=\"um-lr-sep\"></span>" +
      (u ? '<button type="button" class="um-lr-i um-lr-atlas" data-um-atlas title="L\'Atlas: il telefono di Solaria (Alt+A)">' + icon("atlas") + '<em class="um-lr-n" hidden></em></button>' : "") +
      '<span class="um-lr-fill"></span>' +
      '<button type="button" class="um-lr-i um-lr-fx" data-um-fx title="Effetti nelle immagini: accesi">' + icon("scintille") + "</button>" +
      '<button type="button" class="um-lr-i um-lr-au" data-um-audio title="Musica delle sfere: spenta">' + icon("nota") + "</button><span class=\"um-lr-sep\"></span>" +
      '<button type="button" class="um-lr-i" data-um-top title="Torna su">' + icon("up") + "</button>" +
      '<button type="button" class="um-lr-i um-theme" title="Cambia tema"></button>' +
      '<button type="button" class="um-lr-i um-lr-dn" data-um-bottom title="In fondo">' + icon("up") + "</button>");
    lr.id = "um-lr";
    $$("[title]", lr).forEach(function (b) { b.setAttribute("data-tip", b.getAttribute("title")); b.setAttribute("aria-label", b.getAttribute("title")); b.removeAttribute("title"); });
    d.body.appendChild(lr);
    var lrPic = $(".um-lr-me i", lr);
    fxState(); audioState();
    lr.addEventListener("click", function (e) {
      if (e.target.closest("[data-um-fx]")) { e.preventDefault(); fxState(H.classList.contains("um-nofx")); return; }
      if (e.target.closest("[data-um-audio]")) { e.preventDefault(); audioToggle(); return; }
      if (e.target.closest("[data-um-top]")) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }
      else if (e.target.closest("[data-um-bottom]")) { e.preventDefault(); scrollTo({ top: d.documentElement.scrollHeight, behavior: "smooth" }); }
    });
    $$(".menuwrap.um-mw > ul.left > li > a").forEach(function (a) {
      if ($(".nick", a) || /^user\d/.test(a.className)) { a.parentNode.classList.add("um-li-me"); return; }
      var t = a.textContent.trim(), k = /messenger|messaggi/i.test(t) ? "posta" : /discussion/i.test(t) ? "pianeta" : /notific/i.test(t) ? "campana" : /amministr|pannello/i.test(t) ? "corona" : /moderaz/i.test(t) ? "seal" : "";
      if (!k) return;
      a.title = t.replace(/\d+/g, "").trim();
      a.classList.add("um-ffi");
      Array.prototype.slice.call(a.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.nodeValue.trim()) { var sp = el("span", "um-fft", esc(n.nodeValue.trim())); n.replaceWith(sp); } });
      a.insertAdjacentHTML("afterbegin", icon(k));
    });
    /* chi gioca: il ritratto del primo personaggio tra le schede approvate, altrimenti l'avatar */
    var meA = $(".menuwrap.um-mw li.um-li-me > a");
    if (meA && u) {
      var av = $(".avatar img", meA), pic = el("span", "um-me-pic", av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "");
      if (av && lrPic) lrPic.innerHTML = '<img src="' + esc(av.getAttribute("src")) + '" alt="">';
      var tx = el("span", "um-me-t", "<small>Ospite</small><b>" + esc(u.nick) + "</b>");
      meA.insertBefore(tx, meA.firstChild);
      meA.insertBefore(pic, meA.firstChild);
      /* il personaggio in uso lo dipinge whoInit (22-pop.js) */
    }
    var up = el("a", "", icon("up"));
    up.id = "um-up"; up.href = "#"; up.title = "Torna su";
    up.onclick = function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };
    d.body.appendChild(up);

    /* la Mappa: tutti i luoghi del forum */
    var c = el("div", "um-carnet", "");
    c.id = "um-carnet";
    c.setAttribute("role", "dialog");
    c.setAttribute("aria-label", "La Carta del Cielo");
    var groups = CATS.map(function (g, i) {
      return '<section class="um-cn-g"><h3><span>' + ROMAN[i + 1] + "</span>" + esc(g.n) + "<small>" + esc(g.sub) + "</small></h3><ul>" +
        g.ids.map(function (k) {
          var s = SEC[k];
          return '<li><a href="' + fHref(k) + '"' + (s.col ? ' style="--c:' + s.col + '"' : "") + ">" + icon(s.ic) + "<span>" + esc(s.n) + "</span></a></li>";
        }).join("") + "</ul></section>";
    }).join("");
    c.innerHTML = '<div class="um-cn-card"><button type="button" class="um-x" data-um-close title="Chiudi">' + icon("x") + "</button>" +
      '<header class="um-cn-h">' + emblem() + '<p class="um-k">ogni stella ha il suo posto</p><h2>La Carta del Cielo</h2></header>' +
      '<form class="um-cn-s" action="https://www.google.com/search" method="get" target="_blank" rel="noopener">' + icon("search") +
      '<input type="search" name="q" placeholder="Cerca un luogo, un personaggio, un capitolo…" aria-label="Cerca nel forum" autocomplete="off"><input type="hidden" name="as_sitesearch" value="' + esc(location.hostname) + '"><kbd>Invio: cerca nei messaggi</kbd></form>' +
      '<div class="um-cn-r" hidden></div>' +
      '<div class="um-cn-l">' + groups + "</div>" +
      '<footer class="um-cn-f"><a href="/">' + icon("home") + "La prima pagina</a>" +
      '<a href="' + fHref("tomo") + '" data-um-book="">' + icon("book") + "Le Effemeridi</a>" +
      '<a href="/?act=Members">' + icon("users") + "Gli iscritti</a>" +
      '<a href="/?act=Online">' + icon("eye") + "Chi c'è</a>" +
      (u ? '<a href="/?act=Msg&amp;CODE=01">' + icon("feather") + "Messaggi</a>" : '<a href="/?act=Login">' + icon("key") + "Entra</a>") +
      '<button type="button" class="um-theme"></button></footer></div>';
    d.body.appendChild(c);
    /* la ricerca nella Mappa: luoghi, personaggi e capitoli, mentre scrivi */
    var qIn = $(".um-cn-s input[name=q]", c), res = $(".um-cn-r", c), lst = $(".um-cn-l", c), REG = null;
    function find(q) {
      q = norm(q);
      if (!q) { res.hidden = true; lst.hidden = false; return; }
      if (!REG) { REG = []; registry().then(function (r) { REG = r.list || []; find(qIn.value); }).catch(function () {}); }
      var hits = [];
      Object.keys(SEC).forEach(function (k) { var s = SEC[k]; if (s.id && (norm(s.n).indexOf(q) >= 0 || norm(s.s).indexOf(q) >= 0)) hits.push(['<a href="' + fHref(k) + '"' + (s.col ? ' style="--c:' + s.col + '"' : "") + ">" + icon(s.ic) + "<span>" + esc(s.n) + "<small>" + esc(s.s) + "</small></span></a>", "Luoghi"]); });
      (REG || []).forEach(function (x) { if (norm(x.title).indexOf(q) >= 0 || norm(x.desc).indexOf(q) >= 0) hits.push(['<a href="/?t=' + x.tid + '">' + icon("scroll") + "<span>" + esc(x.title) + "<small>" + esc(x.desc || "dalle schede approvate") + "</small></span></a>", "Personaggi"]); });
      LIBRO.forEach(function (ch) { if (norm(ch.t + " " + ch.sub).indexOf(q) >= 0) hits.push(['<a href="' + fHref("tomo") + "#c-" + ch.id + '" data-um-book="' + ch.id + '">' + icon("book") + "<span>" + esc(ch.num + ". " + ch.t) + "<small>" + esc(ch.sub) + "</small></span></a>", "Nelle Effemeridi"]); });
      var by = {};
      hits.forEach(function (h) { (by[h[1]] = by[h[1]] || []).push(h[0]); });
      res.innerHTML = Object.keys(by).map(function (g) { return '<section><h3 class="um-k">' + g + "</h3>" + by[g].slice(0, 8).join("") + "</section>"; }).join("") +
        '<p class="um-cn-g2">' + (hits.length ? "" : "Nessun luogo, nessun nome. ") + "Premi <b>Invio</b> per cercare «" + esc(qIn.value) + "» in tutti i messaggi.</p>";
      res.hidden = false; lst.hidden = true;
    }
    qIn.addEventListener("input", function () { find(qIn.value); });
    function openCarnet(focus) {
      H.classList.add("um-carnet-on");
      if (focus) setTimeout(function () { qIn.focus({ preventScroll: true }); qIn.select(); }, 200);
    }

    function close() { H.classList.remove("um-carnet-on"); }
    d.addEventListener("click", function (e) {
      var o = e.target.closest("[data-um-open]");
      if (o) { e.preventDefault(); if (H.classList.contains("um-carnet-on")) close(); else openCarnet(innerWidth > 800); return; }
      if (e.target.closest("[data-um-find]")) { e.preventDefault(); openCarnet(true); return; }
      if (e.target.closest("[data-um-close]") || e.target === c) { close(); return; }
      var bk = e.target.closest("[data-um-book]");
      if (bk && param("f") !== S.tomo) { e.preventDefault(); close(); openBook(bk.getAttribute("data-um-book")); return; }
      var th = e.target.closest(".um-theme");
      if (th) { theme(H.classList.contains("um-candele") ? "ossidiana" : "candele"); }
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); closeBook(); return; }
      var typing = /input|textarea|select/i.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) { e.preventDefault(); if (H.classList.contains("um-carnet-on")) close(); else openCarnet(true); }
      else if (e.key === "/" && !typing && !H.classList.contains("um-carnet-on")) { e.preventDefault(); openCarnet(true); }
    });
    theme();
    setOra();
    setInterval(setOra, 60000);
    onScroll(function () { H.classList.toggle("um-scrolled", scrollY > 80); });
  }

  /* ======================================================================
     GLI EFFETTI: il cielo sopra Solaria (uguale per tutti, cambia ogni sei ore),
     polvere di stelle, lucciole, neve, pioggia e nebbia sui muri di icone dei luoghi,
     la magia nell'aria e chi si incontra in ogni sezione, le costellazioni nascoste sulla prima pagina
     ====================================================================== */
  var RM = false;
  try { RM = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  /* il cielo sopra Solaria: [icona, nome, effetto sui luoghi]. Uguale per tutti, cambia ogni sei ore */
  var CIELO = {
    inverno: [["star", "Cielo limpido, stelle fitte", ""], ["snow", "Neve leggera", "snow"], ["fog", "Nebbia sul lago", "mist"], ["moon", "Notte lunga e chiara", ""], ["wind", "Vento dal nord", ""]],
    primavera: [["rain", "Pioggia sottile", "rain"], ["sun", "Sole tra le nuvole", ""], ["star", "Stelle cadenti", "sparks"], ["wind", "Vento dal mare", ""], ["fog", "Foschia al mattino", "mist"]],
    estate: [["sun", "Sole pieno", ""], ["bolt", "Temporale sui monti", "rain"], ["star", "Notte di stelle cadenti", "sparks"], ["cloud", "Cielo velato", ""], ["wind", "Brezza calda", ""]],
    autunno: [["rain", "Pioggia", "rain"], ["fog", "Nebbia sul bosco", "mist"], ["wind", "Vento di foglie", ""], ["moon", "Luna alta", ""], ["sun", "Sole basso e d'oro", ""]]
  };
  function cielo(now) {
    var m = now.getMonth(), k = m === 11 || m < 2 ? "inverno" : m < 5 ? "primavera" : m < 8 ? "estate" : "autunno";
    var r = seeded("cielo" + now.toDateString() + Math.floor(now.getHours() / 6)), list = CIELO[k];
    var w = list[Math.floor(r() * list.length)];
    return { ic: w[0], n: w[1], t: "", fx: w[2] };
  }
  function luna(now) {
    var syn = 29.530588853, ph = ((now - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 % syn + syn) % syn / syn;
    var names = ["Luna nuova", "Falce crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Falce calante"];
    return { n: names[Math.round(ph * 8) % 8], p: Math.round((1 - Math.cos(2 * Math.PI * ph)) / 2 * 100), piena: Math.round(ph * 8) % 8 === 4 };
  }
  function isNight(now) { var h = now.getHours(); return h >= 21 || h < 6; }
  /* l'effetto di un luogo: quello suo, ma nei regni del Nord temperato e lungo le strade comanda il cielo di oggi */
  function fxOf(r, now) {
    if (!r) return "";
    var c = cielo(now || new Date());
    if (r.meteo && c.fx) return c.fx;
    return r.fx || "";
  }
  var FXN = { rain: "pioggia", snow: "neve", embers: "scintille di fuoco", lights: "lucciole", ash: "cenere", sparks: "polvere di stelle", dust: "pulviscolo d'oro", mist: "nebbia" };

  /* le particelle su una tela: pioggia, neve, braci, lucciole, cenere, polvere (la nebbia e' solo CSS) */
  function zoneFx(cv, host, kind, k) {
    if (!cv || RM || !cv.getContext) return;
    var c = cv.getContext("2d"), P = [], Wd = 0, Ht = 0, on = true,
      n = { rain: 140, snow: 90, embers: 46, lights: 34, ash: 70, sparks: 50, dust: 60, mist: 0 }[kind] || 0;
    n = Math.round(n * (k || 1));
    if (!n) return;
    function size() { Wd = cv.width = cv.clientWidth || host.clientWidth; Ht = cv.height = cv.clientHeight || host.clientHeight; }
    size();
    W.addEventListener("resize", size);
    var up = kind === "embers" || kind === "sparks" || kind === "lights";
    function mk(fresh) { return { x: Math.random() * Wd, y: fresh ? Math.random() * Ht : up ? Ht + 10 : -10, r: 0.6 + Math.random() * 1.8, s: 0.3 + Math.random(), w: Math.random() * 6.28, a: 0.2 + Math.random() * 0.6 }; }
    for (var i = 0; i < n; i++) P.push(mk(true));
    if ("IntersectionObserver" in W) new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on) requestAnimationFrame(tick); }).observe(host);
    function tick() {
      if (!on) return;
      /* effetti spenti dalla colonna a sinistra: si aspetta, senza disegnare */
      if (H.classList.contains("um-nofx")) { setTimeout(function () { requestAnimationFrame(tick); }, 600); return; }
      c.clearRect(0, 0, Wd, Ht);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.w += 0.02;
        if (kind === "rain") {
          p.x += -1.4 * p.s; p.y += 9 * p.s + 4;
          c.strokeStyle = "rgba(205,214,226," + (p.a * 0.45).toFixed(3) + ")"; c.lineWidth = 1;
          c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + 3, p.y - 14 * p.s - 6); c.stroke();
        } else {
          var col, rr = p.r;
          if (kind === "snow") { p.y += 0.6 * p.s + 0.3; p.x += Math.sin(p.w) * 0.5; col = "236,240,245"; }
          else if (kind === "ash") { p.y += 0.4 * p.s + 0.2; p.x += Math.sin(p.w) * 0.6 + 0.2; col = "176,172,168"; }
          else if (kind === "dust") { p.x += 0.25 * p.s + 0.1; p.y += Math.sin(p.w) * 0.2; col = "240,200,120"; }
          else if (kind === "embers") { p.y -= 0.7 * p.s + 0.3; p.x += Math.sin(p.w * 1.5) * 0.6; col = "255,140,70"; }
          else if (kind === "sparks") { p.y -= 0.4 * p.s + 0.15; p.x += Math.sin(p.w) * 0.4; col = "255,236,190"; }
          else { p.y -= 0.25 * p.s + 0.08; p.x += Math.sin(p.w * 0.7) * 0.7; col = p.r > 1.6 ? "232,255,190" : "210,245,170"; rr = p.r * 1.3; }
          var al = p.a * (up ? 0.55 + 0.45 * Math.sin(p.w * 3) : 0.8);
          c.beginPath();
          c.fillStyle = "rgba(" + col + "," + Math.max(0, al).toFixed(3) + ")";
          c.shadowColor = "rgba(" + col + ",.9)"; c.shadowBlur = up ? 10 : 0;
          c.arc(p.x, p.y, rr, 0, 6.29); c.fill(); c.shadowBlur = 0;
        }
        if (p.y > Ht + 20 || p.y < -20 || p.x < -20 || p.x > Wd + 20) {
          P[i] = mk(false);
          if (kind === "dust") { P[i].x = -5; P[i].y = Math.random() * Ht; }
          if (kind === "rain" || kind === "snow" || kind === "ash") P[i].x = Math.random() * (Wd + 60);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  /* mette l'effetto su un'immagine: una tela per le particelle e un velo di nebbia */
  function fxOn(host, kind, k) {
    if (!host || !kind || $(".um-fx", host)) return;
    host.classList.add("um-fx-" + kind);
    host.insertAdjacentHTML("beforeend", '<canvas class="um-fx" aria-hidden="true"></canvas><i class="um-fog" aria-hidden="true"></i>');
    zoneFx($(".um-fx", host), host, kind, k);
  }
  /* il pericolo di un luogo: quattro rombi e una parola */
  /* il livello di magia nell'aria (Quieta, Viva, Forte, Eclisse) non si mostra piu': come in Oltre la Foschia */
  function pericolo(lv, mini) {
    return "";
    var s = "";
    for (var i = 1; i <= 4; i++) s += '<i class="' + (i <= lv ? "on" : "") + '"></i>';
    return '<span class="um-dg um-dg-' + lv + (mini ? " um-dg-s" : "") + '" title="Magia nell\'aria: ' + PERICOLO[lv] + '"><span class="um-dm">' + s + "</span><b>" + PERICOLO[lv] + "</b></span>";
  }

  /* ---------- leggere le stelle: quattro costellazioni nascoste nel cielo della prima pagina ---------- */
  var TRACCE = [
    [70, 16, "star", "Il Leone: una corona cerca una testa. Non per forza quella giusta.", "M-34 8L-18-6L0-2L14-14L30-4L22 12"],
    [86, 30, "star", "Lo Scorpione: qualcuno all'Accademia mente sul proprio segno.", "M-30-10L-14-4L-2 4L8 14L20 16L30 8"],
    [52, 10, "star", "I Gemelli: due persone, un solo segreto.", "M-24-14L-20 14M8-14L12 14M-22-4L10-4"],
    [92, 12, "star", "La Bilancia: il Consiglio pende da una parte. Da quale, lo sapete già.", "M-24 6L0-10L24 6M-28 14H-20M20 14H28"]
  ];
  function stelle(hero) {
    var pic = $(".um-hero-img", hero), box = $(".um-hero-t", hero);
    if (!pic || $(".um-sense", hero)) return;
    var clues = TRACCE.map(function (c, i) {
      var pts = (c[4].match(/-?\d+(?:\.\d+)?/g) || []).map(Number), dots = "";
      for (var k = 0; k < pts.length; k += 2) dots += '<circle cx="' + pts[k] + '" cy="' + pts[k + 1] + '" r="2.2"/>';
      return '<span class="um-clue um-const" data-i="' + i + '" style="left:' + c[0] + "%;top:" + c[1] + '%"><svg viewBox="-40 -24 80 48" aria-hidden="true"><path d="' + c[4] + '"/>' + dots + "</svg><em>" + esc(c[3]) + "</em></span>";
    }).join("");
    hero.insertAdjacentHTML("beforeend", '<div class="um-sense" aria-hidden="true">' + clues + '</div><i class="um-sense-ring" aria-hidden="true"></i>');
    if (box) box.insertAdjacentHTML("beforeend", '<button type="button" class="um-sense-btn" aria-pressed="false">' + icon("star") + '<span><b>Leggi le stelle</b><small>passa sul cielo e trova le costellazioni</small></span><i class="um-sense-n">0 / ' + TRACCE.length + "</i></button>" +
      '<p class="um-sense-msg" hidden>Le stelle hanno parlato. Il resto è scritto all\'Osservatorio: <a href="' + fHref("osservatorio") + '">L\'oroscopo di oggi ' + icon("arrow") + "</a></p>");
    var btn = $(".um-sense-btn", hero), cnt = $(".um-sense-n", hero), msg = $(".um-sense-msg", hero), found = {};
    function mark(i) {
      if (found[i]) return;
      found[i] = 1;
      $$('.um-clue[data-i="' + i + '"]', hero).forEach(function (x) { x.classList.add("on"); });
      var n = Object.keys(found).length;
      if (cnt) cnt.textContent = n + " / " + TRACCE.length;
      if (n === TRACCE.length && msg) msg.hidden = false;
    }
    function look(x, y) {
      var r = hero.getBoundingClientRect(), lx = x - r.left, ly = y - r.top;
      hero.style.setProperty("--mx", lx + "px");
      hero.style.setProperty("--my", ly + "px");
      TRACCE.forEach(function (c, i) { var dx = (c[0] / 100) * r.width - lx, dy = (c[1] / 100) * r.height - ly; if (dx * dx + dy * dy < 70 * 70) mark(i); });
    }
    hero.addEventListener("pointermove", function (e) { if (e.target.closest(".um-hero-t")) return; hero.classList.add("um-sensing"); look(e.clientX, e.clientY); });
    hero.addEventListener("pointerleave", function () { if (!hero.classList.contains("um-lit")) hero.classList.remove("um-sensing"); });
    if (btn) btn.addEventListener("click", function () {
      var on = !hero.classList.contains("um-lit");
      hero.classList.toggle("um-lit", on);
      hero.classList.toggle("um-sensing", on);
      btn.setAttribute("aria-pressed", String(on));
      if (on) TRACCE.forEach(function (c, i) { setTimeout(function () { mark(i); }, 500 + i * 450); });
    });
  }
  /* ======================================================================
     L'ATLAS: il telefono dei Fae, come quello di Oltre la Foschia.
     Si apre dalla colonna a sinistra (o con Alt+A) e compare accanto alla colonna.
     Blocco con l'ora di Tucana e l'oroscopo; poi le app: Sussurri (la tagboard) e Posta
     si aprono dentro lo schermo, Luoghi e Oroscopo sono pagine del telefono,
     il resto porta alle pagine del forum.
     ====================================================================== */
  var ATLAS_PV = (function () { try { return localStorage.getItem("sol:anteprima") ? "&anteprima=1" : ""; } catch (e) { return ""; } })();
  var ATLAS_MSG = "https://msg.forumfree.it/?act=Msg&CODE=01&c=" + FORUM_CID + ATLAS_PV, ATLAS_NEW = "https://msg.forumfree.it/?act=Msg&CODE=04&c=" + FORUM_CID + ATLAS_PV;
  var GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  var EL_COL = { Fuoco: "#ff8a4c", Terra: "#8cc070", Aria: "#cfe0f5", Acqua: "#60aaff" };
  /* l'oroscopo dell'Osservatorio: uguale per tutti, cambia ogni giorno */
  var ORO = [
    "Le stelle ti chiedono pazienza: chi corre oggi inciampa domani.",
    "Una parola detta all'Orbe arriverà dove non vuoi. Scegli bene a chi parli.",
    "Giornata da biblioteca: quello che cerchi è scritto, ma non dove pensi.",
    "Un Erede ti noterà. Non è detto che sia un bene.",
    "Il tuo Elemento è inquieto: allenati, prima che decida lui per te.",
    "Qualcuno di un'altra Casa ti deve un favore. Oggi è il giorno per riscuoterlo.",
    "La luna favorisce i segreti: tienine uno, rivelane un altro.",
    "Le lezioni di Magia Cardinale sono dalla tua parte. Approfittane.",
    "Attento ai patti stretti a Tucana dopo il tramonto.",
    "Una vecchia rivalità torna a galla, più bella di prima.",
    "Il cielo è limpido: di' la verità, almeno una volta.",
    "Non tutti quelli che ti sorridono all'Orbe sono tuoi amici.",
    "Una porta che credevi chiusa è solo accostata. Spingila piano.",
    "Le stelle non obbligano, inclinano: oggi inclinano verso di te."
  ];
  var COLORI = ["oro", "argento", "cremisi", "blu notte", "verde bosco", "ambra", "viola", "bianco", "rame"];
  function oroscopo(sg, day) {
    var r = seeded("oro" + sg + day.toDateString());
    var pick = function (a) { return a[Math.floor(r() * a.length)]; };
    var all = SEGNI.map(function (x) { return x[1]; });
    return { t: pick(ORO), luck: 1 + Math.floor(r() * 5), love: 1 + Math.floor(r() * 5), power: 1 + Math.floor(r() * 5), good: pick(all), bad: pick(all), col: pick(COLORI), num: 1 + Math.floor(r() * 30) };
  }
  function atlas() {
    if (/(^|\s)guest(\s|$)/.test(d.body.className) || $("#um-atlas")) return;
    var btn = $("[data-um-atlas]");
    if (!btn) return;
    var APPS = [
      ["chat", "Sussurri", "lunachat", "#e8b04a"], ["posta", "Posta", "posta", "#9fb4d6"], ["notif", "Notifiche", "campana", "#e08b6a"], ["luoghi", "Luoghi", "carta", "#8cc070"],
      ["oroscopo", "Oroscopo", "ruota", "#f6d488"], ["libro", "Libro", "libro", "#e6e1d6"], ["registro", "Registro", "scroll", "#e6e1d6"], ["volti", "Prestavolti", "specchio", "#d48c9b"],
      ["bacheca", "Bacheca", "cometa", "#f6d488"], ["disc", "Discussioni", "pianeta", "#b49ad0"], ["profilo", "Profilo", "user", "#d48c9b"], ["cerca", "Cerca", "search", "#bcb7ac"]
    ];
    var DOCK = [["chat", "Sussurri", "lunachat", "#e8b04a"], ["posta", "Posta", "posta", "#9fb4d6"], ["luoghi", "Luoghi", "carta", "#8cc070"], ["set", "Impostazioni", "gear", "#bcb7ac"]];
    var LINKS = { libro: fHref("tomo"), registro: fHref("libro"), volti: fHref("ritratti"), bacheca: fHref("bacheca") };
    function appBtn(a, dock) { return '<button type="button" class="ua-ap" data-app="' + a[0] + '" style="--c:' + a[3] + '"><i>' + icon(a[2]) + '<em class="ua-n" hidden></em></i>' + (dock ? "" : "<span>" + esc(a[1]) + "</span>") + "</button>"; }
    var box = el("div", "", '<div class="ua-veil" data-close></div>' +
      '<div class="ua-phone"><span class="ua-kb ua-kb-l"></span><span class="ua-kb ua-kb-r"></span><div class="ua-screen" data-v="lock">' +
      '<p class="ua-st"><b class="ua-time">--:--</b><span class="ua-isl"></span><span class="ua-sig"><i></i><i></i><i></i><em>Solaria</em></span></p>' +
      '<section class="ua-v ua-lock" data-view="lock"><p class="ua-l-d"></p><p class="ua-l-t"></p><div class="ua-l-w"></div><div class="ua-l-n"></div><button type="button" class="ua-unl" data-go="home"><span></span>Tocca per aprire</button></section>' +
      '<section class="ua-v ua-home" data-view="home"><header class="ua-hi"><span class="ua-hi-av"></span><span class="ua-hi-t"><small></small><b></b></span><button type="button" class="ua-x" data-close title="Chiudi">' + icon("x") + '</button></header>' +
      '<div class="ua-wid"></div><div class="ua-grid">' + APPS.map(function (a) { return appBtn(a); }).join("") + '</div><nav class="ua-dock">' + DOCK.map(function (a) { return appBtn(a, 1); }).join("") + "</nav></section>" +
      '<section class="ua-v ua-app" data-view="app"><header class="ua-ah"><button type="button" class="ua-back" data-go="home" title="Indietro">' + icon("left") + '</button><span class="ua-at"><b></b><small></small></span><span class="ua-acts"></span><button type="button" class="ua-x" data-close title="Chiudi">' + icon("x") + '</button></header><div class="ua-body"></div></section>' +
      '<button type="button" class="ua-bar" data-go="home" title="Torna alla schermata principale"></button></div></div>');
    box.id = "um-atlas";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "L'Atlas");
    d.body.appendChild(box);
    var scr = $(".ua-screen", box), cur = "";
    function sess(k, v) { try { if (v === undefined) return sessionStorage.getItem("um:atlas-" + k); sessionStorage.setItem("um:atlas-" + k, v); } catch (e) {} return null; }
    function pad(n) { return ("0" + n).slice(-2); }
    function bar(re) { return $$(".menuwrap.um-mw a.um-ffi").filter(function (a) { return re.test(a.title || a.textContent); })[0] || null; }
    function cnt(a) { var m = a ? String(a.textContent).match(/\d+/) : null; return m ? +m[0] : 0; }
    function who() {
      var li = $(".menuwrap.um-mw li.um-li-me"), b = li ? $(".um-me-t b", li) : null, im = li ? $(".um-me-pic img", li) : null, a = li ? $("a", li) : null;
      return { n: b ? b.textContent.trim() : "", pic: im ? im.getAttribute("src") : "", href: a ? a.getAttribute("href") : "/?act=Profile" };
    }
    function mySign() { var k = sess("segno"), s = null; SEGNI.forEach(function (x) { if (x[0] === k) s = { k: x[0], n: x[1], g: x[2], el: x[3] }; }); return s || segnoDi(new Date()); }
    function tick() {
      var n = new Date();
      $$(".ua-time", box).forEach(function (x) { x.textContent = pad(n.getHours()) + ":" + pad(n.getMinutes()); });
      var m = cnt(bar(/messenger|messaggi/i)), nt = cnt(bar(/notific/i)), tot = m + nt;
      [["posta", m], ["notif", nt]].forEach(function (x) { $$('.ua-ap[data-app="' + x[0] + '"] .ua-n', box).forEach(function (e) { e.hidden = !x[1]; e.textContent = x[1]; }); });
      var b = $(".um-lr-n", btn); if (b) { b.hidden = !tot; b.textContent = tot; }
      return { m: m, nt: nt };
    }
    function lock() {
      var n = new Date(), s = mySign(), h = oroscopo(s.k, n), c = tick();
      $(".ua-l-d", box).textContent = GIORNI[n.getDay()] + " " + n.getDate() + " " + MESI[n.getMonth()];
      $(".ua-l-t", box).textContent = pad(n.getHours()) + ":" + pad(n.getMinutes());
      $(".ua-l-w", box).innerHTML = '<p class="ua-wk"><span>' + s.g + "︎</span>Oroscopo · " + esc(s.n) + "</p><p>" + esc(h.t) + "</p>";
      $(".ua-l-n", box).innerHTML = (c.m ? '<p class="ua-nf" data-app="posta"><i>' + icon("posta") + "</i><span><b>Posta</b>" + plural(c.m, "messaggio nuovo", "messaggi nuovi") + "</span></p>" : "") +
        (c.nt ? '<p class="ua-nf" data-app="notif"><i>' + icon("campana") + "</i><span><b>Notifiche</b>" + plural(c.nt, "novità", "novità") + "</span></p>" : "");
    }
    function home() {
      var n = new Date(), m = who(), s = mySign(), h = oroscopo(s.k, n), lu = luna(n), sun = segnoDi(n);
      var hr = n.getHours();
      $(".ua-hi-t small", box).textContent = hr < 6 ? "Notte fonda" : hr < 13 ? "Buongiorno" : hr < 18 ? "Buon pomeriggio" : "Buonasera";
      $(".ua-hi-t b", box).textContent = m.n || "Fae senza nome";
      $(".ua-hi-av", box).innerHTML = m.pic ? '<img src="' + esc(m.pic) + '" alt="">' : "<i>" + esc((m.n || "?").charAt(0)) + "</i>";
      $(".ua-wid", box).innerHTML =
        '<button type="button" class="ua-w" data-app="luoghi"><span class="ua-wk">Stanotte</span><b>' + esc(lu.n) + "</b><small>Sole in " + esc(sun.n) + " · " + lu.p + "% di luce</small></button>" +
        '<button type="button" class="ua-w" data-app="oroscopo" style="--c:' + EL_COL[s.el] + '"><span class="ua-wk">' + s.g + "︎ " + esc(s.n) + "</span><b>" + esc(h.good) + "</b><small>la stella favorevole di oggi</small></button>";
      tick();
    }
    function view(v) { scr.setAttribute("data-v", v); if (v === "lock") lock(); if (v === "home") { home(); cur = ""; } }
    function open(on) {
      if (on) {
        box.hidden = false; H.classList.add("um-atlas-on"); btn.classList.add("on");
        view(sess("aperto") ? "home" : "lock");
        requestAnimationFrame(function () { box.classList.add("is-on"); });
      } else {
        box.classList.remove("is-on"); H.classList.remove("um-atlas-on"); btn.classList.remove("on");
        setTimeout(function () { if (!box.classList.contains("is-on")) box.hidden = true; }, 300);
      }
    }
    function later(fn) { open(false); setTimeout(fn, 120); }
    function appView(t, sub, body, acts) {
      view("app");
      $(".ua-at b", box).textContent = t;
      $(".ua-at small", box).textContent = sub || "";
      $(".ua-acts", box).innerHTML = (acts || []).map(function (a) { return '<button type="button" data-act="' + a[0] + '" title="' + esc(a[2]) + '">' + icon(a[1]) + "</button>"; }).join("");
      var b = $(".ua-body", box);
      $$("iframe", b).forEach(function (f) { f.hidden = true; });
      $$(".ua-page", b).forEach(function (p) { p.remove(); });
      b.classList.remove("is-wait");
      if (body) b.insertAdjacentHTML("beforeend", '<div class="ua-page">' + body + "</div>");
    }
    var FR = {
      chat: { t: "Sussurri", s: "la chat di Solaria · la leggono tutti", url: "/?sol=sussurri", acts: [["reload", "refresh", "Aggiorna"]] },
      posta: { t: "Posta", s: "i messaggi privati", url: ATLAS_MSG, acts: [["new", "plus", "Nuovo messaggio"], ["full", "arrow", "Apri la Posta intera"]] }
    };
    function frame(k) {
      var A = FR[k]; cur = k;
      appView(A.t, A.s, "", A.acts);
      var b = $(".ua-body", box), f = $('iframe[data-k="' + k + '"]', b);
      if (f) { f.hidden = false; return; }
      f = el("iframe", "", null);
      f.setAttribute("data-k", k); f.title = A.t; f.loading = "lazy";
      b.classList.add("is-wait");
      f.addEventListener("load", function () { b.classList.remove("is-wait"); });
      f.src = A.url;
      b.appendChild(f);
    }
    function act(a) {
      var f = $('.ua-body iframe[data-k="' + cur + '"]', box);
      if (a === "full") return (location.href = ATLAS_MSG);
      if (!f) return;
      $(".ua-body", box).classList.add("is-wait");
      f.src = a === "new" ? ATLAS_NEW : FR[cur].url;
    }
    function luoghi() {
      var h = CATS.map(function (g, i) {
        var li = g.ids.filter(function (k) { return SEC[k] && (SEC[k].id || (SEC[k].regno && SEC[k].regno.lore)); }).map(function (k) {
          var s = SEC[k];
          return '<li><a href="' + (s.id ? fHref(k) : fHref("tomo")) + '"' + (s.col ? ' style="--c:' + s.col + '"' : "") + '><span class="ua-pl-i" style="background-image:url(\'' + esc(s.img) + '\')"></span><span><b>' + esc(s.n) + "</b><small>" + esc(s.s) + "</small></span></a></li>";
        }).join("");
        return li ? '<p class="ua-gh"><em>' + ROMAN[i + 1] + "</em>" + esc(g.n) + '</p><ul class="ua-pl">' + li + "</ul>" : "";
      }).join("");
      appView("Luoghi", "tutto Solaria, a portata di dito", h);
    }
    function horo(k) {
      if (k) sess("segno", k);
      var s = mySign(), n = new Date(), h = oroscopo(s.k, n);
      function st(v) { var o = ""; for (var i = 1; i <= 5; i++) o += '<i class="' + (i <= v ? "on" : "") + '"></i>'; return o; }
      appView("Oroscopo", "dall'Osservatorio · " + GIORNI[n.getDay()] + " " + n.getDate() + " " + MESI[n.getMonth()],
        '<div class="ua-hz">' + SEGNI.map(function (x) { return '<button type="button" data-sign="' + x[0] + '"' + (x[0] === s.k ? ' aria-pressed="true"' : "") + ' title="' + esc(x[1]) + '" style="--c:' + EL_COL[x[3]] + '">' + x[2] + "︎</button>"; }).join("") + "</div>" +
        '<div class="ua-ho" style="--c:' + EL_COL[s.el] + '"><p class="ua-ho-g">' + s.g + '︎</p><p class="ua-ho-n">' + esc(s.n) + "<small>" + esc(s.el) + "</small></p><p class=\"ua-ho-t\">" + esc(h.t) + "</p>" +
        '<dl class="ua-ho-m"><div><dt>Fortuna</dt><dd>' + st(h.luck) + "</dd></div><div><dt>Amore</dt><dd>" + st(h.love) + "</dd></div><div><dt>Potere</dt><dd>" + st(h.power) + "</dd></div></dl>" +
        '<p class="ua-ho-f"><span><b>Favorevole</b>' + esc(h.good) + "</span><span><b>Avversa</b>" + esc(h.bad) + "</span><span><b>Colore</b>" + esc(h.col) + "</span><span><b>Numero</b>" + h.num + "</span></p></div>" + '<a class="ua-more" href="/?sol=firmamento#' + s.k + '">Apri il Firmamento ' + icon("right") + "</a>");
    }
    function settings() {
      var light = H.classList.contains("um-candele");
      var links = $$(".menuwrap.um-mw > ul.left > li > ul a, .menuwrap.um-mw > ul.right > li > ul a").map(function (a) {
        var t = a.textContent.replace(/\s+/g, " ").trim(), hr = a.getAttribute("href") || "";
        if (!t || !hr || hr === "#" || /^javascript:/i.test(hr)) return "";
        return '<li><a href="' + esc(hr) + '"><span><b>' + esc(t) + "</b></span>" + icon("right") + "</a></li>";
      }).filter(Boolean);
      appView("Impostazioni", "aspetto, account e ForumFree", '<div class="ua-set"><button type="button" class="ua-tg" data-act="tema" aria-pressed="' + light + '"><span><b>Meriggio</b><small>il tema chiaro</small></span><i></i></button></div>' +
        (links.length ? '<p class="ua-gh">Account e forum</p><ul class="ua-ls">' + links.join("") + "</ul>" : ""));
    }
    btn.addEventListener("click", function () { open(box.hidden); });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !box.hidden) { e.preventDefault(); open(false); }
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === "KeyA" || /^a$/i.test(e.key))) { e.preventDefault(); open(box.hidden); }
    });
    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("[data-close]")) return open(false);
      var g = t.closest("[data-go]");
      if (g) { sess("aperto", "1"); return view(g.getAttribute("data-go")); }
      var sg = t.closest("[data-sign]");
      if (sg) return horo(sg.getAttribute("data-sign"));
      var ac = t.closest("[data-act]");
      if (ac) {
        var a = ac.getAttribute("data-act");
        if (a === "tema") { theme(H.classList.contains("um-candele") ? "ossidiana" : "candele"); ac.setAttribute("aria-pressed", String(H.classList.contains("um-candele"))); return; }
        return act(a);
      }
      var ap = t.closest("[data-app]");
      if (!ap) return;
      e.preventDefault();
      var k = ap.getAttribute("data-app"), o;
      sess("aperto", "1");
      if (FR[k]) return frame(k);
      if (LINKS[k]) return later(function () { location.href = LINKS[k]; });
      if (k === "luoghi") return luoghi();
      if (k === "oroscopo") return horo();
      if (k === "set") return settings();
      if (k === "profilo") return later(function () { location.href = who().href; });
      if (k === "cerca") return later(function () { var c = $("[data-um-open=carnet]"); if (c) c.click(); });
      if (k === "notif") { o = bar(/notific/i); return later(function () { if (o) o.click(); }); }
      if (k === "disc") { o = bar(/discussion/i); return later(function () { if (o) location.href = o.getAttribute("href"); }); }
    });
    tick();
    setInterval(tick, 20000);
    UM.atlas = { open: function () { open(true); } };
  }
  /* la pagina dei Sussurri dentro il telefono: solo la tagboard */
  function sussurri() {
    if (param("sol") !== "sussurri") return false;
    H.classList.add("um-tagonly");
    var t = $("div.tag");
    if (t) d.body.appendChild(t);
    return true;
  }
  /* ======================================================================
     IL SAPERE DELLE STELLE (dalla Solaria di prima): segni, Elementi, Case, il cielo vero di oggi,
     l'oroscopo dell'Osservatorio e il Legame tra due segni. Serve al Firmamento e alla prima pagina.
     ====================================================================== */
  var LORE = (function () {
    var IC = function () { return ""; };
    var AZIONI = [{ n: "Studiare" }, { n: "Duellare" }, { n: "Mentire" }, { n: "Ammaliare" }, { n: "Indagare" }, { n: "Allenarsi" }, { n: "Sgattaiolare" }, { n: "Negoziare" }, { n: "Curare" }, { n: "Volare" }, { n: "Ascoltare" }, { n: "Osare" }];
  var EL = {
    fuoco: { k: "fuoco", n: "Fuoco", c: "#E8754A", rgb: "232,117,74", house: "ignis", g: "\u{1F702}", note: "Calore, luce e distruzione. Il Fuoco forgia, scalda, illumina e consuma: è l’Elemento della volontà e del desiderio.", ic: ["fir4", "fir5", "fir0"] },
    acqua: { k: "acqua", n: "Acqua", c: "#4E95E0", rgb: "78,149,224", house: "aqua", g: "\u{1F704}", note: "Marea, ghiaccio e guarigione. L’Acqua si piega e non si spezza: è l’Elemento delle emozioni e della memoria.", ic: ["wat5", "wat8", "wat2"] },
    aria: { k: "aria", n: "Aria", c: "#B9CDE6", rgb: "185,205,230", house: "aer", g: "\u{1F701}", note: "Vento, volo, voce e illusione. L’Aria porta lontano e non si lascia stringere: è l’Elemento del pensiero e della libertà.", ic: ["air6", "air8", "air2"] },
    terra: { k: "terra", n: "Terra", c: "#86B06A", rgb: "134,176,106", house: "terra", g: "\u{1F703}", note: "Pietra, radici, metallo e vita. La Terra regge, nutre e ricorda: è l’Elemento della pazienza e della forza.", ic: ["ear8", "ear1", "ear0"] },
  };
  var EL_ORDER = ["fuoco", "acqua", "aria", "terra"];
  /* combinazioni rare (Affinità): due Elementi che si fondono */
  var AFFINITA = [
    ["Ghiaccio", ["acqua", "aria"], "L’acqua che il vento ferma. Lame, ponti e prigioni di gelo."],
    ["Fulmine", ["aria", "fuoco"], "Il cielo che si spacca. Velocissimo, impossibile da trattenere."],
    ["Magma", ["fuoco", "terra"], "La roccia che ricorda di essere stata fuoco."],
    ["Linfa", ["terra", "acqua"], "Ciò che cresce: piante, guarigione, il respiro delle cose vive."],
    ["Luce", ["fuoco", "acqua"], "Il fuoco che l’acqua riflette e moltiplica: bagliori che accecano, guariscono, rivelano."],
    ["Metalli", ["terra", "aria"], "La terra che il vento tempra: ferro, argento, lame e catene che obbediscono."],
  ];
  /* l'Ombra non nasce dai quattro Elementi: e' delle Ninfe, ed e' rarissima */
  var OMBRA = ["Ombra", "nessun Elemento · la magia delle Ninfe", "Non si unisce, si ruba. Le Ninfe la portano dentro; un Fae che la tocca ne resta segnato per sempre."];
  /* ---------- i dodici segni ---------- */
  function sg(k, n, sym, el, from, to, ruler, mode, kw, light, shadow, sol, ic) {
    return { k: k, n: n, sym: sym, el: el, from: from, to: to, ruler: ruler, mode: mode, kw: kw, light: light, shadow: shadow, sol: sol, ic: ic };
  }
  var SIGNS = [
    sg("ariete", "Ariete", "♈", "fuoco", [3, 21], [4, 19], "Marte", "Cardinale", "inizio, slancio, sfida",
      "Coraggioso, diretto, impossibile da fermare quando ha deciso.", "Impaziente, testardo, attacca prima di ascoltare.",
      "Gli Arieti Risvegliano spesso un fuoco rapido e violento. All’Accademia sono i primi a lanciare una sfida, e gli ultimi ad ammettere di averla persa.", ["fir3", "r8", "s57"]),
    sg("toro", "Toro", "♉", "terra", [4, 20], [5, 20], "Venere", "Fisso", "radici, piacere, lealtà",
      "Paziente, sensuale, leale fino all’ostinazione.", "Possessivo, lento a perdonare, chiuso al cambiamento.",
      "I Tori costruiscono: amicizie, patrimoni, potere. Si dice che un Fae del Toro non dimentichi mai un torto, né un favore.", ["v24", "ear5", "ear8"]),
    sg("gemelli", "Gemelli", "♊", "aria", [5, 21], [6, 20], "Mercurio", "Mobile", "parola, curiosità, doppiezza",
      "Brillante, curioso, capace di parlare con chiunque.", "Incostante, superficiale, con due verità sempre pronte.",
      "Nessuno fa circolare un pettegolezzo all’Orbe più in fretta di un Gemelli. Nessuno lo smentisce con più grazia.", ["c68", "air7", "u60"]),
    sg("cancro", "Cancro", "♋", "acqua", [6, 21], [7, 22], "Luna", "Cardinale", "casa, memoria, protezione",
      "Protettivo, intuitivo, profondamente fedele.", "Lunatico, rancoroso, si chiude nel guscio.",
      "Figli della Luna: i Cancro sentono le maree dell’umore altrui. I Lupi Mannari nati sotto questo segno ululano più forte.", ["u40", "o20", "wat0"]),
    sg("leone", "Leone", "♌", "fuoco", [7, 23], [8, 22], "Sole", "Fisso", "regalità, cuore, gloria",
      "Generoso, magnetico, nato per stare al centro.", "Orgoglioso, vanitoso, ferito da ogni indifferenza.",
      "Il Sole governa il Leone e il Sole governa Solaria: non stupisce che tanti regnanti siano nati in agosto. Né che lo ricordino a tutti.", ["j1", "sol5", "j31"]),
    sg("vergine", "Vergine", "♍", "terra", [8, 23], [9, 22], "Mercurio", "Mobile", "cura, metodo, purezza",
      "Precisa, attenta, instancabile nel servire ciò in cui crede.", "Critica, ansiosa, implacabile con sé e con gli altri.",
      "Le migliori pozioni dei Laboratori di Marte portano la firma di una Vergine. Le peggiori recensioni anche.", ["ear7", "v39", "p120"]),
    sg("bilancia", "Bilancia", "♎", "aria", [9, 23], [10, 22], "Venere", "Cardinale", "armonia, giustizia, bellezza",
      "Elegante, diplomatica, capace di vedere tutte le parti.", "Indecisa, compiacente, teme il conflitto più della menzogna.",
      "Al Palazzo delle Anime si dice che una Bilancia sappia firmare una pace e una condanna con lo stesso sorriso.", ["j2", "p57", "sol4"]),
    sg("scorpione", "Scorpione", "♏", "acqua", [10, 23], [11, 21], "Marte e Plutone", "Fisso", "segreto, passione, rinascita",
      "Intenso, magnetico, fedele fino alla morte.", "Geloso, vendicativo, incapace di lasciar andare.",
      "Lo Scorpione è il segno della morte e della rinascita: le leggende della Fenice parlano sempre di un novembre.", ["wat6", "wit1", "s64"]),
    sg("sagittario", "Sagittario", "♐", "fuoco", [11, 22], [12, 21], "Giove", "Mobile", "viaggio, verità, libertà",
      "Ottimista, avventuroso, sincero fino alla brutalità.", "Imprudente, irrequieto, promette più di quanto mantenga.",
      "I Sagittari partono. Per il Regno Mortale, per le Terre del sud, per il fondo di una bottiglia a Tucana. Tornano sempre con una storia.", ["s23", "fir8", "u69"]),
    sg("capricorno", "Capricorno", "♑", "terra", [12, 22], [1, 19], "Saturno", "Cardinale", "ambizione, disciplina, vetta",
      "Ambizioso, disciplinato, costruisce per durare.", "Freddo, calcolatore, scambia l’amore per un investimento.",
      "Un Capricorno al Consiglio Celeste è una certezza: la domanda è soltanto quanti anni gli ci vorranno.", ["u13", "dom2", "s38"]),
    sg("acquario", "Acquario", "♒", "aria", [1, 20], [2, 18], "Saturno e Urano", "Fisso", "visione, ribellione, futuro",
      "Visionario, indipendente, fedele alle idee più che alle persone.", "Distaccato, ribelle per principio, difficile da raggiungere.",
      "L’Infermeria di Urano porta il nome del pianeta degli Acquario: quelli che rompono le regole per salvare qualcuno.", ["air8", "u51", "lgt8"]),
    sg("pesci", "Pesci", "♓", "acqua", [2, 19], [3, 20], "Giove e Nettuno", "Mobile", "sogno, empatia, mistero",
      "Empatico, sognatore, capace di sentire ciò che gli altri nascondono.", "Sfuggente, malinconico, si perde nelle illusioni altrui.",
      "Le Sirene nate sotto i Pesci sono le più pericolose: non hanno bisogno di cantare per farti piangere.", ["v39", "wat8", "sky8"]),
  ];
  function signOfDate(m, d) {
    for (var i = 0; i < SIGNS.length; i++) {
      var s = SIGNS[i],
        a = s.from[0] * 100 + s.from[1],
        b = s.to[0] * 100 + s.to[1],
        x = m * 100 + d;
      if (a <= b ? x >= a && x <= b : x >= a || x <= b) return s;
    }
    return SIGNS[9];
  }
  /* "14 dicembre", "14/12", "14/12/2005", "2005-12-14" -> segno */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  function parseBirth(s) {
    s = String(s || "").toLowerCase().trim();
    if (!s) return null;
    var m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return { d: +m[3], m: +m[2], y: +m[1] };
    m = s.match(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})(?:\s*[\/.\-]\s*(\d{2,4}))?/);
    if (m && +m[2] >= 1 && +m[2] <= 12) return { d: +m[1], m: +m[2], y: m[3] ? +m[3] : null };
    m = s.match(/(\d{1,2})\s*(?:°|º)?\s*([a-zà]+)(?:\s+(\d{4}))?/);
    if (m) {
      var mi = MESI.map(function (x) { return x.slice(0, 3); }).indexOf(m[2].slice(0, 3));
      if (mi >= 0) return { d: +m[1], m: mi + 1, y: m[3] ? +m[3] : null };
    }
    return null;
  }
  function signByText(s) {
    s = String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    for (var i = 0; i < SIGNS.length; i++) if (s.indexOf(SIGNS[i].k) >= 0) return SIGNS[i];
    var en = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"];
    for (var j = 0; j < en.length; j++) if (s.indexOf(en[j]) >= 0) return SIGNS[j];
    return null;
  }
  /* ---------- le Case di Zodiac Academy ---------- */
  var HOUSES = [
    { k: "aer", n: "Casa Aer", el: "aria", c: "#C9D9EE", c2: "#8FA9CF", rgb: "201,217,238", motto: "Nessuna gabbia regge il vento.", where: "Una torre di pietra grigia sulla scogliera a ovest, con le finestre strette come feritoie e in cima una turbina di legno che gira giorno e notte. Il Bosco dei Lamenti comincia dove finisce il prato.", traits: "Curiosi, liberi, rapidi di lingua e di pensiero. Gli Aer vincono le discussioni prima che l’altro capisca di averne cominciata una.", ic: ["p12", "c31", "air6"], f: "65123495" },
    { k: "ignis", n: "Casa Ignis", el: "fuoco", c: "#EE8452", c2: "#C2452B", rgb: "238,132,82", motto: "Chi brucia, brilla.", where: "Una fortezza bassa di pietra lavica scaldata dal basso, con le sale comuni attorno a un braciere che nessuno ha mai visto spento. D’inverno, dalle crepe del suolo sale vapore.", traits: "Ambiziosi, passionali, feroci con i rivali e con gli amici. Gli Ignis non chiedono il permesso: chiedono scusa, ogni tanto.", ic: ["fir4", "r64", "fir5"], f: "65123496" },
    { k: "terra", n: "Casa Terra", el: "terra", c: "#9CC27F", c2: "#5E8A4C", rgb: "156,194,127", motto: "Le radici reggono il cielo.", where: "Stanze scavate dentro la collina a est, con porte rotonde, radici che attraversano i soffitti e una serra al centro dove l’estate non finisce mai.", traits: "Pazienti, leali, testardi come la pietra. Un Terra non dimentica: né un torto, né una mano tesa.", ic: ["ear8", "v15", "ear1"], f: "65123497" },
    { k: "aqua", n: "Casa Aqua", el: "acqua", c: "#6FA9EA", c2: "#2F6EB4", rgb: "111,169,234", motto: "Sotto la superficie, tutto.", where: "Cupole di vetro sul lago a sud, mezze sommerse, con corridoi che respirano la marea e una luce verde-azzurra che cambia con le onde. Di notte si vedono i pesci passare sopra i letti.", traits: "Intuitivi, misteriosi, profondi. Gli Aqua sanno aspettare: e sanno esattamente cosa hai provato, prima che tu lo dica.", ic: ["wat5", "u40", "wat8"], f: "65123498" },
  ];
  /* ---------- gli Ordini ---------- */
  function ord(k, n, cls, rec, forma, doni, rare) {
    return { k: k, n: n, cls: cls, rec: rec, forma: forma, doni: doni, rare: !!rare };
  }
  /* ---------- il cielo vero di oggi ---------- */
  function jd(t) {
    return t / 864e5 + 2440587.5;
  }
  function norm360(x) {
    x = x % 360;
    return x < 0 ? x + 360 : x;
  }
  var RAD = Math.PI / 180;
  function sunLon(t) {
    var n = jd(t) - 2451545.0,
      L = norm360(280.46 + 0.9856474 * n),
      g = norm360(357.528 + 0.9856003 * n) * RAD;
    return norm360(L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
  }
  function moonLon(t) {
    var d = jd(t) - 2451545.0,
      L = norm360(218.316 + 13.176396 * d),
      M = norm360(134.963 + 13.064993 * d) * RAD,
      D = norm360(297.85 + 12.190749 * d) * RAD;
    return norm360(L + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + 0.658 * Math.sin(2 * D));
  }
  function signOfLon(l) {
    /* 0 gradi = Ariete */
    return SIGNS[Math.floor(norm360(l) / 30) % 12];
  }
  var SYN = 29.530588853,
    NEW0 = Date.UTC(2000, 0, 6, 18, 14);
  function moonAge(t) {
    var a = ((t - NEW0) / 864e5) % SYN;
    return a < 0 ? a + SYN : a;
  }
  var PHASES = [
    ["Luna nuova", "nuova"],
    ["Falce crescente", "falce"],
    ["Primo quarto", "quarto1"],
    ["Gibbosa crescente", "gibbosa"],
    ["Luna piena", "piena"],
    ["Gibbosa calante", "gibbosa2"],
    ["Ultimo quarto", "quarto2"],
    ["Falce calante", "falce2"],
  ];
  function moonPhase(t) {
    var a = moonAge(t),
      i = Math.floor(((a / SYN) * 8 + 0.5)) % 8,
      illum = (1 - Math.cos((2 * Math.PI * a) / SYN)) / 2;
    return { age: a, i: i, n: PHASES[i][0], k: PHASES[i][1], illum: illum, waxing: a < SYN / 2 };
  }
  function nextFull(t) {
    var a = moonAge(t),
      d = SYN / 2 - a;
    if (d < 0.5) d += SYN;
    return new Date(t + d * 864e5);
  }
  function nextNew(t) {
    var a = moonAge(t),
      d = SYN - a;
    if (d < 0.5) d += SYN;
    return new Date(t + d * 864e5);
  }
  /* equinozi e solstizi (date approssimate al giorno) */
  var TURNS = [
    [3, 20, "Equinozio di primavera", "La Notte dell’Equilibrio: luce e buio pari, i giuramenti fatti oggi non si sciolgono."],
    [6, 21, "Solstizio d’estate", "La Festa del Sole Alto: il giorno più lungo, la magia del Fuoco al suo culmine."],
    [9, 22, "Equinozio d’autunno", "Il Risveglio: la notte in cui i nuovi Fae ricevono la loro magia."],
    [12, 21, "Solstizio d’inverno", "La Notte Più Lunga: le stelle sono più vicine, e così le ombre."],
  ];
  function nextTurn(now) {
    var y = now.getFullYear(),
      best = null;
    for (var k = 0; k < 2; k++)
      TURNS.forEach(function (x) {
        var t = new Date(y + k, x[0] - 1, x[1], 12);
        if (t > now && (!best || t < best.t)) best = { t: t, n: x[2], note: x[3] };
      });
    return best;
  }
  /* il calendario dell'Accademia */
  function term(now) {
    var md = (now.getMonth() + 1) * 100 + now.getDate();
    if (md >= 901 && md < 923) return ["L’arrivo", "Valigie, nuove matricole, Case che si studiano a vicenda. Il Risveglio si avvicina."];
    if (md >= 923 && md < 1101) return ["Il semestre d’autunno", "Le prime lezioni di Magia Cardinale, le prime sfide all’Orbe, i primi Ordini che emergono."];
    if (md >= 1101 && md < 1220) return ["La stagione di Pitball", "Partite il sabato, studio la domenica, rivalità tutta la settimana."];
    if (md >= 1220 || md < 107) return ["La pausa d’inverno", "L’Accademia si svuota: si torna a casa, a Palazzo, o si resta tra i corridoi deserti."];
    if (md >= 107 && md < 320) return ["Il semestre d’inverno", "Neve sulla torre di Aer, vapore da Ignis, esami intermedi e cuori complicati."];
    if (md >= 320 && md < 515) return ["La primavera", "Il Ballo dell’Equinozio, le finali di Pitball, e la Nebula Inquisition che si avvicina."];
    if (md >= 515 && md < 615) return ["La Nebula Inquisition", "Le prove di fine anno: chi non è abbastanza forte lascia l’Accademia. Senza eccezioni."];
    return ["L’estate", "Corsi estivi, viaggi nel Regno Mortale, vacanze a Skybour Bay. Per chi è rimasto."];
  }
  function daysTo(now, m, d) {
    var t = new Date(now.getFullYear(), m - 1, d, 12);
    if (t < now) t.setFullYear(now.getFullYear() + 1);
    return Math.ceil((t - now) / 864e5);
  }
  /* ---------- l'oroscopo del giorno: lo calcola l'Osservatorio, uguale per tutti ---------- */
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var HA = [
    "Le stelle si allineano a tuo favore, ma non per molto:",
    "Oggi Venere ti guarda con un sopracciglio alzato:",
    "Marte attraversa la tua casa delle rivalità:",
    "La Luna è dalla tua parte, il che non significa che lo sia chiunque altro:",
    "Mercurio ti porta notizie che non hai chiesto:",
    "Il Sole illumina un angolo che avresti preferito lasciare in ombra:",
    "Saturno ti ricorda che ogni scorciatoia ha un pedaggio:",
    "Giove allarga le possibilità, e i guai di conseguenza:",
    "Una congiunzione rara accende la tua magia:",
    "Il cielo è limpido, la tua testa meno:",
    "Le costellazioni sussurrano un nome:",
    "Un’ombra passa davanti al tuo segno:",
  ];
  var HB = [
    "un Fae del segno di {S} incrocerà la tua strada",
    "qualcuno all’Orbe ti osserva più del dovuto",
    "una parola detta in fretta avrà un peso enorme",
    "un vecchio rivale ha bisogno di te, e lo odia",
    "il tuo Elemento sarà più forte del solito, e più difficile da tenere",
    "un segreto cerca una via d’uscita",
    "una promessa fatta sotto la luna chiede di essere mantenuta",
    "una lezione noiosa nasconde qualcosa di prezioso",
    "un incontro nel Bosco dei Lamenti cambierà la tua settimana",
    "qualcuno della Casa {H} ti offrirà un’alleanza",
    "il tuo cuore e la tua ambizione vogliono due cose diverse",
    "un oggetto perduto torna da te",
  ];
  var HC = [
    "Non fidarti di chi sorride troppo.",
    "Evita i Laboratori di Marte prima di mezzogiorno.",
    "Indossa qualcosa d’oro: aiuta più di quanto pensi.",
    "Non sfidare nessuno a Pitball, oggi.",
    "Lascia una finestra aperta stanotte.",
    "Rispondi a quel messaggio. Sì, quello.",
    "Bevi acqua, dormi, e non Coercire nessuno.",
    "La risposta è nella Biblioteca di Venere, terzo scaffale.",
    "Dì la verità, una volta. Vedrai le facce.",
    "Il tuo Ordine ha fame: ascoltalo.",
    "Le stelle consigliano prudenza. Le stelle si annoiano facilmente.",
    "Qualcuno sta per innamorarsi: forse non di te.",
  ];
  var COLORI = ["oro antico", "blu notte", "argento", "rosso granata", "verde salvia", "avorio", "lavanda", "nero inchiostro", "rame", "azzurro polvere", "bordeaux", "perla"];
  function horoscope(sign, date) {
    var dt = date || new Date(),
      key = dt.getFullYear() * 10000 + (dt.getMonth() + 1) * 100 + dt.getDate(),
      idx = SIGNS.indexOf(sign);
    var r = rng(key * 31 + (idx + 1) * 7919);
    function pick(a) {
      return a[Math.floor(r() * a.length)];
    }
    var other = SIGNS[(idx + 1 + Math.floor(r() * 11)) % 12],
      house = HOUSES[Math.floor(r() * 4)];
    var good = AZIONI[Math.floor(r() * AZIONI.length)],
      bad = AZIONI[Math.floor(r() * AZIONI.length)];
    if (bad === good) bad = AZIONI[(AZIONI.indexOf(good) + 5) % AZIONI.length];
    var txt = pick(HA) + " " + pick(HB).replace("{S}", other.n).replace("{H}", house.n.replace("Casa ", "")) + ". " + pick(HC);
    return {
      text: txt,
      good: good,
      bad: bad,
      luck: 1 + Math.floor(r() * 5),
      love: 1 + Math.floor(r() * 5),
      power: 1 + Math.floor(r() * 5),
      color: pick(COLORI),
      num: 1 + Math.floor(r() * 22),
      match: other,
    };
  }
  /* compatibilita' tra segni: stesso Elemento, Elementi amici, opposti */
  var FRIEND = { fuoco: "aria", aria: "fuoco", acqua: "terra", terra: "acqua" };
  function bond(a, b) {
    if (!a || !b) return null;
    var ia = SIGNS.indexOf(a),
      ib = SIGNS.indexOf(b),
      dist = Math.min((ia - ib + 12) % 12, (ib - ia + 12) % 12);
    if (a === b) return [4, "Specchio", "Stesso segno: vi capite al volo, e vi irritate per gli stessi motivi."];
    if (dist === 6) return [5, "Opposti", "Segni opposti: è la combinazione delle stelle per i Legami Stellari. Attrazione, scintille, nessuna pace."];
    if (a.el === b.el) return [5, "Stesso Elemento", "Lo stesso fuoco, la stessa acqua: un’intesa che non ha bisogno di parole."];
    if (FRIEND[a.el] === b.el) return [4, "Elementi amici", "Il vento alimenta il fuoco, l’acqua nutre la terra: insieme crescete."];
    if (dist === 3) return [2, "In quadratura", "Le stelle vi mettono in tensione: rivali perfetti, amanti difficili."];
    return [3, "Sguardo di traverso", "Mondi diversi. Può funzionare, se uno dei due impara la lingua dell’altro."];
  }
    /* il sole dell'Accademia: un disco e dodici raggi, piu' lunghi quando si gioca di piu' */
    function sunSvg() {
      var r = "";
      for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; r += '<path style="--i:' + i + '" d="M' + (40 + Math.cos(a) * 17).toFixed(1) + " " + (40 + Math.sin(a) * 17).toFixed(1) + "L" + (40 + Math.cos(a) * (i % 2 ? 27 : 33)).toFixed(1) + " " + (40 + Math.sin(a) * (i % 2 ? 27 : 33)).toFixed(1) + '"/>'; }
      return '<svg viewBox="0 0 80 80" aria-hidden="true"><g class="nx-sun-r">' + r + '</g><circle class="nx-sun-d" cx="40" cy="40" r="12"/><circle class="nx-sun-c" cx="40" cy="40" r="6"/></svg>';
    }
    return {
      EL: EL, EL_ORDER: EL_ORDER, AFFINITA: AFFINITA, OMBRA: OMBRA, SIGNS: SIGNS, HOUSES: HOUSES, MESI: MESI,
      signOfDate: signOfDate, parseBirth: parseBirth, signByText: signByText,
      sunSign: function (t) { return signOfLon(sunLon(t || Date.now())); },
      moonSign: function (t) { return signOfLon(moonLon(t || Date.now())); },
      moonPhase: moonPhase, nextFull: nextFull, nextNew: nextNew, nextTurn: nextTurn, term: term, daysTo: daysTo,
      horoscope: horoscope, bond: bond, sunSvg: sunSvg
    };
  })();
  /* ======================================================================
     IL FIRMAMENTO (/?sol=firmamento): la pagina dell'Osservatorio, rifatta come Oltre la Foschia.
     Il cielo di oggi, i dodici segni con l'oroscopo del giorno, gli Elementi e le Case,
     trova il tuo segno, il Legame delle stelle e la luna dei prossimi trenta giorni.
     ====================================================================== */
  var FIRM_BG = "https://images.unsplash.com/photo-1619551847939-bc263f0ab0aa?w=1900&q=60&auto=format&fit=crop";
  var EL_IMG = { fuoco: ["fuoco", 3], acqua: ["acqua", 3], aria: ["aria", 0], terra: ["terra", 8] };
  function moonSvg(age, cls) {
    var SYN = 29.530588853, f = (age % SYN) / SYN, r = 10, k = Math.cos(2 * Math.PI * f), rx = Math.abs(k) * r, w = f < 0.5 ? 1 : 0;
    var p = "M12 " + (12 - r) + "A" + r + " " + r + " 0 0 " + w + " 12 " + (12 + r) + "A" + rx.toFixed(2) + " " + r + " 0 0 " + (k > 0 ? 1 - w : w) + " 12 " + (12 - r) + "Z";
    return '<svg class="nx-moon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="' + p + '"/></svg>';
  }
  function firmamento() {
    if (!/^(firmamento|astrologia|oroscopo|osservatorio)$/.test(param("sol"))) return false;
    var cont = $(".container");
    if (!cont) return false;
    H.classList.add("um-p-firm");
    var L = LORE, now = new Date(), T = now.getTime();
    var sun = L.sunSign(T), msn = L.moonSign(T), ph = L.moonPhase(T), full = L.nextFull(T), nw = L.nextNew(T), turn = L.nextTurn(now);
    var ELC = function (k) { return (L.EL[k] || {}).c || "#e8b04a"; };
    function sym(s) { return s.sym + "︎"; }
    function dm(a) { return a[1] + " " + L.MESI[a[0] - 1]; }
    function days(t) { var x = Math.ceil((t - now) / 864e5); return x <= 0 ? "stanotte" : x === 1 ? "domani" : "fra " + x + " giorni"; }
    function stars5(v) { var o = ""; for (var i = 1; i <= 5; i++) o += '<i class="' + (i <= v ? "on" : "") + '"></i>'; return '<span class="nx-st5">' + o + "</span>"; }
    var hs = L.horoscope(sun, now);
    var page = el("div", "nx-home nx-firm", "");
    page.id = "um-firm";
    var signIx = L.SIGNS.indexOf(sun);
    var hash = String(location.hash || "").slice(1);
    L.SIGNS.forEach(function (s, i) { if (s.k === hash) signIx = i; });

    var hero = '<section class="nx-hero nx-hero-firm" data-dot="Il Firmamento"><span class="nx-hero-bg" style="background-image:url(\'' + FIRM_BG + '\')"></span>' +
      '<span class="nx-firm-wheel" aria-hidden="true">' + L.SIGNS.map(function (s, i) { return '<b style="--i:' + i + ";--c:" + ELC(s.el) + '">' + sym(s) + "</b>"; }).join("") + "</span>" +
      '<div class="nx-hero-in"><p class="nx-hero-k">L\'Osservatorio · Zodiac Academy</p><h1>Il Firmamento</h1>' +
      '<p class="nx-hero-tag"><b>' + now.getDate() + " " + esc(L.MESI[now.getMonth()]) + ".</b> Il Sole è in " + esc(sun.n) + ", la Luna in " + esc(msn.n) + ". Le stelle non obbligano: inclinano. Qui si legge da che parte.</p>" +
      '<div class="nx-hero-cta"><a class="nx-btn is-main" href="#nx-segni" data-um-go>I dodici segni</a><a class="nx-btn" href="#nx-trova" data-um-go>Trova il tuo segno</a><a class="nx-btn" href="/">Torna all\'Accademia</a></div></div></section>';

    var dash = '<section class="nx-dash" data-dot="Il cielo di oggi"><div class="nx-dash-in">' +
      '<div><p class="nx-k">Il Sole</p><b class="nx-big nx-sg" style="--c:' + ELC(sun.el) + '"><span>' + sym(sun) + "</span>" + esc(sun.n) + '</b><p class="nx-p">' + esc((L.EL[sun.el] || {}).n || "") + " · dal " + esc(dm(sun.from)) + " al " + esc(dm(sun.to)) + "</p></div>" +
      '<div><p class="nx-k">La Luna</p><div class="nx-fire-row">' + moonSvg(ph.age, "is-big") + '<div><b class="nx-big">' + esc(ph.n) + '</b><p class="nx-p">in ' + esc(msn.n) + " · " + Math.round(ph.illum * 100) + "% di luce</p></div></div></div>" +
      '<div><p class="nx-k">Luna piena</p><b class="nx-big">' + full.getDate() + " " + esc(L.MESI[full.getMonth()]) + '</b><p class="nx-p">' + days(full) + ". Per i Lupi, le Sirene e i romantici.</p></div>" +
      '<div><p class="nx-k">Luna nuova</p><b class="nx-big">' + nw.getDate() + " " + esc(L.MESI[nw.getMonth()]) + '</b><p class="nx-p">' + days(nw) + ". La notte dei segreti e delle promesse.</p></div>" +
      '<div><p class="nx-k">' + esc(turn.n) + '</p><b class="nx-big">' + turn.t.getDate() + " " + esc(L.MESI[turn.t.getMonth()]) + '</b><p class="nx-p">' + days(turn.t) + ". " + esc(turn.note) + "</p></div>" +
      '<div class="nx-orc"><p class="nx-k">L\'oroscopo di oggi</p><blockquote>' + esc(hs.text) + "</blockquote><small>" + esc(sun.n) + " · " + now.getDate() + " " + esc(L.MESI[now.getMonth()]) + "</small></div>" +
      "</div></section>";

    /* i dodici segni */
    var tiles = L.SIGNS.map(function (s, i) {
      return '<button type="button" class="nx-zs' + (i === signIx ? " on" : "") + '" data-sg="' + i + '" style="--c:' + ELC(s.el) + '"><span class="nx-zs-n">' + ROMAN[i + 1] + '</span><span class="nx-zs-g">' + sym(s) + "</span><b>" + esc(s.n) + "</b><small>" + esc(dm(s.from)) + " – " + esc(dm(s.to)) + "</small></button>";
    }).join("");
    function detail(i) {
      var s = L.SIGNS[i], e = L.EL[s.el] || {}, h = L.horoscope(s, now), house = L.HOUSES.filter(function (x) { return x.el === s.el; })[0];
      var mates = L.SIGNS.filter(function (x) { return x.el === s.el && x !== s; });
      return '<article class="nx-zd" style="--c:' + ELC(s.el) + '"><header><span class="nx-zd-g">' + sym(s) + '</span><div><p class="nx-k">' + esc(dm(s.from)) + " – " + esc(dm(s.to)) + "</p><h3>" + esc(s.n) + '</h3><p class="nx-zd-m"><span>' + esc(e.n || "") + "</span><span>" + esc(s.ruler) + "</span><span>" + esc(s.mode) + "</span><span>" + esc(s.kw) + "</span></p></div></header>" +
        '<div class="nx-zd-g3"><div><p class="nx-k">La luce</p><p>' + esc(s.light) + '</p></div><div><p class="nx-k">L\'ombra</p><p>' + esc(s.shadow) + '</p></div><div><p class="nx-k">A Solaria</p><p>' + esc(s.sol) + "</p></div></div>" +
        '<div class="nx-zd-today"><div><p class="nx-k">Oggi, per ' + esc(s.n) + "</p><blockquote>" + esc(h.text) + '</blockquote></div><dl><div><dt>Fortuna</dt><dd>' + stars5(h.luck) + "</dd></div><div><dt>Amore</dt><dd>" + stars5(h.love) + "</dd></div><div><dt>Potere</dt><dd>" + stars5(h.power) + "</dd></div>" +
        "<div><dt>Favorevole</dt><dd>" + esc(h.good.n) + "</dd></div><div><dt>Avversa</dt><dd>" + esc(h.bad.n) + "</dd></div><div><dt>Colore</dt><dd>" + esc(h.color) + "</dd></div><div><dt>Numero</dt><dd>" + h.num + "</dd></div><div><dt>Incontro</dt><dd>" + esc(h.match.n) + "</dd></div></dl></div>" +
        '<p class="nx-zd-f"><span><b>Fratelli di Elemento</b>' + mates.map(function (m) { return '<a href="#' + m.k + '" data-sg="' + L.SIGNS.indexOf(m) + '">' + sym(m) + " " + esc(m.n) + "</a>"; }).join("") + "</span>" + (house ? '<span><b>La Casa del segno</b><a href="' + fHref(house.k) + '">' + esc(house.n) + "</a><i>" + esc(house.motto) + "</i></span>" : "") + "</p></article>";
    }
    var segni = '<section class="nx-cat" id="nx-segni" data-dot="I dodici segni">' + chapterOLF("segni", "I dodici segni", "tocca una costellazione per leggerla") +
      '<div class="nx-zgrid">' + tiles + '</div><div class="nx-zdet" data-nx="det">' + detail(signIx) + "</div></section>";

    /* gli Elementi e le Case */
    var els = '<section class="nx-cat" data-dot="Gli Elementi">' + chapterOLF("elementi", "Gli Elementi", "quattro Domini, quattro Case, e le Affinità rare") + '<div class="nx-pcs nx-pcs-4">' +
      L.EL_ORDER.map(function (k, i) {
        var e = L.EL[k], ho = L.HOUSES.filter(function (x) { return x.el === k; })[0], ss = L.SIGNS.filter(function (x) { return x.el === k; }), im = EL_IMG[k] || ["fuoco", 0];
        return '<article class="nx-pc nx-el" style="--c:' + e.c + '"><a class="nx-pc-ph" href="' + (ho ? fHref(ho.k) : "#") + '"><span class="nx-pc-img" style="background-image:url(\'' + esc(foto("el_" + k) || (SET[im[0]] || [])[im[1]] || "") + '\')"></span><span class="nx-pc-n">' + ("0" + (i + 1)).slice(-2) + '</span><span class="nx-el-g">' + esc(e.g || "") + "</span></a>" +
          '<div class="nx-pc-b"><h3>' + esc(e.n) + "</h3><p>" + esc(e.note) + '</p><p class="nx-el-s">' + ss.map(function (x) { return '<a href="#' + x.k + '" data-sg="' + L.SIGNS.indexOf(x) + '">' + sym(x) + " " + esc(x.n) + "</a>"; }).join("") + "</p></div>" +
          (ho ? '<div class="nx-pc-f"><a class="nx-pc-l" href="' + fHref(ho.k) + '"><b>' + esc(ho.n) + "</b><small>" + esc(ho.motto) + "</small></a></div>" : "") + "</article>";
      }).join("") + '</div><div class="nx-aff"><p class="nx-k">Le Affinità</p><div>' + L.AFFINITA.map(function (a) {
        return '<span><b>' + esc(a[0]) + "</b><em>" + a[1].map(function (k) { return '<i style="--c:' + ELC(k) + '">' + esc(L.EL[k].n) + "</i>"; }).join(" + ") + "</em><small>" + esc(a[2]) + "</small></span>";
      }).join("") + '<span class="is-ombra"><b>' + esc(L.OMBRA[0]) + "</b><em>" + esc(L.OMBRA[1]) + "</em><small>" + esc(L.OMBRA[2]) + "</small></span></div></div></section>";

    /* gli strumenti */
    var opts = function (sel) { return L.SIGNS.map(function (s, i) { return '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + sym(s) + " " + esc(s.n) + "</option>"; }).join(""); };
    var tools = '<section class="nx-cat" id="nx-trova" data-dot="Gli strumenti">' + chapterOLF("strumenti", "Gli strumenti dell'Osservatorio", "per chi non sa ancora sotto quale cielo è nato") + '<div class="nx-tools">' +
      '<article class="nx-tool"><p class="nx-k">Trova il tuo segno</p><h3>Quando sei nato?</h3><div class="nx-form"><label><span>Giorno</span><input type="number" min="1" max="31" value="' + now.getDate() + '" data-fi="d"></label><label><span>Mese</span><select data-fi="m">' +
        L.MESI.map(function (m, i) { return '<option value="' + (i + 1) + '"' + (i === now.getMonth() ? " selected" : "") + ">" + esc(m) + "</option>"; }).join("") + '</select></label></div><div class="nx-tool-r" data-fi="out"></div></article>' +
      '<article class="nx-tool"><p class="nx-k">Il Legame delle stelle</p><h3>Due segni, un destino?</h3><div class="nx-form"><label><span>Il tuo segno</span><select data-fi="a">' + opts(signIx) + '</select></label><label><span>Il suo segno</span><select data-fi="b">' + opts((signIx + 6) % 12) + '</select></label></div><div class="nx-tool-r" data-fi="bond"></div></article></div></section>';

    /* la luna dei prossimi trenta giorni */
    var moons = "";
    for (var i = 0; i < 30; i++) {
      var t = T + i * 864e5, p = L.moonPhase(t), dt = new Date(t);
      moons += '<li class="' + (p.k === "piena" ? "is-full" : p.k === "nuova" ? "is-new" : "") + (i === 0 ? " is-today" : "") + '" title="' + esc(p.n) + '">' + moonSvg(p.age) + "<b>" + dt.getDate() + "</b><small>" + esc(["dom", "lun", "mar", "mer", "gio", "ven", "sab"][dt.getDay()]) + "</small></li>";
    }
    var luna2 = '<section class="nx-cat" data-dot="La luna">' + chapterOLF("luna", "La luna dei prossimi trenta giorni", "per i Lupi, le Sirene e i romantici") + '<ol class="nx-moons">' + moons + "</ol></section>";

    page.innerHTML = hero + dash + '<div class="nx-col">' + segni + els + tools + luna2 + "</div>";
    cont.insertBefore(page, cont.firstChild);

    /* i segni: si apre la scheda, l'indirizzo ricorda quale */
    var det = $('[data-nx="det"]', page);
    function open(i, go) {
      det.innerHTML = detail(i);
      $$(".nx-zs", page).forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-sg") === i); });
      try { history.replaceState(null, "", "#" + L.SIGNS[i].k); } catch (e) {}
      if (go) scrollTo({ top: det.getBoundingClientRect().top + scrollY - 120, behavior: "smooth" });
    }
    page.addEventListener("click", function (e) {
      var b = e.target.closest("[data-sg]");
      if (b) { e.preventDefault(); open(+b.getAttribute("data-sg"), !b.classList.contains("nx-zs")); return; }
      var a = e.target.closest("[data-um-go]");
      if (a) { var tg = d.getElementById(a.getAttribute("href").slice(1)); if (tg) { e.preventDefault(); scrollTo({ top: tg.getBoundingClientRect().top + scrollY - 60, behavior: "smooth" }); } }
    });
    var dI = $('[data-fi="d"]', page), mI = $('[data-fi="m"]', page), out = $('[data-fi="out"]', page), aI = $('[data-fi="a"]', page), bI = $('[data-fi="b"]', page), bo = $('[data-fi="bond"]', page);
    function find() {
      var s = L.signOfDate(+mI.value, Math.max(1, Math.min(31, +dI.value || 1))), e = L.EL[s.el] || {};
      out.style.setProperty("--c", ELC(s.el));
      out.innerHTML = '<span class="nx-tool-g">' + sym(s) + "</span><div><b>" + esc(s.n) + "</b><small>" + esc(e.n || "") + " · " + esc(s.ruler) + "</small><p>" + esc(s.light) + '</p><a href="#' + s.k + '" data-sg="' + L.SIGNS.indexOf(s) + '">Leggi la costellazione ' + icon("right") + "</a></div>";
    }
    function bond() {
      var a = L.SIGNS[+aI.value], b = L.SIGNS[+bI.value], r = L.bond(a, b);
      bo.innerHTML = '<p class="nx-bond-s"><span style="--c:' + ELC(a.el) + '">' + sym(a) + '</span><i></i><span style="--c:' + ELC(b.el) + '">' + sym(b) + '</span></p><p class="nx-bond-v"><b>' + esc(r[1]) + "</b>" + stars5(r[0]) + "</p><p>" + esc(r[2]) + "</p>";
    }
    [dI, mI].forEach(function (x) { x.addEventListener("input", find); x.addEventListener("change", find); });
    [aI, bI].forEach(function (x) { x.addEventListener("change", bond); });
    find(); bond();
    rightDots(page);
    fitTitles(page);
    if (hash) setTimeout(function () { var tg = det; if (tg) scrollTo({ top: tg.getBoundingClientRect().top + scrollY - 140 }); }, 60);
    return true;
  }
  /* ======================================================================
     LA PRIMA PAGINA: l'Accademia disegnata con le costellazioni nascoste, la striscia del cielo,
     la bacheca e le ultime giocate, i capitoli (il Cancello, le Effemeridi, l'Accademia, le Case, il Regno, fuori dal cielo),
     le tre tavole in fondo (l'astrolabio, il sole e la luna, lo stemma) e i Sussurri della tagboard
     ====================================================================== */
  function boardData() {
    var F = {};
    $$("ul.board li[id^=f]").forEach(function (li) {
      var id = li.id.slice(1), a = $(".bb h3 a", li), z = $(".zz", li);
      var o = {
        id: id, n: a ? a.textContent.trim() : "", href: "/?f=" + id,
        desc: (($(".bb .desc", li) || {}).textContent || "").trim(),
        topics: num(($(".topics em", li) || {}).textContent), replies: num(($(".replies em", li) || {}).textContent),
        fresh: /(^|\s)on(\s|$)/.test(li.className), last: null
      };
      if (z) {
        var w = $(".where a", z), who = $(".who a", z);
        if (w) o.last = { when: (($(".when", z) || {}).textContent || "").trim(), t: w.textContent.trim(), href: w.getAttribute("href"), who: who ? who.textContent.trim() : "", whoHref: who ? who.getAttribute("href") : "" };
      }
      F[id] = o;
      /* le sottosezioni (lo Schedario): ForumFree le elenca dentro la sezione madre */
      $$("dl.subs dd[id^=f]", li).forEach(function (dd) {
        var sa = $("a", dd), sid = dd.id.slice(1);
        if (!F[sid]) F[sid] = { id: sid, n: sa ? sa.textContent.trim() : "", href: "/?f=" + sid, desc: "", topics: 0, replies: 0, fresh: /(^|\s)on(\s|$)/.test(dd.className), last: null, parent: id };
      });
    });
    return F;
  }
  function statsData() {
    var o = { nums: [], online: [], legend: [] }, b = $("ul.stats li.bottom"), t = $("ul.stats li.top");
    if (b) {
      $$(".zz span", b).forEach(function (s) {
        var B = s.querySelector(":scope > b"), L = s.querySelector(":scope > span");
        if (B && L) o.nums.push([L.textContent.trim().replace(/:$/, ""), B.textContent.trim()]);
      });
      var lr = $(".lastreg dd a, .lastreg a", b);
      if (lr) o.last = { n: lr.textContent.trim(), href: lr.getAttribute("href") };
    }
    if (t) {
      o.online = $$("ol.users li a", t).map(function (a) { return { n: a.textContent.trim(), href: a.getAttribute("href") }; });
      $$("#online_legends > span", t).forEach(function (s) { var B = $("b", s); if (B) o.legend.push([B.textContent.trim(), s.textContent.replace(B.textContent, "").replace(/[,.]/g, "").trim()]); });
    }
    return o;
  }
  function parseWhen(s) {
    s = String(s || "");
    var now = new Date(), hm = s.match(/(\d{1,2}):(\d{2})/) || [], m, x;
    if (/oggi/i.test(s)) { x = new Date(now); x.setHours(+hm[1] || 0, +hm[2] || 0, 0, 0); return x; }
    if (/ieri/i.test(s)) { x = new Date(now); x.setDate(x.getDate() - 1); x.setHours(+hm[1] || 0, +hm[2] || 0, 0, 0); return x; }
    if ((m = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/))) { var y = +m[3]; if (y < 100) y += 2000; return new Date(y, +m[2] - 1, +m[1], +hm[1] || 0, +hm[2] || 0); }
    return new Date(0);
  }
  function short(s) { return String(s || "").replace(/,?\s*\d{1,2}:\d{2}$/, "").replace(/\/20(\d\d)/, "/$1"); }
  /* i testi della prima pagina li scrive lo staff nel riquadro homepage (#um-cfg) */
  function homeCfg() {
    var c = $("#um-cfg"), o = { intro: "", news: [], voci: [], evento: null };
    if (!c) return o;
    var i = $("[data-intro]", c);
    if (i) o.intro = i.innerHTML;
    var an = $("[data-anno]", c);
    if (an && +an.getAttribute("data-anno")) ANNO = +an.getAttribute("data-anno");
    $$("[data-news]", c).forEach(function (n) { o.news.push({ date: n.getAttribute("data-date") || "", title: n.getAttribute("data-title") || "", href: n.getAttribute("data-href") || "", html: n.innerHTML }); });
    $$("[data-voce]", c).forEach(function (n) { o.voci.push({ da: n.getAttribute("data-da") || "", html: n.innerHTML }); });
    var b = $("[data-evento]", c);
    if (b) {
      var parts = b.getAttribute("data-evento").split("|"), dt = new Date(parts[0]);
      if (!isNaN(dt)) o.evento = { d: dt, n: parts[1] || "L'evento", href: parts[2] || "" };
    }
    return o;
  }

  /* ---------- pezzi riutilizzati ---------- */
  function lastLine(l) {
    if (!l) return '<p class="um-last um-last-0">Nessuno ha ancora preso la parola.</p>';
    return '<p class="um-last"><a class="um-last-t" href="' + esc(l.href) + '">' + esc(l.t) + '</a> <span>' + (l.who ? 'di <a href="' + esc(l.whoHref) + '">' + esc(l.who) + "</a> · " : "") + esc(short(l.when)) + "</span></p>";
  }
  function counts(o) { return '<span class="um-cnt"><span><b>' + o.topics + "</b> " + (o.topics === 1 ? "discussione" : "discussioni") + "</span><i>·</i><span><b>" + o.replies + "</b> " + (o.replies === 1 ? "risposta" : "risposte") + "</span></span>"; }
  function clockSVG(v, max, cls) {
    max = max || 12; v = Math.max(0, Math.min(max, v || 0));
    var s = '<svg class="um-clock' + (cls ? " " + cls : "") + '" viewBox="0 0 40 40" aria-hidden="true">', r = 17;
    for (var i = 0; i < max; i++) {
      var a0 = (i / max) * 2 * Math.PI - Math.PI / 2 + 0.05, a1 = ((i + 1) / max) * 2 * Math.PI - Math.PI / 2 - 0.05;
      s += '<path class="' + (i < v ? "on" : "") + '" d="M' + (20 + r * Math.cos(a0)).toFixed(2) + " " + (20 + r * Math.sin(a0)).toFixed(2) + " A" + r + " " + r + " 0 0 1 " + (20 + r * Math.cos(a1)).toFixed(2) + " " + (20 + r * Math.sin(a1)).toFixed(2) + '"/>';
    }
    return s + "</svg>";
  }
  function giorni(n) { return n <= 0 ? "stanotte" : n === 1 ? "domani" : "fra " + n + " giorni"; }
  function hhmm(d) { return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }

  function chapter(n, t, sub, stats) {
    return '<header class="um-ch"><span class="um-ch-n" aria-hidden="true">' + n + '</span><div class="um-ch-t"><h2>' + esc(t) + "</h2>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</div>" +
      (stats ? '<span class="um-ch-s">' + stats + "</span>" : "") + '<i class="um-ch-d"><b></b><b></b><b></b></i></header>';
  }
  function statLine(ids, F) {
    var t = 0, r = 0, n = 0;
    ids.forEach(function (k) { var s = SEC[k], o = s && s.id ? F[s.id] : null; if (o) { n++; t += o.topics; r += o.replies; } });
    return "<b>" + n + "</b> " + (n === 1 ? "sezione" : "sezioni") + " · <b>" + t + "</b> discussioni · <b>" + r + "</b> risposte";
  }
  function lastFoot(o) {
    if (!o || !o.last) return '<span class="um-cd-0">Nessun messaggio, per ora.</span>';
    return '<a class="um-cd-lt" href="' + esc(o.last.href) + '">' + esc(o.last.t) + "</a><span>" + (o.last.who ? esc(o.last.who) + " · " : "") + esc(short(o.last.when)) + "</span>";
  }
  function numOf(ST, re) { var x = ST.nums.filter(function (n) { return re.test(n[0]); })[0]; return x ? x[1] : "0"; }

  /* ---------- le tre tavole in fondo: l'astrolabio, il sole e la luna, lo stemma ---------- */
  var MAPPA = (function () {
    var t = "", k;
    for (k = 0; k < 36; k++) { var a = k * Math.PI / 18; t += "M" + (66 + Math.cos(a) * 40).toFixed(1) + " " + (48 + Math.sin(a) * 40).toFixed(1) + "L" + (66 + Math.cos(a) * (k % 3 ? 37 : 34)).toFixed(1) + " " + (48 + Math.sin(a) * (k % 3 ? 37 : 34)).toFixed(1); }
    return '<svg viewBox="0 0 132 96" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="66" cy="48" r="44" stroke-width="1.1"/><circle cx="66" cy="48" r="40" stroke-width=".6"/><path d="' + t + '" stroke-width=".7"/><circle cx="66" cy="48" r="22" stroke-width=".6" stroke-dasharray="1 2.6"/><ellipse cx="66" cy="54" rx="30" ry="14" stroke-width=".6"/><path d="M22 48h88M66 4v88" stroke-width=".4" stroke-dasharray="1.5 3"/><path d="M48 30l10 6 14-4 10 9 8-2" stroke-width=".8"/></g><g fill="currentColor"><circle cx="48" cy="30" r="1.8"/><circle cx="58" cy="36" r="1.3"/><circle cx="72" cy="32" r="2"/><circle cx="82" cy="41" r="1.4"/><circle cx="90" cy="39" r="1.8"/><path d="M66 41l1.8 5.2 5.2 1.8-5.2 1.8L66 55l-1.8-5.2-5.2-1.8 5.2-1.8Z"/></g></svg>';
  })();
  var LILLA = '<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="46" cy="58" r="22" stroke-width="1.3"/><path d="M46 26v-8M46 98v-8M14 58H6M86 58h-8M23.4 35.4l-5.6-5.6M74.2 86.2l-5.6-5.6M23.4 80.6l-5.6 5.6M74.2 29.8l-5.6 5.6" stroke-width="1.1"/><path d="M98 30a20 20 0 1 0 14 34 16 16 0 0 1-14-34Z" stroke-width="1.2"/></g><g class="um-bloom"><circle cx="46" cy="58" r="9"/></g><g class="um-berry"><circle cx="100" cy="20" r="1.6"/><circle cx="110" cy="28" r="1.2"/><circle cx="92" cy="12" r="1"/></g></svg>';
  var SPADA = '<svg viewBox="0 0 220 16" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M26 8h170" stroke-width="1.2"/><path d="M40 8h150" stroke-width=".5" stroke-dasharray="1 4"/><path d="M200 8l-6-3 1 3-1 3Z" stroke-width="1"/></g><g fill="currentColor"><path d="M14 2l1.6 4.4L20 8l-4.4 1.6L14 14l-1.6-4.4L8 8l4.4-1.6Z"/></g></svg>';
  var STRADE = ["Cielo quieto: le stelle dormono, e anche il Preside.", "Qualche presagio nei fumi dei Laboratori di Marte.", "Luna piena: meglio non uscire dopo il coprifuoco.", "Notte di eclissi: chiudete le finestre e restate nelle Case."];
  /* un muro di icone dentro un'immagine */
  function wall(imgs, n) {
    var a = (imgs || []).slice(0, 1);  /* una sola immagine per sezione */
    return '<span class="um-iw um-iw-' + a.length + '" aria-hidden="true">' + a.map(function (u, i) { return '<i style="--i:' + i + ";background-image:url('" + esc(u) + "')\"></i>"; }).join("") + "</span>";
  }

  /* ---------- come in Oltre la Foschia: testata, striscia, capitoli, mosaici, conti in fondo ---------- */
  var HERO_BG = "https://images.unsplash.com/photo-1619551847939-bc263f0ab0aa?w=1900&q=60&auto=format&fit=crop";
  var HERO_STATUE = "https://images.unsplash.com/photo-1574359587026-daf1bfd26baa?w=1400&q=70&auto=format&fit=crop";
  /* il segno di ogni capitolo: i pianeti, come le aule dell'Accademia */
  /* sette capitoli, sette corpi del cielo; Urano, Marte e Nettuno reggono i capitoli del Firmamento */
  var CH_SIGN = { soglia: "☉", schedario: "☽", accademia: "♃", case: "♄", regno: "♀", mondo: "♁", fuori: "☿", segni: "♅", elementi: "♂", strumenti: "♆", luna: "☽" };
  /* la forma del mosaico, capitolo per capitolo (griglia di 12 colonne, righe da 212px) */
  var MOSAIC = { accademia: ["f6", "s3", "s3", "s3", "s3", "s3", "s3", "s3", "s3"], case: ["t3", "t3", "t3", "t3"], regno: ["f6", "h6", "h6", "s12"], mondo: ["f6", "f6"] };
  var ORACOLI = [
    "Chi siede sul divano rosso non si alza mai da solo.",
    "Quando il globo diventa nero, qualcuno ha mentito due volte.",
    "Il Sole sceglie un erede; la Luna, il suo nemico.",
    "Una Casa vincerà la Coppa. Un'altra lo ricorderà per sempre.",
    "Ciò che il Bosco dei Lamenti prende, lo restituisce cambiato.",
    "Un patto stretto a Tucana vale fino all'alba. Non oltre.",
    "Le stelle non obbligano: inclinano. Ma inclinano forte.",
    "Chi Risveglia il fuoco in inverno brucerà due volte.",
    "Al Palazzo delle Anime, il sorriso più largo nasconde la lama più corta.",
    "La luna piena conta i lupi. Uno manca all'appello.",
    "Un'eclissi cambia le dinastie. La prossima è più vicina di quanto dicono.",
    "Ciò che si perde nel pozzo di Pitball torna a galla in primavera.",
    "Una lettera senza firma arriverà all'Orbe. Non aprirla a colazione.",
    "Il Consiglio Celeste ha quattro voci e un solo silenzio."
  ];
  function chapterOLF(k, t, sub) {
    return '<header class="nx-ch"><span class="nx-cl" aria-hidden="true">' + (CH_SIGN[k] || "✦") + '</span><div class="nx-ct"><h2>' + esc(t) + "</h2>" + (sub ? "<em>" + esc(sub) + "</em>" : "") + "</div>" +
      '<span class="nx-cord" aria-hidden="true"><span class="nx-cord-l"></span><i class="nx-bd b0"></i><i class="nx-bd b1"></i><i class="nx-bd b2"></i><i class="nx-bd b3"></i><i class="nx-bd b4"></i><i class="nx-bd b0"></i><i class="nx-bd b1"></i></span></header>';
  }
  function img1(imgs) { return (imgs && imgs[0]) || ""; }
  function plur(n, a, b) { return n + " " + (n === 1 ? a : b); }
  function shortDate(s) {
    var mi = String(s || "").toLowerCase().match(/(\d{1,2})\s+([a-zà]{3,})/);
    if (mi) { var k = MESI.map(function (x) { return x.slice(0, 3); }).indexOf(mi[2].slice(0, 3)); if (k >= 0) return ("0" + mi[1]).slice(-2) + "." + ("0" + (k + 1)).slice(-2); }
    var m = String(s || "").match(/(\d{1,2})\/(\d{1,2})/); if (m) return ("0" + m[1]).slice(-2) + "." + ("0" + m[2]).slice(-2); if (/oggi/i.test(s)) { var t = new Date(); return ("0" + t.getDate()).slice(-2) + "." + ("0" + (t.getMonth() + 1)).slice(-2); } return short(s); }
  /* le ultime giocate vere: dalle API di ForumFree (forum aperto), altrimenti dall'indice */
  function latestGames(F) {
    var key = "um:latest-g2";
    try { var hit = JSON.parse(sessionStorage.getItem(key) || "null"); if (hit && hit.t > Date.now() - 18e4) return Promise.resolve(hit); } catch (e) {}
    var ids = REGNI.map(function (r) { return SEC[r.k] && SEC[r.k].id; }).filter(Boolean);
    return Promise.all(ids.map(function (f) {
      return fetch("/api.php?f=" + f, { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        return (j.threads || []).map(function (x) { var inf = x.info || {}, l = inf.last || inf.start || {}; return { href: "/?t=" + x.id, t: String(x.title || "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'), who: l.name || "", when: l.date || "", f: f, d: Date.parse(l.date || 0) || 0 }; });
      }).catch(function () { return null; });
    })).then(function (ls) {
      var ok = ls.some(function (x) { return x; }), all = [];
      if (ok) ls.forEach(function (x) { if (x) all = all.concat(x); });
      else Object.keys(F).forEach(function (id) { var o = F[id]; if (o.last && isGame(id)) all.push({ href: o.last.href, t: o.last.t, who: o.last.who, when: o.last.when, f: id, d: +parseWhen(o.last.when) }); });
      all.sort(function (a, b) { return b.d - a.d; });
      var wk = Date.now() - 7 * 864e5, act = all.filter(function (x) { return x.d > wk; }).length;
      /* finche' non si gioca, la colonna mostra le ultime voci del forum: non resta mai vuota */
      var kind = "g";
      if (!all.length) {
        kind = "f";
        Object.keys(F).forEach(function (id) { var o = F[id]; if (o.last) all.push({ href: o.last.href, t: o.last.t, who: o.last.who, when: o.last.when, f: id, d: +parseWhen(o.last.when) }); });
        all.sort(function (a, b) { return b.d - a.d; });
      }
      var res = { t: Date.now(), l: all.slice(0, 6), a: act, k: kind };
      try { sessionStorage.setItem(key, JSON.stringify(res)); } catch (e) {}
      return res;
    });
  }
  function homePage() {
    if (!/(^|\s)board(\s|$)/.test(d.body.id + " " + d.body.className) && !$("ul.board")) return;
    if (location.search && !/^\?(?:$|act=idx|anteprima=[01]$)/.test(location.search)) return;
    var F = boardData(), ST = statsData(), C = homeCfg(), now = new Date();
    H.classList.add("um-p-home");
    var anno = annoDi(), st = stagioneDi(now), moon = luna(now);
    function has(k) { return SEC[k] && SEC[k].id && F[SEC[k].id]; }
    function lore(k) { return SEC[k] && !SEC[k].id && SEC[k].regno && SEC[k].regno.lore; }
    function fOf(k) { var s = SEC[k]; return (s && s.id && F[s.id]) || { id: "", href: fHref("tomo"), topics: 0, replies: 0, last: null, fresh: false, desc: "" }; }
    var home = el("div", "nx-home", "");
    home.id = "um-home";

    /* ---------- la testata: il quadrante dello zodiaco dietro, Apollo a destra ---------- */
    var hero = '<section class="nx-hero" id="um-s0" data-dot="Solaria"><span class="nx-hero-bg" style="background-image:url(\'' + HERO_BG + '\')"></span><span class="nx-hero-statue" style="background-image:url(\'' + HERO_STATUE + '\')"></span>' +
      '<div class="nx-hero-in"><p class="nx-hero-k">Zodiac Academy · Tucana, Regno di Solaria</p><h1>Solaria</h1>' +
      '<p class="nx-hero-tag"><b>' + anno + ".</b> Un regno accanto al nostro: stesso secolo, altre regole. Se le stelle ti hanno portato fin qui, sei uno dei nostri.</p>" +
      '<div class="nx-hero-cta"><a class="nx-btn is-main" href="' + fHref("attesa") + '">Scrivi la carta natale</a><a class="nx-btn" href="' + fHref("tomo") + '" data-um-book="">Il Libro delle Stelle</a><a class="nx-btn" href="/?sol=firmamento">Il Firmamento</a></div></div>' +
      '<a class="nx-scroll" href="#um-s1" data-um-go>Scorri<i></i></a></section>';

    /* ---------- la striscia ---------- */
    var news = C.news.slice(0, 2), online = ST.online.length, seed = seeded(now.toDateString());
    var voci = C.voci.slice(), voce = voci.length ? voci[Math.floor(seed() * voci.length)] : null;
    var doy = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 0)) / 864e5), oi = doy % ORACOLI.length;
    var stag = { inverno: "Inverno", primavera: "Primavera", estate: "Estate", autunno: "Autunno" }[(now.getMonth() === 11 || now.getMonth() < 2) ? "inverno" : now.getMonth() < 5 ? "primavera" : now.getMonth() < 8 ? "estate" : "autunno"];
    var tm = LORE.term(now), lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), mm = ("0" + (now.getMonth() + 1)).slice(-2);
    var dash = '<section class="nx-dash" data-dot="Il cielo di oggi"><div class="nx-dash-in">' +
      '<div class="nx-sun" data-lv="0"><p class="nx-k">Il Sole dell\'Accademia</p><div class="nx-fire-row"><span class="nx-sun-ic">' + LORE.sunSvg() + '</span><div class="nx-fire-v"><b class="nx-fire-h" data-nx="sunh">0<small>°</small></b><span class="nx-fire-a" data-nx="suna">… giocate in settimana</span></div></div><p class="nx-fire-m" data-nx="sunm"><b>Alba</b>Si contano le giocate…</p></div>' +
      '<div><p class="nx-k">Tucana</p><b class="nx-big">' + esc(stag) + '</b><p class="nx-yr"><b>' + now.getFullYear() + "</b> <i>" + esc(MESI[now.getMonth()]) + '</i></p><p class="nx-p">' + esc(tm[1]) + '</p><span class="nx-chip"><b>On-rol:</b> dal 01.' + mm + " al " + lastDay + "." + mm + "</span></div>" +
      '<div class="nx-news"><p class="nx-k">Dalla Bacheca</p>' + (news.length ? news.map(function (n) { return '<a class="nx-nw" href="' + esc(n.href || fHref("bacheca")) + '"><time>' + esc(shortDate(n.date)) + "</time><span>" + esc(n.title) + "</span></a>"; }).join("") : '<p class="nx-empty">Nessun annuncio, per ora.</p>') +
        '<p class="nx-chips"><a class="nx-chip" href="/?sol=firmamento">Il Firmamento</a>' + (voce ? '<span class="nx-chip nx-chip-v" tabindex="0">Si sussurra…<em>' + voce.html + (voce.da ? "<small>" + esc(voce.da) + "</small>" : "") + "</em></span>" : "") + "</p></div>" +
      '<div class="nx-latest"><p class="nx-k">Ultime giocate</p><div class="nx-lts" data-nx="latest"><p class="nx-empty">Un attimo…</p></div></div>' +
      '<div class="nx-now"><p class="nx-k">All\'Accademia adesso</p><p class="nx-nb"><b data-nx="fae">…</b><span>Fae<br>riconosciuti</span></p><p class="nx-nb"><b data-nx="case">…</b><span>Case abitate<br>su quattro</span></p>' +
        '<p class="nx-on"><i class="um-live"></i>' + (online ? ST.online.slice(0, 5).map(function (u) { return '<a href="' + esc(u.href) + '">' + esc(u.n) + "</a>"; }).join(", ") : "nessuno, per ora") + "</p></div>" +
      '<div class="nx-orc"><p class="nx-k">L\'Osservatorio</p><blockquote>' + esc(ORACOLI[oi]) + "</blockquote><small>Profezia n. " + (oi + 1) + " · " + now.getDate() + " " + MESI[now.getMonth()] + "</small></div>" +
      "</div></section>";

    /* ---------- le sezioni ---------- */
    var vis = CATS.map(function (c) { return c.ids.filter(function (k) { return has(k) || lore(k); }); });
    var n = 0, ix = 0, out = "";
    function lastLnk(o) { return o && o.last ? '<a class="nx-pc-l" href="' + esc(o.last.href) + '"><b>' + esc(o.last.t) + "</b><small>" + esc(o.last.who || "") + " · " + esc(shortDate(o.last.when)) + "</small></a>" : '<span class="nx-empty">nessuna discussione, per ora</span>'; }
    /* le schede (il Cancello e Fuori dal Cielo), come le Bacheche di Oltre la Foschia */
    function card(k, i) {
      var s = SEC[k], o = fOf(k);
      return '<article class="nx-pc"><a class="nx-pc-ph" href="' + o.href + '"><span class="nx-pc-img" style="background-image:url(\'' + esc(img1(s.imgs)) + '\')"></span><span class="nx-pc-n">' + ("0" + i).slice(-2) + "</span></a>" +
        '<div class="nx-pc-b"><h3><a href="' + o.href + '">' + esc(s.n) + "</a></h3><p>" + esc(s.s || o.desc) + "</p></div>" +
        '<div class="nx-pc-f"><span class="nx-pc-c"><b>' + o.topics + "</b> " + (o.topics === 1 ? "discussione" : "discussioni") + " <i>/</i> <b>" + o.replies + "</b> " + (o.replies === 1 ? "risposta" : "risposte") + "</span>" + lastLnk(o) + "</div></article>";
    }
    /* i luoghi di gioco, come il Campo di Oltre la Foschia: alla luce del sole, sotto le stelle */
    function tile(k, i, g, catName) {
      var s = SEC[k], o = fOf(k), r = s.regno || {}, lo = r.lore && !s.id, big = g === "f6";
      return '<li class="nx-li nx-g-' + g + '" style="' + (s.col ? "--c:" + s.col : "") + '"><a class="nx-gt' + (big ? " is-big" : "") + '" href="' + o.href + '" data-fx="' + esc(fxOf(r, now)) + '">' +
        '<span class="nx-gt-img" style="background-image:url(\'' + esc(img1(s.imgs)) + '\')"></span><span class="nx-gt-mist"></span>' +
        '<span class="nx-gt-top"><i>' + ("0" + i).slice(-2) + "</i>" + (big ? "<span>" + esc(catName) + "</span>" : "") + "</span>" +
        '<span class="nx-gt-cnt">' + (lo ? "non si gioca" : "<b>" + o.topics + "</b> " + (o.topics === 1 ? "giocata" : "giocate")) + "</span>" +
        '<span class="nx-gt-b"><strong>' + esc(s.n) + '</strong><span class="nx-gt-fog"><em class="nx-gt-m"><i>Alla luce del sole</i>' + esc(r.giorno || s.s) + '</em><em class="nx-gt-t"><i>Sotto le stelle</i>' + esc(r.notte || s.s) + "</em></span>" +
        '<span class="nx-gt-last">' + (o.last ? "<b>" + esc(o.last.t) + "</b> " + esc(o.last.who || "") + " · " + esc(shortDate(o.last.when)) : lo ? "<b>Se ne parla nel Libro delle Stelle</b>" : "nessuna giocata, per ora") + '<span class="nx-arr">' + icon("right") + "</span></span></span></a></li>";
    }
    CATS.forEach(function (c, ci) {
      var ids = vis[ci];
      if (!ids.length) return;
      var head = chapterOLF(c.k, c.n, c.sub);
      if (c.k === "soglia" || c.k === "fuori") {
        out += '<section class="nx-cat nx-cat-' + c.k + '" id="um-s' + (++n) + '" data-dot="' + esc(c.n) + '">' + head + '<div class="nx-pcs nx-pcs-' + Math.min(4, ids.length) + '">' + ids.map(function (k) { return card(k, ++ix); }).join("") + "</div></section>";
      } else if (c.k === "schedario") {
        var lo = has("libro") ? F[SEC.libro.id] : null, WAIT = has("attesa") ? F[SEC.attesa.id].topics : 0;
        out += '<section class="nx-cat nx-cat-sched" id="um-s' + (++n) + '" data-dot="' + esc(c.n) + '">' + head +
          '<div class="um-sch"><div class="um-sch-l"><a class="um-sch-img" href="' + fHref("libro") + '">' + wall(CITY.schedario, 1) + '<b>Il Registro</b><small>Carte natali, volti e legami</small></a>' +
          '<ol class="um-sch-list">' + ids.map(function (k) { var s = SEC[k], o = F[s.id]; return '<li><a href="' + o.href + '"><em>' + ("0" + (++ix)).slice(-2) + "</em><b>" + esc(s.n) + "</b><span>" + (o.topics ? o.topics : "") + "</span>" + icon("right") + "</a></li>"; }).join("") + "</ol>" +
          '<p class="um-k um-sch-how"><b>■</b> Come si entra all\'Accademia</p><ol class="um-steps"><li><b>I</b><span>Prenota un volto<small>nei Prestavolti, prima di tutto il resto</small></span></li><li><b>II</b><span>Scrivi la carta natale<small>in Schede in revisione, dal modello</small></span></li><li><b>III</b><span>Aspetta il segno<small>lo staff la legge e la approva</small></span></li></ol>' +
          (lo ? '<div class="um-sch-last"><p><b>' + lo.topics + "</b> " + (lo.topics === 1 ? "carta natale" : "carte natali") + " <i>/</i> <b>" + lo.replies + "</b> risposte</p>" + lastFoot(lo) + "</div>" : "") + "</div>" +
          '<div class="um-sch-r"><p class="um-k"><b>■</b> Il registro dell\'Accademia</p><h3>Chi brilla a Solaria</h3><p class="um-sch-st" data-um-reg data-wait="' + WAIT + '"><b>' + (lo ? lo.topics : 0) + "</b> carte natali approvate / <b>…</b> città / <b>" + WAIT + "</b> in revisione</p>" +
          '<div class="um-sch-h"><p class="um-k"><b>■</b> I volti</p><span data-um-volti></span></div><div class="um-wall" data-um-wall>' + [0, 1, 2, 3].map(function () { return '<span class="um-face um-face-0"><i></i><b>Il prossimo volto</b><small>scelto dalle stelle</small></span>'; }).join("") + "</div>" +
          '<div class="um-sch-h"><p class="um-k"><b>■</b> Gli Elementi del segno</p></div><div class="um-vie">' + VIE.map(function (v) { return '<span class="um-via" style="--c:' + v.c + '">' + wall(v.imgs, 1) + "<b>" + esc(v.n) + "</b><small>" + esc(v.s) + "</small></span>"; }).join("") + "</div>" +
          '<div class="um-cg">' + PATRIE.slice(0, 8).map(function (p, pi) { return '<span class="um-cgi" data-pk="' + p.k + '" style="--c:' + p.c + '"><b>' + ROMAN[pi + 1] + "</b>" + icon("pin") + "<span>" + esc(p.n) + "</span><i></i></span>"; }).join("") + "</div>" +
          '<p class="um-sch-f"><a href="' + fHref("libro") + '">Tutte le carte natali ' + icon("right") + '</a><a href="' + fHref("ritratti") + '">Prenota un volto ' + icon("right") + "</a></p></div></div></section>";
      } else {
        var shape = MOSAIC[c.k] || ids.map(function () { return "s4"; });
        out += '<section class="nx-cat nx-cat-game nx-cat-' + c.k + '" id="um-s' + (++n) + '" data-dot="' + esc(c.n) + '">' + head + '<ul class="nx-mosaic">' + ids.map(function (k, j) { return tile(k, ++ix, shape[j] || "s4", c.n); }).join("") + "</ul></section>";
      }
    });
    if (!vis[2].length && !vis[3].length && !vis[4].length) out += '<section class="um-closed"><h3>Il cancello è chiuso</h3><p>L\'Accademia si sta preparando. Il cancello si aprirà presto.</p></section>';

    /* ---------- in fondo: l'Accademia stasera (come "il Campo stasera" di Oltre la Foschia) ---------- */
    var EL_C = { Fuoco: "#ff8a4c", Terra: "#8cc070", Aria: "#cfe0f5", Acqua: "#60aaff" };
    var camp = '<section class="nx-camp" id="um-s' + (++n) + '" data-dot="L\'Accademia stasera"><div class="nx-camp-top"><span><b data-nx="fae2">…</b> Fae riconosciuti / <b data-nx="case2">…</b> Case abitate</span>' +
      '<span><i class="nx-lbl">Online:</i>' + (online ? ST.online.slice(0, 5).map(function (u) { return '<a href="' + esc(u.href) + '">' + esc(u.n) + "</a>"; }).join(", ") : "nessuno") + "</span>" +
      '<span><i class="nx-lbl">Ultima giocata:</i><em data-nx="lastwho">…</em></span></div>' +
      '<div class="nx-camp-mid"><div class="nx-me" data-um-new><p class="nx-me-k">Di nuovo all\'Accademia</p><p class="nx-empty">Il prossimo volto è ancora tra le stelle.</p></div>' +
      '<div class="nx-ld"><div class="nx-ld-col"><p class="nx-k">Ultime dall\'Accademia</p><div class="nx-ld-l" data-nx="ldgame"><p class="nx-empty">Un attimo…</p></div></div>' +
      '<div class="nx-ld-col"><p class="nx-k">Ultime dal forum</p><div class="nx-ld-l">' + (function () {
        var off = Object.keys(F).map(function (id) { return F[id]; }).filter(function (o) { return o.last && !isGame(o.id); }).sort(function (a, b) { return parseWhen(b.last.when) - parseWhen(a.last.when); }).slice(0, 5);
        return off.length ? off.map(function (o, i) { var s = secOf(o.id); return '<a class="nx-ld-r" href="' + esc(o.last.href) + '"><i>' + ("0" + (i + 1)).slice(-2) + "</i><span><b>" + esc(o.last.t) + "</b><small><em>" + esc(s ? s.n : o.n) + "</em> · " + esc(o.last.who || "") + " · " + esc(o.last.when) + '</small></span><span class="nx-arr">' + icon("right") + "</span></a>"; }).join("") : '<p class="nx-empty">Ancora nessuna discussione.</p>';
      })() + "</div></div></div></div>" +
      '<div class="nx-gods">' + SEGNI.map(function (x) { return '<a href="/?sol=firmamento#' + x[0] + '" title="' + esc(x[1] + " · " + x[3]) + '" style="--c:' + EL_C[x[3]] + '">' + x[2] + "︎</a>"; }).join("") + "</div></section>";

    home.innerHTML = hero + dash + '<div class="nx-col">' + out + camp + "</div>";
    var cont = $(".container");
    cont.insertBefore(home, cont.firstChild);

    /* gli effetti sui luoghi: si spengono dalla colonna a sinistra */
    $$(".nx-gt[data-fx]", home).forEach(function (t) { var k = t.getAttribute("data-fx"); if (k) fxOn(t, k, t.classList.contains("is-big") ? 0.6 : 0.35); });
    home.addEventListener("click", function (e) {
      var a = e.target.closest("[data-um-go]"); if (!a) return;
      var t = d.getElementById(a.getAttribute("href").slice(1)); if (!t) return;
      e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: "smooth" });
    });
    rightDots(home);
    fitTitles(home);

    /* le ultime giocate e il Sole dell'Accademia */
    latestGames(F).then(function (res) {
      var l = res.l || [], lt = $('[data-nx="latest"]', home), ld = $('[data-nx="ldgame"]', home), lw = $('[data-nx="lastwho"]', home), fo = res.k === "f";
      if (lt && fo) { var lk = lt.parentNode && $(".nx-k", lt.parentNode); if (lk) lk.textContent = "Ultime dal forum"; }
      if (fo) { if (ld) ld.innerHTML = '<p class="nx-empty">Ancora nessuna giocata: <a href="' + fHref("orbe") + '">apri la prima all\'Orbe</a>.</p>'; if (lw) lw.textContent = "nessuna"; l = l.slice(0, 4); }
      if (lt) lt.innerHTML = l.length ? l.slice(0, 4).map(function (x) { return '<a class="nx-lt" href="' + esc(x.href) + '"><b>' + esc(x.t) + "</b><small><i>" + esc(x.who) + "</i> · " + esc(ago(x.d)) + "</small></a>"; }).join("") : '<p class="nx-empty">L\'Accademia è ancora silenziosa: apri tu la prima giocata.</p>';
      if (ld && !fo) ld.innerHTML = l.length ? l.slice(0, 5).map(function (x, i) { var s = secOf(x.f); return '<a class="nx-ld-r" href="' + esc(x.href) + '"><i>' + ("0" + (i + 1)).slice(-2) + "</i><span><b>" + esc(x.t) + "</b><small><em>" + esc(s ? s.n : "") + "</em> · " + esc(x.who) + " · " + esc(ago(x.d)) + '</small></span><span class="nx-arr">' + icon("right") + "</span></a>"; }).join("") : '<p class="nx-empty">Ancora nessuna giocata.</p>';
      if (lw && !fo) lw.textContent = l[0] ? l[0].who : "nessuna";
      var act = res.a || 0, lv = act === 0 ? 0 : act <= 2 ? 1 : act <= 5 ? 2 : 3;
      var moods = [["Eclissi", "L'Accademia dorme. Qualcuno riaccenda il cielo.", "#9a7a3a"], ["Alba", "Qualche voce nei corridoi, il resto dorme.", "#d8a24a"], ["Mezzogiorno", "L'Accademia è sveglia: si studia, si litiga, si gioca.", "#e8b04a"], ["Sole allo zenit", "Il sole è altissimo: l'Accademia è in festa.", "#f6d488"]][lv];
      var box = $(".nx-sun", home);
      if (box) { box.setAttribute("data-lv", lv); box.style.setProperty("--fc", moods[2]); }
      var sh = $('[data-nx="sunh"]', home), sa = $('[data-nx="suna"]', home), sm = $('[data-nx="sunm"]', home);
      if (sh) sh.innerHTML = Math.min(90, 6 + act * 7) + "<small>°</small>";
      if (sa) sa.textContent = act + (act === 1 ? " giocata mossa" : " giocate mosse") + " in settimana";
      if (sm) sm.innerHTML = "<b>" + moods[0] + "</b>" + esc(moods[1]);
    });
    /* quante schede aspettano: la sottosezione si legge a parte */
    if (S.attesa && $("[data-um-reg]", home)) getDoc("/?f=" + S.attesa).then(function (doc) {
      var w = topicRows(doc).length, stt = $("[data-um-reg]", home), li = $('.um-sch-list a[href$="f=' + S.attesa + '"] span', home);
      if (stt) { stt.setAttribute("data-wait", w); var bs = $$("b", stt); if (bs[2]) bs[2].textContent = w; }
      if (li && w) li.textContent = w;
    }).catch(function () {});
    /* il registro: volti, citta', Case abitate e chi e' arrivato per ultimo */
    registry().then(function (reg) {
      var la = $('.um-sch-list a[href$="f=' + S.libro + '"] span', home); if (la && reg.list.length) la.textContent = reg.list.length;
      var cs4 = {};
      reg.list.forEach(function (x) { var t = " " + norm(x.desc + " " + x.title) + " "; ["aer", "ignis", "terra", "aqua"].forEach(function (h) { if (t.indexOf(" " + h + " ") >= 0) cs4[h] = 1; }); });
      var nh = Object.keys(cs4).length;
      [["fae", reg.list.length], ["fae2", reg.list.length], ["case", nh], ["case2", nh]].forEach(function (x) { var e = $('[data-nx="' + x[0] + '"]', home); if (e) e.textContent = x[1]; });
      if (!$("[data-um-wall]", home)) return null;
      var cnt = {};
      reg.list.forEach(function (x) { var t = norm(x.desc + " " + x.title), p = PATRIE.filter(function (k) { return k.re.test(t); })[0]; if (p) cnt[p.k] = (cnt[p.k] || 0) + 1; });
      var abit = Object.keys(cnt).length, stt = $("[data-um-reg]", home);
      if (stt) stt.innerHTML = "<b>" + reg.list.length + "</b> " + (reg.list.length === 1 ? "carta natale approvata" : "carte natali approvate") + " / <b>" + abit + "</b> città / <b>" + (stt.getAttribute("data-wait") || 0) + "</b> in revisione";
      $$(".um-cgi", home).forEach(function (a) { var v = cnt[a.getAttribute("data-pk")]; if (v) { a.classList.add("on"); $("i", a).textContent = v; } });
      var last = reg.list.slice().sort(function (a, b) { return +b.tid - +a.tid; }).slice(0, 4);
      var vv = $("[data-um-volti]", home); if (vv) vv.textContent = reg.list.length + (reg.list.length === 1 ? " volto" : " volti");
      return Promise.all(last.map(function (x) { return sheet(x.tid); })).then(function (cs) {
        var wall2 = $("[data-um-wall]", home), html = cs.map(function (c) {
          if (!c) return "";
          return '<a class="um-face" href="/?t=' + c.tid + '" style="--c:' + charCol(c) + '"><i>' + (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "") + "<em>" + esc(patriaOf(c) ? patriaOf(c).n.charAt(0) : "✦") + "</em></i><b>" + esc(c.nome) + "</b><small>" + esc(c.titolo || profName(c)) + "</small></a>";
        }).join("");
        var k = cs.filter(Boolean).length, c0 = cs.filter(Boolean)[0], nw = $("[data-um-new]", home);
        wall2.innerHTML = html + [0, 1, 2, 3].slice(k).map(function () { return '<span class="um-face um-face-0"><i></i><b>Il prossimo volto</b><small>scelto dalle stelle</small></span>'; }).join("");
        if (nw && c0) nw.innerHTML = '<a class="nx-me-pic" href="/?t=' + c0.tid + '">' + (c0.ritratto ? '<img src="' + esc(c0.ritratto) + '" alt="">' : "") + '</a><div><p class="nx-me-k">Di nuovo all\'Accademia</p><a class="nx-me-n" href="/?t=' + c0.tid + '" style="--c:' + charCol(c0) + '">' + esc(c0.nome) + "</a><small>" + esc(c0.titolo || profName(c0)) + "</small></div>";
      });
    }).catch(function () {});
  }
  /* i titoli dei luoghi non si spezzano a meta' parola: se una parola non ci sta, il titolo si stringe */
  function fitTitles(root) {
    function fit() {
      $$(".nx-gt-b strong, .nx-pc-b h3 a, .nx-dash .nx-big, .nx-dash .nx-fire-h", root).forEach(function (t) {
        t.style.fontSize = "";
        var sz = parseFloat(getComputedStyle(t).fontSize), box = t.closest(".nx-gt-b, .nx-pc-b, .nx-dash-in > div"), cs = box ? getComputedStyle(box) : null;
        var w = box ? box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - (t.querySelector("span") ? t.querySelector("span").offsetWidth + 10 : 0) : 0;
        if (!w) return;
        var words = t.textContent.split(/\s+/), probe = el("span", "", "");
        probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:inherit;letter-spacing:inherit;text-transform:inherit";
        t.appendChild(probe);
        var widest = function () { var m = 0; words.forEach(function (x) { probe.textContent = x; m = Math.max(m, probe.offsetWidth); }); return m; };
        var guard = 0;
        while (widest() > w && sz > 15 && guard++ < 30) { sz -= 1; t.style.fontSize = sz + "px"; }
        probe.remove();
      });
    }
    fit();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(fit);
    var tm = 0;
    W.addEventListener("resize", function () { clearTimeout(tm); tm = setTimeout(fit, 150); });
  }
  function ago(t) {
    if (!t) return "";
    var s = (Date.now() - t) / 1000;
    if (s < 3600) return "da poco";
    if (s < 86400) return Math.floor(s / 3600) + (s < 7200 ? " ora fa" : " ore fa");
    var dd = new Date(t);
    return ("0" + dd.getDate()).slice(-2) + "." + ("0" + (dd.getMonth() + 1)).slice(-2);
  }

  /* i puntini a destra, come in Oltre la Foschia: uno per capitolo, col nome al passaggio */
  function rightDots(home) {
    var parts = $$("[data-dot]", home);
    if (parts.length < 2) return;
    var r = el("nav", "nx-dots", parts.map(function (p, i) { return '<button type="button" data-i="' + i + '"><i></i><span>' + esc(p.getAttribute("data-dot")) + "</span></button>"; }).join(""));
    r.id = "um-dots";
    r.setAttribute("aria-label", "I capitoli della prima pagina");
    d.body.appendChild(r);
    r.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var t = parts[+b.getAttribute("data-i")];
      if (t) scrollTo({ top: t.id === "um-s0" ? 0 : t.getBoundingClientRect().top + scrollY - 60, behavior: "smooth" });
    });
    var links = $$("button", r);
    onScroll(function () {
      var cur = 0;
      parts.forEach(function (p, i) { if (p.getBoundingClientRect().top < innerHeight * .42) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
    });
  }
  /* ======================================================================
     GLI EFFETTI E LA MUSICA DELLE SFERE (colonna di sinistra)
     Gli effetti: le particelle e la nebbia sulle immagini dei luoghi; si spengono e il forum lo ricorda.
     La musica: un'atmosfera generata dal browser (nessun file da scaricare): un accordo lento,
     il vento tra le torri e qualche campanella di stelle. Spenta all'inizio, sempre.
     ====================================================================== */
  function fxState(on) {
    var off;
    if (on === undefined) { try { off = localStorage.getItem("um:nofx") === "1"; } catch (e) { off = false; } }
    else { off = !on; try { localStorage.setItem("um:nofx", off ? "1" : "0"); } catch (e) {} }
    H.classList.toggle("um-nofx", !!off);
    $$("[data-um-fx]").forEach(function (b) { b.classList.toggle("is-off", !!off); var t = off ? "Effetti nelle immagini: spenti" : "Effetti nelle immagini: accesi"; b.setAttribute("data-tip", t); b.setAttribute("aria-label", t); b.setAttribute("aria-pressed", String(!off)); });
  }
  var AU = null;
  function audioState() {
    $$("[data-um-audio]").forEach(function (b) { var on = !!(AU && AU.on); b.classList.toggle("on", on); var t = on ? "Musica delle sfere: accesa" : "Musica delle sfere: spenta"; b.setAttribute("data-tip", t); b.setAttribute("aria-label", t); b.setAttribute("aria-pressed", String(on)); });
  }
  function audioToggle() {
    var Ctx = W.AudioContext || W.webkitAudioContext;
    if (!Ctx) return;
    if (AU && AU.on) {
      AU.on = false;
      AU.master.gain.cancelScheduledValues(AU.ctx.currentTime);
      AU.master.gain.setTargetAtTime(0, AU.ctx.currentTime, 0.6);
      clearTimeout(AU.bell);
      setTimeout(function () { if (AU && !AU.on) AU.ctx.suspend(); }, 2500);
      return audioState();
    }
    if (!AU) {
      var ctx = new Ctx(), master = ctx.createGain(), verb = ctx.createConvolver(), dry = ctx.createGain(), wet = ctx.createGain();
      master.gain.value = 0;
      /* un riverbero fatto in casa: rumore che si spegne piano */
      var len = ctx.sampleRate * 4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var ch = 0; ch < 2; ch++) { var dd = ir.getChannelData(ch); for (var i = 0; i < len; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      verb.buffer = ir;
      dry.gain.value = 0.55; wet.gain.value = 0.7;
      dry.connect(master); verb.connect(wet); wet.connect(master); master.connect(ctx.destination);
      var bus = ctx.createGain(); bus.connect(dry); bus.connect(verb);
      /* l'accordo: re, la, re, fa diesis, la, con un respiro lentissimo */
      [73.42, 110, 146.83, 185, 220].forEach(function (f, j) {
        var o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain(), flt = ctx.createBiquadFilter();
        o.type = j < 2 ? "sine" : "triangle"; o.frequency.value = f; o.detune.value = (j % 2 ? 4 : -4);
        flt.type = "lowpass"; flt.frequency.value = 900;
        g.gain.value = j < 2 ? 0.05 : 0.022;
        lfo.frequency.value = 0.03 + j * 0.013; lg.gain.value = g.gain.value * 0.8;
        lfo.connect(lg); lg.connect(g.gain);
        o.connect(flt); flt.connect(g); g.connect(bus);
        o.start(); lfo.start();
      });
      /* il vento tra le torri */
      var nb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), nd = nb.getChannelData(0), last = 0;
      for (var k = 0; k < nd.length; k++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; nd[k] = last * 3.5; }
      var ns = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = ctx.createGain(), nl = ctx.createOscillator(), nlg = ctx.createGain();
      ns.buffer = nb; ns.loop = true; nf.type = "bandpass"; nf.frequency.value = 420; nf.Q.value = 0.7; ng.gain.value = 0.05;
      nl.frequency.value = 0.07; nlg.gain.value = 220; nl.connect(nlg); nlg.connect(nf.frequency);
      ns.connect(nf); nf.connect(ng); ng.connect(bus); ns.start(); nl.start();
      AU = { ctx: ctx, master: master, bus: bus, on: false, bell: 0 };
    }
    /* le campanelle delle stelle: note della scala, ogni tanto, piano */
    var SCALE = [587.33, 659.25, 739.99, 880, 987.77, 1174.66, 1318.51];
    function bell() {
      if (!AU || !AU.on) return;
      var c = AU.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = SCALE[Math.floor(Math.random() * SCALE.length)];
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      o.connect(g); g.connect(AU.bus); o.start(t); o.stop(t + 3.4);
      AU.bell = setTimeout(bell, 2600 + Math.random() * 5200);
    }
    AU.on = true;
    AU.ctx.resume();
    AU.master.gain.cancelScheduledValues(AU.ctx.currentTime);
    AU.master.gain.setTargetAtTime(0.9, AU.ctx.currentTime, 1.8);
    clearTimeout(AU.bell);
    AU.bell = setTimeout(bell, 1800);
    audioState();
  }
  /* ======================================================================
     LE FINESTRE DELLA BARRA (come in Oltre la Foschia)
     Account, Messenger, Discussioni, Amministrazione, Moderazione e ForumFree si aprono
     in una finestra al centro; le Notifiche di ForumFree prendono lo stesso vestito.
     Ogni finestra ha il suo pianeta: il Sole per te, Mercurio per i messaggi...
     ====================================================================== */
  var PK = {
    account: ["☉", "Il mio account"],
    msg: ["☿", "Messenger"],
    disc: ["♃", "Discussioni"],
    notif: ["☽", "Notifiche"],
    admin: ["♄", "Amministrazione"],
    mod: ["♂", "Moderazione"],
    ff: ["✦", "Utenti e ForumFree"]
  };
  var PI = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    up: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
    out: '<path d="M15 4h4v16h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    talk: '<path d="M4 5h16v11H9l-5 4z"/>',
    fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
    folder: '<path d="M3 6h7l2 2h9v11H3z"/>',
    book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    move: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><path d="M16 4a3.5 3.5 0 0 1 0 7M19 14a5 5 0 0 1 3 5v1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    dot: '<path d="M12 7l5 5-5 5-5-5z"/>'
  };
  var PW = [
    [/esci|logout/, "out"], [/password/, "key"], [/avatar|album|logo|immagin|emotic/, "img"], [/upload/, "up"],
    [/firma|modifica (profilo|titolo|nome)|modifica$/, "edit"], [/profilo|utente|convalida/, "user"],
    [/impostaz|opzion|colori|skin|codice|script|grafica|tabs|men[uù]/, "gear"], [/email|newsletter|messagg|invia|rubrica|messenger/, "mail"],
    [/notific/, "bell"], [/attive|popolari/, "fire"], [/cartell|archivi/, "folder"], [/chiudi|apri discus|blocca/, "lock"],
    [/rilievo|annuncio|importante/, "pin"], [/spost|trasferisc|unisci|dividi/, "move"], [/elimin|cancell|ban\b/, "trash"],
    [/gruppi|staff|utenti|membri|livelli/, "users"], [/cerca|search/, "search"], [/online/, "eye"], [/preferit|top /, "star"],
    [/forumfree|crea il tuo|mobile|app|blog|forum|feed|rss/, "globe"], [/lette|approva/, "check"],
    [/discussion|post|iscrizion|sezion/, "talk"], [/pagine|wiki|guida|aiuto|categorie|regolam|support/, "book"]
  ];
  function pico(label) {
    var f = norm(label), k = "dot";
    for (var i = 0; i < PW.length; i++) if (PW[i][0].test(f)) { k = PW[i][1]; break; }
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + "</svg>";
  }
  function tx(e) { return e ? String(e.textContent || "").replace(/\s+/g, " ").trim() : ""; }

  var POP = null, PLAST = null;
  function closePop() {
    if (!POP) return;
    var p = POP;
    POP = null;
    p.classList.remove("is-open");
    d.body.classList.remove("sl-pop-on");
    setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 220);
    if (PLAST && PLAST.focus) PLAST.focus();
  }
  /* la finestra: intestazione con il pianeta, poi le voci del menu di ForumFree in tessere */
  function openPop(kind, uls, opt) {
    closePop();
    opt = opt || {};
    var info = PK[kind] || ["✦", opt.title || ""];
    var groups = [{ h: "", items: [] }], links = [];
    function add(a, label) {
      links.push(a);
      var hr = a.getAttribute("href") || "#";
      groups[groups.length - 1].items.push('<a class="sl-pop-i" href="' + esc(/^javascript:/i.test(hr) ? "#" : hr) + '"' +
        (a.target ? ' target="' + esc(a.target) + '" rel="noopener"' : "") + ' data-i="' + (links.length - 1) + '"><i>' + pico(label) + "</i><span>" + esc(label) + "</span></a>");
    }
    function walk(u) {
      $$(":scope > li", u).forEach(function (x) {
        var sub = $(":scope > ul", x), a = $(":scope > a", x), label = a ? tx(a) : tx(x);
        if (sub) {
          groups.push({ h: label || "", items: [] });
          $$("a", sub).forEach(function (s) { if (tx(s)) add(s, tx(s)); });
          groups.push({ h: "", items: [] });
          return;
        }
        if (a && label) { add(a, label); return; }
        if (label) groups.push({ h: label, items: [] });
        else if (groups[groups.length - 1].items.length) groups.push({ h: "", items: [] });
      });
    }
    (opt.first || []).forEach(function (f) { add(f[0], f[1]); });
    uls.forEach(function (u) {
      if (u.h) groups.push({ h: u.h, items: [] });
      walk(u.ul || u);
    });
    var h = '<div class="sl-pop-bg" data-x="1"></div><div class="sl-pop-card" role="dialog" aria-modal="true" aria-labelledby="sl-pop-t">' +
      '<span class="sl-pop-ghost" aria-hidden="true">' + info[0] + '</span><i class="sl-pop-rod"></i><header class="sl-pop-h">' +
      (opt.ava ? '<span class="sl-pop-ava"><img src="' + esc(opt.ava) + '" alt=""></span>' : "") +
      '<span class="sl-pop-seal" aria-hidden="true">' + info[0] + '</span><div class="sl-pop-tt"><small>Solaria · ' + esc(info[1]) + '</small><h2 id="sl-pop-t">' + esc(opt.who || info[1]) + "</h2></div>" +
      '<button type="button" class="sl-pop-x" data-x="1" aria-label="Chiudi">×</button></header><div class="sl-pop-body">';
    groups.forEach(function (g) {
      if (!g.items.length) return;
      h += '<section class="sl-pop-g">' + (g.h ? "<h3>" + esc(g.h) + "</h3>" : "") + '<div class="sl-pop-grid">' + g.items.join("") + "</div></section>";
    });
    h += '</div><i class="sl-pop-rod sl-pop-rod-b"></i></div>';
    var p = el("div", "sl-pop sl-pop-" + kind, h);
    d.body.appendChild(p);
    POP = p;
    PLAST = opt.trigger || null;
    d.body.classList.add("sl-pop-on");
    p.addEventListener("click", function (e) {
      if (e.target.closest("[data-x]")) { e.preventDefault(); closePop(); return; }
      var it = e.target.closest(".sl-pop-i");
      if (!it) return;
      var orig = links[+it.getAttribute("data-i")];
      if (!orig) return;
      var hr = orig.getAttribute("href") || "", special = !hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick");
      if (special) {
        e.preventDefault();
        closePop();
        setTimeout(function () { orig.click(); }, 30);
      }
    });
    requestAnimationFrame(function () {
      p.classList.add("is-open");
      var f = $(".sl-pop-i", p);
      if (f) f.focus();
    });
  }
  function kindOf(li) {
    var a = $(":scope > a", li);
    if (!a) return "";
    if (li.classList.contains("um-li-me")) return "account";
    var t = norm((a.getAttribute("title") || "") + " " + tx(a));
    if (/messenger/.test(t)) return "msg";
    if (/amministraz/.test(t)) return "admin";
    if (/moderaz/.test(t)) return "mod";
    if (/discussioni/.test(t)) return "disc";
    return "";
  }
  function barPops() {
    var mw = $(".menuwrap.um-mw");
    if (!mw || mw.getAttribute("data-slpop")) return;
    mw.setAttribute("data-slpop", "1");
    $$(":scope > ul.left > li.menu", mw).forEach(function (li) {
      var kind = kindOf(li), top = $(":scope > a", li), ul = $(":scope > ul", li);
      if (!kind || !top || !ul) return;
      li.classList.add("sl-m", "sl-m-" + kind);
      top.setAttribute("aria-haspopup", "dialog");
      top.setAttribute("data-sl-tip", kind === "account" ? "Il mio account" : PK[kind][1]);
      top.removeAttribute("title");
      top.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var opt = { trigger: top };
        if (kind === "account") {
          var u = me(), av = $(".avatar img", top) || $(".um-me-pic img", top);
          opt.who = u ? u.nick : "";
          opt.ava = av ? av.getAttribute("src") : "";
          if (u) { var pa = d.createElement("a"); pa.setAttribute("href", "/?act=Profile&MID=" + u.id); opt.first = [[pa, "Il mio profilo"]]; }
        }
        if (kind === "msg") { var th = top.getAttribute("href"); if (th && !/^(#|javascript:)/i.test(th)) opt.first = [[top, "Apri il Messenger"]]; }
        openPop(kind, [ul], opt);
      }, true);
    });
    /* Notifiche: il pannello resta quello di ForumFree, con il vestito delle altre finestre */
    $$(":scope > ul.left > li.menu > a", mw).forEach(function (a) {
      if (/notific/i.test(tx(a)) && !a.closest(".um-li-me")) { a.setAttribute("data-sl-tip", "Notifiche"); a.removeAttribute("title"); a.parentNode.classList.add("sl-m-notif"); }
    });
    /* la stella dopo il nome: utenti, staff, ForumFree e aiuto (il menu a destra di ForumFree) */
    var right = $(":scope > ul.right", mw), uls = right ? $$(":scope > li.menu", right).filter(function (li) { return $(":scope > ul", li); }) : [];
    if (uls.length) {
      var star = el("button", "sl-ff", '<svg viewBox="0 0 24 24" aria-hidden="true">' + PI.star + "</svg>");
      star.type = "button";
      star.setAttribute("data-sl-tip", "Utenti e ForumFree");
      star.setAttribute("aria-label", "Utenti e ForumFree");
      var logo = $(".um-logo", mw);
      if (logo) logo.parentNode.insertBefore(star, logo.nextSibling); else mw.appendChild(star);
      star.addEventListener("click", function () {
        var groups = uls.map(function (li) {
          var ul = $(":scope > ul", li), users = !!$('a[href*="act=Members"]', ul);
          var h = li.classList.contains("rss") ? "Feed RSS" : li.classList.contains("help") ? "Aiuto" : users ? "Utenti" : "ForumFree";
          if (users) {
            ul = ul.cloneNode(true);
            ul.insertBefore(el("li", "", '<a href="/?act=Online">Chi \u00e8 online</a>'), ul.firstChild);
          }
          return { h: h, ul: ul, o: users ? 0 : h === "ForumFree" ? 2 : h === "Aiuto" ? 3 : 1 };
        }).sort(function (a, b) { return a.o - b.o; });
        openPop("ff", groups, { trigger: star });
      });
    }
    if (!d.body.getAttribute("data-slpop")) {
      d.body.setAttribute("data-slpop", "1");
      d.addEventListener("keydown", function (e) { if (e.key === "Escape" && POP) closePop(); });
    }
  }

  /* le Notifiche di ForumFree: intestazione con la Luna, schede come le altre finestre */
  function notifDress() {
    function dress(m) {
      var box = $("#notifications-modal", m) || $(".ff-modal", m);
      if (!box || box.getAttribute("data-sl")) return;
      box.setAttribute("data-sl", "1");
      m.classList.add("sl-nf");
      box.insertAdjacentHTML("afterbegin", '<span class="sl-pop-ghost" aria-hidden="true">' + PK.notif[0] + '</span><i class="sl-pop-rod"></i>' +
        '<header class="sl-pop-h sl-nf-h"><span class="sl-pop-seal" aria-hidden="true">' + PK.notif[0] + '</span><div class="sl-pop-tt"><small>Solaria · Le stelle ti cercano</small><h2>Notifiche</h2></div></header>');
      box.insertAdjacentHTML("beforeend", '<i class="sl-pop-rod sl-pop-rod-b"></i>');
    }
    $$(".notifications-modal").forEach(dress);
    if (!W.MutationObserver) return;
    new MutationObserver(function () { $$(".notifications-modal:not(.sl-nf)").forEach(dress); }).observe(d.body, { childList: true });
  }

  /* i suggerimenti al passaggio del mouse: un'etichetta sola, per la colonna e per la barra */
  function tips() {
    var TIP = null;
    function show(t) {
      var s = t.getAttribute("data-tip") || t.getAttribute("data-sl-tip");
      if (!s) return;
      if (!TIP) { TIP = el("div", "sl-tip"); TIP.setAttribute("role", "tooltip"); d.body.appendChild(TIP); }
      TIP.textContent = s;
      TIP.classList.add("is-on");
      var r = t.getBoundingClientRect(), w = TIP.offsetWidth, h = TIP.offsetHeight, x, y;
      if (t.closest("#um-lr")) { x = r.right + 12; y = r.top + r.height / 2 - h / 2; TIP.classList.add("is-side"); }
      else { x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8); y = r.bottom + 10; TIP.classList.remove("is-side"); }
      TIP.style.left = Math.round(x) + "px";
      TIP.style.top = Math.round(y) + "px";
    }
    function hide() { if (TIP) TIP.classList.remove("is-on"); }
    d.addEventListener("mouseover", function (e) {
      var t = e.target.closest ? e.target.closest("#um-lr [data-tip], .menuwrap.um-mw [data-sl-tip], #um-lr [data-sl-tip]") : null;
      if (t) show(t); else hide();
    });
    d.addEventListener("focusin", function (e) { var t = e.target.closest && e.target.closest("#um-lr [data-tip], .menuwrap.um-mw [data-sl-tip]"); if (t) show(t); });
    d.addEventListener("focusout", hide);
    W.addEventListener("scroll", hide, { passive: true });
    d.addEventListener("click", hide, true);
  }

  /* ---------- chi gioca: il personaggio in uso, scelto dal ritratto in alto a sinistra ---------- */
  function pgKey() { var u = me(); return u ? "um:pg:" + u.id : ""; }
  function pgGet() { try { return localStorage.getItem(pgKey()) || ""; } catch (e) { return ""; } }
  function pgSet(t) { try { localStorage.setItem(pgKey(), String(t)); } catch (e) {} }
  var MYC = null;
  function myChars() {
    if (MYC) return MYC;
    var u = me();
    if (!u) return Promise.resolve([]);
    MYC = registry().then(function (reg) {
      var mine = reg.byUser[u.id] || reg.byNick[norm(u.nick)] || [];
      return Promise.all(mine.map(function (x) {
        return sheet(x.tid).then(function (c) { if (c && !c.tid) c.tid = x.tid; return c; }).catch(function () { return null; });
      }));
    }).then(function (l) { return (l || []).filter(Boolean); }).catch(function () { return []; });
    return MYC;
  }
  function pgCurrent(list) {
    var t = pgGet();
    return list.filter(function (c) { return String(c.tid) === t; })[0] || list[0] || null;
  }
  function pgSub(c) { return [c.titolo || c.prof || "", c.patria || c.razza || ""].filter(Boolean).join(" · "); }
  /* il ritratto nella colonna e nella barra prendono il personaggio in uso */
  function paintMe(c) {
    var lr = $("#um-lr"), b = lr && $(".um-lr-me", lr), pic = b && $("i", b), tx2 = $(".menuwrap.um-mw li.um-li-me .um-me-t"), mp = $(".menuwrap.um-mw li.um-li-me .um-me-pic");
    if (!c) return;
    if (b) {
      b.style.setProperty("--vc", charCol(c));
      b.setAttribute("data-tip", "Gioca come: " + c.nome);
      b.setAttribute("aria-label", "Gioca come " + c.nome + ": cambia personaggio");
      if (c.ritratto && pic) pic.innerHTML = '<img src="' + esc(c.ritratto) + '" alt="">';
    }
    if (tx2) { $("small", tx2).textContent = "Gioca come"; $("b", tx2).textContent = c.nome; }
    if (mp && c.ritratto) mp.innerHTML = '<img src="' + esc(c.ritratto) + '" alt="">';
  }
  function toast(h) {
    var t = el("div", "sl-toast", h);
    d.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("is-on"); });
    setTimeout(function () { t.classList.remove("is-on"); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 400); }, 2600);
  }
  var entraBox = null;
  /* "Con chi entri?": si apre solo dal ritratto, mai da solo entrando in una sezione */
  function entra() {
    if (entraBox) return;
    if (!me()) { location.href = "/?act=Login"; return; }
    myChars().then(function (list) {
      if (entraBox) return;
      var cur = pgCurrent(list);
      var cards = list.map(function (c) {
        return '<button type="button" class="sl-en-c' + (cur && cur.tid === c.tid ? " is-on" : "") + '" data-t="' + esc(c.tid) + '" style="--vc:' + esc(charCol(c)) + '">' +
          '<span class="sl-en-pic"' + (c.ritratto ? ' style="background-image:url(\'' + esc(c.ritratto) + '\')"' : "") + ">" + (c.ritratto ? "" : "<b>" + esc(String(c.nome).charAt(0)) + "</b>") + '<i class="sl-en-tag">In gioco</i></span>' +
          '<span class="sl-en-b"><small>' + esc(c.patria || c.razza || "Zodiac Academy") + "</small><b>" + esc(c.nome) + "</b><em>" + esc(pgSub(c) || "carta natale approvata") + "</em></span></button>";
      }).join("");
      cards += '<a class="sl-en-c is-new" href="' + fHref("attesa") + '"><span class="sl-en-pic"><b>+</b></span><span class="sl-en-b"><small>Un posto libero</small><b>Nuova stella</b><em>scrivi la carta natale</em></span></a>';
      entraBox = el("div", "sl-entra", '<div class="sl-en-bg" data-x="1"></div><div class="sl-en-card" role="dialog" aria-modal="true" aria-labelledby="sl-entra-t"><button type="button" class="sl-en-x" data-x="1" aria-label="Chiudi">×</button>' +
        '<header><span class="sl-en-k">Il cancello dell\'Accademia</span><h2 id="sl-entra-t">Con chi entri?</h2>' +
        "<p>Scegli chi gioca: ritratto e carta natale lo seguono in ogni post che scrivi.</p></header>" +
        '<div class="sl-en-l">' + cards + "</div>" +
        "<footer><span>" + list.length + (list.length === 1 ? " personaggio" : " personaggi") + '</span><a href="' + fHref("libro") + '">Il Registro ' + icon("arrow") + "</a></footer></div>");
      d.body.appendChild(entraBox);
      requestAnimationFrame(function () { entraBox.classList.add("is-on"); });
      function close() {
        if (!entraBox) return;
        var b = entraBox;
        entraBox = null;
        b.classList.remove("is-on");
        d.removeEventListener("keydown", onKey);
        setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 350);
      }
      function onKey(e) { if (e.key === "Escape") close(); }
      d.addEventListener("keydown", onKey);
      entraBox.addEventListener("click", function (e) {
        if (e.target.closest("[data-x]")) return close();
        var c = e.target.closest("button.sl-en-c[data-t]");
        if (!c) return;
        $$(".sl-en-c", entraBox).forEach(function (x) { x.classList.remove("is-on"); });
        c.classList.add("is-on", "is-pick");
        pgSet(c.getAttribute("data-t"));
        var pick = list.filter(function (x) { return String(x.tid) === c.getAttribute("data-t"); })[0];
        paintMe(pick);
        setTimeout(function () { close(); if (pick) toast("Ora giochi come <b>" + esc(pick.nome) + "</b>"); }, 520);
      });
    });
  }
  function whoInit() {
    var b = $("#um-lr .um-lr-me");
    if (!b || !me()) return;
    b.addEventListener("click", function (e) { e.preventDefault(); entra(); });
    myChars().then(function (l) { paintMe(pgCurrent(l)); });
  }
  /* nell'anteprima, i link al Messenger (msg.forumfree.it) si portano dietro l'anteprima: la skin nuova li segue */
  function carryPreview() {
    var on = false;
    try { on = !!localStorage.getItem("sol:anteprima"); } catch (e) {}
    if (!on) return;
    $$('a[href*="msg.forumfree.it"]').forEach(function (a) {
      var h = a.getAttribute("href") || "";
      if (/[?&]anteprima=/.test(h) || h.indexOf("#") > -1) return;
      a.setAttribute("href", h + (h.indexOf("?") > -1 ? "&" : "?") + "anteprima=1");
    });
  }
  function popsInit() {
    try { carryPreview(); } catch (e) {}
    try { barPops(); } catch (e) { if (W.console) console.warn("Solaria: finestre", e); }
    try { notifDress(); } catch (e) {}
    try { tips(); } catch (e) {}
    try { whoInit(); } catch (e) {}
    try { cpHead(); } catch (e) {}
  }
  /* ---------- il Messenger e il pannello di controllo: una testata come i capitoli ---------- */
  function cpHead() {
    var cp = $(".container > .cp");
    if (!cp || $(".sl-cp-h")) return;
    var msg = d.body.id === "msg" || /[?&]act=Msg/i.test(location.search);
    var h = msg ? ["☿", "Solaria · La posta delle stelle", "Il Messenger", "I messaggi privati. Li leggono solo i due capi del filo."]
      : ["☉", "Solaria · Il mio account", "Il pannello", "Profilo, avatar, firma e impostazioni: le cose che restano tue."];
    var head = el("header", "sl-cp-h", '<span class="sl-cp-g" aria-hidden="true">' + h[0] + '</span><div><small>' + esc(h[1]) + "</small><h1>" + esc(h[2]) + "</h1><p>" + esc(h[3]) + "</p></div>");
    cp.parentNode.insertBefore(head, cp);
    H.classList.add("sl-cp");
  }
  /* ======================================================================
     LE SEZIONI: la testata di ogni luogo (con il tempo, il pericolo e i mostri) e l'elenco delle giocate
     ====================================================================== */
  function proscenio(id, title, desc, small) {
    var s = secOf(id), r = s ? s.regno : null, cat = s ? CATOF[s.k] : null;
    var img = s ? s.img : CONTINENTE.img, col = s && s.col ? s.col : "";
    title = title || (s ? s.n : "");
    var crumbs = '<p class="um-crumbs"><a href="/">Solaria</a>' + (cat ? "<i>◆</i><span>" + esc(cat.n) + "</span>" : "") + "<i>◆</i><b>" + esc(title) + "</b></p>";
    var info = "", now = new Date(), fx = r ? fxOf(r, now) : "";
    if (r && !small) {
      info = '<section class="um-info" style="--c:' + col + '"><header><b>■ ' + esc(r.n) + '</b><span class="um-k">' + esc(cat ? cat.n : "") + "</span>" + pericolo(r.lv) + "</header>" +
        '<div class="um-info-b"><div class="um-info-x"><p>' + esc(r.terra) + "</p><p>" + esc(r.oggi) + "</p></div>" +
        '<dl><div><dt>Chi comanda</dt><dd>' + esc(r.chi) + "</dd></div><div><dt>Dove</dt><dd>" + esc(r.cap) + "</dd></div>" +
        "<div><dt>Che cosa si teme</dt><dd>" + esc(r.teme) + "</dd></div><div><dt>Luoghi</dt><dd>" + esc(r.luoghi) + "</dd></div></dl></div>" +
        '<footer class="um-info-mo">' + icon("claws") + "<span>Si aggirano</span>" + r.mo.map(function (m) { return '<a href="' + fHref("tomo") + '#c-bestiario" data-um-book="bestiario">' + esc(m) + "</a>"; }).join("") +
        (fx ? '<em class="um-info-wx">' + icon({ rain: "rain", snow: "snow", mist: "fog", dust: "wind", embers: "flame", lights: "star", ash: "flame", sparks: "star" }[fx] || "cloud") + esc(FXN[fx]) + "</em>" : "") + "</footer></section>";
    }
    return '<section class="um-pros' + (small ? " um-pros-s" : "") + (r ? " um-pros-regno" : "") + '"' + (col ? ' style="--c:' + col + '"' : "") + (fx ? ' data-fx="' + fx + '"' : "") + ">" +
      '<div class="um-pros-img" style="--img:url(\'' + img + '\')"></div>' +
      '<div class="um-pros-t">' + crumbs + "<h1>" + esc(title) + "</h1>" +
      ((desc || (s && s.s)) ? '<p class="um-pros-p">' + esc(desc || s.s) + "</p>" : "") +
      (r ? '<p class="um-pros-l">' + esc(r.b) + (fx ? " ◆ " + esc(FXN[fx]) : "") + "</p>" : "") + "</div></section>" + info;
  }
  function forumPage() {
    var fo = $(".forum");
    if (!fo) return;
    var f = param("f"), s = secOf(f);
    H.classList.add("um-p-forum");
    H.setAttribute("data-um-sec", s ? s.k : f);
    if (isGame(f)) H.classList.add("um-game");
    var cont = $(".container"), nav = $(".container > ul.nav");
    var t = $(".mback_center h1, .mtitle h1, .mback .mtitle", fo) || $("h1");
    var title = s ? s.n : t ? t.textContent.trim() : d.title;
    var wrap = el("div", "", proscenio(f, title, "", false)), hero = wrap.firstChild, ref = nav ? nav.nextSibling : cont.firstChild;
    while (wrap.firstChild) cont.insertBefore(wrap.firstChild, ref);
    if (nav) nav.classList.add("um-nav-ff");
    var fx = hero.getAttribute("data-fx");
    if (fx) fxOn(hero, fx, 0.7);
    $$("ol.big_list > li", fo).forEach(function (li, i) {
      var aa = $(".aa", li);
      if (aa) aa.setAttribute("data-n", ROMAN[i + 1] || String(i + 1));
      if (!$(".bb h3 a", li)) li.classList.add("um-li-empty");
    });
    if (f === S.tomo) {
      var bk = el("div", "um-book-inline", "");
      cont.insertBefore(bk, hero.nextSibling);
      renderBook(bk, location.hash.replace(/^#c-/, ""));
      H.classList.add("um-p-book");
    }
    if (f === S.libro) landFilter(fo);
  }
  /* nelle schede approvate: sfoglia per terra d'origine */
  function landFilter(fo) {
    var rows = $$("ol.big_list > li", fo).filter(function (li) { return $(".bb h3 a", li); });
    if (!rows.length) return;
    var cnt = {};
    rows.forEach(function (li) {
      var t = norm((($(".bb .desc", li) || {}).textContent || "") + " " + (($(".bb h3", li) || {}).textContent || ""));
      var p = PATRIE.filter(function (x) { return x.re.test(t); })[0];
      var key = p ? p.k : "altro";
      li.setAttribute("data-c", key);
      if (p) li.style.setProperty("--c", p.c);
      cnt[key] = (cnt[key] || 0) + 1;
    });
    var bar = el("div", "um-filter", '<span class="um-k">Sfoglia per terra</span><button type="button" class="on" data-c="">Tutte <em>' + rows.length + "</em></button>" +
      PATRIE.filter(function (p) { return cnt[p.k]; }).map(function (p) { return '<button type="button" data-c="' + p.k + '" style="--c:' + p.c + '"><i class="um-dot"></i>' + esc(p.n) + " <em>" + cnt[p.k] + "</em></button>"; }).join("") +
      (cnt.altro ? '<button type="button" data-c="altro">Senza patria <em>' + cnt.altro + "</em></button>" : ""));
    fo.parentNode.insertBefore(bar, fo);
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var v = b.getAttribute("data-c");
      $$("button", bar).forEach(function (x) { x.classList.toggle("on", x === b); });
      rows.forEach(function (li) { li.style.display = !v || li.getAttribute("data-c") === v ? "" : "none"; });
    });
  }
  /* ======================================================================
     LO SCHEDARIO: lettura delle schede, registro dei personaggi, la pagina della scheda
     (sistema: The Witcher - Gioco di Ruolo: nove statistiche, abilità, magie, equipaggiamento)
     ====================================================================== */
  var KEYS = {
    "nome": "nome", "nome completo": "nome", "titolo": "titolo", "rango": "titolo", "carica": "titolo", "eta": "eta",
    "razza": "razza", "popolo": "razza", "patria": "patria", "regno": "patria", "origine": "patria", "terra": "patria", "luogo di nascita": "patria",
    "professione": "prof", "mestiere": "prof", "scuola": "scuola",
    "prestavolto": "volto", "volto": "volto", "ritratto": "ritratto", "immagine": "ritratto", "avatar": "ritratto",
    "giocatore": "giocatore", "interpretato da": "giocatore", "citazione": "citazione", "motto": "citazione",
    "statistiche": "stat", "abilita": "abilita", "abilita esclusive": "esclusive", "abilita esclusiva": "esclusive",
    "magie": "magie", "magia": "magie", "segni": "magie", "incantesimi": "magie", "equipaggiamento": "equip", "corone": "corone",
    "ps": "ps", "punti salute": "ps", "res": "res", "resistenza": "res", "vigore": "vig", "rec": "rec", "recupero": "rec",
    "gri": "gri", "grinta": "gri", "corsa": "corsa", "balzo": "balzo", "ingombro": "ing",
    "segno": "segno", "segno zodiacale": "segno", "casa": "casa", "elemento": "elemento", "elementi": "elemento", "ordine": "ordine",
    "aspetto": "aspetto", "aspetto fisico": "aspetto", "carattere": "carattere", "storia": "storia", "legami": "legami", "note": "note"
  };
  var LONG = { aspetto: 1, carattere: 1, storia: 1, legami: 1, note: 1 };
  var TEXTS = [["aspetto", "Aspetto"], ["carattere", "Carattere"], ["storia", "Storia"], ["legami", "Legami"], ["note", "Note"]];
  var STAT_RE = /\b(INT|RIF|DES|FIS|VEL|EMP|MAN|VOL|FOR)\b\s*[:=]?\s*(-?[0-9]{1,2})/gi;

  function postBody(p) { return $("table.color > tbody > tr:last-child > td", p) || $("table.color td", p); }
  function textLines(node) {
    var c = node.cloneNode(true);
    $$(".um-raw", c).forEach(function (r) { r.remove(); });
    $$("img", c).forEach(function (i) { i.replaceWith(" " + (i.getAttribute("src") || "") + " "); });
    $$("a[href]", c).forEach(function (a) { if (/^https?:/.test(a.getAttribute("href")) && /^https?:\/\//.test(a.textContent.trim())) a.replaceWith(a.getAttribute("href")); });
    $$("br", c).forEach(function (b) { b.replaceWith("\n"); });
    $$("p,div,li,tr,h1,h2,h3,h4,blockquote,table", c).forEach(function (e) { e.append("\n"); });
    return c.textContent.split("\n");
  }
  function parseSheet(td, title) {
    var c = { st: {}, text: {} }, cur = null;
    textLines(td).forEach(function (raw) {
      var line = raw.replace(/ /g, " ").trim();
      var m = line.match(/^([^:]{2,32}?)\s*:\s*(.*)$/), key = null;
      if (m && !/https?$/i.test(m[1])) {
        var k = norm(m[1]).replace(/^[\s\-•*]+/, "");
        if (KEYS[k]) key = KEYS[k];
        else if (SK[k]) key = "st:" + k;
      }
      if (key) {
        cur = null;
        var val = m[2].trim();
        if (key.indexOf("st:") === 0) { var n0 = parseInt(val, 10); if (!isNaN(n0)) c.st[key.slice(3)] = n0; return; }
        if (LONG[key]) { cur = key; c.text[key] = val ? [val] : []; return; }
        c[key] = val;
        return;
      }
      if (!cur) return;
      if (!line) { if (c.text[cur].length) c.text[cur].push(""); return; }
      c.text[cur].push(line);
    });
    if (c.ritratto) { var u = c.ritratto.match(/https?:\/\/\S+/); c.ritratto = u ? u[0] : ""; }
    if (!c.nome) c.nome = title || "Senza nome";
    return finish(c);
  }
  /* "Scherma 11, Atletica 10" -> [{n, v, s}] */
  function skillList(t) {
    return String(t || "").split(/\s*[,;|]\s*(?![^()]*\))/).map(function (x) {
      x = x.trim();
      if (!x || /^\(.*\)$/.test(x)) return null;
      var m = x.match(/^(.*?)\s*[:=]?\s*\+?(\d{1,2})\s*$/), name = m ? m[1].trim() : x, a = findAbil(name);
      return { n: a ? a.n : name, v: m ? +m[2] : null, s: a ? a.s : "" };
    }).filter(Boolean);
  }
  function plainList(t) {
    return String(t || "").split(/\s*[,;|]\s*(?![^()]*\))/).map(function (x) { return x.trim(); }).filter(function (x) { return x && !/^(nessun[oa]?|-|—|\(.*\))$/i.test(x); });
  }
  function finish(c) {
    STAT_RE.lastIndex = 0;
    var m, s = String(c.stat || "");
    while ((m = STAT_RE.exec(s))) c.st[m[1].toLowerCase()] = parseInt(m[2], 10);
    c.ab = skillList(c.abilita);
    c.ex = skillList(c.esclusive);
    c.mg = plainList(c.magie);
    c.eq = plainList(c.equip);
    var p = findProf(c.prof);
    c.pk = p ? p.k : "";
    var pa = patriaOf(c);
    c.pa = pa ? pa.k : "";
    c.dv = derivedOf(c);
    return c;
  }
  function patriaOf(c) {
    if (!c) return null;
    if (c.pa && PK[c.pa]) return PK[c.pa];
    var t = norm((c.patria || "") + " " + (c.scuola && /witcher/i.test(c.prof || c.razza || "") ? "" : ""));
    if (!t) return null;
    for (var i = 0; i < PATRIE.length; i++) if (PATRIE[i].re.test(t)) return PATRIE[i];
    return null;
  }
  function profName(c) { var p = PFK[c.pk]; return p ? p.n + (p.k === "witcher" && c.scuola ? " " + c.scuola.replace(/^(scuola\s+)?/i, "") : "") : c.prof || ""; }
  /* i valori derivati: si calcolano dalle statistiche, ma quelli scritti nella scheda vincono */
  function derivedOf(c) {
    var o = c.st || {}, w = function (k) { var n = parseInt(String(c[k] || "").replace(/[^\d-]/g, ""), 10); return isNaN(n) ? null : n; };
    var base = o.fis != null && o.vol != null ? Math.floor((o.fis + o.vol) / 2) : null, p = PFK[c.pk];
    var corsa = o.vel != null ? o.vel * 3 : null;
    return {
      ps: w("ps") != null ? w("ps") : base != null ? base * 5 : null,
      res: w("res") != null ? w("res") : base != null ? base * 5 : null,
      rec: w("rec") != null ? w("rec") : base,
      gri: w("gri") != null ? w("gri") : base,
      corsa: w("corsa") != null ? w("corsa") : corsa,
      balzo: w("balzo") != null ? w("balzo") : corsa != null ? Math.floor(corsa / 5) : null,
      ing: w("ing") != null ? w("ing") : o.fis != null ? o.fis * 10 : null,
      vig: w("vig") != null ? w("vig") : p ? p.vig : null
    };
  }
  function hasStats(c) { return c && c.st && Object.keys(c.st).length > 0; }
  function skillVal(c, name) {
    var a = findAbil(name), list = (c.ab || []).concat(c.ex || []), n = norm(a ? a.n : name);
    for (var i = 0; i < list.length; i++) if (norm(list[i].n) === n) return list[i].v || 0;
    return 0;
  }
  function topicRows(doc) {
    return $$("ol.big_list > li", doc).map(function (li) {
      var a = $(".bb h3 a", li) || $("h3 a", li);
      if (!a) return null;
      var t = param("t", a.getAttribute("href")) || ((li.className.match(/\bt(\d{5,})\b/) || [])[1]);
      var mm = li.className.match(/\bm(\d+)\b/), au = $(".xx a", li);
      return { tid: t, title: a.textContent.trim(), desc: (($(".bb .desc", li) || $(".bb h4", li) || {}).textContent || "").trim(), uid: mm ? mm[1] : "", nick: au ? au.textContent.trim() : "" };
    }).filter(function (x) { return x && x.tid; });
  }
  var regP = null;
  function registry(force) {
    if (!S.libro) return Promise.resolve({ byUser: {}, byNick: {}, list: [] });
    if (!force) { var r = store.get("reg3", 6e5); if (r) return Promise.resolve(r); }
    if (regP && !force) return regP;
    regP = getDoc("/?f=" + S.libro).then(function (doc) {
      var reg = { byUser: {}, byNick: {}, list: [] };
      function add(rows) {
        rows.forEach(function (x) {
          if (reg.list.some(function (y) { return y.tid === x.tid; })) return;
          reg.list.push(x);
          (reg.byUser[x.uid] = reg.byUser[x.uid] || []).push(x);
          (reg.byNick[norm(x.nick)] = reg.byNick[norm(x.nick)] || []).push(x);
        });
      }
      add(topicRows(doc));
      var steps = [];
      $$('a[href*="st="]', doc).forEach(function (a) { var s = +param("st", a.getAttribute("href")); if (s && steps.indexOf(s) < 0) steps.push(s); });
      return Promise.all(steps.slice(0, 8).map(function (s) { return getDoc("/?f=" + S.libro + "&st=" + s).catch(function () { return null; }); }))
        .then(function (docs) { docs.forEach(function (x) { if (x) add(topicRows(x)); }); store.set("reg3", reg); return reg; });
    }).catch(function () { return { byUser: {}, byNick: {}, list: [] }; });
    return regP;
  }
  var shP = {};
  function sheet(tid, force) {
    if (!force) { var s = store.get("s3:" + tid, 6e5); if (s) return Promise.resolve(s); }
    if (shP[tid] && !force) return shP[tid];
    shP[tid] = getDoc("/?t=" + tid).then(function (doc) {
      var p = $("li.post", doc), h1 = $(".mback_center h1", doc) || $(".mtitle h1", doc);
      var c = p ? parseSheet(postBody(p), h1 ? h1.textContent.trim() : "") : finish({ nome: "?", st: {}, text: {} });
      c.tid = tid;
      store.set("s3:" + tid, c);
      return c;
    }).catch(function () { return null; });
    return shP[tid];
  }

  /* ---------- pezzi della scheda ---------- */
  function dots(n, max) {
    var s = "";
    for (var i = 0; i < (max || 4); i++) s += '<i class="' + (i < n ? "on" : "") + '"></i>';
    return '<span class="um-dots" aria-label="' + n + " su " + (max || 4) + '">' + s + "</span>";
  }
  /* ogni riga scritta nella scheda è un paragrafo */
  function paras(lines) {
    return (lines || []).filter(function (l) { return l && l.trim(); }).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  function charCol(c) { var p = patriaOf(c); return p ? p.c : "var(--or)"; }
  function oval(c, cls) {
    var ini = String(c.nome || "?").trim().charAt(0);
    return '<span class="um-oval' + (cls ? " " + cls : "") + (c.ritratto ? "" : " um-oval-0") + '" style="--c:' + charCol(c) + '">' +
      (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<b>" + esc(ini) + "</b>") + "</span>";
  }
  /* le nove statistiche in tessere, con la barra */
  function statGrid(c, mini) {
    return '<div class="um-st' + (mini ? " um-st-s" : "") + '">' + STATS.map(function (s) {
      var v = c.st[s[0]];
      if (v == null) v = "–";
      var w = typeof v === "number" ? Math.max(0, Math.min(10, v)) * 10 : 0;
      return '<span class="um-st-c" title="' + esc(s[2] + " · " + s[3]) + '" style="--w:' + w + '%"><i>' + s[1] + "</i><b>" + v + "</b>" + (mini ? "" : "<small>" + s[2] + "</small>") + "</span>";
    }).join("") + "</div>";
  }
  var DERIV = [["ps", "PS", "Punti Salute"], ["res", "RES", "Resistenza"], ["vig", "VIG", "Vigore"], ["rec", "REC", "Recupero"], ["gri", "GRI", "Grinta"], ["corsa", "COR", "Corsa"], ["balzo", "BAL", "Balzo"], ["ing", "ING", "Ingombro"]];
  function derivRow(c, few) {
    var D = c.dv || {};
    return '<div class="um-dv">' + DERIV.filter(function (x, i) { return D[x[0]] != null && (!few || i < 3); }).map(function (x) {
      return '<span title="' + x[2] + '"><b>' + D[x[0]] + "</b><small>" + (few ? x[1] : x[2]) + "</small></span>";
    }).join("") + "</div>";
  }
  /* la scheda diventa una pagina dello Schedario */
  function goldPage(c, approved, author) {
    var col = charCol(c), pa = patriaOf(c), pf = PFK[c.pk];
    var chips = [["Razza", c.razza], ["Patria", c.patria || (pa ? pa.n : "")], ["Professione", profName(c)], ["Età", c.eta]]
      .filter(function (x) { return x[1] && !/\//.test(x[1]); }).map(function (x) { return "<span><small>" + x[0] + "</small>" + esc(x[1]) + "</span>"; }).join("");
    var groups = STATS.map(function (s) {
      var list = c.ab.filter(function (a) { return a.s === s[0]; });
      if (!list.length) return "";
      return '<div class="um-sk-g"><h5><i>' + s[1] + "</i>" + s[2] + "<b>" + (c.st[s[0]] != null ? c.st[s[0]] : "") + "</b></h5>" + list.map(function (a) {
        var base = c.st[a.s] != null && a.v != null ? c.st[a.s] + a.v : null, info = AK[norm(a.n)];
        return '<div class="um-sk"' + (info ? ' title="' + esc(info.d) + '"' : "") + "><span>" + esc(a.n) + "</span><b>" + (a.v != null ? a.v : "") + "</b>" + (base != null ? "<em>" + base + "</em>" : "") + "</div>";
      }).join("") + "</div>";
    }).join("");
    var other = c.ab.filter(function (a) { return !a.s; });
    if (other.length) groups += '<div class="um-sk-g"><h5><i>—</i>Altre</h5>' + other.map(function (a) { return '<div class="um-sk"><span>' + esc(a.n) + "</span><b>" + (a.v != null ? a.v : "") + "</b></div>"; }).join("") + "</div>";
    var ex = c.ex.length ? '<h3 class="um-gp-k um-gp-k2">Abilità esclusive</h3><div class="um-ex">' + c.ex.map(function (a) { return "<span><b>" + esc(a.n) + "</b>" + (a.v != null ? "<em>" + a.v + "</em>" : "") + "</span>"; }).join("") + "</div>" : "";
    var mg = c.mg.length ? '<h3 class="um-gp-k um-gp-k2">Magie</h3><div class="um-mg">' + c.mg.map(function (x) { return "<span>" + icon("star") + esc(x) + "</span>"; }).join("") + "</div>" : "";
    var eq = c.eq.length ? '<h3 class="um-gp-k um-gp-k2">Equipaggiamento</h3><ul class="um-eq">' + c.eq.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "";
    var texts = TEXTS.filter(function (t) { return c.text[t[0]] && c.text[t[0]].join("").trim(); });
    var tabs = texts.length ? '<section class="um-gp-tx"><nav>' + texts.map(function (t, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-tx="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</nav>" +
      texts.map(function (t, i) { return '<div class="um-gp-tp' + (i ? "" : " on") + '" data-tx="' + t[0] + '">' + paras(c.text[t[0]]) + "</div>"; }).join("") + "</section>" : "";
    return '<article class="um-gp" style="--c:' + col + '">' +
      '<header class="um-gp-h">' + oval(c, "um-oval-xl") +
      '<div class="um-gp-t"><p class="um-k">' + (approved ? "Schede approvate" : "Schede in revisione") + " <i>✦</i> " + esc(pa ? pa.n : c.patria || "Senza patria") + "</p>" +
      "<h2>" + esc(c.nome) + "</h2>" + (c.titolo ? '<p class="um-gp-ti">' + esc(c.titolo) + "</p>" : "") +
      '<div class="um-chips">' + chips + "</div>" +
      (c.citazione ? '<p class="um-gp-q">« ' + esc(c.citazione.replace(/^[«"“]|[»"”]$/g, "")) + " »</p>" : "") +
      (pf ? '<p class="um-gp-v"><b>' + esc(pf.n) + "</b> " + esc(pf.g) + "</p>" : "") + "</div>" +
      (approved ? '<span class="um-wax" title="Approvata dallo staff">' + emblem() + "<small>approvata</small></span>" : '<span class="um-wax um-wax-0" title="In revisione">' + icon("quill") + "<small>in revisione</small></span>") + "</header>" +
      '<div class="um-gp-g"><section class="um-gp-a"><h3 class="um-gp-k">Le statistiche</h3>' + (hasStats(c) ? statGrid(c) + derivRow(c) : '<p class="um-empty">Nessuna statistica indicata.</p>') +
      (c.corone ? '<dl class="um-gp-dl"><div><dt>Corone</dt><dd>' + esc(c.corone) + "</dd></div></dl>" : "") + ex + mg + "</section>" +
      '<section class="um-gp-s"><h3 class="um-gp-k">Abilità <small>valore · base del tiro</small></h3>' + (groups || '<p class="um-empty">Nessuna abilità indicata.</p>') + eq + "</section></div>" + tabs +
      '<footer class="um-gp-f">' + [["Prestavolto", c.volto], ["Giocatore", c.giocatore], ["Scritta da", author]].filter(function (x) { return x[1]; }).map(function (x) { return "<span><small>" + x[0] + "</small>" + esc(x[1]) + "</span>"; }).join("") + "</footer></article>";
  }
  function bindTabs(root) {
    root.addEventListener("click", function (e) {
      var b = e.target.closest(".um-gp-tx nav button");
      if (!b) return;
      var box = b.closest(".um-gp-tx"), k = b.getAttribute("data-tx");
      $$("nav button", box).forEach(function (x) { x.classList.toggle("on", x === b); });
      $$(".um-gp-tp", box).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-tx") === k); });
    });
  }
  /* ======================================================================
     LE GIOCATE: messaggi con il personaggio accanto, il d10 del gioco di ruolo,
     Punti Salute, Resistenza, orologi e la Bisaccia (i tag a portata di clic)
     ====================================================================== */
  function Giocata() { this.pg = {}; this.order = []; this.clocks = {}; }
  Giocata.prototype.get = function (c, key, name) {
    if (!this.pg[key]) {
      var D = c && c.dv ? c.dv : {};
      this.pg[key] = { key: key, c: c, name: name, psMax: D.ps || 0, ps: D.ps || 0, resMax: D.res || 0, res: D.res || 0, ferite: [], known: !!c };
      this.order.push(key);
    }
    return this.pg[key];
  };
  /* il d10: il 10 esplode (si ritira e si somma), l'1 è un fallimento critico (si ritira e si sottrae) */
  function rollD10(rnd) {
    var first = 1 + Math.floor(rnd() * 10), dice = [first], tot = first, kind = "";
    if (first === 10) { kind = "crit"; var x; do { x = 1 + Math.floor(rnd() * 10); dice.push(x); tot += x; } while (x === 10 && dice.length < 6); }
    else if (first === 1) { kind = "fumble"; var y; do { y = 1 + Math.floor(rnd() * 10); dice.push(y); tot -= y; } while (y === 10 && dice.length < 6); tot = Math.max(tot, -10); }
    return { dice: dice, tot: tot, kind: kind };
  }
  function rollN(n, f, rnd) {
    var dice = [], t = 0;
    for (var i = 0; i < n; i++) { var v = 1 + Math.floor(rnd() * f); dice.push(v); t += v; }
    return { dice: dice, tot: t };
  }
  function dieSVG(v, cls) {
    return '<svg class="um-die' + (cls ? " " + cls : "") + '" viewBox="0 0 100 100" aria-label="' + v + '"><path d="M50 4 94 40 80 92H20L6 40Z"/><path class="um-die-l" d="M50 4 30 52 50 66 70 52ZM6 40 30 52M94 40 70 52M50 66v26"/><text x="50" y="58">' + v + "</text></svg>";
  }
  function rollHTML(title, meta, dice, res, note) {
    return '<span class="um-roll um-roll-' + res[0] + '"><span class="um-roll-h"><b>' + esc(title) + "</b>" + (meta ? "<em>" + meta + "</em>" : "") + "</span>" +
      '<span class="um-roll-d">' + dice + "</span>" +
      '<span class="um-roll-o"><strong>' + res[1] + "</strong><small>" + res[2] + "</small>" + (note ? '<small class="um-roll-n">' + note + "</small>" : "") + "</span></span>";
  }
  function clockHTML(name, v, m) {
    return '<span class="um-oro">' + clockSVG(v, m) + '<span><b>' + esc(name) + "</b><small>" + v + "/" + m + (v >= m ? " · è successo" : "") + "</small></span></span>";
  }
  function psBar(p) {
    var pc = p.psMax ? Math.max(0, Math.min(100, Math.round(p.ps / p.psMax * 100))) : 0;
    return '<span class="um-hp' + (pc <= 25 ? " um-hp-low" : "") + '" title="Punti Salute ' + p.ps + "/" + p.psMax + '"><i style="width:' + pc + '%"></i></span>';
  }
  var TAG = /\[(tiro|tira|danni|ps|res|ferita|cura|orologio|fortuna|pg)\b([^\]\n]{0,120})\]/gi;
  function applyTag(kind, args, ctx) {
    var p = ctx.p, c = p.c, tk = String(args || "").replace(/ /g, " ").trim(), m;
    kind = kind.toLowerCase();
    if (kind === "pg") return "";
    /* il vecchio codice [tira 1d10+12 cd 14 Nome] e [tira 3d6+2] */
    if (kind === "tira") {
      var mt = tk.match(/^(\d+)\s*d\s*(\d+)\s*([+-]\s*\d+)?\s*(.*)$/i);
      if (mt && !(+mt[1] === 1 && +mt[2] === 10)) return applyTag("danni", mt[1] + "d" + mt[2] + (mt[3] ? mt[3].replace(/\s/g, "") : ""), ctx);
      var rest = mt ? mt[4] : tk, mc = rest.match(/\bcd\s*(\d+)/i), nm = rest.replace(/\bcd\s*\d+/i, "").trim();
      return applyTag("tiro", (mt && mt[3] ? mt[3].replace(/\s/g, "") + " " : "") + (mc ? "CD " + mc[1] + " " : "") + (findAbil(nm) ? "" : "") + "", { p: { c: null }, g: ctx.g, rnd: ctx.rnd, post: ctx.post, label: nm });
    }
    if (kind === "tiro") {
      var cd = null, mod = 0, words = [];
      tk.split(/\s+/).filter(Boolean).forEach(function (t) {
        var x = norm(t);
        if ((m = t.match(/^cd\s*(\d+)$/i))) cd = +m[1];
        else if (/^cd$/i.test(t)) cd = -1;
        else if (cd === -1 && /^\d+$/.test(t)) cd = +t;
        else if ((m = t.match(/^([+-]\d+)$/))) mod += +m[1];
        else if (x) words.push(t);
      });
      if (cd === -1) cd = null;
      var name = words.join(" "), ab = findAbil(name), st = !ab ? SK[norm(name)] : null, base = 0, meta = [];
      if (ab) {
        var sv = c && c.st[ab.s] != null ? c.st[ab.s] : 0, kv = c ? skillVal(c, ab.n) : 0;
        base = sv + kv;
        meta.push(SK[ab.s][1] + " " + sv + " + " + ab.n + " " + kv);
      } else if (st) {
        base = c && c.st[st[0]] != null ? c.st[st[0]] : 0;
        meta.push(st[2] + " " + base);
      }
      if (mod) meta.push((mod > 0 ? "+" : "") + mod);
      var r = rollD10(ctx.rnd), total = base + mod + r.tot;
      var dice = r.dice.map(function (v, i) { return dieSVG(v, i === 0 ? (r.kind === "crit" ? "hi" : r.kind === "fumble" ? "lo" : "") : "x"); }).join("") + '<b class="um-roll-t">' + total + "</b>";
      var res;
      if (cd != null) res = total >= cd ? ["ok", "Riuscito", "Totale " + total + " contro CD " + cd + (total - cd >= 7 ? ": un successo pieno." : ".")] : ["ko", "Fallito", "Totale " + total + " contro CD " + cd + "."];
      else res = ["mix", "Totale " + total, "Senza CD: decide chi narra, o il tiro contrario."];
      if (r.kind === "crit") res = [res[0] === "ko" ? "mix" : "crit", res[1] + " · il dado esplode", res[2]];
      if (r.kind === "fumble") res = ["ko", res[1] + " · fallimento critico", res[2] + " L'1 ha tolto " + (1 - r.tot) + "."];
      return rollHTML(ab ? ab.n : st ? st[2] : name || ctx.label || "Tiro", meta.join(" · ") + (cd != null ? " · CD " + cd : ""), dice, res, "");
    }
    if (kind === "danni") {
      m = tk.match(/(\d+)\s*d\s*(\d+)\s*([+-]\s*\d+)?/i);
      var n = m ? Math.min(12, +m[1]) : 1, f = m ? Math.min(20, Math.max(2, +m[2])) : 6, add = m && m[3] ? +m[3].replace(/\s/g, "") : 0;
      var rr = rollN(n, f, ctx.rnd), tot = rr.tot + add;
      return rollHTML("Danni", n + "d" + f + (add ? (add > 0 ? "+" : "") + add : ""), rr.dice.map(function (v) { return '<span class="um-pip">' + v + "</span>"; }).join("") + '<b class="um-roll-t">' + tot + "</b>",
        ["dmg", tot + " danni", "Prima l'armatura, poi i Punti Salute di chi li prende."], "");
    }
    if (kind === "ps" || kind === "ferita" || kind === "cura") {
      m = tk.match(/([+-]?\s*\d+)\s*(.*)$/);
      var dn = m ? +m[1].replace(/\s/g, "") : 0, tx = m ? m[2].trim() : tk;
      if (kind === "ferita") dn = -Math.abs(dn);
      if (kind === "cura") dn = Math.abs(dn);
      p.ps = Math.min(p.psMax || 999, p.ps + dn);
      if (dn < 0) p.ferite.push({ v: -dn, t: tx });
      var low = p.psMax && p.ps <= 0;
      return '<span class="um-chip ' + (dn < 0 ? "um-chip-f" : "um-chip-h") + '">' + icon(dn < 0 ? "drop" : "heart") + (dn < 0 ? "Ferita " + dn : "Cura +" + dn) + (tx ? ": " + esc(tx) : "") +
        (p.psMax ? " <b>PS " + p.ps + "/" + p.psMax + "</b>" : "") + (low ? "<small>A zero Punti Salute si sta morendo: servono cure, subito.</small>" : "") + "</span>";
    }
    if (kind === "res") {
      m = tk.match(/([+-]?\s*\d+)/);
      var rn = m ? +m[1].replace(/\s/g, "") : -1;
      p.res = Math.max(0, Math.min(p.resMax || 999, p.res + rn));
      return '<span class="um-chip um-chip-t">' + icon("bolt") + "Resistenza " + (rn >= 0 ? "+" : "") + rn + (p.resMax ? " <b>" + p.res + "/" + p.resMax + "</b>" : "") + "</span>";
    }
    if (kind === "fortuna") {
      m = tk.match(/(\d+)/);
      return '<span class="um-chip um-chip-s">' + icon("star") + "Spende " + (m ? m[1] : 1) + " Fortuna" + (c && c.st["for"] != null ? " <b>su " + c.st["for"] + "</b>" : "") + "</span>";
    }
    if (kind === "orologio") {
      m = tk.match(/^(.*?)\s*(\d+)\s*\/\s*(\d+)\s*$/);
      if (!m) return '<span class="um-chip">' + icon("clock") + esc(tk) + "</span>";
      var nm = m[1].trim() || "Orologio", v = +m[2], mx = Math.min(12, Math.max(2, +m[3]));
      ctx.g.clocks[nm] = { v: Math.min(v, mx), m: mx };
      return clockHTML(nm, Math.min(v, mx), mx);
    }
    return "";
  }
  function runPost(post, g, live) {
    var c = post.c, key = c ? "s" + c.tid : "n" + norm(post.nick);
    post.p = g.get(c, key, c ? c.nome : post.nick);
    var td = post.td;
    if (!td) return;
    var rnd = seeded("lg" + post.id), ctx = { p: post.p, g: g, rnd: rnd, post: post };
    if (!live) {
      (td.textContent.match(TAG) || []).forEach(function (t) { var mm = t.match(/\[(\w+)\b([^\]]*)\]/); applyTag(mm[1], mm[2], ctx); });
      return;
    }
    var walker = d.createTreeWalker(td, NodeFilter.SHOW_TEXT, null), nodes = [];
    while (walker.nextNode()) if (/\[(tiro|tira|danni|ps|res|ferita|cura|orologio|fortuna|pg)\b/i.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var html = esc(node.nodeValue).replace(TAG, function (all, k, a) { return applyTag(k, a.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'), ctx); });
      var span = el("span", "um-w", html);
      node.parentNode.replaceChild(span, node);
    });
    post.after = { ps: post.p.ps, res: post.p.res };
  }

  /* ---------- i messaggi ---------- */
  function topicSection() {
    var a = $$('ul.nav a[href*="f="]');
    return a.length ? param("f", a[a.length - 1].getAttribute("href")) : "";
  }
  function readPost(li) {
    var nk = $(".nick a", li), m = li.className.match(/box_m(\d+)/), av = $(".details .avatar img", li);
    return {
      li: li, id: (li.id.match(/\d+/) || [""])[0], td: postBody(li), uid: m ? m[1] : "",
      nick: nk ? nk.textContent.trim() : "", userHref: nk ? nk.getAttribute("href") : "",
      avatar: av ? av.getAttribute("src") : "", group: (($(".u_group dd", li) || {}).textContent || "").trim(),
      posts: (($(".u_posts dd", li) || {}).textContent || "").trim(),
      when: (($(".when", li) || {}).textContent || "").replace(/Inviato il/i, "").trim(), tools: $(".mini_buttons.rt", li) || $(".mini_buttons", li)
    };
  }
  /* il messaggio come in Avatar, Excelsior e nelle Cronache: la testata, il personaggio a sinistra, il racconto a destra */
  function cardShell(post, cls, aside, label) {
    var li = post.li, tbl = $(":scope > table", li);
    var head = el("div", "um-ph", '<span class="um-ph-w">' + (label ? label + " <i>✦</i> " : "Inviato il ") + esc(post.when) + "</span>" +
      '<span class="um-ph-r"><span class="um-pc-tools"></span></span>');
    if (post.tools) $(".um-pc-tools", head).appendChild(post.tools);
    li.insertBefore(head, tbl);
    if (aside) { var w = el("aside", "um-pa " + cls, aside); li.insertBefore(w, tbl); }
    li.classList.add("um-post");
    if (!aside) li.classList.add("um-post-wide");
    return head;
  }
  function staffOf(post) { return /amministr|moderat|staff/i.test(post.group || "") ? '<em>' + esc(/moderat/i.test(post.group) ? "Mod" : "Staff") + "</em>" : ""; }
  function accLine(post) {
    return '<a class="um-pa-acc" href="' + esc(post.userHref) + '">' + (post.avatar ? '<img src="' + esc(post.avatar) + '" alt="">' : "") +
      "<span>Interpretato da <b>" + esc(post.nick) + "</b></span>" + staffOf(post) + "</a>";
  }
  function accountCard(post) {
    cardShell(post, "um-pa-acc-only",
      '<a class="um-pa-pic um-pa-sq" href="' + esc(post.userHref) + '">' + (post.avatar ? '<img src="' + esc(post.avatar) + '" alt="" loading="lazy">' : "<b>" + esc(post.nick.charAt(0)) + "</b>") + "</a>" +
      '<div class="um-pa-n"><a href="' + esc(post.userHref) + '">' + esc(post.nick) + "</a><small>" + esc(post.group || "Viandante") + "</small></div>" +
      '<p class="um-pa-m">' + esc(post.posts || "0") + " messaggi" + staffOf(post) + "</p>");
  }
  function slimCard(post, what) {
    cardShell(post, "", "", esc(what || "Scritto da") + ' <a href="' + esc(post.userHref) + '">' + esc(post.nick) + "</a>");
  }
  function gameCard(post, idx, place) {
    var c = post.c, p = post.p, col = c ? charCol(c) : "", pa = c ? patriaOf(c) : null;
    var state = p && p.psMax ? { ps: post.after ? post.after.ps : p.ps, psMax: p.psMax, res: post.after ? post.after.res : p.res, resMax: p.resMax } : null;
    var top = c ? (c.ab || []).filter(function (a) { return a.v != null; }).sort(function (a, b) { return b.v - a.v; }).slice(0, 3) : [];
    var aside = c ?
      '<a class="um-pa-pic" href="/?t=' + c.tid + '">' + (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<b>" + esc(c.nome.charAt(0)) + "</b>") +
        '<span class="um-pa-crest" title="' + esc(pa ? pa.n : "Senza patria") + '">' + (pa ? "<b>" + esc(pa.n.charAt(0)) + "</b>" : emblem()) + "</span></a>" +
      '<div class="um-pa-n"><a href="/?t=' + c.tid + '">' + esc(c.nome) + "</a><small>" + esc([pa ? pa.n : c.patria, profName(c)].filter(Boolean).join(" · ")) + "</small></div>" +
      (c.titolo ? '<p class="um-pa-ti">' + esc(c.titolo) + "</p>" : "") +
      (hasStats(c) ? statGrid(c, true) : "") +
      (state ? '<div class="um-pa-hp"><span>PS</span>' + psBar({ ps: state.ps, psMax: state.psMax }) + "<b>" + state.ps + "/" + state.psMax + "</b></div>" +
        '<div class="um-pa-rs"><span>Resistenza <b>' + state.res + "/" + state.resMax + "</b></span>" + (c.dv && c.dv.vig ? "<span>Vigore <b>" + c.dv.vig + "</b></span>" : "") + "</div>" : "") +
      (top.length ? '<p class="um-pa-ab">' + top.map(function (a) { return "<span>" + esc(a.n) + " <b>" + a.v + "</b></span>"; }).join("") + "</p>" : "") +
      accLine(post)
      :
      '<a class="um-pa-pic" href="' + esc(post.userHref) + '">' + (post.avatar ? '<img src="' + esc(post.avatar) + '" alt="" loading="lazy">' : "<b>" + esc(post.nick.charAt(0)) + "</b>") + "</a>" +
      '<div class="um-pa-n"><a href="' + esc(post.userHref) + '">' + esc(post.nick) + "</a><small>Nessuna scheda approvata</small></div>" + accLine(post);
    cardShell(post, "um-pa-game", aside);
    if (col) post.li.style.setProperty("--c", col);
    var tc = post.td && post.td.closest("table.color");
    if (tc) {
      post.td.classList.add("um-narr");
      tc.parentNode.insertBefore(el("div", "um-pf", '<span class="um-pf-n">N° <b>' + idx + "</b></span><i></i>" + (place ? '<span class="um-pf-l">' + icon("pin") + esc(place) + "</span>" : "")), tc.nextSibling);
    }
  }
  /* le battute tra «caporali» o “virgolette” in chiaro, come nei romanzi */
  function voices(td) {
    if (!td) return;
    var w = d.createTreeWalker(td, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = w.nextNode())) if (/[«“"]/.test(n.nodeValue)) nodes.push(n);
    nodes.forEach(function (t) {
      var par = t.parentNode;
      if (!par || par.closest(".um-roll,.um-chip,.um-oro,a,code,pre,.quote,.code,.um-say")) return;
      var html = esc(t.nodeValue).replace(/(«[^»]{1,900}»|“[^”]{1,900}”|&quot;[^&\n]{1,900}?&quot;)/g, '<span class="um-say">$1</span>');
      if (html.indexOf("um-say") < 0) return;
      var sp = el("span", "", html);
      while (sp.firstChild) par.insertBefore(sp.firstChild, t);
      par.removeChild(t);
    });
  }
  function charOf(post, reg) {
    var list = reg.byUser[post.uid] || reg.byNick[norm(post.nick)] || [];
    var m = ((post.td && post.td.textContent) || "").match(/\[pg\s+([^\]]+)\]/i), pick = null;
    if (m) {
      var n = norm(m[1]);
      pick = list.filter(function (x) { var t = norm(x.title); return t === n || t.indexOf(n) >= 0 || n.indexOf(t) >= 0; })[0] || null;
    }
    if (!pick && list.length) {
      var nn = norm(post.nick);
      pick = list.filter(function (x) { return norm(x.title) === nn; })[0] || list[0];
    }
    return pick ? sheet(pick.tid) : Promise.resolve(null);
  }
  function prevPages(st) {
    var tid = param("t"), steps = $$('a[href*="st="]').map(function (a) { return +param("st", a.getAttribute("href")); }).filter(function (x) { return x > 0; });
    steps.push(st);
    var step = Math.min.apply(null, steps), list = [];
    for (var x = 0; x < st; x += step) list.push(x);
    return Promise.all(list.map(function (s) { return getDoc("/?t=" + tid + "&st=" + s).catch(function () { return null; }); }));
  }
  function statePanel(t, g, info) {
    var list = g.order.map(function (k) { return g.pg[k]; }).filter(function (p) { return p.known; });
    var clocks = Object.keys(g.clocks);
    var facts = [["pin", "Luogo", info.place || "—"], ["calendar", "Iniziata", info.first || "—"], ["feather", "Messaggi", String(info.count || 0)], ["clock", "Ultimo", info.last || "—"]];
    var box = el("section", "um-sum", '<header class="um-sum-h"><span class="um-badge">Riepilogo</span><h3>La scena</h3><small>I Punti Salute partono da quelli della scheda e cambiano con i tag dei messaggi.</small></header>' +
      '<div class="um-sum-f">' + facts.map(function (f) { return "<div>" + icon(f[0]) + "<span>" + f[1] + "</span><b>" + esc(f[2]) + "</b></div>"; }).join("") + "</div>" +
      (list.length ? '<div class="um-sum-who">' + list.map(function (p) {
        var pa = patriaOf(p.c);
        return '<a class="um-sum-p" href="/?t=' + p.c.tid + '" style="--c:' + charCol(p.c) + '"><span class="um-sum-pic">' + (p.c.ritratto ? '<img src="' + esc(p.c.ritratto) + '" alt="" loading="lazy">' : "") + "</span>" +
          '<span class="um-sum-id"><b>' + esc(p.name) + "</b><small>" + esc([pa ? pa.n : "", profName(p.c)].filter(Boolean).join(" · ")) + "</small>" +
          "<em>" + (info.per[p.key] || 0) + " " + ((info.per[p.key] || 0) === 1 ? "messaggio" : "messaggi") + "</em></span>" +
          '<span class="um-sum-st">' + (p.psMax ? "<span>PS " + p.ps + "/" + p.psMax + "</span>" + psBar(p) : "") +
          (p.ferite.length ? "<small>" + p.ferite.length + (p.ferite.length === 1 ? " ferita" : " ferite") + "</small>" : "") + (p.resMax ? "<small>RES " + p.res + "/" + p.resMax + "</small>" : "") + "</span></a>";
      }).join("") + "</div>" : "") +
      (clocks.length ? '<div class="um-sum-c"><span class="um-k">Gli orologi</span>' + clocks.map(function (k) { return clockHTML(k, g.clocks[k].v, g.clocks[k].m); }).join("") + "</div>" : ""));
    var list0 = $("ol.List, ol.list", t), host = list0 ? list0.closest(".skin_tbl") || list0 : null;
    if (host && host.parentNode) host.parentNode.insertBefore(box, host.nextSibling); else t.appendChild(box);
  }
  function topicHead(t, sec) {
    var h1 = $(".mback_center h1", t) || $(".mtitle h1", t);
    var title = h1 ? h1.textContent.trim() : d.title;
    var ds = $(".mback_center .desc, .mtitle .desc, .mback_center h2", t);
    var s = secOf(sec), r = s ? s.regno : null, fx = r ? fxOf(r, new Date()) : "";
    var hd = el("header", "um-th", '<div class="um-th-img" style="--img:url(\'' + (s ? s.img : CONTINENTE.img) + '\')"></div>' +
      '<div class="um-th-t"><p class="um-crumbs"><a href="/">Solaria</a>' + (s ? '<i>◆</i><a href="' + fHref(s.k) + '">' + esc(s.n) + "</a>" : "") + "<i>◆</i><b>" + esc(title) + "</b></p>" +
      "<h1>" + esc(title) + "</h1>" + (ds && ds.textContent.trim() ? "<p>" + esc(ds.textContent.trim()) + "</p>" : "") + (r ? pericolo(r.lv, true) : "") + "</div>");
    if (s && s.col) hd.style.setProperty("--c", s.col);
    t.insertBefore(hd, t.firstChild);
    if (fx) fxOn(hd, fx, 0.5);
  }
  function addCopy(root) {
    $$(".um-pre", root).forEach(function (pre) {
      if (pre.previousElementSibling && pre.previousElementSibling.classList.contains("um-copy")) return;
      var b = el("button", "um-btn um-copy", icon("copy") + " Copia");
      b.type = "button";
      b.onclick = function () {
        var done = function () { b.innerHTML = icon("seal") + " Copiato"; setTimeout(function () { b.innerHTML = icon("copy") + " Copia"; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(done, function () {}); else { var r = d.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); }
      };
      pre.parentNode.insertBefore(b, pre);
    });
  }
  function topicPage() {
    var t = $(".topic");
    if (!t) return;
    var sec = topicSection(), st = +param("st") || 0, s = secOf(sec);
    H.classList.add("um-p-topic");
    H.setAttribute("data-um-sec", s ? s.k : sec);
    topicHead(t, sec);
    var posts = $$("ol.List > li.post, ol.list > li.post", t).map(readPost);
    if ((sec === S.libro || sec === S.attesa) && posts.length) {
      H.classList.add("um-p-sheet");
      posts.forEach(function (p, i) {
        if (i === 0 && st === 0 && p.td) {
          var h1 = $(".mback_center h1", t) || $(".mtitle h1", t);
          var c = parseSheet(p.td, h1 ? h1.textContent.trim() : "");
          c.tid = param("t");
          if (sec === S.libro) store.set("s3:" + c.tid, c);
          var raw = el("div", "um-raw");
          raw.hidden = true;
          while (p.td.firstChild) raw.appendChild(p.td.firstChild);
          p.td.innerHTML = goldPage(c, sec === S.libro, p.nick);
          p.td.appendChild(raw);
          bindTabs(p.td);
          p.li.classList.add("um-post-sheet");
          slimCard(p, sec === S.libro ? "Scheda approvata · scritta da" : "Scheda in revisione · scritta da");
        } else accountCard(p);
      });
      return;
    }
    if (!isGame(sec)) { posts.forEach(accountCard); return; }
    H.classList.add("um-game");
    gameTopic(t, posts, st);
  }
  function gameTopic(t, posts, st) {
    var g = new Giocata(), SEC0 = secOf(topicSection()), INFO = { place: SEC0 ? SEC0.n : "", per: {}, count: posts.length, first: "", last: "" };
    t.classList.add("um-loading");
    registry().then(function (reg) {
      return (st > 0 ? prevPages(st) : Promise.resolve([])).then(function (docs) {
        var older = [];
        docs.forEach(function (doc) { if (doc) $$("li.post", doc).forEach(function (li) { older.push(readPost(li)); }); });
        var everyone = older.concat(posts);
        return Promise.all(everyone.map(function (p) { return charOf(p, reg).then(function (c) { p.c = c; }); })).then(function () {
          older.forEach(function (p) { runPost(p, g, false); });
          var place = SEC0 ? SEC0.n : "";
          posts.forEach(function (p, i) { runPost(p, g, true); voices(p.td); gameCard(p, st + i + 1, place); });
          everyone.forEach(function (p) { if (p.p) INFO.per[p.p.key] = (INFO.per[p.p.key] || 0) + 1; });
          INFO.count = everyone.length;
          INFO.first = everyone.length && st === 0 ? short(everyone[0].when) : older.length ? short(older[0].when) : "";
          INFO.last = everyone.length ? short(everyone[everyone.length - 1].when) : "";
        });
      });
    }).catch(function (e) {
      if (W.console) console.warn("Solaria:", e);
      posts.forEach(function (p) { if (!p.li.classList.contains("um-post")) accountCard(p); });
    }).then(function () {
      t.classList.remove("um-loading");
      statePanel(t, g, INFO);
      ventaglio(g);
    });
  }

  /* ---------- la Bisaccia: i tag a portata di clic sopra la risposta ---------- */
  function insertAt(ta, text) {
    var s = ta.selectionStart != null ? ta.selectionStart : ta.value.length, e = ta.selectionEnd != null ? ta.selectionEnd : s;
    var before = ta.value.slice(0, s), pre = before && !/\s$/.test(before) ? " " : "";
    ta.value = before + pre + text + ta.value.slice(e);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = s + pre.length + text.length;
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  }
  var CDS = { "": "Senza CD", "10": "CD 10 · facile", "14": "CD 14 · impegnativo", "18": "CD 18 · difficile", "22": "CD 22 · quasi impossibile" };
  function ventaglio(g) {
    var ta = $("form[name=REPLIER] textarea[name=Post]") || $("textarea[name=Post]");
    var u = me();
    if (!ta || !u || $(".um-vt")) return;
    var box = el("div", "um-vt", '<header class="um-vt-h">' + icon("bag") + '<b>La Bisaccia</b><small class="um-vt-s">Apro lo Schedario…</small>' +
      '<a href="' + fHref("tomo") + '#c-sistema" data-um-book="sistema">' + icon("book") + " Come si tira</a>" +
      '<button type="button" class="um-vt-t" title="Apri o chiudi">' + icon("down") + '</button></header><div class="um-vt-b"></div>');
    ta.parentNode.insertBefore(box, ta);
    var opt = { cd: "" }, list = [], cur = null;
    var body = $(".um-vt-b", box), sum = $(".um-vt-s", box);
    try { if (localStorage.getItem("um:vt") === "0") box.classList.add("um-vt-closed"); } catch (e) {}
    function seg(k, vals) {
      return '<div class="um-seg" data-k="' + k + '">' + Object.keys(vals).map(function (v) { return '<button type="button" data-v="' + v + '"' + (opt[k] === v ? ' class="on"' : "") + ">" + vals[v] + "</button>"; }).join("") + "</div>";
    }
    function render() {
      var p = g && cur ? g.pg["s" + cur.tid] : null;
      sum.textContent = cur ? cur.nome + (p && p.psMax ? " · PS " + p.ps + "/" + p.psMax : "") : "Nessuna scheda approvata: per tirare scrivi tu il modificatore, per esempio [tiro +6].";
      var extra = [["[danni 2d6]", "Danni 2d6"], ["[ferita 5 descrizione]", "Ferita"], ["[cura 5]", "Cura"], ["[res -5]", "Resistenza -5"], ["[fortuna 1]", "Fortuna"], ["[orologio Nome 0/6]", "Orologio"]];
      if (cur && list.length > 1) extra.push(["[pg " + cur.nome + "]", "Scrive: " + cur.nome.split(" ")[0]]);
      var mine = cur ? (cur.ab || []).concat(cur.ex || []) : [];
      body.innerHTML =
        (list.length > 1 ? '<label class="um-vt-pg">Personaggio <select>' + list.map(function (x, i) { return '<option value="' + i + '"' + (x === cur ? " selected" : "") + ">" + esc(x.nome) + "</option>"; }).join("") + "</select></label>" : "") +
        '<div class="um-vt-o">' + seg("cd", CDS) + "</div>" +
        '<div class="um-vt-cols">' + STATS.filter(function (s) { return s[0] !== "for"; }).map(function (s) {
          var sk = ABIL.filter(function (a) { return a[1] === s[0]; }).map(function (a) {
            var v = cur ? skillVal(cur, a[0]) : 0;
            return { n: a[0], v: v, d: a[2] };
          }).filter(function (a) { return !cur || a.v > 0; });
          return '<div class="um-vt-col"><small class="um-k">' + s[1] + (cur && cur.st[s[0]] != null ? " " + cur.st[s[0]] : "") + "</small>" +
            '<button type="button" data-roll="' + s[1] + '" title="Solo la statistica"><span>' + s[2] + "</span></button>" +
            sk.map(function (a) { return '<button type="button" data-roll="' + esc(a.n) + '" title="' + esc(a.d) + '"><span>' + esc(a.n) + "</span>" + (cur ? "<b>" + a.v + "</b>" : "") + "</button>"; }).join("") + "</div>";
        }).join("") + "</div>" +
        (mine.length ? "" : "") +
        '<div class="um-vt-q">' + extra.map(function (x) { return '<button type="button" data-ins="' + esc(x[0]) + '">' + esc(x[1]) + "</button>"; }).join("") + "</div>";
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      e.preventDefault();
      if (b.classList.contains("um-vt-t")) { box.classList.toggle("um-vt-closed"); try { localStorage.setItem("um:vt", box.classList.contains("um-vt-closed") ? "0" : "1"); } catch (x) {} return; }
      var sg = b.closest(".um-seg");
      if (sg) { opt[sg.getAttribute("data-k")] = b.getAttribute("data-v"); render(); return; }
      if (b.hasAttribute("data-roll")) return insertAt(ta, "[tiro " + b.getAttribute("data-roll") + (opt.cd ? " CD " + opt.cd : "") + "]");
      if (b.hasAttribute("data-ins")) return insertAt(ta, b.getAttribute("data-ins"));
    });
    box.addEventListener("change", function (e) {
      if (e.target.tagName === "SELECT") { cur = list[+e.target.value]; render(); }
    });
    registry().then(function (reg) {
      var mine = reg.byUser[u.id] || reg.byNick[norm(u.nick)] || [];
      return Promise.all(mine.map(function (x) { return sheet(x.tid); }));
    }).then(function (ls) { list = (ls || []).filter(Boolean); cur = pgCurrent(list); render(); })
      .catch(function () { render(); });
  }

  /* ======================================================================
     IL TOMO: il manuale come un libro (testi in content/tomo.md), in una pagina o in una finestra
     ====================================================================== */
  var LIBRO = [{"id": "invito", "num": "I", "t": "Benvenuti nell'Oltre Mondo", "sub": "Che cos'è Solaria, e come si entra", "html": "<blockquote>Le stelle non obbligano. Inclinano.</blockquote><p><b>Solaria</b> è un gioco di ruolo play by forum urban fantasy ispirato a <i>Fate: The Winx Saga</i>, alle <i>Winx</i> e a <i>Zodiac Academy</i>. Si gioca nei nostri anni, tra due mondi: il <b>Primo Mondo</b>, quello degli umani, e l'<b>Oltre Mondo</b>, dove la magia è di casa e il regno più antico porta il nome del Sole.</p><p>Al centro di tutto c'è <b>Alfea</b>, nel Regno di Solaria: qui studiano insieme fate, streghe e specialisti, dentro la Barriera che tiene fuori i Bruciati.</p><h3>Come si entra, in quattro passi</h3><ol><li><b>Leggi le Effemeridi.</b> Questo libro: i due mondi, Alfea, la magia, il sistema.</li><li><b>Prenota un volto</b> nei Prestavolti.</li><li><b>Scrivi la carta natale</b> con il modello e pubblicala in <i>Schede in revisione</i>.</li><li><b>Aspetta l'approvazione.</b> Poi la tua stella può brillare.</li></ol>"}, {"id": "mondi", "num": "II", "t": "I due mondi", "sub": "Il Primo Mondo, l'Oltre Mondo e il Regno di Solaria", "html": "<p>Il <b>Primo Mondo</b> è il nostro: città, telefoni, metropolitane, umani che non sanno niente. L'<b>Oltre Mondo</b> è dall'altra parte: il Regno di <b>Solaria</b>, la città libera di <b>Magix</b>, <b>Eraklyon</b> dei cavalieri e dei draghi, le foreste di <b>Linphea</b> e le rovine di <b>Domino</b>, perduta sotto la neve. Si passa dal <b>Varco</b>, sorvegliato dai Guardiani.</p><p><b>Solaria</b> è governata da diciotto anni dal <b>Consiglio Celeste</b>: quattro Consiglieri, uno per Elemento, e i loro figli, gli <b>Eredi</b>, che studiano ad Alfea. Ora l'erede dei <b>Vega</b>, la vecchia casa reale, è tornato dal Primo Mondo, e il trono non è più vuoto.</p>"}, {"id": "alfea", "num": "III", "t": "Alfea", "sub": "Fate, streghe e specialisti dentro la stessa Barriera", "html": "<ul><li><b>Fate:</b> la magia delle stelle. Il segno di nascita sceglie l'Elemento, Fuoco, Acqua, Terra o Aria; Mente e Luce sono doni rari. Il <b>Risveglio</b> arriva a diciott'anni.</li><li><b>Streghe:</b> la magia della luna, del sangue e delle parole. Alfea le accoglie da tre anni, non senza attriti.</li><li><b>Specialisti:</b> niente magia; lame, nervi e coraggio. Molti vengono dal Primo Mondo.</li></ul><p>Si vive nelle <b>Suite</b>, decise da Alfea. Oltre il lago c'è il bosco, e oltre il bosco la <b>Barriera</b>.</p>"}];
  function wRegni() {
    return '<div class="um-bk-corti">' + REGNI.map(function (r) {
      return '<article class="um-bk-c" style="--c:' + r.col + ";--img:url('" + r.img + "')\"><div class=\"um-bk-ci\"><i></i><span>" + esc(r.b) + "</span>" + pericolo(r.lv, true) + "</div>" +
        '<div class="um-bk-cb"><h4>' + esc(r.n) + "</h4>" +
        "<dl><div><dt>Chi comanda</dt><dd>" + esc(r.chi) + "</dd></div><div><dt>Dove</dt><dd>" + esc(r.cap) + "</dd></div>" +
        "<div><dt>La terra</dt><dd>" + esc(r.terra) + "</dd></div><div><dt>Nel " + ANNO + "</dt><dd>" + esc(r.oggi) + "</dd></div>" +
        "<div><dt>Che cosa si teme</dt><dd>" + esc(r.teme) + "</dd></div><div><dt>Si aggirano</dt><dd>" + esc(r.mo.join(", ")) + "</dd></div></dl></div></article>";
    }).join("") + "</div>";
  }
  function wStat() {
    return '<div class="um-bk-az"><section><h4>Le nove statistiche<small>da 1 a 10</small></h4><dl>' + STATS.map(function (s) { return "<div><dt>" + s[1] + " · " + s[2] + "</dt><dd>" + esc(s[3].charAt(0).toUpperCase() + s[3].slice(1)) + ".</dd></div>"; }).join("") + "</dl></section></div>";
  }
  function wAbil() {
    return '<div class="um-bk-az">' + STATS.filter(function (s) { return s[0] !== "for"; }).map(function (s) {
      var list = ABIL.filter(function (a) { return a[1] === s[0]; });
      return "<section><h4>" + esc(s[2]) + "<small>" + s[1] + "</small></h4><dl>" + list.map(function (a) { return "<div><dt>" + esc(a[0]) + "</dt><dd>" + esc(a[2]) + "</dd></div>"; }).join("") + "</dl></section>";
    }).join("") + "</div>";
  }
  function wProf() {
    return '<div class="um-bk-voc">' + PROF.map(function (p, i) {
      return '<details class="um-bk-v"' + (i ? "" : " open") + '><summary><span class="um-bk-vn">' + ROMAN[i + 1] + "</span><b>" + esc(p.n) + "</b><small>" + esc(p.g) + "</small></summary>" +
        '<div class="um-bk-vb"><dl class="um-bk-vd"><div><dt>Abilità esclusiva</dt><dd>' + esc(p.ex) + "</dd></div><div><dt>Vigore</dt><dd>" + p.vig + (p.vig ? "" : " (niente magia)") + "</dd></div></dl></div></details>";
    }).join("") + "</div>";
  }
  function wModello() { return '<pre class="um-pre">' + esc(MODELLO) + "</pre>"; }
  function chapterHTML(ch) {
    return ch.html.replace(/<p>\s*\[\[(\w+)\]\]\s*<\/p>|\[\[(\w+)\]\]/g, function (m, a, b) {
      var k = a || b;
      return k === "regni" ? wRegni() : k === "statistiche" ? wStat() : k === "abilita" ? wAbil() : k === "professioni" ? wProf() : k === "modello" ? wModello() : "";
    });
  }
  function renderBook(root, want) {
    var idx = Math.max(0, LIBRO.map(function (c) { return c.id; }).indexOf(want));
    root.innerHTML = '<div class="um-book"><aside class="um-book-toc"><div class="um-book-cov">' + emblem() + '<p class="um-k">Solaria</p><h2>Il Tomo</h2><small>il manuale del Continente</small></div><ol>' +
      LIBRO.map(function (c) { return '<li><a href="#c-' + c.id + '" data-c="' + c.id + '"><span>' + c.num + "</span>" + esc(c.t) + "</a></li>"; }).join("") + "</ol></aside>" +
      '<article class="um-book-p"></article></div>';
    var page = $(".um-book-p", root);
    function show(i, scroll) {
      var ch = LIBRO[i];
      page.innerHTML = '<header class="um-book-h"><span class="um-book-n">' + ch.num + "</span><h2>" + esc(ch.t) + "</h2>" + (ch.sub ? "<p>" + esc(ch.sub) + "</p>" : "") + "</header>" +
        '<div class="um-book-c">' + chapterHTML(ch) + "</div>" +
        '<footer class="um-book-f">' + (i > 0 ? '<button type="button" class="um-btn" data-go="' + (i - 1) + '">' + icon("left") + esc(LIBRO[i - 1].t) + "</button>" : "<span></span>") +
        (i < LIBRO.length - 1 ? '<button type="button" class="um-btn um-btn-o" data-go="' + (i + 1) + '">' + esc(LIBRO[i + 1].t) + icon("arrow") + "</button>" : "") + "</footer>";
      $$(".um-book-toc a", root).forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-c") === ch.id); });
      addCopy(page);
      if (root.classList.contains("um-book-inline")) { try { history.replaceState(null, "", "#c-" + ch.id); } catch (e) {} }
      if (scroll) { var top = page.getBoundingClientRect().top; if (root.closest("#um-bookov")) page.scrollTop = 0; else if (top < 60 || top > innerHeight) scrollTo({ top: scrollY + top - 90, behavior: "smooth" }); }
    }
    root.addEventListener("click", function (e) {
      var a = e.target.closest("[data-c]"), b = e.target.closest("[data-go]");
      if (a) { e.preventDefault(); show(LIBRO.map(function (c) { return c.id; }).indexOf(a.getAttribute("data-c")), true); }
      else if (b) { e.preventDefault(); show(+b.getAttribute("data-go"), true); }
    });
    show(idx, false);
  }
  function openBook(id) {
    var ov = $("#um-bookov");
    if (!ov) {
      ov = el("div", "", '<div class="um-bookov-in"><button type="button" class="um-x" data-um-bookx title="Chiudi">' + icon("x") + '</button><div class="um-bookov-b"></div></div>');
      ov.id = "um-bookov";
      d.body.appendChild(ov);
      ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("[data-um-bookx]")) closeBook(); });
    }
    renderBook($(".um-bookov-b", ov), id || "");
    H.classList.add("um-book-on");
  }
  function closeBook() { H.classList.remove("um-book-on"); }

  /* ======================================================================
     AVVIO
     ====================================================================== */
  /* i crediti in fondo, come in Oltre la Foschia: il nome grande, poi chi ha fatto cosa */
  function footer() {
    var f = $(".footer");
    var credit = el("div", "um-cred", '<p class="um-cred-big" aria-hidden="true">Solaria</p>' +
      '<div class="um-cred-l"><span>Skin e codice creati da <b>Skylark</b> per <em>Solaria</em></span>' +
      "<span>Zodiac Academy · Tucana · GDR play by forum dal " + ANNO + "<br>sistema da <i>Blades in the Dark</i> (J. Harper, CC BY 3.0)</span>" +
      "<span>Foto Unsplash · icone darleygraphs<br>ispirato a <i>Zodiac Academy</i> di C. Peckham e S. Valenti</span></div>");
    if (f) f.parentNode.insertBefore(credit, f); else d.body.appendChild(credit);
  }
  function firmPage() { try { return firmamento(); } catch (e) { if (W.console) console.warn("Solaria: Firmamento", e); return false; } }
  function start() {
    if (!d.body || H.classList.contains("um-locked")) return;
    H.classList.add("um-on");
    /* dentro l'Atlas: la pagina dei Sussurri mostra solo la tagboard */
    if (sussurri()) { theme(); H.classList.add("um-ready"); return; }
    try { var an = $("#um-cfg [data-anno]"); if (an && +an.getAttribute("data-anno")) ANNO = +an.getAttribute("data-anno"); } catch (e) {}
    try { frame(); } catch (e) { if (W.console) console.warn("Solaria: cornice", e); }
    try { footer(); } catch (e) {}
    try { atlas(); } catch (e) { if (W.console) console.warn("Solaria: Atlas", e); }
    popsInit();
    $$(".big_list > li[id^=f]").forEach(function (li) { var s = secOf(li.id.slice(1)); if (s && s.col) li.style.setProperty("--c", s.col); });
    if (firmPage()) { theme(); H.classList.add("um-ready"); return; }
    var run = [homePage, forumPage, topicPage];
    if (/[?&]act=Post/i.test(location.search) && isGame(param("f"))) run.push(function () { ventaglio(null); });
    run.forEach(function (fn) { try { fn(); } catch (e) { if (W.console) console.warn("Solaria", e); } });
    theme();
    if (/^#tomo/.test(location.hash) && param("f") !== S.tomo) openBook(location.hash.replace(/^#tomo-?/, ""));
    H.classList.add("um-ready");
  }
  UM.registry = registry;
  UM.sheet = sheet;
  UM.openBook = openBook;
  UM.refresh = function () { store.wipe("s3:"); store.del("reg3"); location.reload(); };
  ready(start);
})();
