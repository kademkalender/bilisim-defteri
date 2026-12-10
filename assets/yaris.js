/* Yarışma slaytı: iki kişilik "Yapmalı mıyım, yapmamalı mıyım?" yarışması. Bilgisayar başındaki ikili oynar.
   Akış: kapak ("Etkinliğe başla", sunumun slaytında) → adlar (dersin Etkinlik bölümünde) → sorular sırayla (1. soru 1. oyuncuya, 2. soru 2. oyuncuya...) → sonuç.
   Her soruda iki şık ve 60 saniye. Doğru cevap veren oyuncunun taşı yarış pistinde bir kare ilerler; yanlışta ve süre dolunca ilerlemez,
   doğru şık yeşil olur ve gerekçe görünür. Sonunda kazanan (ya da berabere), "Yeniden oyna" ve "Sunuma dön".
   Yarışma Etkinlik bölümünde, bölümün genişliğine yayılan bir sahnede oynanır (app.js); durum sessionStorage'da tutulur, sayfa yenilenince kaldığı yerden sürer. Görünüm destenin paletinden (--deck-*, style.css "Yarışma").
   Ders slaytında: { yaris: { ust, baslik, sorular: [{ q, opts: ["...", "..."], ok: 0, why: "..." }] }, h: "Başlık" }
   Durum fonksiyonları (start, answer, timeout, next, winner) DOM'a dokunmaz; html(d, s) işaretlemeyi verir (katalog da kullanır).
   mount(el, d, { giris, onDon, key }) olayları ve sayacı bağlar; giris: true ise adlarla başlar, "Sunuma dön"den sonra da adlara döner. Sayaç slayt görünmüyorken durur. Test: node --test tools/yaris.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var L = "AB", SURE = 60;
  var clone = function (s) { return { ph: s.ph, ad: s.ad.slice(), q: s.q, puan: s.puan.slice(), sec: s.sec, kalan: s.kalan }; };
  var adOf = function (s, i) { return s.ad[i] || (i + 1) + ". oyuncu"; };
  var sira = function (s) { return s.q % 2; };

  var Y = {
    SURE: SURE,
    kapak: function () { return { ph: "kapak", ad: ["", ""], q: 0, puan: [0, 0], sec: null, kalan: SURE }; },
    giris: function (s) { var n = clone(s || Y.kapak()); n.ph = "giris"; return n; },
    // Adlar kırpılır, boşsa "1. oyuncu" yazılır
    start: function (ad) {
      var n = Y.kapak(); n.ph = "soru";
      n.ad = [0, 1].map(function (i) { var a = String(ad && ad[i] || "").replace(/\s+/g, " ").trim().slice(0, 14); return a || (i + 1) + ". oyuncu"; });
      if (n.ad[0].toLocaleLowerCase("tr") === n.ad[1].toLocaleLowerCase("tr")) n.ad[1] = n.ad[1].slice(0, 12) + " 2"; // aynı adlar ayırt edilsin
      return n;
    },
    answer: function (s, i, d) {
      if (s.ph !== "soru") return s;
      var n = clone(s); n.ph = "cevap"; n.sec = i;
      if (i === d.sorular[s.q].ok) n.puan[sira(s)]++;
      return n;
    },
    timeout: function (s) { if (s.ph !== "soru") return s; var n = clone(s); n.ph = "cevap"; n.sec = -1; n.kalan = 0; return n; },
    tick: function (s) { if (s.ph !== "soru") return s; if (s.kalan <= 1) return Y.timeout(s); var n = clone(s); n.kalan--; return n; },
    next: function (s, d) {
      if (s.ph !== "cevap") return s;
      var n = clone(s); n.sec = null; n.kalan = SURE;
      if (s.q + 1 >= d.sorular.length) n.ph = "son"; else { n.q++; n.ph = "soru"; }
      return n;
    },
    // 0 ya da 1: kazanan; -1: berabere
    winner: function (s) { return s.puan[0] === s.puan[1] ? -1 : s.puan[0] > s.puan[1] ? 0 : 1; },
    sira: sira,

    html: function (d, s) {
      s = s || Y.kapak();
      return '<div class="yaris yr-' + s.ph + '">' + ({ kapak: kapakHtml, giris: girisHtml, soru: oyunHtml, cevap: oyunHtml, son: sonHtml })[s.ph](d, s) + '</div>';
    },

    mount: function (el, d, opts) {
      var o = opts || {}, ilk = function () { return o.giris ? Y.giris(Y.kapak()) : Y.kapak(); }, s = load() || ilk();
      // Sayfa yenilenince oyun kaybolmasın: durum sekmeye özel sessionStorage'da (file:// altında da çalışır)
      function load() { try { var v = o.key && JSON.parse(sessionStorage.getItem("bd:yaris:" + o.key)); return v && v.ph && v.ad && v.q < d.sorular.length ? v : null; } catch (e) { return null; } }
      function save() { try { if (o.key) sessionStorage.setItem("bd:yaris:" + o.key, JSON.stringify(s)); } catch (e) {} }
      var draw = function (focusSel) {
        el.innerHTML = Y.html(d, s);
        var f = focusSel && el.querySelector(focusSel); if (f) f.focus({ preventScroll: true });
      };
      var set = function (n, focusSel) { s = n; save(); draw(focusSel); };
      var begin = function () { var ins = el.querySelectorAll(".yr-ad input"); set(Y.start([ins[0].value, ins[1].value], d), ".yr-opt"); };
      el.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b || b.disabled) return;
        if (b.classList.contains("yr-ac")) set(Y.giris(s), ".yr-ad input");
        else if (b.classList.contains("yr-basla")) begin();
        else if (b.classList.contains("yr-opt")) set(Y.answer(s, +b.getAttribute("data-i"), d), ".yr-next");
        else if (b.classList.contains("yr-next")) set(Y.next(s, d), s.q + 1 >= d.sorular.length ? ".yr-tekrar" : ".yr-opt");
        else if (b.classList.contains("yr-tekrar")) set(Y.giris(Y.kapak()), ".yr-ad input");
        else if (b.classList.contains("yr-don")) { set(ilk()); if (o.onDon) o.onDon(); }
      });
      el.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" || !e.target.closest(".yr-ad")) return;
        e.preventDefault();
        var ins = el.querySelectorAll(".yr-ad input");
        if (e.target === ins[0]) ins[1].focus(); else begin();
      });
      // Sayaç: yalnızca soru ekranında ve slayt görünürken (offsetParent) işler; süre dolunca cevap ekranı gelir
      setInterval(function () {
        if (s.ph !== "soru" || el.offsetParent === null) return;
        s = Y.tick(s); save();
        if (s.ph === "cevap") return draw(".yr-next");
        var t = el.querySelector(".yr-sure"), bar = el.querySelector(".yr-bar span");
        if (t) { t.textContent = s.kalan + " sn"; t.classList.toggle("az", s.kalan <= 10); }
        if (bar) bar.style.width = (100 * s.kalan / SURE) + "%";
      }, 1000);
      draw();
      return { state: function () { return s; }, oyunda: function () { return s.ph === "soru" || s.ph === "cevap" || s.ph === "son"; } };
    }
  };

  function kapakHtml(d) {
    return '<p class="em-ust">' + esc(d.ust || "ETKİNLİK") + '</p><h3>' + esc(d.baslik) + '</h3>' +
      '<div class="yr-kapak-in"><ul class="yr-kural">' +
        '<li>İkiliniz adınızı yazar ve yarışma başlar.</li>' +
        '<li>' + d.sorular.length + ' durum sırayla gelir: biri sende, biri arkadaşında.</li>' +
        '<li>Her durumda 2 seçenek ve ' + SURE + ' saniye var.</li>' +
        '<li>Doğru cevap taşını bir kare ileri götürür.</li></ul>' +
        pist(d, ["", ""], [0, 0], true) + '</div>' +
      '<button type="button" class="yr-btn yr-ac">Etkinliğe başla →</button>';
  }
  function girisHtml(d, s) {
    return '<p class="em-ust">' + esc(d.ust || "ETKİNLİK") + '</p><h3>Adınızı yazın</h3>' +
      '<div class="yr-adlar">' + [0, 1].map(function (i) {
        return '<label class="yr-ad yr-p' + i + '"><span>' + (i + 1) + '. oyuncu' + (i === 0 ? ' <small>· ilk durum onun</small>' : '') + '</span><input type="text" maxlength="14" autocomplete="off" spellcheck="false" value="' + esc(s.ad[i]) + '"></label>';
      }).join("") + '</div>' +
      '<button type="button" class="yr-btn yr-basla">Yarışmayı başlat</button>' +
      '<ul class="yr-kural yr-kural-alt">' +
        '<li>' + d.sorular.length + ' durum sırayla gelir: biri sende, biri arkadaşında.</li>' +
        '<li>Her durumda 2 seçenek ve ' + SURE + ' saniye var.</li>' +
        '<li>Doğru cevap taşını bir kare ileri götürür.</li></ul>';
  }
  function oyunHtml(d, s) {
    var Q = d.sorular[s.q], t = sira(s), cevap = s.ph === "cevap", dogru = cevap && s.sec === Q.ok, son = s.q + 1 >= d.sorular.length;
    var bilgi = !cevap ? "" : (dogru ? '<b class="yr-ok">Doğru! ' + esc(adOf(s, t)) + ' bir kare ilerledi.</b> ' : s.sec === -1 ? '<b class="yr-no">Süre doldu.</b> ' : '<b class="yr-no">Bu sefer olmadı.</b> ') +
      'Doğru cevap ' + L.charAt(Q.ok) + '. ' + esc(Q.why || "");
    return '<div class="yr-oyun"><div class="yr-sol">' +
      '<div class="yr-ust"><span class="yr-sira yr-p' + t + '">Sıra: ' + esc(adOf(s, t)) + '</span><span class="yr-say">Durum ' + (s.q + 1) + ' / ' + d.sorular.length + '</span>' +
        '<span class="yr-sure' + (s.kalan <= 10 ? " az" : "") + '" role="timer" aria-label="Kalan süre">' + s.kalan + ' sn</span></div>' +
      '<div class="yr-bar" aria-hidden="true"><span style="width:' + (100 * s.kalan / SURE) + '%"></span></div>' +
      '<p class="yr-soru">' + esc(Q.q) + '</p>' +
      '<div class="yr-opts">' + Q.opts.map(function (o, i) {
        var cls = !cevap ? "" : i === Q.ok ? " ok" : i === s.sec ? " no" : " dim";
        return '<button type="button" class="yr-opt' + cls + '" data-i="' + i + '"' + (cevap ? " disabled" : "") + '><span class="yr-let" aria-hidden="true">' + L.charAt(i) + '</span><span class="yr-txt"><span class="sr-sr">' + L.charAt(i) + ' seçeneği: </span>' + esc(o) + '</span></button>';
      }).join("") + '</div>' +
      '<div class="yr-alt' + (!cevap ? "" : dogru ? " ok" : " no") + '"><p class="yr-why" aria-live="polite">' + bilgi + '</p>' +
        (cevap ? '<button type="button" class="yr-btn yr-next">' + (son ? "Sonucu gör" : "Sonraki durum") + ' →</button>' : "") + '</div>' +
    pist(d, s.ad, s.puan, false, t, dogru ? t : -1) + '</div></div>';
  }
  function sonHtml(d, s) {
    var w = Y.winner(s);
    return '<div class="yr-son-in"><div class="yr-son-sol"><p class="em-ust">' + esc(d.ust || "ETKİNLİK") + '</p>' +
      '<div class="yr-kupa" aria-hidden="true">' + (w === -1 ? "🤝" : "🏆") + '</div>' +
      '<h3>' + (w === -1 ? "Berabere!" : "Kazanan: " + esc(adOf(s, w)) + "!") + '</h3>' +
      '<p class="yr-skor">' + esc(adOf(s, 0)) + ': ' + s.puan[0] + ' doğru · ' + esc(adOf(s, 1)) + ': ' + s.puan[1] + ' doğru</p>' +
      pist(d, s.ad, s.puan, false, w) +
      '<div class="yr-btns"><button type="button" class="yr-btn yr-tekrar">Yeniden oyna</button><button type="button" class="yr-btn yr-don">Sunuma dön →</button></div></div></div>';
  }
  // Yarış pisti: iki şerit, başlangıç + her oyuncunun durum sayısı kadar kare, sonda bayrak. Taş oyuncunun doğru sayısı kadar ilerler,
  // üstünde doğru sayısı yazar; geçilen kareler oyuncunun açık renginde. on: sırası gelen (sonuçta kazanan) sarı halkalı; yeni: az önce ilerleyen
  function pist(d, ad, puan, bos, on, yeni) {
    var n = Math.ceil(d.sorular.length / 2);
    return '<div class="yr-pist">' + [0, 1].map(function (p) {
      var name = ad[p] || (p + 1) + ". oyuncu", kare = "";
      for (var k = 0; k <= n; k++) kare += '<li class="yr-k' + (k === 0 ? " bas" : "") + (k > 0 && k <= puan[p] ? " gecti" : "") + '">' +
        (k === puan[p] ? '<span class="yr-tas' + (yeni === p ? " yeni" : "") + '">' + (bos ? "" : puan[p]) + '</span>' : "") + '</li>';
      return '<div class="yr-serit yr-p' + p + (on === p ? " on" : "") + '" role="img" aria-label="' + esc(name) + ': ' + puan[p] + ' doğru, bitişe ' + (n - puan[p]) + ' kare">' +
        '<span class="yr-pad" aria-hidden="true">' + esc(kisaAd(ad, p)) + '</span><ol class="yr-kareler" aria-hidden="true">' + kare + '</ol><span class="yr-bayrak" aria-hidden="true">🏁</span></div>';
    }).join("") + '</div>';
  }
  // Pistteki adda ilk ad ("Gülşen Şükriye" → "Gülşen"); iki kısa ad aynıysa ya da "1. oyuncu" ise tamamı
  function kisaAd(ad, p) {
    var tam = function (i) { return ad[i] || (i + 1) + ". oyuncu"; }, ilk = function (i) { return /^\d\. oyuncu$/.test(tam(i)) ? tam(i) : tam(i).split(" ")[0]; };
    return ilk(0).toLocaleLowerCase("tr") === ilk(1).toLocaleLowerCase("tr") ? tam(p) : ilk(p);
  }
  Y.kisaAd = kisaAd;

  BD.yaris = Y;
})();
