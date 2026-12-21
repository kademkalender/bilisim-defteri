/* Etkinlik uygulamaları: Etkinlik bölümünde sitenin içinde çalışan benzetimler (gruplama, tablo, arama).
   Ders dosyasında: uygulama: { tur: "tablo", ... }. Her tür BD.uyg.kayit(tur, { mount, sayi }) ile kaydolur.
     mount(el, cfg, o): el içine kurulur. o = { id, img, onDone(bitti) }.
     sayi(cfg): bölüm kartında yazan görev sayısı.
   BD.uyg.panel(el, gorevler, o): ortak görev paneli. gorevler = [{ metin, ipucu, tamam(st) }].
     bak(st) her işlemden sonra çağrılır; sıradaki görev tamamsa ilerler, ekran okuyucuya söyler. Bitince o.onDone(true).
   DOM'a dokunan kısım yalnızca panel; uygulamaların durum işlemleri kendi dosyalarında, test edilebilir. */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var turler = {};

  function panel(el, gorevler, o) {
    o = o || {};
    var idx = 0, ipucuAcik = false, bitti = false, son = "";
    var ciz = function () {
      var g = gorevler[idx], n = gorevler.length;
      el.innerHTML = '<div class="uy-pbas"><b>' + (bitti ? "Bütün görevler bitti" : "Görev " + (idx + 1) + " / " + n) + '</b>' +
        '<div class="uy-bar" aria-hidden="true"><span style="width:' + Math.round(100 * (bitti ? n : idx) / n) + '%"></span></div></div>' +
        (bitti ? '<div class="uy-bitti end-msg">' + esc(o.bitisMetni || "Görev tamam! Etkinliği bitirdin.") + '</div>' :
          '<div class="uy-simdi">' + esc(g.metin) + '</div>' +
          (ipucuAcik ? '<div class="uy-ipucu">' + esc(g.ipucu) + '</div>' : '<button type="button" class="btn uy-ipb">İpucu göster</button>')) +
        (son ? '<div class="uy-son" aria-hidden="true">' + esc(son) + '</div>' : "") +
        (n < 2 ? "" : '<ol class="uy-liste">' + gorevler.map(function (x, i) { return '<li class="' + (i < idx || bitti ? "done" : i === idx ? "now" : "next") + '"><span>' + (i < idx || bitti ? "✓" : i + 1) + '</span>' + esc(x.metin) + '</li>'; }).join("") + '</ol>') +
        (o.onReset ? '<button type="button" class="btn uy-reset">Baştan başla</button>' : "") +
        '<div class="sr" role="status" aria-live="polite"></div>';
      var ipb = el.querySelector(".uy-ipb"); if (ipb) ipb.onclick = function () { ipucuAcik = true; ciz(); var x = el.querySelector(".uy-ipucu"); if (x) { x.tabIndex = -1; x.focus(); } };
      var rb = el.querySelector(".uy-reset"); if (rb) rb.onclick = function () { idx = 0; bitti = false; ipucuAcik = false; son = ""; ciz(); o.onReset(); };
    };
    var duyur = function (s) { var l = el.querySelector("[role=status]"); if (l) { l.textContent = ""; setTimeout(function () { l.textContent = s; }, 30); } };
    ciz();
    return {
      bak: function (st) {
        if (bitti) return;
        var ilerledi = false;
        while (idx < gorevler.length && gorevler[idx].tamam(st)) { idx++; ilerledi = true; ipucuAcik = false; }
        if (!ilerledi) return;
        if (idx >= gorevler.length) { bitti = true; son = ""; ciz(); duyur("Görev tamam! Bütün görevleri bitirdin."); if (o.onDone) o.onDone(true); return; }
        son = "✓ " + gorevler[idx - 1].metin; ciz();
        duyur("Görev tamam. Sıradaki görev: " + gorevler[idx].metin);
      },
      sira: function () { return idx; },
      bittiMi: function () { return bitti; },
      mesaj: function (s) { son = s; ciz(); duyur(s); }
    };
  }

  BD.uyg = {
    kayit: function (tur, m) { turler[tur] = m; },
    al: function (tur) { return turler[tur] || null; },
    panel: panel,
    esc: esc
  };
})();
