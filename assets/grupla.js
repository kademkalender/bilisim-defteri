/* Gruplama etkinliği (uygulama türü "grupla"): kartları doğru gruba yerleştir. Tur tur ilerler.
   Ders dosyasında:
     uygulama: { tur: "grupla", turlar: [
       { baslik: "Görev metni", ipucu: "Panel ipucu", gruplar: ["Sağlık", "Eğitim"], kartlar: [["Kart metni", 0, "Yanlışta ipucu"], ...] }
     ] }
   Kart: [metin, doğru grubun sırası (0'dan), yanlış yerleştirmede gösterilen ipucu]. Fare ile sürüklenir ya da önce karta, sonra gruba tıklanır.
   BD.grupla.yeni(cfg), koy(st, cfg, kart, grup), turBitti(st, cfg), ileri(st, cfg): durum işlemleri, DOM'a dokunmaz.
   Test: node --test tools/grupla.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};

  var yeni = function () { return { tur: 0, biten: 0, yer: {}, secili: null, geri: null }; };
  var koy = function (st, cfg, k, g) {
    var T = cfg.turlar[st.tur], kart = T.kartlar[k];
    if (!kart || st.yer[k] != null) return { ok: false };
    if (kart[1] === g) { st.yer[k] = g; st.secili = null; st.geri = { ok: true, k: k, metin: "✓ Doğru! " + kart[0] + " → " + T.gruplar[g] }; }
    else st.geri = { ok: false, k: k, metin: "Az kaldı! " + (kart[2] || "Kartı bir daha oku.") + " Bir daha dene." };
    if (turBitti(st, cfg)) st.biten = Math.max(st.biten, st.tur + 1);
    return { ok: kart[1] === g };
  };
  var turBitti = function (st, cfg) { return cfg.turlar[st.tur].kartlar.every(function (x, i) { return st.yer[i] != null; }); };
  var ileri = function (st, cfg) { if (turBitti(st, cfg) && st.tur < cfg.turlar.length - 1) { st.tur++; st.yer = {}; st.secili = null; st.geri = null; } return st; };

  function mount(el, cfg, o) {
    var U = BD.uyg, esc = U.esc, st = yeni(), P;
    // Kartlar her turda karışık sırayla gelir; sıra ders id'sine göre hep aynı (assets/shuffle.js)
    var sira = cfg.turlar.map(function (T, i) { return window.shuffleOrder ? window.shuffleOrder(T.kartlar.length, o.id + ":" + i) : T.kartlar.map(function (x, j) { return j; }); });
    el.innerHTML = '<div class="uy uy-grupla"><div class="uy-alan"></div><aside class="uy-panel" aria-label="Görevler"></aside></div>';
    var alan = el.querySelector(".uy-alan");
    P = U.panel(el.querySelector(".uy-panel"), cfg.turlar.map(function (T, i) { return { metin: T.baslik, ipucu: T.ipucu, tamam: function (s) { return s.biten > i; } }; }), {
      onDone: o.onDone, bitisMetni: "Görev tamam! Bütün kartları doğru gruba yerleştirdin.",
      onReset: function () { st = yeni(); ciz(); }
    });
    var ciz = function (odak) {
      var T = cfg.turlar[st.tur], bos = sira[st.tur].filter(function (k) { return st.yer[k] == null; });
      alan.innerHTML = '<p class="uy-yon">' + esc(T.yonerge || "Kartı sürükle ya da önce karta, sonra gruba tıkla.") + '</p>' +
        '<div class="gr-havuz" aria-label="Yerleştirilecek kartlar">' + (bos.length ? bos.map(function (k) {
          return '<button type="button" class="gr-kart' + (st.secili === k ? " sec" : "") + (st.geri && !st.geri.ok && st.geri.k === k ? " salla" : "") + '" draggable="true" data-k="' + k + '" aria-pressed="' + (st.secili === k) + '">' + esc(T.kartlar[k][0]) + '</button>';
        }).join("") : '<p class="gr-tamam">Bütün kartlar yerinde.</p>') + '</div>' +
        (st.geri ? '<div class="uy-geri ' + (st.geri.ok ? "ok" : "no") + '" role="status">' + esc(st.geri.metin) + '</div>' : '<div class="uy-geri" role="status"></div>') +
        '<div class="gr-gruplar" style="grid-template-columns:repeat(' + T.gruplar.length + ',minmax(0,1fr))">' + T.gruplar.map(function (g, gi) {
          var icinde = sira[st.tur].filter(function (k) { return st.yer[k] === gi; });
          return '<button type="button" class="gr-grup" data-g="' + gi + '"' + (st.secili == null ? ' aria-disabled="true"' : "") + ' aria-label="' + esc(g) + ' grubu, ' + icinde.length + ' kart' + (st.secili != null ? ". Seçili kartı buraya koy" : "") + '"><b>' + esc(g) + '</b>' +
            icinde.map(function (k) { return '<span class="gr-yerli">' + esc(T.kartlar[k][0]) + '</span>'; }).join("") + '</button>';
        }).join("") + '</div>' +
        (turBitti(st, cfg) && st.tur < cfg.turlar.length - 1 ? '<div class="uy-ileri"><button type="button" class="btn primary gr-ileri">Sıradaki tur</button></div>' : "");
      if (odak) { var x = alan.querySelector(odak); if (x) x.focus(); }
    };
    var yerlestir = function (k, g) {
      koy(st, cfg, k, g); P.bak(st); ciz();
      // odak: yanlışsa aynı kart, doğruysa sıradaki kart; kart kalmadıysa "Sıradaki tur" ya da bitiş mesajı
      var x = st.geri && !st.geri.ok ? alan.querySelector('.gr-kart[data-k="' + k + '"]') : alan.querySelector(".gr-kart") || alan.querySelector(".gr-ileri");
      if (!x) { x = el.querySelector(".uy-bitti"); if (x) x.tabIndex = -1; }
      if (x) x.focus({ preventScroll: true });
    };
    alan.addEventListener("click", function (e) {
      var kb = e.target.closest(".gr-kart"), gb = e.target.closest(".gr-grup"), ib = e.target.closest(".gr-ileri");
      if (kb) { var k = +kb.getAttribute("data-k"); st.secili = st.secili === k ? null : k; st.geri = null; ciz('.gr-kart[data-k="' + k + '"]'); }
      else if (gb && st.secili != null) yerlestir(st.secili, +gb.getAttribute("data-g"));
      else if (ib) { ileri(st, cfg); ciz(".gr-kart"); }
    });
    alan.addEventListener("dragstart", function (e) { var kb = e.target.closest(".gr-kart"); if (!kb) return; e.dataTransfer.setData("text/plain", kb.getAttribute("data-k")); e.dataTransfer.effectAllowed = "move"; });
    alan.addEventListener("dragover", function (e) { var gb = e.target.closest(".gr-grup"); if (gb) { e.preventDefault(); gb.classList.add("ust"); } });
    alan.addEventListener("dragleave", function (e) { var gb = e.target.closest(".gr-grup"); if (gb) gb.classList.remove("ust"); });
    alan.addEventListener("drop", function (e) { var gb = e.target.closest(".gr-grup"); if (!gb) return; e.preventDefault(); var k = +e.dataTransfer.getData("text/plain"); if (!isNaN(k)) yerlestir(k, +gb.getAttribute("data-g")); });
    ciz();
  }

  BD.grupla = { yeni: yeni, koy: koy, turBitti: turBitti, ileri: ileri, mount: mount };
  if (BD.uyg) BD.uyg.kayit("grupla", { mount: mount, sayi: function (cfg) { return cfg.turlar.length; } });
})();
