/* İleri düzey arama benzetimi (uygulama türü "arama"): internetsiz çalışan küçük bir arama motoru. Sonuçlar ders dosyasındadır.
   Ders dosyasında:
     uygulama: { tur: "arama", adres: "ara.okul",
       operatorler: false,   // isteğe bağlı: operatör şeridini gizler (operatörlerin öğretilmediği derslerde)
       sonuclar: [{ id, baslik, url, ozet, tur: "html"|"pdf"|"pptx", etiket, icerik }],   // icerik: sonuca tıklayınca açılan sayfanın metni; etiket: "Sponsorlu" gibi küçük etiket
       degerlendir: true,   // isteğe bağlı: öğrenci her sonucu "Güvenilir / Güvenilmez" diye işaretler, "Sonucu gör" ile puanını görür.
                            // Bu durumda her sonuçta guvenilir: true|false ve neden (sonuç ekranında yazar) olur; sayfa metni cevabı söylemez.
       gorevler: [{ metin, ipucu, sart, cozum }] }
   Sorgu: kelimeler (en az biri geçmeli, çok geçen önce), "tam ifade", -çıkar, -"ifade çıkar", site:alan, filetype:pdf, a OR b
   Şartlar: sonuc { op: [tirnak|eksi|site|filetype|or], icerir: [id], icermez: [id], enCok }  ·  acildi { id }  ·  acildi { ids: [id], en }: ids'ten en az "en" tanesi açıldı  ·  degerlendirildi: işaretler bitti, sonuç görüldü
   Durum işlemleri (BD.arama.*) DOM'a dokunmaz. Test: node --test tools/arama.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  // Türkçe küçük harf, şapkasız: "Rüzgâr" ile "rüzgar" aynı
  var norm = function (s) { return String(s || "").toLocaleLowerCase("tr").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/\s+/g, " ").trim(); };

  // Sorguyu parçalara ayır: [{ t: "kelime"|"ifade"|"site"|"filetype", v, eksi }] ve OR grupları
  function coz(q) {
    var parca = String(q || "").match(/-?"[^"]*"?|\S+/g) || [], terimler = [], gruplar = [], op = {};
    parca.forEach(function (p) {
      if (p === "OR") { op.or = true; terimler.push("OR"); return; }
      var eksi = p.charAt(0) === "-" && p.length > 1; if (eksi) p = p.slice(1);
      var m = /^(site|filetype):(.+)$/i.exec(p), x;
      if (m) x = { t: m[1].toLowerCase(), v: norm(m[2]).replace(/^\./, "") };
      else if (p.charAt(0) === '"') x = { t: "ifade", v: norm(p.replace(/"/g, "")) };
      else x = { t: "kelime", v: norm(p) };
      if (!x.v) return;
      x.eksi = eksi;
      if (x.t === "ifade" && !eksi) op.tirnak = true;
      if (eksi) op.eksi = true;
      if (x.t === "site") op.site = true;
      if (x.t === "filetype") op.filetype = true;
      terimler.push(x);
    });
    // OR'un iki yanındaki olumlu terimler bir grup olur: a OR b OR c
    for (var i = 0; i < terimler.length; i++) {
      var x2 = terimler[i]; if (x2 === "OR") continue;
      if (terimler[i - 1] === "OR" && gruplar.length && !x2.eksi) gruplar[gruplar.length - 1].push(x2);
      else gruplar.push([x2]);
    }
    return { gruplar: gruplar, op: op };
  }
  var host = function (url) { return norm(String(url).replace(/^https?:\/\//, "").split("/")[0]); };
  var metin = function (r) { return " " + norm(r.baslik + " " + r.ozet) + " "; };
  var uyar = function (r, x) {
    if (x.t === "site") { var h = host(r.url); return h === x.v || h.slice(-(x.v.length + 1)) === "." + x.v; }
    if (x.t === "filetype") return (r.tur || "html") === x.v;
    return metin(r).indexOf(x.v) >= 0;
  };
  // Arama: süzgeçler kesin; tırnak ve OR grupları zorunlu; tek kelimelerden en az biri geçmeli, çok geçen önce gelir
  function ara(sonuclar, q) {
    var c = coz(q), kesin = [], yumusak = [];
    c.gruplar.forEach(function (g) { if (g.length > 1 || g[0].eksi || g[0].t !== "kelime") kesin.push(g); else yumusak.push(g[0]); });
    if (!kesin.length && !yumusak.length) return { liste: [], op: c.op };
    var puanli = [];
    sonuclar.forEach(function (r, i) {
      for (var k = 0; k < kesin.length; k++) {
        var g = kesin[k];
        if (g.length === 1 && g[0].eksi) { if (uyar(r, g[0])) return; }
        else if (!g.some(function (x) { return uyar(r, x); })) return;
      }
      var p = yumusak.filter(function (x) { return uyar(r, x); }).length;
      var olumluKesin = kesin.some(function (g) { return !(g.length === 1 && g[0].eksi); });
      if (yumusak.length && !p && !olumluKesin) return;
      puanli.push({ r: r, p: p, i: i });
    });
    puanli.sort(function (a, b) { return b.p - a.p || a.i - b.i; });
    return { liste: puanli.map(function (x) { return x.r.id; }), op: c.op };
  }

  var yeni = function () { return { sorgu: "", liste: null, op: {}, acik: null, acilanlar: [], islem: 0, isaret: {}, sonuc: null }; };
  // Güvenilir mi işaretleme: deger true (güvenilir) / false (güvenilmez). Sonuç görüldükten sonra işaret değişmez.
  var isaretle = function (st, id, deger) { if (!st.sonuc) { st.isaret[id] = deger; st.islem++; } return st; };
  var isaretsiz = function (st, cfg) { return cfg.sonuclar.filter(function (r) { return typeof st.isaret[r.id] !== "boolean"; }).map(function (r) { return r.id; }); };
  // Hepsi işaretliyse sonucu hesaplar: { dogru, toplam, satirlar: [{ id, secim, dogru, ok }] }; değilse null
  function degerlendir(st, cfg) {
    if (isaretsiz(st, cfg).length) return null;
    var satirlar = cfg.sonuclar.map(function (r) { return { id: r.id, secim: st.isaret[r.id], dogru: !!r.guvenilir, ok: st.isaret[r.id] === !!r.guvenilir }; });
    st.sonuc = { dogru: satirlar.filter(function (x) { return x.ok; }).length, toplam: satirlar.length, satirlar: satirlar };
    st.acik = null; st.islem++;
    return st.sonuc;
  }
  var sorgula = function (st, cfg, q) { var s = ara(cfg.sonuclar, q); st.sorgu = q; st.liste = s.liste; st.op = s.op; st.acik = null; st.islem++; return st; };
  var ac = function (st, id) { st.acik = id; if (st.acilanlar.indexOf(id) < 0) st.acilanlar.push(id); st.islem++; return st; };
  function sart(st, s) {
    if (s.tip === "degerlendirildi") return !!st.sonuc;
    if (s.tip === "acildi" && s.ids) return s.ids.filter(function (id) { return st.acilanlar.indexOf(id) >= 0; }).length >= (s.en || s.ids.length);
    if (s.tip === "acildi") return st.acilanlar.indexOf(s.id) >= 0;
    if (s.tip !== "sonuc" || !st.liste || !st.liste.length) return false;
    var l = st.liste;
    return (s.op || []).every(function (o) { return st.op[o]; }) &&
      (s.icerir || []).every(function (id) { return l.indexOf(id) >= 0; }) &&
      (s.icermez || []).every(function (id) { return l.indexOf(id) < 0; }) &&
      (s.enCok == null || l.length <= s.enCok);
  }

  // ---- Görünüm ----
  function mount(el, cfg, o) {
    var U = BD.uyg, esc = U.esc, st = yeni(), P;
    var bul = function (id) { for (var i = 0; i < cfg.sonuclar.length; i++) if (cfg.sonuclar[i].id === id) return cfg.sonuclar[i]; return null; };
    el.innerHTML = '<div class="uy uy-arama"><div class="uy-alan"></div><aside class="uy-panel" aria-label="Görevler"></aside></div>';
    var alan = el.querySelector(".uy-alan");
    P = U.panel(el.querySelector(".uy-panel"), cfg.gorevler.map(function (g) { return { metin: g.metin, ipucu: g.ipucu, tamam: function (s) { return sart(s, g.sart); } }; }), {
      onDone: o.onDone, bitisMetni: cfg.bitis || "Görev tamam! Artık aradığını hızla buluyorsun.",
      onReset: function () { st = yeni(); ciz(".ar-q"); }
    });
    var TUR = { pdf: "PDF", pptx: "Sunu", docx: "Belge" };
    var etk = function (x) { var t = x.etiket || TUR[x.tur]; return t ? ' <span class="tag">' + esc(t) + "</span>" : ""; };
    var ciz = function (odak) {
      var h = '<div class="ar"><div class="ar-bar"><span class="ar-adres">' + esc(cfg.adres || "ara.okul") + (st.liste ? "/?q=" + esc(st.sorgu) : "") + "</span></div>" +
        '<form class="ar-form" role="search"><label class="sr" for="arq">Arama</label><input id="arq" class="ar-q" autocomplete="off" spellcheck="false" value="' + esc(st.sorgu) + '" placeholder="Aramak istediğini yaz"><button type="submit" class="btn primary">Ara</button></form>' +
        (cfg.operatorler === false ? "" : '<div class="ar-op" aria-label="Operatörler">' + [['"..."', "tam ifade"], ["-", "çıkar"], ["site:", "alan adı"], ["filetype:", "dosya türü"], ["OR", "ya da"]].map(function (x) { return "<span><code>" + x[0] + "</code> " + x[1] + "</span>"; }).join("") + "</div>");
      var G = function (d) { return d ? "Güvenilir" : "Güvenilmez"; };
      if (st.sonuc && !st.acik && st.sonucGor) {
        h += '<div class="ar-sonuc"><p class="ar-puan" role="status"><b>' + st.sonuc.toplam + " sonucun " + st.sonuc.dogru + " tanesini doğru işaretledin.</b></p><ul>" +
          st.sonuc.satirlar.map(function (x) { var r = bul(x.id);
            return '<li class="' + (x.ok ? "ok" : "no") + '"><span class="ar-sim" aria-hidden="true">' + (x.ok ? "✓" : "✗") + '</span><div><b>' + esc(r.baslik) + '</b><small>' + (x.ok ? "Doğru: " + G(x.dogru) : "Sen: " + G(x.secim) + " · Doğrusu: " + G(x.dogru)) + "</small>" + (r.neden ? "<p>" + esc(r.neden) + "</p>" : "") + "</div></li>"; }).join("") +
          '</ul><button type="button" class="btn ar-sgeri">← Sonuçlara dön</button></div>';
      } else if (st.acik) {
        var r = bul(st.acik);
        h += '<div class="ar-sayfa"><button type="button" class="btn ar-geri">← Sonuçlara dön</button><div class="ar-url">' + esc(r.url) + etk(r) + "</div><h4>" + esc(r.baslik) + "</h4><p>" + esc(r.icerik || r.ozet) + "</p></div>";
      } else if (st.liste) {
        h += '<p class="ar-say" role="status">' + (st.liste.length ? st.liste.length + " sonuç bulundu" : "Sonuç yok. Sorguyu değiştirip yeniden dene.") + "</p>" +
          '<ol class="ar-liste">' + st.liste.map(function (id) {
            var x = bul(id);
            var im = "";
            if (cfg.degerlendir) im = '<div class="ar-isaret" role="group" aria-label="' + esc(x.baslik) + ': güvenilir mi?">' + [true, false].map(function (d) {
              return '<button type="button" class="chip-btn" data-isaret="' + esc(id) + '" data-d="' + (d ? 1 : 0) + '" aria-pressed="' + (st.isaret[id] === d) + '"' + (st.sonuc ? " disabled" : "") + ">" + G(d) + "</button>"; }).join("") + "</div>";
            return '<li><div class="ar-url">' + esc(x.url) + etk(x) + '</div><button type="button" class="ar-bas" data-ac="' + esc(id) + '">' + esc(x.baslik) + "</button><p>" + esc(x.ozet) + "</p>" + im + "</li>";
          }).join("") + "</ol>";
        if (cfg.degerlendir && st.liste.length) {
          var kalan = isaretsiz(st, cfg).length, n = cfg.sonuclar.length;
          h += '<div class="ar-alt">' + (st.sonuc ? '<button type="button" class="btn primary ar-sgor">Sonucumu yeniden gör</button>'
            : '<p class="hint">' + (n - kalan) + " / " + n + " sonucu işaretledin." + (isaretsiz(st, cfg).some(function (id) { return st.liste.indexOf(id) < 0; }) ? " Bazı sonuçlar listede yok: konunun adıyla yeniden ara." : "") + '</p><button type="button" class="btn primary ar-sgor"' + (kalan ? " disabled" : "") + ">Sonucu gör</button>") + "</div>";
        }
      } else h += '<p class="ar-say">Kutuya aramak istediğini yaz ve Ara\'ya bas.</p>';
      alan.innerHTML = h + "</div>";
      if (odak) { var x2 = alan.querySelector(odak); if (x2) x2.focus({ preventScroll: true }); }
    };
    var islendi = function (odak) { ciz(odak); P.bak(st); };
    ciz();
    alan.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = alan.querySelector(".ar-q").value.trim();
      if (!q) { P.mesaj("Önce kutuya bir şey yaz."); return; }
      sorgula(st, cfg, q); islendi(".ar-q");
    });
    alan.addEventListener("click", function (e) {
      var a = e.target.closest("[data-ac]");
      if (a) { ac(st, a.getAttribute("data-ac")); islendi(".ar-geri"); return; }
      if (e.target.closest(".ar-geri")) { st.acik = null; ciz(".ar-bas"); return; }
      var m = e.target.closest("[data-isaret]");
      if (m) { var id = m.getAttribute("data-isaret"); isaretle(st, id, m.getAttribute("data-d") === "1"); islendi('[data-isaret="' + id + '"][data-d="' + m.getAttribute("data-d") + '"]'); return; }
      if (e.target.closest(".ar-sgor")) { if (!st.sonuc) degerlendir(st, cfg); st.sonucGor = true; islendi(".ar-puan"); return; }
      if (e.target.closest(".ar-sgeri")) { st.sonucGor = false; ciz(".ar-sgor"); }
    });
  }

  BD.arama = { norm: norm, coz: coz, ara: ara, yeni: yeni, sorgula: sorgula, ac: ac, sart: sart, isaretle: isaretle, isaretsiz: isaretsiz, degerlendir: degerlendir, mount: mount };
  if (BD.uyg) BD.uyg.kayit("arama", { mount: mount, sayi: function (cfg) { return cfg.gorevler.length; } });
})();
