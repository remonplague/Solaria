/* Solaria - skin e script (solariaprove.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   GDR play by forum urban fantasy ispirato a Zodiac Academy: Solaria nel 2026-2027, personaggi originali,
   le quattro Case, gli Ordini, i dodici segni. Sistema: Sotto le Stelle (Forged in the Dark).
   Il motore (registro dei personaggi, Tocca a te, calendario, piu' personaggi per account) deriva dai
   forum precedenti di Skylark; identita', barra, homepage, scheda, Firmamento e sistema sono nuovi. */
try {
  var tcL = localStorage;
  Object.keys(tcL).forEach(function (k) {
    if (k.indexOf("wg-sheets4") === 0 || k.indexOf("inc:wg-sheets4") === 0) {
      var x = JSON.parse(tcL.getItem(k) || "null");
      if (x && x.m && !Object.keys(x.m).length && Date.now() - x.t > 10000) tcL.removeItem(k);
    }
  });
} catch (e) {}
function olfEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
/* ForumFree qui lascia i codici BBCode come testo: li trasformiamo noi, solo i piu' comuni e
   in modo sicuro (indirizzi solo http/https, colori e misure controllati). Gira prima del motore. */
function incBB(root) {
  var cells = (root || document).querySelectorAll("li.post table.color td, .post table.color td, .olf-iris-in, .tag_box .text");
  function safe(u) {
    u = String(u || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u.replace(/&/g, "&amp;").replace(/"/g, "&quot;") : "";
  }
  var SZ = [0, 0.75, 0.85, 1, 1.2, 1.45, 1.8, 2.2];
  Array.prototype.forEach.call(cells, function (c) {
    if (c.getAttribute("data-bb")) return;
    c.setAttribute("data-bb", "1");
    var h = c.innerHTML;
    if (h.indexOf("[") < 0 || !/\[\/?(b|i|u|s|center|color|size|url|img|right|justify|font|quote)\b/i.test(h)) return;
    var prev, n = 0;
    do {
      prev = h;
      h = h
        .replace(/\[(b|i|u|s)\]([\s\S]*?)\[\/\1\]/gi, function (m, t, x) {
          t = t.toLowerCase();
          return "<" + t + ">" + x + "</" + t + ">";
        })
        .replace(/\[(center|right|justify)\]([\s\S]*?)\[\/\1\]/gi, function (m, a, x) {
          return '<div style="text-align:' + a.toLowerCase() + '">' + x + "</div>";
        })
        .replace(/\[color=["']?([#a-z0-9]{3,20})["']?\]([\s\S]*?)\[\/color\]/gi, '<span style="color:$1">$2</span>')
        .replace(/\[size=["']?([1-7])["']?\]([\s\S]*?)\[\/size\]/gi, function (m, z, x) {
          return '<span style="font-size:' + SZ[+z] + 'em">' + x + "</span>";
        })
        .replace(/\[url=["']?([^\]"']+)["']?\]([\s\S]*?)\[\/url\]/gi, function (m, u, x) {
          u = safe(u);
          return u ? '<a href="' + u + '" target="_blank" rel="noopener">' + x + "</a>" : x;
        })
        .replace(/\[url\]([\s\S]*?)\[\/url\]/gi, function (m, u) {
          var v = safe(u);
          return v ? '<a href="' + v + '" target="_blank" rel="noopener">' + v + "</a>" : m;
        })
        .replace(/\[img\]([\s\S]*?)\[\/img\]/gi, function (m, u) {
          u = safe(u);
          return u ? '<img src="' + u + '" alt="" loading="lazy" style="max-width:100%">' : m;
        });
    } while (h !== prev && ++n < 5);
    if (h !== c.innerHTML) c.innerHTML = h;
  });
}
window.incBB = incBB;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { incBB(); });
else incBB();
/* ===== SOLARIA - le icone (200x200) da soeurdelune.tumblr.com e darleygraphs.tumblr.com =====
   Le icone restano sui server di Tumblr: qui c'e' solo l'indirizzo. SOL_IC("s19") -> url */
(function () {
  var T = "https://64.media.tumblr.com/";
  var I = {
    /* soeurdelune: neutri scuri */
    s5: "db6875a0c195618d684d9201b07e5e29/58fcbd95f8aaa892-8b/s250x400/f8fa9468ca44845c6e4e8d58b39b83bc625fd7ba.pnj",
    s12: "fa76d5c79b3b5e777751da4c40a651b2/58fcbd95f8aaa892-a8/s250x400/73563a478c09f54c08e8d04e129597fd3b13a12a.pnj",
    s13: "6b99abe114cb1163a687b0b9a1a82a6b/58fcbd95f8aaa892-2d/s250x400/8f922d1e0acc83b2ce1159c53d1c954f199173aa.pnj",
    s15: "092184449cd98d0f505d84d6227d4e36/c17282743042750d-1b/s250x400/947dd380373b4dec094eb02c68fca88e87a50c11.pnj",
    s19: "0b1c1f173d4ad52b9fed9553600c28dc/c17282743042750d-2f/s250x400/39e27485f13b1ae7b540ee543beda9ffed78a0a9.pnj",
    s23: "92074c41500beaf7ad11ac69fb1e842c/c17282743042750d-85/s250x400/264cd040d963b3d4813b5c994e32fec8949fc643.pnj",
    s24: "c00fb5a334b0867a374eeed1779939af/c17282743042750d-ee/s250x400/b9b1355f8ff7763647926f230c06d9bd26ea5dab.pnj",
    s26: "3482d8429c225c8044a44c3d8ecaaf9a/c17282743042750d-ff/s250x400/6f69062c0572e79661723d8aa6413c3ba2122a48.pnj",
    s30: "eece1ba2a4c23ef787aca5c83089cbb2/c17282743042750d-32/s250x400/eaa8d6822129119f68f638a7bd62d72dcf9ee367.pnj",
    s34: "1a47581aaacfc1728b46c5801471b725/c17282743042750d-4f/s250x400/3b5a8861495c11f2b922514a3ebdfa9d9a08a952.pnj",
    s35: "2c65e6cbd416590e826d49bfe8206662/c17282743042750d-70/s250x400/0c6cdcb8e00551c7568e2458b6bb25e3b6f6b290.pnj",
    s38: "dfeb392ed400b045e2ff825a392883e6/c17282743042750d-e3/s250x400/98c701261bb52bcb86dee90c43f13584bc049c6a.pnj",
    s45: "e6982bd4de47b541edd6bb4f024b500f/3c7c954d64eafbdd-bb/s250x400/2f4a0a02e1740198fa97e5566f1eac54171e1134.pnj",
    s47: "ea594b9ad64836fb79150d938ad13810/3c7c954d64eafbdd-b0/s250x400/c71e6c97b3a772b15195e11813ead0086671f419.pnj",
    s48: "8e0272de720b3c8ec76990481c91fd9e/3c7c954d64eafbdd-6a/s250x400/c62221a443edadde9f4964fac8fc696bbb335ff3.pnj",
    s49: "a4749163c53c0896e1ce65defdd72f9f/3c7c954d64eafbdd-29/s250x400/32dc819bb18f3d91a84f36de79b200a840d1a968.pnj",
    s50: "cfef5a285c29c913acd2d27a77180a7a/3c7c954d64eafbdd-6b/s250x400/11048211c59d8516d33e85e048c154b64f432483.pnj",
    s56: "6d69a54653454472714a3c96dc08cb5e/3c7c954d64eafbdd-07/s250x400/f67cf363d18f84a9ca51b2f58f1265f21ae65ba1.pnj",
    s57: "a8a71feebcb178fcbd99a2de75fd7386/3c7c954d64eafbdd-01/s250x400/03bc87f4eb5b4fd434766b59854ed209695a8e66.pnj",
    s62: "cd8292e271ed76b3541c2173b695906a/3c7c954d64eafbdd-85/s250x400/a12c0aa7801ed52a275da7c012e8dccfe4b3e530.pnj",
    s64: "f9c34b1661ee73c47551692c3f6c0589/3c7c954d64eafbdd-2d/s250x400/239037e0a4189737b34d4150a8fd1a42986c48ab.pnj",
    s70: "6a34f7846b613374b44ca379e7bb1d75/3c7c954d64eafbdd-70/s250x400/a1a09579201ceffda8bb2680036ce30b4fb7e8cc.pnj",
    s71: "6371f75c20da9266db734fb81d164a86/3c7c954d64eafbdd-28/s250x400/c9632b2439457d317b46f1910b5af9cf8e74308b.pnj",
    /* soeurdelune: blu */
    u12: "04cd9539a4b32b0e315d7dd7a02069bd/8dad830d70ceefe2-3e/s250x400/2ba0083783c0b532fc7acae3f404796d4c12fb7f.pnj",
    u13: "1c77f395965963cb590d6f49a2e911e1/8dad830d70ceefe2-15/s250x400/14a09c0d8c2f076393e6cb1d77db51be931cf0e1.pnj",
    u17: "4715cf5bbf39ba78bc6b4eca16035e12/8dad830d70ceefe2-11/s250x400/523396f61564259b674969cb6825bea3b2998ca8.pnj",
    u28: "b7fe76ce870d182476c6ba0a7eb17e03/8dad830d70ceefe2-30/s250x400/6a49c9fdb8dfdfff45a53d90e5362d2d779351ec.pnj",
    u38: "0d5000d605759035c53d70b813e4bbc9/4b15d976fa4dda49-cf/s250x400/f8c78811ad5b7dd9fae20795accd3cf7334d693b.pnj",
    u40: "10dde40d12ff3396663430a399486f8f/4b15d976fa4dda49-fd/s250x400/e78fe30c9dd8a28ed8c6ed53dffd9467f70d128e.pnj",
    u42: "383bb4fc118c816f88f227f3bebf06fe/4b15d976fa4dda49-74/s250x400/9983f8274a6d63424e21350bfe12fe904ed0861c.pnj",
    u51: "9a4d774f0a5ac6b16b63613ebf328557/4b15d976fa4dda49-a7/s250x400/96c9600230f2c763283c98f84eb3ca7a8fddeea3.pnj",
    u60: "03367cc5e84201b5f0181e9246e43d16/57beada1e70aa01c-7b/s250x400/d5cb876a350586b68be649ac84238ff6ab337799.pnj",
    u65: "154f6305b7c41d5de9d1ba04494782d6/57beada1e70aa01c-4f/s250x400/38dff8f966eeac66040fd8f83075e578d2bc5ec6.pnj",
    u69: "bb11a6e1ec0dd7cd7ce1a7d0ce95f077/57beada1e70aa01c-7d/s250x400/95e2470161dda14873f656d613cd4a2fc3176aa2.pnj",
    u73: "30d66537588e9f1d5d53ae18c0933224/57beada1e70aa01c-9f/s250x400/480f4f844aa5b0f629337428b2b80ae27560bccf.pnj",
    u75: "2fe03d22061fbf5d50192646ffde67b9/57beada1e70aa01c-9f/s250x400/c2965f9ae8e7446725d3172d2ecfdbf96e0981e8.pnj",
    u77: "e5595659a943872c308df72d2421fdab/57beada1e70aa01c-fd/s250x400/fc60dc4f714f6018a4f32bcfc99924bbb7812918.pnj",
    u82: "90f91b617087e1c068836aab663319e0/57beada1e70aa01c-76/s250x400/bd813960bd7a589a8e4cfca180fe5510c891bd03.pnj",
    u83: "a623e5e6f3398b5b0db6e79b2363cd0e/57beada1e70aa01c-6e/s250x400/e22fd7602fd2077eac9a7f8df4efea96b9071589.pnj",
    u84: "b0dfaff5a275ed76a458b025844d29f0/57beada1e70aa01c-d8/s250x400/570ecd9d864a94eaaad9b21685ee4ad77f6ad3c2.pnj",
    /* soeurdelune: viola */
    i3: "094cce6c61129493d0a395f7f50798de/ea09b3f8418480f7-ff/s250x400/d1bd63ce370c08d5583a20d6031095a05371b17f.pnj",
    i4: "a7b9fbcb81b8d542e3fceb07a69bf997/ea09b3f8418480f7-be/s250x400/56ea610d6416067248f865e4a9e017197e7feb1a.pnj",
    i5: "5e41d0f287f624ded67a628b1573d55a/ea09b3f8418480f7-1b/s250x400/4725e6a13d6dce7b7ddb51e4eaf60ca0ac1d8998.pnj",
    i10: "f76667c04f914bb3c13d3ba59b574e55/ea09b3f8418480f7-a4/s250x400/b1ba0683b41fd1f07a7fed53d616b6521a1b57da.pnj",
    i13: "cb67a6e41da889299507ade26aa398f0/ea09b3f8418480f7-81/s250x400/d4676907921da573cb599297065bdda01903e649.pnj",
    i20: "2f8f0bc0f3a5358ac14b34ffacda6030/ea09b3f8418480f7-d9/s250x400/9ea71a61988a9bb63e407de652ec191b61a92c33.pnj",
    i23: "a2877bc72b2330c2317b8a4b27e85915/ea09b3f8418480f7-aa/s250x400/fd4739050eb53eaa04d935e9382a65f3be00309c.pnj",
    i25: "d1bd851e19ab1e7bf6ccfb2387585a01/ea09b3f8418480f7-ba/s250x400/ca6da83cfa24ba8cdf492c8b853dbe83f45bc892.pnj",
    i28: "2fac366c386a2f3a900da38f55950875/ea09b3f8418480f7-34/s250x400/da57aae458a372c9548374a6df3b3d75fd957a73.pnj",
    i30: "76ce0e67d855514c17d9da3b82061bef/06d55eb08be3536b-fe/s250x400/e7e35cf69d5452da24b8b0a6a8dffa53c5db07aa.pnj",
    i35: "acdc829c5c097ec7e89f2f1eb8a3dc43/06d55eb08be3536b-9c/s250x400/13a48f1be415d240396357c1233b78080d9fe185.pnj",
    i36: "c482c51c3e9336ed56aba0c25680fb2d/06d55eb08be3536b-31/s250x400/094ec99e25d4b4cc45f5b2a92c57e3448d558fbc.pnj",
    i44: "65640f16e00fa08fc5d6a3bae6fd1585/06d55eb08be3536b-a8/s250x400/3f05c7ed8b929f1834ddac8a98fe4b519607f605.pnj",
    i46: "74a34cf71ec2b11f401c7327563bd322/06d55eb08be3536b-29/s250x400/89116ada06acc2d866ad23b366cf90d060901353.pnj",
    /* soeurdelune: oro */
    j0: "8e82daea65ad0f1162bf1d63a08d4797/04f46cc58ed1d3f0-7c/s250x400/4d24bb19e02f04bc2597d1681d5987eb0c83636e.pnj",
    j1: "5501cb78540a40cdf82e5fa4b35de912/04f46cc58ed1d3f0-20/s250x400/3fe453bd572515a8eac39bc522a9da236cd4e2aa.pnj",
    j2: "c7b0f1e5786b6a67bdabeae2df1fa21b/04f46cc58ed1d3f0-16/s250x400/fa9f32385c286bfdca046ef8217e779cce5fa857.pnj",
    j3: "8e6f1eda20746440edd5dc8a635885fa/04f46cc58ed1d3f0-ed/s250x400/35cf597e3db4bc306fccfdc69c684a74edd13205.pnj",
    j19: "7e406eec459bc5dd81550f23be243e78/04f46cc58ed1d3f0-2d/s250x400/6fde45ae7de42464e8f2e3bd7b206bf7bb4c06ac.pnj",
    j20: "9077aa340dc733d05ef45abb551634a5/04f46cc58ed1d3f0-5b/s250x400/d2f664d766961f7266b4b87cef5dc966cd06b17a.pnj",
    j29: "67f3cbf3adea4fbd4c3c43abd9bc00f3/5f10280e48f2c4d6-f3/s250x400/f8ddff921e5e08d6b88a4bd157ef603792befd5a.pnj",
    j31: "b1140eab4f4206f67b49baf906ea9761/5f10280e48f2c4d6-a5/s250x400/1768e4187d89b07b29bcca77397005acffbfcb3f.pnj",
    /* soeurdelune: bruni */
    b10: "64e1051f5d2bca4b14c432be07d91a84/1d7a9fa0dc237b35-f5/s250x400/95ad287e89a669aefdcb51253752a11cf0dbb3c7.pnj",
    b12: "880ff3a003b1d4a761140befc2b38f0e/1d7a9fa0dc237b35-55/s250x400/0626b74e8dc9d4590b6ee1c2936156acd25cf3ff.pnj",
    b28: "168be660d7aa940ea63ef64318cec857/1d7a9fa0dc237b35-1b/s250x400/294f93de8858713245b87c7585abb5257f763eab.pnj",
    b37: "19951f3cebdc148b8ca6a2f86d4287ff/390a579cc3238434-70/s250x400/1fc83ff141aa0715efac0830072b56aecefd76bf.pnj",
    b47: "b87ec8177ccfe0472b628ee52655066b/390a579cc3238434-c3/s250x400/b57c03b42a4c2621193064a14bb2dd31aae54894.pnj",
    b99: "e08a1bc1215012ef2e83d106c5cf49cd/6a98e324a39cb89e-b1/s250x400/8edfc73718af16f9b44565c831463670210d4c14.pnj",
    b108: "8e14a3f3faa33006c553de6b8ea50af8/6a98e324a39cb89e-0c/s250x400/c9ab22da30e1cb7ff5191a07d2530d56f42fb262.pnj",
    b115: "406a96bb058511e38a05812dc6599f84/6a98e324a39cb89e-92/s250x400/71f94528a6650936db0bb71b948386b297c6a52d.pnj",
    b124: "36b723bdaad21050750fb0a5d84f1743/51b6b0dcd16f9f91-63/s250x400/966205b70ff3729df8431b38ee279a59af5bcaae.pnj",
    b126: "bc80b7641261c29b27c094e11d589b35/51b6b0dcd16f9f91-21/s250x400/087e8eb972b29a8ec2fbcdc70d13c6015256bf4b.pnj",
    b130: "e9f57e5299aa50ffc4b63c4b214d12f1/51b6b0dcd16f9f91-2e/s250x400/9252cbeffeb7af7fde7e08399bb56f0456088b95.pnj",
    /* soeurdelune: rossi */
    r8: "a1303b5799fa7e216b0e914c01c9beeb/63e8bb4ffa2cb437-26/s250x400/c441bcf2267c2d654cdda988a965f623e0a053dd.pnj",
    r50: "55de517741828222dc6e31a8b0a4339a/93cf1d2062c1faa0-f7/s250x400/b0470c9a98a363c6be25dea6e9a57ec159169c95.pnj",
    r52: "effde9e30c03309ee5efa088f1c7da5e/93cf1d2062c1faa0-df/s250x400/dd5128ddb64bc96e8041e6a88df6fa5f647b2e73.pnj",
    r64: "bfc4aeb9c086e6cb9038648c880c5773/04a3a2e9e8dd12a9-40/s250x400/cb2d574d69211942a07515cec1eb4ad6c884cfc2.pnj",
    r67: "67a14c60f5dfc0839602f3471a6cc0e0/04a3a2e9e8dd12a9-68/s250x400/558f85a02fee80374984d92c10cc79b5b0c88044.pnj",
    r72: "ed354a2db4ac89bbdad8ac89ddac3291/04a3a2e9e8dd12a9-6f/s250x400/c9e68b8fd0d69c48d1ca2e11161dc65903c5e275.pnj",
    r104: "f114e4dac1d0e1396c5873978d5d066c/adc81e3681a6dc9c-c5/s250x400/d3070aa4279b9ae80d5fbe1f9a2ea4ea9dd5f4a1.pnj",
    r115: "ec312a47add5c20f2e5a73114c0b444f/adc81e3681a6dc9c-e7/s250x400/6186e1aa5b358c38841acd9c6a4c9514b71146e5.pnj",
    r116: "5d6433562b8fa11955cca405a92087a4/adc81e3681a6dc9c-97/s250x400/b52d446557c9bcc9f3813953471cfc82473abf29.pnj",
    /* soeurdelune: verdi */
    v2: "8ace31d996cb90e91713512858c71aa5/ab97d0eeae7e6271-f3/s250x400/a577daa1143ed151fe0ceffeb7acdc2949a2b657.pnj",
    v10: "87d2da9c5691290d4d3e8b5718fbcb8b/ab97d0eeae7e6271-4a/s250x400/a55522ae3d7f4c1d2e466cce258821b10bb2f7e9.pnj",
    v13: "e669deba05da7cf26742e5caf77312c1/ab97d0eeae7e6271-f9/s250x400/d755cb67ec543c498f4444e1efd5da12b54777a8.pnj",
    v14: "1d6898660b54e50395fab0d7746000ff/ab97d0eeae7e6271-55/s250x400/12d6f2ecad02cb01d035666b868c893f756e0f23.pnj",
    v15: "f82ae52fafe003c09acb502b9de41b1c/ab97d0eeae7e6271-09/s250x400/79821044d3755084637ef19311515828ea311f9a.pnj",
    v24: "49342dc57c5e1f89a7857090b25edcb1/ab97d0eeae7e6271-18/s250x400/85465f8cb3340026ca440360cb49cfdedaffab5b.pnj",
    v25: "3c6e713a4f3c498fa3d825c8f3f015a4/ab97d0eeae7e6271-11/s250x400/b136a15ae092512528f4fa7d557314161935da1b.pnj",
    v35: "d00baedb2594002ea9723f911ad5001d/319b7b7fecfe8187-93/s250x400/9889c6d3f295f36df17467c701e43233f1273db1.pnj",
    v37: "8cdc7629eb26a7ff018c001f49ce89fe/319b7b7fecfe8187-06/s250x400/08af72fab8fec645a3382d7a883516c87724ad16.pnj",
    v39: "e180fb83778842d215d15568eb78ee3b/319b7b7fecfe8187-89/s250x400/92b390ce8a7d1ff1669f9f74a0b152c09e19d001.pnj",
    v69: "b4440255932250850dee11a2999d0b0f/2e3c9b983f311c68-59/s250x400/57f9f78e0168e6d86a3027e05c5625c1fa4d309f.pnj",
    v84: "9a76898c5428874d3e65f105466c8e03/2e3c9b983f311c68-6d/s250x400/005f4cc8ce6259479225472ed4259aeb4b7b2e54.pnj",
    v87: "4545bf680c1b1b6072c177828192fe9f/700c7a656cba9b88-c4/s250x400/9915cae08b6dc99f807d6fc0bc44173e51a3ad7d.pnj",
    v88: "51579a2db75d30b7c87427b6a70c11d5/700c7a656cba9b88-5f/s250x400/29a6e4e4a4b72e448c4374cb6518c719d5809543.pnj",
    /* soeurdelune: contrasti */
    c5: "847ce4603be87a6c645f8fc62ca0baa2/a679de089fa2aca9-bf/s250x400/d3c4b20fb07f61fd95f3aab4254ca13402f6cf2a.pnj",
    c31: "de305fdff9cbab3c65d5ce62126e7b3a/ec65c12c301c4b39-ee/s250x400/7174de98e9e2217f187bc3ec957c6ef513fef9ab.pnj",
    c32: "abe8fe944c3c570a6aea9a6349a44e81/ec65c12c301c4b39-79/s250x400/664dcabbadc205d9d3fdedc65f1042048dcfa7b2.pnj",
    c34: "217bd61086c6c9b74a4cec8b9a476c86/ec65c12c301c4b39-de/s250x400/07377d0665f5c2566f7fec0b7bc00e2c40f49424.pnj",
    c57: "c81e41da1db9f25e612114b1debf6781/10828b8335c3a076-c6/s250x400/e7383beaf19a899a28b7fdf05f1c7b561a374064.pnj",
    c62: "9e2d8f2a73c386954b85039bdd8fb547/10828b8335c3a076-51/s250x400/6660917c1fa077d93272edfaa5397c70013922f5.pnj",
    c68: "84fd6d17870ab4403f565c934149cc32/10828b8335c3a076-cf/s250x400/2179df7387a04910da3aa1abd72d25b657e4c455.pnj",
    c79: "1b28ed7e619566fe7ba045fd81ea780b/10828b8335c3a076-ec/s250x400/59e1dcaa56a82a965d96f72619162e56d90a4f2c.pnj",
    c80: "189385e695e5bd14eed5248228905fde/10828b8335c3a076-26/s250x400/4f141a508c46c56aac9c190577d0205a241e2cb9.pnj",
    c89: "b1f7ee7593fb04b19d7e335ed84ac35d/3657ad61e4a073b5-7a/s250x400/b2849dfec224d6ba9e78c916531cc33142b05aac.pnj",
    c102: "803c6cd9725a342ee3610cfec5612068/3657ad61e4a073b5-d7/s250x400/bc6f16ac0cf7c8984fd0df51bced51d98f5bbae6.pnj",
    /* soeurdelune: rosa */
    o3: "b072842ffb9953953c5666eb86364094/f16238882acd3e8b-26/s250x400/dc87d11f3cc62e81d76c571b71ad1649ea1b6445.pnj",
    o9: "64c1898ca770f81f5bc29e14cb07210b/f16238882acd3e8b-ce/s250x400/fc384d996f5d5afff2559c00afdf63bbf05efd24.pnj",
    o20: "7e131c43fa5cdb4466a88c43022ee27b/f16238882acd3e8b-8e/s250x400/ad7cfbd733ef1364e29cf0c30467bb45ae0bb18b.pnj",
    o23: "2045ae687b97eff0c10fb8cb00a5b580/f16238882acd3e8b-f5/s250x400/bf4241c01b0f5f27c2aa5387d4e4f2eaf5991fff.pnj",
    /* soeurdelune: neutri chiari */
    p1: "7d5c76d99e9d839344e187c0af050d37/5ec23c154e41799c-45/s250x400/ba316ea753c5bf5e151df7ed1c81e2e9dbbd81d1.pnj",
    p12: "4214f7cf207e046e4a3da27116d3aef3/5ec23c154e41799c-d8/s250x400/e314c578d7056992bfb574570d5d6df28d485439.pnj",
    p20: "7ae9184249f25052ee5eccf698959f3f/5ec23c154e41799c-e2/s250x400/f371f42a86b3879c1989c58eb41261b2025e0ee8.pnj",
    p22: "cd21a207ffd2b55905ba6917b7a8ac30/5ec23c154e41799c-02/s250x400/a50619d2c6f71227a1f489725e4a8117665910c7.pnj",
    p47: "1f07619aab5ff3272ab4b120e608afe1/019d532534051b95-f5/s250x400/a6edf1467840caa30d3d2a63cfb4350b2885cc07.pnj",
    p50: "5f1fc96eef52288185f8c5154b343a83/019d532534051b95-49/s250x400/51557448ecfe31637ce521578cbd3ca54b72bc08.pnj",
    p57: "3ef76bb2e0762b009591f9f82bf4213c/faf08f7c8b392e6b-7b/s250x400/900f077e6b5012f2c7aca5bb384d43f1faa37834.pnj",
    p58: "a11a97fd082f30b7ff111d373d6b5ba4/faf08f7c8b392e6b-bb/s250x400/3adda861b42bce9aa445e136ae74c5bf276774cb.pnj",
    p60: "542b7238424b182f3e6d20d8ba9153af/faf08f7c8b392e6b-b9/s250x400/5e5876db4bb662bde3a300fb5f241e7a509f93d2.pnj",
    p61: "66a5726653669e70d2416c440849a78a/faf08f7c8b392e6b-29/s250x400/6089b6b5d9a2015b1a8cf3f96bcf46481a1869dd.pnj",
    p86: "e38eeb12771238a261eb2fbdbed2c06c/2a8a0766951d504d-6e/s250x400/741fa68acc6d9e5b2976b68aac4c7608dee335a6.pnj",
    p90: "2e2e7a86d10a09abd247cbe57f42bb32/2a8a0766951d504d-1d/s250x400/2f122e360db97831efeced047f576830caef0846.pnj",
    p100: "eec81f6504bbae20f199e9b9c06dca9a/2a8a0766951d504d-0c/s250x400/1ec73bbcaa1c80db9c9892f30a075f1ca9651341.pnj",
    p112: "6aa5bdabffab53386cb7065587286162/2a8a0766951d504d-b7/s250x400/d5abe52072731426340dcfbe12104a3b6bb2a796.pnj",
    p113: "33324723fdb2bf1161c16f848cc4afbb/2a8a0766951d504d-37/s250x400/c64d46b9387f2b8b3343b4c5b9de7f6bc42070e1.pnj",
    p117: "0bd0438db9479a0823ae45242e24a2cf/04835691dcde8efa-e3/s250x400/6ccf0d19866d0644a75f07e622e6d806ef5a9214.pnj",
    p120: "ec77abea8b0ea93ff555be62f7cfc3ea/04835691dcde8efa-20/s250x400/9eea1dcce7e6b739d23b71f46275f0ad0003f151.pnj",
    p124: "a71449e7b3ab188a48f256a132d60e34/04835691dcde8efa-d3/s250x400/bc387b88dbf368624fe2157c794483efc9a138b7.pnj",
    p128: "4ed6ce1c120a96c1fe9746bd8d0eb3b5/04835691dcde8efa-86/s250x400/6b58827899ef0d389a8d35f777f48fa0cfd848b6.pnj",
    p143: "b3d63ac0cf34c761d300393281062986/fa0c2a262d641410-61/s250x400/7e0e25e85969621cdb37cbcc7bdd36baab303b60.pnj",
    p172: "5b4edd13f8dfcb81d00b2b5f42063184/1b92bb10cb9d506f-a0/s250x400/d1cf3c1e2447746a34dae06a5ec54e22d46aa650.pnj",
    p175: "14c5375a7ab4b8c964808d9ba336383f/1b92bb10cb9d506f-43/s250x400/743fbaaab9ff28e1f23ae96ccaab4b35eb2bbfbc.pnj",
    p177: "fbaa014eac4de0b68846ccf87e2f5188/1b92bb10cb9d506f-d8/s250x400/25ff1056e709f3d2a7ea67748139584163ee020d.pnj",
    p179: "916065ec7d5a65bff8f278cf754339fe/1b92bb10cb9d506f-37/s250x400/63a9e449110acec7c39f0860f29ad75b81bf2b45.pnj",
    p185: "3787280b6105c14f9e84cb667ed5adb9/1b92bb10cb9d506f-f8/s250x400/6f263a6ab12f5b72ad4bfb1dfe971c2aab2d4d08.pnj",
    p195: "5a4c16a0f24fc7cde2ac810ad6f5fc1f/1b92bb10cb9d506f-62/s250x400/792ee19f63bcdbff6a0991395260091b7887455e.pnj",
    /* darleygraphs: solaria */
    sol0: "ee13ca1246c75a6f6a5dc17d715f32b5/b6246dc4f94bdf70-95/s250x400/8f27432950d469e67edb31dae23aa9514ee1939e.jpg",
    sol1: "9805429d363579caf8c55e2777bf9f43/b6246dc4f94bdf70-36/s250x400/40ca1de9a2de1e5f050ffdf49d60e51c2323c0b0.jpg",
    sol2: "779efffaef1176e7b69d862c55be187c/b6246dc4f94bdf70-96/s250x400/bfcef6dc32583f1fbb01ae076be0312d6b2725bb.jpg",
    sol3: "1dc9c4a8630f64d5a2c74e9b252a77d5/b6246dc4f94bdf70-0f/s250x400/3033489b310e5386f3e251f00fbb77198ab121a4.jpg",
    sol4: "9751e7f277b175fcc93cf284d580a422/b6246dc4f94bdf70-bf/s250x400/932402a2c8e1f4ef7e5fb686aba63f0f03c15ed0.jpg",
    sol5: "105cbd63cfa0fff6c082f3b0005770d4/b6246dc4f94bdf70-88/s250x400/6f5b0782252b0a6a7577189acec8f652c3931f32.jpg",
    sol6: "2b4373350b9dccc08dbe3b1a8686f24a/b6246dc4f94bdf70-fd/s250x400/aa1ec372d07b9bcdda94ee403581715501142694.jpg",
    sol7: "ccf6f8bbbf4717b3edceb18a59b1f65b/b6246dc4f94bdf70-7d/s250x400/7a9c21e1ee7d098398a0e92f3754ba74633dd777.jpg",
    sol8: "ee8b0f5fa48faf1cc32c6685b7e2f2b3/b6246dc4f94bdf70-1d/s250x400/cacd676024037996e5042d9f5a843c70780fe6a4.jpg",
    /* darleygraphs: alfea (l'accademia) */
    alf0: "814215430029d4d03dc45d33727e43e9/a9de8f8e70b55354-c2/s250x400/d2b41614f541956c9735e66f780ad237eedd68b8.jpg",
    alf1: "75de1d60fe740b693074de53040880bc/a9de8f8e70b55354-d7/s250x400/0b43390ade371ce1d5fb8022147a186e959c9ec6.jpg",
    alf2: "71c6d06aa4e45ec4d40cd092fa6e98a3/a9de8f8e70b55354-4e/s250x400/aa8fd238179311050abc120fe401a2c613eadf9f.jpg",
    alf3: "5b7aad70be07b40a3c12dea82c69e2c8/a9de8f8e70b55354-07/s250x400/ed848454bec251445d12c5904546caafd2aea1e2.jpg",
    alf4: "1a727a6a8cadafb4a6f571664165f60b/a9de8f8e70b55354-18/s250x400/1d41a70b42c99583175ddfbb74dc10b6e83facfa.jpg",
    alf5: "11b8e66b04cc4824962b30b4642c3e30/a9de8f8e70b55354-bc/s250x400/8cb56585282f52636bfd14d732237a9c3878d848.jpg",
    alf6: "d2af66c27e79c68754e772370d482ca3/a9de8f8e70b55354-1c/s250x400/5a2c0f0a0e510f8a0eba584653863e2cd582868f.jpg",
    alf7: "274d39c33227671e9352717daa4990a9/a9de8f8e70b55354-85/s250x400/6c8c2ec396de9ab2ea0a6f497e14c95c2b83eb34.jpg",
    alf8: "01a453983d1d923222b6808fe42d1487/a9de8f8e70b55354-3c/s250x400/5aeca38df7def4f2bf40c034bb170f80ed55e7d1.jpg",
    /* darleygraphs: eraklyon, linphea, domino */
    era3: "9bb25b9d250af5e03f8665e95a58cd33/465a95a87fddc919-6f/s250x400/4c42928ffc26923d1336944615281d29d7a56938.jpg",
    era4: "adb770a35aef94f08ca6881b878e0274/465a95a87fddc919-3c/s250x400/ef20b44f0a59937c44e64a3bdbc6063b8a016aed.jpg",
    era5: "582db8b3cf6d6dd210f0d034b8458fd2/465a95a87fddc919-2a/s250x400/026e87b58381e8a244f9c912ca4681634cef7ea9.jpg",
    era6: "d472324628a47418870a527d0ecde585/465a95a87fddc919-a5/s250x400/180053a43516f7eb1e57f1c3a84f105ca5f5e19c.jpg",
    era7: "53810c7476560d101e0ea169b8ddb7d9/465a95a87fddc919-26/s250x400/cdecfbc97f4635a0cfd60fa55229ae243968b0c2.jpg",
    lin3: "704a7e4f73384d6ee8c04d785417f260/207b895411ba52f1-cf/s250x400/64cec9cf76e13f8f953aeab8a04b46980a0793c9.jpg",
    lin8: "2f78b9d412968aca67e5b9077b8672f8/207b895411ba52f1-39/s250x400/597fc4632d98eec1718a7b75b3bd55e16fc184e9.jpg",
    dom2: "7e38f3f8bae0df38622f93cf9a166e67/b88fc41bedd2a464-af/s250x400/39fe2186a92e1b648dfa1f219dbf6f4ed94425d3.jpg",
    dom8: "13f433a6248695a627bdaea612865835/b88fc41bedd2a464-94/s250x400/4057afa6010fcbe2425e1468c9910f5d63182f4a.jpg",
    /* darleygraphs: fuoco */
    fir0: "10235c060e1a8b8d851aa2f66c5cf9a8/a2fbcf657d8a5f52-77/s250x400/37ce4b7b5b54863a24c1609f576067c90824fc49.jpg",
    fir1: "ddea1aa629c8119bbc16dc9df7a8727b/a2fbcf657d8a5f52-43/s250x400/00a039268c639b7b9e6afb3343e63afd0f5b5c74.jpg",
    fir2: "e6e40bb62288f8023a637250c0edfc32/a2fbcf657d8a5f52-01/s250x400/3d1e1095ba25a965ab5b12d74504436f3106b312.jpg",
    fir3: "52f4a74715b9a0503227a9938a17da88/a2fbcf657d8a5f52-dc/s250x400/fa59da73ebae09f41e56e7841d870a017a67a3e1.jpg",
    fir4: "73fb099ec153e91ad413bbc3472db7c5/a2fbcf657d8a5f52-24/s250x400/23189f9f505e268438474a89100e8d75d96602c0.jpg",
    fir5: "f4efcb4cd2f222717910c96d1928086c/a2fbcf657d8a5f52-3d/s250x400/b88476a0ee73a0bffc71afe5be2257dcf6948420.jpg",
    fir6: "b99f9e3e4bf28d6cc78085d3dd5de19a/a2fbcf657d8a5f52-1f/s250x400/d4b7eef4f4ef9ebe8022ed364fb40ef550e46186.jpg",
    fir7: "e7c76ba3730b95e3ff62c6ab5113ec8a/a2fbcf657d8a5f52-37/s250x400/7cfd2d5b33679ebdbb08ae7bd97c420041f4c5db.jpg",
    fir8: "dbb4131d7b5135f3a07d0f76bb3b7073/a2fbcf657d8a5f52-5a/s250x400/3f1985a4c45edec42050e2d10a2b296393e876c6.jpg",
    /* darleygraphs: acqua */
    wat0: "2eee6e183bc95c6b7d8630255d5c9ebd/23f1f32d4eef4bbe-c3/s250x400/dcfc811d968833174c863d56b11547b31cb20b1f.jpg",
    wat1: "8d55aca7b169393d195b58f678b3aaca/23f1f32d4eef4bbe-cd/s250x400/26c56a442f436f14531d25b334508c85cc000331.jpg",
    wat2: "504b2773402667c97c36d3808cfb7257/23f1f32d4eef4bbe-01/s250x400/828e4b58a611a6e96eb7a0f302b0331e04c46d3f.jpg",
    wat3: "db6676d603b131566126819b220084cc/23f1f32d4eef4bbe-c2/s250x400/406c3b4b54890488c5678f5db961e220148508ca.jpg",
    wat4: "327bdc8a71df187476f08271c9f010fb/23f1f32d4eef4bbe-50/s250x400/47e3ca9fd9300a74994170c4e33f840f1275cfa5.jpg",
    wat5: "87825c4a79b7695ce4ffaf3c192f0a6c/23f1f32d4eef4bbe-2c/s250x400/bec8736810e990038134ad2479adaf61b9f7fee7.jpg",
    wat6: "66864c15e8d4cdf2a2cf445135360eeb/23f1f32d4eef4bbe-e2/s250x400/557cc05209912cc2abbed1662f509220f3b83a2a.jpg",
    wat7: "ae4f2ebb21b83eb3c6d5788bf10e5a44/23f1f32d4eef4bbe-10/s250x400/3c740147c87f8cc7769f10d568f5143955487b7c.jpg",
    wat8: "0f9fc35b7c8cc9ab1611a0300f0f0f0b/23f1f32d4eef4bbe-95/s250x400/3eb98992a1c5906253e7805b90ba9e49716ecd3c.jpg",
    /* darleygraphs: aria */
    air0: "8f0dd370c2fb0289308bfc2755d81965/abfd10d1e19c777d-8d/s250x400/046fadaea0faecbf6c164eb3bf2569775e445261.jpg",
    air1: "393a655598441a9dc3711d72ddbb8945/abfd10d1e19c777d-08/s250x400/93eacdfe5e46181034c183d3ef2440a3dbac3879.jpg",
    air2: "2dd93079102f79dec6416f0eb8c209bb/abfd10d1e19c777d-08/s250x400/8a9bc6b4a883475bef5de88653ec479952df3d1e.jpg",
    air3: "35936e37a9d792927026c521bbdecf9a/abfd10d1e19c777d-0a/s250x400/84dc07f8d8895517c3163e473b15d49e2ddbcf54.jpg",
    air4: "1f6b464d06280d4eb70f5d963b56f8c2/abfd10d1e19c777d-21/s250x400/4975182ba816bec2b8456f4b5c325411eb1bdfbf.jpg",
    air5: "9c64d9f175c33c1aed2b0fbfac81ff76/abfd10d1e19c777d-b8/s250x400/43dada9da260c95ced980c71fa3a220e01d7f2b9.jpg",
    air6: "d796bbd1c105cfd40eead5a6525f058c/abfd10d1e19c777d-96/s250x400/b383956a3c1384b810c00fbd867160466cde4334.jpg",
    air7: "15fdc76cdcbbc0114b679c50d842f40b/abfd10d1e19c777d-1f/s250x400/69d24c59064f79e51108c772bd7e1e53797388d1.jpg",
    air8: "4b5db6d757cb53429934454559b050c8/abfd10d1e19c777d-a8/s250x400/e376606c5d9e5f6dbad7b569cd0cfbef4af6d633.jpg",
    /* darleygraphs: terra */
    ear0: "6a24c1af4efba3b7f4dea33d61406c34/08114ba0188ba4a5-cf/s250x400/7f9b172d9768dd33eb8c5b36111f4d3e0374c7f3.jpg",
    ear1: "eabc3136f59248f720e544f38a03bdd1/08114ba0188ba4a5-5c/s250x400/21e88cfa0196db49c89080e80d79e31c3c2eac0a.jpg",
    ear2: "6af359c391b51eff5f29ba8add620108/08114ba0188ba4a5-77/s250x400/219d88dbc9ace573ef78dde4ff41d688d22c6150.jpg",
    ear3: "7932d3d9cbd859d0fed36c1e96bde550/08114ba0188ba4a5-2c/s250x400/c589b24117928037e0d8b52c9c810fd744d6787a.jpg",
    ear4: "b8310482644c971ffa686979982b7e63/08114ba0188ba4a5-48/s250x400/c8456a84fa3aca55240226cb6ffb25e3812eb8b0.jpg",
    ear5: "26022568cd1cf6e94e80b4ba03cc0487/08114ba0188ba4a5-5b/s250x400/949a1749369f7fa40330a94fb1f1d03f5bbe8ddf.jpg",
    ear6: "892e0d7ba17949dd81ac449281be9c3d/08114ba0188ba4a5-a4/s250x400/0ca32b87b3ea8ae63e77680a348fc65aa48d0d75.jpg",
    ear7: "da13973ea282fd8e62784982c160eb05/08114ba0188ba4a5-fb/s250x400/ed4e73b492f7d30a96fe69d6a11ccb4bf3e919cb.jpg",
    ear8: "21404d5abe2ee09d7743c9a447087b01/08114ba0188ba4a5-2d/s250x400/42d8fa07e8daf71eae11d160c168ab83f81ba753.jpg",
    /* darleygraphs: luce, ghiaccio, fulmine */
    lig2: "50e82fa03571ba4408972c0153e7eb3d/4900a51a697f5ba1-a3/s250x400/57d77227a30036262de480522bf3d8890c70e35e.jpg",
    lig3: "a0a5a439e2914ede3d83e96fa57c0723/4900a51a697f5ba1-77/s250x400/e4ae1c402562adc90e749eff42a67137cbe07795.jpg",
    lig4: "0c38c07741fb02163fd839e2cbfb6a73/4900a51a697f5ba1-b5/s250x400/76a0202c29f1ab425a0f30c294a030afeb426d08.jpg",
    lig6: "2df5cfad5dbd1f838ae5c1f11deda106/4900a51a697f5ba1-5c/s250x400/9dfdaeee8391e18954f3d908d7491723328a2dce.jpg",
    lig8: "99b3f6e03977890ab73149bc32364afa/4900a51a697f5ba1-41/s250x400/3f0582a77930e1bdbf3ead69557e20c088dd0c0c.jpg",
    ice2: "2072e6d267deb9700ae175ef33ce0b1b/d9510be00cf0f091-9f/s250x400/6242c41c56176b63ed321a494022b93400df86b2.jpg",
    ice5: "5ba11ecf3496745aecb395a974506bf4/d9510be00cf0f091-d8/s250x400/4725ed6a3183e06c01d4316e4377c32f7f46b1ff.jpg",
    ice8: "03153b3fe54607b081f2e8197b23e0de/d9510be00cf0f091-dd/s250x400/d51f2524247a259cb80c5cfc45eb41e552804421.jpg",
    lgt0: "f113501ffe690414d10434a400b00e7f/43f0f276d648a37c-3a/s250x400/39672c7a81ba26460478ad7952439d1db5db9869.jpg",
    lgt8: "d494334ae73e3646c254f94aed87ee4a/43f0f276d648a37c-99/s250x400/f4d9d237a3abb2be2f5a8bf2c502ce21f105dbfd.jpg",
    /* darleygraphs: fate, streghe, stregoneria, cielo notturno */
    fai0: "a339ffd7b64fb724413b0083267d68db/ee7cd1a7452ee61d-63/s250x400/c8ab3f5ce65f46b2711c9c7997278eda395dee0c.jpg",
    fai1: "d8633f2c1ea750141653702eee5545e1/ee7cd1a7452ee61d-0a/s250x400/c1e1e6d105c0d5e77d65d41a42034455e8398cb0.jpg",
    fai4: "862b2e4c110f1d094e09ecb3f3306753/ee7cd1a7452ee61d-05/s250x400/1c3f7d035d617e66fb4670b10ea2ba3ae493f998.jpg",
    fai7: "d9c292f4f9e23741f371048869fe6c98/ee7cd1a7452ee61d-50/s250x400/31144374f5e450135a6e8f284094f3fcbaadefe3.jpg",
    wit0: "0657d69bb12f70864bb3eed5166b056d/18b0639282894e68-a7/s250x400/00cd5acab80613f407c7864da21df1de552b2099.jpg",
    wit1: "70579e63733de674b310aab7604d8c8e/18b0639282894e68-14/s250x400/cf4458e013859deb2a7587ac9cd3cc7295e4c617.jpg",
    wit2: "8020cba2465b8b6a9587ec5d6d31b2e7/18b0639282894e68-f5/s250x400/63288f877815b900ccec33514a8df257bc47c9b5.jpg",
    wit4: "75e776e87356bc8064145b70fcb09181/18b0639282894e68-26/s250x400/49ede4b527d180f7db217524c85f13cd71b5abe0.jpg",
    wit8: "3dcfc79678b0031fc24729ac14f547ba/18b0639282894e68-19/s250x400/128c5f3deda50c653e70ea1b01a5b893b881717c.jpg",
    wcr1: "0780e04412c9af56ff1ee36da443d82a/cab67b395ace8daa-37/s250x400/5f9d2b8bc7658de8b1c67efd0502b561506e82aa.jpg",
    wcr2: "b20bd59999bce954b47f7b3b0f31633f/cab67b395ace8daa-44/s250x400/3ea4de90fd5b3255117916ac8bdd1f96f2ed6d48.jpg",
    wcr6: "00d4108f6e00c6fc8cde7e608008d58d/cab67b395ace8daa-fc/s250x400/f9bd92f4cb91711b116e7a76ba08feb47f5b43da.jpg",
    wcr8: "d6839da9b5adaf690786c28dc4052d8f/cab67b395ace8daa-57/s250x400/12f08334642f1c1e21936cc13526d925a64915cc.jpg",
    sky0: "2b774be0c70b65ffe32886b1ce919d95/b7377bcc4fe837d1-54/s250x400/62325b33f62be7a66e468c80b2b9cea8bf0575ab.jpg",
    sky2: "3239f13c4fda984175d6ce48e9abb0c0/b7377bcc4fe837d1-5a/s250x400/5d2d37857c27a326359500ac6db3686a8a482d9b.jpg",
    sky3: "4c37c114901497f8f499e6c7e3fc19d6/b7377bcc4fe837d1-03/s250x400/f678428d03031775e42a77b315b3fa0e85811861.jpg",
    sky4: "4ebe87d54f0c02614016d8b794bcfc5e/b7377bcc4fe837d1-8f/s250x400/3e0ca53faf95a6ac69890ff34ad5d0de80c8f6a2.jpg",
    sky5: "34a1f8e39ed460688742ca3fc080b4b6/b7377bcc4fe837d1-b1/s250x400/80cc59b5f98ebeb60d0b361f83fd482174c56535.jpg",
    sky6: "abae791683af2df4f78be40d2aa6b2b7/b7377bcc4fe837d1-c9/s250x400/c30c83f83a82d93840b9ad0dd73508d2e55ebd17.jpg",
    sky7: "158b6b5c0b686ad56e287afc890fc27d/b7377bcc4fe837d1-03/s250x400/9c442e7693b3cb72bc3a663c4b842661c6147794.jpg",
    sky8: "3a6bd5fdf6318a3478c4f6ae1326e127/b7377bcc4fe837d1-0c/s250x400/004ac5ddbb5c1a27b2ab68b7337127fb48f8b8dd.jpg",
  };
  window.SOL_IC = function (k) {
    return I[k] ? T + I[k] : "";
  };
})();

/* =====================================================================
   SOLARIA - il sapere delle stelle
   Segni, Case, Elementi, Ordini, il sistema "Sotto le Stelle" (Forged in the Dark)
   e il cielo vero di oggi: il Sole nel suo segno, la Luna, le fasi, l'oroscopo del giorno.
   Tutto in window.SOL, usato da schede, homepage, Firmamento e manuale.
   ===================================================================== */
(function () {
  "use strict";
  var IC = window.SOL_IC || function () { return ""; };
  /* ---------- gli Elementi ---------- */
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
    ["Vapore", ["fuoco", "acqua"], "Nebbia, calore umido, ciò che vela e scotta."],
    ["Tempesta di sabbia", ["aria", "terra"], "Polvere che acceca, erosione, il deserto che cammina."],
  ];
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
  var CLASSI = {
    taenia: ["Taenia", "Ordini parassitari", "Non cambiano forma: si nutrono di ciò che hanno gli altri."],
    mutatio: ["Mutatio", "Ordini mutanti", "Si trasformano completamente in una creatura, senza tratti umani."],
    divisus: ["Divisus", "Ordini ibridi", "Restano in parte Fae: ali, occhi, corna o serpi sul corpo umano."],
  };
  var ORDERS = [
    ord("vampiro", "Vampiro", "taenia", "bere il sangue di un altro Fae", "Zanne, velocità e sensi da predatore. Nessuna forma animale: il mostro è già dentro.", [
      ["Velocità del predatore", "Una volta per scena agisci prima che chiunque possa reagire: una corsa, una presa, una fuga. Nessuno ti segue a piedi."],
      ["La tua Fonte", "Scegli un Fae come tua Fonte (con o senza il suo consenso: le stelle giudicheranno). Nutrirti di lui ti toglie 2 Esaurimento in più, e lo senti ovunque sia."],
      ["Sensi della notte", "+1 dado a Braccare e a Osservare quando ascolti un battito, un respiro o il sangue che scorre."],
    ]),
    ord("sirena", "Sirena", "taenia", "nutrirsi delle emozioni altrui", "Squame d’argento sulla pelle e un richiamo che smuove le emozioni. Respirano anche sott’acqua.", [
      ["Il Richiamo", "Quando Ammali puoi accendere un’emozione precisa (paura, desiderio, fiducia, tristezza): +1 effetto. Chi è Coercito o ha uno scudo mentale resiste."],
      ["Leggere i cuori", "Una volta per scena chiedi allo staff quale emozione domina una persona davanti a te. Ti dirà la verità."],
      ["Figlia della marea", "In acqua respiri, vedi e ti muovi come a terra: +1 dado a Destreggiarsi e Sgattaiolare."],
    ]),
    ord("drago", "Drago", "mutatio", "toccare l’oro", "Un drago enorme, squame, ali e fuoco. Raro, temuto, con una Gilda tutta sua.", [
      ["Forma di Drago", "Ti trasformi: voli, sputi il fuoco del drago, la tua stazza conta. Scatenare in forma di drago ha effetto Notevole."],
      ["Il tesoro", "Tieni sempre addosso dell’oro: una volta al giorno toccarlo ti toglie 1 Esaurimento, anche nel mezzo di una scena."],
      ["Sangue di drago", "Il fuoco comune non ti ferisce. Contro il fuoco elementale resisti con +1 dado."],
    ]),
    ord("lupo", "Lupo Mannaro", "mutatio", "correre sotto la luna", "Un grande lupo dal pelo del colore dei capelli. Il branco è tutto: gerarchia, gioco, coccole.", [
      ["Il branco", "Quando aiuti un membro del tuo branco non spendi Esaurimento, e il tuo aiuto vale +1 effetto."],
      ["Il fiuto", "+1 effetto a Braccare e Osservare quando usi l’olfatto: paura, bugie, chi è passato di qui."],
      ["Luna piena", "Nelle notti di luna piena (le trovi nel Firmamento) la prima resistenza della scena non costa Esaurimento."],
    ]),
    ord("pegaso", "Pegaso", "mutatio", "volare tra le nuvole", "Un cavallo alato con un corno scintillante, nei colori pastello del cielo. Ottimisti, esuberanti, in mandria.", [
      ["Polvere di stelle", "Una volta per scena il tuo scintillio abbaglia: chi ti guarda perde il prossimo turno o tu hai +1 dado per Sgattaiolare via."],
      ["La mandria", "Quando voli con altri Pegasi, ognuno di voi ha +1 dado a Destreggiarsi e a Frequentare."],
      ["Il corno", "Il tuo corno buca le illusioni: +1 effetto per vedere attraverso inganni, travestimenti e magia d’Aria."],
    ]),
    ord("arpia", "Arpia", "divisus", "volare alla luce del sole", "Ali enormi che spuntano dalla schiena, artigli, vista acutissima. Restano Fae dal collo in giù, o quasi.", [
      ["Ali", "Voli in forma Fae, anche con qualcuno in braccio. +1 dado a Destreggiarsi in volo."],
      ["Occhio del rapace", "Vedi un dettaglio a centinaia di metri: +1 effetto a Osservare all’aperto e di giorno."],
      ["Picchiata", "Attacchi dall’alto con +1 effetto. Se manchi, sei esposto: posizione peggiore."],
    ]),
    ord("medusa", "Medusa", "divisus", "guardarsi negli specchi", "Serpi al posto dei capelli e uno sguardo che pietrifica, per qualche istante.", [
      ["Sguardo di pietra", "Una volta per scena chi incrocia i tuoi occhi resta paralizzato per un respiro: abbastanza per agire per primo, o per fuggire."],
      ["Le serpi", "Le tue serpi sentono le vibrazioni: non puoi essere colto di sorpresa alle spalle."],
      ["Riflessi", "Con uno specchio in mano vedi ciò che hai dietro e intorno: +1 dado a Osservare e a Sgattaiolare."],
    ]),
    ord("ciclope", "Ciclope", "divisus", "guardare i ricordi", "Un solo occhio, al centro della fronte quando si mostra. Legge le menti e ci entra.", [
      ["Leggere i ricordi", "Fissando qualcuno negli occhi vedi un suo ricordo. Se resiste, è un’azione contrastata (Studiare contro la sua volontà)."],
      ["Mente blindata", "+1 dado per resistere a Coercizione, Sirene e magia mentale."],
      ["Memoria perfetta", "Ricordi tutto ciò che hai visto: una volta per giocata chiedi allo staff un dettaglio di una scena passata."],
    ]),
    ord("sfinge", "Sfinge", "divisus", "leggere libri", "Ali di sfinge e sapere millenario. Chi legge, per loro, vive.", [
      ["Vivere le pagine", "Quando leggi un libro lo vivi come se ci fossi stato: Studiare su un argomento di cui hai letto ha effetto Notevole."],
      ["L’enigma", "Poni un indovinello: chi non risponde non può mentirti per il resto della scena."],
      ["Archivio vivente", "Una volta per giocata conosci già la risposta a una domanda di storia, leggi o magia antica."],
    ]),
    ord("minotauro", "Minotauro", "divisus", "correre in un labirinto", "Corna, forza e un senso dell’orientamento che non sbaglia mai.", [
      ["Il filo", "Non ti perdi mai: nelle gallerie, nei boschi, nei palazzi. +1 effetto a Sgattaiolare e Braccare al chiuso."],
      ["Carica", "Scatenare in corsa ha +1 effetto: porte, muri, persone."],
      ["Testa dura", "+1 dado per resistere a ferite fisiche e a colpi alla testa."],
    ]),
    ord("cerbero", "Cerbero", "mutatio", "mangiare l’aconito", "Un mastino a tre teste. Guardiani nati, fedeli e velenosi.", [
      ["Tre teste", "Vedi in tre direzioni: non puoi essere sorpreso, e +1 dado a Osservare."],
      ["Morso velenoso", "Il tuo morso indebolisce: chi è morso agisce con un dado in meno fino a fine scena."],
      ["Il guardiano", "Puoi prendere su di te la conseguenza destinata a qualcuno che proteggi."],
    ]),
    ord("grifone", "Grifone", "mutatio", "imparare qualcosa di nuovo", "Testa e ali d’aquila, corpo di leone. Curiosi, orgogliosi, instancabili.", [
      ["Fame di sapere", "+1 dado a Studiare. Quando scopri qualcosa di davvero nuovo, togli 1 Esaurimento."],
      ["Artigli e ali", "In forma di grifone voli e combatti con +1 effetto."],
      ["Occhio d’aquila", "Leggi una mappa, un campo, una stanza al primo sguardo: +1 effetto a Osservare."],
    ]),
    ord("leone", "Leone di Nemea", "mutatio", "crogiolarsi al sole", "Un leone dorato dal manto quasi impenetrabile. Carisma, orgoglio e branco.", [
      ["Carisma del branco", "+1 effetto a Dominare quando parli davanti a un gruppo."],
      ["Manto di Nemea", "La tua pelle ferma lame e artigli: le ferite fisiche sono ridotte di un livello, una volta per scena."],
      ["Ruggito", "Una volta per scena tutti i nemici minori fuggono o si fermano."],
    ]),
    ord("ratto", "Ratto Tiberiano", "mutatio", "dormire in un nido", "Un topo grande quanto un gatto, dal fiuto infallibile. Sottovalutati, e lo sanno.", [
      ["Fiuto del pericolo", "Una volta per scena lo staff ti avverte prima che qualcosa vada storto."],
      ["Firme magiche", "Annusi la magia: riconosci chi ha lanciato un incantesimo e quando."],
      ["Ovunque", "Entri dove nessuno entra: +1 effetto a Sgattaiolare in forma di ratto."],
    ]),
    ord("centauro", "Centauro", "divisus", "galoppare in campo aperto", "Metà Fae e metà cavallo. Arcieri, astronomi, leggende quasi estinte.", [
      ["Galoppo", "Sei più veloce di qualunque Fae a piedi: +1 dado a Destreggiarsi in fuga o all’inseguimento."],
      ["L’arco", "Colpisci da lontano con +1 effetto."],
      ["Letto nelle stelle", "+1 dado a Studiare quando interroghi il cielo. Il Favore delle Stelle per te vale due volte al giorno."],
    ], true),
    ord("fenice", "Fenice", "divisus", "stare vicino al fuoco", "Ali di fiamma che nascono dalla schiena. Si credeva estinta da più di mille anni: è tornata nel sangue dei Vega.", [
      ["Fuoco della Fenice", "Il tuo fuoco nasce dal Sole: brucia anche chi è immune al fuoco, spezza incantesimi e maledizioni. Scatenare o Incanalare con il fuoco della fenice ha effetto Notevole."],
      ["Lo scudo di fiamma", "Sotto la pelle arde una barriera: sei immune alla Coercizione e alla magia mentale (Sirene, Ciclopi, inganni)."],
      ["Il Canto", "Una volta per giocata il tuo uccello di fuoco canta: gli alleati in scena tolgono 2 Esaurimento e ignorano il dolore fino a fine scena."],
    ], true),
  ];
  /* ---------- il sistema: Sotto le Stelle (Forged in the Dark) ---------- */
  var ATTR = [
    ["luna", "Luna", "intuito · mente e mistero", "☽", [
      ["braccare", "BRA", "Braccare", "seguire tracce, cacciare, trovare chi si nasconde"],
      ["studiare", "STU", "Studiare", "ricercare, analizzare, ricordare la teoria"],
      ["osservare", "OSS", "Osservare", "notare, sorvegliare, prevedere un pericolo"],
      ["plasmare", "PLA", "Plasmare", "pozioni, cristalli, rune, oggetti incantati"],
    ]],
    ["sole", "Sole", "vigore · corpo e potere", "☉", [
      ["destreggiarsi", "DES", "Destreggiarsi", "agilità, volo, mani svelte, schivare"],
      ["sgattaiolare", "SGA", "Sgattaiolare", "muoversi non visti, entrare dove non si deve"],
      ["combattere", "COM", "Combattere", "colpire, parare, duellare, proteggere"],
      ["scatenare", "SCA", "Scatenare", "magia grezza, forza bruta, distruzione"],
    ]],
    ["stelle", "Stelle", "volontà · cuore e presenza", "✦", [
      ["incanalare", "INC", "Incanalare", "magia elementale fine, sentire la magia, le stelle"],
      ["dominare", "DOM", "Dominare", "imporsi, intimidire, comandare, sfidare"],
      ["frequentare", "FRE", "Frequentare", "contatti, feste, intrighi, sapere chi conta"],
      ["ammaliare", "AMM", "Ammaliare", "sedurre, convincere, mentire con grazia"],
    ]],
  ];
  var ACTIONS = [];
  ATTR.forEach(function (A) {
    A[4].forEach(function (x) {
      ACTIONS.push({ k: x[0], s: x[1], n: x[2], d: x[3], a: A[0] });
    });
  });
  var POTENZA = ["", "Fioca", "Luminosa", "Radiosa", "Celeste", "Regale"];
  var CREPE = ["Spietato", "Ossessionato", "Instabile", "Gelido", "Paranoico", "Temerario", "Malinconico", "Vendicativo"];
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
    var good = ACTIONS[Math.floor(r() * ACTIONS.length)],
      bad = ACTIONS[Math.floor(r() * ACTIONS.length)];
    if (bad === good) bad = ACTIONS[(ACTIONS.indexOf(good) + 5) % ACTIONS.length];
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
  window.SOL = {
    EL: EL,
    EL_ORDER: EL_ORDER,
    AFFINITA: AFFINITA,
    SIGNS: SIGNS,
    HOUSES: HOUSES,
    ORDERS: ORDERS,
    CLASSI: CLASSI,
    ATTR: ATTR,
    ACTIONS: ACTIONS,
    POTENZA: POTENZA,
    CREPE: CREPE,
    MESI: MESI,
    signOfDate: signOfDate,
    parseBirth: parseBirth,
    signByText: signByText,
    sunSign: function (t) {
      return signOfLon(sunLon(t || Date.now()));
    },
    moonSign: function (t) {
      return signOfLon(moonLon(t || Date.now()));
    },
    sunLon: sunLon,
    moonLon: moonLon,
    moonPhase: moonPhase,
    nextFull: nextFull,
    nextNew: nextNew,
    nextTurn: nextTurn,
    term: term,
    daysTo: daysTo,
    horoscope: horoscope,
    bond: bond,
    icon: IC,
    orderOf: function (s) {
      s = String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (!s) return null;
      if (/mannar|werewol|\blup/.test(s)) return ORDERS[3];
      if (/nemea|leon/.test(s)) return ORDERS[12];
      if (/ratt|tiberian/.test(s)) return ORDERS[13];
      for (var i = 0; i < ORDERS.length; i++) if (s.indexOf(ORDERS[i].k) >= 0 || s.indexOf(ORDERS[i].n.toLowerCase()) >= 0) return ORDERS[i];
      if (/vamp/.test(s)) return ORDERS[0];
      if (/siren/.test(s)) return ORDERS[1];
      if (/drag/.test(s)) return ORDERS[2];
      if (/pegas/.test(s)) return ORDERS[4];
      if (/arpi|harp/.test(s)) return ORDERS[5];
      if (/phoen|fenic/.test(s)) return ORDERS[15];
      return null;
    },
    elementsOf: function (s) {
      s = String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (/tutti|quattro|all four|4 element/.test(s)) return EL_ORDER.map(function (k) { return EL[k]; });
      var out = [];
      if (/fuoco|fire/.test(s)) out.push(EL.fuoco);
      if (/acqua|water/.test(s)) out.push(EL.acqua);
      if (/aria|air/.test(s)) out.push(EL.aria);
      if (/terra|earth/.test(s)) out.push(EL.terra);
      return out;
    },
    houseOf: function (s) {
      s = String(s || "").toLowerCase();
      for (var i = 0; i < HOUSES.length; i++) if (s.indexOf(HOUSES[i].k) >= 0) return HOUSES[i];
      return null;
    },
  };
})();

/* anno a Zodiac Academy: "Primo anno" ... "Quarto anno"; "diplomato", "docente" restano come sono */
var INC_ORD = ["", "Primo", "Secondo", "Terzo", "Quarto"];
function incLevelTier() {
  return "";
}
function incYear(c) {
  c = c || {};
  var a = String(c.anno || "").trim();
  if (!a) return "";
  var n = parseInt(a, 10);
  if (n >= 1 && n <= 4) return INC_ORD[n] + " anno";
  if (/matricol|fresh/i.test(a)) return "Primo anno";
  return /anno|diplom|docen|nessun/i.test(a) ? a.charAt(0).toUpperCase() + a.slice(1) : a.charAt(0).toUpperCase() + a.slice(1) + " anno";
}
window.incYear = incYear;
window.incLevelTier = incLevelTier;
/* il segno: dal campo "Segno" o dalla data di nascita */
function solSign(c) {
  c = c || {};
  var S = window.SOL;
  if (!S) return null;
  var s = S.signByText(c.segno);
  if (s) return s;
  var b = S.parseBirth(c.nascita);
  return b ? S.signOfDate(b.m, b.d) : null;
}
window.solSign = solSign;
/* sottotitolo del personaggio: "“Rey” · Casa Ignis · Quarto anno" oppure "Docente · Corona" */
function olfSub(c, v) {
  c = c || {};
  v = v || {};
  var out = [];
  if (c.alias) out.push("“" + c.alias + "”");
  var y = incYear(c);
  if (v.n && v.n <= 4) out.push(v.name);
  else if (c.regno) out.push(c.regno);
  if (y) out.push(y);
  if (out.length < 2) {
    var g = v.n ? v.short || v.name : c.villaggio || "";
    if (g && out.indexOf(g) < 0) out.push(g);
  }
  return out.join(" · ");
}
window.olfSub = olfSub;
/* ruolo: studente, docente, corona e consiglio, clan, cittadino */
function excSide(c) {
  var raw = String((c && c.regno) || "").trim(),
    s = raw
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
  if (!s) return null;
  var n = raw.charAt(0).toUpperCase() + raw.slice(1);
  if (/erede|principe|principess|\bre\b|regina|corona|reale|consiglier|celest/.test(s)) return { k: "cor", n: n };
  if (/student|matricol|allievo|allieva|cadett/.test(s)) return { k: "stu", n: n };
  if (/docent|professor|preside|istruttor|allenator|guaritor|bibliotecar|personale/.test(s)) return { k: "doc", n: n };
  if (/clan|fratellanza|oscura|gang|lunar|ombr|ribell|ninf/.test(s)) return { k: "cla", n: n };
  return { k: "civ", n: n };
}
window.excSide = excSide;
window.incRole = excSide;
/* il simbolo di un Elemento: i triangoli alchemici */
var SOL_ELG_PATHS = {
  fuoco: '<path d="M12 4 21 19H3z"/>',
  aria: '<path d="M12 4 21 19H3z"/><path d="M6.6 13.2h10.8"/>',
  acqua: '<path d="M12 20 3 5h18z"/>',
  terra: '<path d="M12 20 3 5h18z"/><path d="M6.6 10.8h10.8"/>',
};
function solElGlyph(k, cls) {
  return '<svg class="sol-elg' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">' + (SOL_ELG_PATHS[k] || SOL_ELG_PATHS.fuoco) + "</svg>";
}
window.SOL_ELG = solElGlyph;
/* i segni come testo (non emoji) */
function solSym(s) {
  return s ? s.sym + "︎" : "";
}
window.SOL_SYM = solSym;
/* cartellini sotto il nome: segno, Ordine, Elementi */
function olfChips(c) {
  c = c || {};
  var S = window.SOL,
    a = [];
  var sg = solSign(c);
  if (sg) a.push('<span class="sol-chip-sg" title="' + olfEsc(sg.n) + '"><i>' + solSym(sg) + "</i>" + olfEsc(sg.n) + "</span>");
  var o = S && S.orderOf(c.ordine);
  if (o || c.ordine) a.push('<span class="sol-chip-or' + (o && o.rare ? " is-rare" : "") + '">' + olfEsc(o ? o.n : c.ordine) + "</span>");
  var els = S ? S.elementsOf(c.elementi) : [];
  if (els.length)
    a.push(
      '<span class="sol-chip-el" title="' + olfEsc(els.map(function (e) { return e.n; }).join(", ")) + '">' +
        els
          .map(function (e) {
            return '<i style="--ec:' + e.c + '">' + solElGlyph(e.k) + "</i>";
          })
          .join("") +
        "</span>",
    );
  var s = excSide(c);
  if (!s && !a.length) return "";
  return '<div class="olf-chips">' + (s ? '<span class="ex-al is-' + s.k + '">' + olfEsc(s.n) + "</span>" : "") + a.join("") + "</div>";
}

function tcGroup(u, fb) {
  var g = (u && u.group) || {};
  if (/admin|founder/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Amministrazione";
  if (/moderat/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Moderazione";
  return (+g.id && g.name) || fb || "";
}
/* foto da Unsplash (licenza Unsplash): il colore lo regola la skin */
function olfPhoto(id, w) {
  return id ? "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=62&auto=format&fit=crop" : "";
}
var tcPhoto = olfPhoto;
/* le fotografie delle sezioni (Unsplash): una sola, grande */
function solPh(id, w) {
  return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=62&auto=format&fit=crop";
}
var WG_CONFIG = {
  fullBar: true,
  bark: false,
  partners: [],
  title: "Solaria",
  absenceTopic: "",
  minChars: 0,
  tagline: "Un regno accanto al nostro",
  banner: "",
  banners: [],
  nav: [
    { label: "Il Libro delle Stelle", href: "/?f=65115753", icon: "book" },
    { label: "Il Firmamento", href: "/?sol=firmamento", icon: "star" },
    { label: "Il Registro", href: "/?f=65115754", icon: "scroll" },
  ],
  railLogo: "",
  rail: [
    { group: "Solaria" },
    { label: "Il Cancello", href: "/", icon: "home" },
    { label: "Bacheca delle Stelle", href: "/?f=65083409", icon: "bell" },
    { label: "Il Libro delle Stelle", href: "/?f=65115753", icon: "book" },
    { label: "Il Firmamento", href: "/?sol=firmamento", icon: "star" },
    { group: "Il gioco" },
    { label: "Il Registro", href: "/?f=65115754", icon: "scroll" },
    { label: "Personaggi", href: "/?act=Members", icon: "users" },
    { label: "Prestavolti", href: "/?f=65115755", icon: "mask" },
    { label: "Legami e richieste", href: "/?f=65115756", icon: "tag" },
    { group: "Archivi" },
    { label: "Giocate concluse", href: "/?f=65123506", icon: "archive" },
    { label: "Chiacchiere", href: "/?f=65123504", icon: "moon" },
  ],
  icons: {
    quill: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    banner: "M6 3v18M6 4h12l-3 4 3 4H6",
    mask: "M4 6c3-1 5-1 8 0 3-1 5-1 8 0v5c0 5-4 9-8 9s-8-4-8-9zM8 11h2M14 11h2M9 16c2 1 4 1 6 0",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    flame: "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
    horn: "M3 10v4h3l7 5V5L6 10zM16 8.5a5 5 0 0 1 0 7M19 6a8 8 0 0 1 0 12",
    poll: "M5 20V11M12 20V4M19 20v-6",
    move: "M5 12h14M13 6l6 6-6 6",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    mark: "M6 3h12v18l-6-5-6 5z",
    close: "M6 6l12 12M18 6L6 18",
    down: "M6 9l6 6 6-6",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
    orbit: "M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 12c0-2.5 4-4.5 9-4.5s9 2 9 4.5-4 4.5-9 4.5-9-2-9-4.5z",
    crown: "M4 17.5 3 7.5l5 4 4-7 4 7 5-4-1 10zM4 20.5h16",
    feather: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
  },
  /* il Libro delle Stelle: i capitoli del manuale, in ordine (discussione, titolo, sottotitolo, icone) */
  codex: {
    section: "65115753",
    chapters: [
      ["81309328", "Regolamento", "Le leggi del cielo", "u65"],
      ["81309327", "Solaria", "Il regno, la Corona, la nuova era", "sol8"],
      ["81309326", "Zodiac Academy", "Risveglio, Case, campus e anno", "sol7"],
      ["81309325", "La Magia", "Elementi, Potenza, Coercizione, Ombra", "fir5"],
      ["81309324", "Gli Ordini", "Le creature nel sangue e i loro Doni", "j0"],
      ["81309323", "Le Stelle", "Segni, oroscopo e Legami Stellari", "s26"],
      ["81309322", "Sotto le Stelle", "Il sistema di gioco", "p47"],
      ["81309321", "Il modello della scheda", "La carta natale da copiare", "c79"],
    ],
  },
  hiddenSections: [],
  stripCategories: [],
  housesPage: "",
  gameCategories: [],
  realmCategories: [],
  guideCategory: "",
  avatars: true,
  kingdoms: {},
  groups: {
    Amministratore: { acc: "#D9B46A", motto: "Consiglio Celeste", icon: "crown" },
    Moderatore: { acc: "#D9B46A", motto: "Consiglio Celeste", icon: "help" },
    Staff: { acc: "#D9B46A", motto: "Consiglio Celeste", icon: "crown" },
    Players: { acc: "#A9B8E8", motto: "Sotto le stelle", icon: "users" },
    Readers: { acc: "#8E8AA6", motto: "Osservatori", icon: "eye" },
  },
  registryTopic: "",
  doneSection: "65123506",
  sheetSections: ["65123507", "65123508"],
  /* quanti personaggi puo' avere un account (schede approvate e in revisione) */
  pgLimit: 6,
  turnSections: [
    "65123486", "65123487", "65123488", "65123489", "65123490", "65123491", "65123492", "65123493", "65123494",
    "65123495", "65123496", "65123497", "65123498",
    "65123499", "65123500", "65123501", "65123502", "65123503",
  ],
  hiddenUsers: [],
  credits: [
    ["Skin e codice", "Skylark"],
    ["Ambientazione", "Solaria nel 2026&ndash;2027, con personaggi originali. Ispirato a Zodiac Academy di Caroline Peckham e Susanne Valenti (contenuto fan, non ufficiale), con un tocco di Fate: The Winx Saga"],
    ["Sistema di gioco", "Sotto le Stelle, regolamento casalingo basato su Blades in the Dark (Forged in the Dark, licenza CC BY 3.0)"],
    ["Icone", "soeurdelune e darleygraphs (Tumblr)"],
    ["Fotografie", "Unsplash"],
    ["Caratteri", "Instrument Serif, Manrope, Newsreader, Syncopate e DM Mono (Google Fonts)"],
    ["Piattaforma", "ForumFree"],
  ],
  /* gruppi di sezioni: sottotitolo e numero sull'insegna */
  catInfo: {
    "il cancello": ["Annunci, presentazioni e amici", "N° 01"],
    "le effemeridi": ["Regole, schede, volti e legami", "N° 02"],
    "zodiac academy": ["Il campus sopra Tucana, con l’Orbe al centro", "N° 03"],
    "le quattro case": ["Aria, Fuoco, Terra, Acqua \u00b7 e la Coppa delle Case", "N° 04"],
    "il regno di solaria": ["Oltre il cancello di ferro: citt\u00e0, corte, clan e il mondo mortale", "N° 05"],
    "fuori dal cielo": ["Fuori dal personaggio", "N° 06"],
  },
  /* sezioni: una fotografia, una battuta, il colore e l'Elemento per le Case */
  sections: {
    f65083409: { img: solPh("1765448642340-0503bbba1c73"), quote: "Quando il cielo ha qualcosa da dire, lo dice qui." },
    f65115751: { img: solPh("1543332164-6e82f355badc"), quote: "Ogni Fae ha un primo giorno. Il tuo comincia con un nome." },
    f65115752: { img: solPh("1621275471769-e6aa344546d5"), quote: "Altri cieli, la stessa notte." },
    f65115753: { img: solPh("1419640303358-44f0d27f48e7"), quote: "Prima del Risveglio, si legge." },
    f65115754: { img: solPh("1768119997334-bc76e6f60e7d"), quote: "Ogni stella ha un nome. Scrivi il tuo." },
    f65123507: { img: solPh("1768119997334-bc76e6f60e7d"), quote: "Il segno è stato letto: da qui in poi, la tua stella brilla." },
    f65123508: { img: solPh("1768119997334-bc76e6f60e7d"), quote: "Le stelle stanno ancora decidendo." },
    f65115755: { img: solPh("1744189578759-5103cc188897"), quote: "Due stelle non hanno mai lo stesso volto." },
    f65115756: { img: solPh("1560815407-a4de6753e670"), quote: "Nessuno brilla da solo." },
    f65123486: { img: solPh("1767570059803-4d2b6214641b"), quote: "Tutte le strade del campus finiscono sotto la cupola." },
    f65123487: { img: solPh("1786666339568-1f251ca890b9"), quote: "Qui si impara a non chiedere perché." },
    f65123488: { img: solPh("1587397070638-81d3cce10435"), quote: "Parla piano: i libri ascoltano." },
    f65123489: { img: solPh("1727034394040-0377258a5791"), quote: "Il cielo non mente. Chi lo legge, a volte sì." },
    f65123490: { img: solPh("1783056098759-486a958c6cbf"), quote: "Mescola piano: le fiale ricordano." },
    f65123491: { img: solPh("1659633874076-82f57ba8b486"), quote: "Ogni ferita racconta qualcosa. Qui la ascoltano." },
    f65123492: { img: solPh("1767667536883-e7705918f2ed"), quote: "Il corpo prima, la magia dopo." },
    f65123493: { img: solPh("1679391029864-d46f366a456b"), quote: "Si vince in quattro, si perde da soli." },
    f65123494: { img: solPh("1506452305024-9d3f02d1c9b5"), quote: "Se senti piangere, non rispondere." },
    f65123495: { img: solPh("1660487061250-4b21d1835987"), kick: "Aria · Casa I", quote: "Nessuna gabbia regge il vento.", acc: "#C9D9EE" },
    f65123496: { img: solPh("1571142191114-feec5c22f686"), kick: "Fuoco · Casa II", quote: "Chi brucia, brilla.", acc: "#EE8452" },
    f65123497: { img: solPh("1759188534271-be7832eff679"), kick: "Terra · Casa III", quote: "Le radici reggono il cielo.", acc: "#9CC27F" },
    f65123498: { img: solPh("1766499179537-3590e0a1c50c"), kick: "Acqua · Casa IV", quote: "Sotto la superficie, tutto.", acc: "#6FA9EA" },
    f65123499: { img: solPh("1783584732212-f3228740c739"), quote: "Il fine settimana comincia dove finisce il cancello." },
    f65123500: { img: solPh("1571534980863-05f4c9e55568"), quote: "Sotto i lampadari, i coltelli non si vedono." },
    f65123501: { img: solPh("1791524579032-acad813abee9"), quote: "Scegli un clan, o un clan sceglierà te." },
    f65123502: { img: solPh("1514969655361-1dbc3731d4cc"), quote: "Il regno è più grande di quanto ti abbiano detto." },
    f65123503: { img: solPh("1685391691429-d1a2e354cc42"), quote: "Laggiù nessuno guarda le stelle. Peccato." },
    f65123504: { img: solPh("1605472878388-32446ae9a869"), quote: "Fuori dal personaggio, sotto lo stesso cielo." },
    f65123505: { img: solPh("1528870884180-5649b20f6435"), quote: "Le stelle barano. Tu no." },
    f65123506: { img: solPh("1681301865120-7c74657dc01a"), quote: "Quello che è stato scritto, resta." },
  },
};

(function (c) {
  var b = c.banners || [];
  if (!c.banner && b.length) c.banner = b[Math.floor(Math.random() * b.length)];
  if (/[?&]pag=/.test(document.URL)) document.documentElement.classList.add("wg-custom-page");
})(window.WG_CONFIG);
(function () {
  "use strict";
  var AMP = "&";
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  /* le Case di Zodiac Academy (campo "Casa") e, per chi non e' studente, l'appartenenza:
     docenti, Corona e Consiglio, clan, cittadini, mortali. svg = simbolo originale disegnato in codice */
  var LC = "";
  function god(k, n, rn, name, land, c, re, svg, short) {
    return { k: k, n: n, re: re, name: name, short: short || name, land: land, kanji: rn, c: c, f: LC, svg: svg };
  }
  var VILL = [
    god("aer", 1, "A", "Casa Aer", "Aria · la torre sulla scogliera", "#C9D9EE", /\baer\b|casa aer|aria/, '<path d="M12 4 21 19H3z"/><path d="M6.6 13.2h10.8"/>', "Aer"),
    god("ignis", 2, "I", "Casa Ignis", "Fuoco · la fortezza di pietra calda", "#EE8452", /ignis|fuoco/, '<path d="M12 4 21 19H3z"/>', "Ignis"),
    god("terra", 3, "T", "Casa Terra", "Terra · le stanze nella collina", "#9CC27F", /casa terra|^terra|terra$/, '<path d="M12 20 3 5h18z"/><path d="M6.6 10.8h10.8"/>', "Terra"),
    god("aqua", 4, "Q", "Casa Aqua", "Acqua · le cupole sul lago", "#6FA9EA", /aqua|acqua/, '<path d="M12 20 3 5h18z"/>', "Aqua"),
    god("docenti", 5, "D", "Il Corpo Docente", "Professori, allenatori e personale dell’Accademia", "#D9C89A", /docent|professor|personale|facolt|preside/, '<path d="M3 6.5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z"/><path d="M12 7v12.5"/>', "Docenti"),
    god("corona", 6, "C", "La Corona e il Consiglio", "Il Palazzo delle Anime, i Consiglieri Celesti, la corte", "#E9C46A", /corona|consiglio|corte|palazzo|reale|royal/, '<path d="M4 17.5 3 7.5l5 4 4-7 4 7 5-4-1 10z"/><path d="M4 20.5h16"/>', "Corona"),
    god("clan", 7, "L", "I Clan di Alestria", "La Fratellanza Lunare, gli Oscura e chi vive di notte", "#B48CE0", /clan|fratellanza|oscura|lunar|alestria|gang/, '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>', "Clan"),
    god("cittadini", 8, "S", "Cittadini di Solaria", "Tucana, la capitale, le terre del regno", "#C7B49A", /cittadin|civil|solaria|tucana/, '<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>', "Cittadini"),
    god("mortali", 9, "M", "Il Regno Mortale", "Chi vive (o si nasconde) nel mondo senza magia", "#9DB1C2", /mortal|umano|terra degli uomini/, '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>', "Mortali"),
  ];
  var NUKE = { k: "altro", name: "Altra stella", short: "Altro", land: "Chi non appartiene a nessuna Casa, o finge", kanji: "✦", c: "#B8B3CC", svg: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>' };
  var NONE = { k: "none", name: "", short: "", land: "", kanji: "✦", c: "#D9B46A", svg: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>' };
  function glyph(v) {
    v = v || NONE;
    return v.svg
      ? '<svg class="olf-sym" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + v.svg + "</svg>"
      : v.kanji;
  }
  window.OLF_GODS = VILL;
  window.OLF_GLYPH = glyph;
  var STATS = [];
  var CONDS = [];
  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function num(v) {
    var m = String(v || "")
      .replace(",", ".")
      .match(/[0-9]+([.][0-9]+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }
  function prof(mid) {
    return "/?act=Profile" + AMP + "MID=" + mid;
  }
  function villageOf(c) {
    c = c || {};
    var t = fold(c.villaggio);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(t)) return VILL[i];
    if (t && !/^(nessun|-|—)/.test(t)) return NUKE;
    /* senza Casa: si guarda il ruolo */
    var r = fold(c.regno);
    if (/docent|professor|preside|personale/.test(r)) return VILL[4];
    if (/erede|consiglier|corona|re\b|regina|principe|principess|corte/.test(r)) return VILL[5];
    if (/clan|fratellanza|oscura/.test(r)) return VILL[6];
    return null;
  }
  function crest(v, cls) {
    return '<span class="al-crest' + (cls ? " " + cls : "") + '" style="--vc:' + v.c + '"><i>' + glyph(v) + "</i></span>";
  }
  function ago(t) {
    if (!t) return "";
    var s = (Date.now() - t) / 1000;
    if (s < 3600) return s < 60 ? "adesso" : Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    if (s < 172800) return "ieri";
    if (s < 2592000) return Math.floor(s / 86400) + " giorni fa";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function dateIt(iso) {
    var t = Date.parse(iso);
    if (isNaN(t)) return "";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function maxOf(v) {
    var s = String(v || ""),
      m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
    if (m) return +m[2];
    var n = num(s);
    return isNaN(n) ? 0 : n;
  }
  var BMOVES = {};
  function snum(v) {
    var m = String(v == null ? "" : v)
      .replace(/−/g, "-")
      .match(/[-+]?\s*[0-9]+/);
    return m ? parseInt(m[0].replace(/\s+/g, ""), 10) : NaN;
  }
  function sgn(n) {
    return isNaN(n) ? "-" : n > 0 ? "+" + n : String(n);
  }
  function statRaw(c) {
    c = c || {};
    return STATS.map(function (s) {
      return snum(c[s[0]]);
    });
  }
  function statVals(c) {
    return statRaw(c).map(function (n) {
      return isNaN(n) ? 0 : Math.max(0, Math.min(5, n + 2));
    });
  }
  function radar() {
    return "";
  }
  /* SOTTO LE STELLE (regolamento casalingo basato su Blades in the Dark): tre attributi
     (Luna, Sole, Stelle), dodici azioni da 0 a 4 ("Incanalare: 2" nella scheda), Esaurimento
     da 0 a 9, fino a quattro Crepe, la Potenza da 1 a 5. Sempre in vista sotto il ritratto. */
  function dots(n, max) {
    var s = "";
    for (var i = 1; i <= max; i++) s += '<i class="' + (i <= n ? "on" : "") + '"></i>';
    return s;
  }
  function clampN(v, max) {
    var n = snum(v);
    return isNaN(n) ? NaN : Math.max(0, Math.min(max, n));
  }
  function statTiles(c, small) {
    c = c || {};
    var S = window.SOL,
      ATTR = (S && S.ATTR) || [];
    var any = 0,
      cols = "";
    ATTR.forEach(function (A) {
      var rows = "",
        rating = 0;
      A[4].forEach(function (k) {
        var n = clampN(c[k[0]], 4);
        if (isNaN(n)) n = 0;
        else any++;
        if (n > 0) rating++;
        rows += small
          ? '<span title="' + k[2] + " " + n + '"><em>' + k[1] + "</em><u>" + dots(n, 4) + "</u></span>"
          : '<div class="so-act' + (n ? "" : " is-zero") + '"><span><b>' + k[2] + "</b><small>" + k[3] + "</small></span><u>" + dots(n, 4) + "</u><strong>" + n + "</strong></div>";
      });
      cols += small
        ? '<div class="so-at" data-a="' + A[0] + '"><b><i>' + A[3] + "</i>" + A[1] + "<s>" + rating + "</s></b>" + rows + "</div>"
        : '<section class="so-attr" data-a="' + A[0] + '"><header><i class="so-attr-g">' + A[3] + "</i><b>" + A[1] + "</b><small>" + A[2] + '</small><span class="so-rating" title="Valore dell&rsquo;attributo: le azioni con almeno un punto">' + rating + "</span></header>" + rows + "</section>";
    });
    var ex = clampN(c.esaurimento, 9),
      po = clampN(c.potenza, 5),
      cr = String(c.crepe || "")
        .split(/\s*[,;·]\s*/)
        .filter(function (x) {
          return x && !/^(nessuna|-|—)$/i.test(x);
        });
    if (!any && isNaN(ex) && isNaN(po) && !cr.length) return "";
    function meter(lbl, n, max, cls, note) {
      if (isNaN(n)) n = 0;
      return (
        '<div class="so-meter ' + cls + (n >= max ? " is-full" : "") + '" title="' + lbl + ": " + n + "/" + max + '"><span>' + lbl + "</span><u>" + dots(n, max) + "</u><b>" + n + "<small>/" + max + "</small></b>" +
        (note && !small ? "<em>" + note + "</em>" : "") +
        "</div>"
      );
    }
    var potName = S && !isNaN(po) ? S.POTENZA[po] || "" : "";
    var meters =
      (isNaN(po) ? "" : meter("Potenza", po, 5, "is-po", potName ? "Potenza " + potName.toLowerCase() + ": quanta magia scorre in te" : "")) +
      meter("Esaurimento", ex, 9, "is-ex", ex >= 9 ? "Svuotato: la magia si spegne, arriva una Crepa" : "Si spende per spingersi oltre e per resistere");
    if (small) return '<div class="ex-stats is-mini so-st">' + (any ? '<div class="so-mini">' + cols + "</div>" : "") + '<div class="so-meters">' + meters + "</div></div>";
    var crepe = "";
    for (var i = 0; i < 4; i++) crepe += '<span class="' + (cr[i] ? "on" : "") + '">' + (cr[i] ? olfEsc(cr[i]) : "&mdash;") + "</span>";
    return (
      '<div class="ex-stats is-big so-big">' +
      (any ? '<div class="so-attrs">' + cols + "</div>" : "") +
      '<div class="so-meters is-big">' + meters +
      '<div class="so-crepe" title="Alla quarta Crepa la stella si spegne: il personaggio lascia il gioco attivo"><span class="so-crepe-k">Crepe</span>' + crepe + "</div></div></div>"
    );
  }
  window.INC_CORR = function () {
    return "";
  };
  window.INC_PROF = function () {
    return NaN;
  };
  function fatigue() {
    return "";
  }
  function conds() {
    return "";
  }
  function principles() {
    return null;
  }
  function balVal() {
    return NaN;
  }
  function balance() {
    return "";
  }
  function growth() {
    return "";
  }
  /* righe speciali in fondo ai post di gioco: "Luogo:" e "Esaurimento:" */
  function postState(tbl) {
    if (!tbl) return null;
    var cell = tbl.querySelectorAll("td");
    cell = cell[cell.length - 1];
    if (!cell) return null;
    var st = {},
      lines = [],
      cur = [];
    Array.prototype.slice.call(cell.childNodes).forEach(function (n) {
      cur.push(n);
      if (n.nodeName === "BR") {
        lines.push(cur);
        cur = [];
      }
    });
    if (cur.length) lines.push(cur);
    lines.forEach(function (ns) {
      var t = ns
          .map(function (n) {
            return n.textContent || "";
          })
          .join("")
          .replace(/\s+/g, " ")
          .trim(),
        m = t.match(/^(luogo|esaurimento|ferite)\s*:\s*(.*)$/i);
      if (!m) return;
      st[fold(m[1])] = m[2].trim();
      ns.forEach(function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    });
    if (!Object.keys(st).length) return null;
    var last = cell.lastChild;
    while (last && (last.nodeName === "BR" || (last.nodeType === 3 && !last.textContent.trim()))) {
      var p = last.previousSibling;
      cell.removeChild(last);
      last = p;
    }
    return st;
  }
  function stateHtml(c, st) {
    if (!st) return "";
    var h = "";
    if (st.esaurimento) {
      var n = clampN(st.esaurimento, 9);
      if (!isNaN(n)) h += '<div class="so-meter is-ex is-post' + (n >= 9 ? " is-full" : "") + '"><span>Esaurimento</span><u>' + dots(n, 9) + "</u><b>" + n + "<small>/9</small></b></div>";
    }
    if (st.ferite) h += '<p class="so-hurt"><span>Ferite</span>' + olfEsc(st.ferite) + "</p>";
    return h;
  }
  function villageByText(s) {
    s = fold(s);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(s)) return VILL[i];
    return null;
  }
  window.NR = {
    VILL: VILL,
    NUKE: NUKE,
    NONE: NONE,
    STATS: STATS,
    fold: fold,
    num: num,
    prof: prof,
    villageOf: villageOf,
    villageByText: villageByText,
    crest: crest,
    glyph: glyph,
    ago: ago,
    dateIt: dateIt,
    maxOf: maxOf,
    statVals: statVals,
    radar: radar,
    snum: snum,
    sgn: sgn,
    statRaw: statRaw,
    fatigue: fatigue,
    conds: conds,
    balance: balance,
    principles: principles,
    balVal: balVal,
    statTiles: statTiles,
    growth: growth,
    postState: postState,
    stateHtml: stateHtml,
    BMOVES: BMOVES,
  };
})();

/* ===== OLTRE LA FOSCHIA - REGISTRO DEI PERSONAGGI: un solo caricamento per tutti i personaggi ===== */
(function () {
  function run(W) {
    if (W.alRegDone) return;
    W.alRegDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AL = window.NR || {},
      AMP = W.AMP || "&";
    var TID = String(C.registryTopic || "");
    if (!TID || !window.fetch || !window.DOMParser) return;
    var KEY = "al-reg1",
      AKEY = "al-acct1",
      TTL = 18e5,
      MARK = "NRREG1:",
      SECS = (C.sheetSections || []).map(String);
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function parseDoc(doc) {
      var p = one(".topic li.post table.color", doc) || one("li.post .color", doc);
      if (!p) return null;
      var s = p.textContent || "",
        i = s.indexOf(MARK);
      if (i < 0) return null;
      var a = s.indexOf("{", i),
        b = s.lastIndexOf("}");
      if (a < 0 || b < a) return null;
      try {
        var o = JSON.parse(s.slice(a, b + 1));
        return o && o.list ? o : null;
      } catch (e) {
        return null;
      }
    }
    var BID = d.body.id,
      here = BID === "topic" && param(location.search, "t") === TID;
    /* ----- lettura del registro (una pagina, tenuta per 30 minuti) ----- */
    var pending = null;
    function load(force) {
      if (here) {
        var r0 = parseDoc(d);
        W.store(KEY, { t: Date.now(), r: r0 });
        return P(r0);
      }
      var hit = W.store(KEY);
      if (!force && hit && hit.t > Date.now() - TTL) return P(hit.r || null);
      if (pending) return pending;
      pending = fetch("/?t=" + TID, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          W.store(KEY, { t: Date.now(), r: r });
          return r;
        })
        .catch(function () {
          return null;
        })
        .then(function (r) {
          pending = null;
          return r;
        });
      return pending;
    }
    function usable(r) {
      return r && r.t && r.list;
    }
    /* Aprendo Schedario o Approvate il registro si rilegge subito (al massimo ogni 2 minuti). */
    (function () {
      var f = param(location.search, "f");
      if (!f)
        all(".nav a").forEach(function (a) {
          var x = param(a.getAttribute("href"), "f");
          if (x) f = x;
        });
      if (!here && f && SECS.indexOf(f) > -1) {
        var hit = W.store(KEY);
        if (hit && hit.t < Date.now() - 12e4) W.store(KEY, { t: 0, r: null });
      }
    })();
    /* ----- dati dell'account (nome, avatar, gruppo) dall'API, a gruppi ----- */
    var AQ = {},
      timer = null;
    function acct(mid) {
      mid = String(mid);
      var c = W.store(AKEY) || {},
        u = c[mid];
      if (u && u.t > Date.now() - TTL) return P(u);
      if (AQ[mid]) return AQ[mid].p;
      var res,
        p = new Promise(function (r) {
          res = r;
        });
      AQ[mid] = { p: p, r: res };
      if (!timer) timer = setTimeout(flush, 0);
      return p;
    }
    function flush() {
      timer = null;
      var q = AQ,
        ids = Object.keys(q);
      AQ = {};
      P(W.apiUsers(ids))
        .then(function (us) {
          var c = W.store(AKEY) || {},
            by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = by[id] || {},
              o = { t: Date.now(), n: u.nickname || "", a: u.avatar || "", g: tcGroup(u, ""), m: u.messages || "" };
            c[id] = o;
            q[id].r(o);
          });
          var ks = Object.keys(c);
          if (ks.length > 300)
            ks.sort(function (a, b) {
              return c[a].t - c[b].t;
            })
              .slice(0, ks.length - 300)
              .forEach(function (k) {
                delete c[k];
              });
          W.store(AKEY, c);
        })
        .catch(function () {
          ids.forEach(function (id) {
            q[id].r({ n: "", a: "", g: "" });
          });
        });
    }
    /* ----- da qui in poi tutto il sito legge i personaggi dal registro ----- */
    var oldChar = W.getChar,
      oldIdx = W.sheetIndex;
    W.registry = load;
    W.sheetIndex = function () {
      return load().then(function (r) {
        if (!usable(r)) return oldIdx();
        var m = {};
        r.list.forEach(function (x) {
          if (x.s) m[String(x.m)] = x.s;
        });
        return m;
      });
    };
    W.getChar = function (mid) {
      mid = String(mid);
      return load().then(function (r) {
        if (!usable(r)) return oldChar(mid);
        var e = null;
        r.list.forEach(function (x) {
          if (String(x.m) === mid) e = x;
        });
        return acct(mid).then(function (u) {
          var c = {};
          if (e && e.s && e.s.ok && e.c)
            Object.keys(e.c).forEach(function (k) {
              c[k] = e.c[k];
            });
          c.mid = mid;
          c.nick = u.n || c.player || "";
          c.ava = u.a || "";
          c.gruppo = u.g || "";
          c.msg = u.m || "";
          if (e && e.s) c.sheet = e.s;
          return c;
        });
      });
    };
    /* ----- pagina del registro ----- */
    function isStaff() {
      var b = d.body.className;
      return /(^| )admin( |$)/.test(b) || /(^| )g1( |$)/.test(b);
    }
    function villageOf(c) {
      return AL.villageOf ? AL.villageOf(c) : null;
    }
    function page() {
      if (!here) return;
      var tp = one(".topic"),
        first = one("li.post", tp);
      if (!tp || !first) return;
      var r = parseDoc(d) || { v: 1, t: 0, list: [] };
      first.classList.add("al-reg-raw");
      var box = el("section", "al-reg");
      var list = one("ol.List", tp);
      (list && list.parentNode ? list.parentNode : tp).insertBefore(box, list || tp.firstChild);
      render(box, r);
      if (isStaff()) staffBox(box, r);
    }
    function render(box, r) {
      var ok = (r.list || []).filter(function (x) {
          return x.s && x.s.ok && x.c && x.c.nome;
        }),
        vills = {},
        none = 0;
      ok.forEach(function (x) {
        var v = villageOf(x.c);
        if (v) vills[v.k] = (vills[v.k] || 0) + 1;
        else none++;
      });
      var chips = (AL.VILL || [])
        .filter(function (v) {
          return vills[v.k];
        })
        .map(function (v) {
          return (
            '<button type="button" class="al-reg-chip" data-v="' + esc(v.k) + '" style="--vc:' + v.c + '"><b>' + vills[v.k] + "</b>" + esc(v.name) + "</button>"
          );
        })
        .join("");
      if (none) chips += '<button type="button" class="al-reg-chip" data-v="-"><b>' + none + "</b>Senza casa</button>";
      box.innerHTML =
        '<header class="al-reg-head"><span class="al-kick">Lo Schedario</span><h2>Registro dei personaggi</h2><p>' +
        (ok.length
          ? "<b>" + ok.length + "</b> " + (ok.length === 1 ? "personaggio approvato" : "personaggi approvati")
          : "Ancora nessun personaggio nel registro.") +
        (r.t ? " · aggiornato " + esc(AL.ago ? AL.ago(r.t) : "") : "") +
        "</p></header>" +
        (ok.length
          ? '<div class="al-reg-tools"><input type="search" class="al-reg-q" placeholder="Cerca per nome, casa o giocatore" aria-label="Cerca nel registro"><div class="al-reg-chips"><button type="button" class="al-reg-chip is-on" data-v="">Tutti</button>' +
            chips +
            "</div></div>"
          : "") +
        '<div class="al-reg-grid"></div><div class="al-reg-staff"></div>';
      var grid = one(".al-reg-grid", box);
      ok.sort(function (a, b) {
        return (b.s.fame ? 1 : 0) - (a.s.fame ? 1 : 0) || String(a.c.nome).localeCompare(String(b.c.nome));
      });
      ok.forEach(function (x) {
        var c = x.c,
          v = villageOf(c),
          card = el("a", "al-reg-card" + (x.s.fame ? " is-fame" : ""));
        card.href = x.s.href;
        card.setAttribute("data-v", v ? v.k : "-");
        card.setAttribute("data-q", String([c.nome, c.casata, c.ruolo, c.villaggio, c.player].join(" ")).toLowerCase());
        if (v) card.style.setProperty("--vc", v.c);
        card.innerHTML =
          '<span class="al-reg-pic">' +
          (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(String(c.nome).charAt(0)) + "</i>") +
          (x.s.fame ? '<em title="Importante">★</em>' : "") +
          '</span><span class="al-reg-id"><b>' +
          esc(c.nome) +
          "</b><small>" +
          esc([c.ruolo, v ? v.name : c.villaggio].filter(Boolean).join(" · ")) +
          "</small>" +
          (c.casata ? "<span>Casata " + esc(c.casata) + "</span>" : "") +
          '<span class="al-reg-pl" data-mid="' +
          esc(x.m) +
          '">Interpretato da …</span></span>';
        grid.appendChild(card);
        acct(x.m).then(function (u) {
          var s = one(".al-reg-pl", card);
          if (s) s.textContent = "Interpretato da " + (u.n || c.player || "?");
        });
      });
      var q = one(".al-reg-q", box),
        cur = "";
      function filt() {
        var t = q ? q.value.trim().toLowerCase() : "";
        all(".al-reg-card", grid).forEach(function (cd) {
          var okV = !cur || cd.getAttribute("data-v") === cur,
            okQ = !t || cd.getAttribute("data-q").indexOf(t) > -1;
          cd.hidden = !(okV && okQ);
        });
      }
      if (q) q.addEventListener("input", filt);
      all(".al-reg-chip", box).forEach(function (b) {
        b.addEventListener("click", function () {
          cur = b.getAttribute("data-v");
          all(".al-reg-chip", box).forEach(function (x) {
            x.classList.toggle("is-on", x === b);
          });
          filt();
        });
      });
    }
    /* ----- strumenti dello staff: controllo e aggiornamento ----- */
    function grab(fid, ok) {
      var out = [];
      function pg(st) {
        return fetch("/?f=" + fid + (st ? AMP + "st=" + st : ""), { credentials: "same-origin" })
          .then(W.decodePage)
          .then(function (html) {
            var doc = new DOMParser().parseFromString(html, "text/html"),
              next = 0;
            all(".forum .big_list > li", doc).forEach(function (li) {
              var m = (li.className.match(/\bm(\d+)\b/) || [])[1],
                t = (li.className.match(/\bt(\d+)\b/) || [])[1],
                a = one(".web a", li);
              if (!m || !a || t === TID || li.classList.contains("annuncio")) return;
              if (/modello|regolamento|leggere|istruzioni|registro/i.test(tx(a))) return;
              out.push({ mid: m, href: a.getAttribute("href"), title: tx(a), ok: ok, fame: li.classList.contains("importante"), n: out.length });
            });
            all('a[href*="st="]', doc).forEach(function (a) {
              var h = a.getAttribute("href") || "";
              if (param(h, "f") !== fid) return;
              var s = +param(h, "st");
              if (s > st && (!next || s < next)) next = s;
            });
            return next ? pg(next) : out;
          });
      }
      return pg(0);
    }
    function lists() {
      return Promise.all(
        SECS.map(function (f, i) {
          return grab(f, i === 0);
        }),
      ).then(function (ls) {
        var map = {},
          order = [];
        ls.forEach(function (l) {
          l.forEach(function (x) {
            if (!map[x.mid]) {
              map[x.mid] = x;
              order.push(x.mid);
            }
          });
        });
        return order.map(function (m) {
          return map[m];
        });
      });
    }
    function staffBox(box, r) {
      var sb = one(".al-reg-staff", box);
      sb.innerHTML =
        '<div class="al-reg-adm"><div><b>Strumenti dello staff</b><p class="al-reg-msg">Controllo le schede…</p></div><button type="button" class="al-reg-go">Aggiorna registro</button></div>';
      var msg = one(".al-reg-msg", sb),
        go = one(".al-reg-go", sb);
      lists()
        .then(function (L) {
          var have = {},
            now = {};
          (r.list || []).forEach(function (x) {
            have[x.m] = x.s && x.s.ok ? "ok" : "wait";
          });
          L.forEach(function (x) {
            now[x.mid] = x.ok ? "ok" : "wait";
          });
          var add = 0,
            gone = 0,
            moved = 0;
          Object.keys(now).forEach(function (m) {
            if (!have[m]) add++;
            else if (have[m] !== now[m]) moved++;
          });
          Object.keys(have).forEach(function (m) {
            if (!now[m]) gone++;
          });
          var diff = add + gone + moved;
          msg.textContent = !r.t
            ? "Il registro è vuoto: premi il tasto per crearlo."
            : diff
              ? "Da aggiornare: " +
                [add ? add + " nuove" : "", moved ? moved + " approvate o spostate" : "", gone ? gone + " tolte" : ""].filter(Boolean).join(", ") +
                ". Le modifiche dentro le schede non si vedono da qui: aggiorna anche dopo averle cambiate."
              : "Nessuna scheda nuova o tolta. Se hai modificato una scheda, aggiorna comunque.";
          if (diff || !r.t) go.classList.add("is-hot");
        })
        .catch(function () {
          msg.textContent = "Non riesco a controllare le schede adesso.";
        });
      go.addEventListener("click", function () {
        if (go.disabled) return;
        go.disabled = true;
        msg.textContent = "Raccolgo le schede…";
        update(function (i, n) {
          msg.textContent = "Leggo le schede: " + i + " di " + n + "…";
        })
          .then(function (n) {
            msg.textContent = "Registro aggiornato: " + n + " personaggi. Ricarico…";
            W.store(KEY, { t: 0, r: null });
            setTimeout(function () {
              location.reload();
            }, 900);
          })
          .catch(function (e) {
            go.disabled = false;
            msg.textContent = "Aggiornamento non riuscito: " + (e && e.message ? e.message : "errore") + ".";
          });
      });
    }
    function update(progress) {
      return lists()
        .then(function (L) {
          var i = 0,
            out = [];
          function step() {
            if (i >= L.length) return P(out);
            var x = L[i++];
            progress(i, L.length);
            var e = { m: x.mid, s: { mid: x.mid, href: x.href, title: x.title, ok: x.ok, fame: x.fame, n: x.n } };
            if (!x.ok) {
              out.push(e);
              return step();
            }
            return fetch(x.href, { credentials: "same-origin" })
              .then(W.decodePage)
              .then(function (html) {
                var c = W.readSheetDoc ? W.readSheetDoc(new DOMParser().parseFromString(html, "text/html")) : null;
                if (c) {
                  delete c.galleria;
                  e.c = c;
                }
                out.push(e);
              })
              .catch(function () {
                out.push(e);
              })
              .then(function () {
                return new Promise(function (res) {
                  setTimeout(res, 250);
                });
              })
              .then(step);
          }
          return step();
        })
        .then(function (list) {
          return write({ v: 1, t: Date.now(), list: list }).then(function () {
            return list.filter(function (x) {
              return x.s.ok;
            }).length;
          });
        });
    }
    function ascii(s) {
      return s.replace(/[\u007f-￿\[\]<>&\/]/g, function (ch) {
        return "\\u" + ("000" + ch.charCodeAt(0).toString(16)).slice(-4);
      });
    }
    function write(data) {
      var ed = null;
      all("li.post", one(".topic"))
        .slice(0, 1)
        .forEach(function (li) {
          all("a", li).forEach(function (a) {
            if (/CODE=08/.test(a.getAttribute("href") || "")) ed = a.getAttribute("href");
          });
        });
      if (!ed) return Promise.reject(new Error("manca il tasto Modifica"));
      var json = JSON.stringify(data).replace(/"(?:[^"\\]|\\.)*"/g, function (x) {
        return ascii(x);
      });
      var body =
        "Elenco dei personaggi approvati, aggiornato dallo staff con il tasto Aggiorna registro. Non modificare questo messaggio a mano.\n[code]" +
        MARK +
        json +
        "[/code]";
      return fetch(ed, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html"),
            ta = one("textarea[name=Post]", doc),
            f = ta && ta.form;
          if (!f) throw new Error("modulo di modifica non trovato");
          var ps = new FormData();
          [].forEach.call(f.elements, function (e) {
            if (!e.name || e.disabled) return;
            var t = (e.type || "").toLowerCase();
            if (t === "file" || t === "button" || t === "reset" || t === "image") return;
            if (t === "submit") {
              if (/submit/i.test(e.name)) ps.append(e.name, e.value);
              return;
            }
            if ((t === "checkbox" || t === "radio") && !e.checked) return;
            ps.append(e.name, e.name === "Post" ? body : e.value);
          });
          var act = new URL(f.getAttribute("action") || location.pathname, location.href);
          if (act.origin !== location.origin) throw new Error("indirizzo del modulo inatteso");
          return fetch(act.href, { method: "POST", credentials: "same-origin", body: ps });
        })
        .then(function (res) {
          if (!res.ok) throw new Error("il forum ha risposto " + res.status);
          return fetch("/?t=" + TID, { credentials: "same-origin" });
        })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          if (!r || r.t !== data.t) throw new Error("il messaggio non risulta aggiornato");
          return r;
        });
    }
    function boot() {
      setTimeout(function () {
        W.safe(page);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function brand() {
    var bar = document.querySelector(".wg-topbar");
    if (!bar || bar.querySelector(".al-brand")) return;
    var a = document.createElement("a");
    a.className = "al-brand";
    a.href = "/";
    a.innerHTML =
      '<span class="al-brand-plate al-mark" aria-hidden="true"></span><span class="al-brand-name"><span class="so-wm">Solaria</span><small>Zodiac Academy \u00b7 <span data-sol-ic="y">' + new Date().getFullYear() + '</span></small></span>';
    bar.insertBefore(a, bar.firstChild);
    var t = document.querySelector(".wg-theme-btn"),
      right = bar.querySelector("ul.right");
    if (t && right && !right.querySelector(".al-theme")) {
      var li = document.createElement("li");
      li.className = "al-theme";
      var b = document.createElement("button");
      b.type = "button";
      b.title = "Notte stellata / giorno solare";
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      b.addEventListener("click", function () {
        t.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
      li.appendChild(b);
      right.appendChild(li);
    }
  }
  function go() {
    brand();
    setTimeout(brand, 400);
    setTimeout(brand, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
(function () {
  function run(W) {
    if (W.al3Done) return;
    W.al3Done = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(tag, cls, html) {
      var e = d.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      crest = AL.crest,
      ago = AL.ago,
      dateIt = AL.dateIt,
      maxOf = AL.maxOf,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function sec(fid) {
      return "/?f=" + fid;
    }
    var IC = {
      clan: '<path d="M12 21v-6"/><path d="M5 9a7 7 0 0 1 14 0c0 3-3 6-7 6s-7-3-7-6z"/><path d="M12 15V5"/>',
      rank: '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 12h8"/><path d="M3 12H1M23 12h-2"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      gate: '<path d="M3 6h18M5 10h14M7 6v15M17 6v15"/>',
      pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
      chakra: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
      stamina: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      scroll: '<path d="M7 4h10a3 3 0 0 1 0 6H7"/><path d="M7 4a3 3 0 0 0 0 6v8a2 2 0 0 0 2 2h9"/><path d="M11 14h5"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
      grid: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
      spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/>',
      dna: '<path d="M7 3c0 7 10 7 10 14M17 3c0 7-10 7-10 14M8 7h8M8 13h8M7 21h0M17 21h0"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      posts: '<path d="M4 5h16v11H9l-5 4z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      prev: '<path d="M15 18l-6-6 6-6"/>',
      next: '<path d="M9 6l6 6-6 6"/>',
      similar: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
      print: '<path d="M6 9V3h12v6"/><path d="M6 18H4v-7h16v7h-2"/><path d="M8 14h8v7H8z"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      quote: '<path d="M6 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6"/>',
      text: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      dot: '<circle cx="12" cy="12" r="2"/>',
      shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
      water: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
      bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      earth: '<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
      yin: '<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    };
    function ico(n, cls) {
      return '<svg class="al3-i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.dot) + "</svg>";
    }
    var ELEM = [
      [/fuoco|katon/, "fire", "#E8743B"],
      [/vento|futon|fuuton/, "wind", "#8FCB9B"],
      [/acqua|suiton/, "water", "#6FA8D9"],
      [/fulmine|raiton/, "bolt", "#C9B8FF"],
      [/terra|doton/, "earth", "#C29A6B"],
      [/yin|yang|in-yo|onmyo/, "yin", "#E8D48A"],
    ];
    function parts(v) {
      return String(v || "")
        .split(/[,;\/]+/)
        .map(function (x) {
          return x.trim();
        })
        .filter(Boolean);
    }
    function none(v) {
      return !v || /^(nessun[oa]?|-+|no|n\/a)(?![\s\S])/i.test(String(v).trim());
    }
    function chips(v, kind) {
      if (none(v)) return '<span class="al3-tag al3-tag-none">Nessuno</span>';
      return parts(v)
        .map(function (x) {
          var f = fold(x);
          for (var i = 0; i < ELEM.length; i++)
            if (ELEM[i][0].test(f)) return '<span class="al3-el" style="--ec:' + ELEM[i][2] + '">' + ico(ELEM[i][1]) + esc(x) + "</span>";
          return '<span class="al3-tag">' + ico(kind) + esc(x) + "</span>";
        })
        .join("");
    }
    function tabs(box) {
      var btns = all(".al3-tab", box),
        panes = all(".al3-pane", box);
      btns.forEach(function (b, i) {
        b.addEventListener("click", function () {
          btns.forEach(function (x, j) {
            x.setAttribute("aria-selected", String(i === j));
          });
          panes.forEach(function (p, j) {
            p.hidden = i !== j;
          });
        });
      });
    }
    function paras(lines) {
      var out = [],
        cur = [];
      (lines || []).forEach(function (l) {
        if (l) cur.push(esc(l));
        else if (cur.length) {
          out.push(cur.join(" "));
          cur = [];
        }
      });
      if (cur.length) out.push(cur.join(" "));
      return out
        .map(function (p) {
          return "<p>" + p + "</p>";
        })
        .join("");
    }
    var LAST = {};
    function pools(c, st) {
      var h = AL.stateHtml(c, st, true);
      return h ? '<div class="al3-pools av-pools">' + h + "</div>" : "";
    }
    function cardHtml(c, mid, game, st) {
      c = c || {};
      var sh = c.sheet,
        staff = /amministrat|moderat|staff/i.test(c.gruppo || "");
      var who =
        '<a class="al-pc-acc" href="' +
        esc(prof(mid)) +
        '">' +
        (c.ava ? '<img src="' + esc(c.ava) + '" alt="">' : "") +
        "<span>Interpretato da <b>" +
        esc(c.nick || "") +
        "</b></span>" +
        (staff ? "<em>" + esc(c.gruppo) + "</em>" : "") +
        "</a>";
      if (!c.nome || !sh)
        return (
          '<div class="al-pc-pic al-pc-nopic">' +
          crest(NONE, "al-crest-big") +
          '</div><div class="al-pc-name"><span>Senza scheda</span><small>Personaggio non ancora creato</small></div>' +
          who
        );
      var v = villageOf(c) || NONE;
      return (
        '<div class="al-pc-pic">' +
        (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : '<span class="al-me-ph">' + esc(c.nome.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>" +
        '<div class="al-pc-name"><a href="' +
        esc(sh.href) +
        '">' +
        esc(c.nome) +
        "</a><small>" +
        esc(olfSub(c, v)) +
        "</small></div>" +
        olfChips(c) +
        AL.statTiles(c, true) +
        (game ? '<div class="al-pc-bars">' + AL.stateHtml(c, st, true) + "</div>" : "") +
        who
      );
    }
    function card(li, mid, game) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al-pc", td)) return;
      td.classList.add("al-has-pc");
      var shell = el("div", "al-pc is-loading");
      td.insertBefore(shell, td.firstChild);
      var st = li._avst || null;
      P(window.OLF_PG ? window.OLF_PG.charFor(li, mid, game) : W.getChar(mid))
        .then(function (c) {
          var v = villageOf(c) || NONE;
          shell.innerHTML = cardHtml(c, mid, game, st);
          if (game && c && c.nome) ribMood(li, c);
          shell.classList.remove("is-loading");
          shell.style.setProperty("--vc", v.c);
          li.style.setProperty("--vc", v.c);
        })
        .catch(function () {
          shell.classList.remove("is-loading");
        });
    }
    function narr(tbl) {
      var cells = tbl.querySelectorAll("td"),
        cell = cells[cells.length - 1];
      if (!cell || cell.classList.contains("av-narr")) return;
      cell.classList.add("av-narr");
      var tw = d.createTreeWalker(cell, 4, null),
        nodes = [],
        n;
      while ((n = tw.nextNode())) nodes.push(n);
      nodes.forEach(function (t) {
        var p = t.parentNode;
        if (!p || (p.closest && p.closest("a,code,pre,.quote_top,.quote,.code,blockquote,.av-say"))) return;
        var s = t.nodeValue,
          re = /(«[^»]{1,800}»|“[^”]{1,800}”|"[^"\n]{1,800}")/g;
        if (!re.test(s)) return;
        re.lastIndex = 0;
        var fr = d.createDocumentFragment(),
          last = 0,
          m;
        while ((m = re.exec(s))) {
          if (m.index > last) fr.appendChild(d.createTextNode(s.slice(last, m.index)));
          var sp = d.createElement("span");
          sp.className = "av-say";
          sp.textContent = m[0];
          fr.appendChild(sp);
          last = re.lastIndex;
        }
        if (last < s.length) fr.appendChild(d.createTextNode(s.slice(last)));
        p.replaceChild(fr, t);
      });
      var f = cell.firstChild;
      while (f && f.nodeType === 3 && !f.nodeValue.trim()) {
        var nx = f.nextSibling;
        cell.removeChild(f);
        f = nx;
      }
    }
    function editMark(li) {
      var bar = one(".al3-pbar-r", li);
      if (!bar || one(".al3-edited", bar)) return;
      var sp = one("tr.center > td.right span.edit", li),
        info = "";
      if (sp) {
        info = tx(sp).replace(/^modificato da\s*/i, "");
        var p = sp.previousSibling;
        while (p && (p.nodeName === "BR" || (p.nodeType === 3 && !p.nodeValue.trim()))) {
          var pr = p.previousSibling;
          p.parentNode.removeChild(p);
          p = pr;
        }
        sp.parentNode.removeChild(sp);
      }
      var m = info.match(/^(.*?)\s+-\s+(.+)$/),
        who = m ? m[1] : info,
        when = m ? m[2] : "";
      var b = el("span", "al3-edited" + (sp ? " is-on" : ""));
      b.setAttribute("tabindex", "0");
      b.setAttribute("data-av-tip", sp ? "Modificato|" + [who ? "da " + who : "", when].filter(Boolean).join(" · ") : "Mai modificato");
      b.setAttribute("aria-label", sp ? "Modificato da " + info : "Mai modificato");
      b.innerHTML = ico("edited");
      var pc = one(".al3-pcount", bar);
      bar.insertBefore(b, pc ? pc.nextSibling : bar.firstChild);
    }
    function ribBottom(li, n, place) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-b", td)) return;
      var r = el("div", "av-rib av-rib-b");
      r.innerHTML =
        '<span class="av-rib-n"><small>N°</small>' + n + "</span><i></i>" + (place ? '<span class="av-rib-p">' + ico("pin") + esc(place) + "</span>" : "");
      tbl.parentNode.insertBefore(r, tbl.nextSibling);
    }
    function ribMood(li, c) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-m", td)) return;
      var us = String((c && c.galleria) || "").match(/https?:\/\/[^\s,;]+/g) || [];
      if (!us.length) return;
      var r = el("div", "av-rib av-rib-m");
      r.innerHTML = us
        .slice(0, 5)
        .map(function (u) {
          return '<span><img src="' + esc(u) + '" alt="" loading="lazy"></span>';
        })
        .join("");
      tbl.parentNode.insertBefore(r, tbl);
    }
    var ACQ = [];
    function acct(li, mid) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al3-ac", td)) return;
      var nk = one(".nick a", li),
        nick = nk ? tx(nk) : "",
        g = tx(one(".u_group dd", td)),
        ps = tx(one(".u_posts dd", td));
      if (!g || /^(utente|member)/i.test(g)) g = "Nuovo arrivato";
      td.classList.add("al-has-pc", "al3-has-ac");
      var b = el("div", "al3-ac");
      b.innerHTML =
        '<a class="al3-ac-pic" href="' +
        esc(prof(mid)) +
        '"><span>' +
        esc(nick.charAt(0)) +
        '</span></a><div class="al3-ac-id"><a class="al3-ac-nick" href="' +
        esc(prof(mid)) +
        '">' +
        esc(nick) +
        '</a><span class="al3-ac-grp' +
        (/staff|amministr|moderat/i.test(g) ? " is-staff" : "") +
        '">' +
        esc(g) +
        '</span></div><div class="al3-ac-facts"><div><b>' +
        esc(ps || "0") +
        "</b><span>Messaggi</span></div></div>";
      td.insertBefore(b, td.firstChild);
      ACQ.push([mid, b]);
    }
    function acctMeta() {
      var ids = [];
      ACQ.forEach(function (x) {
        if (ids.indexOf(x[0]) < 0) ids.push(x[0]);
      });
      if (!ids.length) return;
      P(W.apiUsers(ids))
        .then(function (us) {
          var by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ACQ.forEach(function (x) {
            var u = by[String(x[0])],
              p = one(".al3-ac-pic", x[1]);
            if (u && u.avatar && p) p.innerHTML = '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">';
          });
        })
        .catch(function () {});
    }
    function metaBar(li) {
      var pm = one(".wg-pmeta", li);
      if (!pm || one(".al3-pbar", li)) return;
      var bar = el("div", "al3-pbar"),
        right = el("div", "al3-pbar-r");
      var lt = one(".lt", pm),
        rt = one(".mini_buttons.rt", pm),
        pts = one(".mini_buttons.points", pm);
      if (lt) {
        lt.classList.add("al3-pbar-l");
        bar.appendChild(lt);
      }
      if (pts) right.appendChild(pts);
      if (rt)
        all("a", rt).forEach(function (a) {
          var label = tx(a),
            t = fold(label),
            k = /caratter/.test(t)
              ? "text"
              : /modific|edit/.test(t)
                ? "edit"
                : /cita|quot/.test(t)
                  ? "quote"
                  : /elimin|cancell|delet/.test(t)
                    ? "trash"
                    : "dot";
          if (k === "text") {
            a.classList.add("al3-pcount");
            right.appendChild(a);
            return;
          }
          a.classList.add("al3-pbtn");
          a.setAttribute("title", label);
          a.setAttribute("aria-label", label);
          a.insertAdjacentHTML("afterbegin", ico(k));
          right.appendChild(a);
        });
      bar.appendChild(right);
      var tb = one(":scope > table", li);
      li.insertBefore(bar, tb || li.firstChild);
      pm.parentNode.removeChild(pm);
    }
    function tools(tp) {
      all(".navsub a.wg-btn").forEach(function (a) {
        var s = one("span", a);
        if (s) {
          a.setAttribute("title", tx(s));
          a.setAttribute("aria-label", tx(s));
        }
        a.classList.add("al3-icob");
      });
      var bar = one(".title.top", tp),
        ns = one(".navsub.top", tp);
      if (!bar || !ns || one(".al3-tools", ns)) return;
      var L = all(".left a.wg-tlink", bar),
        R = all(".right a.wg-tlink", bar),
        lb = el("div", "al3-tools al3-tools-l"),
        cb = el("div", "al3-tools al3-tools-c");
      function btn(a, k, t) {
        a.className = "al3-tbtn";
        a.setAttribute("title", t);
        a.setAttribute("aria-label", t);
        a.innerHTML = ico(k);
        return a;
      }
      if (L[0]) lb.appendChild(btn(L[0], "prev", "Discussione precedente"));
      if (L[1]) lb.appendChild(btn(L[1], "next", "Discussione successiva"));
      R.forEach(function (a) {
        if (!a.classList.contains("track")) return;
        var t = tx(a) || "Segui la discussione";
        btn(a, "bell", t).classList.add("al3-follow");
        a.insertAdjacentHTML("beforeend", "<span>" + esc(t) + "</span>");
        cb.appendChild(a);
      });
      ns.insertBefore(cb, ns.firstChild);
      ns.insertBefore(lb, ns.firstChild);
      var mb = one(".skin_tbl > table.mback", tp);
      if (mb && ns.parentNode) {
        mb.classList.add("av-thead");
        ns.parentNode.insertBefore(mb, ns);
      }
      bar.classList.add("al3-hide");
      ns.classList.add("al3-ns");
    }
    function quick(game) {
      var f = d.getElementById("newReply");
      if (!f || f.classList.contains("al3-qr")) return;
      f.classList.add("al3-qr");
      var me = W.myId && W.myId(),
        t = one(".mtitle", f);
      if (!me || !t) return;
      if (!game) {
        var ua = one("a.user" + me),
          ui = ua && one(".avatar img", ua),
          un = ua ? tx(one(".nick", ua)) : "";
        if (un)
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (ui ? '<img src="' + esc(ui.getAttribute("src")) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(un) +
              "</b></span></span>",
          );
        return;
      }
      P(W.getChar(me))
        .then(function (c) {
          if (!c || !c.nome) return;
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(c.nome) +
              "</b></span></span>",
          );
        })
        .catch(function () {});
    }
    function summary(tp, posts) {
      var mids = [],
        count = {},
        SAMPLE = {};
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/);
        if (!m) return;
        if (window.OLF_PG) window.OLF_PG.scrub(li);
        var k = m[1] + ":" + (li.getAttribute("data-pg") || "");
        if (!count[k]) {
          count[k] = 0;
          mids.push(k);
          SAMPLE[k] = li;
        }
        count[k]++;
      });
      if (!mids.length) return;
      var place = all(".nav a").pop(),
        first = one(".al3-pbar-l", posts[0]),
        views = one(".title.bottom .views", tp);
      var box = el("section", "al3-sum");
      box.innerHTML =
        '<header class="al3-sum-h"><span class="al-kick">Riepilogo</span><h3>La giocata</h3></header>' +
        '<div class="al3-sum-facts">' +
        (place ? "<div>" + ico("pin") + "<span>Luogo</span><b>" + esc(tx(place)) + "</b></div>" : "") +
        (first ? "<div>" + ico("cal") + "<span>Iniziata</span><b>" + esc(tx(first).replace(/^inviato il\s*/i, "")) + "</b></div>" : "") +
        "<div>" +
        ico("posts") +
        "<span>Messaggi</span><b>" +
        posts.length +
        "</b></div>" +
        (views ? "<div>" + ico("eye") + "<span>Visite</span><b>" + esc(tx(views).replace(/[^0-9]/g, "")) + "</b></div>" : "") +
        '</div><div class="al3-sum-who"></div>';
      var who = one(".al3-sum-who", box);
      mids.forEach(function (key) {
        var mid = key.split(":")[0];
        var row = el("div", "al3-sum-p");
        who.appendChild(row);
        P(window.OLF_PG ? window.OLF_PG.charFor(SAMPLE[key], mid) : W.getChar(mid))
          .then(function (c) {
            if (!c) return;
            var v = villageOf(c) || NONE,
              has = !!c.nome,
              href = has && c.sheet ? c.sheet.href : prof(mid);
            row.style.setProperty("--vc", v.c);
            row.innerHTML =
              '<a class="al3-sum-pic" href="' +
              esc(href) +
              '">' +
              ((has ? c.ritratto : c.ava) ? '<img src="' + esc(has ? c.ritratto : c.ava) + '" alt="">' : "") +
              "</a>" +
              '<div class="al3-sum-id"><a href="' +
              esc(href) +
              '">' +
              esc(has ? c.nome : c.nick) +
              "</a><small>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
              "</small>" +
              '<span class="al3-sum-n">' +
              count[key] +
              (count[key] === 1 ? " messaggio" : " messaggi") +
              "</span></div>" +
              (has ? pools(c, LAST[mid]) : "");
          })
          .catch(function () {});
      });
      var after = one(".title.bottom", tp) || tp.lastChild;
      (after && after.parentNode ? after.parentNode : tp).insertBefore(box, after ? after.nextSibling : null);
    }
    function sheetParse(cell) {
      cell = cell.cloneNode(true);
      all("a", cell).forEach(function (a) {
        var u = a.getAttribute("href") || "";
        if (/^https?:/i.test(u) && /^https?:/i.test(tx(a))) a.parentNode.replaceChild(d.createTextNode(u), a);
      });
      var h = cell.innerHTML
        .replace(/<b>\s*([^<]{2,40}?)\s*<\/b>/gi, "\n[b]$1[/b]\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|li)>/gi, "\n");
      var tmp = d.createElement("div");
      tmp.innerHTML = h;
      var F = {},
        S = [],
        cur = null;
      String(tmp.textContent || "")
        .split("\n")
        .forEach(function (raw) {
          var l = raw.replace(/\s+/g, " ").trim();
          if (!l) {
            if (cur) cur.body.push("");
            return;
          }
          if (/^modificato da /i.test(l)) return;
          var m = l.match(/^\[b\](.+?)\[\/b\]\s*(.*)/i);
          if (m) {
            cur = { title: m[1].trim(), body: [] };
            S.push(cur);
            if (m[2]) cur.body.push(m[2]);
            return;
          }
          if (cur) {
            cur.body.push(l);
            return;
          }
          var kv = l.match(/^([^:]{2,32}):\s*(.*)/);
          if (kv && !/^https?(?![\s\S])/i.test(kv[1])) F[fold(kv[1])] = kv[2].trim();
          else if (!F._quote) F._quote = l;
        });
      return { f: F, s: S };
    }
    function pick(F) {
      for (var i = 1; i < arguments.length; i++) if (F[arguments[i]]) return F[arguments[i]];
      return "";
    }
    function secOf(S, re) {
      for (var i = 0; i < S.length; i++) if (re.test(fold(S[i].title))) return S[i];
      return null;
    }
    function urls(s) {
      return String(s || "").match(/https?:\/\/[^\s,;]+/g) || [];
    }
    IC.edited = '<path d="M4 20h4l9-9-4-4-9 9z"/><circle cx="17.5" cy="17.5" r="4"/><path d="M17.5 15.8v1.9l1.2 1.1"/>';
    IC.home = '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>';
    IC.grow = '<path d="M12 21V10"/><path d="M12 14c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z"/>';
    IC.link = '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>';
    IC.fist =
      '<path d="M7 11V7a2 2 0 0 1 4 0v3"/><path d="M11 10V6a2 2 0 0 1 4 0v4"/><path d="M15 10V8a2 2 0 0 1 4 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 4 0"/>';
    function techCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<article class="av-tech av-tech-plain"><p>' + esc(l) + "</p></article>";
      var lv = fold(p[2] || ""),
        k = /padron|master/.test(lv) ? 3 : /pratic|practic/.test(lv) ? 2 : 1,
        nm = ["", "Appresa", "Praticata", "Padroneggiata"][k],
        ap = fold(p[1] || ""),
        st = /attac|avanz|advance/.test(ap) ? "PAS" : /difend|manovr|defend/.test(ap) ? "CON" : /elud|osserv|evade/.test(ap) ? "CRE" : "",
        bx = "";
      for (var i = 1; i <= 3; i++) bx += "<i" + (i <= k ? ' class="on"' : "") + "></i>";
      return (
        '<article class="av-tech av-tech-' +
        k +
        '"><header><h4>' +
        esc(p[0]) +
        '</h4><span class="av-lpm" title="' +
        nm +
        '"><em>' +
        bx +
        "</em>" +
        nm +
        "</span></header>" +
        (p[1] ? '<span class="av-tech-ap">' + esc(p[1]) + (st ? "<b>" + st + "</b>" : "") + "</span>" : "") +
        (p.length > 3 ? "<p>" + esc(p.slice(3).join(" | ")) + "</p>" : "") +
        "</article>"
      );
    }
    function moveCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      return (
        '<article class="al3-ab">' +
        ico("spark") +
        "<div><h4>" +
        esc(p[0]) +
        "</h4>" +
        (p[1] ? "<p>" + esc(p.slice(1).join(" | ")) + "</p>" : "") +
        "</div></article>"
      );
    }
    function connCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<div class="av-conn"><p>' + esc(l) + "</p></div>";
      return '<div class="av-conn">' + ico("link") + "<div><b>" + esc(p[0]) + "</b><p>" + esc(p.slice(1).join(" | ")) + "</p></div></div>";
    }
    function sheetLines(sx) {
      return sx
        ? sx.body
            .map(function (l) {
              return l.replace(/^[-*•]\s*/, "");
            })
            .filter(Boolean)
        : [];
    }
    function story(body) {
      var h = "",
        qa = null,
        par = [];
      function fp() {
        if (par.length) {
          h += "<p>" + par.join(" ") + "</p>";
          par = [];
        }
      }
      function fq() {
        if (qa) {
          h += '<div class="av-qa"><h5>' + qa[0] + "</h5>" + (qa[1].length ? "<p>" + qa[1].join(" ") + "</p>" : "") + "</div>";
          qa = null;
        }
      }
      (body || []).forEach(function (l) {
        l = String(l)
          .replace(/^[-*•]\s*/, "")
          .trim();
        if (!l) {
          fq();
          fp();
          return;
        }
        var m = l.match(/^([^?]{4,220}\?)\s*(.*)$/);
        if (m) {
          fp();
          fq();
          qa = [esc(m[1]), m[2] ? [esc(m[2])] : []];
          return;
        }
        if (qa) {
          qa[1].push(esc(l));
          return;
        }
        par.push(esc(l));
      });
      fq();
      fp();
      return h;
    }
    function richBody(body, head) {
      var h = "",
        ul = [],
        first = true;
      function fl() {
        if (ul.length) {
          h += '<ul class="av-ul">' + ul.join("") + "</ul>";
          ul = [];
        }
      }
      (body || []).forEach(function (l) {
        l = String(l).trim();
        if (!l) {
          fl();
          return;
        }
        var b = l.match(/^[-*•]\s*(.+)/);
        if (b) {
          ul.push("<li>" + esc(b[1]) + "</li>");
          first = false;
          return;
        }
        fl();
        var m = head && first && l.match(/^([^:]{2,48}):\s*(.*)$/);
        if (m) h += '<h4 class="av-ft-n">' + esc(m[1]) + "</h4>" + (m[2] ? "<p>" + esc(m[2]) + "</p>" : "");
        else h += "<p>" + esc(l) + "</p>";
        first = false;
      });
      fl();
      return h;
    }
    function sheetHtml(x, mid) {
      var F = x.f,
        S = x.s,
        SL = window.SOL || {};
      /* scheda di Solaria: la carta natale. Il ritratto in un arco di cattedrale con la ruota dello
         zodiaco attorno, i dati di nascita, il cielo del personaggio (segno, Elementi, Ordine),
         Sotto le Stelle, i Doni, le immagini e il racconto */
      var c = {
        villaggio: pick(F, "casa", "appartenenza", "fazione"),
        regno: pick(F, "ruolo", "status"),
        anno: pick(F, "anno", "anno accademico"),
        alias: pick(F, "soprannome"),
        eta: pick(F, "eta"),
        nascita: pick(F, "data di nascita", "nascita", "compleanno", "nato il", "nata il"),
        segno: pick(F, "segno", "segno zodiacale"),
        elementi: pick(F, "elementi", "elemento"),
        affinita: pick(F, "affinita", "affinita elementale"),
        ordine: pick(F, "ordine", "ordine fae"),
        potenza: pick(F, "potenza", "potere"),
        esaurimento: pick(F, "esaurimento", "stress"),
        crepe: pick(F, "crepe", "traumi"),
        doni: pick(F, "doni", "dono", "doni dell'ordine"),
        legame: pick(F, "legame", "legame stellare", "fonte", "branco"),
        provenienza: pick(F, "provenienza", "luogo di nascita", "citta"),
        famiglia: pick(F, "famiglia", "casata", "stirpe"),
      };
      (SL.ACTIONS || []).forEach(function (a) {
        c[a.k] = pick(F, a.k);
      });
      var v = villageOf(c) || NONE,
        name = pick(F, "nome") || "Senza nome",
        pic = urls(pick(F, "ritratto"))[0] || "",
        quote = pick(F, "citazione") || F._quote || "",
        volto = pick(F, "volto", "prestavolto"),
        side = window.excSide ? window.excSide(c) : null,
        year = window.incYear ? window.incYear(c) : "",
        sg = window.solSign ? window.solSign(c) : null,
        or = SL.orderOf ? SL.orderOf(c.ordine) : null,
        els = SL.elementsOf ? SL.elementsOf(c.elementi) : [],
        po = snum(c.potenza),
        ho = SL.houseOf ? SL.houseOf(c.villaggio) : null;
      var mood = urls(pick(F, "moodboard", "immagini", "galleria"));
      var ms = secOf(S, /^moodboard|^immagini|^galleria/);
      if (ms) mood = mood.concat(urls(ms.body.join(" ")));
      var age = c.eta ? (/^[0-9]+$/.test(c.eta.trim()) ? c.eta.trim() + " anni" : c.eta) : "";
      var SIGNS = SL.SIGNS || [];
      var si = sg ? SIGNS.indexOf(sg) : -1;
      var ec = els.length ? els[0].c : v.c;
      var h = '<div class="al3-sheet av-sheet ex-ds so-ds" style="--vc:' + v.c + ";--ec:" + ec + '">';
      /* la ruota dello zodiaco: dodici segni attorno all'arco, il proprio acceso */
      var wheel = "";
      if (SIGNS.length) {
        wheel = '<svg class="so-wheel" viewBox="-100 -100 200 200" aria-hidden="true" style="--rot:' + (si >= 0 ? -si * 30 : 0) + 'deg"><g class="so-wheel-r"><circle r="96" class="w1"/><circle r="84" class="w2"/>';
        SIGNS.forEach(function (s, i) {
          var a = (i * 30 - 90) * (Math.PI / 180),
            a2 = (i * 30 - 75) * (Math.PI / 180);
          wheel += '<line class="w3" x1="' + (84 * Math.cos(a2)).toFixed(1) + '" y1="' + (84 * Math.sin(a2)).toFixed(1) + '" x2="' + (96 * Math.cos(a2)).toFixed(1) + '" y2="' + (96 * Math.sin(a2)).toFixed(1) + '"/>';
          wheel += '<text class="' + (i === si ? "on" : "") + '" x="' + (90 * Math.cos(a)).toFixed(1) + '" y="' + (90 * Math.sin(a)).toFixed(1) + '" transform="rotate(' + i * 30 + " " + (90 * Math.cos(a)).toFixed(1) + " " + (90 * Math.sin(a)).toFixed(1) + ')">' + s.sym + "︎</text>";
        });
        wheel += "</g></svg>";
      }
      h +=
        '<header class="ex-ds-cover so-cover"><figure class="ex-ds-pic so-arch' + (pic ? "" : " is-none") + '">' + wheel +
        '<span class="so-arch-in">' + (pic ? '<img src="' + esc(pic) + '" alt="Ritratto di ' + esc(name) + '">' : "<i>" + esc(name.charAt(0)) + "</i>") + "</span>" +
        crest(v) +
        (sg ? '<figcaption class="so-arch-sg"><b>' + sg.sym + "︎</b><small>" + esc(sg.n) + "</small></figcaption>" : "") +
        "</figure>";
      h +=
        '<div class="ex-ds-id"><p class="ex-ds-k"><b>Carta natale</b><span>Registro delle Stelle</span><span>Zodiac Academy</span>' +
        (side ? '<span class="ex-al is-' + side.k + '">' + esc(side.n) + "</span>" : "") + "</p>" +
        "<h2>" + esc(name) + "</h2>" +
        '<p class="ex-ds-alias">' + esc([c.alias ? "“" + c.alias + "”" : "", v.n ? v.name : c.villaggio, year].filter(Boolean).join(" · ")) + "</p>" +
        (quote ? "<blockquote>" + esc(quote) + "</blockquote>" : "");
      h += '<dl class="ex-ds-data">';
      [
        [v.n && v.n <= 4 ? "Casa" : "Appartenenza", v.n ? v.name : c.villaggio],
        ["Ruolo", c.regno],
        ["Anno", year],
        ["Età", age],
        ["Nascita", c.nascita],
        ["Segno", sg ? sg.n + " · " + (SL.EL[sg.el] || {}).n : c.segno],
        ["Ordine", or ? or.n : c.ordine],
        ["Potenza", !isNaN(po) && SL.POTENZA ? (SL.POTENZA[Math.max(1, Math.min(5, po))] || po) + " (" + po + ")" : c.potenza],
        ["Famiglia", c.famiglia],
        ["Provenienza", c.provenienza],
        ["Volto", volto],
      ].forEach(function (t) {
        if (!t[1]) return;
        h += "<div><dt>" + t[0] + "</dt><dd>" + esc(t[1]) + "</dd></div>";
      });
      h += "</dl></div></header>";
      /* il cielo del personaggio: segno, Elementi, Ordine */
      var sky = "";
      if (sg)
        sky +=
          '<article class="so-sky-c is-sign" style="--sc:' + ((SL.EL[sg.el] || {}).c || v.c) + '"><span class="so-sky-g">' + sg.sym + "︎</span><div>" +
          '<p class="so-sky-k">Il segno &middot; ' + esc((SL.EL[sg.el] || {}).n || "") + " &middot; " + esc(sg.mode) + "</p><h4>" + esc(sg.n) + "</h4>" +
          '<p class="so-sky-m">Governato da ' + esc(sg.ruler) + ". " + esc(sg.kw.charAt(0).toUpperCase() + sg.kw.slice(1)) + ".</p>" +
          '<p class="so-sky-l"><b>Luce</b> ' + esc(sg.light) + '</p><p class="so-sky-l is-sh"><b>Ombra</b> ' + esc(sg.shadow) + "</p></div></article>";
      if (els.length)
        sky +=
          '<article class="so-sky-c is-el"><div class="so-sky-els">' +
          els
            .map(function (e) {
              return '<span style="--ec:' + e.c + '">' + (window.SOL_ELG ? window.SOL_ELG(e.k) : "") + "<b>" + esc(e.n) + "</b></span>";
            })
            .join("") +
          '</div><div><p class="so-sky-k">' + (els.length === 4 ? "Tutti e quattro gli Elementi" : els.length > 1 ? els.length + " Elementi" : "L’Elemento") + "</p>" +
          (els.length === 4 ? "<h4>Il cielo intero</h4><p class=\"so-sky-m\">Rarissimo: è il segno delle linee reali. Fuoco, Acqua, Aria e Terra rispondono tutti.</p>" : "<h4>" + esc(els.map(function (e) { return e.n; }).join(" e ")) + "</h4><p class=\"so-sky-m\">" + esc(els[0].note) + "</p>") +
          (c.affinita ? '<p class="so-sky-l"><b>Affinità</b> ' + esc(c.affinita) + "</p>" : "") +
          "</div></article>";
      if (or || c.ordine)
        sky +=
          '<article class="so-sky-c is-or' + (or && or.rare ? " is-rare" : "") + '"><span class="so-sky-g so-sky-or">' + esc((or ? or.n : c.ordine).charAt(0)) + "</span><div>" +
          '<p class="so-sky-k">L’Ordine' + (or ? " &middot; " + esc((SL.CLASSI[or.cls] || [])[0] || "") : "") + "</p><h4>" + esc(or ? or.n : c.ordine) + "</h4>" +
          (or ? '<p class="so-sky-m">' + esc(or.forma) + '</p><p class="so-sky-l"><b>Si ricarica</b> ' + esc(or.rec) + "</p>" : "") +
          "</div></article>";
      if (sky) h += '<section class="so-sky"><h3 class="al-box-h"><span>Il cielo di nascita</span>Segno, Elementi e Ordine</h3><div class="so-sky-row">' + sky + "</div></section>";
      /* Sotto le Stelle */
      var prot = AL.statTiles(c, false);
      if (prot) h += '<section class="al3-sh-sec olf-sh-doti ex-ds-sec so-prot"><h3 class="al-box-h"><span>Sotto le Stelle</span>Azioni, Potenza ed Esaurimento</h3>' + prot + "</section>";
      /* i Doni: il nome basta, l'effetto arriva dall'Ordine */
      var dn = String(c.doni || "")
        .split(/\s*[,;]\s*/)
        .filter(Boolean);
      if (dn.length) {
        var ALLD = [];
        (SL.ORDERS || []).forEach(function (o) {
          o.doni.forEach(function (g) {
            ALLD.push({ n: g[0], e: g[1], o: o });
          });
        });
        h +=
          '<section class="al3-sh-sec ex-ds-sec so-gifts-sec"><h3 class="al-box-h"><span>Doni</span>Quello che le stelle gli hanno dato</h3><div class="so-gifts">' +
          dn
            .map(function (n, i) {
              var f = fold(n),
                G = ALLD.filter(function (g) {
                  return fold(g.n) === f;
                })[0];
              return (
                '<article class="so-gift" style="--i:' + i + '"><span class="so-gift-s" aria-hidden="true">✦</span><div>' +
                '<p class="so-gift-k">' + esc(G ? "Dono dell’Ordine · " + G.o.n : "Dono personale") + "</p><h4>" + esc(G ? G.n : n) + "</h4>" +
                "<p>" + esc(G ? G.e : "Concordato con lo staff: l’effetto è scritto nella storia del personaggio.") + "</p></div></article>"
              );
            })
            .join("") +
          "</div></section>";
      }
      /* il legame e le immagini */
      var lg = c.legame,
        lgs = secOf(S, /^il legame|^legame/);
      if (mood.length || lg || lgs)
        h +=
          '<section class="ex-ds-band so-band' + (mood.length ? "" : " no-mood") + (lg || lgs ? "" : " no-side") + '">' +
          (mood.length
            ? '<div class="ex-ds-mood"><h3 class="al-box-h"><span>Costellazione</span>Immagini</h3><div class="al3-mood ex-mood n' + Math.min(9, mood.length) + '">' +
              mood
                .slice(0, 9)
                .map(function (u) {
                  return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" loading="lazy"></a>';
                })
                .join("") +
              "</div></div>"
            : "") +
          (lg || lgs
            ? '<div class="ex-ds-side so-bond"><h3 class="al-box-h"><span>Il filo</span>Legame</h3>' + (lg ? '<p class="so-bond-n">' + esc(lg) + "</p>" : "") + (lgs && sheetLines(lgs).length ? '<div class="so-bond-t">' + paras(lgs.body) + "</div>" : "") + "</div>"
            : "") +
          "</section>";
      /* racconto */
      var T = [
        ["aspetto", "Aspetto"],
        ["carattere", "Carattere"],
        ["storia", "Storia"],
        ["poteri|magia", "Magia"],
      ]
        .map(function (t) {
          return [secOf(S, new RegExp("^(" + t[0] + ")")), t[1]];
        })
        .filter(function (t) {
          return t[0];
        });
      if (T.length) {
        h += '<div class="al3-sh-tabs ex-ds-tabs"><div class="al3-tabbar" role="tablist">';
        T.forEach(function (t, i) {
          h += '<button type="button" class="al3-tab" role="tab" aria-selected="' + (i === 0) + '">' + t[1] + "</button>";
        });
        h += "</div>";
        T.forEach(function (t, i) {
          h += '<div class="al3-pane' + (t[1] === "Storia" ? " av-story" : "") + '"' + (i ? " hidden" : "") + ">" + (t[1] === "Storia" ? story(t[0].body) : paras(t[0].body)) + "</div>";
        });
        h += "</div>";
      }
      var sc = secOf(S, /^segret|^cio che non dice|^nascost/),
        cn = secOf(S, /^legami|^connession|^relazioni/);
      if (sc && sheetLines(sc).length) h += '<section class="al3-sh-sec ex-ds-sec so-secret"><h3 class="al-box-h"><span>Sotto la superficie</span>Ci&ograve; che non dice</h3><div class="av-ft">' + richBody(sc.body, true) + "</div></section>";
      h +=
        '<section class="al3-sh-sec ex-ds-sec"><h3 class="al-box-h"><span>Fili d&rsquo;oro</span>Legami</h3>' +
        (cn && sheetLines(cn).length ? '<div class="av-conns">' + sheetLines(cn).map(connCard).join("") + "</div>" : '<p class="al3-note">Legami non ancora indicati.</p>') +
        "</section>";
      h +=
        '<footer class="al3-sh-foot">' +
        ico("user") +
        '<span>Interpretato da <a href="' +
        esc(prof(mid)) +
        '"><b>' +
        esc(pick(F, "interpretato da") || "") +
        "</b></a></span>" +
        (volto ? "<span>Volto: <b>" + esc(volto) + "</b></span>" : "") +
        "</footer>";
      return h + "</div>";
    }
    function sheet(li, mid) {
      var tbl = one("tr.center > td.right table.color", li);
      if (!tbl || one(".al3-sheet", li)) return;
      li.classList.add("al-is-sheet", "al3-is-sheet");
      var box = el("div", "al3-sheet-wrap", sheetHtml(sheetParse(tbl), mid));
      tbl.parentNode.insertBefore(box, tbl);
      tbl.classList.add("al3-hide");
      tabs(box);
    }
    function topic() {
      if (BID !== "topic") return;
      var tp = one(".topic");
      if (!tp) return;
      var ids = all(".nav a").map(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&;]f=([0-9]+)/);
        return m ? +m[1] : 0;
      });
      var game = ids.some(function (x) {
        return (C.turnSections || []).indexOf(String(x)) > -1;
      });
      var sheetSec = ids.some(function (x) {
        return (C.sheetSections || []).indexOf(String(x)) > -1;
      });
      tp.classList.add("al3-topic");
      if (game) tp.classList.add("al3-game");
      tools(tp);
      var posts = all("li.post", tp),
        PNO = +((location.search.match(/[?&;]st=([0-9]+)/) || [])[1] || 0),
        PLACE = (function () {
          var a = all(".nav a");
          return a.length > 1 ? tx(a[a.length - 1]) : "";
        })();
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/),
          mid = m ? m[1] : "";
        li.classList.add("al-post", "al3-post");
        metaBar(li);
        var tbl = one("tr.center > td.right table.color", li);
        editMark(li);
        if (game && tbl && mid) {
          var st0 = AL.postState(tbl);
          if (st0) {
            li._avst = st0;
            LAST[mid] = st0;
          }
          narr(tbl);
          PNO++;
          ribBottom(li, PNO, (st0 && st0.luogo) || PLACE);
        }
        if (sheetSec && tbl && /Nome\s*:/i.test(tbl.textContent) && /Ritratto\s*:/i.test(tbl.textContent)) return sheet(li, mid);
        if (mid) {
          if (game) card(li, mid, game);
          else acct(li, mid);
        }
      });
      acctMeta();
      quick(game);
      if (game && posts.length) summary(tp, posts);
    }
    function members() {
      if (BID !== "members") return;
      var box = one(".members"),
        rows = all(".members ol.big_list > li");
      if (!box || one(".al3-mem")) return;
      var ids = rows
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/);
          return m ? m[1] : "";
        })
        .filter(Boolean);
      var tbl = one(".skin_tbl", box),
        form = one(".title.bottom form", box);
      var wrap = el("section", "al3-mem");
      wrap.innerHTML =
        '<header class="al3-mem-h"><span class="al-kick">Il registro</span><h2>Lista utenti</h2><p>' +
        ids.length +
        (ids.length === 1 ? " utente" : " utenti") +
        ' in questa pagina</p></header><div class="al3-mem-grid"></div>';
      var grid = one(".al3-mem-grid", wrap);
      box.insertBefore(wrap, tbl);
      if (form) {
        var fb = el("div", "al3-mem-foot");
        fb.appendChild(form);
        wrap.appendChild(fb);
      }
      if (tbl) tbl.classList.add("al3-hide");
      Promise.all([
        P(W.apiUsers(ids)),
        P(W.sheetIndex()).catch(function () {
          return {};
        }),
      ])
        .then(function (r) {
          var users = r[0] || [],
            idx = r[1] || {},
            byId = {};
          (Array.isArray(users)
            ? users
            : Object.keys(users).map(function (k) {
                return users[k];
              })
          ).forEach(function (u) {
            byId[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = byId[id] || {},
              s = idx[id],
              g = tcGroup(u, "Nuovo arrivato");
            var seen = Date.parse(u.lastActivity || u.lastVisit || "");
            var cardE = el("article", "al3-uc");
            cardE.innerHTML =
              '<a class="al3-uc-ava" href="' +
              prof(id) +
              '">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : ico("user")) +
              "</a>" +
              '<div class="al3-uc-id"><a class="al3-uc-nick" href="' +
              prof(id) +
              '">' +
              esc(u.nickname || id) +
              "</a>" +
              (g ? '<span class="al3-grp">' + esc(g) + "</span>" : "") +
              "</div>" +
              '<dl class="al3-uc-st"><div><dt>' +
              ico("posts") +
              "Messaggi</dt><dd>" +
              esc(String(u.messages != null ? u.messages : "-")) +
              "</dd></div>" +
              "<div><dt>" +
              ico("cal") +
              "Iscritto</dt><dd>" +
              esc(dateIt(u.registration) || "-") +
              "</dd></div>" +
              "<div><dt>" +
              ico("clock") +
              "Visto</dt><dd>" +
              esc(isNaN(seen) ? "nascosto" : ago(seen)) +
              "</dd></div></dl>" +
              '<div class="al3-uc-ch">' +
              (s && s.ok
                ? '<span class="al3-wait">' + esc(s.title) + "</span>"
                : '<span class="al3-uc-none">' + (s ? "Scheda in revisione" : "Nessun personaggio") + "</span>") +
              "</div>";
            grid.appendChild(cardE);
            if (s && s.ok)
              P(W.getChar(id))
                .then(function (c) {
                  var v = villageOf(c) || NONE,
                    slot = one(".al3-uc-ch", cardE);
                  slot.style.setProperty("--vc", v.c);
                  slot.innerHTML =
                    '<a class="al3-uc-chr" href="' +
                    esc(s.href) +
                    '">' +
                    (c && c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
                    "<span><small>Personaggio</small><b>" +
                    esc((c && c.nome) || s.title) +
                    "</b><em>" +
                    esc([c && c.ruolo, v.name].filter(Boolean).join(" · ")) +
                    "</em></span>" +
                    (v.name ? crest(v) : "") +
                    "</a>";
                })
                .catch(function () {});
          });
        })
        .catch(function () {
          grid.innerHTML = '<p class="al3-note">Impossibile caricare la lista.</p>';
        });
    }
    function profile() {
      if (BID !== "profile") return;
      var pr = one(".profile");
      if (!pr || one(".al3-pf")) return;
      var mid = (location.search.match(/MID=([0-9]+)/) || [])[1] || "";
      var nick = tx(one(".nick", pr)),
        st = tx(one(".u_status dd", pr)).replace(/[*]/g, "").trim();
      var on = /online/i.test(st) && !/offline/i.test(st),
        grp = tx(one(".profile-group dd", pr));
      if (/^(utente|member)/i.test(grp)) grp = "Nuovo arrivato";
      var av = one(".left .avatar img", pr),
        mpA = one(".profile-mp dd a", pr),
        postsA = one("a.member_posts", pr);
      var editA = W.myId && String(W.myId()) === mid ? one('a[href*="CODE=01"]') : null;
      var SKIP = /profile-(title|www|location|interests|credits)/;
      var FI = {
        group: "shield",
        gender: "user",
        lang: "text",
        posts: "posts",
        joined: "cal",
        lastaction: "clock",
        favs: "heart",
        lastforum: "eye",
        search: "scroll",
        mp: "mail",
        email: "mail",
        contacts: "posts",
      };
      function btn(a, ic, t) {
        return a ? '<a class="al3-pf-btn" href="' + esc(a.getAttribute("href")) + '" title="' + t + '">' + ico(ic) + "<span>" + t + "</span></a>" : "";
      }
      function facts(list) {
        var box = el("div", "al3-pf-facts");
        list.forEach(function (dl) {
          if (!dl || !dl.className || SKIP.test(dl.className)) return;
          var dt = one("dt", dl),
            dd = one("dd", dl),
            k = (dl.className.match(/profile-([a-z]+)/) || [])[1];
          if (!dd) return;
          var f = el("div", "al3-pf-fact", ico(FI[k] || "dot") + "<span>" + esc(tx(dt) || "Discussioni") + "</span><b></b>"),
            b = one("b", f);
          while (dd.firstChild) b.appendChild(dd.firstChild);
          if (k === "group" && /^(utente|member)$/i.test(tx(b))) b.textContent = "Nuovo arrivato";
          if (k === "posts") b.textContent = tx(b).replace(/\s*[(][\s\S]*/, "");
          if (!tx(b) && !one("img", b)) b.textContent = "-";
          box.appendChild(f);
        });
        return box;
      }
      function dls(id) {
        var li = one("#" + id, pr);
        return li ? all(":scope > dl", li) : [];
      }
      var t1 = dls("tab1"),
        t2 = dls("tab2"),
        t3 = dls("tab3");
      var main = t1.concat(
        t2.filter(function (d) {
          return /profile-(posts|joined|lastaction)/.test(d.className);
        }),
      );
      var rest = t2.filter(function (d) {
        return main.indexOf(d) < 0;
      });
      var joined = tx(one(".profile-joined dd", pr)).split(",")[0];
      var root = el(
        "section",
        "al3-pf",
        '<header class="al3-pf-hero"><span class="al3-pf-wm" aria-hidden="true">' +
          NONE.kanji +
          '</span><div class="al3-pf-who"><span class="al3-pf-chip">Profilo</span><h1 class="al3-pf-name">' +
          esc(nick) +
          '</h1><p class="al3-pf-sub"><span' +
          (on ? ' class="is-on"' : "") +
          "><i></i>" +
          esc(on ? "Online" : st || "Offline") +
          "</span>" +
          (grp ? "<span><b>" + esc(grp) + "</b></span>" : "") +
          (joined ? "<span>Iscritto dal " + esc(joined) + "</span>" : "") +
          '</p></div><nav class="al3-pf-acts">' +
          btn(mpA, "mail", "Messaggio") +
          btn(postsA, "posts", "Messaggi") +
          btn(editA, "edit", "Modifica") +
          '</nav></header><div class="al3-pf-body"><aside class="al3-pf-side"><figure class="al3-pf-pic">' +
          (av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "") +
          '</figure><div class="al3-pf-plate"><i>' +
          NONE.kanji +
          "</i><b>" +
          esc(grp || "Viandante") +
          '</b><small>Gruppo</small></div></aside><div class="al3-pf-main"><div class="al3-pf-char is-none"><span><small>Personaggio</small><b>Nessuna scheda approvata</b></span></div><nav class="al3-pf-tabs">' +
          ["Generale", "Statistiche", "Contatti", "Firma", "Tracker"]
            .map(function (t, i) {
              return '<button type="button"' + (i ? "" : ' class="is-on"') + ">" + t + "</button>";
            })
            .join("") +
          "</nav></div></div>",
      );
      var mainEl = one(".al3-pf-main", root),
        panes = [];
      function pane(kid) {
        var p = el("div", "al3-pf-pane" + (panes.length ? "" : " is-on"));
        if (kid) p.appendChild(kid);
        mainEl.appendChild(p);
        panes.push(p);
        return p;
      }
      pane(facts(main));
      pane(facts(rest));
      pane(facts(t3));
      var sig = one("#tab4", pr),
        q = el("div", "al3-pf-sig");
      if (sig) while (sig.firstChild) q.appendChild(sig.firstChild);
      pane(tx(q) || one("img", q) ? q : el("p", "al3-pf-empty", "Nessuna firma."));
      var tw = pane(null),
        tb = one(".al3-pf-tabs button:last-child", root);
      function mvTr() {
        var tr = one("#tab102", pr);
        if (!tr) return false;
        tr.className = "";
        tr.style.display = "block";
        tw.appendChild(tr);
        tb.style.display = "";
        return true;
      }
      if (!mvTr()) {
        tb.style.display = "none";
        try {
          var mo = new MutationObserver(function () {
            if (mvTr()) mo.disconnect();
          });
          mo.observe(pr, { childList: true, subtree: true });
        } catch (e) {}
      }
      all(".al3-pf-tabs button", root).forEach(function (b, i) {
        b.addEventListener("click", function () {
          all(".al3-pf-tabs button", root).forEach(function (x, j) {
            x.classList.toggle("is-on", i === j);
          });
          panes.forEach(function (p, j) {
            p.classList.toggle("is-on", i === j);
          });
        });
      });
      pr.parentNode.insertBefore(root, pr);
      pr.style.display = "none";
      P(W.getChar(mid))
        .then(function (c) {
          var card = one(".al3-pf-char", root);
          if (!c || !c.nome || !c.sheet) {
            if (editA) card.insertAdjacentHTML("beforeend", '<a class="al3-pf-btn" href="/?f=65123420">' + ico("scroll") + "<span>Schedario</span></a>");
            return;
          }
          var v = villageOf(c) || NONE;
          root.style.setProperty("--vc", v.c);
          one(".al3-pf-wm", root).textContent = v.kanji;
          one(".al3-pf-plate", root).innerHTML =
            "<i>" + glyphOf(v) + "</i><b>" + esc(v.name || "Non riconosciuto") + "</b><small>" + esc(v.land || grp) + "</small>";
          var a = el(
            "a",
            "al3-pf-char",
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span><small>Personaggio</small><b>" +
              esc(c.nome) +
              "</b><em>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" \u00b7 ")) +
              "</em></span>" +
              ico("next"),
          );
          a.href = c.sheet.href;
          card.parentNode.replaceChild(a, card);
        })
        .catch(function () {});
    }
    function drawerMax() {
      var side = one(".al-side");
      if (!side) return;
      function fix() {
        var b = all(".al-bar", side);
        if (!b.length) return;
        var host = b[0].parentNode,
          h = "";
        b.forEach(function (bar) {
          var k = bar.classList.contains("al-bar-stamina") ? "stamina" : "chakra",
            v = maxOf(tx(one("b", bar)));
          if (v)
            h += '<div class="al3-maxv al3-maxv-' + k + '">' + ico(k) + "<b>" + v + "</b><span>" + (k === "chakra" ? "Chakra" : "Stamina") + "</span></div>";
          bar.parentNode.removeChild(bar);
        });
        if (h) host.insertAdjacentHTML("afterbegin", '<div class="al3-maxbox"><div class="al3-maxrow">' + h + "</div></div>");
      }
      fix();
      try {
        new MutationObserver(fix).observe(side, { childList: true, subtree: true });
      } catch (e) {}
    }
    function secView() {
      if (BID === "forum") {
        all(".navsub .buttons a.wg-btn").forEach(function (a) {
          a.classList.add("al3-icob");
          if (!a.title) a.title = tx(a);
        });
        var k = one("#keywords"),
          l = k && k.closest(".left");
        if (l) l.style.display = "none";
        all(".navsub.bottom .right select").forEach(function (s) {
          var r = s.closest(".right");
          if (r) r.style.display = "none";
        });
      }
      if (BID === "user" || BID === "msg")
        all("ul.list input").forEach(function (i) {
          if (/^(text|password|email|url|number)(?![\s\S])/.test(i.type)) i.classList.add("al3-in");
        });
      var sq = one("form.wg-fn-trigger input[name=q]");
      if (sq) {
        sq.removeAttribute("onblur");
        sq.removeAttribute("onfocus");
        if (sq.value === "Search") sq.value = "";
        sq.placeholder = "Ricerca";
      }
    }
    function boot() {
      setTimeout(function () {
        [topic, members, profile, drawerMax, secView].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var decodePage = W.decodePage,
      memberIds = W.memberIds,
      apiUsers = W.apiUsers,
      isHiddenUser = W.isHiddenUser,
      parseWhen = W.parseWhen;
    var PLUGIN_CSS =
      ".wg-fn{position: fixed;z-index: 9;top: 0;right: 0;bottom: 0;left: 0;display: none}.wg-fn.on{display: block}html.wg-fn-open{overflow: hidden}.wg-fn-back{position: absolute;top: 0;right: 0;bottom: 0;left: 0;background: rgba(7, 7, 7,.7);backdrop-filter: blur(4px);animation: wgFade .2s ease-out}@keyframes wgFade{from{opacity: 0}}@keyframes wgPop{from{opacity: 0;transform: translateY(-10px) scale(.98)}}@keyframes wgPulse{50%{opacity: .25}}.wg-fn-box{position: relative;display: flex;text-align: left;flex-direction: column;width: min(760px,calc(100vw - 32px));max-height: calc(86vh - 40px);margin: 11vh auto 0;overflow: hidden;background: var(--panel);border: 1px solid var(--line2);border-radius: 18px;box-shadow: 0 0 0 1px rgba(0,0,0,.5),0 40px 90px rgba(0,0,0,.75);animation: wgPop .22s cubic-bezier(.22,.8,.24,1)}.wg-fn-box::before{content: '';position: absolute;top: 0;left: 0;right: 0;height: 2px;background: linear-gradient(90deg,rgba(var(--acc-rgb),0),var(--gold),rgba(var(--acc-rgb),0))}.wg-fn-head{display: flex;align-items: center;gap: 14px;padding: 18px 22px;color: var(--gold-text);border-bottom: 1px solid var(--line2)}.wg-fn.is-loading .wg-fn-head svg{animation: wgPulse 1s ease-in-out infinite}.wg-fn-head .wg-fn-input{flex: 1 1 auto;min-width: 0;width: auto;height: auto;margin: 0;padding: 0;border: 0;border-radius: 0;outline: none;background: transparent;box-shadow: none;font: 400 19px/1.3 var(--f-text);color: var(--text-strong)}.wg-fn-head .wg-fn-input::placeholder{color: var(--faint)}.wg-fn kbd,.wg-fn-kbd{display: inline-flex;align-items: center;padding: 3px 7px;border-radius: 6px;background: var(--tile);border: 1px solid var(--line3);border-bottom-width: 2px;font: 700 10px/1.2 var(--f-heavy);letter-spacing: .06em;color: var(--muted)}.wg-fn-scopes{display: flex;flex-wrap: wrap;gap: 6px;padding: 12px 22px;border-bottom: 1px solid var(--line)}.wg-fn-scopes button{padding: 7px 12px;border: 1px solid var(--line2);border-radius: 20px;background: transparent;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);cursor: pointer;transition: background .15s,color .15s,border-color .15s}.wg-fn-scopes button:hover{color: var(--text-strong);border-color: var(--line3)}.wg-fn-scopes button.on{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-list{display: block;width: auto;flex: 1 1 auto;min-height: 120px;padding: 6px 12px 14px;overflow-y: auto;scrollbar-width: thin}.wg-fn-group h6{margin: 14px 10px 6px;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .2em;text-transform: uppercase;color: var(--gold-text)}.wg-fn-row{width: auto;display: flex;align-items: center;gap: 10px;padding: 8px 10px;border-radius: 12px;cursor: pointer;transition: background .12s}.wg-fn-main{flex: 1 1 auto;display: flex;align-items: center;gap: 14px;min-width: 0;color: inherit;text-decoration: none}.wg-fn-row.sel{background: var(--tile);box-shadow: inset 3px 0 0 var(--acc,var(--gold))}.wg-fn-ico,.wg-fn-ava{flex: 0 0 38px;display: flex;align-items: center;justify-content: center;width: 38px;height: 38px;overflow: hidden;border-radius: 10px;background: var(--panel2);border: 1px solid var(--line2);font: 700 16px var(--f-title);color: var(--acc,var(--muted));transition: background .12s,color .12s,border-color .12s}.wg-fn-row.sel .wg-fn-ico{color: var(--on-acc);background: var(--acc,var(--gold));border-color: var(--acc,var(--gold))}.wg-fn-ava img{display: block;width: 100%;height: 100%;object-fit: cover}.wg-fn-txt{flex: 1 1 auto;display: flex;flex-direction: column;gap: 3px;min-width: 0}.wg-fn-txt b{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 700 14px/1.25 var(--f-text);color: var(--text-strong)}.wg-fn-txt small{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 600 11px/1.3 var(--f-text);color: var(--dim)}.wg-fn-here .wg-fn-txt small{display: -webkit-box;white-space: normal;-webkit-line-clamp: 2;-webkit-box-orient: vertical;font: 14px/1.4 var(--f-quote);color: var(--muted)}.wg-fn mark{padding: 0 1px;border-radius: 3px;background: rgba(var(--acc-rgb),.3);color: inherit}.wg-fn-new{flex: 0 0 auto;display: inline-flex;align-items: center;gap: 5px;padding: 6px 10px;border-radius: 8px;border: 1px solid var(--line2);font: 900 9px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);opacity: 0;transition: opacity .15s,background .15s,color .15s}.wg-fn-row.sel .wg-fn-new,.wg-fn-row:hover .wg-fn-new{opacity: 1}.wg-fn-new:hover{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-empty{margin: 34px 0;text-align: center;font: italic 16px var(--f-quote);color: var(--muted)}.wg-fn-foot{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 8px 16px;padding: 11px 22px;background: var(--head);border-top: 1px solid var(--line2);font: 700 10.5px var(--f-text);color: var(--dim)}.wg-fn-foot>span{display: inline-flex;align-items: center;gap: 4px}.wg-fn-foot kbd{margin: 0 2px}.wg-fn-state{margin-right: 8px;font-style: normal}.wg-fn-refresh{padding: 5px 10px;border: 1px solid var(--line2);border-radius: 7px;background: var(--tile);font: 900 9px var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--soft);cursor: pointer}.wg-fn-refresh:hover{color: var(--on-acc);background: var(--gold)}.menuwrap .wg-fn-trigger{position: relative}.menuwrap .wg-fn-trigger input{width: 170px;padding-right: 58px;cursor: pointer}.menuwrap .wg-fn-kbd{position: absolute;top: 50%;right: 20px;transform: translateY(-50%);pointer-events: none}.wg-flash{animation: wgFlash 2.4s ease-out}@keyframes wgFlash{0%,35%{box-shadow: 0 0 0 3px var(--gold),0 0 40px rgba(var(--acc-rgb),.35)}100%{box-shadow: 0 0 0 0 rgba(var(--acc-rgb),0)}}@media screen and (max-width: 768px){.wg-fn-box{max-height: calc(100vh - 90px);margin-top: 12px}.wg-fn-foot>span:first-child{display: none}}.wg-bar-compact .menuwrap .right .wg-nav-label{display: none}.wg-bar-boxed .menuwrap .wg-fn-trigger input{box-sizing: border-box;width: 120px;padding-right: 12px}.wg-bar-boxed .menuwrap .wg-nav a{gap: 5px}.wg-bar-boxed .menuwrap .wg-nav-label{letter-spacing: .02em}.wg-bar-boxed .menuwrap .wg-nav a{padding: 0 5px}.wg-bar-boxed .menuwrap .icon>a{padding: 0 6px}.menuwrap .wg-nav .wg-nav-label{display: none}";
    if (!d.getElementById("wg-plugin-css")) {
      var stl = d.createElement("style");
      stl.id = "wg-plugin-css";
      stl.textContent = PLUGIN_CSS;
      d.head.appendChild(stl);
    }
    var FN = { el: null, idx: null, loading: null, sel: 0, items: [], scope: "all" };
    var FN_SCOPES = [
      ["all", "Tutto"],
      ["section", "Sezioni"],
      ["topic", "Discussioni"],
      ["user", "Personaggi"],
      ["page", "Pagine"],
      ["here", "In questa pagina"],
    ];
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function slug(str) {
      return fold(str)
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .join("-");
    }
    function fetchDoc(url) {
      return fetch(url, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function pool(list, n, fn) {
      var i = 0,
        workers = [];
      function next() {
        if (i >= list.length) return Promise.resolve();
        var item = list[i++];
        return Promise.resolve()
          .then(function () {
            return fn(item);
          })
          .catch(function () {})
          .then(next);
      }
      for (var k = 0; k < n; k++) workers.push(next());
      return Promise.all(workers);
    }
    function topicRows(doc, sec) {
      return qa(".big_list > li", doc)
        .map(function (li) {
          var a = qa(".bb a", li).filter(function (x) {
            var h = x.getAttribute("href") || "";
            return /[?&]t=\d+/.test(h) && !/[?&](st|view)=/.test(h);
          })[0];
          if (!a) return null;
          var who = q(".xx a", li);
          return {
            type: "topic",
            title: txt(a),
            href: a.getAttribute("href"),
            sub: sec.title + (who ? " \u00b7 " + txt(who) : ""),
            when: txt(q(".zz .when", li)),
          };
        })
        .filter(Boolean);
    }
    function secRow(li, cat) {
      var a = q(".web a", li);
      if (!a || (C.hiddenSections || []).indexOf(li.id) > -1) return null;
      return {
        type: "section",
        id: li.id,
        title: txt(a),
        href: a.getAttribute("href"),
        sub: cat,
        desc: txt(q(".desc", li)),
        topics: parseInt(txt(q(".yy em", li)).replace(/\D/g, ""), 10) || 0,
        subs: qa(".subs a", li).length,
      };
    }
    function buildIndex() {
      var hit = store("wg-fn3");
      if (hit && hit.sections && hit.t > Date.now() - 36e5) return Promise.resolve(hit);
      var idx = { t: Date.now(), sections: [], topics: [], pages: [] };
      (C.rail || []).forEach(function (r) {
        if (!r.group && r.href && r.href !== "#" && r.href !== "/?act=Search")
          idx.pages.push({ type: "page", title: r.label, href: r.href, sub: "Pagina", icon: r.icon });
      });
      var book = Promise.all(
        [
          ["regolamento", "Regolamento", "book"],
          ["ambientazione", "Ambientazione", "scroll"],
        ].map(function (pg) {
          return fetchDoc("/?pag=" + pg[0])
            .then(function (doc) {
              qa(".wg-ch", doc).forEach(function (ch) {
                idx.pages.push({
                  type: "page",
                  title: txt(q("h2", ch)),
                  href: "/?pag=" + pg[0] + "#" + ch.id,
                  sub: pg[1] + " \u00b7 " + txt(q(".wg-ch-title span", ch)),
                  icon: pg[2],
                  kw: qa("h3, h4, .wg-rules b, .wg-kcard b", ch).map(txt).join(" "),
                });
              });
            })
            .catch(function () {});
        }),
      );
      var secs = fetchDoc("/").then(function (doc) {
        qa(".board .big_list > li[id]", doc).forEach(function (li) {
          var cat = li.closest(".skin_tbl"),
            row = secRow(li, cat ? txt(q(".mtitle", cat)) : "");
          if (row) idx.sections.push(row);
        });
        var main = idx.sections.filter(function (x) {
          return x.topics > 0 || x.subs;
        });
        return pool(main, 4, function (sec) {
          return fetchDoc(sec.href).then(function (doc) {
            var subs = qa(".big_list > li[id]", doc)
              .filter(function (li) {
                return /^f\d+/.test(li.id);
              })
              .map(function (li) {
                return secRow(li, sec.title);
              })
              .filter(Boolean);
            idx.sections = idx.sections.concat(subs);
            idx.topics = idx.topics.concat(topicRows(doc, sec));
            return pool(
              subs.filter(function (x) {
                return x.topics > 0;
              }),
              3,
              function (sub) {
                return fetchDoc(sub.href).then(function (d2) {
                  idx.topics = idx.topics.concat(topicRows(d2, sub));
                });
              },
            );
          });
        });
      });
      return Promise.all([book, secs]).then(function () {
        var seen = {};
        idx.topics = idx.topics.filter(function (x) {
          var k = (x.href.match(/[?&]t=(\d+)/) || [])[1];
          if (!k || seen[k]) return false;
          seen[k] = 1;
          return true;
        });
        store("wg-fn3", idx);
        return idx;
      });
    }
    function roster() {
      var hit = store("wg-roster");
      if (hit && hit.list && hit.t > Date.now() - 18e5) return Promise.resolve(hit.list);
      return memberIds()
        .then(apiUsers)
        .then(function (users) {
          var list = users
            .filter(function (u) {
              return !+u.banned && !isHiddenUser(u.nickname);
            })
            .map(function (u) {
              return {
                type: "user",
                title: u.nickname,
                href: "/?act=Profile" + AMP + "MID=" + u.id,
                sub: tcGroup(u, "Nuovo arrivato"),
                ava: u.avatar || "",
                cls: (u.group && u.group["class"]) || "",
              };
            });
          store("wg-roster", { t: Date.now(), list: list });
          return list;
        });
    }
    function inPage(qq) {
      if (d.body.id !== "topic" || qq.length < 3) return [];
      var out = [];
      qa(".topic li.post").forEach(function (post) {
        var c = q(".color", post);
        if (!c) return;
        var text = (c.innerText || c.textContent).replace(/\s+/g, " ").trim(),
          i = fold(text).indexOf(qq);
        if (i < 0) return;
        out.push({
          type: "here",
          title: txt(q(".al-pc-pic:not(.al-pc-nopic)~.al-pc-name span", post)) || txt(q(".nick", post)) || "Messaggio",
          href: "#",
          snip: (i > 60 ? "\u2026" : "") + text.slice(Math.max(0, i - 60), i + qq.length + 80) + "\u2026",
          post: post,
        });
      });
      return out;
    }
    function score(it, toks) {
      var t = fold(it.title),
        hay = fold((it.sub || "") + " " + (it.desc || "") + " " + (it.kw || "")),
        sc = 0;
      for (var i = 0; i < toks.length; i++) {
        var k = toks[i],
          p = t.indexOf(k);
        if (p === 0) sc += 6;
        else if (p > 0) sc += t.charAt(p - 1) === " " ? 4 : 2;
        else if (hay.indexOf(k) > -1) sc += 1;
        else return 0;
      }
      return sc;
    }
    function mark(text, toks) {
      var f = fold(text),
        out = "",
        i = 0,
        hits = [];
      toks.forEach(function (k) {
        var p = f.indexOf(k);
        if (p > -1) hits.push([p, p + k.length]);
      });
      hits
        .sort(function (a, b) {
          return a[0] - b[0];
        })
        .forEach(function (h) {
          if (h[0] < i) return;
          out += esc(text.slice(i, h[0])) + "<mark>" + esc(text.slice(h[0], h[1])) + "</mark>";
          i = h[1];
        });
      return out + esc(text.slice(i));
    }
    function fnRow(it, i, toks) {
      var sub = it.sub || "",
        extra = "",
        ico,
        acc = "";
      if (it.type === "user")
        ico = '<span class="wg-fn-ava">' + (isUrl(it.ava) ? '<img src="' + esc(it.ava) + '" alt="">' : esc(it.title.charAt(0))) + "</span>";
      else
        ico =
          '<span class="wg-fn-ico">' +
          svg(it.type === "section" ? "shield" : it.type === "topic" ? "scroll" : it.type === "here" ? "chat" : it.icon || "book", 16) +
          "</span>";
      if (it.type === "section") {
        var fid = (it.href.match(/[?&]f=(\d+)/) || [])[1],
          cfg = C.sections && C.sections["f" + fid];
        if (cfg && cfg.acc) acc = ' style="--acc: ' + esc(cfg.acc) + '"';
        if (it.topics) sub += (sub ? " \u00b7 " : "") + it.topics + (it.topics === 1 ? " discussione" : " discussioni");
        if (fid)
          extra =
            '<a class="wg-fn-new" href="/?act=Post' +
            AMP +
            "CODE=00" +
            AMP +
            "f=" +
            fid +
            '" title="Apri una nuova discussione qui">' +
            svg("plus", 12) +
            "<span>Nuova</span></a>";
      }
      if (it.type === "topic" && it.when) sub += " \u00b7 " + it.when;
      return (
        '<div class="wg-fn-row wg-fn-' +
        it.type +
        '" data-i="' +
        i +
        '" role="option"' +
        acc +
        '><a class="wg-fn-main" href="' +
        esc(it.href || "#") +
        '">' +
        ico +
        '<span class="wg-fn-txt"><b class="' +
        esc(it.cls || "") +
        '">' +
        (it.type === "here" ? esc(it.title) : mark(it.title, toks)) +
        "</b>" +
        "<small>" +
        (it.type === "here" ? mark(it.snip, toks) : esc(sub)) +
        "</small></span></a>" +
        extra +
        "</div>"
      );
    }
    function fnRender() {
      if (!FN.el) return;
      var raw = q(".wg-fn-input", FN.el).value.trim(),
        qq = fold(raw),
        toks = qq.split(/\s+/).filter(Boolean);
      var idx = FN.idx || { sections: [], topics: [], pages: [], users: [] },
        groups = [],
        all = FN.scope === "all";
      function add(type, label, items, limit) {
        if (!all && FN.scope !== type) return;
        if (items.length) groups.push([label, items.slice(0, all ? limit : 60)]);
      }
      function find(arr) {
        return arr
          .map(function (it) {
            return [score(it, toks), it];
          })
          .filter(function (x) {
            return x[0];
          })
          .sort(function (a, b) {
            return b[0] - a[0];
          })
          .map(function (x) {
            return x[1];
          });
      }
      if (!toks.length) {
        add(
          "page",
          "Vai a",
          idx.pages
            .filter(function (p) {
              return p.sub === "Pagina";
            })
            .concat(
              all
                ? []
                : idx.pages.filter(function (p) {
                    return p.sub !== "Pagina";
                  }),
            ),
          12,
        );
        if (all || FN.scope === "section") {
          var cats = {},
            order = [];
          idx.sections.forEach(function (x) {
            var c = x.sub || "Sezioni";
            if (!cats[c]) {
              cats[c] = [];
              order.push(c);
            }
            cats[c].push(x);
          });
          order.forEach(function (c) {
            groups.push([c, cats[c]]);
          });
        }
        add(
          "topic",
          "Discussioni recenti",
          idx.topics.slice().sort(function (a, b) {
            return parseWhen(b.when) - parseWhen(a.when);
          }),
          6,
        );
        add("user", "Personaggi", idx.users || [], 0);
      } else {
        add("section", "Sezioni", find(idx.sections), 6);
        add("topic", "Discussioni", find(idx.topics), 8);
        add("user", "Personaggi", find(idx.users || []), 6);
        add("page", "Pagine e regolamento", find(idx.pages), 5);
        if (d.body.id === "topic") add("here", "In questa pagina", inPage(qq), 6);
      }
      FN.items = [];
      var html = groups
        .filter(function (g) {
          return g[1].length;
        })
        .map(function (g) {
          return (
            '<div class="wg-fn-group"><h6>' +
            esc(g[0]) +
            "</h6>" +
            g[1]
              .map(function (it) {
                return fnRow(it, FN.items.push(it) - 1, toks);
              })
              .join("") +
            "</div>"
          );
        })
        .join("");
      if (!html)
        html =
          '<p class="wg-fn-empty">' +
          (FN.loading
            ? "Sto interrogando le stelle\u2026"
            : FN.scope === "here" && qq.length < 3
              ? "Scrivi almeno 3 lettere per cercare nei messaggi di questa pagina."
              : toks.length
                ? "Nessun risultato per \u201c" + esc(raw) + "\u201d."
                : "Niente da mostrare, per ora.") +
          "</p>";
      q(".wg-fn-list", FN.el).innerHTML = html;
      if (FN.sel >= FN.items.length) FN.sel = 0;
      fnHi(false);
    }
    function fnHi(scroll) {
      qa(".wg-fn-row", FN.el).forEach(function (r) {
        var on = +r.getAttribute("data-i") === FN.sel;
        r.classList.toggle("sel", on);
        if (on && scroll) r.scrollIntoView({ block: "nearest" });
      });
    }
    function fnHere(it) {
      fnClose();
      it.post.scrollIntoView({ behavior: "smooth", block: "center" });
      it.post.classList.add("wg-flash");
      setTimeout(function () {
        it.post.classList.remove("wg-flash");
      }, 2400);
    }
    function fnEnter(newTab) {
      var it = FN.items[FN.sel];
      if (!it) return;
      if (it.type === "here") {
        fnHere(it);
        return;
      }
      var a = q('.wg-fn-row[data-i="' + FN.sel + '"] .wg-fn-main', FN.el);
      if (a) a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true, ctrlKey: !!newTab, metaKey: !!newTab }));
    }
    function fnLoad(force) {
      if (force) {
        store("wg-fn3", {});
        store("wg-roster", {});
        FN.idx = null;
      }
      if (FN.idx || FN.loading) return;
      var st = q(".wg-fn-state", FN.el);
      st.textContent = "Sto interrogando le stelle\u2026";
      FN.el.classList.add("is-loading");
      FN.loading = Promise.all([
        buildIndex(),
        roster().catch(function () {
          return [];
        }),
      ])
        .then(function (r) {
          FN.idx = r[0];
          FN.idx.users = r[1];
          st.textContent = "Indice delle " + new Date(FN.idx.t).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
        })
        .catch(function () {
          st.textContent = "Indice non disponibile";
        })
        .then(function () {
          FN.loading = null;
          FN.el.classList.remove("is-loading");
          fnRender();
        });
    }
    function fnBuild() {
      var el = d.createElement("div"),
        scopes = FN_SCOPES.filter(function (x) {
          return x[0] !== "here" || d.body.id === "topic";
        });
      el.className = "wg-fn";
      el.style.zIndex = "99000";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", "Cerca su Solaria");
      el.innerHTML =
        '<div class="wg-fn-back"></div><div class="wg-fn-box">' +
        '<div class="wg-fn-head">' +
        svg("search", 18) +
        '<input class="wg-fn-input" type="text" placeholder="Cerca sezioni, discussioni, personaggi\u2026" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>' +
        '<div class="wg-fn-scopes">' +
        scopes
          .map(function (x, i) {
            return '<button type="button" data-scope="' + x[0] + '"' + (i ? "" : ' class="on"') + ">" + x[1] + "</button>";
          })
          .join("") +
        "</div>" +
        '<div class="wg-fn-list" role="listbox"></div>' +
        '<div class="wg-fn-foot"><span><kbd>\u2191</kbd><kbd>\u2193</kbd> scegli <kbd>Invio</kbd> apri <kbd>Tab</kbd> filtro</span>' +
        '<span><i class="wg-fn-state"></i><button type="button" class="wg-fn-refresh">Aggiorna</button></span></div></div>';
      d.body.appendChild(el);
      FN.el = el;
      var inp = q(".wg-fn-input", el),
        list = q(".wg-fn-list", el);
      function setScope(b) {
        FN.scope = b.getAttribute("data-scope");
        qa("[data-scope]", el).forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        FN.sel = 0;
        fnRender();
      }
      inp.addEventListener("input", function () {
        FN.sel = 0;
        fnRender();
      });
      inp.addEventListener("keydown", function (e) {
        var n = FN.items.length;
        if ((e.key === "ArrowDown" || e.key === "ArrowUp") && n) {
          e.preventDefault();
          FN.sel = (FN.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
          fnHi(true);
        } else if (e.key === "Enter") {
          e.preventDefault();
          fnEnter(e.ctrlKey || e.metaKey);
        } else if (e.key === "Tab") {
          e.preventDefault();
          var bs = qa("[data-scope]", el),
            cur = bs
              .map(function (b) {
                return b.getAttribute("data-scope");
              })
              .indexOf(FN.scope);
          setScope(bs[(cur + (e.shiftKey ? -1 : 1) + bs.length) % bs.length]);
        }
      });
      q(".wg-fn-back", el).addEventListener("click", fnClose);
      q(".wg-fn-refresh", el).addEventListener("click", function () {
        fnLoad(true);
        inp.focus();
      });
      q(".wg-fn-scopes", el).addEventListener("click", function (e) {
        var b = e.target.closest("[data-scope]");
        if (b) {
          setScope(b);
          inp.focus();
        }
      });
      list.addEventListener("click", function (e) {
        var row = e.target.closest("[data-i]"),
          it = row && FN.items[+row.getAttribute("data-i")];
        if (!it) return;
        if (it.type === "here") {
          e.preventDefault();
          fnHere(it);
        } else if (!e.target.closest("a")) {
          FN.sel = +row.getAttribute("data-i");
          fnEnter(e.ctrlKey || e.metaKey);
        }
      });
      list.addEventListener("mousemove", function (e) {
        var row = e.target.closest("[data-i]");
        if (row && +row.getAttribute("data-i") !== FN.sel) {
          FN.sel = +row.getAttribute("data-i");
          fnHi(false);
        }
      });
    }
    function goTo(url) {
      var a = d.createElement("a");
      a.setAttribute("href", url);
      d.body.appendChild(a);
      a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true }));
    }
    function fnOpen(text) {
      if (W.BASE) {
        goTo(W.BASE + "/#cerca");
        return;
      }
      if (!FN.el) fnBuild();
      var inp = q(".wg-fn-input", FN.el);
      FN.el.classList.add("on");
      d.documentElement.classList.add("wg-fn-open");
      inp.value = text || "";
      FN.sel = 0;
      fnLoad(false);
      fnRender();
      setTimeout(function () {
        inp.focus();
        inp.select();
      }, 40);
    }
    function fnClose() {
      if (!FN.el) return;
      FN.el.classList.remove("on");
      d.documentElement.classList.remove("wg-fn-open");
    }
    function buildFastNav() {
      d.addEventListener("keydown", function (e) {
        var tag = (e.target && e.target.tagName) || "",
          typing = /input|textarea|select/i.test(tag) || (e.target && e.target.isContentEditable);
        var open = FN.el && FN.el.classList.contains("on");
        if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
          e.preventDefault();
          if (open) fnClose();
          else fnOpen();
        } else if (e.key === "/" && !typing && !open) {
          e.preventDefault();
          fnOpen();
        } else if (e.key === "Escape" && open) fnClose();
      });
      qa(".menuwrap form").forEach(function (f) {
        if (f.id === "loginForm" || q("input[type=password]", f)) return;
        var inp = q("input[type=search], input[name=keyword], input[name=q], input[type=text], input:not([type])", f);
        if (!inp || f.getAttribute("data-wg")) return;
        f.setAttribute("data-wg", "1");
        f.classList.add("wg-fn-trigger");
        inp.setAttribute("readonly", "readonly");
        inp.setAttribute("placeholder", "Cerca\u2026");
        inp.insertAdjacentHTML("afterend", '<kbd class="wg-fn-kbd">Ctrl K</kbd>');
        f.addEventListener("submit", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("mousedown", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("focus", function () {
          inp.blur();
          fnOpen();
        });
      });
      qa('a[href*="act=Search"]')
        .filter(function (a) {
          return (a.getAttribute("href") || "").indexOf("CODE") < 0;
        })
        .forEach(function (a) {
          a.addEventListener("click", function (e) {
            e.preventDefault();
            fnOpen();
          });
        });
      if (location.hash === "#cerca") {
        if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
        fnOpen();
      }
    }
    function buildGuestBar() {
      var f = d.getElementById("loginForm");
      if (!f || f.getAttribute("data-wg")) return;
      f.setAttribute("data-wg", "1");
      f.classList.add("wg-login");
      f.setAttribute("autocomplete", "on");
      var el = f.elements,
        u = el.UserName,
        p = el.PassWord,
        us = el.UserSafe;
      if (u) {
        if (/nick|mail/i.test(u.value)) u.value = "";
        ["onfocus", "onblur"].forEach(function (k) {
          u.removeAttribute(k);
        });
        u.setAttribute("placeholder", "Nome o email");
        u.setAttribute("autocomplete", "username");
        u.setAttribute("aria-label", "Nome o email");
        u.classList.add("wg-li-in");
      }
      if (p) {
        p.removeAttribute("onblur");
        p.style.display = "";
        p.setAttribute("placeholder", "Password");
        p.setAttribute("autocomplete", "current-password");
        p.setAttribute("aria-label", "Password");
        p.classList.add("wg-li-in");
      }
      if (el.PassSafe) el.PassSafe.remove();
      d.addEventListener(
        "submit",
        function (e) {
          if (e.target === f && us && u) us.value = u.value ? 1 : 0;
        },
        true,
      );
      var sub = q("input[type=submit]", f);
      if (sub) {
        sub.value = "Entra";
        sub.classList.add("wg-li-go");
      }
      var reg = q("a em", f);
      if (reg) {
        reg.parentNode.classList.add("wg-login-reg");
        reg.textContent = "Registrati";
      }
      qa(".login_with .btn-social:not(.login-dropdown) > span", f.parentNode).forEach(function (sp) {
        var img = q("img", sp),
          b = sp.parentNode;
        b.setAttribute("title", "Accedi con " + (b.getAttribute("data-service") || ""));
        if (img) sp.innerHTML = img.outerHTML;
      });
      var tg = q(".login_with .login-dropdown", f.parentNode);
      if (tg) {
        tg.setAttribute("title", "Altri modi per accedere");
        tg.innerHTML = svg("down", 12);
      }
      f.insertAdjacentHTML("beforebegin", '<span class="wg-guest-hi"><small>Benvenuto,</small><b>viandante</b></span>');
    }
    if (d.body.classList.contains("guest")) W.safe(buildGuestBar);
    W.safe(buildFastNav);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.alDone) return;
    W.alDone = true;
    var C = W.C || {},
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      villageByText = AL.villageByText,
      crest = AL.crest,
      ago = AL.ago,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function store(k, v) {
      try {
        if (arguments.length > 1) localStorage.setItem(k, v);
        else return localStorage.getItem(k);
      } catch (e) {}
      return null;
    }
    function getDoc(url, ttl) {
      var key = "al-doc:" + url,
        now = Date.now(),
        hit = null;
      try {
        hit = JSON.parse(sessionStorage.getItem(key) || "null");
      } catch (e) {}
      if (hit && hit.t > now - (ttl || 9e4)) return Promise.resolve(new DOMParser().parseFromString(hit.h, "text/html"));
      return fetch(url, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          try {
            sessionStorage.setItem(key, JSON.stringify({ t: now, h: html }));
          } catch (e) {}
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function rowInfo(li, place) {
      var web = q(".web a", li),
        zz = q(".zz", li);
      if (!web || !zz) return null;
      var whenEl = q(".when", zz),
        when = whenEl ? txt(whenEl) : "";
      if (!when) return null;
      var whoA = q(".who a", zz),
        whereA = q(".where a", zz),
        whenA = q(".when a", zz);
      var isTopic = /(^| )t[0-9]+/.test(li.className);
      var r = {
        title: isTopic ? txt(web) : whereA ? txt(whereA) : "",
        href: isTopic ? (whenA ? whenA.getAttribute("href") : web.getAttribute("href")) : whereA ? whereA.getAttribute("href") : "",
        place: isTopic ? place || "" : txt(web),
        who: whoA ? txt(whoA) : "",
        whoHref: whoA ? whoA.getAttribute("href") : "",
        when: when,
        t: W.parseWhen(when) || 0,
      };
      return r.href ? r : null;
    }
    function feedItem(r) {
      return (
        '<a class="al-fi" href="' +
        esc(r.href) +
        '">' +
        W.avatarBox({ who: r.who || "?", whoHref: r.whoHref || "" }) +
        '<span class="al-fi-txt"><b>' +
        esc(r.title || "Discussione") +
        "</b><small>" +
        (r.place ? esc(r.place) : "") +
        (r.place && r.who ? " · " : "") +
        (r.who ? "di " + esc(r.who) : "") +
        "</small></span><time>" +
        esc(ago(r.t)) +
        "</time></a>"
      );
    }
    function pool(v) {
      var s = String(v || ""),
        m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
      if (m) return { cur: +m[1], max: +m[2] };
      var n = num(s);
      return isNaN(n) ? null : { cur: n, max: 100 };
    }
    function fact(f) {
      return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }
    function natura(c) {
      return c.natura
        ? '<p class="al-nat">' +
            c.natura
              .split(/[,;\/]+/)
              .map(function (x) {
                x = x.trim();
                return x ? "<i>" + esc(x) + "</i>" : "";
              })
              .join("") +
            "</p>"
        : "";
    }
    function charName(c) {
      return c.nome || "";
    }
    function drawer() {
      if (d.body.classList.contains("guest") || q("#al-side")) return;
      var me = W.myId();
      if (!me) return;
      var side = d.createElement("aside");
      side.id = "al-side";
      side.className = "al-side";
      side.setAttribute("aria-label", "La Costellazione");
      side.innerHTML =
        '<div class="al-side-head"><span>La Costellazione</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-side-body"><p class="al-muted">Caricamento…</p></div>';
      var tab = d.createElement("button");
      tab.type = "button";
      tab.id = "al-side-tab";
      tab.className = "al-side-tab";
      tab.setAttribute("aria-controls", "al-side");
      tab.innerHTML = '<span class="al-tab-k">\u2726</span><span class="al-tab-l">La Costellazione</span>';
      d.body.appendChild(side);
      d.body.appendChild(tab);
      function set(open) {
        d.body.classList.toggle("al-side-open", open);
        tab.setAttribute("aria-expanded", String(open));
        store("al-side", open ? "1" : "0");
      }
      set(store("al-side") === "1");
      tab.addEventListener("click", function () {
        set(!d.body.classList.contains("al-side-open"));
      });
      q(".al-side-x", side).addEventListener("click", function () {
        set(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-side-open")) set(false);
      });
      var done = function (c) {
        W.safe(function () {
          fillSide(side, tab, c || {});
        });
      };
      if (window.OLF_PG)
        W.safe(function () {
          window.OLF_PG.portfolio(side, tab);
        });
      else if (W.getChar)
        W.getChar(me).then(done, function () {
          done(null);
        });
      else done(null);
    }
    function fillSide(side, tab, c) {
      var body = q(".al-side-body", side),
        sheet = c.sheet;
      if (!sheet) {
        body.innerHTML =
          '<div class="al-me-pic al-me-empty-pic">' +
          crest(NONE, "al-crest-big") +
          "</div>" +
          '<div class="al-me-empty"><b>Nessun personaggio, ancora</b><p>Il tuo personaggio prende vita con la carta natale: ritratto, Casa, segno e Ordine compariranno qui.</p>' +
          '<a class="al-btn al-btn-main" href="/?f=65123440">Crea la scheda</a></div>';
        return;
      }
      var v = villageOf(c) || NONE;
      side.style.setProperty("--vc", v.c);
      tab.style.setProperty("--vc", v.c);
      q(".al-tab-k", tab).textContent = v.kanji;
      var name = charName(c) || sheet.title || "Senza nome";
      var h =
        '<div class="al-me-pic">' +
        (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : '<span class="al-me-ph">' + esc(name.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>";
      h += '<div class="al-me-name"><b>' + esc(name) + "</b><small>" + esc([c.alias, c.ruolo].filter(Boolean).join(" · ")) + "</small></div>";
      if (!sheet.ok) h += '<p class="al-me-wait">Scheda in attesa di approvazione</p>';
      var age = c.eta ? (/^[0-9]+$/.test(String(c.eta).trim()) ? String(c.eta).trim() + " anni" : c.eta) : "";
      var facts = [
        [v.n && v.n > 4 ? "Appartenenza" : "Casa", v.name || c.villaggio],
        ["Ruolo", c.regno],
        ["Anno", window.incYear && window.incYear(c)],
        ["Segno", (window.solSign && window.solSign(c) || {}).n],
        ["Ordine", c.ordine],
        ["Elementi", c.elementi],
        ["Età", age],
      ].filter(function (f) {
        return f[1];
      });
      if (facts.length) h += '<dl class="al-facts">' + facts.map(fact).join("") + "</dl>";
      var st = AL.statTiles(c, true);
      if (st) h += '<div class="al-me-sh">Statistiche</div>' + st;
      if (c.doni) h += '<div class="al-me-sh">Doni</div><p class="al-me-txt">' + esc(c.doni) + "</p>";
      if (c.legame) h += '<div class="al-me-sh">Legame</div><p class="al-me-txt">' + esc(c.legame) + "</p>";
      if (c.citazione) h += '<blockquote class="al-me-q">' + esc(c.citazione) + "</blockquote>";
      h += '<div class="al-me-btns"><a class="al-btn" href="' + esc(sheet.href) + '">Apri la scheda</a></div>';
      body.innerHTML = h;
    }
    function home() {
      if (BID !== "board") return;
      var board = q("ul.board");
      if (!board) return;
      var summit = q("#al-summit");
      if (summit) {
        var cat = qa(".board > li.skin_tbl").filter(function (c) {
          return /quattro nazioni/.test(fold(txt(q(".mtitle", c))));
        })[0];
        if (cat) {
          cat.classList.add("al-realm");
          var hold = q(".mainbg", cat) || cat;
          hold.appendChild(summit);
        }
      }
      summitFeed();
      fitStage();
      registry();
    }
    var NAT = {};
    function nationRows(fid) {
      if (NAT[fid]) return NAT[fid];
      var v = null;
      VILL.forEach(function (x) {
        if (x.f === fid) v = x;
      });
      return (NAT[fid] = getDoc("/?f=" + fid, 18e4).then(function (doc) {
        var rows = [],
          seen = {};
        qa(".big_list > li", doc).forEach(function (li) {
          var r = rowInfo(li, v ? v.land : "");
          if (r) rows.push(r);
        });
        rows.sort(function (a, b) {
          return b.t - a.t;
        });
        return rows
          .filter(function (r) {
            if (seen[r.title + r.href]) return false;
            seen[r.title + r.href] = 1;
            return true;
          })
          .slice(0, 3);
      }));
    }
    function summitFeed() {
      qa("#al-summit .al-plate").forEach(function (p) {
        ["mouseenter", "focus"].forEach(function (ev) {
          p.addEventListener(ev, function () {
            setTimeout(function () {
              nationFeed(p.getAttribute("data-f"));
            }, 0);
          });
        });
      });
    }
    function nationFeed(fid) {
      var core = q("#al-summit .al-core");
      if (!core || !fid) return;
      var box = q(".al-core-feed", core);
      if (!box) {
        box = d.createElement("div");
        box.className = "al-core-feed";
        core.insertBefore(box, q(".al-core-foot", core));
      }
      box.setAttribute("data-f", fid);
      box.innerHTML = '<div class="al-cf-h">Ultime giocate</div><p class="al-muted">Caricamento…</p>';
      nationRows(fid)
        .then(function (rows) {
          if (box.getAttribute("data-f") !== fid || !box.isConnected) return;
          box.innerHTML =
            '<div class="al-cf-h">Ultime giocate</div>' +
            (rows.length ? rows.map(feedItem).join("") : '<p class="al-muted">Nessuna giocata ancora: la prima pagina di questa storia è tua.</p>');
          W.loadAvatars(box);
        })
        .catch(function () {});
    }
    function fitStage() {
      var st = q("#al-summit .al-stage");
      if (!st) return;
      function fit() {
        if (window.innerWidth <= 860) {
          st.style.zoom = "";
          return;
        }
        var w = st.parentNode.clientWidth;
        st.style.zoom = w && w < 1000 ? (w / 1000).toFixed(3) : "";
      }
      fit();
      window.addEventListener("resize", fit);
    }
    function avaLink(id, nick) {
      var href = prof(id);
      return '<a class="al-on" href="' + href + '" title="' + esc(nick) + '">' + W.avatarBox({ who: nick || "?", whoHref: href }) + "</a>";
    }
    function registry() {
      var st = q("ul.stats");
      if (!st || q("#al-registry")) return;
      var lis = qa(":scope > li", st),
        info = lis[1] || lis[0];
      var sec = d.createElement("section");
      sec.className = "al-registry";
      sec.id = "al-registry";
      sec.innerHTML =
        '<header class="al-sec-head"><span class="al-kick">Il Registro delle Stelle</span><h2 class="al-h2">Lo stato del cielo</h2></header>' +
        '<div class="al-reg-grid">' +
        '<div class="al-reg-col"></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Personaggi per Casa</h3><div class="al-pop"><p class="al-muted">Le stelle si contano…</p></div></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Gruppi</h3><div class="al-groups"><p class="al-muted">Caricamento…</p></div></div></div>';
      var old = q("section.wg-stats");
      if (old && old.parentNode) old.parentNode.insertBefore(sec, old);
      else st.parentNode.insertBefore(sec, st);
      W.loadAvatars(sec);
      var go = function () {
        W.safe(function () {
          census(q(".al-pop", sec));
          groups(q(".al-groups", sec));
        });
      };
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (es) {
            if (es[0].isIntersecting) {
              io.disconnect();
              go();
            }
          },
          { rootMargin: "300px" },
        );
        io.observe(sec);
      } else go();
    }
    function census(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      (window.OLF_PG ? window.OLF_PG.all() : Promise.resolve([]))
        .then(function (chars) {
          var counts = {},
            total = 0;
          chars.forEach(function (c) {
            var v = c && villageOf(c);
            if (!v) return;
            counts[v.k] = (counts[v.k] || 0) + 1;
            total++;
          });
          var list = VILL.slice(0, 5).concat(
            VILL.slice(5)
              .concat([NUKE])
              .filter(function (v) {
                return counts[v.k];
              }),
          );
          var max = Math.max.apply(
            null,
            list
              .map(function (v) {
                return counts[v.k] || 0;
              })
              .concat([1]),
          );
          box.innerHTML =
            list
              .map(function (v) {
                var n = counts[v.k] || 0;
                return (
                  '<div class="al-pop-row" style="--vc:' +
                  v.c +
                  '"><span class="al-pop-k">' +
                  glyphOf(v) +
                  '</span><span class="al-pop-name">' +
                  esc(v.name) +
                  '</span><span class="al-pop-bar"><i style="width:' +
                  ((n / max) * 100).toFixed(0) +
                  '%"></i></span><b>' +
                  n +
                  "</b></div>"
                );
              })
              .join("") +
            '<small class="al-muted al3-stat">' +
            (total ? "<b>" + total + "</b> personaggi con scheda approvata" : "Nessuna scheda approvata, per ora.") +
            "</small>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Censimento non disponibile.</p>';
        });
    }
    function groups(box) {
      if (!W.memberIds || !W.apiUsers) {
        box.innerHTML = "";
        return;
      }
      W.memberIds()
        .then(function (ids) {
          return W.apiUsers(ids);
        })
        .then(function (users) {
          var map = {},
            order = [];
          (users || []).forEach(function (u) {
            if (+u.banned || (W.isHiddenUser && W.isHiddenUser(u.nickname))) return;
            var g = tcGroup(u, "Nuovi arrivati");
            if (!map[g]) {
              map[g] = { name: g, cls: (u.group && u.group["class"]) || "", users: [] };
              order.push(g);
            }
            map[g].users.push(u);
          });
          if (!order.length) {
            box.innerHTML = '<p class="al-muted">Nessun gruppo da mostrare.</p>';
            return;
          }
          box.innerHTML = order
            .map(function (g) {
              var x = map[g];
              return (
                '<div class="al-group"><div class="al-group-h"><b class="' +
                esc(x.cls) +
                '">' +
                esc(x.name) +
                "</b><span>" +
                x.users.length +
                "</span></div>" +
                '<div class="al-on-list">' +
                x.users
                  .slice(0, 12)
                  .map(function (u) {
                    return avaLink(u.id, u.nickname);
                  })
                  .join("") +
                "</div></div>"
              );
            })
            .join("");
          W.loadAvatars(box);
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Gruppi non disponibili.</p>';
        });
    }
    function partners() {
      if (q("#al-partners") || d.body.classList.contains("guest")) return;
      var list = (C.partners || []).filter(function (p) {
        return p && p.link;
      });
      var cells = list
        .map(function (p) {
          return (
            '<a class="al-pt" href="' +
            esc(p.link) +
            '" target="_blank" rel="noopener" title="' +
            esc(p.nome || "") +
            '">' +
            (p.banner
              ? '<img src="' + esc(p.banner) + '" alt="' + esc(p.nome || "Forum partner") + '" loading="lazy">'
              : "<span>" + esc(p.nome || p.link) + "</span>") +
            "</a>"
          );
        })
        .join("");
      for (var i = list.length; i < 6; i++) cells += '<a class="al-pt al-pt-empty" href="/?f=65116616"><span>Il tuo banner qui</span></a>';
      var sec = d.createElement("section");
      sec.id = "al-partners";
      sec.className = "al-partners";
      sec.innerHTML =
        '<div class="al-pt-head"><span class="al-kick">Alleanze</span><h3>Forum partner</h3><a href="/?f=65116616">Richiedi l’affiliazione</a></div><div class="al-pt-grid">' +
        cells +
        "</div>";
      var cont = q(".container");
      if (cont) cont.appendChild(sec);
      else d.body.appendChild(sec);
    }
    function tint() {
      if (BID !== "topic" && BID !== "forum") return;
      var v = villageByText(txt(q("ul.nav")) + " | " + d.title);
      if (v) {
        d.body.classList.add("al-tinted");
        d.documentElement.style.setProperty("--al-acc", v.c);
      }
      if (BID === "topic") {
        var mt = q(".topic table.mback .mtitle"),
          secs = qa("ul.nav a"),
          sec = secs.length > 1 ? txt(secs[secs.length - 1]) : "";
        if (mt) mt.setAttribute("data-k", v ? v.kanji : "\u2726");
        if (mt && !q(".al-topic-kick", mt))
          mt.insertAdjacentHTML(
            "afterbegin",
            '<div class="al-topic-kick">' + (v ? crest(v, "al-crest-topic") : "") + (sec ? "<span>" + esc(sec) + "</span>" : "") + "</div>",
          );
      } else if (v) {
        var head = q(".wg-sec-head");
        if (head && !q(".al-crest", head)) head.insertAdjacentHTML("afterbegin", crest(v, "al-crest-head"));
      }
    }
    var JUMPS = [
      ["so-land", "Il cielo di Solaria", "\u2609"],
      ["f65083409", "Il Cancello", "I"],
      ["f65115753", "Le Effemeridi", "II"],
      ["f65123486", "Zodiac Academy", "III"],
      ["f65123495", "Le Quattro Case", "IV"],
      ["f65123499", "Il Regno di Solaria", "V"],
      ["f65123504", "Fuori dal Cielo", "VI"],
      ["al-registry", "Lo stato del cielo", "\u2726"],
    ];
    function rail() {
      if (d.body.classList.contains("guest") || q("#al-rail")) return;
      var nav = d.createElement("nav");
      nav.id = "al-rail";
      nav.className = "al-rail";
      nav.setAttribute("aria-label", "Navigazione rapida");
      var h =
          '<a class="al-rail-btn al-rail-home" href="/" data-tip="Home" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10 12 4l8 6v10H4zM9 20v-6h6v6"/></svg></a>',
        targets = [];
      if (BID === "board") {
        JUMPS.forEach(function (j) {
          var el = d.getElementById(j[0]);
          if (el && j[0].charAt(0) === "f") el = el.closest("li.skin_tbl");
          if (!el) return;
          targets.push(el);
          h +=
            '<button type="button" class="al-rail-btn al-rail-jump" data-i="' +
            (targets.length - 1) +
            '" data-tip="' +
            esc(j[1]) +
            '"><span>' +
            j[2] +
            "</span></button>";
        });
      }
      h +=
        '<button type="button" class="al-rail-btn al-rail-up" data-tip="Torna su"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>';
      nav.innerHTML = h;
      d.body.appendChild(nav);
      nav.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".al-rail-btn") : null;
        if (!b) return;
        if (b.classList.contains("al-rail-up")) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (b.classList.contains("al-rail-home")) return;
        var t = targets[+b.getAttribute("data-i")];
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
      });
      if (targets.length && "IntersectionObserver" in window) {
        var btns = qa(".al-rail-jump", nav);
        var io = new IntersectionObserver(
          function (es) {
            es.forEach(function (en) {
              var i = targets.indexOf(en.target);
              if (i > -1 && en.isIntersecting) {
                btns.forEach(function (x) {
                  x.classList.remove("is-on");
                });
                btns[i].classList.add("is-on");
              }
            });
          },
          { rootMargin: "-45% 0px -50% 0px" },
        );
        targets.forEach(function (t) {
          io.observe(t);
        });
      }
    }
    var CAST = 0;
    function cast() {
      if (q("#al-cast")) return;
      var a = d.createElement("aside");
      a.id = "al-cast";
      a.className = "al-cast";
      a.setAttribute("aria-label", "I personaggi di Solaria");
      a.innerHTML =
        '<div class="al-side-head"><span>I personaggi di Solaria</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-cast-body"><p class="al-muted">Caricamento…</p></div>';
      d.body.appendChild(a);
      q(".al-side-x", a).addEventListener("click", function () {
        castToggle(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-cast-open")) castToggle(false);
      });
      if (store("al-cast") === "1") castToggle(true);
    }
    function castToggle(open) {
      if (typeof open !== "boolean") open = !d.body.classList.contains("al-cast-open");
      d.body.classList.toggle("al-cast-open", open);
      store("al-cast", open ? "1" : "0");
      var b = q("#al-rail .al-rail-cast");
      if (b) b.classList.toggle("is-on", open);
      if (open && !CAST) {
        CAST = 1;
        fillCast(q("#al-cast .al-cast-body"));
      }
    }
    function fillCast(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var list = Object.keys(m || {})
            .map(function (k) {
              return m[k];
            })
            .filter(function (x) {
              return x && x.ok;
            });
          return Promise.all(
            list.map(function (x) {
              return W.getChar(x.mid).then(
                function (c) {
                  return { x: x, c: c || {} };
                },
                function () {
                  return { x: x, c: {} };
                },
              );
            }),
          );
        })
        .then(function (rows) {
          if (!rows.length) {
            box.innerHTML = '<p class="al-muted al-cast-empty">Nessuna scheda approvata, per ora.</p>';
            return;
          }
          var nm = function (r) {
            return charName(r.c) || r.x.title || "";
          };
          rows.sort(function (a, b) {
            return nm(a).localeCompare(nm(b));
          });
          var fame = rows.filter(function (r) {
              return r.x.fame;
            }),
            rest = rows.filter(function (r) {
              return !r.x.fame;
            });
          var item = function (r, big) {
            var c = r.c,
              v = villageOf(c) || NONE,
              name = nm(r);
            return (
              '<a class="al-ci' +
              (big ? " al-ci-fame" : "") +
              '" href="' +
              esc(r.x.href) +
              '" style="--vc:' +
              v.c +
              '"><span class="al-ci-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(name.charAt(0)) + "</i>") +
              "</span>" +
              '<span class="al-ci-txt"><b>' +
              esc(name) +
              "</b><small>" +
              [v.name, c.ruolo].filter(Boolean).map(esc).join(" · ") +
              "</small>" +
              (c.nick ? "<em>Interpretato da " + esc(c.nick) + "</em>" : "") +
              "</span>" +
              (v.name ? crest(v, "al-crest-sm") : "") +
              "</a>"
            );
          };
          box.innerHTML =
            (fame.length
              ? '<h3 class="al-box-h">Muro della fama</h3><div class="al-cast-fame">' +
                fame
                  .map(function (r) {
                    return item(r, true);
                  })
                  .join("") +
                "</div>"
              : "") +
            '<h3 class="al-box-h">Personaggi attivi <span class="al-cast-n">' +
            rest.length +
            '</span></h3><div class="al-cast-list">' +
            (rest.length
              ? rest
                  .map(function (r) {
                    return item(r);
                  })
                  .join("")
              : '<p class="al-muted">Tutti i personaggi attivi sono nel Muro della fama.</p>') +
            "</div>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Elenco non disponibile.</p>';
        });
    }
    function userIco() {
      var a = q(".wg-topbar ul.left > li:first-child > a");
      if (!a || q(".al-user-ico", a)) return;
      a.insertAdjacentHTML(
        "afterbegin",
        '<span class="wg-ico al-user-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>',
      );
      a.setAttribute("title", "Il mio account");
    }
    function boot() {
      [userIco, drawer, home, tint, partners, rail].forEach(function (fn) {
        W.safe(fn);
      });
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function catName(id) {
      var h = id ? q("#" + id + " .mtitle") : null;
      return h ? h.getAttribute("data-ghost") || txt(h) : "";
    }
    function isGame(r) {
      var n = fold(catName(r.cat));
      return (
        !!n &&
        (C.gameCategories || []).some(function (g) {
          return fold(g) === n;
        })
      );
    }
    function tagRows(ol) {
      var me = W.myId ? W.myId() : "",
        fresh = false;
      qa(":scope > li", ol).forEach(function (li) {
        if (li.getAttribute("data-wg")) return;
        li.setAttribute("data-wg", "1");
        fresh = true;
        Array.from(li.childNodes).forEach(function (n) {
          if (n.nodeType === 3 && !n.nodeValue.trim()) n.remove();
        });
        var nick = q(".nickname", li),
          mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] || "" : "";
        li.classList.add("wg-tm");
        if (mid && mid === me) li.classList.add("wg-tm-me");
        li.insertAdjacentHTML(
          "afterbegin",
          '<span class="wg-ava"' +
            (nick ? ' data-user="' + esc(nick.getAttribute("href") || "") + '"' : "") +
            ">" +
            esc((txt(nick) || "?").charAt(0)) +
            "</span>",
        );
      });
      if (fresh && C.avatars && W.loadAvatars) W.loadAvatars(ol);
    }
    function buildHub() {
      var hub = q(".wg-hub");
      if (!hub || hub.getAttribute("data-wg")) return;
      hub.setAttribute("data-wg", "1");
      var tabs = [
          ["tag", "tag", "Tagboard"],
          ["forum", "chat", "Forum"],
          ["gdr", "sword", "GDR"],
        ],
        cur = store("wg-hub");
      if (
        !tabs.some(function (t) {
          return t[0] === cur;
        })
      )
        cur = "tag";
      hub.innerHTML =
        '<div class="wg-hub-tabs" role="tablist">' +
        tabs
          .map(function (t) {
            return '<button type="button" role="tab" data-hub="' + t[0] + '">' + svg(t[1], 13) + "<span>" + t[2] + "</span></button>";
          })
          .join("") +
        "</div>" +
        tabs
          .map(function (t) {
            return (
              '<div class="wg-hub-pane" data-pane="' +
              t[0] +
              '">' +
              (t[0] === "tag" ? '<p class="wg-recent-empty">La tagboard non &egrave; attiva.</p>' : '<div class="wg-recent-list"></div>') +
              "</div>"
            );
          })
          .join("");
      function show(k) {
        cur = k;
        store("wg-hub", k);
        qa("[data-hub]", hub).forEach(function (b) {
          var on = b.getAttribute("data-hub") === k;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", String(on));
        });
        qa(".wg-hub-pane", hub).forEach(function (p) {
          p.classList.toggle("on", p.getAttribute("data-pane") === k);
        });
      }
      hub.addEventListener("click", function (e) {
        var b = e.target.closest("[data-hub]");
        if (b) show(b.getAttribute("data-hub"));
      });
      var tb = q(".container > div.tag") || q("div.tag");
      show(!tb && cur === "tag" ? "forum" : cur);
      if (tb) {
        var pane = q('[data-pane="tag"]', hub);
        pane.innerHTML = "";
        pane.classList.add("is-tag");
        pane.appendChild(tb);
        var ta = q("textarea", tb);
        if (ta) ta.setAttribute("placeholder", "Scrivi un messaggio\u2026");
        var ol = q("#tagObject", tb);
        if (ol) {
          tagRows(ol);
          new MutationObserver(function () {
            tagRows(ol);
          }).observe(ol, { childList: true });
        }
      }
      (W.after = W.after || []).push(function () {
        W.renderRecent(
          q('[data-pane="forum"] .wg-recent-list', hub),
          function (r) {
            return !isGame(r);
          },
          6,
        );
        W.renderRecent(q('[data-pane="gdr"] .wg-recent-list', hub), isGame, 6);
      });
    }
    function markGameCats() {
      qa(".board > li.skin_tbl").forEach(function (c) {
        var n = fold(txt(q(".mtitle", c)));
        if (
          n &&
          (C.gameCategories || []).some(function (g) {
            return fold(g) === n;
          })
        )
          c.classList.add("wg-cat-game");
      });
    }
    if (d.body.id === "board") {
      W.safe(markGameCats);
      W.safe(buildHub);
    }
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.al3HomeDone || document.body.id !== "board") return;
    W.al3HomeDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      fold = AL.fold,
      villageOf = AL.villageOf,
      ago = AL.ago,
      prof = AL.prof;
    function chars() {
      return P(W.sheetIndex()).then(function (idx) {
        var ents = Object.keys(idx || {})
          .map(function (k) {
            return idx[k];
          })
          .filter(function (e) {
            return e && e.ok;
          });
        return Promise.all(
          ents.map(function (e) {
            return P(W.getChar(e.mid))
              .then(function (c) {
                return { e: e, c: c };
              })
              .catch(function () {
                return { e: e, c: null };
              });
          }),
        );
      });
    }
    function summit() {
      var sm = one(".al-summit");
      if (!sm || sm.classList.contains("al3-sm")) return;
      sm.classList.add("al3-sm");
      var core = one(".al-core", sm),
        stage = one(".al-stage", sm),
        S = C.sections || {},
        st = {};
      all(".al-plate", sm).forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/f=([0-9]+)/),
          fid = m ? m[1] : "",
          img = (S["f" + fid] || {}).img || "";
        var row = d.getElementById("f" + fid),
          when = row ? tx(one(".zz .when", row)) : "";
        st[fid] = { n: 0, g: row ? parseInt(tx(one(".topics em", row)), 10) || 0 : 0, t: when ? W.parseWhen(when) || 0 : 0, a: a };
        if (img) a.insertAdjacentHTML("afterbegin", '<span class="al3-pl-img" style="--pimg:url(' + esc(img) + ')"></span>');
        a.insertAdjacentHTML("beforeend", '<span class="al3-pl-st"><i data-k="n">0</i> personaggi · <i>' + st[fid].g + "</i> discussioni</span>");
        a.addEventListener("mouseenter", function () {
          if (core && img) {
            core.style.setProperty("--cimg", "url(" + img + ")");
            core.classList.add("al3-core-img");
          }
        });
      });
      if (stage && core)
        stage.addEventListener("mouseleave", function () {
          core.classList.remove("al3-core-img");
        });
      var tot = d.createElement("div");
      tot.className = "al3-sm-tot";
      sm.appendChild(tot);
      chars()
        .then(function (list) {
          list.forEach(function (x) {
            var v = villageOf(x.c);
            if (v && st[v.f]) st[v.f].n++;
          });
          var n = 0,
            g = 0,
            last = 0;
          Object.keys(st).forEach(function (k) {
            var s = st[k],
              i = one("[data-k=n]", s.a);
            if (i) i.textContent = s.n;
            n += s.n;
            g += s.g;
            last = Math.max(last, s.t);
          });
          tot.innerHTML =
            "<div><b>" +
            n +
            "</b><span>Personaggi delle Quattro Nazioni</span></div><div><b>" +
            g +
            "</b><span>Discussioni aperte</span></div><div><b>" +
            (last ? ago(last) : "-") +
            "</b><span>Ultima attività</span></div>";
        })
        .catch(function () {});
    }
    function alRecent() {
      return new Promise(function (res) {
        var n = 0;
        (function k() {
          if (Array.isArray(W.recent)) return res(W.recent);
          if (++n > 25) return res([]);
          setTimeout(k, 200);
        })();
      });
    }
    function registry() {
      var col = one(".al-registry .al-reg-col");
      if (!col || col.classList.contains("al3-rc")) return;
      col.classList.add("al3-rc");
      col.innerHTML =
        '<div class="al-day al3-hide"></div><h3 class="al-box-h">Visti di recente</h3><div class="al3-seen"><p class="al-muted">Caricamento…</p></div><p class="al3-seen-c"></p><div class="al3-newest"></div>';
      var box = one(".al3-seen", col),
        cnt = one(".al3-seen-c", col),
        nw = one(".al3-newest", col);
      Promise.all([
        P(W.memberIds()).then(function (ids) {
          return P(W.apiUsers(ids));
        }),
        P(W.active24()).catch(function () {
          return {};
        }),
        alRecent(),
      ])
        .then(function (r) {
          var users = Array.isArray(r[0]) ? r[0] : [],
            act = r[1] || {},
            on = {},
            seen = {},
            now = Date.now(),
            list = [],
            me = String(W.myId() || "");
          (act.list || []).forEach(function (u) {
            on[String(u.id)] = 1;
          });
          (r[2] || []).forEach(function (x) {
            var m = String(x.whoHref || "").match(/MID=([0-9]+)/);
            if (m && x.t > (seen[m[1]] || 0)) seen[m[1]] = x.t;
          });
          users.forEach(function (u) {
            var id = String(u.id),
              t = Date.parse(u.lastActivity || u.lastVisit || "");
            if (isNaN(t)) t = on[id] ? now : 0;
            if (id === me) t = now;
            if (seen[id] > t) t = seen[id];
            if (t && now - t <= 2592e6 && !(W.isHiddenUser && W.isHiddenUser(u.nickname))) list.push({ u: u, t: t });
          });
          list.sort(function (a, b) {
            return b.t - a.t;
          });
          box.innerHTML = list.length
            ? list
                .map(function (x) {
                  var u = x.u;
                  return (
                    '<a class="al3-seen-u" href="' +
                    prof(u.id) +
                    '" title="' +
                    esc(u.nickname) +
                    '"><span class="al3-seen-av">' +
                    (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : "") +
                    "</span><b>" +
                    esc(u.nickname) +
                    "</b><small>" +
                    (now - x.t < 864e5 ? "oggi" : ago(x.t)) +
                    "</small></a>"
                  );
                })
                .join("")
            : '<p class="al-muted">Nessuno negli ultimi 30 giorni.</p>';
          cnt.innerHTML = "<b>" + list.length + "</b>" + (list.length === 1 ? " persona" : " persone") + " negli ultimi 30 giorni";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Non disponibile.</p>';
        });
      chars()
        .then(function (list) {
          var best = null;
          list.forEach(function (x) {
            var n = x.e && x.e.n != null ? x.e.n : 1e9;
            if (!best || n < best.n) best = { n: n, x: x };
          });
          return best ? best.x : null;
        })
        .then(function (x) {
          if (!x || !x.c) return;
          var c = x.c,
            v = villageOf(c) || { c: "var(--gold)", name: "", kanji: "\u2726" };
          nw.style.setProperty("--vc", v.c);
          nw.innerHTML =
            '<span class="al3-nw-k"><svg class="al3-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3.1-5.4 3.1 1.2-6L3.3 9.3l6.1-.7z"/></svg>Ultimo personaggio</span>' +
            '<a class="al3-nw" href="' +
            esc(x.e.href) +
            '"><span class="al3-nw-pic">' +
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
            '<span class="al-crest" style="--vc:' +
            v.c +
            '"><i>' +
            glyphOf(v) +
            "</i></span></span>" +
            '<span class="al3-nw-id"><b>' +
            esc(c.nome || x.e.title) +
            "</b><em>" +
            esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
            "</em><small>Interpretato da " +
            esc(c.nick || "") +
            "</small></span></a>";
        })
        .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        [summit, registry].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - TOCCA A TE: turni nelle giocate ===== */
(function () {
  function run(W) {
    if (W.alTurnsDone) return;
    W.alTurnsDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      BID = d.body.id,
      AL = window.NR || {};
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function ago(t) {
      return t && AL.ago ? AL.ago(t) : "";
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var TURNS = (C.turnSections || []).map(String),
      WIN = 12,
      KEEP = 30,
      MAXT = 60,
      TTL = 6e5,
      KEY = "al-turns1:" + ME,
      SKIP = (C.turnSkip || []).map(String);
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/></svg>';
    function isGame(f) {
      return TURNS.indexOf(String(f)) > -1;
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.x ? o : { t: 0, x: {} };
    }
    function save(o) {
      try {
        Object.keys(o.x)
          .sort(function (a, b) {
            return (o.x[b].lt || 0) - (o.x[a].lt || 0);
          })
          .slice(MAXT)
          .forEach(function (k) {
            delete o.x[k];
          });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    /* Il turno: tra chi ha scritto negli ultimi messaggi, tocca a chi aspetta da più tempo. */
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", lw: w.length ? w[w.length - 1][0] : "", solo: order.length < 2 };
    }
    function state(x) {
      var seq = (x.p || []).slice(),
        lp = seq[seq.length - 1],
        t;
      if (!seq.length) {
        t = { order: x.lw ? [x.lw] : [], next: x.lw && x.lw !== ME ? ME : "", lw: x.lw, solo: false, exact: false };
      } else {
        var extra = x.n != null && x.pc != null ? x.n - x.pc : (x.lt || 0) > lp[1] ? 2 : 0;
        if (extra > 0 && x.lw) seq.push([x.lw, x.lt, ""]);
        t = turnOf(seq);
        t.exact = extra < 2;
      }
      t.lt = Math.max(x.lt || 0, lp ? lp[1] : 0);
      t.mine = !!t.next && t.next === ME;
      return t;
    }
    function shown(x) {
      return x.me && isGame(x.f) && (!x.hide || (x.lt || 0) > x.hide);
    }
    function nameOf(mid) {
      var h = W.store("olf-char1:" + mid),
        c = h && h.c;
      return c ? c.nome || c.nick || "" : "";
    }
    /* ----- dentro la discussione ----- */
    function topicPage() {
      var tp = one(".topic"),
        tid = param(location.search, "t");
      if (!tp || !tid) return;
      var navs = all(".nav a"),
        fid = "";
      navs.forEach(function (a) {
        var f = param(a.getAttribute("href"), "f");
        if (f) fid = f;
      });
      if (!isGame(fid)) return;
      var posts = all("li.post", tp)
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/),
            pid = (li.id || "").replace(/\D/g, ""),
            w = one(".when", li) || one(".al3-pbar-l", li);
          return m && pid ? [m[1], when(tx(w)), pid] : null;
        })
        .filter(Boolean);
      if (!posts.length) return;
      var cur = +(param(location.search, "st") || 0),
        max = cur;
      all('a[href*="st="]').forEach(function (a) {
        var h = a.getAttribute("href") || "";
        if (param(h, "t") !== tid) return;
        var s = +param(h, "st");
        if (s > max) max = s;
      });
      var isLast = max <= cur;
      var o = load(),
        x = o.x[tid] || {},
        seq = merge(x.p, posts);
      if (
        x.me ||
        seq.some(function (q) {
          return q[0] === ME;
        })
      ) {
        var sn = tx(navs[navs.length - 1]),
          ti = d.title;
        if (sn && ti.slice(-(sn.length + 3)) === " - " + sn) ti = ti.slice(0, -(sn.length + 3));
        x.me = 1;
        x.ti = ti;
        x.f = fid;
        x.sn = sn;
        x.p = seq.slice(-KEEP);
        if (isLast) {
          var lp = seq[seq.length - 1];
          x.lw = lp[0];
          x.lt = lp[1];
          x.n = cur + posts.length - 1;
          x.pc = x.n;
        }
        o.x[tid] = x;
        save(o);
      }
      if (!isLast) return;
      var t = turnOf(seq);
      if (t.solo) return;
      bar(tp, t);
      qr(t);
    }
    function who(mid) {
      return P(W.getChar(mid))
        .then(function (c) {
          c = c || {};
          return { name: c.nome || c.nick || "", pic: c.nome ? c.ritratto : c.ava };
        })
        .catch(function () {
          return { name: "", pic: "" };
        });
    }
    function bar(tp, t) {
      if (one(".al-tt-bar", tp)) return;
      var mine = t.next === ME,
        box = el("section", "al-tt-bar" + (mine ? " is-me" : ""));
      box.innerHTML =
        '<span class="al-tt-k">' +
        ICO +
        'Turno</span><p class="al-tt-now">' +
        (mine ? '<b>Tocca a te!</b><a class="al-tt-go" href="#newReply">Rispondi</a>' : 'Tocca a <b data-mid="' + esc(t.next) + '">…</b>') +
        '</p><ol class="al-tt-ord" aria-label="Ordine dei turni"></ol>';
      var ol = one(".al-tt-ord", box);
      t.order.forEach(function (mid, i) {
        var li = el("li", i === 0 ? "is-next" : "", "<i>" + (i + 1) + "</i><span>…</span>");
        ol.appendChild(li);
        who(mid).then(function (w) {
          one("span", li).textContent = w.name || "?";
          if (w.pic) one("i", li).innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
        });
      });
      if (!mine)
        who(t.next).then(function (w) {
          var b = one("b[data-mid]", box);
          if (b) b.textContent = w.name || "?";
        });
      var list = one("ol.List", tp);
      if (list && list.parentNode) list.parentNode.insertBefore(box, list);
      else tp.insertBefore(box, tp.firstChild);
      var go = one(".al-tt-go", box);
      if (go)
        go.addEventListener("click", function (e) {
          var f = d.getElementById("newReply");
          if (!f) return;
          e.preventDefault();
          f.scrollIntoView({ behavior: "smooth", block: "start" });
          var ta = one("textarea", f);
          if (ta)
            setTimeout(function () {
              ta.focus();
            }, 400);
        });
    }
    function qr(t) {
      var f = d.getElementById("newReply"),
        h = f && one(".mtitle", f);
      if (!h || one(".al-tt-qr", h)) return;
      var mine = t.next === ME,
        s = el("span", "al-tt-qr" + (mine ? " is-me" : ""), mine ? "È il tuo turno" : "Tocca a <b>…</b>");
      h.appendChild(s);
      if (!mine)
        who(t.next).then(function (w) {
          one("b", s).textContent = w.name || "?";
        });
    }
    /* ----- elenchi delle sezioni (anche quelli scaricati) ----- */
    function rows(doc, o, fid, sn) {
      var ch = false;
      all(".big_list > li", doc).forEach(function (li) {
        var t = (li.className.match(/\bt(\d+)\b/) || [])[1];
        if (!t) return;
        var st = (li.className.match(/\bm(\d+)\b/) || [])[1],
          x = o.x[t],
          wa = one(".zz .who a", li) || one('.zz a[class*="user"]', li),
          lw = wa ? (wa.className.match(/user(\d+)/) || [])[1] || param(wa.getAttribute("href"), "MID") : "",
          lt = when(tx(one(".zz .when", li))),
          n = +(tx(one(".replies", li)).replace(/\D/g, "") || 0);
        if (!x) {
          if (st !== ME && lw !== ME) return;
          x = o.x[t] = { me: 1, p: [] };
          ch = true;
        }
        x.ti = tx(one(".web a", li)) || x.ti;
        x.f = fid;
        if (sn) x.sn = sn;
        if (x.n == null || n > x.n || lt > (x.lt || 0)) {
          if (n !== x.n || lw !== x.lw) ch = true;
          x.n = n;
          if (lw) x.lw = lw;
          if (lt) x.lt = lt;
        }
      });
      return ch;
    }
    function forumPage() {
      var fid = param(location.search, "f");
      if (!isGame(fid)) return;
      var o = load();
      if (rows(d, o, fid, d.title.split(" - ")[0])) save(o);
    }
    function homePage() {
      var o = load(),
        ch = false;
      (W.recent || []).forEach(function (r) {
        var t = param(r.href, "t"),
          f = param(r.secHref, "f"),
          lw = param(r.whoHref, "MID"),
          lt = when(r.when),
          x = o.x[t];
        if (!t || !isGame(f)) return;
        if (!x) {
          if (lw !== ME) return;
          x = o.x[t] = { me: 1, p: [], ti: r.topic, f: f, sn: r.sec };
          ch = true;
        }
        if (lt > (x.lt || 0)) {
          x.lt = lt;
          x.lw = lw;
          ch = true;
        }
      });
      if (ch) save(o);
    }
    var busy = false;
    function refresh(force) {
      var o = load();
      if (busy || (!force && o.t > Date.now() - TTL) || (force && o.t > Date.now() - 6e4)) return P(false);
      busy = true;
      var fids = [];
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && (!x.lt || x.lt > Date.now() - 2592e6) && fids.indexOf(x.f) < 0) fids.push(x.f);
      });
      return Promise.all(
        fids.slice(0, 4).map(function (f) {
          return fetch("/?f=" + f, { credentials: "same-origin" })
            .then(W.decodePage)
            .then(function (html) {
              var doc = new DOMParser().parseFromString(html, "text/html");
              rows(doc, o, f, doc.title.split(" - ")[0]);
            })
            .catch(function () {});
        }),
      ).then(function () {
        o.t = Date.now();
        save(o);
        busy = false;
        return true;
      });
    }
    /* ----- pulsante e pannello nella barra in alto ----- */
    var btn = null,
      pop = null;
    function counts() {
      var o = load(),
        n = 0;
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && state(x).mine) n++;
      });
      return n;
    }
    function badge() {
      if (!btn) return;
      var n = counts(),
        em = one("em", btn);
      if (!n) {
        if (em) em.parentNode.removeChild(em);
        btn.classList.remove("is-on");
        return;
      }
      if (!em) {
        em = d.createElement("em");
        btn.appendChild(em);
      }
      em.textContent = n;
      btn.classList.add("is-on");
    }
    function topbar() {
      var labels = all(".wg-topbar a.wg-navlink"),
        ref = null;
      labels.forEach(function (a) {
        if (/notifich/i.test(tx(one(".wg-nav-label", a))) && !ref) ref = a.closest("li") || a;
      });
      if (!ref || one(".al-tt-btn")) return;
      var li = d.createElement(ref.tagName === "LI" ? "li" : "span");
      li.className = (ref.tagName === "LI" ? "menu " : "") + "al-tt-li";
      li.innerHTML =
        '<a class="wg-navlink al-tt-btn" href="#" title="Tocca a te" aria-label="Tocca a te" aria-haspopup="true" aria-expanded="false"><span class="wg-ico">' +
        ICO +
        '</span><span class="wg-nav-label">Tocca a te</span></a>';
      ref.parentNode.insertBefore(li, ref);
      btn = one("a", li);
      badge();
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
      d.addEventListener("click", function (e) {
        if (pop && !pop.hidden && !pop.contains(e.target) && !btn.contains(e.target)) close();
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && pop && !pop.hidden) close();
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      pop.style.top = Math.round(r.bottom + 8) + "px";
      pop.style.right = Math.max(8, Math.round(window.innerWidth - r.right - 60)) + "px";
    }
    function close() {
      if (!pop) return;
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
    function toggle() {
      if (pop && !pop.hidden) return close();
      if (!pop) {
        pop = el("div", "al-tt-pop");
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-label", "Tocca a te");
        d.body.appendChild(pop);
        pop.addEventListener("click", onPop);
      }
      pop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      place();
      render(false);
      refresh(false).then(function (ch) {
        if (ch && !pop.hidden) render(false);
        badge();
      });
    }
    function onPop(e) {
      var x = e.target.closest("[data-hide]"),
        r = e.target.closest(".al-tt-rf");
      if (x) {
        e.preventDefault();
        var o = load(),
          k = x.getAttribute("data-hide");
        if (o.x[k]) {
          o.x[k].hide = o.x[k].lt || Date.now();
          save(o);
        }
        render(false);
        badge();
      }
      if (r) {
        e.preventDefault();
        render(true);
        refresh(true).then(function () {
          render(false);
          badge();
        });
      }
    }
    function render(loading) {
      var o = load(),
        items = Object.keys(o.x)
          .filter(function (k) {
            return shown(o.x[k]);
          })
          .map(function (k) {
            return { k: k, x: o.x[k], s: state(o.x[k]) };
          })
          .sort(function (a, b) {
            return b.s.mine - a.s.mine || (b.s.lt || 0) - (a.s.lt || 0);
          }),
        need = [];
      function item(it) {
        var x = it.x,
          s = it.s,
          label;
        if (s.mine) label = s.exact ? "Tocca a te" : "Forse tocca a te";
        else if (s.next) {
          label = 'Tocca a <span data-mid="' + esc(s.next) + '">' + esc(nameOf(s.next) || "…") + "</span>";
          if (!nameOf(s.next)) need.push(s.next);
        } else label = "In attesa";
        return (
          '<div class="al-tt-row"><a class="al-tt-it' +
          (s.mine ? " is-me" : "") +
          '" href="/?t=' +
          esc(it.k) +
          '#newpost"><span class="al-tt-txt"><b>' +
          esc(x.ti || "Giocata") +
          "</b><small>" +
          esc([x.sn, s.lt ? ago(s.lt) : ""].filter(Boolean).join(" · ")) +
          '</small></span><em class="al-tt-st">' +
          label +
          '</em></a><button type="button" class="al-tt-x" data-hide="' +
          esc(it.k) +
          '" title="Togli dalla lista finché qualcuno non risponde" aria-label="Togli dalla lista">×</button></div>'
        );
      }
      var mine = items.filter(function (i) {
          return i.s.mine;
        }),
        wait = items.filter(function (i) {
          return !i.s.mine;
        });
      var h =
        '<header class="al-tt-head"><h3>Tocca a te</h3><small>' +
        (loading ? "Aggiorno…" : o.t ? "Aggiornato " + ago(o.t) : "") +
        '</small><button type="button" class="al-tt-rf">Aggiorna</button></header>';
      if (!items.length) h += '<p class="al-tt-empty">Nessuna giocata per ora. Le discussioni di gioco in cui scrivi compaiono qui da sole.</p>';
      else {
        if (mine.length) h += '<p class="al-tt-grp">Tocca a te</p>' + mine.map(item).join("");
        if (wait.length) h += '<p class="al-tt-grp">In attesa</p>' + wait.map(item).join("");
      }
      h += '<p class="al-tt-note">Il turno segue l\'ordine di chi scrive: tocca a chi aspetta da più tempo.</p>';
      pop.innerHTML = h;
      if (need.length)
        P(
          W.apiUsers(
            need.filter(function (v, i, a) {
              return a.indexOf(v) === i;
            }),
          ),
        )
          .then(function (us) {
            (us || []).forEach(function (u) {
              all('[data-mid="' + u.id + '"]', pop).forEach(function (s) {
                s.textContent = u.nickname;
              });
            });
          })
          .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        if (BID === "topic") W.safe(topicPage);
        if (BID === "forum") W.safe(forumPage);
        if (BID === "board") W.safe(homePage);
        W.safe(topbar);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function (C) {
  "use strict";
  if (!C) return;
  var d = document;
  var ICONS = {
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
    map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
    users: "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8",
    scroll: "M8 3h11v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h11v1a3 3 0 0 0 3 3M8 3a3 3 0 0 0-3 3v10M11 8h5M11 12h5",
    chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    crown: "M3 18h18M4 16 3 7l5 4 4-6 4 6 5-4-1 9z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z",
    rss: "M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01",
    help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
    lock: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
    pin: "M9 4h6l-1 6 3 3H7l3-3zM12 13v8",
    flame: "M12 21c-4 0-7-3-7-7 0-4 4-6 4-10 2 2 3 4 3 6 1-1 2-2 2-4 3 3 5 5 5 8 0 4-3 7-7 7z",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0",
    plus: "M12 5v14M5 12h14",
    reply: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v5",
    print: "M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z",
    layers: "M12 3 2 8l10 5 10-5zM2 13l10 5 10-5",
    left: "M15 18l-6-6 6-6",
    right: "M9 18l6-6-6-6",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    pen: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
    up: "M18 15l-6-6-6 6",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    user: "M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
    image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
    folder: "M3 6h6l2 2h10v11H3z",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    note: "M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h6",
  };
  function svg(name, size) {
    var s = size || 14;
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      (ICONS[name] || (C.icons || {})[name] || ICONS.home) +
      '"/></svg>'
    );
  }
  var AMP = String.fromCharCode(38),
    LT = String.fromCharCode(60);
  function esc(s) {
    return String(s == null ? "" : s)
      .split(AMP)
      .join(AMP + "amp;")
      .split(LT)
      .join(AMP + "lt;")
      .split(">")
      .join(AMP + "gt;")
      .split('"')
      .join(AMP + "quot;")
      .split("'")
      .join(AMP + "#39;");
  }
  function q(sel, root) {
    return (root || d).querySelector(sel);
  }
  function qa(sel, root) {
    return Array.from((root || d).querySelectorAll(sel));
  }
  function txt(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function attr(el, name) {
    return el ? el.getAttribute(name) || "" : "";
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      return null;
    }
  }
  var HERO_ART =
    "";
  function forumName() {
    if (C.title) return C.title;
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) {
      store("wg-name", rss);
      return rss;
    }
    return store("wg-name") || txt(q(".nav a")) || rss || d.title;
  }
  function buildHero() {
    var h = q(".header"),
      box = q(".container");
    if (!h && box) {
      box.insertAdjacentHTML("afterbegin", '<h1 class="header wg-hero"><a href="/"><span>' + esc(forumName()) + "</span></a></h1>");
      h = q(".header");
    }
    if (!h) return;
    if (C.banner) {
      h.style.setProperty("--banner", 'url("' + C.banner.split('"').join("") + '")');
      h.classList.add("has-img");
    } else if (!q(".wg-hero-art", h)) h.insertAdjacentHTML("afterbegin", HERO_ART);
    var a = q("a", h);
    if (a && C.tagline && !q(".wg-tagline", h)) a.insertAdjacentHTML("beforeend", '<span class="wg-tagline">' + esc(C.tagline) + "</span>");
  }
  function buildNav() {
    var right = q(".menuwrap .right");
    if (!right || q(".wg-nav", right) || !C.nav) return;
    right.insertAdjacentHTML(
      "afterbegin",
      C.nav
        .map(function (n) {
          return (
            '<li class="wg-nav"><a href="' +
            esc(abs(n.href)) +
            '" title="' +
            esc(n.label) +
            '"><span class="wg-ico">' +
            svg(n.icon) +
            '</span><span class="wg-nav-label">' +
            esc(n.label) +
            "</span></a></li>"
          );
        })
        .join(""),
    );
    qa("li.icon", right).forEach(function (li, i) {
      var sp = q(":scope > a > span", li);
      if (!sp || sp.classList.contains("wg-ico")) return;
      var name = li.classList.contains("rss") ? "rss" : li.classList.contains("help") ? "help" : i === 0 ? "star" : "users";
      sp.removeAttribute("style");
      sp.className = "wg-ico";
      sp.innerHTML = svg(name);
    });
  }
  function section(li) {
    var link = q(".web a", li),
      where = q(".zz .where a", li),
      who = q(".zz .who a", li);
    var nums = qa(".yy em", li).map(txt);
    var desc = q(".desc", li);
    return {
      id: li.id,
      name: txt(link),
      href: attr(link, "href") || "#",
      desc: desc ? desc.innerHTML.trim() : "",
      subs: qa(".subs a", li).map(function (a) {
        return { href: attr(a, "href"), label: txt(a) };
      }),
      topics: nums[0] || "0",
      replies: nums[1] || "0",
      when: where ? txt(q(".zz .when", li)) : "",
      topic: txt(where),
      topicHref: attr(where, "href"),
      who: txt(who),
      whoHref: attr(who, "href"),
      on: li.classList.contains("on"),
      cat: (li.closest(".skin_tbl") || {}).id || "",
      cfg: (C.sections && (C.sections[li.id] || C.sections[txt(link)])) || {},
    };
  }
  function avatarBox(s) {
    return '<span class="wg-ava" data-user="' + esc(s.whoHref) + '">' + esc(s.who.charAt(0)) + "</span>";
  }
  var RECENT = [],
    RAWCATS = [];
  function lastPost(s) {
    if (!s.topic) return '<div class="wg-last wg-last-empty">Nessun messaggio, per ora.</div>';
    RECENT.push({ topic: s.topic, href: s.topicHref, when: s.when, who: s.who, whoHref: s.whoHref, sec: s.name, secHref: s.href, cat: s.cat });
    return (
      avatarBox(s) +
      '<div class="wg-last"><a class="wg-last-title" href="' +
      esc(s.topicHref) +
      '">' +
      esc(s.topic) +
      "</a>" +
      '<div class="wg-last-when">' +
      esc(s.when) +
      "</div>" +
      '<div class="wg-last-who">Scritto da <a href="' +
      esc(s.whoHref) +
      '">' +
      esc(s.who) +
      "</a></div></div>"
    );
  }
  function count(s) {
    return '<span class="wg-count">' + esc(s.topics) + " discussioni &middot; " + esc(s.replies) + " risposte</span>";
  }
  function paint(el, cfg) {
    if (cfg.acc) el.style.setProperty("--acc", cfg.acc);
    if (cfg.img) {
      el.style.setProperty("--img", 'url("' + cfg.img.replace(/"/g, "") + '")');
      el.classList.add("has-img");
    } else {
      el.style.removeProperty("--img");
      el.classList.remove("has-img");
    }
  }
  function buildCard(li) {
    if (li.classList.contains("wg-card")) return;
    var s = section(li);
    if (!s.name) return;
    var chips = s.subs.length
      ? '<div class="wg-card-rule"></div><div class="wg-chips">' +
        s.subs
          .map(function (x) {
            return '<a href="' + esc(x.href) + '">' + esc(x.label) + "</a>";
          })
          .join("") +
        "</div>"
      : "";
    li.classList.add("wg-card");
    paint(li, s.cfg);
    li.innerHTML =
      '<div class="wg-card-top"><h3 class="wg-card-title"><a href="' +
      esc(s.href) +
      '">' +
      esc(s.name) +
      "</a></h3>" +
      (s.desc ? '<div class="wg-card-desc">' + s.desc + "</div>" : "") +
      chips +
      "</div>" +
      '<div class="wg-card-bar">' +
      lastPost(s) +
      count(s) +
      "</div>";
  }
  function loadAvatars(root) {
    if (!window.fetch) return;
    var need = {},
      me = myId(),
      mine = q(".menuwrap .left .avatar img");
    if (me && mine && mine.getAttribute("src")) store("wg-ava2:" + me, { t: Date.now(), src: mine.getAttribute("src") });
    qa(".wg-ava[data-user]", root).forEach(function (box) {
      if (box.getAttribute("data-done")) return;
      box.setAttribute("data-done", "1");
      var id = (box.getAttribute("data-user").match(/MID=(\d+)/i) || [])[1];
      if (!id) return;
      box.setAttribute("data-mid", id);
      var hit = store("wg-ava2:" + id);
      if (hit && hit.src) setAva(box, hit.src);
      if (!hit || hit.t < Date.now() - 6e5) need[id] = 1;
    });
    var ids = Object.keys(need);
    if (!ids.length) return;
    apiUsers(ids)
      .then(function (users) {
        users.forEach(function (u) {
          var src = u.avatar || "";
          store("wg-ava2:" + u.id, { t: Date.now(), src: src });
          if (src)
            qa('.wg-ava[data-mid="' + u.id + '"]').forEach(function (b) {
              setAva(b, src);
            });
        });
      })
      .catch(function () {});
  }
  function setAva(box, src) {
    box.innerHTML = '<img src="' + esc(src) + '" alt="">';
  }
  function ghosts() {
    qa(".board .mtitle").forEach(function (h) {
      h.setAttribute("data-ghost", txt(h));
    });
  }
  function findCat(key) {
    if (!key) return null;
    var k = String(key).trim().toLowerCase();
    return (
      qa(".board > li.skin_tbl").filter(function (c) {
        return c.id.toLowerCase() === k || txt(q(".mtitle", c)).toLowerCase() === k;
      })[0] || null
    );
  }
  function buildStats() {
    var st = q("ul.stats");
    if (st) st.style.display = "none";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(),
      now = new Date(),
      day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/),
      dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function renderRecent(el, only, n) {
    var seen = {};
    var list = RECENT.filter(function (r) {
      if (!r.href || seen[r.href] || (only && !only(r))) return false;
      seen[r.href] = 1;
      r.t = parseWhen(r.when);
      return true;
    })
      .sort(function (a, b) {
        return b.t - a.t;
      })
      .slice(0, n || 6);
    if (!list.length) {
      el.innerHTML = '<p class="wg-recent-empty">Nessuna attivit&agrave; da mostrare.</p>';
      return;
    }
    el.innerHTML = list
      .map(function (r) {
        return (
          '<div class="wg-recent-item">' +
          avatarBox({ who: r.who || "?", whoHref: r.whoHref }) +
          '<div class="wg-recent-txt"><a class="wg-recent-title" href="' +
          esc(r.href) +
          '">' +
          esc(r.topic) +
          "</a>" +
          "<small>" +
          (r.sec ? 'in <a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> &middot; " : "") +
          "di " +
          esc(r.who) +
          "</small></div>" +
          "<time>" +
          esc(r.when) +
          "</time></div>"
        );
      })
      .join("");
  }
  /* campi della scheda di Solaria (nome interno, etichetta) */
  var FIELDS = [
    ["villaggio", "Casa"],
    ["regno", "Ruolo"],
    ["anno", "Anno"],
    ["alias", "Soprannome"],
    ["eta", "Età"],
    ["nascita", "Data di nascita"],
    ["segno", "Segno"],
    ["elementi", "Elementi"],
    ["affinita", "Affinità"],
    ["ordine", "Ordine"],
    ["potenza", "Potenza"],
    ["esaurimento", "Esaurimento"],
    ["crepe", "Crepe"],
    ["doni", "Doni"],
    ["legame", "Legame"],
    ["famiglia", "Famiglia"],
    ["provenienza", "Provenienza"],
    ["braccare", "Braccare"],
    ["studiare", "Studiare"],
    ["osservare", "Osservare"],
    ["plasmare", "Plasmare"],
    ["destreggiarsi", "Destreggiarsi"],
    ["sgattaiolare", "Sgattaiolare"],
    ["combattere", "Combattere"],
    ["scatenare", "Scatenare"],
    ["incanalare", "Incanalare"],
    ["dominare", "Dominare"],
    ["frequentare", "Frequentare"],
    ["ammaliare", "Ammaliare"],
    ["stato", "Stato"],
    ["pv", "Volto"],
    ["player", "Interpretato da"],
    ["citazione", "Citazione"],
    ["galleria", "Galleria"],
    ["scheda", "Scheda"],
    ["nome", "Nome"],
    ["ritratto", "Ritratto"],
  ];
  var ALIASES = {
    appartenenza: "villaggio",
    fazione: "villaggio",
    status: "regno",
    "anno accademico": "anno",
    nascita: "nascita",
    compleanno: "nascita",
    "nato il": "nascita",
    "nata il": "nascita",
    "segno zodiacale": "segno",
    elemento: "elementi",
    "affinita elementale": "affinita",
    "ordine fae": "ordine",
    potere: "potenza",
    stress: "esaurimento",
    traumi: "crepe",
    dono: "doni",
    "legame stellare": "legame",
    fonte: "legame",
    branco: "legame",
    casata: "famiglia",
    stirpe: "famiglia",
    "luogo di nascita": "provenienza",
    citta: "provenienza",
    prestavolto: "pv",
    faceclaim: "pv",
    giocatore: "player",
    "nome completo": "nome",
    moodboard: "galleria",
    immagini: "galleria",
  };
  var KEYMAP = {};
  FIELDS.forEach(function (f) {
    KEYMAP[norm(f[1])] = f[0];
    KEYMAP[f[0]] = f[0];
  });
  Object.keys(ALIASES).forEach(function (k) {
    KEYMAP[norm(k)] = ALIASES[k];
  });
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function isUrl(s) {
    s = String(s || "").trim();
    return /^https?:\/\/\S+/i.test(s) && !/\s/.test(s);
  }
  function linesOf(el) {
    var out = [],
      cur = "";
    function walk(n) {
      Array.from(n.childNodes).forEach(function (c) {
        var tag = c.nodeName;
        if (c.nodeType === 3) cur += c.nodeValue;
        else if (tag === "BR") {
          out.push(cur);
          cur = "";
        } else if (tag === "A") cur += attr(c, "href") || c.textContent;
        else if (tag === "IMG") cur += attr(c, "src");
        else if (tag === "P" || tag === "DIV" || tag === "LI") {
          walk(c);
          out.push(cur);
          cur = "";
        } else if (c.nodeType === 1) walk(c);
      });
    }
    if (el) walk(el);
    out.push(cur);
    return out;
  }
  function parseChar(lines) {
    var o = {};
    lines.forEach(function (l) {
      var m = String(l).match(/^\s*([^:]{2,24}?)\s*:\s*(\S.*)/);
      if (!m) return;
      var k = KEYMAP[norm(m[1])];
      if (k && !o[k]) o[k] = m[2].trim();
    });
    return o;
  }
  function profileDl(root, re) {
    return (
      qa(".profile dl", root).filter(function (x) {
        return re.test(txt(q("dt", x)));
      })[0] || null
    );
  }
  function readProfile(root, mid) {
    var p = q(".profile", root);
    if (!p) return null;
    var interests = profileDl(root, /interessi/i);
    var c = parseChar(linesOf(interests ? q("dd", interests) : null));
    var img = q(".avatar img", p);
    var val = function (re) {
      var x = profileDl(root, re);
      return x ? txt(q("dd", x)) : "";
    };
    c.mid = mid;
    c.nick = txt(q(".nick", p));
    c.ava = img ? attr(img, "src") : "";
    c.sesso = c.sesso || val(/^sesso/i);
    c.gruppo = val(/^gruppo/i);
    c.msg = (val(/^messaggi/i).match(/[\d.]+/) || [""])[0];
    c.iscritto = val(/iscrizione/i);
    c.accesso = val(/ultimo accesso/i);
    c.online = /online/i.test(txt(q(".u_status dd", p)));
    var mail = q(".profile-email dd a", root),
      mp = q(".profile-mp dd a", root) || q(".profile-mp a", root);
    c.mailHref = mail ? attr(mail, "href") : "";
    c.mpHref = mp ? attr(mp, "href") : "";
    c.contatti = val(/altri contatti/i);
    return c;
  }
  function decodePage(r) {
    return r.arrayBuffer().then(function (buf) {
      var enc = d.characterSet || "windows-1252";
      try {
        return new TextDecoder(enc).decode(buf);
      } catch (e) {
        return new TextDecoder("utf-8").decode(buf);
      }
    });
  }
  function readSheetDoc(doc) {
    var sh = q(".wg-sheet", doc);
    if (!sh) {
      var fp = q("li.post .color", doc);
      if (!fp) return null;
      var pl = parseChar(linesOf(fp));
      return Object.keys(pl).length >= 4 ? pl : null;
    }
    var o = {};
    qa(".wg-sh-facts dt", sh).forEach(function (dt) {
      var k = KEYMAP[norm(txt(dt))],
        dd = dt.nextElementSibling;
      if (k && dd && txt(dd)) o[k] = txt(dd);
    });
    var src = function (sel) {
      var i = q(sel, sh);
      return i ? attr(i, "src") : "";
    };
    o.banner = src(".wg-sh-banner");
    o.stemma = src(".wg-sh-sigil");
    o.ritratto = src(".wg-sh-pic img");
    o.galleria = qa(".wg-sh-gal img", sh)
      .map(function (i) {
        return attr(i, "src");
      })
      .filter(function (u) {
        return isUrl(u) && !/placehold/.test(u);
      })
      .join(", ");
    var quote = q(".wg-sh-quote", sh);
    if (quote) o.citazione = txt(quote);
    var shn = q(".wg-sh-name", sh);
    if (shn) o.nome = txt(shn);
    var sub = q(".wg-sh-sub", sh);
    if (sub) o.titolo = txt(sub).split("\u00b7")[0].trim();
    qa(".wg-sh-foot span", sh).forEach(function (sp) {
      var t = txt(sp),
        bb = txt(q("b", sp));
      if (/interpretat|player|giocat/i.test(t)) o.player = bb;
      else if (/volto/i.test(t)) o.pv = bb;
    });
    Object.keys(o).forEach(function (k) {
      if (!o[k] || /placehold/.test(o[k])) delete o[k];
    });
    return o;
  }
  function withSheet(c) {
    FIELDS.forEach(function (f) {
      if (f[0] !== "scheda") delete c[f[0]];
    });
    return sheetFor(c)
      .then(function (x) {
        if (!x) return c;
        c.sheet = x;
        var tid = x.t || (String(x.href || "").match(/^(?:https?:\/\/[^\/]*\/)?\/?\?t=(\d+)/) || [])[1];
        if (tid && (!/^https?:/i.test(String(x.href || "")) || String(x.href).indexOf(location.host) > -1)) {
          if (x.u && !x.ok) return c;
          return apiJson("/api.php?t=" + tid).then(function (j) {
            var m = (j.messages || [])[0];
            if (!m) return c;
            var sh = readSheetDoc(
              new DOMParser().parseFromString(
                '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
                "text/html",
              ),
            );
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
        }
        return fetch(x.href, { credentials: "same-origin" })
          .then(decodePage)
          .then(function (html) {
            var sh = readSheetDoc(new DOMParser().parseFromString(html, "text/html"));
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
      })
      .catch(function () {
        return c;
      });
  }
  var charPending = {};
  function getChar(mid) {
    var key = "olf-char1:" + mid,
      hit = store(key);
    if (hit && hit.c && hit.t > Date.now() - 18e5) return Promise.resolve(hit.c);
    if (!charPending[mid]) {
      charPending[mid] = fetch("/?act=Profile" + AMP + "MID=" + mid, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return withSheet(readProfile(new DOMParser().parseFromString(html, "text/html"), mid) || { mid: mid });
        })
        .then(function (c) {
          store(key, { t: Date.now(), c: c });
          return c;
        });
    }
    return charPending[mid];
  }
  function normName(s) {
    return norm(
      String(s || "")
        .split("\u2019")
        .join("'"),
    );
  }
  function apiJson(u) {
    return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = document.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  var sheetPending = null;
  function sheetIndex() {
    var hit = store("wg-sheets6" + myId());
    if (hit && hit.m && hit.t > Date.now() - 18e5) return Promise.resolve(hit.m);
    if (sheetPending) return sheetPending;
    if (!window.fetch || !window.DOMParser) return Promise.resolve({});
    sheetPending = Promise.all(
      (C.sheetSections || []).map(function (id, i) {
        return apiJson("/api.php?f=" + id)
          .then(function (j) {
            return (j.threads || [])
              .map(function (x, k) {
                var inf = x.info || {},
                  m = String((inf.start || {}).id || ""),
                  ti = unHtml(x.title || "");
                if (!m || !ti) return null;
                if (/modello|regolamento|leggere|istruzioni|registro/i.test(ti)) return null;
                return { mid: m, href: "/?t=" + x.id, t: String(x.id), title: ti, ok: i === 0, fame: +inf.pinned === 1, u: +(inf.unread || 0) ? 1 : 0, n: k };
              })
              .filter(Boolean);
          })
          .catch(function () {
            return [];
          });
      }),
    ).then(function (lists) {
      var map = {};
      lists.forEach(function (list) {
        list.forEach(function (x) {
          var o = map[x.mid];
          if (!o || (x.ok && !o.ok) || (x.ok === o.ok && +x.t < +o.t)) map[x.mid] = x;
        });
      });
      store("wg-sheets6" + myId(), { t: Date.now(), m: map });
      return map;
    });
    return sheetPending;
  }
  function sheetFor(c) {
    if (isUrl(c.scheda)) return Promise.resolve({ href: c.scheda, ok: true });
    return sheetIndex().then(function (m) {
      return m[c.mid] || null;
    });
  }
  function sectionCfg() {
    var ids = [],
      hit = null;
    qa(".nav a, .navsub a.current_forum").forEach(function (a) {
      var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
      if (m) ids.push(m);
    });
    var cur = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (cur) ids.push(cur);
    ids.forEach(function (id) {
      if (C.sections && C.sections["f" + id]) hit = C.sections["f" + id];
    });
    return hit;
  }
  function buildTopic() {
    var cfg = sectionCfg(),
      box = q(".topic");
    if (cfg && box) paint(box, cfg);
    var t = q(".topic .mtitle");
    if (t) t.setAttribute("data-ghost", txt(t));
    decorateTopicBars();
    decorateBackLink();
    quickReply();
    qa(".topic li.post").forEach(movePostMeta);
    qa(".topic li.post").forEach(function (post) {
      post.classList.add("wg-char");
    });
  }
  function movePostMeta(post) {
    var top = q("tr.top", post) || q(".title2.top", post),
      color = q(".color", post);
    if (!top || !color || q(".wg-pmeta", post)) return;
    var cell = q("td.right", top) || top,
      meta = d.createElement("div");
    meta.className = "wg-pmeta";
    Array.from(cell.children).forEach(function (el) {
      if (!el.classList.contains("Break")) meta.appendChild(el);
    });
    color.parentNode.insertBefore(meta, color);
    post.classList.add("wg-meta-in");
  }
  function decorateTopicBars() {
    qa(".topic .title .left a").forEach(function (a) {
      var t = txt(a);
      if (/precedente/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = svg("left", 12) + "<span>Precedente</span>";
      } else if (/successiva/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = "<span>Successiva</span>" + svg("right", 12);
      }
    });
    var map = { similar: ["layers", "Discussioni simili"], print: ["print", "Stampa"], track: ["bell", ""] };
    qa(".topic .title .right a").forEach(function (a) {
      Object.keys(map).forEach(function (k) {
        if (!a.classList.contains(k) || a.getAttribute("data-wg")) return;
        a.setAttribute("data-wg", "1");
        a.setAttribute("title", map[k][1] || txt(a));
        a.classList.add("wg-tlink", "wg-tbtn");
        a.innerHTML = svg(map[k][0], 14);
      });
    });
  }
  function decorateBackLink() {
    qa(".navsub a.current_forum").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a);
      a.classList.add("wg-back");
      a.innerHTML = '<span class="wg-back-ico">' + svg("left", 14) + '</span><span class="wg-back-txt"><small>Torna alla sezione</small>' + esc(t) + "</span>";
    });
  }
  function quickReply() {
    var ta = q("#newReply textarea"),
      cfg = sectionCfg();
    if (!ta || q(".wg-qr-count")) return;
    var min = cfg ? (C.minChars === undefined ? 1500 : C.minChars) : 0,
      box = d.createElement("div");
    ta.setAttribute("placeholder", "Scrivi la tua risposta\u2026");
    box.className = "wg-qr-count";
    ta.parentNode.insertBefore(box, ta.nextSibling);
    function upd() {
      var n = ta.value.length;
      box.innerHTML = "<b>" + n.toLocaleString("it-IT") + "</b> caratteri" + (min ? "<span>minimo " + min.toLocaleString("it-IT") + "</span>" : "");
      box.classList.toggle("ok", !min || n >= min);
    }
    ta.addEventListener("input", upd);
    upd();
  }
  var MENU_ICONS = [
    [/email|opzioni/i, "mail"],
    [/notifiche/i, "bell"],
    [/profilo/i, "user"],
    [/avatar/i, "image"],
    [/firma/i, "pen"],
    [/album/i, "layers"],
    [/upload/i, "upload"],
    [/impostazioni|lingua/i, "gear"],
    [/password/i, "lock"],
    [/^esci|logout/i, "logout"],
    [/invia|nuovo messaggio|scrivi/i, "send"],
    [/cartell/i, "folder"],
    [/archivi/i, "archive"],
    [/rubrica/i, "users"],
    [/note|appunti/i, "note"],
    [/messaggi/i, "chat"],
    [/discussion/i, "scroll"],
    [/amministra|pannello/i, "crown"],
    [/moderaz/i, "shield"],
    [/statistic/i, "clock"],
    [/preferit/i, "star"],
    [/cerca|ricerca/i, "search"],
  ];
  function decorateMenus() {
    qa(".menuwrap .menu > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        hit = MENU_ICONS.filter(function (m) {
          return m[0].test(t);
        })[0];
      a.classList.add("wg-mi");
      if (/^esci/i.test(t)) a.parentNode.classList.add("wg-mi-out");
      a.insertAdjacentHTML("afterbegin", '<span class="wg-mi-ico">' + (hit ? svg(hit[1], 14) : "<i></i>") + "</span>");
    });
  }
  function decorateButtons() {
    qa(".navsub .buttons a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        ic = /rispondi/i.test(t) ? "reply" : /nuov/i.test(t) ? "plus" : /sondaggio/i.test(t) ? "chat" : "pen";
      qa("img", a).forEach(function (i) {
        i.remove();
      });
      a.classList.add("wg-btn");
      a.insertAdjacentHTML("afterbegin", '<i class="wg-bico">' + svg(ic, 16) + "</i>");
    });
  }
  function decorateCreate() {
    qa(".menuwrap > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg") || !(/newforum/.test(attr(a, "href")) || /crea.*forum/i.test(txt(a)))) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink", "al-ff-create");
      a.setAttribute("title", txt(a) || "Crea il tuo forum");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg("plus") + "</span>");
    });
  }
  function decorateLeftMenu() {
    var map = [
      [/messenger/i, "chat"],
      [/discussioni/i, "scroll"],
      [/notifiche/i, "bell"],
      [/amministrazione/i, "crown"],
      [/moderazione/i, "shield"],
    ];
    qa(".menuwrap .left > li > a").forEach(function (a) {
      if (q(".avatar", a) || a.getAttribute("data-wg")) return;
      var t = txt(a),
        hit = map.filter(function (m) {
          return m[0].test(t);
        })[0];
      if (!hit) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg(hit[1]) + "</span>");
    });
  }
  function isHiddenUser(nick) {
    return (C.hiddenUsers || []).some(function (n) {
      return normName(n) === normName(nick);
    });
  }
  function myId() {
    var a = qa(".menuwrap .left a").filter(function (x) {
      return /\buser\d+/.test(x.className);
    })[0];
    return a ? (a.className.match(/user(\d+)/) || [])[1] : "";
  }
  var memPending = null;
  function memberIds() {
    var hit = store("wg-mem1");
    if (hit && hit.ids && hit.t > Date.now() - 18e5) return Promise.resolve(hit.ids.slice());
    if (memPending) return memPending;
    var out = [],
      seen = {};
    function page(st) {
      return fetch("/?act=Members" + AMP + "max_results=100" + AMP + "sort_key=posts" + AMP + "sort_order=desc" + AMP + "st=" + st, {
        credentials: "same-origin",
      })
        .then(decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var ids = qa(".members .big_list > li", doc)
            .map(function (li) {
              return (li.className.match(/box_m(\d+)/) || [])[1];
            })
            .filter(Boolean);
          ids.forEach(function (id) {
            if (!seen[id]) {
              seen[id] = 1;
              out.push(id);
            }
          });
          if (ids.length >= 100 && st < 900) return page(st + 100);
        });
    }
    memPending = page(0)
      .catch(function () {})
      .then(function () {
        memPending = null;
        if (out.length) store("wg-mem1", { t: Date.now(), ids: out });
        return out.slice();
      });
    return memPending;
  }
  function apiUsers(ids) {
    var chunks = [];
    for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
    return Promise.all(
      chunks.map(function (ch) {
        return fetch("/api.php?mid=" + ch.join(","), { credentials: "same-origin" })
          .then(function (r) {
            return r.json();
          })
          .catch(function () {
            return {};
          });
      }),
    ).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o).forEach(function (k) {
          if (/^m\d+/.test(k) && o[k] && o[k].id) users.push(o[k]);
        });
      });
      return users;
    });
  }
  function active24() {
    var hit = store("wg-active7" + myId());
    if (hit && hit.list && hit.staff && hit.t > Date.now() - 6e5) return Promise.resolve(hit);
    var me = myId(),
      limit = Date.now() - 864e5;
    return memberIds()
      .then(function (ids) {
        if (me && ids.indexOf(me) < 0) ids.push(me);
        return apiUsers(ids);
      })
      .then(function (users) {
        var list = users
          .filter(function (u) {
            if (+u.banned || isHiddenUser(u.nickname)) return false;
            if (String(u.id) === String(me)) return true;
            if (/online/i.test(u.status)) return true;
            var t = Date.parse(u.lastActivity || u.lastVisit);
            return !isNaN(t) && t >= limit;
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: (u.group && u.group["class"]) || "" };
          });
        var staff = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname) && u.group && /amministr|moderat|staff|admin/i.test(u.group.name || "");
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: u.group["class"] || "", role: u.group.name || "", ava: u.avatar || "" };
          })
          .sort(function (a, b) {
            return /amm|admin/i.test(b.role) - /amm|admin/i.test(a.role);
          });
        var counts = {};
        users.forEach(function (u) {
          var k = normName(u.group && u.group.name);
          if (k && !isHiddenUser(u.nickname)) counts[k] = (counts[k] || 0) + 1;
        });
        var newest = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname);
          })
          .sort(function (a, b) {
            return b.id - a.id;
          })[0];
        var res = { t: Date.now(), list: list, staff: staff, counts: counts, newest: newest ? { id: newest.id, nick: newest.nickname } : null };
        store("wg-active7" + myId(), res);
        return res;
      });
  }
  function buildUserCP() {
    ["textarea[name=Interests]", "input[name=member_title]", "input[name=Location]", "input[name=WebSite]"].forEach(function (s) {
      var e = q(s);
      if (e) {
        var r = e.closest("tr,dl,li") || e.parentNode;
        r.style.display = "none";
      }
    });
  }
  function buildForum() {
    var box = q(".forum");
    if (!box || q(".wg-sec-head")) return;
    var cfg = sectionCfg() || {};
    var fid = (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
    var known = (store("wg-sec") || {})["f" + fid] || {};
    var name = known.name || txt(q(".mtitle", box)) || d.title;
    var crumbs = qa(".nav a").map(txt).slice(1);
    var head = d.createElement("div");
    head.className = "wg-sec-head";
    paint(head, cfg);
    head.innerHTML =
      '<div class="wg-sec-text">' +
      (crumbs.length ? "<small>" + esc(crumbs.join(" \u00b7 ")) + "</small>" : "") +
      '<h2 data-ghost="' +
      esc(name) +
      '">' +
      esc(name) +
      "</h2>" +
      (known.desc ? "<p>" + esc(known.desc) + "</p>" : "") +
      (cfg.seat || cfg.quote
        ? '<div class="wg-sec-meta">' +
          (cfg.seat ? "<span>Seggio \u00b7 " + esc(cfg.seat) + "</span>" : "") +
          (cfg.quote && cfg.quote !== known.desc ? "<em>" + esc(cfg.quote) + "</em>" : "") +
          "</div>"
        : "") +
      '</div><div class="wg-sec-acts"></div>';
    var navEl = q(".container > .nav");
    if (navEl) navEl.parentNode.insertBefore(head, navEl.nextSibling);
    else box.parentNode.insertBefore(head, box);
    var acts = q(".wg-sec-acts", head);
    qa(".title.top a", box).forEach(function (a) {
      a.classList.add("wg-sec-link");
      acts.appendChild(a);
    });
    if (cfg.acc) d.body.style.setProperty("--acc", cfg.acc);
    qa(".container > .board > li.skin_tbl").forEach(function (cat) {
      var mt = q(".mtitle", cat);
      if (mt) {
        mt.textContent = "Da esplorare";
        mt.setAttribute("data-ghost", "Da esplorare");
      }
      qa(".big_list > li", cat).forEach(function (li) {
        buildCard(li);
        if (cfg.acc && !li.style.getPropertyValue("--acc")) li.style.setProperty("--acc", cfg.acc);
      });
    });
    topicRows(box);
  }
  function topicRows(box) {
    qa(".big_list > li", box).forEach(function (li) {
      if (li.getAttribute("data-wg")) return;
      li.setAttribute("data-wg", "1");
      li.classList.add("wg-trow");
      var pinned = li.classList.contains("annuncio") || li.classList.contains("importante");
      var aa = q(".aa", li),
        st = attr(q(".aa img", li), "alt");
      var ico =
        { B_PIN: "mark", B_ANNUNCIO: "horn", B_HOT: "flame", B_HOT_NN: "flame", B_POLL: "poll", B_POLL_NN: "poll", B_MOVED: "move", B_LOCKED: "lock" }[st] ||
        (li.classList.contains("chiusa") ? "lock" : pinned ? "mark" : "scroll");
      if (["B_NEW", "B_HOT", "B_POLL"].indexOf(st) > -1) li.classList.add("wg-unread");
      li.classList.remove("thumb");
      qa(".tmb", li).forEach(function (im) {
        im.remove();
      });
      if (aa) aa.innerHTML = '<span class="wg-ticon">' + svg(ico, 18) + "</span>";
      var bb = q(".bb", li);
      if (bb && pinned)
        bb.insertAdjacentHTML("afterbegin", '<span class="wg-ttag">' + (li.classList.contains("annuncio") ? "Annuncio" : "In evidenza") + "</span>");
      var who = q(".zz .who a", li),
        zz = q(".zz", li);
      if (who && zz && C.avatars)
        zz.insertAdjacentHTML("afterbegin", '<span class="wg-ava" data-user="' + esc(attr(who, "href")) + '">' + esc(txt(who).charAt(0)) + "</span>");
      var xx = q(".xx", li);
      if (xx && xx.firstChild) xx.insertAdjacentHTML("afterbegin", "<small>Aperta da</small>");
      var wf = (attr(q(".bb .where a", li), "href").match(/[?&]f=(\d+)/) || [])[1],
        sc = wf && C.sections && C.sections["f" + wf];
      if (sc && sc.acc) li.style.setProperty("--acc", sc.acc);
    });
    if (C.avatars) loadAvatars(d);
  }
  function rename() {
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) store("wg-real", rss);
    var real = store("wg-real") || rss || txt(q(".nav a"));
    if (!C.title || !real || real === C.title) return;
    function swap(t) {
      return t.split(real).join(C.title);
    }
    if (d.title.indexOf(real) > -1) d.title = swap(d.title);
    qa(".container > .header, .container > .nav, .menuwrap, .wg-stats, .wg-rail, .wg-sec-head").forEach(function (root) {
      var w = d.createTreeWalker(root, 4),
        n;
      while ((n = w.nextNode())) if (n.nodeValue.indexOf(real) > -1) n.nodeValue = swap(n.nodeValue);
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.warn("Skin WG:", e);
    }
  }
  var BASE = "";
  function siteBase() {
    if (location.hostname.indexOf("msg.") !== 0) return "";
    var a = q(".nav li a") || q(".header a");
    try {
      return a ? new URL(a.href).origin : "";
    } catch (e) {
      return "";
    }
  }
  function abs(href) {
    return BASE && /^\//.test(href) ? BASE + href : href;
  }
  function alignBar() {
    var bar = q(".wg-topbar"),
      box = q(".container"),
      body = d.body;
    if (!bar || !box) return;
    var rail = q(".wg-rail"),
      rw = rail && rail.getClientRects().length ? 68 : 0,
      r = box.getBoundingClientRect(),
      room = r.left - rw,
      boxed = !C.fullBar && window.innerWidth > 768 && room > 110;
    if (!r.width) return;
    body.classList.toggle("wg-bar-boxed", boxed);
    ["left", "width", "right"].forEach(function (k) {
      bar.style.removeProperty(k);
    });
    body.classList.remove("wg-bar-compact");
    var av = q(".menuwrap .left > li:first-child > a .avatar");
    if (av) av.style.removeProperty("left");
    if (!boxed) return;
    bar.style.setProperty("left", r.left + "px", "important");
    bar.style.setProperty("width", r.width + "px", "important");
    bar.style.setProperty("right", "auto", "important");
    if (av && av.offsetWidth) {
      var w = av.offsetWidth,
        edge = !rw ? 0 : r.left - 236 > w + 20 ? 236 : 68;
      av.style.setProperty(
        "left",
        parseFloat(getComputedStyle(av).left) + edge + (r.left - edge - w) / 2 - av.getBoundingClientRect().left + "px",
        "important",
      );
    }
    var L = q(".menuwrap .left"),
      R = q(".menuwrap .right");
    if (L && R && R.getBoundingClientRect().left - L.getBoundingClientRect().right < 12) body.classList.add("wg-bar-compact");
  }
  function watchBar() {
    var raf = 0;
    function later() {
      if (!raf)
        raf = requestAnimationFrame(function () {
          raf = 0;
          alignBar();
        });
    }
    alignBar();
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    [200, 800, 2000].forEach(function (ms) {
      setTimeout(later, ms);
    });
  }
  function isLight() {
    return d.documentElement.classList.contains("wg-light");
  }
  function setTheme(light) {
    d.documentElement.classList.toggle("wg-light", light);
    try {
      localStorage.setItem("wg-theme", light ? "light" : "dark");
    } catch (e) {}
    qa(".wg-theme-btn").forEach(function (b) {
      b.classList.toggle("is-light", light);
      b.setAttribute("aria-pressed", String(light));
      var l = q(".wg-rail-label", b);
      if (l) l.textContent = light ? "Tema chiaro" : "Tema scuro";
    });
  }
  function buildRail() {
    if (q(".wg-rail") || !C.rail) return;
    var bar = q(".menuwrap");
    if (bar && bar.parentNode && bar.parentNode !== d.body) bar.parentNode.classList.add("wg-topbar");
    var here = location.pathname + location.search,
      name = forumName() || "W";
    function item(r) {
      if (r.group) return '<span class="wg-rail-group">' + esc(r.group) + "</span>";
      var on = r.href !== "#" && (r.href === "/" ? here === "/" : here.indexOf(r.href.replace(/^\//, "")) > -1);
      return (
        '<a class="wg-rail-item' +
        (on ? " on" : "") +
        (r.href === "#" ? " is-soon" : "") +
        '" href="' +
        esc(abs(r.href)) +
        '" title="' +
        esc(r.label) +
        '">' +
        '<span class="wg-rail-ico">' +
        svg(r.icon, 18) +
        '</span><span class="wg-rail-label">' +
        esc(r.label) +
        "</span></a>"
      );
    }
    var nav = d.createElement("nav");
    nav.className = "wg-rail";
    nav.style.zIndex = "999";
    nav.setAttribute("aria-label", "Menu laterale");
    nav.innerHTML =
      '<a class="wg-rail-crest" href="' +
      esc(abs("/")) +
      '" title="' +
      esc(name) +
      '"><span class="wg-rail-shield">' +
      (isUrl(C.railLogo) ? '<img src="' + esc(C.railLogo) + '" alt="">' : "<b>" + esc(name.charAt(0)) + "</b>") +
      '</span><span class="wg-rail-label wg-rail-name">' +
      esc(name) +
      "</span></a>" +
      '<div class="wg-rail-list">' +
      C.rail.map(item).join("") +
      "</div>" +
      '<div class="wg-rail-foot">' +
      '<button type="button" class="wg-rail-item wg-theme-btn" title="Cambia tema"><span class="wg-rail-ico wg-theme-ico">' +
      svg("moon", 16) +
      svg("sun", 16) +
      '</span><span class="wg-rail-label">Tema scuro</span><i class="wg-switch" aria-hidden="true"></i></button>' +
      '<button type="button" class="wg-rail-item wg-up-btn" title="Torna su"><span class="wg-rail-ico">' +
      svg("up", 18) +
      '</span><span class="wg-rail-label">Torna su</span></button></div>';
    d.body.appendChild(nav);
    d.body.classList.add("wg-has-rail");
    setTheme(isLight());
    q(".wg-theme-btn", nav).addEventListener("click", function () {
      setTheme(!isLight());
    });
    q(".wg-up-btn", nav).addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  function freshSheets() {
    var ids = (C.sheetSections || []).map(String),
      f = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (!f)
      qa(".nav a").forEach(function (a) {
        var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
        if (m) f = m;
      });
    if (!f || ids.indexOf(String(f)) < 0) return;
    var hit = store("wg-sheets4" + myId());
    if (hit && hit.t > Date.now() - 6e4) return;
    try {
      localStorage.removeItem("wg-sheets4" + myId());
      qa('li[class*="box_m"], .big_list > li').forEach(function (li) {
        var m = (li.className.match(/(?:box_m|\bm)(\d+)/) || [])[1];
        if (m) localStorage.removeItem("olf-char1:" + m);
      });
    } catch (e) {}
  }
  function init() {
    BASE = siteBase();
    safe(freshSheets);
    qa(".wg-update").forEach(function (el) {
      if ((el.getAttribute("style") || "").indexOf("--img") > -1) el.classList.add("has-img");
    });
    safe(buildRail);
    var API = {
      ready: true,
      BASE: BASE,
      abs: abs,
      C: C,
      q: q,
      qa: qa,
      txt: txt,
      esc: esc,
      svg: svg,
      store: store,
      isUrl: isUrl,
      AMP: AMP,
      decodePage: decodePage,
      memberIds: memberIds,
      apiUsers: apiUsers,
      isHiddenUser: isHiddenUser,
      parseWhen: parseWhen,
      safe: safe,
      loadAvatars: loadAvatars,
      myId: myId,
      recent: RECENT,
      renderRecent: renderRecent,
      getChar: getChar,
      sheetIndex: sheetIndex,
      readSheetDoc: readSheetDoc,
      sheetFor: sheetFor,
      avatarBox: avatarBox,
      rawCats: RAWCATS,
      active24: active24,
    };
    window.WG = API;
    (window.WG_PLUGINS || []).forEach(function (fn) {
      safe(function () {
        fn(API);
      });
    });
    safe(decorateMenus);
    safe(buildHero);
    safe(buildNav);
    safe(watchBar);
    safe(decorateLeftMenu);
    safe(decorateCreate);
    safe(decorateButtons);
    if (d.body.id === "user") safe(buildUserCP);
    if (d.body.id === "topic") safe(buildTopic);
    if (d.body.id === "forum") safe(buildForum);
    if (d.body.id === "search")
      safe(function () {
        var f = q(".forum");
        if (f) topicRows(f);
      });
    if (d.body.id === "board") safe(boardParts);
    (API.after || []).forEach(safe);
    if (C.avatars && d.body.id === "board")
      safe(function () {
        loadAvatars(d);
      });
    safe(rename);
    [1500, 4000].forEach(function (ms) {
      setTimeout(function () {
        safe(rename);
      }, ms);
    });
  }
  function boardParts() {
    safe(function () {
      var map = {};
      qa(".board .big_list > li[id]").forEach(function (li) {
        map[li.id] = { name: txt(q(".web a", li)), desc: txt(q(".desc", li)) };
      });
      store("wg-sec", map);
    });
    safe(ghosts);
    var realms = (C.realmCategories || []).map(findCat);
    qa(".board > li.skin_tbl").forEach(function (cat) {
      RAWCATS.push(cat.cloneNode(true));
      safe(function () {
        if (realms.indexOf(cat) < 0) qa(".big_list > li", cat).forEach(buildCard);
      });
    });
    safe(buildStats);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})(window.WG_CONFIG);

/* ===== OLTRE LA FOSCHIA - aspetto: intestazioni delle categorie e sezioni ===== */
(function () {
  function run(W) {
    if (W.avLookDone) return;
    W.avLookDone = true;
    var C = W.C || {},
      d = document;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(x) {
      return String(x || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    /* categorie: sottotitolo e ideogramma nel cerchio */
    function cats() {
      var info = C.catInfo || {};
      all(".board > li.skin_tbl").forEach(function (cat) {
        if (cat.getAttribute("data-av")) return;
        var t = one(".mtitle", cat);
        if (!t) return;
        var name = t.getAttribute("data-ghost") || tx(t),
          k = fold(name),
          x = info[k];
        cat.setAttribute("data-av", "1");
        cat.classList.add("av-cat");
        cat.classList.add("av-cat-" + k.replace(/[^a-z]+/g, "-"));
        if (x) {
          t.setAttribute("data-kick", x[0]);
          var c = one(".mback_center", cat) || t.parentNode;
          if (c) c.setAttribute("data-k", x[1]);
        }
      });
    }
    /* sezioni: motivo della fascia in alto */
    function cards() {
      var S = C.sections || {};
      all("li.wg-card").forEach(function (li) {
        if (li.getAttribute("data-av")) return;
        li.setAttribute("data-av", "1");
        var cfg = S[li.id] || {};
        li.classList.add("av-pat-" + (cfg.pat || "lattice"));
      });
    }
    /* pagina di una sezione: colore della sezione nella testata */
    function page() {
      if (d.body.id !== "forum" && d.body.id !== "topic") return;
      var S = C.sections || {},
        f = "";
      all("ul.nav a").forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&]f=([0-9]+)/);
        if (m) f = m[1];
      });
      var m = location.search.match(/[?&]f=([0-9]+)/);
      if (m) f = m[1];
      var cfg = S["f" + f];
      if (cfg && cfg.acc) {
        d.documentElement.style.setProperty("--sec-acc", cfg.acc);
        d.body.classList.add("av-sec-" + (cfg.pat || "lattice"));
      }
    }
    /* pulsante giorno / notte nella barra in alto: sole di giorno, luna di notte */
    function themeBtn() {
      var b = one(".wg-topbar .al-theme button");
      if (!b || b.getAttribute("data-av")) return;
      b.setAttribute("data-av", "1");
      b.title = "Giorno / notte";
      b.setAttribute("aria-label", "Giorno / notte");
      b.innerHTML =
        '<svg class="av-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="av-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
    }
    /* barra in alto: i menu si aprono con un clic, in un pannello a tutta pagina */
    var PK = {
      account: ["A", "Il mio account"],
      msg: ["M", "Messenger"],
      disc: ["D", "Discussioni"],
      admin: ["A", "Amministrazione"],
      mod: ["M", "Moderazione"],
      users: ["U", "Utenti"],
      ff: ["F", "Utenti e ForumFree"],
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
      box: '<path d="M3 7h18v13H3zM3 7l2-3h14l2 3M10 12h4"/>',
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
      grid: '<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>',
      dot: '<path d="M12 7l5 5-5 5-5-5z"/>',
    };
    var PW = [
      [/esci|logout/, "out"],
      [/password/, "key"],
      [/avatar|album|logo|immagin|emotic/, "img"],
      [/upload/, "up"],
      [/firma|modifica (profilo|titolo|nome)|modifica$/, "edit"],
      [/profilo|utente|convalida/, "user"],
      [/impostaz|opzion|colori|skin|codice|script|grafica|tabs|men[uù]/, "gear"],
      [/email|newsletter|messagg|invia|rubrica/, "mail"],
      [/notific/, "bell"],
      [/attive|popolari/, "fire"],
      [/cartell|archivi/, "folder"],
      [/chiudi|apri discus|blocca/, "lock"],
      [/rilievo|annuncio|importante/, "pin"],
      [/spost|trasferisc|unisci|dividi/, "move"],
      [/elimin|cancell|ban\b/, "trash"],
      [/gruppi|staff|utenti|membri|livelli/, "users"],
      [/cerca|search/, "search"],
      [/online/, "eye"],
      [/preferit|top /, "star"],
      [/forumfree|crea il tuo|mobile|app|blog|forum/, "globe"],
      [/lette|approva/, "check"],
      [/discussion|post|iscrizion|sezion/, "talk"],
      [/pagine|wiki|guida|aiuto|categorie|regolam/, "book"],
    ];
    function pico(label) {
      var f = fold(label),
        k = "dot";
      for (var i = 0; i < PW.length; i++)
        if (PW[i][0].test(f)) {
          k = PW[i][1];
          break;
        }
      return '<svg viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + "</svg>";
    }
    function esc(x) {
      return String(x == null ? "" : x).replace(/[&<>"']/g, function (ch) {
        return "&#" + ch.charCodeAt(0) + ";";
      });
    }
    function kindOf(li) {
      var a = one(":scope > a", li);
      if (!a) return "";
      var t = fold(a.getAttribute("title") || "") + " " + fold(tx(a));
      if (li.parentNode && li.parentNode.classList.contains("left") && li === li.parentNode.firstElementChild) return "account";
      if (/messenger/.test(t)) return "msg";
      if (/amministraz/.test(t)) return "admin";
      if (/moderaz/.test(t)) return "mod";
      if (/^ ?discussioni\b/.test(t) && li.parentNode.classList.contains("left")) return "disc";
      if (li.classList.contains("icon") && !li.classList.contains("help")) return one('a[href*="act=Members"]', li) ? "users" : "ff";
      return "";
    }
    var POP = null,
      PLAST = null;
    function closePop() {
      if (!POP) return;
      POP.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      var p = POP;
      setTimeout(function () {
        if (p.parentNode && !p.classList.contains("is-open")) p.parentNode.removeChild(p);
      }, 220);
      POP = null;
      if (PLAST && PLAST.focus) PLAST.focus();
    }
    function openPop(li, kind, trigger) {
      closePop();
      var ul = one(":scope > ul", li),
        top = one(":scope > a", li);
      if (!ul) return;
      var info = PK[kind] || ["\u2726", tx(top)];
      var groups = [{ h: "", items: [] }],
        links = [];
      function add(a, label) {
        links.push(a);
        groups[groups.length - 1].items.push(
          '<a class="av-pop-i" href="' +
            esc(/^javascript:/i.test(a.getAttribute("href") || "") ? "#" : a.getAttribute("href") || "#") +
            '"' +
            (a.target ? ' target="' + esc(a.target) + '" rel="noopener"' : "") +
            ' data-i="' +
            (links.length - 1) +
            '"><i>' +
            pico(label) +
            "</i><span>" +
            esc(label) +
            "</span></a>",
        );
      }
      var th = top && (top.getAttribute("href") || "");
      if (th && !/^(#|javascript:)/i.test(th) && (kind === "account" || kind === "msg")) add(top, kind === "account" ? "Il mio profilo" : "Apri il Messenger");
      function walk(u) {
        all(":scope > li", u).forEach(function (x) {
          var sub = one(":scope > ul", x),
            a = one(":scope > a", x),
            label = a ? tx(a) : tx(x);
          if (sub) {
            groups.push({ h: label || "", items: [] });
            all("a", sub).forEach(function (s) {
              if (tx(s)) add(s, tx(s));
            });
            groups.push({ h: "", items: [] });
            return;
          }
          if (a && label) {
            add(a, label);
            return;
          }
          if (label) groups.push({ h: label, items: [] });
          else if (groups[groups.length - 1].items.length) groups.push({ h: "", items: [] });
        });
      }
      var uli = kind === "ff" ? one(".wg-topbar li.av-m-users") : null,
        uul = uli && one(":scope > ul", uli);
      if (kind === "users" || uul) {
        if (uul) groups[0].h = "Utenti";
        var on = d.createElement("a");
        on.setAttribute("href", "/?act=Online");
        add(on, "Chi \u00e8 online");
      }
      if (uul) {
        walk(uul);
        groups.push({ h: "ForumFree", items: [] });
      }
      walk(ul);
      var who = kind === "account" ? tx(one(".nick", top)) : "",
        ava = kind === "account" ? one(".avatar img", top) : null;
      var h =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-pop-t"><span class="av-pop-ghost" aria-hidden="true">' +
        info[0] +
        '</span><i class="av-pop-rod"></i><header class="av-pop-h">' +
        (ava ? '<span class="av-pop-ava"><img src="' + esc(ava.getAttribute("src")) + '" alt=""></span>' : "") +
        '<span class="av-pop-seal" aria-hidden="true">' +
        info[0] +
        '</span><div class="av-pop-tt"><small>Solaria · ' +
        esc(info[1]) +
        '</small><h2 id="av-pop-t">' +
        esc(who || info[1]) +
        '</h2></div><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">×</button></header><div class="av-pop-body">';
      groups.forEach(function (g) {
        if (!g.items.length) return;
        h += '<section class="av-pop-g">' + (g.h ? "<h3>" + esc(g.h) + "</h3>" : "") + '<div class="av-pop-grid">' + g.items.join("") + "</div></section>";
      });
      h += '</div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      var p = d.createElement("div");
      p.className = "av-pop av-pop-" + kind;
      p.innerHTML = h;
      d.body.appendChild(p);
      POP = p;
      PLAST = trigger;
      d.body.classList.add("av-pop-on");
      p.addEventListener("click", function (e) {
        var x = e.target.closest("[data-x]");
        if (x) {
          e.preventDefault();
          closePop();
          return;
        }
        var it = e.target.closest(".av-pop-i");
        if (!it) return;
        var orig = links[+it.getAttribute("data-i")];
        if (!orig) return;
        var hr = orig.getAttribute("href") || "",
          special = !hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick");
        if (special || !(e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) {
          if (special) {
            e.preventDefault();
            closePop();
            setTimeout(function () {
              orig.click();
            }, 30);
          }
        }
      });
      requestAnimationFrame(function () {
        p.classList.add("is-open");
        var f = one(".av-pop-i", p);
        if (f) f.focus();
      });
    }
    function menus() {
      all(".wg-topbar .menuwrap li.menu, .menuwrap li.menu").forEach(function (li) {
        if (li.getAttribute("data-avm")) return;
        var kind = kindOf(li),
          top = one(":scope > a", li);
        if (!kind || !top || !one(":scope > ul", li)) return;
        li.setAttribute("data-avm", kind);
        li.classList.add("av-m", "av-m-" + kind);
        top.setAttribute("aria-haspopup", "dialog");
        if (kind === "ff") {
          top.removeAttribute("title");
          top.setAttribute("data-av-tip", PK.ff[1]);
          top.setAttribute("aria-label", PK.ff[1]);
        } else if (!top.getAttribute("title")) top.setAttribute("title", (PK[kind] || [])[1] || tx(top));
        top.addEventListener(
          "click",
          function (e) {
            e.preventDefault();
            e.stopPropagation();
            openPop(li, kind, top);
          },
          true,
        );
      });
      all(".wg-topbar ul.right>li.wg-nav>a").forEach(function (a) {
        var l = tx(one(".wg-nav-label", a)) || tx(a);
        a.removeAttribute("title");
        a.removeAttribute("data-av-tip");
        if (l) a.setAttribute("aria-label", l);
      });
      all(".wg-topbar ul.left>li.menu>a").forEach(function (a) {
        if (a.getAttribute("title") || a.getAttribute("data-av-tip") || a.classList.contains("al-tt-btn") || a.classList.contains("al-cal-btn")) return;
        var l = (tx(one(".wg-nav-label", a)) || tx(a)).replace(/[0-9]+/g, "").trim();
        if (l) {
          a.setAttribute("title", l);
          if (!a.getAttribute("aria-label")) a.setAttribute("aria-label", l);
        }
      });
      var ffl = one(".wg-topbar ul.right>li.av-m-ff:not(.rss)");
      if (ffl)
        all(".wg-topbar ul.right>li").forEach(function (x) {
          var c = x.classList;
          if (
            c.contains("wg-nav") ||
            c.contains("av-m") ||
            c.contains("al-theme") ||
            c.contains("av-m-x") ||
            c.contains("login") ||
            one("form", x) ||
            getComputedStyle(x).display === "none"
          )
            return;
          c.add("av-m-x");
          ffl.parentNode.insertBefore(x, ffl.nextSibling);
        });
      if (!d.body.getAttribute("data-avm")) {
        d.body.setAttribute("data-avm", "1");
        d.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && POP) closePop();
        });
      }
    }
    /* suggerimenti al passaggio del mouse, nello stile del pannello a destra (al posto di quelli grigi del browser) */
    var TIP = null,
      TNO = ".wg-topbar li.wg-nav a, .wg-topbar li.al-tt-li a, .wg-topbar .al-tt-btn, .wg-topbar li.al-cal-li a",
      TSEL =
        ".wg-topbar [title], .wg-topbar ul.left>li.menu>a, .wg-topbar [data-av-tip], .al3-ns [title], .al3-ns [data-av-tip], .al3-pbar [title], .al3-pbar [data-av-tip], .al3-tools [title]";
    function tipShow(t) {
      if (t.matches(TNO)) {
        t.removeAttribute("title");
        t.removeAttribute("data-av-tip");
        return;
      }
      var s = t.getAttribute("title");
      if (s) {
        t.setAttribute("data-av-tip", s);
        t.removeAttribute("title");
        if (!t.getAttribute("aria-label")) t.setAttribute("aria-label", s);
      }
      s = t.getAttribute("data-av-tip") || (t.closest(".wg-topbar") ? t.getAttribute("aria-label") : "");
      if (!s) return;
      if (!TIP) {
        TIP = d.createElement("div");
        TIP.className = "av-tip";
        TIP.setAttribute("role", "tooltip");
        d.body.appendChild(TIP);
      }
      var p = s.split("|");
      TIP.innerHTML = esc(p[0]) + (p[1] ? "<small>" + esc(p.slice(1).join(" ")) + "</small>" : "");
      TIP.classList.add("is-on");
      var r = t.getBoundingClientRect(),
        w = TIP.offsetWidth,
        h = TIP.offsetHeight,
        x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8),
        y = t.closest(".wg-topbar") ? r.top + r.height / 2 + 23 : r.bottom + 10;
      if (y + h > innerHeight - 8) y = r.top - h - 10;
      TIP.style.left = Math.round(x) + "px";
      TIP.style.top = Math.round(y) + "px";
    }
    function tips() {
      if (d.documentElement.getAttribute("data-avtip")) return;
      d.documentElement.setAttribute("data-avtip", "1");
      d.addEventListener(
        "mouseover",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t) tipShow(t);
        },
        true,
      );
      d.addEventListener(
        "focusin",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t && t.matches && t.matches(":focus-visible")) tipShow(t);
        },
        true,
      );
      function hide(e) {
        var t = e.target.closest && e.target.closest("[data-av-tip]");
        if (!t || !TIP) return;
        if (e.relatedTarget && t.contains(e.relatedTarget)) return;
        TIP.classList.remove("is-on");
      }
      d.addEventListener("mouseout", hide, true);
      d.addEventListener("focusout", hide, true);
      window.addEventListener(
        "scroll",
        function () {
          if (TIP) TIP.classList.remove("is-on");
        },
        { passive: true },
      );
    }
    /* Messenger: lettura di un messaggio come una lettera (mittente in testa, testo a tutta larghezza) */
    function msgView() {
      var b = d.body;
      if (!b || b.id !== "msg" || !b.classList.contains("code-03")) return;
      all("li.post").forEach(function (li) {
        if (li.getAttribute("data-avmv")) return;
        var tb = one(":scope > table", li);
        if (!tb) return;
        li.setAttribute("data-avmv", "1");
        li.classList.add("av-mv");
        var nick = one(".nick a", li),
          img = one("td.left .avatar img", li),
          g = tx(one(".u_group dd", li)),
          ps = tx(one(".u_posts dd", li)),
          jn = tx(one(".u_joined dd", li)),
          when = tx(one(".when", li)).replace(/^inviato il\s*/i, ""),
          btn = one("tr.top .mini_buttons.rt", li);
        if (/^(utente|member)$/i.test(g)) g = "Nuovo arrivato";
        var h = d.createElement("div");
        h.className = "av-mv-head";
        h.innerHTML =
          '<a class="av-mv-ava"' +
          (nick ? ' href="' + esc(nick.getAttribute("href") || "#") + '"' : "") +
          ">" +
          (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="">' : "<span>" + esc((tx(nick) || "?").charAt(0)) + "</span>") +
          '</a><div class="av-mv-who"><small class="av-mv-k">Da</small>' +
          (nick ? '<a href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(tx(nick)) + "</a>" : "<b>" + esc("Utente") + "</b>") +
          "<small>" +
          esc([g, ps ? ps + " messaggi" : "", jn ? "iscritto il " + jn : ""].filter(Boolean).join(" · ")) +
          '</small></div><div class="av-mv-side"><span class="av-mv-when">' +
          esc(when) +
          "</span></div>";
        if (btn) one(".av-mv-side", h).appendChild(btn);
        li.insertBefore(h, tb);
      });
    }
    /* utenti collegati: una scheda per persona (ritratto, personaggio, dove si trova, da quanto) */
    function onlineView() {
      var b = d.body;
      if (!b || b.id !== "online") return;
      var list = one(".online ol.big_list") || one("ol.big_list");
      if (!list || list.getAttribute("data-avon")) return;
      list.setAttribute("data-avon", "1");
      list.classList.add("av-on-list");
      var GRP = { gruppo1: "Staff", gruppo2: "Giocatore", gruppo3: "Lettore" },
        MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
        PIN =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>';
      function ago(t) {
        if (!t) return "";
        var m = Math.round((Date.now() - t) / 6e4),
          x = new Date(t);
        if (m < 1) return "adesso";
        if (m < 60) return m + " min fa";
        return "alle " + x.getHours() + ":" + ("0" + x.getMinutes()).slice(-2);
      }
      var nu = 0,
        ng = 0;
      all(":scope > li", list).forEach(function (li) {
        var mid = (li.className.match(/\bbox_m(\d+)/) || [])[1] || "",
          nick = one(".bb .nick a", li),
          img = one(".aa img", li),
          dev = one(".bb .nick div", li),
          what = one(".yy .what", li),
          wl = what ? one("a", what) : null,
          whenEl = one(".yy .when", li),
          mp = one(".zz .mini_buttons a", li);
        if (mid) nu++;
        else ng++;
        var g = "";
        if (nick)
          Object.keys(GRP).forEach(function (k) {
            if (nick.classList.contains(k)) g = k;
          });
        var doing = what
            ? tx(what)
                .replace(wl ? tx(wl) : "\u0000", "")
                .replace(/[:\s]+$/, "")
            : "",
          t = whenEl ? (W.parseWhen ? W.parseWhen(tx(whenEl)) : 0) : 0,
          name = nick ? tx(nick) : tx(one(".bb .nick", li)) || "Visitatore";
        var c = d.createElement("div");
        c.className = "av-on-card" + (mid ? "" : " is-guest") + (li.classList.contains("box_mine") ? " is-me" : "") + (g ? " av-on-" + g : "");
        c.innerHTML =
          (mid
            ? '<a class="av-on-pic" href="' +
              esc(nick.getAttribute("href") || "#") +
              '" tabindex="-1" aria-hidden="true">' +
              (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="" loading="lazy">' : "<span>" + esc(name.charAt(0)) + "</span>") +
              "</a>"
            : '<span class="av-on-pic av-on-guest" aria-hidden="true">\u2726</span>') +
          '<div class="av-on-id">' +
          (mid
            ? '<a class="av-on-name" href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(name) + "</a>"
            : '<b class="av-on-name">' + esc(/^\s*$/.test(name) ? "Visitatore" : name) + "</b>") +
          '<small class="av-on-sub">' +
          (g ? '<em class="av-on-g">' + GRP[g] + "</em>" : "") +
          '<span class="av-on-pl"></span></small></div>' +
          (mp && mid
            ? '<a class="av-on-mp" href="' +
              esc(mp.getAttribute("href") || "#") +
              '" aria-label="Scrivi un messaggio a ' +
              esc(name) +
              '" data-av-tip="Messaggio">' +
              MAIL +
              "</a>"
            : "") +
          '<div class="av-on-act">' +
          PIN +
          '<span class="av-on-doing">' +
          esc(doing || "In giro per il forum") +
          (wl ? ' <a href="' + esc(wl.getAttribute("href") || "#") + '">' + esc(tx(wl)) + "</a>" : "") +
          "</span>" +
          (t ? '<time title="' + esc(tx(whenEl)) + '">' + ago(t) + "</time>" : "") +
          "</div>" +
          (dev && tx(dev) ? '<small class="av-on-dev" title="Visibile solo allo staff">' + esc(tx(dev)) + "</small>" : "");
        li.classList.add("av-on-li");
        li.insertBefore(c, li.firstChild);
        if (mid && W.getChar)
          Promise.resolve(W.getChar(mid))
            .then(function (ch) {
              ch = ch || {};
              if (ch.nome && ch.nome !== name) {
                var n = one(".av-on-name", c);
                n.textContent = ch.nome;
                one(".av-on-pl", c).textContent = "Interpretato da " + name;
              }
              if (ch.ritratto) {
                var p = one(".av-on-pic", c);
                p.innerHTML = '<img src="' + esc(ch.ritratto) + '" alt="" loading="lazy">';
              }
            })
            .catch(function () {});
      });
      var bar = one(".online .title.bottom") || one(".title.bottom");
      var head = d.createElement("div");
      head.className = "av-on-head";
      head.innerHTML =
        '<p class="av-on-count"><b>' +
        nu +
        "</b> " +
        (nu === 1 ? "utente" : "utenti") +
        (ng ? " · <b>" + ng + "</b> " + (ng === 1 ? "visitatore" : "visitatori") : "") +
        "</p>";
      if (bar) head.appendChild(bar);
      list.parentNode.insertBefore(head, list);
    }
    /* gruppi di sezioni in homepage: quando si chiudono e riaprono, ForumFree riscrive la classe del gruppo
   (solo "skin_tbl box_minus/box_plus") e la grafica si perde; qui le nostre classi vengono rimesse subito */
    function keepCats() {
      if (!window.MutationObserver) return;
      var skip = { skin_tbl: 1, box_minus: 1, box_plus: 1, nascosta: 1 };
      var mo = new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          var el = m.target,
            miss = String(m.oldValue || "")
              .split(/\s+/)
              .filter(function (c) {
                return c && !skip[c] && !el.classList.contains(c);
              });
          if (miss.length) el.classList.add.apply(el.classList, miss);
        });
      });
      all("ul.board>li.skin_tbl[id]").forEach(function (li) {
        if (li.getAttribute("data-avkeep")) return;
        li.setAttribute("data-avkeep", "1");
        mo.observe(li, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
      });
    }
    function boot() {
      [keepCats, cats, cards, page, themeBtn, menus, tips, msgView, onlineView].forEach(function (fn) {
        W.safe(fn);
      });
      setTimeout(function () {
        W.safe(cats);
        W.safe(cards);
        W.safe(themeBtn);
      }, 800);
      setTimeout(function () {
        W.safe(themeBtn);
        W.safe(menus);
      }, 2000);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* ===== OLTRE LA FOSCHIA - CALENDARIO: giocate in corso, turni, eventi e assenze =====
   Si apre dall'icona accanto a "Tocca a te" (o con #calendario nell'indirizzo).
   Legge i dati solo quando si preme Aggiorna, e solo dall'API di ForumFree (api.php): nessuna pagina
   viene aperta, quindi le visite delle discussioni non cambiano. Le sezioni si rileggono solo se hanno
   messaggi nuovi, le discussioni solo se e' cambiato il numero di risposte e se le hai gia' lette
   (cosi' il segno "nuovo" resta finche' non le apri tu). In memoria, solo nel browser di chi lo usa:
   id delle discussioni, titoli, id di chi ha scritto e date dei messaggi, date delle assenze.
   - Ogni turno dura C.turnDays giorni (7) dall'ultimo messaggio; tocca a chi aspetta da piu' tempo.
   - Eventi: discussioni di gioco con il titolo che comincia per [Evento] (date facoltative nel titolo).
   - Assenze: messaggi nel topic C.absenceTopic, es. "Assente dal 10/12 al 15/12"; i giorni di assenza
     di chi deve rispondere spostano la scadenza in avanti. */
(function () {
  function run(W) {
    if (W.alCalDone) return;
    W.alCalDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var GAME = (C.turnSections || []).map(String),
      SKIP = (C.turnSkip || []).map(String),
      DAY = 864e5,
      TURN = +(C.turnDays || 7),
      WIN = 12,
      ACTIVE = 45,
      MAXS = 8,
      MAXT = 12,
      KEY = "al-cal1",
      CID = String(C.forumId || "1084099");
    var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
      GG = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
      GW = ["domenica", "luned\u00ec", "marted\u00ec", "mercoled\u00ec", "gioved\u00ec", "venerd\u00ec", "sabato"];
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>';
    function dec(h) {
      var t = d.createElement("textarea");
      t.innerHTML = String(h || "");
      return t.value;
    }
    function day0(t) {
      var x = new Date(t);
      x.setHours(0, 0, 0, 0);
      return x.getTime();
    }
    function dm(t) {
      var x = new Date(t);
      return x.getDate() + "/" + (x.getMonth() + 1);
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function aj(u) {
      return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("api " + r.status);
        return r.json();
      });
    }
    function plain(h) {
      var x = new DOMParser().parseFromString(String(h || ""), "text/html");
      return String(x.body ? x.body.textContent : "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function msgs(j) {
      return ((j && j.messages) || [])
        .map(function (m) {
          var u = (m && m.user) || {},
            i = (m && m.info) || {};
          return m && m.id && u.id ? { id: String(m.id), m: String(u.id), t: Date.parse(i.date || "") || 0, c: m.content } : null;
        })
        .filter(Boolean);
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.v === 1 ? o : { v: 1, api: null, sec: {}, top: {}, abs: null };
    }
    function save(o) {
      try {
        var keep = {};
        Object.keys(o.sec).forEach(function (f) {
          (o.sec[f].rows || []).forEach(function (r) {
            keep[r.t] = 1;
          });
        });
        Object.keys(o.top).forEach(function (t) {
          if (!keep[t]) delete o.top[t];
        });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    /* ----- date scritte a mano: 10/12, 10/12/2026, 10 dicembre, "dal 10 al 15/12" ----- */
    function mon(w) {
      w = String(w || "")
        .toLowerCase()
        .slice(0, 3);
      for (var i = 0; i < 12; i++) if (MESI[i].slice(0, 3) === w) return i;
      return -1;
    }
    function dates(t, ref) {
      var out = [],
        R = new Date(ref || Date.now()),
        m;
      t = String(t || "").replace(
        /\bdal\s+(\d{1,2})\s+al\s+(\d{1,2})((?:\s*[\/.\-]\s*\d{1,2}(?:[\/.\-]\d{2,4})?)|(?:\s+[a-z\u00e0-\u00f9]{3,}))/gi,
        "dal $1$3 al $2$3",
      );
      var re = /\b(\d{1,2})(?:\s*[\/.\-]\s*(\d{1,2})(?:[\/.\-](\d{2,4}))?|\s+([a-z]{3,9})\.?(?:\s+(\d{4}))?)/gi;
      while ((m = re.exec(t))) {
        var dd = +m[1],
          mm = m[2] ? +m[2] - 1 : mon(m[4]),
          yy = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : m[5] ? +m[5] : 0;
        if (mm < 0 || mm > 11 || dd < 1 || dd > 31) continue;
        var y = yy || R.getFullYear(),
          x = new Date(y, mm, dd).getTime();
        if (!yy && x < (ref || Date.now()) - 60 * DAY) x = new Date(y + 1, mm, dd).getTime();
        out.push(x);
      }
      return out;
    }
    function isEvent(ti) {
      return /^\s*[\[(]\s*evento\b|^\s*evento\s*[:\-\u2013\u2014]/i.test(String(ti || ""));
    }
    function evTitle(ti) {
      return (
        String(ti || "")
          .replace(/^\s*[\[(]\s*evento\s*[\])]?\s*[:\-\u2013\u2014]?\s*/i, "")
          .replace(/^\s*evento\s*[:\-\u2013\u2014]\s*/i, "")
          .replace(/\s*[(\[]\s*\d{1,2}[^)\]]*[)\]]\s*$/, "") || ti
      );
    }
    /* ----- turni (stessa regola di "Tocca a te") ----- */
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", solo: order.length < 2 };
    }
    function awayAt(abs, mid, t) {
      for (var i = 0; i < abs.length; i++) {
        var x = abs[i];
        if (x.m === mid && t >= x.a && t <= x.b) return x;
      }
      return null;
    }
    function due(lt, mid, abs) {
      var end = lt + TURN * DAY,
        used = {},
        frozen = 0,
        again = true,
        n = 0;
      while (again && n++ < 12) {
        again = false;
        abs.forEach(function (x, i) {
          if (used[i] || x.m !== mid) return;
          var s = Math.max(x.a, lt),
            e = Math.min(x.b, end);
          if (e > s) {
            used[i] = 1;
            end += e - s;
            frozen += e - s;
            again = true;
          }
        });
      }
      return { end: end, frozen: frozen };
    }
    /* ----- caricamento ----- */
    function api(o) {
      return aj("/api.php?cid=" + CID)
        .then(function (j) {
          var s = {},
            k = {};
          (function walk(list) {
            (list || []).forEach(function (x) {
              var id = String(x.id || "");
              if (id) {
                var lt = x.lastTopic || {},
                  v = {
                    n: dec(x.name || ""),
                    d: lt.date ? Date.parse(lt.date) : 0,
                    c: +(x.topics || 0),
                    k: +(x.topics || 0) + "/" + +(x.replies || 0) + "@" + (lt.date || ""),
                  };
                k[id] = v.k;
                if (GAME.indexOf(id) > -1) s[id] = v;
              }
              walk(x.subsections || x.sections);
            });
          })(j.sections);
          o.api = { t: Date.now(), s: s, k: k };
          return s;
        })
        .catch(function () {
          return (o.api && o.api.s) || {};
        });
    }
    function sections(o, s) {
      var now = Date.now(),
        ids = Object.keys(s)
          .filter(function (f) {
            return s[f].d ? s[f].d > now - ACTIVE * DAY : s[f].c > 0;
          })
          .sort(function (a, b) {
            return s[b].d - s[a].d || s[b].c - s[a].c;
          }),
        todo = ids
          .filter(function (f) {
            var c = o.sec[f];
            return !c || c.k !== s[f].k;
          })
          .slice(0, MAXS);
      Object.keys(o.sec).forEach(function (f) {
        if (ids.indexOf(f) < 0) delete o.sec[f];
      });
      return Promise.all(
        todo.map(function (f) {
          return aj("/api.php?f=" + f)
            .then(function (j) {
              o.sec[f] = { k: s[f].k, n: s[f].n, rows: rowsOf(j) };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return ids;
      });
    }
    function topics(o, ids) {
      var now = Date.now(),
        list = [];
      ids.forEach(function (f) {
        var c = o.sec[f];
        if (!c) return;
        (c.rows || []).forEach(function (r) {
          if (r.x) return;
          var ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: c.n, r: r });
        });
      });
      list.sort(function (a, b) {
        return (b.r.lt || 0) - (a.r.lt || 0);
      });
      var todo = list
        .filter(function (x) {
          var c = o.top[x.r.t];
          return (!c || c.n !== x.r.n) && !x.r.u;
        })
        .slice(0, MAXT);
      return Promise.all(
        todo.map(function (x) {
          var tot = x.r.n + 1,
            got = [];
          function pg(st, k) {
            return aj("/api.php?t=" + x.r.t + (st ? "&st=" + st : "")).then(function (j) {
              var ms = msgs(j);
              got = got.concat(ms);
              if (ms.length && st + ms.length < tot && k < 2) return pg(st + ms.length, k + 1);
            });
          }
          return pg(Math.max(0, tot - 15), 0)
            .then(function () {
              var old = (o.top[x.r.t] || {}).p || [];
              o.top[x.r.t] = {
                n: x.r.n,
                p: merge(
                  old,
                  got.map(function (q) {
                    return [q.m, q.t, q.id];
                  }),
                ).slice(-30),
              };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return list;
      });
    }
    function absences(o) {
      var id = String(C.absenceTopic || "");
      if (!id) return P([]);
      var A = o.abs,
        K = (o.api && o.api.k) || {};
      if (A && A.id === id && A.f && A.k && K[A.f] === A.k) return P(A.l);
      var all = [],
        info = {};
      function pg(st, k) {
        return aj("/api.php?t=" + id + (st ? "&st=" + st : "")).then(function (j) {
          if (j.info) info = j.info;
          var ms = msgs(j);
          all = all.concat(ms);
          var tot = +(info.replies || 0) + 1,
            nx = st + ms.length;
          if (!st && nx < tot - 45) nx = tot - 45;
          if (ms.length && nx < tot && k < 4) return pg(nx, k + 1);
        });
      }
      return pg(0, 0)
        .then(function () {
          var map = {},
            seen = {},
            sp = String(info.start_pid || "");
          all
            .sort(function (a, b) {
              return a.t - b.t;
            })
            .forEach(function (q) {
              if (seen[q.id] || q.id === sp) return;
              seen[q.id] = 1;
              var m = q.m,
                t0 = q.t || Date.now(),
                t = plain(q.c);
              if (!t || /GG\/MM/i.test(t)) return;
              if (/rientrat|tornat|sono di nuovo|fine (dell')?assenza|annull/i.test(t)) {
                (map[m] || []).forEach(function (p) {
                  if (p[1] > t0) p[1] = t0;
                });
                return;
              }
              var ds = dates(t, t0),
                a,
                z;
              if (!ds.length && !/\bassent|\bvia\b|vacanz|ferie|impegn|\bpausa|non (ci )?sar[o\u00f2]|non potr[o\u00f2]|\bfuori\b|lontan|\bgiorn/i.test(t))
                return;
              if (ds.length > 1) {
                a = ds[0];
                z = ds[ds.length - 1];
              } else if (ds.length === 1) {
                if (/\b(dal|da|a partire)\b/i.test(t) && !/\bfino\b/i.test(t)) {
                  a = ds[0];
                  z = ds[0] + 6 * DAY;
                } else {
                  a = day0(t0);
                  z = ds[0];
                }
              } else {
                a = day0(t0);
                var nd = t.match(/\b(\d{1,2})\s+giorn/i);
                z = a + ((nd ? Math.max(1, +nd[1]) : 7) - 1) * DAY;
              }
              if (z < a) {
                var k = a;
                a = z;
                z = k;
              }
              (map[m] = map[m] || []).push([day0(a), day0(z) + DAY - 1]);
            });
          var l = [];
          Object.keys(map).forEach(function (m) {
            map[m].forEach(function (p) {
              if (p[1] > p[0]) l.push({ m: m, a: p[0], b: p[1] });
            });
          });
          var f = String(info.section_id || "");
          o.abs = { id: id, f: f, k: K[f] || "", l: l };
          return l;
        })
        .catch(function () {
          return (o.abs && o.abs.l) || [];
        });
    }
    function rowsOf(j) {
      return (j.threads || []).map(function (x) {
        var i = x.info || {},
          n = i.stats || {},
          a = i.start || {},
          z = i.last || {};
        return {
          t: String(x.id),
          ti: dec(x.title || ""),
          st: String(a.id || ""),
          lw: String(z.id || ""),
          lt: Date.parse(z.date || "") || 0,
          n: +(n.replies || 0),
          x: /clos|chius/i.test(String(i.status || "")) ? 1 : 0,
          u: +(i.unread || 0) ? 1 : 0,
        };
      });
    }
    function done(o) {
      var id = String(C.doneSection || ""),
        K = (o.api && o.api.k) || {};
      if (!id) return P();
      var c = o.done;
      if (c && c.k && c.k === K[id]) return P();
      return aj("/api.php?f=" + id)
        .then(function (j) {
          o.done = { k: K[id] || "", n: dec((j.info && j.info.name) || "Giocate concluse"), rows: rowsOf(j).slice(0, 30) };
        })
        .catch(function () {});
    }
    function doneList(o) {
      var list = [],
        seen = {};
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.x && !seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: f, sn: o.sec[f].n, r: r });
          }
        });
      });
      if (o.done)
        (o.done.rows || []).forEach(function (r) {
          if (!seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: String(C.doneSection || ""), sn: o.done.n, r: r });
          }
        });
      return list
        .sort(function (a, b) {
          return (b.r.lt || 0) - (a.r.lt || 0);
        })
        .slice(0, 30)
        .map(function (x) {
          var r = x.r,
            tp = o.top[r.t],
            parts = [];
          (tp ? tp.p : []).concat([[r.st], [r.lw]]).forEach(function (q) {
            var m = q && q[0];
            if (m && parts.indexOf(m) < 0 && SKIP.indexOf(String(m)) < 0) parts.push(m);
          });
          return {
            t: r.t,
            ti: r.ti,
            sn: x.sn,
            ev: isEvent(r.ti),
            lt: r.lt || 0,
            lw: r.lw,
            parts: parts,
            order: parts,
            done: true,
            st: "done",
            mine: false,
            me: parts.indexOf(ME) > -1,
          };
        });
    }
    /* ----- modello: una voce per giocata ----- */
    function uniq(list) {
      var by = {};
      list.forEach(function (x) {
        var k = x.r.t,
          c = by[k];
        if (!c || (x.r.lt || 0) > (c.r.lt || 0)) by[k] = x;
      });
      return Object.keys(by).map(function (k) {
        return by[k];
      });
    }
    function model(o, list, abs) {
      var now = Date.now();
      return uniq(list).map(function (x) {
        var r = x.r,
          tp = o.top[r.t],
          seq = tp ? tp.p.slice() : [],
          lp = seq[seq.length - 1],
          g = { t: r.t, ti: r.ti, sn: x.sn, ev: isEvent(r.ti), lt: Math.max(r.lt || 0, lp ? lp[1] : 0), parts: [], next: "", solo: false, exact: !!tp };
        if (tp && r.lw && lp && lp[0] !== r.lw && (r.lt || 0) > lp[1]) seq.push([r.lw, r.lt, ""]);
        if (seq.length) {
          var seen = {};
          seq.forEach(function (q) {
            if (!seen[q[0]] && SKIP.indexOf(String(q[0])) < 0) {
              seen[q[0]] = 1;
              g.parts.push(q[0]);
            }
          });
          var t = turnOf(seq);
          g.next = t.next;
          g.solo = t.solo;
          g.order = t.order;
        } else {
          [r.st, r.lw].forEach(function (m) {
            if (m && g.parts.indexOf(m) < 0) g.parts.push(m);
          });
          g.solo = g.parts.length < 2;
          g.next = g.solo
            ? ""
            : g.parts.filter(function (m) {
                return m !== r.lw;
              })[0] || "";
          g.order = g.next
            ? [g.next].concat(
                g.parts.filter(function (m) {
                  return m !== g.next;
                }),
              )
            : g.parts.slice();
        }
        if (g.ev) {
          g.span = dates(r.ti, r.lt);
          if (g.span.length === 1) g.span.push(g.span[0]);
        }
        if (!g.solo && g.lt) {
          var dd = due(g.lt, g.next, abs);
          g.due = dd.end;
          g.frozen = dd.frozen;
          var aw = awayAt(abs, g.next, now);
          g.away = aw;
          g.st = aw ? "pause" : g.due < now ? "late" : g.due - now < 2 * DAY ? "soon" : "ok";
        } else g.st = "wait";
        g.mine = g.next === ME;
        return g;
      });
    }
    /* ----- nomi e ritratti ----- */
    var WHO = {};
    function who(mid) {
      if (!WHO[mid])
        WHO[mid] = P(W.getChar(mid))
          .then(function (c) {
            c = c || {};
            return { name: c.nome || c.nick || "", nick: c.nick || "", pic: (c.nome && c.ritratto) || c.ava || "" };
          })
          .catch(function () {
            return { name: "", nick: "", pic: "" };
          });
      return WHO[mid];
    }
    function fillNames(root) {
      all("[data-mid]", root).forEach(function (n) {
        var mid = n.getAttribute("data-mid");
        who(mid).then(function (w) {
          if (n.classList.contains("av-cal-av")) {
            n.title = w.name + (w.nick && w.nick !== w.name ? " (" + w.nick + ")" : "");
            if (w.pic) n.innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
            else n.textContent = (w.name || "?").charAt(0);
          } else n.textContent = mid === ME && !n.classList.contains("av-cal-nm") ? "te" : w.name || "?";
        });
      });
    }

    /* ----- eventi: "[Evento]" diventa un'etichetta dorata, con le date leggibili ----- */
    function fmtSpan(sp) {
      if (!sp.length) return "";
      var a = new Date(sp[0]),
        b = new Date(sp[sp.length - 1]);
      if (sp.length < 2 || day0(sp[0]) === day0(sp[sp.length - 1])) return a.getDate() + " " + MESI[a.getMonth()];
      return a.getMonth() === b.getMonth()
        ? "dal " + a.getDate() + " al " + b.getDate() + " " + MESI[b.getMonth()]
        : "dal " + a.getDate() + " " + MESI[a.getMonth()] + " al " + b.getDate() + " " + MESI[b.getMonth()];
    }
    function decorate() {
      var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, {
          acceptNode: function (n) {
            return /^\s*[\[(]\s*evento\s*[\])]/i.test(n.nodeValue) &&
              !(n.parentElement && n.parentElement.closest("script,style,textarea,input,select,[contenteditable],.av-pop,.av-ev-done"))
              ? 1
              : 3;
          },
        }),
        list = [],
        n;
      while ((n = w.nextNode())) list.push(n);
      list.forEach(function (n) {
        var el = n.parentElement;
        if (!el) return;
        var raw = n.nodeValue,
          span = dates(raw, Date.now()),
          ti = evTitle(raw).trim(),
          head = el.closest(".av-thead"),
          frag = d.createDocumentFragment(),
          chip = d.createElement("em");
        chip.className = "av-ev-chip";
        chip.textContent = "Evento";
        if (head) {
          var kick = one(".al-topic-kick", head);
          if (kick && !one(".av-ev-chip", kick)) kick.appendChild(chip);
          head.classList.add("av-thead-ev");
        } else frag.appendChild(chip);
        frag.appendChild(d.createTextNode(ti));
        if (span.length) {
          var wh = d.createElement("small");
          wh.className = "av-ev-when";
          wh.textContent = fmtSpan(span);
          frag.appendChild(wh);
        }
        el.replaceChild(frag, n);
        el.classList.add("av-ev-done");
        var row = el.closest("li.wg-trow");
        if (row) row.classList.add("av-ev-row");
      });
    }
    /* ----- finestra ----- */
    var box = null,
      trig = null,
      S = { y: 0, m: 0, sel: 0, data: null, done: [], abs: [], busy: false, f: "all", t: 0 };
    function chip(g) {
      var now = Date.now();
      if (g.done) return '<span class="av-cal-due">Conclusa' + (g.lt ? " \u00b7 " + dm(g.lt) : "") + "</span>";
      if (g.st === "wait") return '<span class="av-cal-due">In attesa di altri</span>';
      if (g.st === "pause")
        return '<span class="av-cal-due" title="Il conteggio riparte al rientro">In pausa \u00b7 assente fino al ' + dm(g.away.b) + "</span>";
      var left = g.due - now,
        lab;
      if (left < 0) {
        var n = Math.ceil(-left / DAY);
        lab = "Scaduto da " + n + (n === 1 ? " giorno" : " giorni");
      } else if (day0(g.due) === day0(now)) lab = "Scade oggi";
      else if (day0(g.due) === day0(now + DAY)) lab = "Scade domani";
      else lab = "Fra " + Math.ceil(left / DAY) + " giorni";
      return (
        '<span class="av-cal-due" title="Scadenza: ' +
        esc(GW[new Date(g.due).getDay()] + " " + dm(g.due)) +
        (g.frozen ? " (spostata per assenza)" : "") +
        '">' +
        lab +
        (g.frozen ? " \u00b7 +" + Math.round(g.frozen / DAY) + " g" : "") +
        "</span>"
      );
    }
    function card(g) {
      var ord = (g.order && g.order.length ? g.order : g.parts).slice(),
        pp =
          ord
            .slice(0, 6)
            .map(function (m, i) {
              return '<i class="av-cal-av' + (i === 0 && g.st !== "wait" && !g.done ? " is-cur" : "") + '" data-mid="' + esc(m) + '"></i>';
            })
            .join("") + (ord.length > 6 ? '<i class="av-cal-av av-cal-more">+' + (ord.length - 6) + "</i>" : "");
      var w = g.done
        ? g.lw
          ? 'Ultimo messaggio di <b data-mid="' + esc(g.lw) + '">\u2026</b>'
          : "Conclusa"
        : g.st === "wait"
          ? "Solo " + (g.parts[0] ? '<b data-mid="' + esc(g.parts[0]) + '">\u2026</b>' : "un giocatore")
          : g.mine
            ? "<b>Tocca a te</b>"
            : 'Tocca a <b data-mid="' + esc(g.next) + '">\u2026</b>';
      return (
        '<a class="av-cal-g is-' +
        g.st +
        (g.mine ? " is-me" : "") +
        (g.ev ? " is-ev" : "") +
        '" href="/?t=' +
        esc(g.t) +
        '&amp;view=getnewpost"><span class="av-cal-g-top"><small>' +
        esc(g.sn || "") +
        "</small>" +
        (g.ev
          ? '<em class="av-cal-tag">Evento' +
            (g.span && g.span.length ? " \u00b7 " + dm(g.span[0]) + (g.span[1] !== g.span[0] ? "\u2013" + dm(g.span[1]) : "") : "") +
            "</em>"
          : "") +
        '</span><b class="av-cal-g-ti">' +
        esc(g.ev ? evTitle(g.ti) : g.ti) +
        '</b><span class="av-cal-g-pp"' +
        (g.done ? "" : ' title="In ordine di turno"') +
        ">" +
        pp +
        '</span><span class="av-cal-g-bot"><span class="av-cal-who">' +
        w +
        "</span>" +
        chip(g) +
        "</span></a>"
      );
    }
    function awayRow(x) {
      var now = Date.now(),
        on = now >= x.a && now <= x.b;
      return (
        '<div class="av-cal-a' +
        (on ? " is-on" : "") +
        '"><i class="av-cal-av" data-mid="' +
        esc(x.m) +
        '"></i><span><b data-mid="' +
        esc(x.m) +
        '">\u2026</b><small>' +
        (on ? "Assente fino al " + dm(x.b) : "Dal " + dm(x.a) + " al " + dm(x.b)) +
        "</small></span></div>"
      );
    }
    function dayInfo(t) {
      var e = t + DAY - 1,
        g = S.data || [];
      return {
        turn: g.filter(function (x) {
          return x.due && x.st !== "wait" && x.due >= t && x.due <= e;
        }),
        ev: g.filter(function (x) {
          return x.ev && x.span && x.span.length && x.span[0] <= e && x.span[1] + DAY - 1 >= t;
        }),
        away: S.abs.filter(function (x) {
          return x.a <= e && x.b >= t;
        }),
      };
    }
    function grid() {
      var first = new Date(S.y, S.m, 1),
        start = first.getTime() - ((first.getDay() + 6) % 7) * DAY,
        today = day0(Date.now()),
        h = "";
      GG.forEach(function (n) {
        h += '<span class="av-cal-wd">' + n + "</span>";
      });
      for (var i = 0; i < 42; i++) {
        var t = day0(start + i * DAY + 3600e3 * 3),
          dt = new Date(t),
          inm = dt.getMonth() === S.m,
          inf = dayInfo(t),
          cls =
            "av-cal-d" +
            (inm ? "" : " is-out") +
            (t === today ? " is-today" : "") +
            (t < today ? " is-past" : "") +
            (S.sel === t ? " is-sel" : "") +
            (inf.ev.length ? " has-ev" : "") +
            (inf.away.length ? " has-away" : "");
        var dots = "";
        if (inf.turn.length) {
          var me = inf.turn.some(function (x) {
            return x.mine;
          });
          dots += '<i class="k-turn' + (me ? " k-me" : "") + '"></i>';
          if (inf.turn.length > 1) dots += '<i class="k-turn"></i>';
        }
        if (inf.away.length) dots += '<i class="k-away"></i>';
        var lab =
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          (inf.turn.length ? ", " + inf.turn.length + (inf.turn.length === 1 ? " scadenza" : " scadenze") : "") +
          (inf.ev.length ? ", evento" : "") +
          (inf.away.length ? ", " + inf.away.length + (inf.away.length === 1 ? " assenza" : " assenze") : "");
        h +=
          '<button type="button" class="' +
          cls +
          '" data-d="' +
          t +
          '" aria-label="' +
          esc(lab) +
          '"' +
          (S.sel === t ? ' aria-pressed="true"' : "") +
          "><b>" +
          dt.getDate() +
          '</b><span class="av-cal-dots">' +
          dots +
          "</span></button>";
        if (i === 34 && new Date(start + 35 * DAY + 3600e3 * 3).getMonth() !== S.m) break;
      }
      return h;
    }
    function side() {
      var g = (S.data || []).slice(),
        h = "",
        now = Date.now();
      if (S.sel) {
        var inf = dayInfo(S.sel),
          dt = new Date(S.sel);
        h +=
          '<div class="av-cal-sh"><h3>' +
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          '</h3><button type="button" class="av-cal-all" data-all="1">Tutte le giocate</button></div>';
        var gt = inf.turn.filter(function (x) {
          return !x.ev;
        });
        if (inf.ev.length) h += "<h4>Eventi</h4>" + inf.ev.map(card).join("");
        if (gt.length) h += "<h4>Giocate</h4>" + gt.map(card).join("");
        if (inf.away.length) h += "<h4>Assenti</h4>" + inf.away.map(awayRow).join("");
        if (!inf.ev.length && !gt.length && !inf.away.length) h += '<p class="av-cal-none">Nessuna scadenza, evento o assenza in questo giorno.</p>';
        return h;
      }
      var rank = { late: 0, pause: 1, soon: 2, ok: 3, wait: 4 };
      g.sort(function (a, b) {
        return b.ev - a.ev || b.mine - a.mine || rank[a.st] - rank[b.st] || (a.due || 9e15) - (b.due || 9e15);
      });
      var meIn = function (x) {
          return x.parts.indexOf(ME) > -1;
        },
        nMine = g.filter(meIn).length,
        nTurn = g.filter(function (x) {
          return x.mine;
        }).length,
        tot = g.length,
        F = S.f,
        TT = { all: "In corso", mine: "Le mie giocate", turn: "Tocca a me", done: "Concluse" };
      if (F === "mine") g = g.filter(meIn);
      else if (F === "turn")
        g = g.filter(function (x) {
          return x.mine;
        });
      else if (F === "done") g = (S.done || []).slice();
      var cnt =
        F === "done"
          ? g.length + (g.length === 1 ? " giocata conclusa" : " giocate concluse")
          : tot + (tot === 1 ? " giocata" : " giocate") + (nTurn ? " \u00b7 <b>" + nTurn + " tocca a te</b>" : "");
      h +=
        '<div class="av-cal-sh"><h3>' +
        TT[F] +
        '</h3><span class="av-cal-n">' +
        cnt +
        '</span></div><div class="av-cal-fl" role="group" aria-label="Mostra">' +
        [
          ["all", "Tutte"],
          ["mine", "Le mie" + (nMine ? " \u00b7 " + nMine : "")],
          ["turn", "Tocca a me" + (nTurn ? " \u00b7 " + nTurn : "")],
          ["done", "Concluse"],
        ]
          .map(function (b) {
            return '<button type="button" data-fl="' + b[0] + '" aria-pressed="' + (F === b[0]) + '">' + b[1] + "</button>";
          })
          .join("") +
        "</div>";
      var ge = g.filter(function (x) {
          return x.ev;
        }),
        gg = g.filter(function (x) {
          return !x.ev;
        });
      ge.sort(function (a, b) {
        return F === "done" ? b.lt - a.lt : ((a.span && a.span[0]) || 9e15) - ((b.span && b.span[0]) || 9e15);
      });
      var none = {
        all: "Nessuna giocata attiva negli ultimi " + ACTIVE + " giorni.",
        mine: "Non partecipi a nessuna giocata in corso.",
        turn: "Al momento non tocca a te in nessuna giocata.",
        done: "Nessuna giocata conclusa, per ora.",
      };
      h += g.length
        ? (ge.length ? "<h4>Eventi</h4>" + ge.map(card).join("") : "") + (gg.length ? (ge.length ? "<h4>Giocate</h4>" : "") + gg.map(card).join("") : "")
        : S.busy
          ? '<p class="av-cal-none">Caricamento\u2026</p>'
          : !S.t
            ? '<p class="av-cal-none">Premi <b>Aggiorna</b> per caricare le giocate.<br><button type="button" class="av-cal-go" data-rf="1">Aggiorna</button></p>'
            : '<p class="av-cal-none">' + none[F] + "</p>";
      if (F === "done") return h;
      var aw = S.abs
        .filter(function (x) {
          return x.b >= now;
        })
        .sort(function (a, b) {
          return a.a - b.a;
        });
      if (aw.length) h += "<h4>Assenze</h4>" + aw.map(awayRow).join("");
      return h;
    }
    function paint() {
      if (!box) return;
      one(".av-cal-mt", box).textContent = MESI[S.m] + " " + S.y;
      one(".av-cal-grid", box).innerHTML = grid();
      var sd = one(".av-cal-side", box);
      sd.innerHTML = side();
      fillNames(sd);
      var t = S.t ? new Date(S.t) : null;
      one(".av-cal-st", box).textContent = S.busy
        ? "Aggiornamento\u2026"
        : t
          ? "Aggiornato " + (day0(S.t) === day0(Date.now()) ? "alle " : "il " + dm(S.t) + " alle ") + t.getHours() + ":" + ("0" + t.getMinutes()).slice(-2)
          : "";
    }
    function compute(o, list, abs) {
      S.abs = abs || [];
      S.data = model(o, list || [], S.abs);
      S.done = doneList(o);
      dot();
    }
    function fromCache() {
      var o = load(),
        list = [];
      S.t = o.t || 0;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          var now = Date.now(),
            ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if (r.x) return;
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: o.sec[f].n, r: r });
        });
      });
      compute(o, list, o.abs ? o.abs.l : []);
    }
    function refresh() {
      if (S.busy) return;
      S.busy = true;
      paint();
      var o = load();
      api(o)
        .then(function (s) {
          return Promise.all([
            sections(o, s).then(function (ids) {
              return topics(o, ids);
            }),
            absences(o),
            done(o),
          ]);
        })
        .then(function (r) {
          o.t = Date.now();
          save(o);
          compute(o, r[0], r[1]);
        })
        .catch(function () {})
        .then(function () {
          S.busy = false;
          S.t = load().t || S.t;
          paint();
        });
    }
    function open() {
      if (box) return;
      var now = new Date();
      S.y = now.getFullYear();
      S.m = now.getMonth();
      S.sel = 0;
      fromCache();
      box = d.createElement("div");
      box.className = "av-pop av-pop-cal";
      box.innerHTML =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-cal-t"><span class="av-pop-ghost" aria-hidden="true">C</span><i class="av-pop-rod"></i><header class="av-pop-h"><span class="av-pop-seal" aria-hidden="true">C</span><div class="av-pop-tt"><small>Solaria \u00b7 Turni, eventi e assenze</small><h2 id="av-cal-t">Calendario delle giocate</h2></div><span class="av-cal-st" aria-live="polite"></span><button type="button" class="av-cal-rf" data-rf="1" aria-label="Aggiorna"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">\u00d7</button></header>' +
        '<div class="av-cal-body"><section class="av-cal-mon"><div class="av-cal-nav"><button type="button" data-nav="-1" aria-label="Mese precedente">\u2039</button><b class="av-cal-mt"></b><button type="button" data-nav="1" aria-label="Mese successivo">\u203a</button></div><div class="av-cal-grid"></div>' +
        '<ul class="av-cal-leg"><li><i class="k-turn"></i>Scadenza di un turno</li><li><i class="k-turn k-me"></i>Tocca a te</li><li><i class="k-ev"></i>Evento</li><li><i class="k-away"></i>Assenze</li></ul>' +
        '<p class="av-cal-rule">Ogni turno dura <b>' +
        TURN +
        " giorni</b> dall\u2019ultimo messaggio. Se chi deve rispondere ha segnalato un\u2019assenza, il conteggio si ferma per quei giorni." +
        (C.absenceTopic ? ' <a href="/?t=' + esc(C.absenceTopic) + '&amp;view=getlastpost">Segnala un\u2019assenza</a>' : "") +
        '</p></section><section class="av-cal-side" aria-live="polite"></section></div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      d.body.appendChild(box);
      d.body.classList.add("av-pop-on");
      box.addEventListener("click", onClick);
      paint();
      requestAnimationFrame(function () {
        box.classList.add("is-open");
        var f = one(".av-cal-d.is-today", box) || one(".av-pop-x", box);
        if (f) f.focus();
      });
    }
    function close() {
      if (!box) return;
      var b = box;
      box = null;
      b.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      setTimeout(function () {
        if (b.parentNode) b.parentNode.removeChild(b);
      }, 220);
      if (trig) trig.focus();
      if (location.hash === "#calendario") history.replaceState(null, "", location.pathname + location.search);
    }
    function onClick(e) {
      if (e.target.closest("[data-x]")) {
        e.preventDefault();
        close();
        return;
      }
      var fo = e.target.closest("[data-fl]");
      if (fo) {
        S.f = fo.getAttribute("data-fl");
        paint();
        return;
      }
      var n = e.target.closest("[data-nav]");
      if (n) {
        S.m += +n.getAttribute("data-nav");
        if (S.m < 0) {
          S.m = 11;
          S.y--;
        }
        if (S.m > 11) {
          S.m = 0;
          S.y++;
        }
        paint();
        return;
      }
      var dd = e.target.closest(".av-cal-d");
      if (dd) {
        var t = +dd.getAttribute("data-d");
        S.sel = S.sel === t ? 0 : t;
        var dt = new Date(t);
        if (dt.getMonth() !== S.m) {
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
        }
        paint();
        var k = one('.av-cal-d[data-d="' + t + '"]', box);
        if (k) k.focus();
        return;
      }
      if (e.target.closest("[data-all]")) {
        S.sel = 0;
        paint();
        return;
      }
      if (e.target.closest("[data-rf]")) {
        refresh();
      }
    }
    function dot() {}
    function topbar() {
      var b = one(".wg-topbar .al-tt-btn");
      if (!b) return false;
      if (b.getAttribute("data-cal")) return true;
      b.setAttribute("data-cal", "1");
      b.setAttribute("aria-haspopup", "dialog");
      trig = b;
      b.addEventListener(
        "click",
        function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          open();
        },
        true,
      );
      return true;
    }
    function learn() {
      if (d.body.id !== "topic") return;
      var t = (location.search.match(/[?&]t=(\d+)/) || [])[1];
      if (!t) return;
      var o = load(),
        row = null;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.t === t) row = r;
        });
      });
      if (!row) return;
      row.u = 0;
      var ps = all("li.post")
        .map(function (li) {
          var m = li.className.match(/box_m(\d+)/),
            pid = (li.id || "").replace(/\D/g, "");
          return m && pid ? [m[1], when(tx(one(".when", li))), pid] : null;
        })
        .filter(Boolean);
      if (ps.length) {
        var c = o.top[t] || {},
          p = merge(c.p || [], ps).slice(-30),
          lp = p[p.length - 1];
        o.top[t] = { n: lp && lp[1] >= (row.lt || 0) - 6e4 ? row.n : c.n, p: p };
      }
      save(o);
    }
    function boot() {
      setTimeout(function () {
        try {
          learn();
        } catch (e) {}
      }, 600);
      [0, 1500, 4000].forEach(function (ms) {
        setTimeout(function () {
          try {
            decorate();
          } catch (e) {}
        }, ms);
      });
      var n = 0;
      (function k() {
        if (topbar() || ++n > 20) return;
        setTimeout(k, 300);
      })();
      if (location.hash === "#calendario") setTimeout(open, 400);
      d.addEventListener("keydown", function (e) {
        if (!box) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          return;
        }
        var a = d.activeElement;
        if (!a || !a.classList.contains("av-cal-d")) return;
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!step) return;
        e.preventDefault();
        var t = day0(+a.getAttribute("data-d") + step * DAY + 3600e3 * 3),
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        if (!x) {
          var dt = new Date(t);
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
          paint();
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        }
        if (x) x.focus();
      });
      window.addEventListener("hashchange", function () {
        if (location.hash === "#calendario") open();
      });
    }
    boot();
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - arrivo in homepage: gli archi scorrono fino al mondo ===== */
(function () {
  function go(e) {
    var a = e.target.closest ? e.target.closest("a.tc-arch, a.tc-land-cue, a.olf-jump") : null;
    if (!a) return;
    var id = (a.getAttribute("href") || "").replace(/^#/, "");
    var el = id ? document.getElementById(id) : null;
    if (!el) return;
    var box = el.closest ? el.closest("li.skin_tbl") || el : el;
    e.preventDefault();
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
  }
  document.addEventListener("click", go);
})();
/* ===== OLTRE LA FOSCHIA - homepage: lo staff nel cruscotto, con i ritratti ===== */
(function () {
  function run(W) {
    if (W.tcStaffDone || document.body.id !== "board") return;
    W.tcStaffDone = true;
    var box = document.querySelector(".tc-staff-list[data-auto]");
    if (!box || !W.memberIds || !W.apiUsers) return;
    var esc = W.esc;
    Promise.resolve(W.memberIds())
      .then(function (ids) {
        return W.apiUsers(ids);
      })
      .then(function (users) {
        var staff = (users || []).filter(function (u) {
          return /^(Amministrazione|Moderazione)$/.test(tcGroup(u)) && !(W.isHiddenUser && W.isHiddenUser(u.nickname));
        });
        if (!staff.length) return;
        staff.sort(function (a, b) {
          return (tcGroup(a) === "Amministrazione" ? 0 : 1) - (tcGroup(b) === "Amministrazione" ? 0 : 1);
        });
        box.innerHTML = staff
          .map(function (u) {
            var n = String(u.nickname || "");
            return (
              '<a class="tc-mem" href="/?act=Profile&amp;MID=' +
              u.id +
              '"><span class="tc-pic">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">' : esc(n.charAt(0))) +
              '</span><span class="tc-mem-t"><b>' +
              esc(n) +
              "</b><small>" +
              esc(tcGroup(u).toLowerCase()) +
              "</small></span></a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* =====================================================================
   OLTRE LA FOSCHIA - i personaggi
   Piu' personaggi per account: ogni scheda approvata e' un personaggio, di chi
   ha aperto la discussione. Nei post di gioco si sceglie "Chi scrive?" e il post
   comincia con un codice [pg:NUMERO] (il numero della scheda): la skin lo nasconde
   e mostra quel personaggio. Il Baule (pannello a sinistra) raccoglie i tuoi
   personaggi, tutti quelli del Campo e le Costellazioni (le schede importanti).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    C = window.WG_CONFIG || {},
    LIMIT = C.pgLimit || 3,
    RE = /\[pg[:=](\d{3,12})\]/i,
    REG = /\s*\[pg[:=]\d{3,12}\]\s*/gi;
  var W = null;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function ls(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem(k) || "null");
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function me() {
    return W && W.myId ? String(W.myId() || "") : "";
  }
  function api(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = d.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  function NR() {
    return window.NR || {};
  }
  function vOf(c) {
    var n = NR();
    return (n.villageOf && n.villageOf(c)) || n.NONE || {};
  }
  function sub(c) {
    return window.olfSub ? window.olfSub(c, vOf(c)) : c.villaggio || "";
  }
  function crest(v, cls) {
    var n = NR();
    return v && v.name && n.crest ? n.crest(v, cls) : "";
  }

  /* ---------- l'indice: tutte le schede, approvate e in revisione ---------- */
  var idxP = null;
  function index(fresh) {
    if (idxP && !fresh) return idxP;
    var hit = ls("olf-pgx1");
    if (!fresh && hit && hit.t > Date.now() - 6e5 && hit.list) {
      idxP = Promise.resolve(shape(hit.list));
      return idxP;
    }
    var secs = C.sheetSections || [];
    idxP = Promise.all(
      secs.map(function (id, i) {
        return pages(id).then(function (threads) {
          return threads
            .map(function (x) {
              var inf = x.info || {},
                st = inf.start || {},
                ti = unHtml(x.title || "");
              if (!st.id || !ti) return null;
              if (/modello|regolamento|leggere|istruzioni|registro|come si/i.test(ti)) return null;
              return { t: String(x.id), mid: String(st.id), nick: st.name || "", title: ti, ok: i === 0 ? 1 : 0, fame: +inf.pinned === 1 ? 1 : 0 };
            })
            .filter(Boolean);
        });
      }),
    )
      .then(function (lists) {
        var seen = {},
          list = [];
        lists.forEach(function (l) {
          l.forEach(function (x) {
            if (seen[x.t]) return;
            seen[x.t] = 1;
            list.push(x);
          });
        });
        ls("olf-pgx1", { t: Date.now(), list: list });
        return shape(list);
      })
      .catch(function () {
        return shape([]);
      });
    return idxP;
  }
  function pages(fid) {
    return api("/api.php?f=" + fid)
      .then(function (j) {
        var n = Math.min(+((j.info || {}).pages || 1), 10),
          more = [];
        for (var p = 2; p <= n; p++) more.push(api("/api.php?f=" + fid + "&st=" + (p - 1) * 30).catch(function () {
          return {};
        }));
        return Promise.all(more).then(function (rest) {
          var all = (j.threads || []).slice();
          rest.forEach(function (r) {
            all = all.concat(r.threads || []);
          });
          return all;
        });
      })
      .catch(function () {
        return [];
      });
  }
  function shape(list) {
    var byT = {},
      byMid = {};
    list.sort(function (a, b) {
      return +a.t - +b.t;
    });
    list.forEach(function (x) {
      byT[x.t] = x;
      (byMid[x.mid] = byMid[x.mid] || []).push(x);
    });
    return { list: list, byT: byT, byMid: byMid };
  }

  /* ---------- una scheda: i campi letti dal primo messaggio ---------- */
  var shP = {};
  function sheet(x) {
    var t = String(x.t || x);
    if (shP[t]) return shP[t];
    var hit = ls("olf-pgs2:" + t);
    if (hit && hit.c && hit.at > Date.now() - 18e5) {
      shP[t] = Promise.resolve(dress(hit.c, x));
      return shP[t];
    }
    shP[t] = api("/api.php?t=" + t)
      .then(function (j) {
        var m = (j.messages || [])[0],
          c = {};
        if (m && W && W.readSheetDoc) {
          var doc = new DOMParser().parseFromString(
            '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
            "text/html",
          );
          c = W.readSheetDoc(doc) || {};
        }
        ls("olf-pgs2:" + t, { at: Date.now(), c: c });
        return dress(c, x);
      })
      .catch(function () {
        return dress({}, x);
      });
    return shP[t];
  }
  function dress(c, x) {
    var o = {};
    Object.keys(c || {}).forEach(function (k) {
      o[k] = c[k];
    });
    if (x && x.t) {
      o.t = x.t;
      o.mid = x.mid;
      o.nick = o.nick || x.nick;
      o.nome = o.nome || x.title;
      o.sheet = { href: "/?t=" + x.t, t: x.t, ok: x.ok, fame: x.fame, title: x.title };
    }
    return o;
  }
  function all() {
    return index().then(function (ix) {
      return Promise.all(
        ix.list
          .filter(function (x) {
            return x.ok;
          })
          .slice(0, 200)
          .map(sheet),
      );
    });
  }
  function mine() {
    var m = me();
    return index().then(function (ix) {
      return Promise.all((ix.byMid[m] || []).map(sheet));
    });
  }
  function current(list) {
    var t = ls("olf-pg-cur" + me()),
      ok = (list || []).filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
    for (var i = 0; i < ok.length; i++) if (ok[i].t === t) return ok[i];
    return ok[0] || null;
  }
  function setCurrent(t) {
    ls("olf-pg-cur" + me(), String(t));
    d.dispatchEvent(new CustomEvent("olf-pg", { detail: { t: String(t) } }));
  }

  /* ---------- il codice nei post: si legge, si toglie dal testo ---------- */
  function bodyCell(li) {
    var cells = qa("tr.center > td.right table.color td", li);
    return cells[cells.length - 1] || q("tr.center > td.right", li);
  }
  function stripPost(li) {
    if (li.hasAttribute("data-pgok")) return;
    li.setAttribute("data-pgok", "1");
    var cell = bodyCell(li);
    if (!cell) return;
    var tw = d.createTreeWalker(cell, 4, null),
      n,
      first = true,
      hits = [];
    while ((n = tw.nextNode())) if (n.nodeValue.indexOf("[pg") > -1 || n.nodeValue.indexOf("[PG") > -1) hits.push(n);
    hits.forEach(function (t) {
      var m = t.nodeValue.match(RE);
      if (m && first && !(t.parentNode.closest && t.parentNode.closest(".quote,blockquote,.code"))) {
        li.setAttribute("data-pg", m[1]);
        first = false;
      }
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+/, "");
      if (!t.nodeValue) {
        var nx = t.nextSibling;
        if (nx && nx.nodeName === "BR") nx.parentNode.removeChild(nx);
      }
    });
  }
  function scrub(root) {
    qa("li.post", root).forEach(stripPost);
    var tw = d.createTreeWalker(root || d.body, 4, {
        acceptNode: function (n) {
          if (n.nodeValue.indexOf("[pg") < 0 && n.nodeValue.indexOf("[PG") < 0) return 3;
          var p = n.parentNode;
          if (!p || /^(TEXTAREA|SCRIPT|STYLE|INPUT)$/.test(p.nodeName)) return 2;
          return 1;
        },
      }),
      n,
      hit = [];
    while ((n = tw.nextNode())) hit.push(n);
    hit.forEach(function (t) {
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+(?=\S)/, "");
    });
  }

  /* il personaggio di un post: il codice vale solo se la scheda e' di chi scrive */
  function charFor(li, mid, game) {
    stripPost(li);
    var t = li.getAttribute("data-pg");
    if (!t || !W) return W.getChar(mid);
    return index().then(function (ix) {
      var x = ix.byT[t];
      if (!x || String(x.mid) !== String(mid) || !x.ok) return W.getChar(mid);
      return Promise.all([W.getChar(mid).catch(function () {
        return {};
      }), sheet(x)]).then(function (r) {
        var acc = r[0] || {},
          c = {};
        Object.keys(r[1]).forEach(function (k) {
          c[k] = r[1][k];
        });
        c.mid = String(mid);
        c.nick = acc.nick || c.nick;
        c.ava = acc.ava || "";
        c.gruppo = acc.gruppo || "";
        c.msg = acc.msg || "";
        return c;
      });
    });
  }

  /* ---------- "Chi scrive?" nei moduli di risposta delle sezioni di gioco ---------- */
  function forms() {
    qa("form").forEach(function (f) {
      var ta = q('textarea[name="Post"]', f),
        act = q('input[name="act"]', f),
        fi = q('input[name="f"]', f);
      if (!ta || !act || act.value !== "Post" || f.getAttribute("data-pgf")) return;
      var fid = fi ? String(fi.value) : (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
      if ((C.turnSections || []).indexOf(fid) < 0) return;
      f.setAttribute("data-pgf", "1");
      picker(f, ta);
    });
  }
  function picker(f, ta) {
    var ti = q('input[name="t"]', f),
      tid = ti ? String(ti.value || "") : "",
      pre = null,
      m = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
    if (m) {
      pre = m[1];
      ta.value = ta.value.slice(m[0].length);
    }
    var box = d.createElement("div");
    box.className = "olf-chi is-loading";
    box.innerHTML = '<span class="olf-chi-k">Chi scrive?</span><div class="olf-chi-list"><i class="olf-chi-wait">Caricamento…</i></div>';
    var host = ta.closest(".wg-qr-box, .editor, td") || ta.parentNode;
    if (host === f || !f.contains(host)) host = ta;
    host.parentNode.insertBefore(box, host);
    var sel = null;
    mine().then(function (list) {
      var ok = list.filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
      box.classList.remove("is-loading");
      var L = q(".olf-chi-list", box);
      if (!ok.length) {
        L.innerHTML = '<p class="olf-chi-none">Non hai ancora un personaggio approvato: scriverai come giocatore. <a href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">Crea il tuo personaggio</a></p>';
        return;
      }
      var want = pre || ls("olf-pg-t:" + tid) || (current(list) || {}).t;
      if (!ok.some(function (c) {
          return c.t === want;
        }))
        want = ok[0].t;
      L.innerHTML = ok
        .map(function (c) {
          var v = vOf(c);
          return (
            '<button type="button" class="olf-chi-c" data-t="' +
            esc(c.t) +
            '" style="--vc:' +
            esc(v.c || "#d4a554") +
            '" aria-pressed="false"><span class="olf-chi-pic">' +
            (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") +
            '</span><span class="olf-chi-t"><b>' +
            esc(c.nome) +
            "</b><small>" +
            esc(sub(c)) +
            "</small></span></button>"
          );
        })
        .join("");
      function pick(t) {
        sel = t;
        qa(".olf-chi-c", box).forEach(function (b) {
          var on = b.getAttribute("data-t") === t;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-pressed", String(on));
        });
        var c = null;
        ok.forEach(function (x) {
          if (x.t === t) c = x;
        });
        if (c)
          qa(".al3-qr-as").forEach(function (el) {
            var b = q("b", el),
              im = q("img", el);
            if (b) b.textContent = c.nome;
            if (im && W.isUrl(c.ritratto)) im.src = c.ritratto;
          });
      }
      pick(want);
      L.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".olf-chi-c") : null;
        if (b) pick(b.getAttribute("data-t"));
      });
    });
    function stamp() {
      if (!sel) return;
      if (!/^\s*\[pg[:=]\d+\]/i.test(ta.value)) ta.value = "[pg:" + sel + "]\n" + ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
      if (tid) ls("olf-pg-t:" + tid, sel);
    }
    function unstamp() {
      var mm = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
      if (mm) ta.value = ta.value.slice(mm[0].length);
    }
    f.addEventListener("submit", stamp, true);
    qa('input[type="submit"], button[type="submit"], button:not([type])', f).forEach(function (b) {
      b.addEventListener("pointerdown", stamp, true);
      b.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") stamp();
      }, true);
    });
    ta.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") stamp();
    }, true);
    ta.addEventListener("focus", unstamp);
  }

  /* ---------- "Gioca come" nella barra in alto ---------- */
  function who() {
    if (!me() || q(".olf-who")) return;
    var acc = q(".wg-topbar li.av-m-account");
    if (!acc) return;
    var li = d.createElement("li");
    li.className = "menu olf-who";
    li.innerHTML = '<button type="button" class="olf-who-btn" aria-haspopup="true" aria-expanded="false"><span class="olf-who-pic"><i>✦</i></span><span class="olf-who-t"><small>Gioca come</small><b>…</b></span><i class="olf-who-car" aria-hidden="true"></i></button>';
    acc.parentNode.insertBefore(li, acc.nextSibling);
    var btn = q(".olf-who-btn", li),
      pop = null,
      LIST = [];
    function paint() {
      var c = current(LIST);
      if (!c) {
        q(".olf-who-t", li).innerHTML = "<small>Nessun personaggio</small><b>Crea il tuo personaggio</b>";
        q(".olf-who-pic", li).innerHTML = "<i>✦</i>";
        return;
      }
      var v = vOf(c);
      li.style.setProperty("--vc", v.c || "#d4a554");
      q(".olf-who-t", li).innerHTML = "<small>Gioca come</small><b>" + esc(c.nome) + "</b>";
      q(".olf-who-pic", li).innerHTML = W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>";
    }
    function close() {
      if (!pop) return;
      pop.parentNode && pop.parentNode.removeChild(pop);
      pop = null;
      btn.setAttribute("aria-expanded", "false");
    }
    function open() {
      close();
      var cur = current(LIST);
      pop = d.createElement("div");
      pop.className = "olf-who-pop";
      pop.setAttribute("role", "menu");
      var ok = LIST.filter(function (c) {
          return c.sheet && c.sheet.ok;
        }),
        pend = LIST.filter(function (c) {
          return !(c.sheet && c.sheet.ok);
        });
      pop.innerHTML =
        '<div class="olf-who-h">I tuoi personaggi <span>' +
        LIST.length +
        " di " +
        LIMIT +
        "</span></div>" +
        ok
          .map(function (c) {
            return (
              '<button type="button" role="menuitemradio" class="olf-who-i' +
              (cur && cur.t === c.t ? " is-on" : "") +
              '" data-t="' +
              esc(c.t) +
              '"><span class="olf-who-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span><span><b>" +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small></span></button>"
            );
          })
          .join("") +
        pend
          .map(function (c) {
            return '<a class="olf-who-i is-pend" href="/?t=' + esc(c.t) + '"><span class="olf-who-pic"><i>⌛</i></span><span><b>' + esc(c.nome) + "</b><small>Scheda in revisione</small></span></a>";
          })
          .join("") +
        '<div class="olf-who-f"><button type="button" class="olf-who-pf">Apri la Costellazione</button>' +
        (LIST.length < LIMIT ? '<a class="olf-who-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">+ Nuovo personaggio</a>' : "") +
        "</div>";
      li.appendChild(pop);
      btn.setAttribute("aria-expanded", "true");
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!LIST.length) {
        location.href = "/?f=" + ((C.sheetSections || [])[1] || "");
        return;
      }
      if (pop) close();
      else open();
    });
    li.addEventListener("click", function (e) {
      var i = e.target.closest ? e.target.closest("button.olf-who-i") : null;
      if (i) {
        setCurrent(i.getAttribute("data-t"));
        close();
      }
      if (e.target.closest && e.target.closest(".olf-who-pf")) {
        close();
        openPortfolio("mine");
      }
    });
    d.addEventListener("click", function (e) {
      if (pop && !li.contains(e.target)) close();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    d.addEventListener("olf-pg", paint);
    mine().then(function (list) {
      LIST = list;
      paint();
    });
  }

  /* ---------- il Portfolio: i tuoi personaggi, il Campo, le Costellazioni ---------- */
  function openPortfolio(pane) {
    var tab = q("#al-side-tab");
    if (!d.body.classList.contains("al-side-open") && tab) tab.click();
    if (pane) {
      var b = q('.olf-pf-tabs [data-p="' + pane + '"]');
      if (b) b.click();
    }
  }
  function portfolio(side, tab) {
    var body = q(".al-side-body", side);
    side.classList.add("olf-pf");
    var head = q(".al-side-head > span", side);
    if (head) head.textContent = "La Costellazione";
    side.setAttribute("aria-label", "La Costellazione");
    var tl = q(".al-tab-l", tab);
    if (tl) tl.textContent = "La Costellazione";
    body.innerHTML =
      '<div class="olf-pf-tabs" role="tablist"><button type="button" role="tab" data-p="mine" class="is-on" aria-selected="true">I miei</button><button type="button" role="tab" data-p="camp" aria-selected="false">Tutta la scuola</button></div>' +
      '<div class="olf-pf-pane" data-p="mine"><p class="al-muted">Caricamento…</p></div>' +
      '<div class="olf-pf-pane" data-p="camp" hidden><p class="al-muted">Caricamento…</p></div>';
    var filled = {};
    function show(p) {
      qa(".olf-pf-tabs button", body).forEach(function (b) {
        var on = b.getAttribute("data-p") === p;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", String(on));
      });
      qa(".olf-pf-pane", body).forEach(function (x) {
        x.hidden = x.getAttribute("data-p") !== p;
      });
      ls("olf-pf-p", p);
      if (!filled[p]) {
        filled[p] = 1;
        if (p === "mine") fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab);
        else fillCamp(q('.olf-pf-pane[data-p="camp"]', body));
      }
    }
    q(".olf-pf-tabs", body).addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-p]") : null;
      if (b) show(b.getAttribute("data-p"));
    });
    show(ls("olf-pf-p") === "camp" ? "camp" : "mine");
    if (!filled.mine) fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    d.addEventListener("olf-pg", function () {
      filled.mine = 0;
      if (!q('.olf-pf-pane[data-p="mine"]', body).hidden) show("mine");
      else fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    });
  }
  function pic(c, cls) {
    return '<span class="' + (cls || "olf-pp") + '">' + (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") + "</span>";
  }
  function fillMine(box, tab, quiet) {
    mine().then(function (list) {
      var cur = current(list);
      if (tab && cur) {
        var v = vOf(cur);
        tab.style.setProperty("--vc", v.c || "#d4a554");
        var k = q(".al-tab-k", tab);
        if (k) k.innerHTML = '<span class="olf-tab-pic">' + (W.isUrl(cur.ritratto) ? '<img src="' + esc(cur.ritratto) + '" alt="">' : esc(cur.nome.charAt(0))) + "</span>";
      }
      if (quiet && box.hidden) {
        box.setAttribute("data-wait", "1");
      }
      var newBtn =
        list.length < LIMIT
          ? '<a class="olf-pf-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '"><b>+ Crea un nuovo personaggio</b><small>' + list.length + " di " + LIMIT + " personaggi</small></a>"
          : '<p class="olf-pf-full">' + LIMIT + " personaggi su " + LIMIT + ": il tuo roster &egrave; al completo.</p>";
      if (!list.length) {
        box.innerHTML =
          '<div class="olf-pf-empty"><span class="olf-pf-empty-k">✦</span><b>Nessun personaggio, ancora</b><p>Ogni scheda approvata diventa un personaggio: il ritratto, la casa e le caratteristiche compariranno qui.</p></div>' +
          newBtn;
        return;
      }
      box.innerHTML =
        list
          .map(function (c) {
            var v = vOf(c),
              ok = c.sheet && c.sheet.ok,
              on = cur && cur.t === c.t;
            return (
              '<article class="olf-pc' +
              (on ? " is-cur" : "") +
              (ok ? "" : " is-pend") +
              '" style="--vc:' +
              esc(v.c || "#d4a554") +
              '"><a class="olf-pc-pic" href="/?t=' +
              esc(c.t) +
              '">' +
              pic(c, "olf-pc-img") +
              (v.name ? crest(v) : "") +
              (ok ? "" : '<em class="olf-pc-stamp">In revisione</em>') +
              '</a><div class="olf-pc-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small>" +
              (window.NR && NR().statTiles && ok ? NR().statTiles(c, true) : "") +
              '<div class="olf-pc-acts">' +
              (ok ? (on ? '<span class="olf-pc-on">In gioco</span>' : '<button type="button" class="olf-pc-use" data-t="' + esc(c.t) + '">Gioca come</button>') : "") +
              '<a href="/?t=' +
              esc(c.t) +
              '">Scheda</a></div></div></article>'
            );
          })
          .join("") + newBtn;
      box.onclick = function (e) {
        var b = e.target.closest ? e.target.closest(".olf-pc-use") : null;
        if (b) setCurrent(b.getAttribute("data-t"));
      };
    });
  }
  function fillCamp(box) {
    all().then(function (list) {
      list = list.filter(function (c) {
        return c.nome;
      });
      list.sort(function (a, b) {
        return String(a.nome).localeCompare(String(b.nome));
      });
      var fame = list.filter(function (c) {
        return c.sheet && c.sheet.fame;
      });
      var gods = {},
        kinds = {};
      list.forEach(function (c) {
        var v = vOf(c);
        if (v.name) gods[v.k || v.name] = v;
        if (c.regno) kinds[c.regno] = 1;
      });
      var godOpts = Object.keys(gods)
        .map(function (k) {
          return gods[k];
        })
        .sort(function (a, b) {
          return (a.n || 99) - (b.n || 99);
        });
      box.innerHTML =
        '<section class="olf-stars"><h3><span class="olf-stars-k">✦</span> Le stelle fisse</h3><p>I personaggi che Solaria non dimentica: lo staff li fissa nel cielo.</p>' +
        (fame.length
          ? '<div class="olf-stars-list">' +
            fame
              .map(function (c) {
                var v = vOf(c);
                return '<a class="olf-star" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#d4a554") + '">' + pic(c, "olf-star-pic") + "<b>" + esc(c.nome) + "</b><small>" + esc(sub(c)) + "</small></a>";
              })
              .join("") +
            "</div>"
          : '<p class="olf-stars-none">La pietra aspetta il suo primo nome.</p>') +
        "</section>" +
        '<div class="olf-pf-filters"><input type="search" class="olf-pf-q" placeholder="Cerca un nome o un giocatore" aria-label="Cerca un personaggio"><select class="olf-pf-g" aria-label="Schieramento"><option value="">Tutti gli schieramenti</option>' +
        godOpts
          .map(function (v) {
            return '<option value="' + esc(v.k || v.name) + '">' + esc((v.kanji ? v.kanji + " · " : "") + v.name) + "</option>";
          })
          .join("") +
        '</select><select class="olf-pf-s" aria-label="Ruolo"><option value="">Tutti i ruoli</option>' +
        Object.keys(kinds)
          .sort()
          .map(function (k) {
            return '<option value="' + esc(k) + '">' + esc(k) + "</option>";
          })
          .join("") +
        '</select></div><p class="olf-pf-count"><b>' +
        list.length +
        "</b> personaggi su Solaria</p>" +
        '<div class="olf-pf-grid">' +
        list
          .map(function (c) {
            var v = vOf(c);
            return (
              '<a class="olf-gt" href="/?t=' +
              esc(c.t) +
              '" data-g="' +
              esc(v.k || v.name || "") +
              '" data-s="' +
              esc(c.regno || "") +
              '" data-q="' +
              esc(String((c.nome || "") + " " + (c.nick || "") + " " + (v.name || "")).toLowerCase()) +
              '" style="--vc:' +
              esc(v.c || "#d4a554") +
              '">' +
              pic(c, "olf-gt-pic") +
              '<span class="olf-gt-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(window.olfSub ? window.olfSub(c, v) : v.name || "") +
              "</small>" +
              (c.nick ? "<em>" + esc(c.nick) + "</em>" : "") +
              "</span></a>"
            );
          })
          .join("") +
        "</div>";
      var Q = q(".olf-pf-q", box),
        G = q(".olf-pf-g", box),
        S = q(".olf-pf-s", box),
        N = q(".olf-pf-count b", box);
      function filter() {
        var s = Q.value.trim().toLowerCase(),
          g = G.value,
          k = S.value,
          n = 0;
        qa(".olf-gt", box).forEach(function (a) {
          var on = (!s || a.getAttribute("data-q").indexOf(s) > -1) && (!g || a.getAttribute("data-g") === g) && (!k || a.getAttribute("data-s") === k);
          a.hidden = !on;
          if (on) n++;
        });
        N.textContent = n;
      }
      Q.addEventListener("input", filter);
      G.addEventListener("change", filter);
      S.addEventListener("change", filter);
    });
  }

  /* ---------- fuori gioco: sotto il giocatore, i suoi personaggi ---------- */
  function playerRows() {
    qa(".al3-ac:not([data-pgr])").forEach(function (b) {
      b.setAttribute("data-pgr", "1");
      var li = b.closest("li.post"),
        m = li && (String(li.className).match(/(?:^|\s)m(\d+)(?:\s|$)/) || [])[1];
      if (!m) {
        var a = li && q(".nick a", li);
        m = a && (String(a.getAttribute("href") || "").match(/MID=(\d+)/i) || [])[1];
      }
      if (!m) return;
      index().then(function (ix) {
        var mine = (ix.byMid[m] || []).filter(function (x) {
          return x.ok;
        });
        if (!mine.length) return;
        Promise.all(mine.map(sheet)).then(function (cs) {
          var r = d.createElement("div");
          r.className = "olf-ac-pgs";
          r.innerHTML =
            "<small>I suoi personaggi</small><div>" +
            cs
              .map(function (c) {
                var v = vOf(c);
                return '<a href="/?t=' + esc(c.t) + '" title="' + esc(c.nome) + '" style="--vc:' + esc(v.c || "#d4a554") + '">' + pic(c, "olf-ac-pic") + "</a>";
              })
              .join("") +
            "</div>";
          b.appendChild(r);
        });
      });
    });
  }

  /* ---------- avvio ---------- */
  var mo = null,
    tm = 0;
  function watch() {
    if (mo || !window.MutationObserver) return;
    mo = new MutationObserver(function () {
      clearTimeout(tm);
      tm = setTimeout(function () {
        scrub(d.body);
        forms();
        playerRows();
      }, 250);
    });
    mo.observe(d.body, { childList: true, subtree: true });
  }
  window.OLF_PG = {
    index: index,
    sheet: sheet,
    all: all,
    mine: mine,
    current: current,
    setCurrent: setCurrent,
    charFor: charFor,
    portfolio: portfolio,
    open: openPortfolio,
    scrub: scrub,
    LIMIT: LIMIT,
  };
  (window.WG_PLUGINS = window.WG_PLUGINS || []).push(function (api) {
    W = api;
    try {
      scrub(d.body);
    } catch (e) {}
    (api.after = api.after || []).push(function () {
      forms();
      who();
      playerRows();
      watch();
    });
  });
})();
/* =====================================================================
   SOLARIA - i dettagli
   La notte stellata e il giorno solare (il pulsante con il sole e la luna), il cielo che si
   muove dietro le pagine, la volta celeste nella barra, le Effemeridi (data, Sole e Luna veri,
   le prossime lune piene e i prossimi solstizi), l'oroscopo del giorno, le Case con i punti,
   le icone nelle sezioni, chi c'e' sotto lo stesso cielo, le nuove stelle.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    B = d.body;
  if (!B || H.classList.contains("sol-on")) return;
  H.classList.add("sol-on");
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SL = window.SOL || {};
  var IC = window.SOL_IC || function () {
    return "";
  };
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function attrIs(x, k, v) {
    return String(x.getAttribute(k) || "").replace(/[­​]/g, "") === v;
  }
  function sym(s) {
    return s ? s.sym + "︎" : "";
  }
  function isDay() {
    return H.classList.contains("wg-light");
  }

  /* ---------- il sole e la luna: il tema chiaro sorge, quello scuro cala come la notte ---------- */
  var DIAL =
    '<svg class="so-dial" viewBox="0 0 40 40" aria-hidden="true"><g class="so-dial-r">' +
    '<g class="so-dial-sun"><circle cx="20" cy="8.5" r="4.2"/><path d="M20 1.2v1.6M20 14.2v1.6M12.7 8.5h1.6M25.7 8.5h1.6M14.8 3.3l1.1 1.1M24.1 12.6l1.1 1.1M14.8 13.7l1.1-1.1M24.1 4.4l1.1-1.1"/></g>' +
    '<g class="so-dial-moon"><path d="M23.2 27.3a5.6 5.6 0 1 1-6.2-6.6 4.4 4.4 0 0 0 6.2 6.6z"/></g></g>' +
    '<circle class="so-dial-o" cx="20" cy="20" r="18.5"/><path class="so-dial-h" d="M3 20h34"/></svg>';
  function themeNames() {
    qa(".wg-theme-btn, .al-theme button, .al-theme a").forEach(function (b) {
      var t = isDay() ? "Passa alla notte" : "Passa al giorno";
      b.setAttribute("title", t);
      b.setAttribute("aria-label", t);
      if (b.closest(".al-theme") && !b.querySelector(".so-dial")) b.innerHTML = DIAL;
    });
  }
  if ("MutationObserver" in window) new MutationObserver(themeNames).observe(H, { attributes: true, attributeFilter: ["class"] });
  function veil(toDay, x, y) {
    if (RM) return;
    var fx = d.createElement("div");
    fx.className = "so-fx " + (toDay ? "is-dawn" : "is-dusk");
    fx.style.setProperty("--x", x + "px");
    fx.style.setProperty("--y", y + "px");
    B.appendChild(fx);
    setTimeout(function () {
      if (fx.parentNode) fx.parentNode.removeChild(fx);
    }, 1500);
  }
  d.addEventListener(
    "click",
    function (e) {
      var b = e.target.closest ? e.target.closest(".al-theme button") : null;
      if (!b) return;
      var r = b.getBoundingClientRect();
      veil(!isDay(), r.left + r.width / 2, r.top + r.height / 2);
    },
    true,
  );

  /* ---------- la volta celeste nella barra: la ruota dello zodiaco gira attorno al sole ---------- */
  function vault() {
    return;
    var bar = q(".wg-topbar");
    if (!bar || q(".so-vault", bar)) return;
    var a = d.createElement("a");
    a.className = "so-vault";
    a.href = "/?sol=firmamento";
    a.setAttribute("aria-label", "Il Firmamento");
    a.setAttribute("data-av-tip", "Il Firmamento");
    var ring = "";
    (SL.SIGNS || []).forEach(function (s, i) {
      var an = (i * 30 - 90) * (Math.PI / 180);
      ring += '<text x="' + (40 * Math.cos(an)).toFixed(1) + '" y="' + (40 * Math.sin(an)).toFixed(1) + '" transform="rotate(' + i * 30 + " " + (40 * Math.cos(an)).toFixed(1) + " " + (40 * Math.sin(an)).toFixed(1) + ')">' + s.sym + "︎</text>";
    });
    a.innerHTML =
      '<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle class="v-halo" r="48"/><g class="v-ring"><circle r="46"/><circle r="34"/>' + ring + "</g>" +
      '<g class="v-sun"><circle r="13"/><path d="M0-25v6M0 19v6M-25 0h6M19 0h6M-17.7-17.7l4.2 4.2M13.5 13.5l4.2 4.2M-17.7 17.7l4.2-4.2M13.5-13.5l4.2-4.2"/></g>' +
      '<path class="v-moon" d="M7.5 6.8A10 10 0 1 1-4.6-10.6 7.8 7.8 0 0 0 7.5 6.8z"/></svg>';
    bar.appendChild(a);
  }

  /* ---------- il cielo dietro le pagine: stelle che respirano, qualche stella cadente; di giorno, pulviscolo d'oro ---------- */
  function sky() {
    return;
    if (q("canvas.so-skycv") || RM) return;
    var cv = d.createElement("canvas");
    cv.className = "so-skycv";
    cv.setAttribute("aria-hidden", "true");
    B.insertBefore(cv, B.firstChild);
    var ctx = cv.getContext("2d"),
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1),
      P = [],
      shoot = null,
      last = 0,
      vis = true;
    function size() {
      W = innerWidth;
      Hh = innerHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(Hh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      P = [];
      var n = Math.round((W * Hh) / 5200);
      for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * Hh, r: Math.random() * 1.15 + 0.2, o: Math.random() * 6.28, s: Math.random() * 0.9 + 0.3, v: Math.random() * 0.12 + 0.03 });
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, Hh);
      var day = isDay();
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        if (day) {
          p.y -= p.v;
          p.x += Math.sin(t * 0.0004 + p.o) * 0.15;
          if (p.y < -4) {
            p.y = Hh + 4;
            p.x = Math.random() * W;
          }
          if (i % 3) continue;
          ctx.globalAlpha = 0.18 + 0.22 * (0.5 + 0.5 * Math.sin(t * 0.001 * p.s + p.o));
          ctx.fillStyle = "#d9a441";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.6, 0, 6.283);
          ctx.fill();
        } else {
          var a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 0.0012 * p.s + p.o));
          ctx.globalAlpha = a * (p.r > 1 ? 0.95 : 0.6);
          ctx.fillStyle = p.r > 1.1 ? "#fff3d6" : "#cfd8ff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fill();
          if (p.r > 1.2) {
            ctx.globalAlpha = a * 0.25;
            ctx.fillRect(p.x - 3.5, p.y - 0.3, 7, 0.6);
            ctx.fillRect(p.x - 0.3, p.y - 3.5, 0.6, 7);
          }
        }
      }
      if (!day) {
        if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * W * 0.8 + W * 0.1, y: Math.random() * Hh * 0.35, l: 0, a: Math.PI * (0.15 + Math.random() * 0.12) };
        if (shoot) {
          shoot.l += 14;
          var x2 = shoot.x + Math.cos(shoot.a) * shoot.l,
            y2 = shoot.y + Math.sin(shoot.a) * shoot.l,
            g = ctx.createLinearGradient(shoot.x + Math.cos(shoot.a) * (shoot.l - 120), shoot.y + Math.sin(shoot.a) * (shoot.l - 120), x2, y2);
          g.addColorStop(0, "rgba(255,240,210,0)");
          g.addColorStop(1, "rgba(255,240,210,.9)");
          ctx.globalAlpha = Math.max(0, 1 - shoot.l / 520);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(shoot.x + Math.cos(shoot.a) * Math.max(0, shoot.l - 120), shoot.y + Math.sin(shoot.a) * Math.max(0, shoot.l - 120));
          ctx.lineTo(x2, y2);
          ctx.stroke();
          if (shoot.l > 520) shoot = null;
        }
      }
      ctx.globalAlpha = 1;
    }
    function loop(t) {
      if (vis && t - last > 40) {
        draw(t);
        last = t;
      }
      requestAnimationFrame(loop);
    }
    size();
    requestAnimationFrame(loop);
    addEventListener("resize", size);
    d.addEventListener("visibilitychange", function () {
      vis = !d.hidden;
    });
  }

  /* ---------- icone di linea ---------- */
  var ICO = {
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 0 1 0 7.5M18 14c2.5.8 4 3.4 4 7",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7",
    scroll: "M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2h4M11 9h5M11 13h5",
    seal: "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM9 14l-2 7 5-3 5 3-2-7",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    sparkle: "M12 1c.9 6 5 10.1 11 11-6 .9-10.1 5-11 11-.9-6-5-10.1-11-11 6-.9 10.1-5 11-11z",
    hourglass: "M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9",
    orbit: "M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 12c0-2.5 4-4.5 9-4.5s9 2 9 4.5-4 4.5-9 4.5-9-2-9-4.5z",
    crown: "M4 17.5 3 7.5l5 4 4-7 4 7 5-4-1 10zM4 20.5h16",
    feather: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    arrow: "M5 12h14M13 6l6 6-6 6",
  };
  function ico(n) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICO[n] || ICO.sparkle) + '"/></svg>';
  }
  window.SOL_ICO = ico;
  function icons(root) {
    qa(".so-i[data-ico]", root).forEach(function (s) {
      if (s.firstChild) return;
      s.innerHTML = ico(s.getAttribute("data-ico"));
    });
  }

  /* ---------- la Luna disegnata: la parte illuminata segue la fase vera ---------- */
  function moonSvg(ph, cls) {
    var k = ph.illum,
      w = ph.waxing,
      r = 20,
      x = Math.abs(1 - 2 * k) * r,
      sweepOuter = w ? 1 : 0,
      sweepInner = k < 0.5 ? (w ? 0 : 1) : w ? 1 : 0;
    var path = "M0 " + -r + " A" + r + " " + r + " 0 0 " + sweepOuter + " 0 " + r + " A" + x.toFixed(2) + " " + r + " 0 0 " + sweepInner + " 0 " + -r + "Z";
    return '<svg class="so-moon' + (cls ? " " + cls : "") + '" viewBox="-24 -24 48 48" aria-hidden="true"><circle class="m-d" r="20"/><path class="m-l" d="' + path + '"/><circle class="m-o" r="20"/></svg>';
  }
  window.SOL_MOON = moonSvg;

  /* ---------- le Effemeridi: oggi, il Sole e la Luna veri, i conti alla rovescia ---------- */
  var MESI = SL.MESI || [],
    GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function fmt(dt) {
    return dt.getDate() + " " + MESI[dt.getMonth()];
  }
  function inDays(n) {
    return n <= 0 ? "<b>oggi</b>" : n === 1 ? "<b>domani</b>" : "tra <b>" + n + "</b> giorni";
  }
  function ephemeris() {
    var box = q("[data-sol-eph]");
    if (!box || box.getAttribute("data-on") || !SL.term) return;
    box.setAttribute("data-on", "1");
    var now = new Date(),
      t = now.getTime(),
      ph = SL.moonPhase(t),
      ss = SL.sunSign(t),
      ms = SL.moonSign(t),
      full = SL.nextFull(t),
      turn = SL.nextTurn(now),
      tm = SL.term(now);
    var put = function (k, v) {
      qa("[data-eph]", box).forEach(function (x) {
        if (attrIs(x, "data-eph", k)) x.innerHTML = v;
      });
    };
    put("wd", GIORNI[now.getDay()]);
    put("d", now.getDate());
    put("m", MESI[now.getMonth()]);
    put("y", now.getFullYear());
    put("term", esc(tm[0]));
    put("note", esc(tm[1]));
    put("sun", '<i class="so-g">' + sym(ss) + "</i><span><small>Sole in</small><b>" + esc(ss.n) + "</b></span>");
    put("moon", moonSvg(ph, "is-sm") + "<span><small>" + esc(ph.n) + "</small><b>Luna in " + esc(ms.n) + "</b></span>");
    var fd = Math.ceil((full - now) / 864e5),
      td = Math.ceil((turn.t - now) / 864e5);
    put("full", ph.k === "piena" ? "<b>stanotte</b>" : inDays(fd) + " <small>(" + fmt(full) + ")</small>");
    put("turn", inDays(td) + " <small>(" + fmt(turn.t) + ")</small>");
    put("turnn", esc(turn.n));
    var ni = SL.daysTo(now, 5, 20);
    put("nebula", inDays(ni));
    if (ph.k === "piena") box.classList.add("is-full");
  }
  function stamps() {
    var now = new Date();
    qa("[data-sol-ic]").forEach(function (x) {
      if (x.getAttribute("data-on")) return;
      x.setAttribute("data-on", "1");
      x.textContent = attrIs(x, "data-sol-ic", "y") ? String(now.getFullYear()) : now.getDate() + " " + MESI[now.getMonth()] + " " + now.getFullYear();
    });
  }

  /* ---------- l'oroscopo del giorno: l'Osservatorio lo calcola per tutti e dodici i segni ---------- */
  function stars5(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= n ? "on" : "") + '">✦</i>';
    return s;
  }
  function horoTicker() {
    var box = q("[data-sol-horo]");
    if (!box || box.getAttribute("data-on") || !SL.horoscope) return;
    box.setAttribute("data-on", "1");
    var now = new Date(),
      cur = SL.SIGNS.indexOf(SL.sunSign(now.getTime()));
    var tabs = SL.SIGNS.map(function (s, i) {
      return '<button type="button" data-i="' + i + '" title="' + esc(s.n) + '" style="--ec:' + SL.EL[s.el].c + '">' + sym(s) + "</button>";
    }).join("");
    box.innerHTML = '<div class="so-horo-tabs" role="tablist">' + tabs + '</div><div class="so-horo-card" aria-live="polite"></div>';
    var card = q(".so-horo-card", box),
      timer = 0;
    function show(i) {
      var s = SL.SIGNS[i],
        h = SL.horoscope(s, now),
        e = SL.EL[s.el];
      qa(".so-horo-tabs button", box).forEach(function (b) {
        b.setAttribute("aria-selected", String(+b.getAttribute("data-i") === i));
      });
      card.style.setProperty("--ec", e.c);
      card.innerHTML =
        '<div class="so-horo-sg"><span class="so-horo-g">' + sym(s) + "</span><b>" + esc(s.n) + "</b><small>" + esc(e.n) + " &middot; " + esc(s.ruler) + "</small></div>" +
        '<p class="so-horo-t">' + esc(h.text) + "</p>" +
        '<dl class="so-horo-m"><div><dt>Fortuna</dt><dd>' + stars5(h.luck) + "</dd></div><div><dt>Amore</dt><dd>" + stars5(h.love) + "</dd></div><div><dt>Potere</dt><dd>" + stars5(h.power) + "</dd></div></dl>" +
        '<p class="so-horo-f"><span><b>Favore</b>' + esc(h.good.n) + "</span><span><b>Avversa</b>" + esc(h.bad.n) + '</span><span><b>Colore</b>' + esc(h.color) + "</span><span><b>Numero</b>" + h.num + "</span></p>";
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]");
      if (!b) return;
      clearInterval(timer);
      show(+b.getAttribute("data-i"));
    });
    show(cur < 0 ? 0 : cur);
    var i = cur;
    if (!RM)
      timer = setInterval(function () {
        if (d.hidden) return;
        i = (i + 1) % 12;
        show(i);
      }, 9000);
  }

  /* =====================================================================
     HOMEPAGE
     ===================================================================== */
  var castP = null;
  function cast() {
    if (castP) return castP;
    if (window.OLF_PG) {
      castP = window.OLF_PG.all()
        .then(function (l) {
          return (l || []).filter(function (c) {
            return c && c.nome;
          });
        })
        .catch(function () {
          return [];
        });
      return castP;
    }
    return Promise.resolve([]);
  }

  /* ---------- la ruota del cielo nella testata: anelli, gradi, i dodici segni, costellazioni ---------- */
  function heroWheel() {
    var box = q("[data-sol-wheel]");
    if (!box || box.getAttribute("data-on") || !SL.SIGNS) return;
    box.setAttribute("data-on", "1");
    var h = '<svg viewBox="-500 -500 1000 1000" aria-hidden="true"><g class="hw-rot">',
      R = 470;
    h += '<circle class="hw-o" r="' + R + '"/><circle class="hw-o" r="' + (R - 60) + '"/><circle class="hw-o is-f" r="' + (R - 64) + '"/><circle class="hw-o is-f" r="300"/><circle class="hw-o is-d" r="220"/>';
    for (var g = 0; g < 360; g += 2) {
      var a = (g * Math.PI) / 180,
        l = g % 30 === 0 ? 60 : g % 10 === 0 ? 16 : 8;
      h += '<line class="hw-t' + (g % 30 === 0 ? " is-big" : "") + '" x1="' + (R * Math.cos(a)).toFixed(1) + '" y1="' + (R * Math.sin(a)).toFixed(1) + '" x2="' + ((R - l) * Math.cos(a)).toFixed(1) + '" y2="' + ((R - l) * Math.sin(a)).toFixed(1) + '"/>';
    }
    SL.SIGNS.forEach(function (s, i) {
      var a = ((i * 30 + 15 - 90) * Math.PI) / 180,
        x = (R - 30) * Math.cos(a),
        y = (R - 30) * Math.sin(a);
      h += '<text class="hw-g" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" transform="rotate(' + (i * 30 + 15) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')" style="--ec:' + SL.EL[s.el].c + '">' + sym(s) + "</text>";
    });
    var seed = 11;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (var k = 0; k < 12; k++) {
      var base = ((k * 30 + 15 - 90) * Math.PI) / 180,
        pts = [];
      for (var j = 0; j < 6; j++) {
        var rr = 250 + rnd() * 140,
          aa = base + (rnd() - 0.5) * 0.42;
        pts.push([rr * Math.cos(aa), rr * Math.sin(aa)]);
      }
      h += '<polyline class="hw-cl" points="' + pts.map(function (p) {
        return p[0].toFixed(1) + "," + p[1].toFixed(1);
      }).join(" ") + '"/>';
      pts.forEach(function (p, n) {
        h += '<circle class="hw-st" style="--d:' + (rnd() * 4).toFixed(2) + 's" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (1.6 + rnd() * 2.6).toFixed(1) + '"/>';
      });
    }
    h += "</g></svg>";
    box.innerHTML = h;
  }

  /* ---------- le Quattro Case: carte dei tarocchi, i punti della Coppa e quanti studenti ---------- */
  function cup() {
    var box = q("[data-sol-cup]");
    if (!box || box.getAttribute("data-on") || !SL.HOUSES) return;
    box.setAttribute("data-on", "1");
    var pts = {};
    String(box.getAttribute("data-sol-cup") || "")
      .split(/[,;]/)
      .forEach(function (p) {
        var m = p.match(/([a-z]+)\s*:\s*(-?\d+)/i);
        if (m) pts[m[1].toLowerCase()] = +m[2];
      });
    var max = Math.max.apply(null, SL.HOUSES.map(function (h) {
      return pts[h.k] || 0;
    }).concat([1]));
    var SEC = (window.WG_CONFIG && window.WG_CONFIG.sections) || {};
    box.innerHTML = SL.HOUSES.map(function (h, i) {
      var e = SL.EL[h.el],
        p = pts[h.k] || 0,
        im = (SEC["f" + h.f] || {}).img || "";
      return (
        '<a class="so-house" href="/?f=' + h.f + '" data-k="' + h.k + '" style="--hc:' + h.c + ";--hrgb:" + h.rgb + ";--i:" + i + (im ? ";--img:url(" + esc(im) + ")" : "") + '">' +
        '<span class="so-house-ph" aria-hidden="true"></span>' +
        '<span class="so-house-n"><small>' + esc(e.n) + " &middot; Casa " + ["I", "II", "III", "IV"][i] + "</small><b>" + esc(h.n.replace("Casa ", "")) + "</b></span>" +
        '<span class="so-house-m">' + esc(h.motto) + "</span>" +
        '<span class="so-house-pts"><b>' + p + "</b><small>punti</small><i style=\"--w:" + ((p / max) * 100).toFixed(0) + '%"></i></span>' +
        '<span class="so-house-stu"><b data-sol-hn="' + h.k + '">0</b> studenti</span>' +
        "</a>"
      );
    }).join("");
    cast().then(function (list) {
      var n = {};
      list.forEach(function (c) {
        var v = window.NR && window.NR.villageOf ? window.NR.villageOf(c) : null;
        if (v && v.n <= 4) n[v.k] = (n[v.k] || 0) + 1;
      });
      qa("[data-sol-hn]", box).forEach(function (b) {
        b.textContent = n[b.getAttribute("data-sol-hn")] || 0;
      });
      var tot = q("[data-sol-pg]");
      if (tot) tot.textContent = list.length;
    });
  }

  /* ---------- sotto lo stesso cielo: chi e' presente adesso ---------- */
  function online() {
    var box = q("[data-sol-online]");
    if (!box || box.getAttribute("data-on")) return;
    var us = qa(".stats ol.users > li > a, .stats .users a[href*='MID=']");
    var seen = {},
      list = [];
    us.forEach(function (a, i) {
      var n = (a.textContent || "").trim();
      if (!n || seen[n] || /snapshot|bot\b/i.test(n)) return;
      seen[n] = 1;
      list.push('<li style="--i:' + (i % 8) + '"><a href="' + esc(a.getAttribute("href")) + '"><i aria-hidden="true">✦</i><b>' + esc(n) + "</b></a></li>");
    });
    var g = q(".stats .online_guests"),
      gn = g ? +((g.textContent || "").match(/\d+/) || [0])[0] : 0;
    if (gn) list.push('<li class="is-none">e ' + gn + (gn === 1 ? " stella senza nome" : " stelle senza nome") + "</li>");
    if (!list.length && !q(".stats")) return;
    box.setAttribute("data-on", "1");
    box.innerHTML = list.length ? list.join("") : '<li class="is-none">Il cielo è vuoto, per ora. Accendi la prima stella.</li>';
  }

  /* ---------- le nuove stelle: le ultime schede ---------- */
  function arrivals() {
    var box = q(".so-new-row");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    cast().then(function (list) {
      var last = list
        .filter(function (c) {
          return c.ritratto;
        })
        .sort(function (a, b) {
          return +((b.sheet && b.sheet.t) || 0) - +((a.sheet && a.sheet.t) || 0);
        })
        .slice(0, 6);
      if (!last.length) return;
      box.innerHTML = last
        .map(function (c) {
          var v = (window.NR && window.NR.villageOf(c)) || (window.NR && window.NR.NONE) || {},
            sg = window.solSign ? window.solSign(c) : null;
          return (
            '<a class="so-new" href="' + esc((c.sheet && c.sheet.href) || "/?act=Profile&MID=" + c.mid) + '" style="--vc:' + esc(v.c || "#D9B46A") + '" title="' + esc(c.nome) + '">' +
            '<span class="so-new-f"><img src="' + esc(c.ritratto) + '" alt="Ritratto di ' + esc(c.nome) + '" loading="lazy">' + (sg ? "<em>" + sym(sg) + "</em>" : "") + "</span>" +
            '<span class="so-new-p"><b>' + esc(c.nome) + "</b><small>" + esc(window.olfSub ? window.olfSub(c, v) : v.name || "") + "</small></span></a>"
          );
        })
        .join("");
    });
  }

  /* ---------- le sezioni: la fotografia la mette il motore; qui l'etichetta delle Case e la foto grande in testata ---------- */
  function big(u, w) {
    return String(u || "").replace(/([?&]w=)\d+/, "$1" + w);
  }
  function cards() {
    var S = (window.WG_CONFIG && window.WG_CONFIG.sections) || {};
    qa("li.wg-card").forEach(function (li) {
      var cfg = S[li.id] || {};
      if (cfg.kick && !q(".so-card-k", li)) {
        var top = q(".wg-card-top", li);
        if (top) top.insertAdjacentHTML("afterbegin", '<p class="so-card-k">' + esc(cfg.kick) + "</p>");
      }
      if (cfg.img && li.id === "f65123499" && !li.getAttribute("data-big")) {
        li.setAttribute("data-big", "1");
        li.style.setProperty("--img", 'url("' + big(cfg.img, 1400) + '")');
      }
    });
    var head = q(".wg-sec-head");
    if (head && !head.getAttribute("data-big")) {
      var f = (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
      var cfg = S["f" + f];
      if (!cfg && B.id === "topic") {
        qa("ul.nav a").forEach(function (a) {
          var m = (a.getAttribute("href") || "").match(/[?&]f=([0-9]+)/);
          if (m && S["f" + m[1]]) cfg = S["f" + m[1]];
        });
      }
      if (cfg && cfg.img) {
        head.setAttribute("data-big", "1");
        head.classList.add("has-img");
        head.style.setProperty("--img", 'url("' + big(cfg.img, 2000) + '")');
      }
    }
  }

  /* ---------- l'ora a Tucana, al centro della barra ---------- */
  function clock() {
    var bar = q(".wg-topbar");
    if (!bar || q(".so-clock", bar)) return;
    var c = d.createElement("div");
    c.className = "so-clock";
    c.setAttribute("aria-hidden", "true");
    bar.appendChild(c);
    function tick() {
      var n = new Date(),
        ph = SL.moonPhase ? SL.moonPhase(n.getTime()) : null;
      c.innerHTML = "<span>Tucana</span><i></i><b>" + ("0" + n.getHours()).slice(-2) + ":" + ("0" + n.getMinutes()).slice(-2) + "</b><i></i><span>" + GIORNI[n.getDay()].slice(0, 3) + " " + n.getDate() + " " + (MESI[n.getMonth()] || "").slice(0, 3) + "</span>" + (ph ? "<i></i><span>" + esc(ph.n) + "</span>" : "");
    }
    tick();
    setInterval(tick, 20000);
  }

  /* nelle discussioni di gioco il testo diventa racconto */
  function gameTopic() {
    if (B.id !== "topic") return;
    var m = String(B.className).match(/(^|\s)f(\d+)(\s|$)/),
      ids = (window.WG_CONFIG && window.WG_CONFIG.turnSections) || [];
    if (m && ids.indexOf(m[2]) >= 0) H.classList.add("ex-game-topic");
  }
  /* in fondo a ogni pagina: una frase diversa a ogni visita */
  var FRASI = [
    "A Solaria il potere non si chiede: si dimostra.",
    "Tucana non dorme. Ascolta.",
    "Le stelle non obbligano. Inclinano.",
    "Al Palazzo ogni sorriso è una mossa.",
    "Il regno accanto al nostro ha le stesse strade. E altre regole.",
    "Ad Alestria la luna piena ha i denti.",
    "Nessuno ti dirà chi comanda davvero. Guarda chi si alza per ultimo.",
  ]
  function foot() {
    var q0 = q(".so-foot q");
    if (!q0 || q0.getAttribute("data-on")) return;
    q0.setAttribute("data-on", "1");
    q0.textContent = FRASI[Math.floor(Math.random() * FRASI.length)];
  }

  /* ---------- Prestavolti: la galleria dei volti si compone da sola dalle schede ---------- */
  function prestavolti() {
    if (B.id !== "forum" || !/[?&]f=65115755(&|$)/.test(location.search) || q(".ex-pv")) return;
    var host = q(".forum") || q(".mainbg");
    if (!host || !window.OLF_PG) return;
    var box = d.createElement("section");
    box.className = "ex-pv";
    box.innerHTML =
      '<header class="ex-pv-h"><span class="ex-pv-k">Il registro dei volti</span><h2>Volti gi&agrave; reclamati</h2><p>Si aggiorna da sola con le schede: il volto di ogni personaggio, approvato o in revisione.</p></header><div class="ex-pv-grid"><p class="ex-pv-wait">Le stelle si allineano&hellip;</p></div>';
    host.parentNode.insertBefore(box, host);
    window.OLF_PG.index()
      .then(function (ix) {
        return Promise.all(ix.list.map(window.OLF_PG.sheet));
      })
      .then(function (list) {
        var g = q(".ex-pv-grid", box);
        list = list.filter(function (c) {
          return c && c.nome;
        });
        list.sort(function (a, b) {
          return String(a.pv || a.nome).localeCompare(String(b.pv || b.nome));
        });
        if (!list.length) {
          g.innerHTML = '<p class="ex-pv-wait">Nessun volto reclamato, per ora: il primo &egrave; tuo.</p>';
          return;
        }
        g.innerHTML = list
          .map(function (c) {
            var v = (window.NR && window.NR.villageOf && window.NR.villageOf(c)) || {};
            return (
              '<a class="ex-pv-i' + (c.sheet && c.sheet.ok ? "" : " is-pend") + '" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#D9B46A") + '"><span class="ex-pv-pic">' +
              (/^https?:/.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span>" + (c.pv ? "<b>" + esc(c.pv) + "</b><small>" + esc(c.nome) : "<b>" + esc(c.nome) + "</b><small>volto da indicare") + (c.nick ? " · " + esc(c.nick) : "") + "</small>" +
              (c.sheet && c.sheet.ok ? "" : "<em>in revisione</em>") + "</a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }

  function decorate() {
    gameTopic();
    themeNames();
    clock();
    foot();
    stamps();
    cards();
  }
  function home() {
    prestavolti();
    if (B.id !== "board") return;
    icons();
    ephemeris();
    horoTicker();
    online();
  }

  /* ---------- avvio: subito, poi quando il motore ha costruito la pagina ---------- */
  function all() {
    try {
      decorate();
    } catch (e) {}
    try {
      home();
    } catch (e) {}
  }
  all();
  try {
    sky();
  } catch (e) {}
  function run(W) {
    W.after = W.after || [];
    W.after.push(all);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  var tm = 0,
    until = Date.now() + 20000;
  if ("MutationObserver" in window)
    new MutationObserver(function () {
      if (Date.now() > until) return;
      clearTimeout(tm);
      tm = setTimeout(decorate, 180);
    }).observe(B, { childList: true, subtree: true });
  setTimeout(all, 1200);
  setTimeout(all, 3500);
})();

/* =====================================================================
   SOLARIA - il Firmamento (/?sol=firmamento)
   La pagina dell'Osservatorio: il cielo di oggi (Sole e Luna veri), la ruota dei dodici
   segni, la scheda di ogni costellazione con l'oroscopo del giorno, i quattro Domini,
   "trova il tuo segno", il Legame delle stelle tra due segni e la luna dei prossimi 30 giorni.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    B = d.body;
  if (!B || !/[?&]sol=firmamento(&|$)/.test(location.search)) return;
  var SL = window.SOL,
    IC = window.SOL_IC || function () {
      return "";
    };
  if (!SL) return;
  d.documentElement.classList.add("so-firm-page");
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sym(s) {
    return s ? s.sym + "︎" : "";
  }
  function elg(k) {
    return window.SOL_ELG ? window.SOL_ELG(k) : "";
  }
  var MESI = SL.MESI,
    now = new Date(),
    T = now.getTime();
  function dm(a) {
    return a[1] + " " + MESI[a[0] - 1];
  }
  function stars5(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= n ? "on" : "") + '">✦</i>';
    return s;
  }
  function moon(ph, cls) {
    return window.SOL_MOON ? window.SOL_MOON(ph, cls) : "";
  }
  document.title = "Il Firmamento · Solaria";

  /* ---------- la ruota: dodici spicchi colorati per Elemento, il Sole e la Luna nella posizione vera ---------- */
  function wheel() {
    var R = 300,
      r1 = 214,
      r2 = 262,
      sl = SL.sunLon(T),
      ml = SL.moonLon(T),
      h = '<svg class="fi-wheel" viewBox="-320 -320 640 640" aria-hidden="true"><defs><radialGradient id="fiCore"><stop offset="0" stop-color="var(--fi-core1)"/><stop offset="1" stop-color="var(--fi-core2)"/></radialGradient></defs>';
    h += '<g class="fi-w-rot">';
    h += '<circle class="fi-w-o" r="' + R + '"/><circle class="fi-w-o2" r="' + (R - 10) + '"/>';
    /* gradi */
    for (var g = 0; g < 360; g += 5) {
      var a = (-g + 180) * (Math.PI / 180),
        l = g % 30 === 0 ? 14 : g % 10 === 0 ? 9 : 5;
      h += '<line class="fi-w-t" x1="' + (R * Math.cos(a)).toFixed(1) + '" y1="' + (R * Math.sin(a)).toFixed(1) + '" x2="' + ((R - l) * Math.cos(a)).toFixed(1) + '" y2="' + ((R - l) * Math.sin(a)).toFixed(1) + '"/>';
    }
    SL.SIGNS.forEach(function (s, i) {
      /* l'Ariete comincia a sinistra (0 gradi a est sull'orizzonte), i segni girano in senso antiorario */
      var a0 = (180 - i * 30) * (Math.PI / 180),
        a1 = (180 - (i + 1) * 30) * (Math.PI / 180),
        am = (180 - i * 30 - 15) * (Math.PI / 180),
        e = SL.EL[s.el];
      var p =
        "M" + (r1 * Math.cos(a0)).toFixed(1) + " " + (r1 * Math.sin(a0) * -1).toFixed(1) +
        " L" + (r2 * Math.cos(a0)).toFixed(1) + " " + (r2 * Math.sin(a0) * -1).toFixed(1) +
        " A" + r2 + " " + r2 + " 0 0 1 " + (r2 * Math.cos(a1)).toFixed(1) + " " + (r2 * Math.sin(a1) * -1).toFixed(1) +
        " L" + (r1 * Math.cos(a1)).toFixed(1) + " " + (r1 * Math.sin(a1) * -1).toFixed(1) +
        " A" + r1 + " " + r1 + " 0 0 0 " + (r1 * Math.cos(a0)).toFixed(1) + " " + (r1 * Math.sin(a0) * -1).toFixed(1) + "Z";
      var tx = (238 * Math.cos(am)).toFixed(1),
        ty = (238 * Math.sin(am) * -1).toFixed(1);
      h += '<g class="fi-w-s" data-i="' + i + '" style="--ec:' + e.c + '"><path d="' + p + '"/><text x="' + tx + '" y="' + ty + '">' + sym(s) + "</text></g>";
    });
    h += '<circle class="fi-w-i" r="' + r1 + '"/><circle class="fi-w-c" r="196" fill="url(#fiCore)"/>';
    /* le costellazioni stilizzate: punti e linee casuali ma fissi */
    var seed = 7;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (var k = 0; k < 12; k++) {
      var base = (180 - k * 30 - 15) * (Math.PI / 180),
        pts = [];
      for (var j = 0; j < 5; j++) {
        var rr = 120 + rnd() * 60,
          aa = base + (rnd() - 0.5) * 0.4;
        pts.push([rr * Math.cos(aa), -rr * Math.sin(aa)]);
      }
      h += '<polyline class="fi-w-cl" points="' + pts.map(function (p) {
        return p[0].toFixed(1) + "," + p[1].toFixed(1);
      }).join(" ") + '"/>';
      pts.forEach(function (p) {
        h += '<circle class="fi-w-st" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (1 + rnd() * 1.6).toFixed(1) + '"/>';
      });
    }
    /* il Sole e la Luna */
    var sa = (180 - sl) * (Math.PI / 180),
      ma = (180 - ml) * (Math.PI / 180);
    h += '<g class="fi-w-sun" transform="translate(' + (280 * Math.cos(sa)).toFixed(1) + " " + (-280 * Math.sin(sa)).toFixed(1) + ')"><circle r="11"/><path d="M0-19v5M0 14v5M-19 0h5M14 0h5"/></g>';
    h += '<g class="fi-w-mo" transform="translate(' + (280 * Math.cos(ma)).toFixed(1) + " " + (-280 * Math.sin(ma)).toFixed(1) + ')"><circle r="8"/></g>';
    h += "</g></svg>";
    return h;
  }

  /* ---------- la scheda di un segno ---------- */
  function detail(i) {
    var s = SL.SIGNS[i],
      e = SL.EL[s.el],
      ho = SL.HOUSES.filter(function (x) {
        return x.el === s.el;
      })[0],
      hz = SL.horoscope(s, now),
      mates = SL.SIGNS.filter(function (x) {
        return x.el === s.el && x !== s;
      });
    return (
      '<article class="fi-det" style="--ec:' + e.c + '">' +
      '<div class="fi-det-ic">' + s.ic.map(function (k, j) {
        return '<span style="--j:' + j + '"><img src="' + esc(IC(k)) + '" alt=""></span>';
      }).join("") + "</div>" +
      '<header><span class="fi-det-g">' + sym(s) + '</span><div><p class="fi-k">' + esc(dm(s.from)) + " &ndash; " + esc(dm(s.to)) + "</p><h2>" + esc(s.n) + "</h2>" +
      '<p class="fi-det-tags"><span>' + elg(s.el) + esc(e.n) + "</span><span>" + esc(s.mode) + "</span><span>" + esc(s.ruler) + "</span></p></div></header>" +
      '<p class="fi-det-kw">' + esc(s.kw) + "</p>" +
      '<div class="fi-det-lo"><p><b>Luce</b>' + esc(s.light) + "</p><p><b>Ombra</b>" + esc(s.shadow) + "</p></div>" +
      '<p class="fi-det-sol"><b>A Solaria</b>' + esc(s.sol) + "</p>" +
      '<p class="fi-det-fam"><b>Fratelli di Elemento</b>' + mates.map(function (m) {
        return '<a href="#fi-s-' + SL.SIGNS.indexOf(m) + '" data-go="' + SL.SIGNS.indexOf(m) + '">' + sym(m) + " " + esc(m.n) + "</a>";
      }).join("") + (ho ? '<a class="is-house" href="/?f=' + ho.f + '">' + esc(ho.n) + "</a>" : "") + "</p>" +
      '<section class="fi-det-h"><p class="fi-k">L’oroscopo di oggi &middot; ' + now.getDate() + " " + MESI[now.getMonth()] + "</p>" +
      "<blockquote>" + esc(hz.text) + "</blockquote>" +
      '<dl><div><dt>Fortuna</dt><dd>' + stars5(hz.luck) + "</dd></div><div><dt>Amore</dt><dd>" + stars5(hz.love) + "</dd></div><div><dt>Potere</dt><dd>" + stars5(hz.power) + "</dd></div></dl>" +
      '<p class="fi-det-fav"><span class="is-good"><b>Stella favorevole</b>' + esc(hz.good.n) + '<small>+1 dado, una volta oggi</small></span><span class="is-bad"><b>Stella avversa</b>' + esc(hz.bad.n) + "<small>la prima volta oggi: posizione peggiore</small></span></p>" +
      '<p class="fi-det-misc"><span>Colore <b>' + esc(hz.color) + "</b></span><span>Numero <b>" + hz.num + "</b></span><span>Incontro <b>" + sym(hz.match) + " " + esc(hz.match.n) + "</b></span></p></section>" +
      "</article>"
    );
  }

  /* ---------- la luna dei prossimi trenta giorni ---------- */
  function lunar() {
    var h = "",
      DN = ["D", "L", "M", "M", "G", "V", "S"];
    for (var i = 0; i < 30; i++) {
      var t = T + i * 864e5,
        dt = new Date(t),
        ph = SL.moonPhase(t);
      h += '<li class="' + (ph.k === "piena" ? "is-full" : ph.k === "nuova" ? "is-new" : "") + (i === 0 ? " is-today" : "") + '" title="' + esc(dt.getDate() + " " + MESI[dt.getMonth()] + ": " + ph.n) + '">' + moon(ph, "is-xs") + "<b>" + dt.getDate() + "</b><small>" + DN[dt.getDay()] + "</small></li>";
    }
    return h;
  }

  function signOptions(sel) {
    return SL.SIGNS.map(function (s, i) {
      return '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + s.n + "</option>";
    }).join("");
  }

  function build() {
    var host = q(".container") || B;
    if (q(".fi-page")) return;
    var ph = SL.moonPhase(T),
      ss = SL.sunSign(T),
      ms = SL.moonSign(T),
      full = SL.nextFull(T),
      nw = SL.nextNew(T),
      turn = SL.nextTurn(now),
      tm = SL.term(now),
      si = SL.SIGNS.indexOf(ss);
    var deg = Math.floor(SL.sunLon(T) % 30);
    var page = d.createElement("main");
    page.className = "fi-page";
    page.innerHTML =
      /* testata */
      '<section class="fi-hero">' +
      '<div class="fi-hero-w">' + wheel() + "</div>" +
      '<div class="fi-hero-t"><p class="fi-k">L’Osservatorio di Zodiac Academy</p><h1>Il <em>Firmamento</em></h1>' +
      '<p class="fi-lede">Ogni mattina, sotto la cupola grande dell’Osservatorio, una macchina antica calcola il cielo e manda a ogni studente il suo oroscopo. Le stelle non obbligano: inclinano. Ma a Solaria, chi non le ascolta di solito se ne pente.</p>' +
      '<div class="fi-now">' +
      '<div><span class="fi-now-g">' + sym(ss) + '</span><p><small>Il Sole è in</small><b>' + esc(ss.n) + "</b><em>" + deg + "&deg; &middot; " + esc(SL.EL[ss.el].n) + "</em></p></div>" +
      "<div>" + moon(ph, "is-md") + "<p><small>" + esc(ph.n) + " &middot; " + Math.round(ph.illum * 100) + "%</small><b>Luna in " + esc(ms.n) + "</b><em>" + Math.round(ph.age) + "&deg; giorno del ciclo</em></p></div>" +
      '<div><span class="fi-now-g is-full">○</span><p><small>Prossima luna piena</small><b>' + full.getDate() + " " + MESI[full.getMonth()] + "</b><em>luna nuova il " + nw.getDate() + " " + MESI[nw.getMonth()] + "</em></p></div>" +
      '<div><span class="fi-now-g is-turn">✦</span><p><small>' + esc(turn.n) + "</small><b>" + turn.t.getDate() + " " + MESI[turn.t.getMonth()] + "</b><em>" + esc(turn.note) + "</em></p></div>" +
      "</div>" +
      '<p class="fi-term"><b>' + esc(tm[0]) + "</b>" + esc(tm[1]) + "</p></div></section>" +
      /* i dodici segni */
      '<section class="fi-signs" id="fi-signs"><header class="fi-h"><p class="fi-k">Le costellazioni</p><h2>I dodici segni</h2><p>Ogni Fae nasce sotto un segno, e ogni segno appartiene a uno dei quattro Domini. Tocca una costellazione per leggerla.</p></header>' +
      '<div class="fi-signs-in"><div class="fi-grid">' +
      SL.SIGNS.map(function (s, i) {
        var e = SL.EL[s.el];
        return (
          '<button type="button" class="fi-tile' + (i === si ? " is-now" : "") + '" id="fi-s-' + i + '" data-i="' + i + '" style="--ec:' + e.c + ";--bg:url(" + IC(s.ic[0]) + ')">' +
          '<span class="fi-tile-bg" aria-hidden="true"></span>' +
          '<span class="fi-tile-tag">' + elg(s.el) + esc(MESI[s.from[0] - 1].slice(0, 3)) + " &ndash; " + esc(MESI[s.to[0] - 1].slice(0, 3)) + "</span>" +
          '<span class="fi-tile-g">' + sym(s) + "</span>" +
          '<span class="fi-tile-n">' + esc(s.n) + "<small>" + esc(dm(s.from)) + " &ndash; " + esc(dm(s.to)) + "</small></span>" +
          (i === si ? '<span class="fi-tile-now">il Sole è qui</span>' : "") +
          "</button>"
        );
      }).join("") +
      '</div><div class="fi-side" aria-live="polite">' + detail(si < 0 ? 0 : si) + "</div></div></section>" +
      /* i quattro domini */
      '<section class="fi-dom"><header class="fi-h"><p class="fi-k">I quattro Domini</p><h2>Gli Elementi</h2><p>Il segno non decide l’Elemento di un Fae, ma lo saluta: chi Risveglia l’Elemento del proprio segno lo sente più vicino, più docile, più suo.</p></header><div class="fi-dom-row">' +
      SL.EL_ORDER.map(function (k) {
        var e = SL.EL[k],
          ho = SL.HOUSES.filter(function (x) {
            return x.el === k;
          })[0],
          ss2 = SL.SIGNS.filter(function (x) {
            return x.el === k;
          });
        return (
          '<article class="fi-el" style="--ec:' + e.c + '"><div class="fi-el-ic">' + e.ic.map(function (x) {
            return '<img src="' + esc(IC(x)) + '" alt="" loading="lazy">';
          }).join("") + '</div><span class="fi-el-g">' + elg(k) + "</span><h3>" + esc(e.n) + "</h3><p>" + esc(e.note) + '</p><p class="fi-el-s">' +
          ss2.map(function (x) {
            return "<span>" + sym(x) + " " + esc(x.n) + "</span>";
          }).join("") + "</p>" + (ho ? '<a href="/?f=' + ho.f + '">' + esc(ho.n) + " &rarr;</a>" : "") + "</article>"
        );
      }).join("") +
      '</div><p class="fi-aff"><b>Le Affinità</b>' + SL.AFFINITA.map(function (a) {
        return "<span><em>" + esc(a[0]) + "</em> " + esc(a[1].map(function (k) {
          return SL.EL[k].n;
        }).join(" + ")) + "</span>";
      }).join("") + "</p></section>" +
      /* strumenti */
      '<section class="fi-tools"><article class="fi-find"><p class="fi-k">Trova il tuo segno</p><h3>Quando sei nato?</h3>' +
      '<div class="fi-form"><label><span>Giorno</span><input type="number" min="1" max="31" value="' + now.getDate() + '" data-fi="d"></label><label><span>Mese</span><select data-fi="m">' +
      MESI.map(function (m, i) {
        return '<option value="' + (i + 1) + '"' + (i === now.getMonth() ? " selected" : "") + ">" + m + "</option>";
      }).join("") + '</select></label></div><div class="fi-find-r" data-fi="out"></div></article>' +
      '<article class="fi-bond"><p class="fi-k">Il Legame delle stelle</p><h3>Due segni, un destino?</h3><div class="fi-form"><label><span>Il tuo segno</span><select data-fi="a">' + signOptions(si) + '</select></label><label><span>Il suo segno</span><select data-fi="b">' + signOptions((si + 6) % 12) + '</select></label></div><div class="fi-bond-r" data-fi="bond"></div>' +
      '<p class="fi-note">Le stelle mostrano la tendenza, non la sentenza. Un Legame Stellare vero lo decidono loro, e di solito nel momento peggiore.</p></article></section>' +
      /* la luna */
      '<section class="fi-lunar"><header class="fi-h"><p class="fi-k">Per i Lupi, le Sirene e i romantici</p><h2>La luna dei prossimi trenta giorni</h2></header><ol class="fi-moons">' + lunar() + "</ol>" +
      '<p class="fi-note">Le fasi sono calcolate sul cielo vero. Nelle notti di luna piena i Lupi Mannari si ricaricano correndo nella Radura degli Ululati, e il Bosco dei Lamenti è più rumoroso del solito.</p></section>';
    /* la pagina prende il posto della homepage, tra la barra e il fondo */
    var board = q(".board") || q("ul.board");
    var keep = q(".container > .header") || null;
    qa(".container > *").forEach(function (x) {
      if (x.matches && x.matches(".menuwrap, .wg-topbar, script, style, link, .so-foot, .footer, #footer, .copyright")) return;
      if (x.querySelector && x.querySelector(".so-foot")) return;
      x.classList.add("fi-hidden");
    });
    if (board && board.parentNode === host) host.insertBefore(page, board);
    else host.insertBefore(page, host.firstChild);
    wire(page);
  }
  function wire(page) {
    var side = q(".fi-side", page);
    function open(i, scroll) {
      qa(".fi-tile", page).forEach(function (t) {
        t.setAttribute("aria-pressed", String(+t.getAttribute("data-i") === i));
      });
      side.innerHTML = detail(i);
      if (scroll && innerWidth < 980) side.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    page.addEventListener("click", function (e) {
      var t = e.target.closest(".fi-tile, [data-go]");
      if (!t) return;
      e.preventDefault();
      open(+(t.getAttribute("data-i") || t.getAttribute("data-go")), true);
    });
    qa(".fi-w-s", page).forEach(function (g) {
      g.addEventListener("click", function () {
        open(+g.getAttribute("data-i"), true);
        q("#fi-signs").scrollIntoView({ behavior: "smooth" });
      });
    });
    var dI = q('[data-fi="d"]', page),
      mI = q('[data-fi="m"]', page),
      out = q('[data-fi="out"]', page),
      aI = q('[data-fi="a"]', page),
      bI = q('[data-fi="b"]', page),
      bo = q('[data-fi="bond"]', page);
    function find() {
      var s = SL.signOfDate(+mI.value, Math.max(1, Math.min(31, +dI.value || 1))),
        e = SL.EL[s.el];
      out.style.setProperty("--ec", e.c);
      out.innerHTML = '<span class="fi-find-g">' + sym(s) + "</span><div><b>" + esc(s.n) + "</b><small>" + elg(s.el) + esc(e.n) + " &middot; " + esc(s.ruler) + "</small><p>" + esc(s.light) + '</p><a href="#fi-s-' + SL.SIGNS.indexOf(s) + '" data-go="' + SL.SIGNS.indexOf(s) + '">Leggi la costellazione &rarr;</a></div>';
    }
    function bond() {
      var a = SL.SIGNS[+aI.value],
        b = SL.SIGNS[+bI.value],
        r = SL.bond(a, b);
      bo.innerHTML =
        '<div class="fi-bond-s"><span style="--ec:' + SL.EL[a.el].c + '">' + sym(a) + '</span><i class="fi-bond-h" data-n="' + r[0] + '"></i><span style="--ec:' + SL.EL[b.el].c + '">' + sym(b) + "</span></div>" +
        '<p class="fi-bond-v"><b>' + esc(r[1]) + "</b>" + stars5(r[0]) + "</p><p>" + esc(r[2]) + "</p>";
    }
    [dI, mI].forEach(function (x) {
      x.addEventListener("input", find);
      x.addEventListener("change", find);
    });
    [aI, bI].forEach(function (x) {
      x.addEventListener("change", bond);
    });
    find();
    bond();
  }
  function go() {
    if (!q(".container")) return setTimeout(go, 100);
    build();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", go);
  else go();
})();

/* =====================================================================
   OLTRE LA FOSCHIA - i Sussurri
   Una finestra arcobaleno che si apre da ogni pagina (la moneta dell'Iride nella
   barra, o Alt+I): "Il Falo'" e' la tagboard del Campo come una chat, "Messaggi
   privati" e' il vero Messenger di ForumFree. Dentro la finestra le pagine si mostrano in versione
   compatta (html.olf-framed).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    CID = "1084099",
    HOME = "https://solariaprove.forumfree.it",
    MSG = "https://msg.forumfree.it/?act=Msg&CODE=01&c=" + CID,
    NEW = "https://msg.forumfree.it/?act=Msg&CODE=04&c=" + CID,
    framed = false;
  try {
    framed = window.self !== window.top;
  } catch (e) {
    framed = true;
  }
  var onMsg = /(^|\.)msg\.forumfree\.it$/i.test(location.hostname);
  if (onMsg) H.classList.add("olf-on-msg");

  /* ---------- dentro la finestra ---------- */
  if (framed) {
    H.classList.add("olf-framed");
    if (onMsg) H.classList.add("olf-fr-msg");
    var falo = /[?&]olf=falo(&|$)/.test(location.search);
    if (falo) H.classList.add("olf-fr-falo");
    /* i collegamenti che escono dal Messenger o dal falo' si aprono nella pagina vera */
    d.addEventListener(
      "click",
      function (e) {
        var a = e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        var raw = a.getAttribute("href") || "";
        if (!raw || raw.charAt(0) === "#" || /^javascript:/i.test(raw) || a.target === "_blank") return;
        var u = a.href;
        if (onMsg && /msg\.forumfree\.it/i.test(u) && /act=Msg/i.test(u)) return;
        a.target = "_top";
      },
      true,
    );
    if (falo) {
      var tries = 0;
      var lift = function () {
        var hub = d.querySelector(".mx-iris") || d.querySelector(".wg-hub");
        if (!hub || !d.body) {
          if (tries++ < 40) setTimeout(lift, 150);
          return;
        }
        if (d.querySelector(".olf-falo-root")) return;
        var root = d.createElement("div");
        root.className = "olf-falo-root";
        d.body.insertBefore(root, d.body.firstChild);
        root.appendChild(hub);
      };
      if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", lift);
      else lift();
    }
    return;
  }

  /* ---------- la finestra, su ogni pagina del forum ---------- */
  var box = null;
  function store(k, v) {
    try {
      if (arguments.length < 2) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function build() {
    if (box) return box;
    box = d.createElement("div");
    box.id = "olf-iris";
    box.className = "olf-iris";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Sussurri");
    box.hidden = true;
    box.innerHTML =
      '<div class="olf-iris-in">' +
      '<div class="olf-iris-bar"><span class="olf-iris-dots"><button type="button" class="olf-iris-x" aria-label="Chiudi"></button><i></i><i></i></span>' +
      '<span class="olf-iris-tt"><b>Sussurri</b><em>voci sotto la volta \u00b7 aperta a tutti</em></span>' +
      '<a class="olf-iris-out" href="' + MSG + '" title="Apri il Messenger a tutta pagina" aria-label="Apri il Messenger a tutta pagina"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a></div>' +
      '<div class="olf-iris-tabs" role="tablist"><button type="button" role="tab" data-p="falo">Sussurri</button><button type="button" role="tab" data-p="msg">Messaggi privati</button></div>' +
      '<div class="olf-iris-body"><div class="olf-iris-wait"><span class="olf-iris-rb"></span><p>L&rsquo;arcobaleno si sta formando&hellip;</p></div>' +
      '<iframe data-p="falo" title="Sussurri: la tagboard di Solaria" hidden></iframe><iframe data-p="msg" title="Messaggi privati" hidden></iframe></div>' +
      '<div class="olf-iris-foot" data-for="falo"><span>Le stelle ascoltano tutto: per i segreti, scrivete un messaggio privato.</span></div>' +
      '<div class="olf-iris-foot" data-for="msg" hidden><button type="button" class="olf-iris-new">+ Nuovo messaggio</button><button type="button" class="olf-iris-inbox">In arrivo</button></div>' +
      "</div>";
    d.body.appendChild(box);
    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest(".olf-iris-x")) close();
      var tab = t.closest(".olf-iris-tabs button");
      if (tab) show(tab.getAttribute("data-p"));
      if (t.closest(".olf-iris-new")) load("msg", NEW, true);
      if (t.closest(".olf-iris-inbox")) load("msg", MSG, true);
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.addEventListener("load", function () {
        if (!f.hidden) box.classList.add("is-ready");
      });
    });
    return box;
  }
  function load(p, url, force) {
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (!f.getAttribute("src") || force) {
      box.classList.remove("is-ready");
      f.setAttribute("src", url);
    }
  }
  function show(p) {
    build();
    store("olf-iris-p", p);
    box.querySelectorAll(".olf-iris-tabs button").forEach(function (b) {
      var on = b.getAttribute("data-p") === p;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", String(on));
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.hidden = f.getAttribute("data-p") !== p;
    });
    box.querySelectorAll(".olf-iris-foot").forEach(function (x) {
      x.hidden = x.getAttribute("data-for") !== p;
    });
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (f.getAttribute("src")) box.classList.add("is-ready");
    else load(p, p === "msg" ? MSG : HOME + "/?olf=falo");
  }
  function open(p) {
    build();
    box.hidden = false;
    d.body.classList.add("olf-iris-open");
    show(p || store("olf-iris-p") || "falo");
  }
  function close() {
    if (!box) return;
    box.hidden = true;
    d.body.classList.remove("olf-iris-open");
  }
  function toggle(p) {
    if (box && !box.hidden) close();
    else open(p);
  }
  window.OLF_IRIS = { open: open, close: close, toggle: toggle };
  if (onMsg) return;
  /* la moneta dell'Iride nella barra apre la finestra invece del menu */
  d.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest ? e.target.closest(".wg-topbar li.av-m-msg > a, [data-olf='iris']") : null;
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      toggle(a.getAttribute("data-iris") || "");
    },
    true,
  );
  d.addEventListener("keydown", function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "i" || e.key === "I" || e.code === "KeyI")) {
      e.preventDefault();
      toggle();
    } else if (e.key === "Escape" && box && !box.hidden) close();
  });
})();
/* =====================================================================
   SOLARIA - le scene
   Nelle sezioni di gioco le discussioni sono scene: In corso, Conclusa, In rilievo.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    C = window.WG_CONFIG || {};
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function scenes() {
    if (!d.body || d.body.id !== "forum") return;
    var f = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if ((C.turnSections || []).indexOf(f) < 0) return;
    d.body.classList.add("olf-game");
    qa(".forum .big_list > li.wg-trow").forEach(function (li) {
      if (q(".olf-scene-st", li)) return;
      var cls = String(li.className),
        closed = /closed|locked|chius/i.test(cls) || !!q('.aa [class*="lock"], .aa [class*="closed"], img[src*="closed"], img[src*="lock"]', li),
        pin = /pinned|important|sticky/i.test(cls) || /^\s*(importante|in rilievo)/i.test((q(".bb", li) || {}).textContent || "");
      if (closed) li.classList.add("olf-closed");
      if (pin) li.classList.add("is-pinned");
      var st = d.createElement("span");
      st.className = "olf-scene-st";
      st.textContent = pin ? "In rilievo" : closed ? "Conclusa" : "In corso";
      li.appendChild(st);
    });
  }
  (window.WG_PLUGINS = window.WG_PLUGINS || []).push(function (api) {
    (api.after = api.after || []).push(function () {
      try {
        scenes();
      } catch (e) {}
    });
  });
})();
/* =====================================================================
   SOLARIA - il Libro delle Stelle
   I capitoli del manuale (le discussioni della sezione Il Libro delle Stelle) diventano pagine
   di un libro: un nastro di capitoli da far scorrere, la testata con la foto, l'indice
   che segue la lettura, le parti numerate che compaiono mentre scorri, i termini in
   schede, gli avvisi in evidenza e il codice da copiare con un clic.
   Il testo resta un normale messaggio: si modifica come sempre, la grafica fa il resto.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    B = d.body,
    C = window.WG_CONFIG || {},
    X = C.codex || {};
  if (!B || !X.section) return;
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function photo(id) {
    return id && window.SOL_IC ? window.SOL_IC(id) : "";
  }
  var CH = (X.chapters || []).map(function (c, i) {
    return { t: String(c[0]), title: c[1], kick: c[2], img: c[3], n: i + 1 };
  });
  function tid() {
    return (location.search.match(/[?&]t=(\d+)/) || [])[1] || "";
  }
  function inCodex() {
    return new RegExp("(^|\\s)f" + X.section + "(\\s|$)").test(B.className);
  }

  /* ---------- il nastro dei capitoli ---------- */
  function slider(cur) {
    if (!CH.length) return "";
    return (
      '<nav class="vl-cx-slider" aria-label="Capitoli del Libro delle Stelle"><button type="button" class="vl-cx-arrow is-prev" aria-label="Capitoli precedenti"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="vl-cx-track">' +
      CH.map(function (c) {
        return (
          '<a class="vl-cx-card' + (c.t === cur ? " is-on" : "") + '" href="/?t=' + c.t + '" style="--img:url(\'' + esc(photo(c.img, 500)) + "')\"" + (c.t === cur ? ' aria-current="page"' : "") + '><span class="vl-cx-cn">' + ROMAN[c.n] + "</span><b>" + esc(c.title) + "</b><small>" + esc(c.kick) + "</small></a>"
        );
      }).join("") +
      '</div><button type="button" class="vl-cx-arrow is-next" aria-label="Capitoli successivi"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></nav>'
    );
  }
  function wireSlider(root) {
    var tr = q(".vl-cx-track", root);
    if (!tr) return;
    function by(dir) {
      tr.scrollBy({ left: dir * Math.max(240, tr.clientWidth * 0.7), behavior: RM ? "auto" : "smooth" });
    }
    var p = q(".vl-cx-arrow.is-prev", root),
      n = q(".vl-cx-arrow.is-next", root);
    if (p) p.addEventListener("click", function () { by(-1); });
    if (n) n.addEventListener("click", function () { by(1); });
    function edges() {
      if (p) p.disabled = tr.scrollLeft < 4;
      if (n) n.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4;
    }
    tr.addEventListener("scroll", edges, { passive: true });
    /* si trascina anche con il mouse */
    var down = false,
      sx = 0,
      sl = 0,
      moved = false;
    tr.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      sx = e.clientX;
      sl = tr.scrollLeft;
      tr.classList.add("is-drag");
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 4) moved = true;
      tr.scrollLeft = sl - dx;
    });
    window.addEventListener("pointerup", function () {
      down = false;
      tr.classList.remove("is-drag");
    });
    tr.addEventListener(
      "click",
      function (e) {
        if (moved) {
          e.preventDefault();
          moved = false;
        }
      },
      true,
    );
    var on = q(".vl-cx-card.is-on", tr);
    if (on) tr.scrollLeft = on.offsetLeft - (tr.clientWidth - on.offsetWidth) / 2;
    edges();
  }

  /* ---------- il messaggio diventa capitolo ---------- */
  function lines(cell) {
    var out = [],
      cur = "";
    function push() {
      out.push({ h: cur });
      cur = "";
    }
    Array.prototype.slice.call(cell.childNodes).forEach(function (n) {
      if (n.nodeType === 3) cur += esc(n.nodeValue);
      else if (n.nodeName === "BR") push();
      else if (n.nodeType === 1 && /^(DIV|TABLE|PRE|BLOCKQUOTE|UL|OL|P|H\d)$/.test(n.nodeName)) {
        if (cur.replace(/&nbsp;|\s/g, "")) push();
        else cur = "";
        if (n.nodeName === "P") {
          out.push({ h: n.innerHTML });
          return;
        }
        out.push({ raw: n });
      } else if (n.nodeType === 1) cur += n.outerHTML;
    });
    if (cur) push();
    return out;
  }
  function plain(h) {
    var t = d.createElement("div");
    t.innerHTML = h;
    return (t.textContent || "").replace(/\s+/g, " ").trim();
  }
  function build(cell) {
    var L = lines(cell),
      secs = [],
      s = null,
      intro = { title: "", parts: [] };
    function part(p) {
      (s || intro).parts.push(p);
    }
    L.forEach(function (l) {
      if (l.raw) {
        part({ raw: l.raw });
        return;
      }
      var h = l.h.replace(/^\s+|\s+$/g, ""),
        t = plain(h);
      if (!t) {
        part({ gap: 1 });
        return;
      }
      var hm = h.match(/^<b>([\s\S]+)<\/b>$/i);
      if (hm && plain(hm[1]) === t && t.length < 70) {
        s = { title: t, parts: [] };
        secs.push(s);
        return;
      }
      if (/^(-|•)\s+/.test(t)) {
        part({ li: h.replace(/^(\s|&nbsp;)*(-|•)\s+/, "") });
        return;
      }
      if (/^(&gt;|>)\s?/.test(h)) {
        part({ note: h.replace(/^(&gt;|>)\s?/, "") });
        return;
      }
      part({ p: h });
    });
    return { intro: intro, secs: secs };
  }
  function partsHtml(parts) {
    var h = "",
      list = [];
    function flush() {
      if (!list.length) return;
      var terms = list.every(function (x) {
        return /^<b>[^<]{1,60}<\/b>\s*:/.test(x);
      });
      if (terms && list.length > 1)
        h +=
          '<div class="vl-cx-terms">' +
          list
            .map(function (x) {
              var m = x.match(/^<b>([^<]+)<\/b>\s*:\s*([\s\S]*)$/);
              return '<div class="vl-cx-term"><b>' + m[1] + "</b><p>" + m[2] + "</p></div>";
            })
            .join("") +
          "</div>";
      else
        h +=
          '<ul class="vl-cx-list">' +
          list
            .map(function (x) {
              return "<li>" + x + "</li>";
            })
            .join("") +
          "</ul>";
      list = [];
    }
    parts.forEach(function (p) {
      if (p.li) {
        list.push(p.li);
        return;
      }
      flush();
      if (p.gap) return;
      var tb = p.p && plain(p.p).match(/^\[\s*tabella\s*:\s*([a-z]+)\s*\]$/i);
      if (tb && window.SOL_TABLE) h += window.SOL_TABLE(tb[1].toLowerCase());
      else if (p.note) h += '<p class="vl-cx-note">' + p.note + "</p>";
      else if (p.p) h += "<p>" + p.p + "</p>";
      else if (p.raw) {
        var box = d.createElement("div");
        box.className = "vl-cx-raw";
        box.appendChild(p.raw.cloneNode(true));
        h += box.outerHTML;
      }
    });
    flush();
    return h;
  }
  function chapter() {
    if (B.id !== "topic" || !inCodex()) return;
    var li = q(".topic li.post");
    if (!li || li.classList.contains("vl-cx-post")) return;
    var tbl0 = q("tr.center > td.right table.color", li) || q("table.color", li);
    if (!tbl0) return;
    /* la cella con il testo: la piu' lunga (ForumFree a volte ne mette una vuota prima) */
    var cell = qa("td", tbl0).sort(function (a, b) {
      return (b.textContent || "").length - (a.textContent || "").length;
    })[0];
    if (!cell || !(cell.textContent || "").trim()) return;
    var me = tid(),
      c = CH.filter(function (x) {
        return x.t === me;
      })[0] || { n: 0, title: "", kick: "", img: "" },
      title = (q(".av-thead .mtitle h1, .mtitle h1, h1.mtitle") || {}).textContent || c.title || "Il Libro delle Stelle",
      descEl = q(".av-thead .mtitle .desc, .mtitle span.desc, .mtitle small"),
      desc = (descEl && descEl.textContent) || c.kick || "";
    title = String(title).replace(/\s+/g, " ").trim();
    var doc = build(cell),
      idx = CH.indexOf(c),
      prev = idx > 0 ? CH[idx - 1] : null,
      next = idx >= 0 && idx < CH.length - 1 ? CH[idx + 1] : null;
    var h = '<div class="vl-cx">' + slider(me);
    h +=
      '<header class="vl-cx-hero"' + (c.img ? " style=\"--img:url('" + esc(photo(c.img, 1600)) + "')\"" : "") + '><p class="vl-cx-k"><span>Il Libro delle Stelle</span>' + (c.n ? "<span>Capitolo " + ROMAN[c.n] + " di " + ROMAN[CH.length] + "</span>" : "") + "</p><h2>" + esc(title) + "</h2>" + (desc ? '<p class="vl-cx-d">' + esc(desc) + "</p>" : "") +
      (doc.secs.length ? '<p class="vl-cx-meta">' + doc.secs.length + (doc.secs.length === 1 ? " parte" : " parti") + " &middot; " + Math.max(1, Math.round(plain(cell.innerHTML).split(" ").length / 200)) + " min di lettura</p>" : "") +
      "</header>";
    h += '<div class="vl-cx-body' + (doc.secs.length > 1 ? "" : " no-toc") + '">';
    if (doc.secs.length > 1)
      h +=
        '<aside class="vl-cx-toc"><p>In questo capitolo</p><ol>' +
        doc.secs
          .map(function (s, i) {
            return '<li><a href="#vlcx-' + (i + 1) + '"><span>' + String(i + 1).padStart(2, "0") + "</span>" + esc(s.title) + "</a></li>";
          })
          .join("") +
        "</ol></aside>";
    h += '<div class="vl-cx-main">';
    if (doc.intro.parts.length) h += '<section class="vl-cx-sec is-intro">' + partsHtml(doc.intro.parts) + "</section>";
    doc.secs.forEach(function (s, i) {
      h += '<section class="vl-cx-sec" id="vlcx-' + (i + 1) + '"><h3><span>&sect; ' + String(i + 1).padStart(2, "0") + "</span>" + esc(s.title) + "</h3>" + partsHtml(s.parts) + "</section>";
    });
    if (prev || next)
      h +=
        '<footer class="vl-cx-next">' +
        (prev ? '<a class="is-prev" href="/?t=' + prev.t + '"><small>&larr; Capitolo ' + ROMAN[prev.n] + "</small><b>" + esc(prev.title) + "</b></a>" : "<span></span>") +
        (next ? '<a class="is-next" href="/?t=' + next.t + '"><small>Capitolo ' + ROMAN[next.n] + " &rarr;</small><b>" + esc(next.title) + "</b></a>" : "<span></span>") +
        "</footer>";
    h += "</div></div></div>";
    li.classList.add("vl-cx-post", "al3-is-sheet");
    var wrap = d.createElement("div");
    wrap.className = "vl-cx-wrap";
    wrap.innerHTML = h;
    var tbl = tbl0;
    tbl.parentNode.insertBefore(wrap, tbl);
    tbl.classList.add("al3-hide");
    tbl.style.display = "none";
    H.classList.add("vl-cx-on");
    wireSlider(wrap);
    wire(wrap);
  }
  function wire(root) {
    /* l'indice: scorrimento morbido e la parte che stai leggendo accesa */
    var links = qa(".vl-cx-toc a", root);
    links.forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = q(a.getAttribute("href"), root);
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", a.getAttribute("href"));
      });
    });
    var secs = qa(".vl-cx-sec", root);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) e.target.classList.add("is-in");
          });
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      secs.forEach(function (s) {
        io.observe(s);
      });
      var spy = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (!e.isIntersecting || !e.target.id) return;
            links.forEach(function (a) {
              a.classList.toggle("is-on", a.getAttribute("href") === "#" + e.target.id);
            });
          });
        },
        { rootMargin: "-30% 0px -60% 0px" },
      );
      secs.forEach(function (s) {
        if (s.id) spy.observe(s);
      });
    } else
      secs.forEach(function (s) {
        s.classList.add("is-in");
      });
    /* il codice si copia con un clic */
    qa(".vl-cx-raw", root).forEach(function (r) {
      var src = q(".code, pre, code", r) || r;
      if (!/\S/.test(src.textContent || "")) return;
      var b = d.createElement("button");
      b.type = "button";
      b.className = "vl-cx-copy";
      b.textContent = "Copia";
      b.addEventListener("click", function () {
        var txt = src.innerText || src.textContent || "";
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
          .then(function () {
            b.textContent = "Copiato";
            setTimeout(function () {
              b.textContent = "Copia";
            }, 1800);
          })
          .catch(function () {
            var rg = d.createRange();
            rg.selectNodeContents(src);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(rg);
            b.textContent = "Selezionato: Ctrl+C";
          });
      });
      r.appendChild(b);
    });
    /* la barra di lettura, sotto la barra in alto */
    var bar = q(".vl-cx-read");
    if (!bar) {
      bar = d.createElement("div");
      bar.className = "vl-cx-read";
      bar.innerHTML = "<i></i>";
      B.appendChild(bar);
    }
    var main = q(".vl-cx-main", root),
      fill = q("i", bar),
      tick = 0;
    function prog() {
      tick = 0;
      if (!main) return;
      var r = main.getBoundingClientRect(),
        tot = r.height - innerHeight * 0.6,
        p = tot > 0 ? Math.min(1, Math.max(0, -r.top / tot)) : 1;
      fill.style.transform = "scaleX(" + p.toFixed(3) + ")";
      bar.classList.toggle("is-on", r.top < innerHeight * 0.5 && r.bottom > 0);
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!tick) tick = requestAnimationFrame(prog);
      },
      { passive: true },
    );
    prog();
  }

  /* ---------- la pagina della sezione: il nastro dei capitoli in cima ---------- */
  function index() {
    if (B.id !== "forum" || !new RegExp("[?&]f=" + X.section + "(&|$)").test(location.search) || q(".vl-cx-index")) return;
    var host = q(".forum") || q(".mainbg");
    if (!host || !CH.length) return;
    var box = d.createElement("section");
    box.className = "vl-cx-index";
    box.innerHTML = '<header><p class="vl-cx-k"><span>Il Libro delle Stelle</span><span>' + CH.length + ' capitoli</span></p><h2>Si legge prima del Risveglio</h2><p class="vl-cx-d">Fai scorrere i capitoli, o trascinali. Ognuno si apre come una pagina, con l&rsquo;indice che ti segue.</p></header>' + slider("");
    host.parentNode.insertBefore(box, host);
    wireSlider(box);
  }
  function run() {
    try {
      if (window.incBB) window.incBB();
    } catch (e) {}
    try {
      chapter();
    } catch (e) {}
    try {
      index();
    } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", run);
  else run();
  (window.WG_PLUGINS = window.WG_PLUGINS || []).push(function (api) {
    (api.after = api.after || []).push(run);
  });
  setTimeout(run, 1500);
})();
/* =====================================================================
   SOLARIA - le tabelle automatiche del Libro delle Stelle
   Una riga "[tabella: azioni]" in un capitolo diventa una tabella costruita dai dati di SOL:
   azioni, dadi, ordini, doni, segni, case, elementi, potenza, crepe.
   ===================================================================== */
(function () {
  "use strict";
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sym(s) {
    return s ? s.sym + "︎" : "";
  }
  window.SOL_TABLE = function (k) {
    var S = window.SOL;
    if (!S) return "";
    var IC = S.icon;
    if (k === "azioni")
      return (
        '<div class="so-tb so-tb-attr">' +
        S.ATTR.map(function (A) {
          return (
            '<section data-a="' + A[0] + '"><header><i>' + A[3] + "</i><b>" + esc(A[1]) + "</b><small>" + esc(A[2]) + "</small></header>" +
            A[4].map(function (x) {
              return "<p><b>" + esc(x[2]) + "</b><span>" + esc(x[3]) + "</span></p>";
            }).join("") +
            "</section>"
          );
        }).join("") +
        "</div>"
      );
    if (k === "dadi")
      return (
        '<div class="so-tb so-tb-dice">' +
        [
          ["6", "6", "is-crit", "Critico", "Due 6: successo pieno, con un effetto in più."],
          ["6", "", "is-full", "Successo", "Il dado più alto è un 6: fai quello che volevi."],
          ["5", "", "is-part", "Successo parziale", "4 o 5: ce la fai, ma c’è un prezzo, una complicazione, un danno."],
          ["2", "", "is-fail", "Fallimento", "1, 2 o 3: le cose vanno male. Lo staff (o chi gioca con te) decide come."],
        ].map(function (x) {
          return '<article class="' + x[2] + '"><span class="so-dice"><i>' + x[0] + "</i>" + (x[1] ? "<i>" + x[1] + "</i>" : "") + "</span><b>" + esc(x[3]) + "</b><p>" + esc(x[4]) + "</p></article>";
        }).join("") +
        "</div>"
      );
    if (k === "ordini")
      return (
        '<div class="so-tb so-tb-ord">' +
        ["taenia", "mutatio", "divisus"].map(function (cl) {
          var c = S.CLASSI[cl];
          return (
            '<section><header><b>' + esc(c[0]) + "</b><small>" + esc(c[1]) + "</small><p>" + esc(c[2]) + "</p></header>" +
            S.ORDERS.filter(function (o) {
              return o.cls === cl;
            }).map(function (o) {
              return '<article class="' + (o.rare ? "is-rare" : "") + '"><h4>' + esc(o.n) + (o.rare ? " <em>raro</em>" : "") + "</h4><p>" + esc(o.forma) + '</p><p class="so-tb-rec"><b>Si ricarica</b> ' + esc(o.rec) + "</p></article>";
            }).join("") +
            "</section>"
          );
        }).join("") +
        "</div>"
      );
    if (k === "doni")
      return (
        '<div class="so-tb so-tb-gifts">' +
        S.ORDERS.map(function (o) {
          return (
            '<details><summary><b>' + esc(o.n) + "</b><small>" + esc(S.CLASSI[o.cls][0]) + " &middot; si ricarica " + esc(o.rec) + "</small></summary>" +
            o.doni.map(function (g, i) {
              return "<p><b>" + esc(g[0]) + (i === 0 ? " <em>iniziale</em>" : "") + "</b>" + esc(g[1]) + "</p>";
            }).join("") +
            "</details>"
          );
        }).join("") +
        "</div>"
      );
    if (k === "segni")
      return (
        '<div class="so-tb so-tb-signs">' +
        S.SIGNS.map(function (s) {
          var e = S.EL[s.el];
          return '<article style="--ec:' + e.c + '"><span class="so-tb-g">' + sym(s) + "</span><b>" + esc(s.n) + "</b><small>" + s.from[1] + "/" + s.from[0] + " &ndash; " + s.to[1] + "/" + s.to[0] + " &middot; " + esc(e.n) + "</small><p>" + esc(s.light) + "</p></article>";
        }).join("") +
        "</div>"
      );
    if (k === "case")
      return (
        '<div class="so-tb so-tb-houses">' +
        S.HOUSES.map(function (h) {
          return (
            '<article style="--hc:' + h.c + '"><div class="so-tb-ic">' + h.ic.map(function (x) {
              return '<img src="' + esc(IC(x)) + '" alt="" loading="lazy">';
            }).join("") + "</div><h4>" + esc(h.n) + "</h4><small>" + esc(S.EL[h.el].n) + " &middot; " + esc(h.motto) + "</small><p>" + esc(h.where) + "</p><p><i>" + esc(h.traits) + "</i></p></article>"
          );
        }).join("") +
        "</div>"
      );
    if (k === "elementi")
      return (
        '<div class="so-tb so-tb-els">' +
        S.EL_ORDER.map(function (k2) {
          var e = S.EL[k2];
          return '<article style="--ec:' + e.c + '"><span class="so-tb-g">' + (window.SOL_ELG ? window.SOL_ELG(k2) : "") + "</span><b>" + esc(e.n) + "</b><p>" + esc(e.note) + "</p></article>";
        }).join("") +
        '<article class="is-aff"><b>Affinità</b>' + S.AFFINITA.map(function (a) {
          return "<p><em>" + esc(a[0]) + "</em> (" + esc(a[1].map(function (x) {
            return S.EL[x].n;
          }).join(" + ")) + "): " + esc(a[2]) + "</p>";
        }).join("") + "</article></div>"
      );
    if (k === "potenza")
      return (
        '<div class="so-tb so-tb-pow">' +
        [
          [1, "Fioca", "Magia debole: incantesimi semplici, poca resistenza. Chi rischia l’espulsione alla Nebula Inquisition."],
          [2, "Luminosa", "La media degli studenti: un Elemento solido, buone basi."],
          [3, "Radiosa", "Talento evidente: i migliori della Casa, chi può ambire al Consiglio."],
          [4, "Celeste", "Potere raro: gli Eredi Celesti, i grandi docenti, i Consiglieri."],
          [5, "Regale", "Il sangue della Corona. Riservata, su approvazione dello staff."],
        ].map(function (x) {
          var s = "";
          for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= x[0] ? "on" : "") + '"></i>';
          return '<article><span class="so-tb-dots">' + s + "</span><b>" + x[0] + " &middot; " + esc(x[1]) + "</b><p>" + esc(x[2]) + "</p></article>";
        }).join("") +
        "</div>"
      );
    if (k === "crepe")
      return '<p class="so-tb so-tb-crepe">' + S.CREPE.map(function (c) {
        return "<span>" + esc(c) + "</span>";
      }).join("") + "</p>";
    return "";
  };
})();

/* =====================================================================
   SOLARIA - l'Atlas
   Il telefono dei Fae e' il menu di tutto il forum: un pulsante nella barra (o Alt+A)
   apre lo smartphone davanti alla pagina sfocata. Schermata di blocco con l'ora di Tucana
   e l'oroscopo; poi le app: Sussurri (la chat) e Posta (i messaggi privati) si aprono
   dentro lo schermo, Luoghi e Oroscopo sono pagine del telefono, il resto apre le
   finestre del forum. Le voci del menu originale restano nella barra, invisibili.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    B = d.body;
  var framed = true;
  try {
    framed = window.self !== window.top;
  } catch (e) {}
  if (framed) return;
  var SL = window.SOL || {};
  var HOME = "https://solariaprove.forumfree.it",
    ROOT = /^msg\./i.test(location.hostname) ? HOME : "",
    CID = "1084099",
    MSG_IN = "https://msg.forumfree.it/?act=Msg&CODE=01&c=" + CID,
    MSG_NEW = "https://msg.forumfree.it/?act=Msg&CODE=04&c=" + CID;
  var MESI = SL.MESI || ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
    GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) {
    return ("0" + n).slice(-2);
  }
  function sym(s) {
    return s ? s.sym + "︎" : "";
  }
  function store(k, v) {
    try {
      if (v === undefined) return sessionStorage.getItem("sol:" + k);
      sessionStorage.setItem("sol:" + k, v);
    } catch (e) {}
    return null;
  }

  /* ---------- le icone delle app: linee sottili ---------- */
  var P = {
    chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
    hour: "M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9",
    pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    star: "M12 3l2.4 6.1L21 10l-5 4.3 1.6 6.7L12 17.6 6.4 21 8 14.3 3 10l6.6-.9z",
    book: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h8",
    scroll: "M7 3h11v15a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h11v1a3 3 0 0 0 3 3M7 3a3 3 0 0 0-3 3v1h3M10 8h5M10 12h5",
    news: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 12h7M7 15h4",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    swap: "M7 7h13l-4-4M17 17H4l4 4",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    phone: "M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM10.5 5h3M11 18.5h2",
    back: "M15 5l-7 7 7 7",
    plus: "M12 5v14M5 12h14",
    out: "M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l4-4-4-4M14 12H3",
    reload: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7",
    ext: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
    crown: "M4 17.5 3 7.5l5 4 4-7 4 7 5-4-1 10zM4 20.5h16",
  };
  function ico(k) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (P[k] || P.star) + '"/></svg>';
  }

  /* ---------- le app ---------- */
  var APPS = [
    ["chat", "Sussurri", "chat", "#d6b06c"],
    ["posta", "Posta", "mail", "#9fb4d6"],
    ["notif", "Notifiche", "bell", "#e08b6a"],
    ["turno", "Tocca a te", "hour", "#e4c48c"],
    ["luoghi", "Luoghi", "pin", "#86b06a"],
    ["oroscopo", "Oroscopo", "star", "#e4c48c"],
    ["libro", "Libro", "book", "#d8d4cb"],
    ["registro", "Registro", "scroll", "#d8d4cb"],
    ["disc", "Discussioni", "news", "#b49ad0"],
    ["oss", "Osservatorio", "eye", "#9fb4d6"],
    ["profilo", "Profilo", "user", "#d48c9b"],
    ["who", "Gioca come", "swap", "#d6b06c"],
    ["utenti", "Utenti", "users", "#bcb7ac"],
    ["cerca", "Cerca", "search", "#bcb7ac"],
    ["bacheca", "Bacheca", "crown", "#e4c48c"],
    ["home", "Home", "home", "#d8d4cb"],
  ];
  var DOCK = [
    ["chat", "Sussurri", "chat", "#d6b06c"],
    ["posta", "Posta", "mail", "#9fb4d6"],
    ["luoghi", "Luoghi", "pin", "#86b06a"],
    ["set", "Impostazioni", "gear", "#bcb7ac"],
  ];
  var LINKS = {
    libro: "/?f=65115753",
    registro: "/?f=65115754",
    oss: "/?sol=firmamento",
    bacheca: "/?f=65083409",
    home: "/",
  };
  var FRAMES = {
    chat: { t: "Sussurri", s: "la chat di Solaria · la leggono tutti", url: HOME + "/?olf=falo", acts: [["reload", "reload", "Aggiorna"]] },
    posta: {
      t: "Posta",
      s: "messaggi privati",
      url: MSG_IN,
      acts: [
        ["new", "plus", "Nuovo messaggio"],
        ["inbox", "list", "In arrivo"],
        ["full", "ext", "Apri la Posta completa"],
      ],
    },
  };
  /* i luoghi del forum, per gruppo */
  var PLACES = [
    ["Il Cancello", [["Bacheca delle Stelle", 65083409], ["Presentazioni", 65115751], ["Costellazioni amiche", 65115752]]],
    ["Le Effemeridi", [["Il Libro delle Stelle", 65115753], ["Il Registro", 65115754], ["Prestavolti", 65115755], ["Legami e richieste", 65115756]]],
    ["Zodiac Academy", [["L'Orbe", 65123486], ["Jupiter Hall", 65123487], ["Biblioteca di Venere", 65123488], ["L'Osservatorio", 65123489], ["Laboratori di Marte", 65123490], ["Infermeria di Urano", 65123491], ["Lunar Leisure", 65123492], ["Lo Stadio di Pitball", 65123493], ["Il Bosco dei Lamenti", 65123494]]],
    ["Le Quattro Case", [["Casa Aer", 65123495], ["Casa Ignis", 65123496], ["Casa Terra", 65123497], ["Casa Aqua", 65123498]]],
    ["Il Regno di Solaria", [["Tucana", 65123499], ["Il Palazzo delle Anime", 65123500], ["Alestria", 65123501], ["Le Terre di Solaria", 65123502], ["Il Regno Mortale", 65123503]]],
    ["Fuori dal cielo", [["Chiacchiere sotto le stelle", 65123504], ["Giochi e contest", 65123505], ["Giocate concluse", 65123506]]],
  ];

  function orig(sel) {
    return q(".wg-topbar " + sel) || q(sel);
  }
  function num(el) {
    var m = el ? String(el.textContent || "").match(/\d+/) : null;
    return m ? +m[0] : 0;
  }
  function me() {
    var who = orig(".olf-who-t b"),
      pic = orig(".olf-who-pic img"),
      nick = orig(".nick"),
      av = orig(".avatar img");
    var n = who && who.textContent.trim() && who.textContent.trim() !== "…" ? who.textContent.trim() : nick ? nick.textContent.trim() : "";
    return { name: n, pic: (pic && pic.getAttribute("src")) || (av && av.getAttribute("src")) || "", nick: nick ? nick.textContent.trim() : "" };
  }
  function greet(h) {
    return h < 6 ? "Notte fonda" : h < 13 ? "Buongiorno" : h < 18 ? "Buon pomeriggio" : "Buonasera";
  }

  var built = false,
    box,
    btn,
    cur = "",
    timer = 0;

  function build() {
    if (built || q("#so-atlas") || B.classList.contains("guest")) return;
    var bar = q(".wg-topbar");
    if (!bar) return;
    built = true;
    H.classList.add("so-atlas");
    /* il pulsante nella barra */
    btn = d.createElement("button");
    btn.type = "button";
    btn.id = "so-atlas-btn";
    btn.className = "so-atlas-btn";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Apri l'Atlas: il menu di Solaria (Alt+A)");
    btn.innerHTML = '<span class="sab-ic">' + ico("phone") + '</span><span class="sab-t">Atlas</span><em class="sab-n" hidden>0</em><span class="sab-av"></span>';
    /* il selettore notte/giorno, accanto all'Atlas */
    var wrap = d.createElement("div");
    wrap.className = "so-bar-r";
    var tb = d.createElement("button");
    tb.type = "button";
    tb.className = "so-theme-btn";
    tb.innerHTML = '<span class="so-tw" aria-hidden="true"><i></i></span><b></b>';
    function tname() {
      var day = H.classList.contains("wg-light");
      q("b", tb).textContent = day ? "Giorno" : "Notte";
      tb.setAttribute("aria-label", day ? "Tema: giorno. Passa alla notte" : "Tema: notte. Passa al giorno");
      tb.setAttribute("aria-pressed", String(day));
    }
    tname();
    if ("MutationObserver" in window) new MutationObserver(tname).observe(H, { attributes: true, attributeFilter: ["class"] });
    tb.addEventListener("click", function () {
      var o = orig(".al-theme button");
      if (o) o.click();
      else {
        H.classList.toggle("wg-light");
        try {
          localStorage.setItem("wg-theme", H.classList.contains("wg-light") ? "light" : "dark");
        } catch (e) {}
      }
    });
    wrap.appendChild(tb);
    wrap.appendChild(btn);
    bar.appendChild(wrap);

    var grid = APPS.map(function (a) {
      return appBtn(a);
    }).join("");
    var dock = DOCK.map(function (a) {
      return appBtn(a, true);
    }).join("");
    box = d.createElement("div");
    box.id = "so-atlas";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Atlas");
    box.innerHTML =
      '<div class="sa-veil" data-close="1"></div>' +
      '<div class="sa-phone"><span class="sa-btn-l" aria-hidden="true"></span><span class="sa-btn-r" aria-hidden="true"></span><div class="sa-screen" data-v="home">' +
      '<div class="sa-wall" aria-hidden="true"></div>' +
      '<p class="sa-st"><b class="sa-time">--:--</b><span class="sa-isl" aria-hidden="true"></span><span class="sa-sig" aria-hidden="true"><i></i><i></i><i></i><i></i><em></em></span></p>' +
      /* blocco */
      '<section class="sa-v sa-lock" data-view="lock"><p class="sa-l-d"></p><p class="sa-l-t"></p><div class="sa-l-w"></div><div class="sa-l-n"></div><button type="button" class="sa-unl" data-go="home"><span></span>Tocca per aprire</button></section>' +
      /* home */
      '<section class="sa-v sa-home" data-view="home"><header class="sa-hi"><span class="sa-hi-av"></span><span class="sa-hi-t"><small></small><b></b></span><button type="button" class="sa-hi-sw" data-app="who">' + ico("swap") + "<span>Cambia</span></button></header>" +
      '<div class="sa-wid"></div><div class="sa-grid">' + grid + '</div><nav class="sa-dock">' + dock + "</nav></section>" +
      /* app */
      '<section class="sa-v sa-app" data-view="app"><header class="sa-ah"><button type="button" class="sa-back" data-go="home" aria-label="Indietro">' + ico("back") + '</button><span class="sa-at"><b></b><small></small></span><span class="sa-acts"></span></header><div class="sa-body"></div></section>' +
      '<button type="button" class="sa-bar" data-go="home" aria-label="Torna alla home dell\'Atlas"></button>' +
      "</div></div>";
    B.appendChild(box);

    btn.addEventListener("click", function () {
      open(box.hidden);
    });
    box.addEventListener("click", onClick);
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box && !box.hidden) {
        e.preventDefault();
        open(false);
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "a" || e.key === "A" || e.code === "KeyA")) {
        e.preventDefault();
        open(box.hidden);
      }
    });
    tick();
    timer = setInterval(tick, 15000);
  }
  function appBtn(a, isDock) {
    return '<button type="button" class="sa-ap" data-app="' + a[0] + '" style="--c:' + a[3] + '"><i>' + ico(a[2]) + '<em class="sa-n" hidden>0</em></i>' + (isDock ? "" : "<span>" + esc(a[1]) + "</span>") + "</button>";
  }

  /* ---------- l'ora, i numeri delle novita', chi sei ---------- */
  function tick() {
    var n = new Date(),
      hm = pad(n.getHours()) + ":" + pad(n.getMinutes());
    qa(".sa-time", box).forEach(function (x) {
      x.textContent = hm;
    });
    var tot = 0;
    [["posta", "li.av-m-msg > a"], ["notif", "a[title=Notifiche]"], ["turno", ".al-tt-btn"]].forEach(function (x) {
      var c = num(orig(x[1]));
      qa('.sa-ap[data-app="' + x[0] + '"] .sa-n', box).forEach(function (bd) {
        bd.hidden = !c;
        bd.textContent = c;
      });
      if (x[0] !== "turno") tot += c;
    });
    var em = q(".sab-n", btn);
    em.hidden = !tot;
    em.textContent = tot;
    btn.classList.toggle("has-new", tot > 0);
    var m = me(),
      av = q(".sab-av", btn);
    av.innerHTML = m.pic ? '<img src="' + esc(m.pic) + '" alt="">' : "<i>" + esc((m.name || "?").charAt(0)) + "</i>";
  }
  function lockScreen() {
    var n = new Date();
    q(".sa-l-d", box).textContent = GIORNI[n.getDay()] + " " + n.getDate() + " " + MESI[n.getMonth()];
    q(".sa-l-t", box).textContent = pad(n.getHours()) + ":" + pad(n.getMinutes());
    var w = q(".sa-l-w", box);
    if (SL.horoscope && SL.sunSign) {
      var s = mySign(),
        h = SL.horoscope(s, n);
      w.innerHTML = '<p class="sa-wk"><span>' + sym(s) + "</span>Oroscopo &middot; " + esc(s.n) + "</p><p>" + esc(h.text) + "</p>";
    }
    var msg = num(orig("li.av-m-msg > a")),
      nt = num(orig("a[title=Notifiche]")),
      tt = num(orig(".al-tt-btn")),
      l = [];
    if (msg) l.push('<p class="sa-nf" data-app="posta"><i>' + ico("mail") + "</i><span><b>Posta</b>" + msg + (msg === 1 ? " messaggio nuovo" : " messaggi nuovi") + "</span></p>");
    if (nt) l.push('<p class="sa-nf" data-app="notif"><i>' + ico("bell") + "</i><span><b>Notifiche</b>" + nt + (nt === 1 ? " novità" : " novità") + "</span></p>");
    if (tt) l.push('<p class="sa-nf" data-app="turno"><i>' + ico("hour") + "</i><span><b>Tocca a te</b>" + tt + (tt === 1 ? " giocata ti aspetta" : " giocate ti aspettano") + "</span></p>");
    q(".sa-l-n", box).innerHTML = l.join("");
  }
  function mySign() {
    var k = store("atlas-sign");
    var all = SL.SIGNS || [];
    for (var i = 0; i < all.length; i++) if (all[i].k === k) return all[i];
    return SL.sunSign(Date.now());
  }
  function homeScreen() {
    var n = new Date(),
      m = me();
    q(".sa-hi-t small", box).textContent = greet(n.getHours());
    q(".sa-hi-t b", box).textContent = m.name || "Fae senza nome";
    q(".sa-hi-av", box).innerHTML = m.pic ? '<img src="' + esc(m.pic) + '" alt="">' : "<i>" + esc((m.name || "?").charAt(0)) + "</i>";
    var w = q(".sa-wid", box),
      t = n.getTime();
    if (!SL.moonPhase) return;
    var ph = SL.moonPhase(t),
      ss = SL.sunSign(t),
      tm = SL.term ? SL.term(n) : ["", ""],
      full = SL.nextFull ? Math.ceil((SL.nextFull(t) - n) / 864e5) : 0,
      s = mySign(),
      h = SL.horoscope(s, n);
    w.innerHTML =
      '<button type="button" class="sa-w is-sky" data-app="oss"><span class="sa-wk">Stanotte</span>' + (window.SOL_MOON ? window.SOL_MOON(ph, "is-w") : "") + "<b>" + esc(ph.n) + "</b><small>Sole in " + esc(ss.n) + " &middot; luna piena " + (ph.k === "piena" ? "stanotte" : full <= 1 ? "domani" : "tra " + full + " giorni") + "</small></button>" +
      '<button type="button" class="sa-w is-horo" data-app="oroscopo"><span class="sa-wk">' + sym(s) + " " + esc(s.n) + "</span><b>" + esc(h.good.n) + "</b><small>stella favorevole di oggi</small><em>" + esc(tm[0]) + "</em></button>";
  }

  /* ---------- aprire, chiudere, cambiare schermata ---------- */
  function view(v) {
    q(".sa-screen", box).setAttribute("data-v", v);
    if (v === "lock") lockScreen();
    if (v === "home") {
      homeScreen();
      cur = "";
    }
  }
  function open(on) {
    if (!box) return;
    if (on) {
      box.hidden = false;
      H.classList.add("so-atlas-open");
      tick();
      view(store("atlas-open") ? "home" : "lock");
      requestAnimationFrame(function () {
        box.classList.add("is-on");
      });
      var f = q(store("atlas-open") ? ".sa-ap" : ".sa-unl", box);
      if (f)
        setTimeout(function () {
          f.focus();
        }, 80);
    } else {
      box.classList.remove("is-on");
      H.classList.remove("so-atlas-open");
      setTimeout(function () {
        if (!box.classList.contains("is-on")) box.hidden = true;
      }, 320);
      btn.focus();
    }
    btn.setAttribute("aria-expanded", String(on));
  }
  function later(fn) {
    open(false);
    setTimeout(fn, 120);
  }
  function go(href) {
    location.href = ROOT + href;
  }

  /* ---------- le schermate interne ---------- */
  function appView(title, sub, body, acts) {
    view("app");
    q(".sa-at b", box).textContent = title;
    q(".sa-at small", box).textContent = sub || "";
    q(".sa-acts", box).innerHTML = (acts || [])
      .map(function (a) {
        return '<button type="button" data-act="' + a[0] + '" title="' + esc(a[2]) + '" aria-label="' + esc(a[2]) + '">' + ico(a[1]) + "</button>";
      })
      .join("");
    var b = q(".sa-body", box);
    qa("iframe", b).forEach(function (f) {
      f.hidden = true;
    });
    qa(".sa-page", b).forEach(function (p) {
      p.parentNode.removeChild(p);
    });
    b.classList.remove("is-wait");
    if (body) b.insertAdjacentHTML("beforeend", '<div class="sa-page">' + body + "</div>");
  }
  function hasTag() {
    var tb = q(".container > div.tag") || q("div.tag");
    if (B.id === "board") store("has-tag", tb ? "1" : "0");
    return tb ? true : store("has-tag") !== "0";
  }
  function frame(k) {
    var A = FRAMES[k];
    if (k === "chat" && !hasTag()) {
      cur = "";
      return appView(A.t, A.s, '<div class="sa-note"><b>Sussurri dorme</b>La chat di Solaria si accende quando lo staff attiva la tagboard del forum. Nel frattempo, per parlare con qualcuno, scrivi in privato.<br><button type="button" data-app="posta">Apri la Posta</button></div>');
    }
    cur = k;
    appView(A.t, A.s, "", A.acts);
    var b = q(".sa-body", box),
      f = q('iframe[data-k="' + k + '"]', b);
    if (f) {
      f.hidden = false;
      return;
    }
    f = d.createElement("iframe");
    f.name = "sol-atlas-" + k;
    f.setAttribute("data-k", k);
    f.title = A.t;
    b.classList.add("is-wait");
    f.addEventListener("load", function () {
      b.classList.remove("is-wait");
      if (k !== "chat") return;
      var n = 0;
      (function tag() {
        try {
          var t = f.contentDocument && f.contentDocument.querySelector('[data-hub="tag"]');
          if (t) return t.click();
        } catch (e) {
          return;
        }
        if (n++ < 30) setTimeout(tag, 200);
      })();
    });
    f.src = A.url;
    b.appendChild(f);
  }
  function act(a) {
    var f = q('.sa-body iframe[data-k="' + cur + '"]', box);
    if (a === "full") return (location.href = MSG_IN);
    if (!f) return;
    q(".sa-body", box).classList.add("is-wait");
    if (a === "new") f.src = MSG_NEW;
    else if (a === "inbox") f.src = MSG_IN;
    else f.src = FRAMES[cur].url;
  }
  function places() {
    var S = (window.WG_CONFIG && window.WG_CONFIG.sections) || {};
    var h = PLACES.map(function (g) {
      return (
        '<p class="sa-gh">' + esc(g[0]) + "</p><ul class=\"sa-pl\">" +
        g[1]
          .map(function (s) {
            var c = S["f" + s[1]] || {},
              im = c.img ? String(c.img).replace(/([?&]w=)\d+/, "$1200") : "";
            return '<li><a href="' + ROOT + "/?f=" + s[1] + '"><span class="sa-pl-i"' + (im ? ' style="background-image:url(' + esc(im) + ')"' : "") + '></span><span><b>' + esc(s[0]) + "</b>" + (c.quote ? "<small>" + esc(c.quote) + "</small>" : "") + "</span></a></li>";
          })
          .join("") +
        "</ul>"
      );
    }).join("");
    appView("Luoghi", "tutto il forum, a portata di dito", h);
  }
  function horo(k) {
    if (!SL.SIGNS) return;
    if (k) store("atlas-sign", k);
    var s = mySign(),
      n = new Date(),
      h = SL.horoscope(s, n),
      e = SL.EL[s.el] || {};
    var chips = SL.SIGNS.map(function (x) {
      return '<button type="button" data-sign="' + x.k + '"' + (x.k === s.k ? ' aria-pressed="true"' : "") + ' title="' + esc(x.n) + '">' + sym(x) + "</button>";
    }).join("");
    function st(v) {
      var o = "";
      for (var i = 1; i <= 5; i++) o += '<i class="' + (i <= v ? "on" : "") + '"></i>';
      return o;
    }
    var body =
      '<div class="sa-hz">' + chips + "</div>" +
      '<div class="sa-ho" style="--ec:' + (e.c || "#d6b06c") + '"><p class="sa-ho-g">' + sym(s) + '</p><p class="sa-ho-n">' + esc(s.n) + "<small>" + esc(e.n || "") + " &middot; " + esc(s.ruler || "") + "</small></p>" +
      '<p class="sa-ho-t">' + esc(h.text) + "</p>" +
      '<dl class="sa-ho-m"><div><dt>Fortuna</dt><dd>' + st(h.luck) + "</dd></div><div><dt>Amore</dt><dd>" + st(h.love) + "</dd></div><div><dt>Potere</dt><dd>" + st(h.power) + "</dd></div></dl>" +
      '<p class="sa-ho-f"><span><b>Favorevole</b>' + esc(h.good.n) + "</span><span><b>Avversa</b>" + esc(h.bad.n) + "</span><span><b>Colore</b>" + esc(h.color) + "</span><span><b>Numero</b>" + h.num + "</span></p></div>" +
      '<a class="sa-more" href="' + ROOT + '/?sol=firmamento">Apri l’Osservatorio</a>';
    appView("Oroscopo", "dall’Osservatorio · " + GIORNI[n.getDay()] + " " + n.getDate() + " " + MESI[n.getMonth()], body);
  }
  function menuList(title, sub, sel, extra) {
    var items = qa(sel)
      .map(function (a) {
        var t = (a.textContent || "").replace(/\s+/g, " ").trim(),
          href = a.getAttribute("href") || "";
        if (!t || !href || href === "#" || /^javascript:/i.test(href)) return "";
        return '<li><a href="' + esc(href) + '"' + (a.target === "_blank" ? ' target="_blank" rel="noopener"' : "") + "><span><b>" + esc(t) + "</b></span><i>" + ico("back") + "</i></a></li>";
      })
      .filter(Boolean);
    appView(title, sub, (extra || "") + (items.length ? '<ul class="sa-ls">' + items.join("") + "</ul>" : '<p class="sa-empty">Niente da mostrare.</p>'));
  }
  function settings() {
    var day = H.classList.contains("wg-light");
    var ex =
      '<div class="sa-set"><button type="button" class="sa-tg" data-act="tema" aria-pressed="' + String(day) + '"><span><b>Giorno</b><small>la luce del mattino</small></span><i></i></button></div>';
    var sel = ".wg-topbar li.av-m-account > ul a, .wg-topbar li.av-m-admin > ul a, .wg-topbar li.av-m-ff > ul a";
    menuList("Impostazioni", "account, aspetto e ForumFree", sel, ex + '<p class="sa-gh">Account e forum</p>');
  }

  function onClick(e) {
    var t = e.target;
    if (t.closest("[data-close]")) return open(false);
    var g = t.closest("[data-go]");
    if (g) {
      if (g.getAttribute("data-go") === "home") store("atlas-open", "1");
      return view(g.getAttribute("data-go"));
    }
    var sg = t.closest("[data-sign]");
    if (sg) return horo(sg.getAttribute("data-sign"));
    var ac = t.closest("[data-act]");
    if (ac) {
      var a = ac.getAttribute("data-act");
      if (a === "tema") {
        var o = orig(".al-theme button");
        if (o) o.click();
        setTimeout(function () {
          ac.setAttribute("aria-pressed", String(H.classList.contains("wg-light")));
        }, 60);
        return;
      }
      return act(a);
    }
    var ap = t.closest("[data-app]");
    if (!ap) return;
    e.preventDefault();
    var k = ap.getAttribute("data-app"),
      o2;
    store("atlas-open", "1");
    if (FRAMES[k]) return frame(k);
    if (LINKS[k]) return later(function () {
      go(LINKS[k]);
    });
    if (k === "luoghi") return places();
    if (k === "oroscopo") return horo();
    if (k === "set") return settings();
    if (k === "disc") return menuList("Discussioni", "quello che si muove nel forum", ".wg-topbar li.av-m-disc > ul a");
    if (k === "utenti") return menuList("Utenti", "chi c'è e chi c'è stato", ".wg-topbar li.av-m-users > ul a");
    if (k === "cerca")
      return later(function () {
        d.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
      });
    if (k === "profilo")
      return later(function () {
        (o2 = q("#al-side-tab")) && o2.click();
      });
    var map = { notif: "a[title=Notifiche]", turno: ".al-tt-btn", who: ".olf-who-btn" };
    if (map[k])
      later(function () {
        (o2 = orig(map[k])) && o2.click();
      });
  }

  /* ---------- avvio: quando il motore ha costruito la barra ---------- */
  function boot() {
    try {
      build();
    } catch (e) {
      H.classList.remove("so-atlas");
    }
  }
  function run(W) {
    W.after = W.after || [];
    W.after.push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  var tries = 0;
  (function wait() {
    boot();
    if (!built && tries++ < 40) setTimeout(wait, 250);
    if (!built && tries >= 40) H.classList.remove("so-atlas");
  })();
  window.SOL_ATLAS = {
    open: function () {
      open(true);
    },
    app: function (k) {
      open(true);
      store("atlas-open", "1");
      var b = q('[data-app="' + k + '"]', box);
      if (b) b.click();
    },
  };
})();

/* =====================================================================
   SOLARIA - la testata della homepage: Zodiac Academy di notte, disegnata con il codice
   Il cielo, la luna nella fase vera, le montagne, il campus con la cupola d'oro dell'Orbe,
   le finestre accese, il lago che riflette tutto, la nebbia e gli alberi.
   Sopra, la magia: il cursore lascia scie dell'Elemento scelto (Fuoco, Acqua, Aria, Terra),
   un clic lancia un incantesimo. Gli Elementi si alternano da soli finche' non ne scegli uno.
   Di giorno la stessa scena all'ora d'oro, con il sole basso dietro le torri.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement;
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SL = window.SOL || {};
  var EL = {
    fuoco: { n: "Fuoco", c: [255, 128, 64], hex: "#ff8040", g: "△" },
    acqua: { n: "Acqua", c: [96, 170, 255], hex: "#60aaff", g: "▽" },
    aria: { n: "Aria", c: [214, 228, 255], hex: "#d6e4ff", g: "△" },
    terra: { n: "Terra", c: [140, 214, 112], hex: "#8cd670", g: "▽" },
  };
  var ORDER = ["fuoco", "acqua", "aria", "terra"];

  /* un generatore di numeri sempre uguale, cosi' il campus e' sempre lo stesso */
  var seed = 7;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function r1(n) {
    return Math.round(n * 10) / 10;
  }

  /* ---------- il campus ---------- */
  function win(x, y, w, h, cls) {
    var a = w / 2;
    return '<path class="w' + (cls || "") + '" style="--d:' + r1(rnd() * 6) + 's" d="M' + r1(x) + " " + r1(y + h) + "V" + r1(y + a) + "Q" + r1(x) + " " + r1(y) + " " + r1(x + a) + " " + r1(y - a * 0.6) + "Q" + r1(x + w) + " " + r1(y) + " " + r1(x + w) + " " + r1(y + a) + "V" + r1(y + h) + 'Z"/>';
  }
  function windows(x0, x1, y0, y1, gx, gy, w, h, p) {
    var s = "";
    for (var y = y0; y < y1; y += gy)
      for (var x = x0; x < x1; x += gx) if (rnd() < p) s += win(x, y, w, h, rnd() < 0.18 ? " is-f" : rnd() < 0.5 ? "" : " is-d");
    return s;
  }
  function tower(x, w, top, spire, ground) {
    var s = '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + (ground - top) + '"/>';
    s += '<path d="M' + (x - 4) + " " + top + "L" + (x + w / 2) + " " + (top - spire) + "L" + (x + w + 4) + " " + top + 'Z"/>';
    s += '<rect x="' + (x - 6) + '" y="' + (top - 4) + '" width="' + (w + 12) + '" height="8"/>';
    /* i pinnacoli */
    s += '<path d="M' + (x - 6) + " " + (top - 4) + "l4 -22 4 22zM" + (x + w - 2) + " " + (top - 4) + "l4 -22 4 22z" + '"/>';
    return s;
  }
  function campus() {
    seed = 7;
    var G = 620,
      sil = "",
      lit = "";
    /* le ali basse */
    sil += '<rect x="250" y="548" width="1100" height="' + (G - 548) + '"/>';
    sil += '<path d="M250 548L300 512L560 512L600 548ZM1000 548L1040 512L1300 512L1350 548Z"/>';
    lit += windows(268, 560, 562, 610, 18, 24, 6, 12, 0.5) + windows(1040, 1335, 562, 610, 18, 24, 6, 12, 0.5);
    /* la grande sala dietro l'Orbe */
    sil += '<rect x="560" y="500" width="480" height="' + (G - 500) + '"/><path d="M548 500L800 430L1052 500Z"/>';
    lit += windows(580, 1030, 514, 600, 24, 30, 7, 15, 0.45);
    /* le due torri maestre */
    sil += tower(580, 66, 268, 118, G) + tower(954, 66, 268, 118, G);
    lit += windows(592, 640, 292, 600, 16, 34, 6, 13, 0.42) + windows(966, 1014, 292, 600, 16, 34, 6, 13, 0.42);
    /* la torre dell'orologio a sinistra */
    sil += tower(372, 54, 352, 92, G);
    lit += '<circle class="w is-c" cx="399" cy="384" r="15"/>' + windows(382, 418, 420, 600, 14, 34, 5, 12, 0.45);
    /* la torre dell'Osservatorio a destra, con la sua cupola */
    sil += '<rect x="1196" y="402" width="76" height="' + (G - 402) + '"/><path d="M1190 404A44 44 0 0 1 1278 404Z"/>';
    lit += '<path class="w is-s" d="M1231 362h6v40h-6z"/>' + windows(1208, 1262, 424, 600, 18, 32, 6, 12, 0.5);
    /* torrette lontane */
    sil += tower(178, 38, 470, 60, G) + tower(1440, 38, 452, 66, G) + tower(262, 30, 500, 48, G) + tower(1340, 30, 492, 52, G);
    /* l'Orbe: la cupola d'oro */
    var orb =
      '<g class="sh-orb">' +
      '<rect class="ob-drum" x="712" y="470" width="176" height="150"/>' +
      '<path class="ob-dome" d="M700 472A100 136 0 0 1 900 472Z"/>' +
      '<path class="ob-rib" d="M800 336V472M750 352Q742 410 744 472M850 352Q858 410 856 472M716 412Q720 444 720 472M884 412Q880 444 880 472"/>' +
      '<rect class="ob-ring" x="694" y="466" width="212" height="10"/>' +
      '<rect class="ob-lan" x="788" y="306" width="24" height="32"/><path class="ob-lan" d="M784 308L800 268L816 308Z"/><circle class="ob-star" cx="800" cy="262" r="4"/>' +
      windows(730, 878, 494, 600, 22, 46, 8, 24, 0.9).replace(/class="w/g, 'class="w is-o') +
      "</g>";
    return { sil: sil, lit: lit, orb: orb };
  }
  function far() {
    seed = 21;
    var p = "M0 620",
      x = 0;
    while (x < 1600) {
      x += 60 + rnd() * 90;
      p += "L" + r1(x) + " " + r1(430 + rnd() * 150);
    }
    p += "L1600 620Z";
    var p2 = "M0 620",
      x2 = 0;
    while (x2 < 1600) {
      x2 += 40 + rnd() * 70;
      p2 += "L" + r1(x2) + " " + r1(520 + rnd() * 80);
    }
    p2 += "L1600 620Z";
    return '<path class="m1" d="' + p + '"/><path class="m2" d="' + p2 + '"/>';
  }
  function trees() {
    seed = 99;
    var s = "";
    function pine(x, h, base) {
      var w = h * 0.34,
        p = "M" + r1(x) + " " + r1(base - h);
      for (var i = 1; i <= 5; i++) {
        var yy = base - h + (h * i) / 5.4,
          ww = (w * i) / 5;
        p += "L" + r1(x + ww) + " " + r1(yy) + "L" + r1(x + ww * 0.45) + " " + r1(yy);
      }
      p += "L" + r1(x + w * 0.2) + " " + base + "L" + r1(x - w * 0.2) + " " + base;
      for (var j = 5; j >= 1; j--) {
        var y2 = base - h + (h * j) / 5.4,
          w2 = (w * j) / 5;
        p += "L" + r1(x - w2 * 0.45) + " " + r1(y2) + "L" + r1(x - w2) + " " + r1(y2);
      }
      return '<path d="' + p + 'Z"/>';
    }
    for (var a = -20; a < 470; a += 26 + rnd() * 30) s += pine(a, 150 + rnd() * 200, 760 + rnd() * 30);
    for (var b = 1150; b < 1640; b += 26 + rnd() * 30) s += pine(b, 150 + rnd() * 200, 760 + rnd() * 30);
    s += '<path d="M0 900V770Q200 740 420 776T800 790T1200 772T1600 780V900Z"/>';
    return s;
  }

  /* ---------- la luna nella fase vera ---------- */
  function moon() {
    var ph = SL.moonPhase ? SL.moonPhase(Date.now()) : null;
    return ph && window.SOL_MOON ? window.SOL_MOON(ph, "sh-moon-s") : "";
  }

  /* ---------- costruire la scena ---------- */
  function build(box) {
    var c = campus();
    var glints = "";
    seed = 33;
    for (var g = 0; g < 26; g++) {
      var gx = 520 + rnd() * 560,
        gy = 640 + rnd() * 120,
        gw = 10 + rnd() * 50;
      glints += '<rect class="gl" style="--d:' + r1(rnd() * 5) + 's" x="' + r1(gx) + '" y="' + r1(gy) + '" width="' + r1(gw) + '" height="1.4"/>';
    }
    var acad =
      '<svg class="sh-acad" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<defs><linearGradient id="sh-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b0"/><stop offset=".45" stop-color="#e0a94e"/><stop offset="1" stop-color="#6e4212"/></linearGradient>' +
      '<radialGradient id="sh-halo"><stop offset="0" stop-color="var(--sh-el)" stop-opacity=".5"/><stop offset="1" stop-color="var(--sh-el)" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sh-water" x1="0" y1="620" x2="0" y2="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--sh-w1)"/><stop offset="1" stop-color="var(--sh-w2)"/></linearGradient>' +
      '<linearGradient id="sh-rm" x1="0" y1="620" x2="0" y2="820" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<mask id="sh-rmask" maskUnits="userSpaceOnUse" x="0" y="620" width="1600" height="280"><rect x="0" y="620" width="1600" height="280" fill="url(#sh-rm)"/></mask>' +
      '<filter id="sh-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="sh-wave"><feTurbulence type="fractalNoise" baseFrequency=".004 .09" numOctaves="1" seed="3"><animate attributeName="seed" values="3;9;3" dur="9s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs>' +
      '<ellipse class="sh-halo" cx="800" cy="430" rx="460" ry="300" fill="url(#sh-halo)"/>' +
      '<g class="sh-main"><g class="sh-sil">' + c.sil + "</g>" + c.orb + '<g class="sh-lit" filter="url(#sh-glow)">' + c.lit + "</g></g>" +
      '<rect class="sh-water" x="0" y="619" width="1600" height="281" fill="url(#sh-water)"/>' +
      '<g class="sh-refl" mask="url(#sh-rmask)" filter="url(#sh-wave)"><g transform="translate(0 1240) scale(1 -1)"><g class="sh-sil">' + c.sil + "</g>" + c.orb + '<g class="sh-lit">' + c.lit + "</g></g></g>" +
      '<g class="sh-gls">' + glints + "</g></svg>";
    box.innerHTML =
      '<div class="sh-sky"></div><canvas class="sh-stars"></canvas>' +
      '<div class="sh-aur" data-depth="3"><i></i><i></i><i></i></div>' +
      '<div class="sh-sun" data-depth="4"></div><div class="sh-lum" data-depth="5">' + moon() + "</div>" +
      '<svg class="sh-far" data-depth="8" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + far() + "</svg>" +
      '<div class="sh-l2" data-depth="16">' + acad + "</div>" +
      '<div class="sh-mist"><i></i><i></i></div>' +
      '<svg class="sh-trees" data-depth="34" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + trees() + "</svg>" +
      '<canvas class="sh-fx"></canvas><div class="sh-cur"></div><div class="sh-vig"></div>';
  }

  /* ---------- le stelle ---------- */
  function stars(cv, host) {
    var ctx = cv.getContext("2d"),
      S = [],
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1),
      shoot = null;
    function size() {
      W = host.clientWidth;
      Hh = host.clientHeight;
      cv.width = W * dpr;
      cv.height = Hh * dpr;
      cv.style.width = W + "px";
      cv.style.height = Hh + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      S = [];
      var n = Math.round((W * Hh) / 5200);
      for (var i = 0; i < n; i++) S.push({ x: Math.random() * W, y: Math.random() * Hh * 0.62, r: Math.random() * 1.2 + 0.2, a: Math.random(), s: 0.004 + Math.random() * 0.014 });
    }
    size();
    window.addEventListener("resize", size);
    return function draw(t, day) {
      ctx.clearRect(0, 0, W, Hh);
      if (day) return;
      for (var i = 0; i < S.length; i++) {
        var s = S[i];
        s.a += s.s;
        var al = 0.35 + 0.65 * Math.abs(Math.sin(s.a));
        ctx.globalAlpha = al * (1 - s.y / (Hh * 0.7));
        ctx.fillStyle = "#fff6e6";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * W * 0.7, y: Math.random() * Hh * 0.25, l: 0 };
      if (shoot) {
        shoot.l += 1;
        var p = shoot.l / 40,
          x = shoot.x + p * 260,
          y = shoot.y + p * 110;
        var g = ctx.createLinearGradient(x - 90, y - 38, x, y);
        g.addColorStop(0, "rgba(255,246,230,0)");
        g.addColorStop(1, "rgba(255,246,230," + (1 - p) + ")");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x - 90, y - 38);
        ctx.lineTo(x, y);
        ctx.stroke();
        if (shoot.l > 40) shoot = null;
      }
    };
  }

  /* ---------- la magia: particelle dell'Elemento ---------- */
  function magic(cv, host, getEl) {
    var ctx = cv.getContext("2d"),
      P = [],
      R = [],
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1);
    function size() {
      W = host.clientWidth;
      Hh = host.clientHeight;
      cv.width = W * dpr;
      cv.height = Hh * dpr;
      cv.style.width = W + "px";
      cv.style.height = Hh + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    window.addEventListener("resize", size);
    function add(x, y, burst) {
      var k = getEl(),
        n = burst ? 70 : 2;
      for (var i = 0; i < n && P.length < 520; i++) {
        var a = Math.random() * 6.283,
          sp = burst ? 1.5 + Math.random() * 5 : Math.random() * 0.8;
        var p = { k: k, x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 0, m: (burst ? 60 : 70) + Math.random() * 70, r: 1 + Math.random() * 2.6, rot: Math.random() * 6.283, w: (Math.random() - 0.5) * 0.2, ang: a };
        if (!burst) {
          if (k === "fuoco") p.vy = -0.6 - Math.random() * 1.2;
          if (k === "acqua") p.vy = 0.8 + Math.random() * 1.4;
          if (k === "terra") {
            p.vx = 0.6 + Math.random() * 0.8;
            p.vy = 0.3 + Math.random() * 0.5;
            p.r += 1.2;
          }
        }
        P.push(p);
      }
      if (burst) R.push({ x: x, y: y, l: 0, k: k });
    }
    /* la magia che si alza da sola dal campus */
    function ambient() {
      var k = getEl();
      if (P.length > 260) return;
      var x = W * (0.3 + Math.random() * 0.4),
        y = Hh * (0.5 + Math.random() * 0.2);
      if (k === "acqua") y = Hh * (0.05 + Math.random() * 0.3);
      if (k === "terra") {
        x = Math.random() * W * 0.3;
        y = Hh * (0.2 + Math.random() * 0.5);
      }
      if (k === "aria") {
        x = -10;
        y = Hh * (0.15 + Math.random() * 0.55);
      }
      var p = { k: k, x: x, y: y, vx: (Math.random() - 0.5) * 0.4, vy: -0.3 - Math.random() * 0.6, l: 0, m: 140 + Math.random() * 120, r: 0.8 + Math.random() * 2, rot: Math.random() * 6.283, w: (Math.random() - 0.5) * 0.04, ang: Math.random() * 6.283 };
      if (k === "acqua") {
        p.vy = 0.5 + Math.random() * 0.6;
        p.vx = (Math.random() - 0.5) * 0.2;
      }
      if (k === "terra") {
        p.vx = 0.5 + Math.random() * 0.6;
        p.vy = 0.15 + Math.random() * 0.3;
        p.r += 1.5;
      }
      if (k === "aria") {
        p.vx = 1.6 + Math.random() * 1.6;
        p.vy = (Math.random() - 0.5) * 0.3;
        p.m = 260;
      }
      P.push(p);
    }
    function draw() {
      ctx.clearRect(0, 0, W, Hh);
      ctx.globalCompositeOperation = "lighter";
      for (var i = P.length - 1; i >= 0; i--) {
        var p = P[i],
          e = EL[p.k],
          c = e.c;
        p.l++;
        if (p.l > p.m) {
          P.splice(i, 1);
          continue;
        }
        var life = 1 - p.l / p.m;
        if (p.k === "fuoco") {
          p.vy -= 0.012;
          p.vx += Math.sin(p.l * 0.15 + p.rot) * 0.04;
        } else if (p.k === "acqua") {
          p.vy += 0.03;
          if (p.y > Hh * 0.74 && p.vy > 0) {
            if (Math.random() < 0.35) R.push({ x: p.x, y: Hh * 0.74 + Math.random() * Hh * 0.18, l: 0, k: "acqua", s: 1 });
            P.splice(i, 1);
            continue;
          }
        } else if (p.k === "aria") {
          p.ang += 0.05 + p.w;
          p.vx += Math.cos(p.ang) * 0.06;
          p.vy += Math.sin(p.ang) * 0.06;
        } else {
          p.rot += p.w + 0.02;
          p.vy += 0.006;
          p.vx += Math.sin(p.l * 0.05) * 0.02;
        }
        p.vx *= 0.985;
        p.vy *= p.k === "acqua" ? 0.995 : 0.985;
        p.x += p.vx;
        p.y += p.vy;
        var a = Math.min(1, life * 1.4);
        if (p.k === "terra") {
          ctx.globalCompositeOperation = "source-over";
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a * 0.85 + ")";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.8, p.r * 0.8, 0, 0, 6.283);
          ctx.fill();
          ctx.restore();
          ctx.globalCompositeOperation = "lighter";
        } else if (p.k === "aria") {
          ctx.strokeStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a * 0.5 + ")";
          ctx.lineWidth = p.r * 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x - p.vx * 6, p.y - p.vy * 6);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        } else {
          var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          g.addColorStop(0, "rgba(255,255,255," + a * 0.9 + ")");
          g.addColorStop(0.25, "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a * 0.8 + ")");
          g.addColorStop(1, "rgba(" + c[0] + "," + c[1] + "," + c[2] + ",0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 4, 0, 6.283);
          ctx.fill();
        }
      }
      for (var j = R.length - 1; j >= 0; j--) {
        var r = R[j],
          cc = EL[r.k].c;
        r.l++;
        var mx = r.s ? 26 : 60;
        if (r.l > mx) {
          R.splice(j, 1);
          continue;
        }
        var t = r.l / mx;
        ctx.strokeStyle = "rgba(" + cc[0] + "," + cc[1] + "," + cc[2] + "," + (1 - t) * (r.s ? 0.5 : 0.8) + ")";
        ctx.lineWidth = r.s ? 1 : 2 * (1 - t) + 0.5;
        ctx.beginPath();
        if (r.s) ctx.ellipse(r.x, r.y, 4 + t * 30, 1 + t * 6, 0, 0, 6.283);
        else ctx.arc(r.x, r.y, 10 + t * 140, 0, 6.283);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    }
    return { add: add, ambient: ambient, draw: draw };
  }

  /* ---------- avvio ---------- */
  function start() {
    var box = d.querySelector("[data-sol-hero]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var hero = box.closest(".so-hero") || box.parentNode;
    build(box);
    var cur = "fuoco",
      chosen = false,
      i0 = 0;
    try {
      var st = sessionStorage.getItem("sol:hero-el");
      if (st && EL[st]) {
        cur = st;
        chosen = true;
      }
    } catch (e) {}
    var picker = hero.querySelector(".so-hero-els");
    function setEl(k, byUser) {
      cur = k;
      hero.style.setProperty("--sh-el", EL[k].hex);
      hero.setAttribute("data-el", k);
      if (picker)
        Array.prototype.forEach.call(picker.querySelectorAll("button[data-el]"), function (b) {
          b.setAttribute("aria-pressed", String(b.getAttribute("data-el") === k));
        });
      if (byUser) {
        chosen = true;
        try {
          sessionStorage.setItem("sol:hero-el", k);
        } catch (e) {}
      }
    }
    setEl(cur);
    if (picker)
      picker.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-el]");
        if (!b) return;
        setEl(b.getAttribute("data-el"), true);
        var r = hero.getBoundingClientRect(),
          br = b.getBoundingClientRect();
        if (fx) fx.add(br.left + br.width / 2 - r.left, br.top - r.top, true);
        hero.classList.remove("is-cast");
        void hero.offsetWidth;
        hero.classList.add("is-cast");
      });
    var starDraw = stars(box.querySelector(".sh-stars"), box),
      fx = RM ? null : magic(box.querySelector(".sh-fx"), box, function () {
        return cur;
      }),
      curEl = box.querySelector(".sh-cur"),
      lay = Array.prototype.slice.call(box.querySelectorAll("[data-depth]"));
    var mx = 0.5,
      my = 0.5,
      tx = 0.5,
      ty = 0.5,
      vis = true,
      last = 0,
      frame = 0;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      if (curEl) curEl.style.transform = "translate(" + (e.clientX - r.left) + "px," + (e.clientY - r.top) + "px)";
      hero.classList.add("is-hover");
      if (fx && !e.target.closest("a, button, .so-eph")) fx.add(e.clientX - r.left, e.clientY - r.top, false);
    });
    hero.addEventListener("pointerleave", function () {
      hero.classList.remove("is-hover");
      tx = 0.5;
      ty = 0.5;
    });
    hero.addEventListener("click", function (e) {
      if (!fx || e.target.closest("a, button, .so-eph")) return;
      var r = hero.getBoundingClientRect();
      fx.add(e.clientX - r.left, e.clientY - r.top, true);
      hero.classList.remove("is-cast");
      void hero.offsetWidth;
      hero.classList.add("is-cast");
    });
    if ("IntersectionObserver" in window)
      new IntersectionObserver(function (en) {
        vis = en[0].isIntersecting;
      }).observe(hero);
    function loop(t) {
      requestAnimationFrame(loop);
      if (!vis || d.hidden) return;
      frame++;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      lay.forEach(function (el) {
        var dd = +el.getAttribute("data-depth") || 10;
        el.style.transform = "translate3d(" + ((0.5 - mx) * dd).toFixed(2) + "px," + ((0.5 - my) * dd * 0.4).toFixed(2) + "px,0)";
      });
      if (frame % 2 === 0) starDraw(t, H.classList.contains("wg-light"));
      if (fx) {
        if (frame % 6 === 0) fx.ambient();
        fx.draw();
      }
      if (!chosen && t - last > 8000) {
        last = t;
        if (t > 1000) setEl(ORDER[(ORDER.indexOf(cur) + 1) % 4]);
      }
    }
    if (RM) starDraw(0, H.classList.contains("wg-light"));
    else requestAnimationFrame(loop);
  }
  function run(W) {
    W.after = W.after || [];
    W.after.push(start);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start);
  else start();
  setTimeout(start, 1500);
})();

/* =====================================================================
   SOLARIA - le tavole dei gruppi e la Coppa delle Case
   Ogni gruppo di sezioni diventa una tavola incorniciata, tutte uguali: angoli d'oro,
   un filo interno, qualche stella, un sigillo astronomico col numero del capitolo,
   il conto dei luoghi e delle discussioni. Le sezioni hanno tutte lo stesso biglietto
   e le righe sono sempre piene. Le Quattro Case portano la Coppa nei loro biglietti.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    B = d.body;
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function two(n) {
    return ("0" + n).slice(-2);
  }
  var SIGNS = ["\u2648", "\u2649", "\u264a", "\u264b", "\u264c", "\u264d", "\u264e", "\u264f", "\u2650", "\u2651", "\u2652", "\u2653"];

  /* ---------- il sigillo: anelli, tacche, i dodici segni, il numero ---------- */
  function seal(n, seed) {
    var s = seed || 7;
    function R() {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    }
    function P(a, r) {
      return (100 + Math.cos(a) * r).toFixed(1) + " " + (100 + Math.sin(a) * r).toFixed(1);
    }
    var o = "",
      k,
      a;
    for (k = 0; k < 72; k++) {
      a = (k * Math.PI) / 36;
      var big = k % 6 === 0;
      o += '<path class="t' + (big ? " is-b" : "") + '" d="M' + P(a, big ? 88 : 91) + "L" + P(a, 96) + '"/>';
    }
    for (k = 0; k < 12; k++) {
      a = (k * Math.PI) / 6;
      o += '<path class="t" d="M' + P(a, 58) + "L" + P(a, 66) + '"/>';
      o += '<text class="g" x="' + P(a + Math.PI / 12, 76).split(" ")[0] + '" y="' + P(a + Math.PI / 12, 76).split(" ")[1] + '">' + SIGNS[k] + "\ufe0e</text>";
    }
    var st = [],
      pts = [];
    for (k = 0; k < 5; k++) {
      var aa = (3 * Math.PI) / 4 + (k - 2) * 0.2 + (R() - 0.5) * 0.12,
        rr = 108 + R() * 26;
      st.push(P(aa, rr));
    }
    st.forEach(function (p) {
      pts.push(p);
    });
    var stars = st
      .map(function (p, i) {
        var xy = p.split(" ");
        return '<circle class="c" cx="' + xy[0] + '" cy="' + xy[1] + '" r="' + (i % 2 ? 1.4 : 2.2) + '"/>';
      })
      .join("");
    return (
      '<svg viewBox="0 0 200 200" aria-hidden="true">' +
      '<circle class="r is-b" cx="100" cy="100" r="96"/><circle class="r" cx="100" cy="100" r="88"/><circle class="r" cx="100" cy="100" r="66"/><circle class="r" cx="100" cy="100" r="58"/><circle class="r" cx="100" cy="100" r="40" stroke-dasharray="1 4"/>' +
      o +
      '<path class="k" d="M' + pts.join("L") + '"/>' + stars +
      '<text class="n" x="100" y="104">' + esc(n) + "</text></svg>"
    );
  }

  /* ---------- le tavole ---------- */
  function plates() {
    if (!d.querySelector(".board")) return;
    var all = qa(".board>li.skin_tbl");
    all.forEach(function (li, gi) {
      var ul = q(".big_list", li),
        cards = ul ? qa(":scope > li.wg-card", ul) : [],
        h = q(".mback_center", li),
        k = h ? (h.getAttribute("data-k") || "").replace(/\D/g, "") : "",
        num = k || two(gi + 1),
        name = (q(".mtitle", li) || {}).textContent || "";
      name = name.trim();
      if (B.id === "forum") name = (d.title.split(" - ")[0] || name).trim();
      if (!q(":scope > .so-deco", li)) {
        var dots = "",
          s = (+num || gi + 1) * 97;
        for (var i = 0; i < 16; i++) {
          s = (s * 9301 + 49297) % 233280;
          var x = (s / 233280) * 100;
          s = (s * 9301 + 49297) % 233280;
          var y = (s / 233280) * 100;
          s = (s * 9301 + 49297) % 233280;
          dots += '<s style="--x:' + x.toFixed(1) + "%;--y:" + y.toFixed(1) + "%;--s:" + (1 + (s % 3) * 0.6).toFixed(1) + "px;--d:-" + (s % 40) / 10 + 's"></s>';
        }
        li.insertAdjacentHTML("afterbegin", '<div class="so-deco" aria-hidden="true"><b></b><b></b><b></b><b></b>' + dots + '<div class="so-seal">' + seal(num, (+num || gi + 1) * 31) + "</div></div>");
      }
      if (gi > 0 && !q(":scope > .so-sep", li)) li.insertAdjacentHTML("afterbegin", '<div class="so-sep" aria-hidden="true"><i></i><b>\u2726\ufe0e</b><i></i></div>');
      /* il conto: luoghi, discussioni, risposte */
      if (h && cards.length && !q(".so-cat-meta", h)) {
        var t = 0,
          r = 0;
        cards.forEach(function (c) {
          var m = ((q(".wg-count", c) || {}).textContent || "").match(/(\d+)\D+(\d+)/);
          if (m) {
            t += +m[1];
            r += +m[2];
          }
        });
        h.insertAdjacentHTML(
          "beforeend",
          '<p class="so-cat-meta"><span><b>' + cards.length + "</b> " + (cards.length === 1 ? "luogo" : "luoghi") + "</span><i></i><span><b>" + t + "</b> " + (t === 1 ? "discussione" : "discussioni") + "</span><i></i><span><b>" + r + "</b> " + (r === 1 ? "risposta" : "risposte") + "</span></p>",
        );
      }
      /* le righe sempre piene */
      var n = cards.length;
      cards.forEach(function (c, i) {
        var sp = 4;
        if (n === 1) sp = 12;
        else if (n === 2) sp = 6;
        else if (n === 4) sp = 3;
        else if (n % 3 === 2 && i >= n - 2) sp = 6;
        else if (n % 3 === 1 && i >= n - 4) sp = 3;
        c.setAttribute("data-span", sp);
        if (!q(".so-card-n", c)) c.insertAdjacentHTML("afterbegin", '<span class="so-card-n" aria-hidden="true">' + two(i + 1) + '</span><span class="so-card-go" aria-hidden="true">Entra</span>');
        if (!q(".so-sheen", c)) c.insertAdjacentHTML("afterbegin", '<i class="so-sheen" aria-hidden="true"></i>');
        var top = q(".wg-card-top", c);
        var cfg = ((window.WG_CONFIG && window.WG_CONFIG.sections) || {})[c.id] || {};
        if (top && !q(".so-card-k", c)) top.insertAdjacentHTML("afterbegin", '<span class="so-card-k">' + esc(cfg.kick || name + " \u00b7 N\u00b0 " + two(i + 1)) + "</span>");
      });
    });
  }

  /* ---------- la Coppa dentro le Quattro Case ---------- */
  var KEY = { f65123495: "aer", f65123496: "ignis", f65123497: "terra", f65123498: "aqua" };
  function cup() {
    if (B.id !== "board") return;
    var src = q("[data-sol-cup]"),
      cards = qa(".av-cat-le-quattro-case li.wg-card");
    if (!cards.length || q(".so-hcup")) return;
    var pts = {};
    String((src && src.getAttribute("data-sol-cup")) || "")
      .split(/[,;]/)
      .forEach(function (p) {
        var m = p.match(/([a-z]+)\s*:\s*(-?\d+)/i);
        if (m) pts[m[1].toLowerCase()] = +m[2];
      });
    var ks = cards.map(function (li) {
        return KEY[li.id];
      }),
      vals = ks.map(function (k) {
        return pts[k] || 0;
      }),
      max = Math.max.apply(null, vals.concat([0])),
      sorted = vals.slice().sort(function (a, b) {
        return b - a;
      }),
      leaders = vals.filter(function (v) {
        return v === max;
      }).length;
    cards.forEach(function (li, i) {
      var k = ks[i],
        v = vals[i],
        rank = sorted.indexOf(v) + 1;
      if (!k) return;
      var lead = max > 0 && v === max && leaders === 1;
      li.classList.toggle("is-lead", lead);
      var html =
        '<div class="so-hcup">' +
        '<span class="so-hcup-p"><b>' + v + "</b><small>punti</small></span>" +
        '<span class="so-hcup-r">' + (max > 0 ? rank + "\u00aa" : "&mdash;") + "<small>" + (lead ? "in testa" : "posto") + "</small></span>" +
        '<span class="so-hcup-s"><b data-sol-hn="' + k + '">0</b><small>studenti</small></span>' +
        '<i style="--w:' + (max > 0 ? Math.round((v / max) * 100) : 0) + '%"></i></div>';
      var bar = q(".wg-card-bar", li);
      if (bar) bar.insertAdjacentHTML("beforebegin", html);
    });
    var cat = q(".av-cat-le-quattro-case");
    if (cat && !q(".so-cup-note", cat)) {
      var h = q(".mback_center", cat);
      if (h) h.insertAdjacentHTML("beforeend", '<p class="so-cup-note"><span>La Coppa delle Case</span>' + (max > 0 ? "aggiornata dallo staff" : "si comincia da zero: ogni punto conta") + "</p>");
    }
    if (window.OLF_PG)
      window.OLF_PG.all()
        .then(function (list) {
          var n = {};
          (list || []).forEach(function (c) {
            var v = c && window.NR && window.NR.villageOf ? window.NR.villageOf(c) : null;
            if (v && v.n <= 4) n[v.k] = (n[v.k] || 0) + 1;
          });
          qa("[data-sol-hn]").forEach(function (b) {
            b.textContent = n[b.getAttribute("data-sol-hn")] || 0;
          });
        })
        .catch(function () {});
  }

  /* ---------- la stessa cornice per i pannelli della homepage ---------- */
  function panels() {
    qa(".so-hall, .so-horo-card, .so-eph.so-eph-strip, .so-cover").forEach(function (el) {
      if (q(":scope > .so-deco", el)) return;
      el.classList.add("so-plate");
      el.insertAdjacentHTML("afterbegin", '<i class="so-deco" aria-hidden="true"><b></b><b></b><b></b><b></b></i>');
    });
  }

  function all() {
    try {
      panels();
    } catch (e) {}
    try {
      cup();
    } catch (e) {}
    try {
      plates();
    } catch (e) {}
  }
  function run(W) {
    W.after = W.after || [];
    W.after.push(all);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  all();
  setTimeout(all, 1200);
  setTimeout(all, 3500);
})();

/* =====================================================================
   SOLARIA - il cielo dietro la pagina
   Di notte, dietro a tutto: un grande astrolabio d'oro che gira piano, stelle che
   pulsano, polvere d'oro che sale e ogni tanto una stella cadente. Scorrendo la pagina
   il cielo si muove piu' lentamente del contenuto, cosi' si sente la profondita'.
   Di giorno resta solo un po' di polvere d'oro. Niente animazioni se il sistema
   chiede movimento ridotto; si ferma quando la scheda non e' visibile.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    W = window;
  if (W.self !== W.top) return;
  if (d.querySelector(".so-night")) return;
  var reduce = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SIGNS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

  function astrolabe() {
    function P(a, r) {
      return (500 + Math.cos(a) * r).toFixed(1) + " " + (500 + Math.sin(a) * r).toFixed(1);
    }
    var o = "",
      k,
      a;
    for (k = 0; k < 180; k++) {
      a = (k * Math.PI) / 90;
      o += '<path d="M' + P(a, k % 15 === 0 ? 452 : k % 5 === 0 ? 462 : 468) + "L" + P(a, 476) + '"/>';
    }
    for (k = 0; k < 12; k++) {
      a = (k * Math.PI) / 6;
      o += '<path d="M' + P(a, 300) + "L" + P(a, 452) + '" class="sp"/>';
      var g = P(a + Math.PI / 12, 410).split(" ");
      o += '<text x="' + g[0] + '" y="' + g[1] + '">' + SIGNS[k] + "︎</text>";
    }
    for (k = 0; k < 24; k++) {
      a = (k * Math.PI) / 12;
      o += '<path d="M' + P(a, 230) + "L" + P(a, 244) + '"/>';
    }
    return (
      '<svg viewBox="0 0 1000 1000" aria-hidden="true">' +
      '<circle cx="500" cy="500" r="478"/><circle cx="500" cy="500" r="452"/><circle cx="500" cy="500" r="370" class="th"/><circle cx="500" cy="500" r="300"/><circle cx="500" cy="500" r="244"/><circle cx="500" cy="500" r="230" class="th"/><circle cx="500" cy="500" r="120" class="dt"/>' +
      '<ellipse cx="500" cy="560" rx="300" ry="150" class="th"/><path d="M200 500H800M500 200V800" class="dt"/>' +
      o +
      "</svg>"
    );
  }

  function build() {
    var map = d.createElement("div");
    map.className = "so-bgmap";
    map.setAttribute("aria-hidden", "true");
    map.innerHTML = astrolabe();
    var cv = d.createElement("canvas");
    cv.className = "so-night";
    cv.setAttribute("aria-hidden", "true");
    d.body.insertBefore(cv, d.body.firstChild);
    d.body.insertBefore(map, d.body.firstChild);
    return [cv, map];
  }

  function start(cv, map) {
    var x = cv.getContext("2d");
    if (!x) return;
    var w = 0,
      h = 0,
      dpr = Math.min(W.devicePixelRatio || 1, 1.5),
      stars = [],
      motes = [],
      shoot = null,
      run = true,
      last = 0,
      sy = 0;
    function size() {
      w = W.innerWidth;
      h = W.innerHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = w + "px";
      cv.style.height = h + "px";
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round((w * h) / 9000);
      stars = [];
      for (var i = 0; i < n; i++)
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h * 1.6,
          r: Math.random() < 0.08 ? 1.3 + Math.random() * 0.8 : 0.35 + Math.random() * 0.8,
          p: Math.random() * Math.PI * 2,
          s: 0.4 + Math.random() * 1.4,
          z: 0.04 + Math.random() * 0.12,
          g: Math.random() < 0.25,
        });
    }
    function mote() {
      return { x: Math.random() * w, y: h + 10, vy: 0.12 + Math.random() * 0.3, vx: (Math.random() - 0.5) * 0.15, r: 0.6 + Math.random() * 1.4, a: 0, life: 0, max: 500 + Math.random() * 700, ph: Math.random() * 6 };
    }
    size();
    W.addEventListener("resize", size);
    W.addEventListener(
      "scroll",
      function () {
        sy = W.scrollY || 0;
        if (map) map.style.setProperty("--sy", (-sy * 0.05).toFixed(1) + "px");
      },
      { passive: true },
    );
    d.addEventListener("visibilitychange", function () {
      run = !d.hidden;
      if (run) requestAnimationFrame(loop);
    });
    function loop(t) {
      if (!run) return;
      if (t - last < 33) return requestAnimationFrame(loop);
      last = t;
      var day = H.classList.contains("wg-light");
      x.clearRect(0, 0, w, h);
      if (!day) {
        for (var i = 0; i < stars.length; i++) {
          var s = stars[i],
            yy = (((s.y - sy * s.z) % (h * 1.6)) + h * 1.6) % (h * 1.6);
          if (yy > h + 4) continue;
          var tw = 0.55 + 0.45 * Math.sin(t * 0.001 * s.s + s.p);
          x.globalAlpha = tw * (s.r > 1.2 ? 0.95 : 0.6);
          x.fillStyle = s.g ? "#f3d9a0" : "#fff8ea";
          x.beginPath();
          x.arc(s.x, yy, s.r, 0, 6.283);
          x.fill();
          if (s.r > 1.2) {
            x.globalAlpha = tw * 0.18;
            x.beginPath();
            x.arc(s.x, yy, s.r * 4, 0, 6.283);
            x.fill();
          }
        }
        if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * w * 0.8 + w * 0.1, y: Math.random() * h * 0.4, vx: 7 + Math.random() * 5, vy: 3 + Math.random() * 2, l: 0 };
        if (shoot) {
          shoot.l++;
          shoot.x += shoot.vx;
          shoot.y += shoot.vy;
          var gr = x.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
          gr.addColorStop(0, "rgba(255,244,220,.9)");
          gr.addColorStop(1, "rgba(255,244,220,0)");
          x.globalAlpha = Math.max(0, 1 - shoot.l / 50);
          x.strokeStyle = gr;
          x.lineWidth = 1.4;
          x.beginPath();
          x.moveTo(shoot.x, shoot.y);
          x.lineTo(shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
          x.stroke();
          if (shoot.l > 50 || shoot.x > w + 50) shoot = null;
        }
      }
      /* la polvere d'oro che sale */
      if (motes.length < (day ? 14 : 34) && Math.random() < 0.2) motes.push(mote());
      for (var m = motes.length - 1; m >= 0; m--) {
        var o = motes[m];
        o.life++;
        o.y -= o.vy;
        o.x += o.vx + Math.sin((o.life + o.ph * 60) * 0.02) * 0.2;
        var k = o.life / o.max;
        o.a = k < 0.15 ? k / 0.15 : k > 0.75 ? (1 - k) / 0.25 : 1;
        if (o.life > o.max || o.y < -10) {
          motes.splice(m, 1);
          continue;
        }
        x.globalAlpha = o.a * (day ? 0.35 : 0.55);
        x.fillStyle = day ? "#b98a3a" : "#f0c878";
        x.beginPath();
        x.arc(o.x, o.y, o.r, 0, 6.283);
        x.fill();
        x.globalAlpha = o.a * (day ? 0.08 : 0.14);
        x.beginPath();
        x.arc(o.x, o.y, o.r * 5, 0, 6.283);
        x.fill();
      }
      x.globalAlpha = 1;
      requestAnimationFrame(loop);
    }
    if (reduce) {
      /* una sola immagine ferma */
      last = -1e9;
      run = true;
      loop(0);
      run = false;
      return;
    }
    requestAnimationFrame(loop);
  }

  function go() {
    if (!d.body) return setTimeout(go, 50);
    var b = build();
    start(b[0], b[1]);
  }
  go();
})();

