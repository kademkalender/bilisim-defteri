/* Puanlı bilgi yarışması (uygulama türü "puanli"): her öğrenci kendi bilgisayarında, kendi hızında oynar.
   Akış: adını yazar → sorular sırayla, her biri cfg.sure saniye (varsayılan 60), dört şık → cevaptan sonra doğru şık, gerekçe ve puan,
   "Sonraki soru" → sonda toplam puan ve doğru sayısı (öğretmen dolaşıp bakar). Doğru cevap 500 + kalan süreye göre en çok 500 puan.
   Ders dosyasında: uygulama: { tur: "puanli", aciklama, sure: 60, sorular: [{ q, opts: [4 şık], ok: 0-3, why }] }
   Kayıt: bd:puanli:<id> (ad, sıradaki soru, sorunun başladığı an, cevaplar); sayfa yenilenince kaldığı yerden sürer.
   Durum fonksiyonları (yeni, basla, kalan, cevapla, ileri, toplam) DOM'a dokunmaz. Test: node --test tools/puanli.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var HARF = "ABCD";

  var sureOf = function (cfg) { return cfg.sure || 60; };
  var yeni = function () { return { ad: "", q: -1, t: 0, cevap: [] }; };            // q: -1 giriş, sorular.length bitti
  var basla = function (st, ad, t) { st.ad = ad; st.q = 0; st.t = t; st.cevap = []; return st; };
  var kalan = function (st, cfg, t) { return Math.max(0, Math.ceil(sureOf(cfg) - (t - st.t) / 1000)); };
  var puan = function (ok, k, S) { return ok ? 500 + Math.round(500 * Math.max(0, Math.min(k, S)) / S) : 0; };
  // Cevap ya da süre dolması (sec: null). Aynı soruya ikinci cevap sayılmaz.
  var cevapla = function (st, cfg, sec, t) {
    if (st.q < 0 || st.q >= cfg.sorular.length || st.cevap[st.q]) return null;
    var Q = cfg.sorular[st.q], k = kalan(st, cfg, t), ok = sec != null && k > 0 && sec === Q.ok;
    st.cevap[st.q] = { sec: k > 0 ? sec : null, ok: ok, puan: puan(ok, k, sureOf(cfg)) };
    return st.cevap[st.q];
  };
  var ileri = function (st, cfg, t) { if (st.cevap[st.q]) { st.q++; st.t = t; } return st; };
  var toplam = function (st) { return st.cevap.reduce(function (p, c) { return p + (c ? c.puan : 0); }, 0); };
  var dogru = function (st) { return st.cevap.filter(function (c) { return c && c.ok; }).length; };

  var depo = {
    al: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    koy: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* kayıt yapılamazsa da çalışır */ } }
  };

  function mount(el, cfg, o) {
    o = o || {};
    var esc = BD.uyg.esc, key = "bd:puanli:" + (o.id || "x"), N = cfg.sorular.length, timer = null;
    var st = depo.al(key) || yeni();
    if (!st.cevap) st = yeni();
    var kaydet = function () { depo.koy(key, st); };

    var html = function () {
      if (st.q < 0) return '<div class="pu-giris"><p class="pu-yon">' + N + " soru, her soru için " + sureOf(cfg) + " saniye. Ne kadar hızlı doğru cevap verirsen o kadar çok puan alırsın.</p>" +
        '<label class="pu-etiket" for="pu-ad">Adın (bilgisayarda ikiyseniz iki ad)</label><input id="pu-ad" class="pu-yazi" maxlength="30" autocomplete="off" value="' + esc(st.ad) + '">' +
        '<p class="pu-hata" role="alert"></p><button type="button" class="btn primary pu-basla">Başla</button></div>';
      if (st.q >= N) return '<div class="pu-son"><p>Yarışma bitti, <b>' + esc(st.ad) + '</b>!</p><div class="pu-buyuk">' + toplam(st) + ' <small>puan</small></div><p>' + N + " sorudan " + dogru(st) + ' doğru. Puanını öğretmenine göster.</p>' +
        '<button type="button" class="btn pu-yeni">Yeniden oyna</button></div>';
      var Q = cfg.sorular[st.q], c = st.cevap[st.q];
      var h = '<div class="pu-ust"><span>Soru ' + (st.q + 1) + " / " + N + "</span><span>" + toplam(st) + " puan</span>" + (c ? "" : '<span class="pu-sayac" aria-label="Kalan süre">' + kalan(st, cfg, Date.now()) + "</span>") + "</div>" +
        '<p class="pu-soru">' + esc(Q.q) + '</p><div class="pu-siklar">' + Q.opts.map(function (x, i) {
          var cls = c ? (i === Q.ok ? " dogru" : c.sec === i ? " yanlis" : " soluk") : "";
          return '<button type="button" class="pu-sik pu-s' + i + cls + '" data-i="' + i + '"' + (c ? " disabled" : "") + '><b aria-hidden="true">' + HARF[i] + "</b><span>" + esc(x) + "</span></button>";
        }).join("") + "</div>";
      if (c) h += '<p class="pu-not ' + (c.ok ? "ok" : "no") + '" role="status">' + (c.ok ? "✓ Doğru! +" + c.puan + " puan." : c.sec == null ? "Süre doldu." : "Bu sefer olmadı.") + " " + esc(Q.why || "") + "</p>" +
        '<div class="pu-ileri"><button type="button" class="btn primary pu-sonraki">' + (st.q + 1 < N ? "Sonraki soru" : "Sonucu gör") + "</button></div>";
      return h;
    };
    var ciz = function (odak) {
      el.innerHTML = '<div class="card pu">' + html() + "</div>";
      var f = odak && el.querySelector(odak); if (f) f.focus();
    };
    var tik = function () {
      if (!document.body.contains(el)) { clearInterval(timer); return; }
      if (st.q < 0 || st.q >= N || st.cevap[st.q]) return;
      var k = kalan(st, cfg, Date.now()), s = el.querySelector(".pu-sayac");
      if (k <= 0) { cevapla(st, cfg, null, Date.now()); kaydet(); ciz(".pu-sonraki"); }
      else if (s) { s.textContent = k; s.classList.toggle("az", k <= 10); }
    };

    el.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null; if (!b) return;
      var c = b.classList;
      if (c.contains("pu-basla")) {
        var ad = el.querySelector("#pu-ad").value.replace(/\s+/g, " ").trim();
        if (!ad) { el.querySelector(".pu-hata").textContent = "Önce adını yaz."; el.querySelector("#pu-ad").focus(); return; }
        basla(st, ad, Date.now()); kaydet(); ciz(".pu-sik");
      } else if (b.hasAttribute("data-i")) { if (cevapla(st, cfg, +b.getAttribute("data-i"), Date.now())) { kaydet(); ciz(".pu-sonraki"); } }
      else if (c.contains("pu-sonraki")) {
        ileri(st, cfg, Date.now()); kaydet(); ciz(st.q < N ? ".pu-sik" : ".pu-yeni");
        if (st.q >= N && o.onDone) o.onDone(true);
      } else if (c.contains("pu-yeni")) { var a = st.ad; st = yeni(); st.ad = a; kaydet(); ciz("#pu-ad"); }
    });
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.id === "pu-ad") { var b = el.querySelector(".pu-basla"); if (b) b.click(); } });
    ciz();
    if (st.q >= N && o.onDone) o.onDone(true);
    timer = setInterval(tik, 250);
  }

  BD.puanli = { yeni: yeni, basla: basla, kalan: kalan, puan: puan, cevapla: cevapla, ileri: ileri, toplam: toplam, dogru: dogru, mount: mount };
  if (BD.uyg) BD.uyg.kayit("puanli", { mount: mount, sayi: function (cfg) { return cfg.sorular.length; } });
})();
