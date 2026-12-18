/* Tablolama benzetimi (uygulama türü "tablo"): küçük bir hesap tablosu. İnternetsiz, sitenin içinde çalışır.
   Ders dosyasında:
     uygulama: { tur: "tablo", dosya: "kutuphane.ods", sutun: 5, satir: 9,
       veri: { A1: "Kitap", A2: "Şeker Portakalı", B2: "12", B6: "=TOPLA(B2:B5)" },   // başlangıç hücreleri (yazıldığı gibi)
       not: "Anket sonuçları: ...",                                                    // tablonun üstünde not (isteğe bağlı)
       gorevler: [{ metin, ipucu, sart }] }
   Şartlar (sart): { tip: "sec", hucre: "C3" } seçili hücre · { tip: "deger", hucre: "A1", esit: "Okuyan" } hücredeki değer (büyük-küçük harf farketmez)
     { tip: "dolu", alan: "B2:B5" } alandaki her hücre dolu · { tip: "formul", hucre: "B6", fonk: "TOPLA", deger: 42 } formül o fonksiyonu kullanıyor ve sonucu bu
     { tip: "kalin", hucre: "A1" } · { tip: "sirali", alan: "A2:B6", sutun: "B", azalan: true } · { tip: "grafik", grafik: "sutun" } (grafik yoksa herhangi bir grafik)
   Durum işlemleri (BD.tablo.yeni, yaz, deger, metin, sirala, ...) DOM'a dokunmaz. Test: node --test tools/tablo.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var HARF = "ABCDEFGHIJ";
  var up = function (s) { return String(s).toLocaleUpperCase("tr"); };

  // ---- Hücre adları ----
  var ayir = function (ad) { var m = /^([A-J])([1-9][0-9]?)$/.exec(up(ad).trim()); return m ? { c: HARF.indexOf(m[1]), r: +m[2] - 1 } : null; };
  var adi = function (r, c) { return HARF[c] + (r + 1); };
  var alan = function (s) { // "A2:B6" → hücre adları listesi (satır satır)
    var p = up(s).split(":"), a = ayir(p[0]), b = ayir(p[1] || p[0]), out = [];
    if (!a || !b) return out;
    for (var r = Math.min(a.r, b.r); r <= Math.max(a.r, b.r); r++) for (var c = Math.min(a.c, b.c); c <= Math.max(a.c, b.c); c++) out.push(adi(r, c));
    return out;
  };

  // ---- Sayılar: Türkçe ondalık virgül ----
  var sayiMi = function (s) { return /^\s*-?\d+([.,]\d+)?\s*$/.test(String(s)); };
  var sayi = function (s) { return parseFloat(String(s).replace(",", ".")); };
  var yazSayi = function (n) { if (!isFinite(n)) return "#BÖL/0!"; var x = Math.round(n * 100) / 100; return String(x).replace(".", ","); };

  // ---- Formül hesaplama (küçük özyinelemeli ayrıştırıcı) ----
  var FONK = {
    "TOPLA": function (l) { return l.reduce(function (a, b) { return a + b; }, 0); },
    "ORTALAMA": function (l) { if (!l.length) throw "#BÖL/0!"; return l.reduce(function (a, b) { return a + b; }, 0) / l.length; },
    "MAK": function (l) { return l.length ? Math.max.apply(null, l) : 0; },
    "MİN": function (l) { return l.length ? Math.min.apply(null, l) : 0; },
    "BAĞ_DEĞ_SAY": function (l) { return l.length; }
  };
  var ESAD = { SUM: "TOPLA", AVERAGE: "ORTALAMA", MAX: "MAK", MIN: "MİN", COUNT: "BAĞ_DEĞ_SAY", MAKS: "MAK", "MİNİMUM": "MİN", "ORT": "ORTALAMA" };
  var fonkAdi = function (s) { s = up(s); return ESAD[s] || s; };

  function hesapla(st, f, derin) {
    if ((derin || 0) > 30) throw "#DÖNGÜ!";
    var s = up(f).replace(/^=/, ""), i = 0;
    var bos = function () { while (s[i] === " ") i++; };
    var hucreSayi = function (ad) { var v = deger(st, ad, (derin || 0) + 1); if (typeof v === "string" && v[0] === "#") throw v; return typeof v === "number" ? v : (v === "" ? 0 : (sayiMi(v) ? sayi(v) : NaN)); };
    function liste() { // fonksiyon argümanları: alanlar, hücreler, sayılar; boş ve yazı hücreleri atlanır
      var l = [];
      for (;;) {
        bos();
        var m = /^([A-J][1-9][0-9]?)\s*:\s*([A-J][1-9][0-9]?)/.exec(s.slice(i));
        if (m) {
          i += m[0].length;
          alan(m[1] + ":" + m[2]).forEach(function (ad) { var v = deger(st, ad, (derin || 0) + 1); if (typeof v === "string" && v[0] === "#") throw v; if (typeof v === "number") l.push(v); else if (v !== "" && sayiMi(v)) l.push(sayi(v)); });
        } else { var v = topla(); if (!isNaN(v)) l.push(v); }
        bos();
        if (s[i] === ";" || s[i] === ",") { i++; continue; }
        return l;
      }
    }
    function oge() {
      bos();
      if (s[i] === "(") { i++; var v = topla(); bos(); if (s[i] !== ")") throw "#DEĞER!"; i++; return v; }
      if (s[i] === "-") { i++; return -oge(); }
      var m = /^\d+([.,]\d+)?/.exec(s.slice(i));
      if (m) { i += m[0].length; return sayi(m[0]); }
      m = /^([A-ZÇĞİÖŞÜ_]+)\s*\(/.exec(s.slice(i));
      if (m) {
        var ad = fonkAdi(m[1]); i += m[0].length;
        if (!FONK[ad]) throw "#AD?";
        var l = liste(); bos(); if (s[i] !== ")") throw "#DEĞER!"; i++;
        return FONK[ad](l);
      }
      m = /^[A-J][1-9][0-9]?/.exec(s.slice(i));
      if (m) { i += m[0].length; return hucreSayi(m[0]); }
      throw "#DEĞER!";
    }
    function carp() { var v = oge(); for (;;) { bos(); if (s[i] === "*") { i++; v *= oge(); } else if (s[i] === "/") { i++; var b = oge(); if (b === 0) throw "#BÖL/0!"; v /= b; } else return v; } }
    function topla() { var v = carp(); for (;;) { bos(); if (s[i] === "+") { i++; v += carp(); } else if (s[i] === "-") { i++; v -= carp(); } else return v; } }
    var v = topla(); bos();
    if (i < s.length) throw "#DEĞER!";
    if (isNaN(v)) throw "#DEĞER!";
    return v;
  }

  // ---- Durum ----
  var yeni = function (cfg) {
    var st = { h: {}, kalin: {}, sec: "A1", bas: "A1", grafik: null, sutun: cfg.sutun || 5, satir: cfg.satir || 10, islem: 0 };
    Object.keys(cfg.veri || {}).forEach(function (k) { st.h[up(k)] = String(cfg.veri[k]); });
    (cfg.kalin || []).forEach(function (k) { st.kalin[up(k)] = true; });
    return st;
  };
  // Hücrenin değeri: sayı, yazı ya da "#..." hata. Formüller hesaplanır.
  function deger(st, ad, derin) {
    var ham = st.h[up(ad)];
    if (ham == null || ham === "") return "";
    if (ham[0] === "=") { try { return hesapla(st, ham, derin); } catch (e) { return typeof e === "string" ? e : "#DEĞER!"; } }
    return sayiMi(ham) ? sayi(ham) : ham;
  }
  var metin = function (st, ad) { var v = deger(st, ad); return typeof v === "number" ? yazSayi(v) : v; };
  var yaz = function (st, ad, s) {
    ad = up(ad); s = String(s == null ? "" : s);
    if (s[0] === "=") s = "=" + up(s.slice(1)).replace(/\s+/g, "").replace(/\b(SUM|AVERAGE|MAX|MIN|COUNT)\(/g, function (x, f) { return ESAD[f] + "("; });
    if (s === "") delete st.h[ad]; else st.h[ad] = s;
    st.islem++;
    return st;
  };
  var kalinYap = function (st, adlar) { var hepsi = adlar.every(function (a) { return st.kalin[a]; }); adlar.forEach(function (a) { if (hepsi) delete st.kalin[a]; else st.kalin[a] = true; }); st.islem++; return st; };
  // Veri bölgesi: 2. satırdan başlar; A sütunu boş ya da satırda formül olan ilk satırda (Toplam, Ortalama) biter
  var formulluSatir = function (st, r) { for (var c = 0; c < st.sutun; c++) { var v = st.h[adi(r, c)]; if (v && v[0] === "=") return true; } return false; };
  var veriSatirlari = function (st) { var r = 1, out = []; while (r < st.satir && st.h[adi(r, 0)] != null && st.h[adi(r, 0)] !== "" && !formulluSatir(st, r)) { out.push(r); r++; } return out; };
  var kullanilanSutun = function (st) { var n = 0; Object.keys(st.h).forEach(function (k) { var p = ayir(k); if (p) n = Math.max(n, p.c + 1); }); return n; };
  var sirala = function (st, c, azalan) {
    var rows = veriSatirlari(st), n = kullanilanSutun(st);
    var kayit = rows.map(function (r) { var o = []; for (var j = 0; j < n; j++) o.push(st.h[adi(r, j)]); return o; });
    var anahtar = function (o) { var v = o[c]; return v == null ? "" : (sayiMi(v) ? sayi(v) : up(v)); };
    kayit.sort(function (a, b) { var x = anahtar(a), y = anahtar(b), d = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "tr"); return azalan ? -d : d; });
    rows.forEach(function (r, i) { for (var j = 0; j < n; j++) { var v = kayit[i][j]; if (v == null) delete st.h[adi(r, j)]; else st.h[adi(r, j)] = v; } });
    st.siralama = { c: c, azalan: !!azalan }; st.islem++;
    return st;
  };
  // Grafik verisi: seçili alan iki sütunluysa o, değilse A sütunu etiket, B sütunu değer (veri bölgesi)
  var grafikVerisi = function (st, sec) {
    var a = ayir(st.bas), b = ayir(st.sec), c0 = 0, c1 = 1, rows = veriSatirlari(st), baslik = metin(st, "B1");
    if (sec !== false && a && b && a.c !== b.c && Math.abs(a.r - b.r) > 0) {
      c0 = Math.min(a.c, b.c); c1 = Math.max(a.c, b.c); var r0 = Math.min(a.r, b.r), r1 = Math.max(a.r, b.r);
      if (typeof deger(st, adi(r0, c1)) !== "number") { baslik = metin(st, adi(r0, c1)); r0++; }
      rows = []; for (var r = r0; r <= r1; r++) rows.push(r);
    }
    return { baslik: String(baslik || ""), etiket: rows.map(function (r) { return String(metin(st, adi(r, c0))); }), deger: rows.map(function (r) { var v = deger(st, adi(r, c1)); return typeof v === "number" ? v : 0; }) };
  };
  var grafikEkle = function (st, tur) { st.grafik = { tur: tur, veri: grafikVerisi(st) }; st.islem++; return st; };

  // ---- Şartlar ----
  var esit = function (a, b) { if (typeof a === "number" || sayiMi(b)) return Math.abs((typeof a === "number" ? a : sayi(a)) - sayi(b)) < 0.01; return up(String(a)).trim() === up(String(b)).trim(); };
  var sart = function (st, s) {
    switch (s.tip) {
      case "sec": return up(st.sec) === up(s.hucre);
      case "deger": return esit(deger(st, s.hucre), s.esit);
      case "dolu": return alan(s.alan).every(function (a) { return deger(st, a) !== ""; });
      case "formul": var ham = st.h[up(s.hucre)] || ""; return ham[0] === "=" && (!s.fonk || ham.indexOf(fonkAdi(s.fonk) + "(") >= 0) && (s.deger == null || esit(deger(st, s.hucre), s.deger));
      case "kalin": return alan(s.alan || s.hucre).every(function (a) { return st.kalin[a]; });
      case "sirali":
        var p = ayir(s.sutun + "1"), rows = veriSatirlari(st);
        if (!p || rows.length < 2) return false;
        for (var i = 1; i < rows.length; i++) { var x = deger(st, adi(rows[i - 1], p.c)), y = deger(st, adi(rows[i], p.c)); if (typeof x !== "number" || typeof y !== "number") return false; if (s.azalan ? x < y : x > y) return false; }
        return !!st.siralama && st.siralama.c === p.c;
      case "grafik": return !!st.grafik && (!s.grafik || st.grafik.tur === s.grafik);
    }
    return false;
  };

  // ---- Grafik çizimi (SVG) ----
  var RENK = ["#1E4FA3", "#D94A2B", "#0E7C7C", "#E5A100", "#6448D1", "#2F7F45", "#B5487A", "#5B6270"];
  var x = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function grafikSvg(g) {
    var v = g.veri, n = v.deger.length, mak = Math.max.apply(null, v.deger.concat([1])), W = 560, H = 300, L = 44, B = 250, T = 30, h = "";
    var ozet = x(v.baslik) + ": " + v.etiket.map(function (e, i) { return x(e) + " " + yazSayi(v.deger[i]); }).join(", ");
    if (g.tur === "pasta") {
      var top = v.deger.reduce(function (a, b) { return a + b; }, 0) || 1, a0 = -Math.PI / 2, cx = 150, cy = 160, R = 120;
      v.deger.forEach(function (d, i) {
        var a1 = a0 + 2 * Math.PI * d / top, buyuk = a1 - a0 > Math.PI ? 1 : 0;
        h += d >= top ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + RENK[i % 8] + '"/>' :
          '<path d="M' + cx + " " + cy + "L" + (cx + R * Math.cos(a0)).toFixed(1) + " " + (cy + R * Math.sin(a0)).toFixed(1) + "A" + R + " " + R + " 0 " + buyuk + " 1 " + (cx + R * Math.cos(a1)).toFixed(1) + " " + (cy + R * Math.sin(a1)).toFixed(1) + 'Z" fill="' + RENK[i % 8] + '" stroke="#fff" stroke-width="2"/>';
        h += '<rect x="310" y="' + (60 + i * 30) + '" width="18" height="18" rx="3" fill="' + RENK[i % 8] + '"/><text x="336" y="' + (74 + i * 30) + '" font-size="15">' + x(v.etiket[i]) + " (%" + Math.round(100 * d / top) + ")</text>";
        a0 = a1;
      });
    } else {
      for (var k = 0; k <= 4; k++) { var yy = B - (B - T) * k / 4; h += '<line x1="' + L + '" x2="' + W + '" y1="' + yy + '" y2="' + yy + '" stroke="#E1E4EC"/><text x="' + (L - 6) + '" y="' + (yy + 5) + '" font-size="12" text-anchor="end" fill="#5B6270">' + yazSayi(mak * k / 4) + "</text>"; }
      var adim = (W - L) / Math.max(n, 1), pts = [];
      v.deger.forEach(function (d, i) {
        var cxp = L + adim * (i + 0.5), yv = B - (B - T) * d / mak;
        if (g.tur === "cizgi") pts.push(cxp.toFixed(1) + "," + yv.toFixed(1));
        else h += '<rect x="' + (cxp - adim * 0.3).toFixed(1) + '" y="' + yv.toFixed(1) + '" width="' + (adim * 0.6).toFixed(1) + '" height="' + (B - yv).toFixed(1) + '" rx="3" fill="' + RENK[i % 8] + '"/>';
        h += '<text x="' + cxp.toFixed(1) + '" y="' + (yv - 6).toFixed(1) + '" font-size="13" font-weight="700" text-anchor="middle">' + yazSayi(d) + "</text>";
        h += '<text x="' + cxp.toFixed(1) + '" y="' + (B + 20) + '" font-size="13" text-anchor="middle" fill="#30343F">' + x(v.etiket[i]).slice(0, 14) + "</text>";
      });
      if (pts.length) h += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#D94A2B" stroke-width="3"/>' + pts.map(function (p) { var q = p.split(","); return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" fill="#D94A2B"/>'; }).join("");
    }
    return '<figure class="tb-grafik"><figcaption>' + x(v.baslik || "Grafik") + '</figcaption><svg viewBox="0 0 ' + W + " " + (H - 10) + '" role="img" aria-label="' + ({ sutun: "Sütun grafiği", pasta: "Pasta grafiği", cizgi: "Çizgi grafiği" }[g.tur]) + ". " + ozet + '">' + h + "</svg></figure>";
  }

  // ---- Görünüm ----
  function mount(el, cfg, o) {
    var U = BD.uyg, esc = U.esc, st = yeni(cfg), duzen = null, surukle = false, P;
    el.innerHTML = '<div class="uy uy-tablo"><div class="uy-alan"></div><aside class="uy-panel" aria-label="Görevler"></aside></div>';
    var alanEl = el.querySelector(".uy-alan");
    P = U.panel(el.querySelector(".uy-panel"), cfg.gorevler.map(function (g) { return { metin: g.metin, ipucu: g.ipucu, tamam: function (s) { return sart(s, g.sart); } }; }), {
      onDone: o.onDone, bitisMetni: cfg.bitis || "Görev tamam! Bütün görevleri bitirdin.",
      onReset: function () { st = yeni(cfg); duzen = null; ciz(); odak(); }
    });
    var secAlan = function () { return alan(st.bas + ":" + st.sec); };
    var ciz = function () {
      var a = ayir(st.bas), b = ayir(st.sec), r0 = Math.min(a.r, b.r), r1 = Math.max(a.r, b.r), c0 = Math.min(a.c, b.c), c1 = Math.max(a.c, b.c);
      var ham = duzen ? duzen.v : (st.h[st.sec] || "");
      var h = '<div class="tb">' +
        '<div class="tb-baslik">' + esc(cfg.dosya || "tablo.ods") + ' - Tablolama programı</div>' +
        '<div class="tb-arac" role="toolbar" aria-label="Araç çubuğu">' +
          '<button type="button" class="tb-btn' + (st.kalin[st.sec] ? " on" : "") + '" data-k="kalin" aria-pressed="' + !!st.kalin[st.sec] + '" title="Kalın (Ctrl+B)"><b>K</b> Kalın</button>' +
          '<span class="tb-ayrac"></span>' +
          '<button type="button" class="tb-btn" data-k="artan" title="Seçili sütuna göre küçükten büyüğe sırala">↑ Artan sırala</button>' +
          '<button type="button" class="tb-btn" data-k="azalan" title="Seçili sütuna göre büyükten küçüğe sırala">↓ Azalan sırala</button>' +
          '<span class="tb-ayrac"></span>' +
          '<span class="tb-etk">Grafik ekle:</span>' +
          '<button type="button" class="tb-btn" data-k="g:sutun">▮ Sütun</button><button type="button" class="tb-btn" data-k="g:pasta">◔ Pasta</button><button type="button" class="tb-btn" data-k="g:cizgi">⟋ Çizgi</button>' +
        '</div>' +
        '<div class="tb-cubuk"><input class="tb-ad" aria-label="Ad kutusu: seçili hücrenin adı" value="' + esc(r0 === r1 && c0 === c1 ? st.sec : adi(r0, c0) + ":" + adi(r1, c1)) + '" spellcheck="false">' +
          '<span class="tb-fx" aria-hidden="true">fx</span><input class="tb-formul" aria-label="Formül çubuğu: ' + esc(st.sec) + ' hücresinin içeriği" value="' + esc(ham) + '" spellcheck="false" autocomplete="off"></div>' +
        (cfg.not ? '<p class="tb-not">' + esc(cfg.not) + '</p>' : "") +
        '<div class="tb-kap"><table class="tb-tablo" role="grid" aria-label="Hesap tablosu" tabindex="0" aria-activedescendant="tbh-' + st.sec + '"><thead><tr><th class="tb-kose"></th>';
      for (var c = 0; c < st.sutun; c++) h += '<th scope="col" class="tb-sb' + (c >= c0 && c <= c1 ? " on" : "") + '" data-sut="' + c + '">' + HARF[c] + "</th>";
      h += "</tr></thead><tbody>";
      for (var r = 0; r < st.satir; r++) {
        h += '<tr><th scope="row" class="tb-sn' + (r >= r0 && r <= r1 ? " on" : "") + '">' + (r + 1) + "</th>";
        for (c = 0; c < st.sutun; c++) {
          var ad = adi(r, c), v = deger(st, ad), ic = r >= r0 && r <= r1 && c >= c0 && c <= c1;
          var cls = "tb-h" + (ad === st.sec ? " sec" : ic ? " ic" : "") + (typeof v === "number" ? " sayi" : "") + (st.kalin[ad] ? " kalin" : "") + (typeof v === "string" && v[0] === "#" ? " hata" : "");
          h += '<td id="tbh-' + ad + '" role="gridcell" class="' + cls + '" data-h="' + ad + '" aria-label="' + ad + (v === "" ? " boş" : ", " + esc(metin(st, ad))) + '"' + (ad === st.sec ? ' aria-selected="true"' : "") + ">" +
            (duzen && duzen.ad === ad && duzen.yer === "hucre" ? '<input class="tb-duz" aria-label="' + ad + ' hücresine yaz" value="' + esc(duzen.v) + '" spellcheck="false" autocomplete="off">' : esc(metin(st, ad))) + "</td>";
        }
        h += "</tr>";
      }
      h += "</tbody></table></div>" + (st.grafik ? grafikSvg(st.grafik) : "") + "</div>";
      alanEl.innerHTML = h;
      var d = alanEl.querySelector(".tb-duz");
      if (d) { d.focus(); var n = d.value.length; d.setSelectionRange(n, n); }
    };
    var odak = function () { var t = alanEl.querySelector(".tb-tablo"); if (t) t.focus({ preventScroll: true }); };
    var git = function (dr, dc, genislet) {
      var p = ayir(st.sec), r = Math.max(0, Math.min(st.satir - 1, p.r + dr)), c = Math.max(0, Math.min(st.sutun - 1, p.c + dc));
      st.sec = adi(r, c); if (!genislet) st.bas = st.sec;
    };
    var islendi = function () { P.bak(st); };
    var bitir = function (dr, dc) { // düzenlemeyi kaydet
      if (!duzen) return;
      var ad = duzen.ad, v = duzen.v; duzen = null;
      if ((st.h[ad] || "") !== v) yaz(st, ad, v);
      st.sec = st.bas = ad; if (dr || dc) git(dr || 0, dc || 0);
      ciz(); islendi(); odak();
    };
    var basla = function (ilk, yer) { duzen = { ad: st.sec, v: ilk == null ? (st.h[st.sec] || "") : ilk, yer: yer || "hucre" }; st.bas = st.sec; ciz(); };
    ciz();

    alanEl.addEventListener("mousedown", function (e) {
      var td = e.target.closest(".tb-h"), sb = e.target.closest(".tb-sb");
      if (sb) { e.preventDefault(); if (duzen) bitir(); var c = +sb.getAttribute("data-sut"); st.bas = adi(0, c); st.sec = adi(st.satir - 1, c); ciz(); odak(); islendi(); return; }
      if (!td || e.target.closest(".tb-duz")) return;
      e.preventDefault();
      var ad = td.getAttribute("data-h");
      if (duzen && duzen.v[0] === "=" && duzen.ad !== ad) { // formül yazarken hücreye tıklamak adını ekler
        duzen.v += ad; ciz(); var f = alanEl.querySelector(duzen.yer === "hucre" ? ".tb-duz" : ".tb-formul"); if (f) { f.focus(); f.value = duzen.v; } return;
      }
      if (duzen) bitir();
      st.sec = ad; if (!e.shiftKey) st.bas = ad; surukle = true;
      ciz(); odak(); islendi();
    });
    alanEl.addEventListener("mouseover", function (e) { if (!surukle) return; var td = e.target.closest(".tb-h"); if (!td) return; var ad = td.getAttribute("data-h"); if (ad !== st.sec) { st.sec = ad; ciz(); odak(); } });
    document.addEventListener("mouseup", function () { if (surukle) { surukle = false; islendi(); } });
    alanEl.addEventListener("dblclick", function (e) { var td = e.target.closest(".tb-h"); if (td && !duzen) basla(null, "hucre"); });

    alanEl.addEventListener("click", function (e) {
      var b = e.target.closest(".tb-btn"); if (!b) return;
      if (duzen) bitir();
      var k = b.getAttribute("data-k"), p = ayir(st.sec);
      if (k === "kalin") kalinYap(st, secAlan());
      else if (k === "artan" || k === "azalan") {
        if (!veriSatirlari(st).length) { P.mesaj("Sıralanacak veri yok."); return; }
        sirala(st, p.c, k === "azalan");
      } else if (k.indexOf("g:") === 0) grafikEkle(st, k.slice(2));
      ciz(); islendi();
      var g = alanEl.querySelector(".tb-grafik"); if (k.indexOf("g:") === 0 && g && g.scrollIntoView) g.scrollIntoView({ block: "nearest" });
      var nb = alanEl.querySelector('.tb-btn[data-k="' + k + '"]'); if (nb) nb.focus();
    });

    alanEl.addEventListener("input", function (e) {
      if (e.target.classList.contains("tb-duz") || e.target.classList.contains("tb-formul")) {
        if (!duzen) duzen = { ad: st.sec, v: "", yer: "cubuk" };
        duzen.v = e.target.value;
        var diger = alanEl.querySelector(e.target.classList.contains("tb-duz") ? ".tb-formul" : ".tb-duz"); if (diger) diger.value = duzen.v;
      }
    });
    alanEl.addEventListener("focusin", function (e) { if (e.target.classList.contains("tb-formul") && !duzen) duzen = { ad: st.sec, v: st.h[st.sec] || "", yer: "cubuk" }; });
    alanEl.addEventListener("keydown", function (e) {
      var t = e.target;
      if (t.classList.contains("tb-ad")) { // ad kutusu: hücre adı yazıp Enter ile git
        if (e.key === "Enter") { e.preventDefault(); var hedef = up(t.value).split(":"), a = ayir(hedef[0]), b = ayir(hedef[1] || hedef[0]); if (a && b && a.r < st.satir && b.r < st.satir && a.c < st.sutun && b.c < st.sutun) { st.bas = adi(a.r, a.c); st.sec = adi(b.r, b.c); ciz(); odak(); islendi(); } else P.mesaj("Böyle bir hücre yok. Örnek: C3"); }
        return;
      }
      if (t.classList.contains("tb-duz") || t.classList.contains("tb-formul")) {
        if (e.key === "Enter") { e.preventDefault(); if (!duzen) duzen = { ad: st.sec, v: t.value }; bitir(1, 0); }
        else if (e.key === "Tab") { e.preventDefault(); if (!duzen) duzen = { ad: st.sec, v: t.value }; bitir(0, e.shiftKey ? -1 : 1); }
        else if (e.key === "Escape") { e.preventDefault(); duzen = null; ciz(); odak(); }
        return;
      }
      if (!t.classList.contains("tb-tablo")) return;
      var ok = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (ok) { e.preventDefault(); git(ok[0], ok[1], e.shiftKey); ciz(); odak(); islendi(); return; }
      if (e.key === "Enter" || e.key === "F2") { e.preventDefault(); basla(null, "hucre"); return; }
      if (e.key === "Tab") { if (e.shiftKey ? ayir(st.sec).c > 0 : ayir(st.sec).c < st.sutun - 1) { e.preventDefault(); git(0, e.shiftKey ? -1 : 1); ciz(); odak(); islendi(); } return; }
      if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); secAlan().forEach(function (a) { yaz(st, a, ""); }); ciz(); odak(); islendi(); return; }
      if ((e.ctrlKey || e.metaKey) && (e.key === "b" || e.key === "B")) { e.preventDefault(); kalinYap(st, secAlan()); ciz(); odak(); islendi(); return; }
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); basla(e.key, "hucre"); }
    });
  }

  BD.tablo = { yeni: yeni, yaz: yaz, deger: deger, metin: metin, hesapla: hesapla, sirala: sirala, kalinYap: kalinYap, grafikEkle: grafikEkle, grafikVerisi: grafikVerisi, sart: sart, alan: alan, ayir: ayir, veriSatirlari: veriSatirlari, mount: mount };
  if (BD.uyg) BD.uyg.kayit("tablo", { mount: mount, sayi: function (cfg) { return cfg.gorevler.length; } });
})();
