/* 6. sınıf 14. hafta: "Yapay zekâ neyle öğrenir?" animasyonu (yaklaşık 70 sn, Ema sesiyle, altyazılı).
   Zamanlar yz-nasil-ogrenir-zaman.js içinde (ses dosyalarının süresi ve kelime zamanları).
   window.ciz(t) t. saniyenin karesini çizer; tools/deste/video-cek.js her kareyi böyle çeker. */
(function () {
  "use strict";
  var Z = window.ZAMAN, ILL = window.ILL;
  var C = { navy: "#1B2440", bg: "#F1F6F9", coral: "#D94A2B", coralL: "#FBE3DC", teal: "#0E7C7C", tealL: "#D7EFEE", yellow: "#FFC23D", yellowL: "#FFF1CC",
    purple: "#6448D1", purpleL: "#E6E0FA", green: "#2F7F45", greenL: "#DCEFE0", blue: "#2F6FD6", skin: "#F2C29B", hair: "#3B2A20", pink: "#F29CA3", gray: "#C9D1DC", grayD: "#8A94A6" };

  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var ez = function (x) { x = cl(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  var geri = function (x) { x = cl(x); var a = 1.70158, b = a + 1; return 1 + b * Math.pow(x - 1, 3) + a * Math.pow(x - 1, 2); };
  var g = function (lt, a, d) { return cl((lt - a) / (d || 0.4)); };
  var pop = function (lt, at) { var p = g(lt, at, 0.45); return { a: cl(p * 3), s: 0.35 + 0.65 * geri(p) }; };
  var ara = function (a, b, p) { return a + (b - a) * p; };
  var sade = function (w) { return w.toLocaleLowerCase("tr").replace(/[.,:;!?"]/g, ""); };

  // Sahnenin içinde bir kelimenin duyulduğu an (sahne başına göre). n: kaçıncı geçiş.
  var SI = 0;
  var k = function (kelime, n) {
    var s = Z.sahneler[SI], say = 0, w = sade(kelime);
    for (var i = 0; i < s.kelimeler.length; i++) if (sade(s.kelimeler[i][2]) === w && ++say === (n || 1)) return s.ses - s.bas + s.kelimeler[i][0];
    throw new Error("Kelime yok: " + kelime + " (sahne " + (SI + 1) + ")");
  };

  var el = function (html, x, y, o) {
    o = o || {};
    var a = o.a == null ? 1 : o.a, sc = o.s == null ? 1 : o.s;
    if (a <= 0.001) return "";
    return '<div class="el" style="left:' + x + "px;top:" + y + "px;opacity:" + a.toFixed(3) + ";transform:translate(-50%,-50%) scale(" + sc.toFixed(3) + ") rotate(" + (o.r || 0) + 'deg)">' + html + "</div>";
  };
  var ill = function (ad, px) { return '<div style="width:' + px + "px;height:" + px + 'px">' + ILL[ad]() + "</div>"; };
  var cip = function (metin, renk, buyuk) { return '<div class="cip' + (buyuk ? " buyuk" : "") + '" style="background:' + renk + '">' + metin + "</div>"; };
  var ok = function (x1, x2, y, p, renk) { // soldan sağa ok, p: çizilen kısım
    if (p <= 0) return "";
    var x = ara(x1, x2, p);
    return '<svg class="el ok" style="left:0;top:0" width="1600" height="900"><path d="M' + x1 + " " + y + "H" + (x - 18) + '" stroke="' + (renk || C.grayD) + '" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      (p > 0.3 ? '<path d="M' + (x - 26) + " " + (y - 20) + "L" + x + " " + y + "L" + (x - 26) + " " + (y + 20) + '" stroke="' + (renk || C.grayD) + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' : "") + "</svg>";
  };

  // --- Çizimler (200×200) ---
  var kedi = function (renk, o) {
    o = o || {};
    var koyu = o.koyu || "rgba(0,0,0,.18)", v = o.vurgu, Y = C.yellow, s = "";
    s += '<path d="M140 172q52 -6 40 -64" stroke="' + (v === "kuyruk" ? Y : renk) + '" stroke-width="' + (v === "kuyruk" ? 24 : 15) + '" stroke-linecap="round" fill="none"/>';
    if (v === "kuyruk") s += '<path d="M140 172q52 -6 40 -64" stroke="' + renk + '" stroke-width="14" stroke-linecap="round" fill="none"/>';
    s += '<ellipse cx="100" cy="148" rx="48" ry="44" fill="' + renk + '"/>';
    if (v === "kulak") s += '<path d="M64 60L58 12L96 40zM136 60L142 12L104 40z" fill="none" stroke="' + Y + '" stroke-width="12" stroke-linejoin="round"/>';
    s += '<path d="M64 60L58 12L96 40zM136 60L142 12L104 40z" fill="' + renk + '"/><path d="M68 50L65 24L86 40zM132 50L135 24L114 40z" fill="' + C.pink + '"/>';
    s += '<circle cx="100" cy="80" r="44" fill="' + renk + '"/>';
    if (o.cizgi) s += '<path d="M86 42l4 14M100 38v15M114 42l-4 14M58 140q10 4 18 0M124 140q10 4 18 0" stroke="' + koyu + '" stroke-width="6" stroke-linecap="round" fill="none"/>';
    s += '<circle cx="83" cy="76" r="7" fill="' + C.navy + '"/><circle cx="117" cy="76" r="7" fill="' + C.navy + '"/><circle cx="85" cy="74" r="2.4" fill="#fff"/><circle cx="119" cy="74" r="2.4" fill="#fff"/>';
    s += '<path d="M94 92h12l-6 7z" fill="' + C.pink + '"/><path d="M100 99q-6 8 -12 4M100 99q6 8 12 4" stroke="' + C.navy + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    var bw = v === "biyik" ? Y : C.navy, bk = v === "biyik" ? 6 : 2.6;
    s += '<path d="M88 96L46 86M88 101L44 104M112 96L154 86M112 101L156 104" stroke="' + bw + '" stroke-width="' + bk + '" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 200 200" width="100%" height="100%">' + s + "</svg>";
  };
  var kopek = function (renk) {
    var s = '<path d="M146 152q26 -8 30 -36" stroke="' + renk + '" stroke-width="14" stroke-linecap="round" fill="none"/>';
    s += '<ellipse cx="100" cy="150" rx="48" ry="42" fill="' + renk + '"/><circle cx="100" cy="80" r="44" fill="' + renk + '"/>';
    s += '<ellipse cx="58" cy="82" rx="16" ry="34" fill="#7A4B2A" transform="rotate(18 58 82)"/><ellipse cx="142" cy="82" rx="16" ry="34" fill="#7A4B2A" transform="rotate(-18 142 82)"/>';
    s += '<ellipse cx="100" cy="102" rx="26" ry="18" fill="#F6E3CC"/><ellipse cx="100" cy="93" rx="10" ry="7" fill="' + C.navy + '"/>';
    s += '<circle cx="82" cy="70" r="7" fill="' + C.navy + '"/><circle cx="118" cy="70" r="7" fill="' + C.navy + '"/><circle cx="84" cy="68" r="2.4" fill="#fff"/><circle cx="120" cy="68" r="2.4" fill="#fff"/>';
    s += '<path d="M92 108q8 8 16 0" stroke="' + C.navy + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 112q4 10 8 0z" fill="' + C.pink + '"/>';
    return '<svg viewBox="0 0 200 200" width="100%" height="100%">' + s + "</svg>";
  };
  var cocuk = function () {
    var s = '<path d="M40 220q0 -84 70 -84q70 0 70 84z" fill="' + C.coral + '"/><rect x="96" y="118" width="28" height="26" rx="8" fill="' + C.skin + '"/>';
    s += '<circle cx="110" cy="80" r="50" fill="' + C.skin + '"/><path d="M60 78q0 -56 50 -56q50 0 50 56q-14 -18 -34 -22q-14 10 -40 6q-14 4 -26 16z" fill="' + C.hair + '"/>';
    s += '<circle cx="92" cy="86" r="6" fill="' + C.navy + '"/><circle cx="128" cy="86" r="6" fill="' + C.navy + '"/><path d="M96 106q14 12 28 0" stroke="' + C.navy + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="80" cy="102" r="7" fill="#F29C8A" opacity=".55"/><circle cx="140" cy="102" r="7" fill="#F29C8A" opacity=".55"/>';
    return '<svg viewBox="0 0 220 220" width="100%" height="100%">' + s + "</svg>";
  };
  var yuz = function (yon) { // yon: -1 sola, 0 karşıya, 1 sağa dönük
    var d = yon * 14, s = '<circle cx="100" cy="104" r="62" fill="' + C.skin + '"/>';
    s += '<path d="M38 100q0 -70 62 -70q62 0 62 70q-20 -26 -48 -28q-26 8 -50 4q-16 8 -26 24z" fill="' + C.hair + '" transform="translate(' + (-d * 0.5) + ' 0)"/>';
    s += '<circle cx="' + (78 + d) + '" cy="106" r="7" fill="' + C.navy + '"/><circle cx="' + (122 + d) + '" cy="106" r="7" fill="' + C.navy + '"/>';
    s += '<path d="M' + (100 + d * 1.3) + ' 112l' + (yon >= 0 ? 6 : -6) + ' 14h' + (yon >= 0 ? -8 : 8) + '" stroke="#C98B5E" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += '<path d="M' + (86 + d) + " 140q" + 14 + " 10 28 0" + '" stroke="' + C.navy + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 200 200" width="100%" height="100%">' + s + "</svg>";
  };
  var telefon = function (tarama, acik) { // tarama: 0..1 (çizginin yeri, <0 ise yok), acik: kilit açıldı mı (0..1)
    var s = '<rect x="0" y="0" width="260" height="480" rx="40" fill="' + C.navy + '"/><rect x="16" y="56" width="228" height="384" rx="22" fill="#DCE8FB"/><rect x="100" y="22" width="60" height="12" rx="6" fill="#3A4563"/>';
    s += '<g transform="translate(40 150) scale(.9)">' + yuz(0).replace(/^<svg[^>]*>|<\/svg>$/g, "") + "</g>";
    s += '<path d="M44 140v-24h24M216 140v-24h-24M44 330v24h24M216 330v24h-24" stroke="' + (acik > 0 ? C.green : C.blue) + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    if (tarama >= 0 && acik <= 0) { var y = 130 + 210 * tarama; s += '<rect x="44" y="' + y + '" width="172" height="8" rx="4" fill="' + C.yellow + '" opacity=".9"/>'; }
    // kilit
    var ky = 380, kald = 14 * cl(acik);
    s += '<path d="M114 ' + (ky + 6 - kald) + "v-12a16 16 0 0 1 32 0" + (acik > 0 ? "" : "v12") + '" stroke="' + (acik > 0 ? C.green : C.navy) + '" stroke-width="7" fill="none"/>';
    s += '<rect x="104" y="' + (ky + 4) + '" width="52" height="40" rx="8" fill="' + (acik > 0 ? C.green : C.navy) + '"/>';
    return '<svg viewBox="0 0 260 480" width="100%" height="100%">' + s + "</svg>";
  };
  var foto = function (ic, etiket, o) { // fotoğraf kartı
    o = o || {};
    return '<div class="foto" style="width:' + (o.w || 200) + 'px"><div class="resim" style="height:' + ((o.w || 200) - 30) + 'px">' + ic + "</div>" +
      (etiket != null ? '<div class="etiket" style="opacity:' + (o.ea == null ? 1 : o.ea) + ";color:" + (o.renk || C.navy) + '">' + etiket + "</div>" : "") + "</div>";
  };
  var balon = function (metin, renk) { return '<div class="balon" style="border-color:' + (renk || C.navy) + ";color:" + (renk || C.navy) + '">' + metin + "</div>"; };
  var modelKutu = function (w, h, parlak) {
    return '<div class="model" style="width:' + w + "px;height:" + h + "px;box-shadow:0 0 0 " + (parlak * 18).toFixed(1) + 'px rgba(100,72,209,.25)">' + ill("yapayzeka", h * 0.5) + "<b>Model</b></div>";
  };

  var KEDI1 = "#F2A65A", KEDI2 = "#9AA3B5", KEDI3 = "#3B3B48", KEDI4 = "#E8D9C0", KOPEK1 = "#C98B5E", KOPEK2 = "#E3C08D";

  // --- Sahneler: f(lt, D) -> HTML ---
  var S = [
    function (lt) { // 1. Telefon yüzü tanıyor
      var p = pop(lt, 0.1), acil = g(lt, k("kilidi") + 0.25, 0.5), tar = acil > 0 ? -1 : (lt % 1.4) / 1.4;
      var h = el('<div style="width:300px;height:554px">' + telefon(lt > 0.5 ? tar : -1, acil) + "</div>", 560, 410, p);
      if (acil > 0) h += el(ill("tamam", 110), 700, 200, pop(lt, k("kilidi") + 0.4));
      h += el(ill("soru", 230), 1080, 360, pop(lt, k("peki")));
      h += el(cip("Kim öğretti?", C.purple, true), 1080, 560, pop(lt, k("öğretti?") - 0.1));
      return h;
    },
    function (lt) { // 2. Kural yazılmadı, örneklerden öğrenir
      var kural = '<div class="kagit"><b>Kurallar</b><div>1. Kulakları sivriyse…</div><div>2. Bıyığı varsa…</div><div>3. Kuyruğu uzunsa…</div></div>';
      var h = el(kural, 470, 400, pop(lt, 0.1));
      h += el(ill("yanlis", 170), 470, 400, pop(lt, k("yazmadı.") - 0.15));
      var t0 = k("örneklerden") - 0.2;
      h += el(foto(kedi(KEDI1), "kedi"), 1060, 390, Object.assign(pop(lt, t0), { r: -8 }));
      h += el(foto(kopek(KOPEK1), "köpek"), 1200, 380, Object.assign(pop(lt, t0 + 0.15), { r: 5 }));
      h += el(foto(kedi(KEDI2, { cizgi: 1 }), "kedi"), 1130, 420, Object.assign(pop(lt, t0 + 0.3), { r: -1 }));
      h += el(cip("Örneklerden öğrenir", C.teal), 1130, 660, pop(lt, k("öğrenir.") - 0.1));
      return h;
    },
    function (lt) { // 3. Çocuk kediyi defalarca görür
      var h = el('<div style="width:300px;height:300px">' + cocuk() + "</div>", 360, 440, pop(lt, 0.1));
      var zam = [k("kediyi"), k("defalarca"), k("görür.")], renk = [KEDI1, KEDI3, KEDI4], x = [800, 1080, 1360];
      for (var i = 0; i < 3; i++) h += el(foto(kedi(renk[i], { cizgi: i === 1 ? 0 : 1, koyu: i === 1 ? "#fff" : null }), "kedi", { ea: g(lt, k("kedi,") + i * 0.15, 0.3), renk: C.coral }), x[i], 330, pop(lt, zam[i]));
      h += el(balon("Bu bir kedi!"), 1080, 620, pop(lt, k("seferinde,") + 0.2));
      return h;
    },
    function (lt) { // 4. Hiç görmediği kediyi tanır
      var h = el('<div style="width:300px;height:300px">' + cocuk() + "</div>", 360, 440, {});
      h += el(foto(kedi(KEDI2, { cizgi: 1 }), null, { w: 260 }), 1080, 380, pop(lt, k("görmediği") - 0.1));
      h += el('<div class="dusunce">Kedi!</div>', 600, 210, pop(lt, k("tanır.") - 0.1));
      h += el(ill("tamam", 120), 1250, 230, pop(lt, k("tanır.") + 0.2));
      return h;
    },
    function (lt) { // 5. Yapay zekâya verilen örnekler: girdi
      var h = el('<div class="yz">' + ill("yapayzeka", 260) + "<b>Yapay zekâ</b></div>", 1120, 400, pop(lt, 0.1));
      var t0 = k("verdiğimiz") - 0.1, ucus = k("girdi") + 0.35;
      var kartlar = [[kedi(KEDI1), "kedi", 330, 330, -8], [kopek(KOPEK2), "köpek", 470, 350, 6], [kedi(KEDI3, { koyu: "#fff" }), "kedi", 400, 430, -2]];
      kartlar.forEach(function (c, i) {
        var p = pop(lt, t0 + i * 0.15), u = ez(g(lt, ucus + i * 0.3, 0.8));
        var x = ara(c[2], 1120, u), y = ara(c[3], 400, u);
        h += el(foto(c[0], c[1], { w: 170 }), x, y, { a: p.a * (1 - g(lt, ucus + i * 0.3 + 0.55, 0.25)), s: p.s * ara(1, 0.35, u), r: c[4] * (1 - u) });
      });
      h += el(cip("Girdi", C.coral, true), 410, 640, pop(lt, k("girdi") - 0.05));
      h += ok(560, 900, 400, g(lt, ucus, 0.6), C.coral);
      return h;
    },
    function (lt) { // 6. Binlerce etiketli fotoğraf
      var h = "", t0 = k("binlerce") - 0.15, et = k("altında"), kd = k("kedi"), kp = k("köpek.");
      var dizi = [[0, KEDI1], [1, KOPEK1], [0, KEDI2], [0, KEDI3], [1, KOPEK2], [0, KEDI4], [1, KOPEK2], [0, KEDI3], [0, KEDI1], [1, KOPEK1], [0, KEDI4], [0, KEDI2]];
      dizi.forEach(function (d, i) {
        var col = i % 6, row = Math.floor(i / 6), isKedi = d[0] === 0;
        var ic = isKedi ? kedi(d[1], { cizgi: i % 3 === 0 ? 1 : 0, koyu: d[1] === KEDI3 ? "#fff" : null }) : kopek(d[1]);
        var renk = lt > kp && !isKedi ? C.teal : lt > kd && isKedi ? C.coral : C.navy;
        h += el(foto(ic, isKedi ? "kedi" : "köpek", { w: 170, ea: g(lt, et + i * 0.07, 0.25), renk: renk }), 330 + col * 188, 270 + row * 250, pop(lt, t0 + i * 0.09));
      });
      h += el(cip("… ve binlercesi", C.navy), 800, 680, pop(lt, t0 + 1.3));
      return h;
    },
    function (lt) { // 7. Ortak özellikleri bulur: öğrenme
      var v = lt > k("kuyruk") ? "kuyruk" : lt > k("bıyık,") ? "biyik" : lt > k("kulak,") ? "kulak" : null;
      var h = el('<div style="width:440px;height:440px">' + kedi(KEDI1, { vurgu: v, cizgi: 1 }) + "</div>", 560, 380, pop(lt, 0.1));
      h += el(cip("Kulak", C.coral), 1130, 250, pop(lt, k("kulak,")));
      h += el(cip("Bıyık", C.purple), 1130, 380, pop(lt, k("bıyık,")));
      h += el(cip("Kuyruk", C.blue), 1130, 510, pop(lt, k("kuyruk")));
      h += el(cip("Öğrenme", C.teal, true), 1130, 670, pop(lt, k("öğrenme") - 0.05));
      return h;
    },
    function (lt) { // 8. Modelde toplar
      var mp = pop(lt, k("modelde") - 0.2), h = el(modelKutu(440, 320, g(lt, k("toplar.") + 0.6, 0.4)), 1050, 390, mp);
      [["Kulak", C.coral, 250], ["Bıyık", C.purple, 380], ["Kuyruk", C.blue, 510]].forEach(function (c, i) {
        var u = ez(g(lt, k("toplar.") - 0.1 + i * 0.2, 0.7));
        h += el(cip(c[0], c[1]), ara(380, 1050, u), ara(c[2], 390, u), { a: 1 - g(lt, k("toplar.") + 0.45 + i * 0.2, 0.2), s: ara(1, 0.4, u) });
      });
      return h;
    },
    function (lt) { // 9. Yeni fotoğraf, çıktı
      var h = el(modelKutu(360, 260, 0), 800, 380, {});
      var gir = k("gösteririz.") - 0.3, u = ez(g(lt, gir, 0.9));
      h += el(foto(kedi(KEDI4, { cizgi: 1 }), "?", { w: 200, renk: C.purple }), ara(290, 800, u), 380, { a: pop(lt, k("yeni") - 0.2).a * (1 - g(lt, gir + 0.7, 0.2)), s: pop(lt, k("yeni") - 0.2).s * ara(1, 0.4, u) });
      h += ok(1000, 1110, 380, g(lt, k("cevap") - 0.2, 0.4), C.green);
      h += el(balon("Bu bir kedi!", C.green), 1310, 380, pop(lt, k("cevap")));
      h += el(cip("Çıktı", C.green, true), 1310, 600, pop(lt, k("çıktı") - 0.05));
      return h;
    },
    function (lt) { // 10. Girdi → öğrenme → model → çıktı
      var kutu = [["Girdi", C.coral, "resim", "girdi,"], ["Öğrenme", C.teal, "buyutec", "öğrenme,"], ["Model", C.purple, "yapayzeka", "model,"], ["Çıktı", C.green, "tamam", "çıktı."]];
      var h = "", vur = g(lt, k("girdi", 2) - 0.1, 0.35) * (1 - g(lt, k("öğrenir.") + 0.8, 0.5));
      kutu.forEach(function (c, i) {
        var x = 260 + i * 360, p = pop(lt, k(c[3]) - 0.1);
        if (i === 0) p.s *= 1 + 0.12 * vur;
        h += el('<div class="adim" style="border-color:' + c[1] + (i === 0 && vur > 0 ? ";box-shadow:0 0 0 " + (vur * 16).toFixed(1) + "px rgba(255,194,61,.7)" : "") + '">' + ill(c[2], 130) + '<b style="color:' + c[1] + '">' + c[0] + "</b></div>", x, 390, p);
        if (i > 0) h += ok(x - 360 + 140, x - 140, 390, g(lt, k(c[3]) - 0.3, 0.3));
      });
      return h;
    },
    function (lt, D) { // 11. Telefon da yüzünü böyle öğrendi
      var acil = g(lt, k("girdisiydi.") + 0.5, 0.5);
      var h = el('<div style="width:280px;height:517px">' + telefon(acil > 0 ? -1 : (lt % 1.4) / 1.4, acil) + "</div>", 1200, 400, pop(lt, 0.1));
      var zam = [k("farklı"), k("açılardan"), k("gösterdin.")], yon = [-1, 0, 1];
      for (var i = 0; i < 3; i++) h += el('<div class="yuzkart">' + yuz(yon[i]) + "</div>", 330, 190 + i * 210, pop(lt, zam[i] - 0.1));
      h += el(cip("Girdi", C.coral, true), 690, 400, pop(lt, k("girdisiydi.") - 0.2));
      h += ok(840, 1020, 400, g(lt, k("girdisiydi.") + 0.1, 0.5), C.coral);
      if (acil > 0) h += el(ill("tamam", 110), 1340, 170, pop(lt, k("girdisiydi.") + 0.7));
      return h;
    }
  ];

  // Altyazı: sahnedeki cümleyi, söylenen kelime vurgulu gösterir
  var cumleler = function (s) {
    var parca = s.metin.match(/[^.!?:]+[.!?:]+/g) || [s.metin], i = 0, out = [];
    parca.forEach(function (c) {
      var ws = c.trim().split(/\s+/), bas = s.kelimeler[i] ? s.kelimeler[i][0] : 0;
      out.push({ ws: ws, i0: i, bas: bas }); i += ws.length;
    });
    if (i !== s.kelimeler.length) throw new Error("Altyazı kelime sayısı tutmuyor: sahne " + s.metin);
    return out;
  };
  var altyazi = function (s, lt) {
    var at = lt - (s.ses - s.bas), cs = cumleler(s), cur = null;
    if (at < -0.2) return "";
    cs.forEach(function (c) { if (at >= c.bas - 0.15) cur = c; });
    if (!cur) cur = cs[0];
    var html = cur.ws.map(function (w, j) { var kw = s.kelimeler[cur.i0 + j]; return '<span class="' + (kw && at >= kw[0] ? "soy" : "") + '">' + w + "</span>"; }).join(" ");
    return '<div class="alt">' + html + "</div>";
  };

  var css = '<style>html,body{margin:0;background:' + C.bg + ';width:1600px;height:900px;overflow:hidden}' +
    '.sahne{position:absolute;inset:0;width:1600px;height:900px}.el{position:absolute;will-change:transform}.ok{transform:none!important}' +
    '.baslik{position:absolute;left:60px;top:44px;font:800 24px Nunito,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:' + C.coral + '}' +
    '.cip{font:600 40px Fredoka,sans-serif;color:#fff;padding:14px 34px;border-radius:999px;white-space:nowrap}.cip.buyuk{font-size:56px;padding:18px 48px}' +
    '.foto{background:#fff;border-radius:22px;padding:14px 14px 10px;box-shadow:0 10px 24px rgba(27,36,64,.14)}.foto .resim{background:#EAF2F8;border-radius:14px;display:flex;align-items:center;justify-content:center}.foto .resim svg{width:86%;height:86%}' +
    '.foto .etiket{font:600 34px Fredoka,sans-serif;text-align:center;padding-top:6px;min-height:46px}' +
    '.kagit{background:#fff;border-radius:20px;padding:34px 44px;width:520px;box-shadow:0 10px 24px rgba(27,36,64,.14);font:700 32px Nunito,sans-serif;color:' + C.navy + ';line-height:1.7}.kagit b{display:block;font:600 44px Fredoka,sans-serif;margin-bottom:8px}' +
    '.balon{background:#fff;border:6px solid;border-radius:36px;padding:22px 44px;font:600 50px Fredoka,sans-serif;white-space:nowrap}' +
    '.dusunce{background:#fff;border:6px solid ' + C.purple + ';border-radius:50%;padding:40px 60px;font:600 54px Fredoka,sans-serif;color:' + C.purple + '}' +
    '.yz{display:flex;flex-direction:column;align-items:center;gap:6px}.yz b{font:600 46px Fredoka,sans-serif;color:' + C.navy + '}' +
    '.model{background:' + C.purpleL + ';border:6px solid ' + C.purple + ';border-radius:36px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}.model b{font:600 52px Fredoka,sans-serif;color:' + C.purple + '}' +
    '.adim{background:#fff;border:6px solid;border-radius:32px;width:250px;height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}.adim b{font:600 44px Fredoka,sans-serif}' +
    '.yuzkart{width:170px;height:170px;background:#fff;border-radius:24px;box-shadow:0 10px 24px rgba(27,36,64,.14);padding:10px}' +
    '.alt{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);max-width:1400px;background:rgba(27,36,64,.92);color:#fff;font:800 40px Nunito,sans-serif;line-height:1.3;padding:16px 36px;border-radius:20px;text-align:center}.alt span{opacity:.62}.alt span.soy{opacity:1}' +
    "</style>";

  var sahneCiz = function (i, lt, a) {
    SI = i;
    var s = Z.sahneler[i];
    return '<div class="sahne" style="opacity:' + a.toFixed(3) + '">' + S[i](lt, s.son - s.bas) + "</div>";
  };
  window.ciz = function (t) {
    var i = 0;
    while (i < Z.sahneler.length - 1 && t >= Z.sahneler[i + 1].bas) i++;
    var s = Z.sahneler[i], lt = t - s.bas, gec = 0.4, h = "";
    if (i > 0 && lt < gec) h += sahneCiz(i - 1, Z.sahneler[i - 1].son - Z.sahneler[i - 1].bas, 1 - lt / gec);
    var a = i === 0 ? 1 : cl(lt / gec);
    if (i === Z.sahneler.length - 1) a *= 1 - g(t, Z.toplam - 0.8, 0.8);
    h += sahneCiz(i, lt, a);
    SI = i;
    var ayz = i === Z.sahneler.length - 1 ? 1 - g(t, Z.toplam - 0.8, 0.8) : 1;
    document.body.innerHTML = css + '<div class="baslik" style="opacity:' + ayz + '">Yapay zekâ neyle öğrenir?</div>' + h + (ayz > 0 ? '<div style="opacity:' + ayz + '">' + altyazi(s, lt) + "</div>" : "");
  };
  window.SURE = Z.toplam;

  document.addEventListener("DOMContentLoaded", function () {
    var q = /[?&]t=([\d.]+)/.exec(location.search);
    if (/[?&]oynat/.test(location.search)) { var t0 = performance.now(); var dongu = function () { var t = (performance.now() - t0) / 1000; window.ciz(t % Z.toplam); requestAnimationFrame(dongu); }; dongu(); }
    else window.ciz(q ? +q[1] : 0);
  });
})();
