/* İletişim süreci simülasyonu (6. sınıf, BTY.6.3.2). Ders slaytında { iletisim: true, h: "…" } ile çizilir.
   Elif teyzesine mesaj gönderir: gönderen → mesaj → kanal → alıcı → geri bildirim. Gürültü açılınca mesaj bozulur.
   BD.iletisim.html(state): işaretleme, DOM'a dokunmaz (katalog da bunu kullanır). state = { step: -1..5, noise: bool, sel: "kanal" }
   BD.iletisim.mount(el): Başlat / Durdur / Devam et / Tekrar izle, Gürültü ekle / kaldır, bileşen düğmeleri.
   Konum ve vurgu CSS'te (.isim[data-step], [data-noise], [data-sel]); JS yalnızca bu öznitelikleri ve metinleri değiştirir.
   Test: node --test tools/iletisim.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var PARTS = [
    ["gonderen", "Gönderen", "Mesajı oluşturan ve ileten kişi ya da kurum. Burada Elif."],
    ["mesaj", "Mesaj", "İletilmek istenen duygu, düşünce ya da bilgi. Burada teşekkür cümlesi."],
    ["kanal", "Kanal", "Mesajın taşındığı yol: ses, kâğıt, internet. Burada internet."],
    ["alici", "Alıcı", "Mesajı alan ve anlamlandıran kişi. Burada Elif'in teyzesi."],
    ["geri", "Geri bildirim", "Alıcının mesaja verdiği cevap (dönüt). Burada teyzenin cevabı."],
    ["gurultu", "Gürültü", "İletişimi bozan her şey: bağlantı kopması, ses kesilmesi, yazım hatası. Dene: Gürültü ekle."]
  ];
  // Adımın bileşeni ve açıklaması. Gürültü açıkken 2-5. adımlar değişir.
  var STEPS = [
    ["gonderen", "Gönderen: Elif, teyzesine teşekkür etmek istiyor.", null],
    ["mesaj", "Mesaj: Elif teşekkür cümlesini yazdı.", null],
    ["kanal", "Kanal: Mesaj internet üzerinden yola çıktı.", "Gürültü: İnternet zayıf, mesaj yolda bozuluyor."],
    ["alici", "Alıcı: Teyzesi mesajı okudu ve anladı.", "Alıcı: Teyzesi mesajı anlayamadı."],
    ["geri", "Geri bildirim: Teyzesi cevap yazdı.", "Geri bildirim: Teyzesi ne yazıldığını soruyor."],
    ["geri", "Cevap Elif'e ulaştı. İletişim tamamlandı.", "Gürültü yüzünden Elif mesajı yeniden göndermeli."]
  ];
  var MSG = "Karne hediyem için çok teşekkür ederim!", MSG_BAD = "Kar… hed…m iç… ç… teş…?";
  var REPLY = "Ne demek canım, seni çok seviyorum.", REPLY_BAD = "Ne yazdın? Anlayamadım.";
  var START = "Başlat'a bas, mesajın yolculuğunu izle. Bir bileşene basınca ne olduğu yazar.";

  var partOf = function (k) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i][0] === k) return PARTS[i]; return null; };
  var msgText = function (step, noise) { return step < 1 ? "…" : noise && step >= 2 ? MSG_BAD : MSG; };
  var replyText = function (noise) { return noise ? REPLY_BAD : REPLY; };
  // Bilgi satırı: bileşen seçiliyse onun tanımı, yoksa adımın açıklaması.
  var info = function (s) {
    if (s.sel) { var p = partOf(s.sel); if (p) return p[1] + ": " + p[2]; }
    if (s.step < 0) return START;
    var st = STEPS[s.step]; return s.noise && st[2] ? st[2] : st[1];
  };
  var playLabel = function (s) { return s.step >= STEPS.length - 1 ? "Tekrar izle" : s.playing ? "Durdur" : s.step >= 0 ? "Devam et" : "Başlat"; };

  // Kişi: baş, gövde ve elinde telefon. Renkler tema tokenlarından.
  var person = function (c) {
    return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="22" r="14" fill="' + c + '"/><path d="M14 78 Q14 42 40 42 Q66 42 66 78 Z" fill="' + c + '"/>' +
      '<rect x="49" y="48" width="16" height="26" rx="3" fill="#1F2430"/><rect x="52" y="52" width="10" height="16" rx="1" fill="#E6EEFA"/></svg>';
  };
  var noiseSvg = '<svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 L10 6 L20 34 L30 8 L40 30 L50 4 L60 36 L70 10 L80 30 L90 6 L100 34 L110 12 L120 20" fill="none" stroke="#FF8A7A" stroke-width="4" stroke-linejoin="round"/></svg>';

  BD.iletisim = {
    PARTS: PARTS, STEPS: STEPS, info: info, msgText: msgText, replyText: replyText, playLabel: playLabel,
    html: function (state) {
      var s = { step: -1, noise: false, sel: "", playing: false };
      for (var k in state || {}) s[k] = state[k];
      return '<div class="isim" data-step="' + s.step + '" data-noise="' + (s.noise ? 1 : 0) + '" data-sel="' + esc(s.sel) + '">' +
        '<div class="is-scene">' +
          '<div class="is-track" data-part="kanal"><span>Kanal: internet</span></div>' +
          '<div class="is-noise" data-part="gurultu">' + noiseSvg + '</div>' +
          '<div class="is-back" data-part="geri"><span>Geri bildirim</span></div>' +
          '<div class="is-who is-from" data-part="gonderen">' + person("#B0263A") + '<b>Elif</b><small>Gönderen</small></div>' +
          '<div class="is-who is-to" data-part="alici">' + person("#6B3FA0") + '<b>Teyzesi</b><small>Alıcı</small></div>' +
          '<p class="is-msg" data-part="mesaj">' + esc(msgText(s.step, s.noise)) + '</p>' +
          '<p class="is-reply" data-part="geri">' + esc(replyText(s.noise)) + '</p>' +
        '</div>' +
        '<div class="is-bar">' +
          '<button type="button" class="is-btn pri" data-is="play">' + playLabel(s) + '</button>' +
          '<button type="button" class="is-btn" data-is="noise" aria-pressed="' + !!s.noise + '">' + (s.noise ? "Gürültüyü kaldır" : "Gürültü ekle") + '</button>' +
        '</div>' +
        '<div class="is-parts" role="group" aria-label="Bileşenler">' + PARTS.map(function (p) {
          return '<button type="button" class="is-part" data-part="' + p[0] + '" aria-pressed="' + (s.sel === p[0]) + '">' + p[1] + '</button>';
        }).join("") + '</div>' +
        '<p class="is-info" aria-live="polite">' + esc(info(s)) + '</p>' +
      '</div>';
    },
    mount: function (el) {
      var s = { step: -1, noise: false, sel: "", playing: false }, timer = null;
      var q = function (c) { return el.querySelector(c); };
      var draw = function () {
        el.setAttribute("data-step", s.step); el.setAttribute("data-noise", s.noise ? 1 : 0); el.setAttribute("data-sel", s.sel);
        q(".is-msg").textContent = msgText(s.step, s.noise);
        q(".is-reply").textContent = replyText(s.noise);
        q("[data-is=play]").textContent = playLabel(s);
        var nb = q("[data-is=noise]"); nb.setAttribute("aria-pressed", s.noise); nb.textContent = s.noise ? "Gürültüyü kaldır" : "Gürültü ekle";
        Array.prototype.forEach.call(el.querySelectorAll(".is-part"), function (b) { b.setAttribute("aria-pressed", s.sel === b.getAttribute("data-part")); });
        q(".is-info").textContent = info(s);
      };
      var stop = function () { clearTimeout(timer); timer = null; s.playing = false; };
      var tick = function () {
        // Slayt değişti ya da bölüm kapandı: görünmeyen simülasyon durur
        if (!el.offsetParent) { stop(); draw(); return; }
        s.step++; s.sel = "";
        if (s.step >= STEPS.length - 1) { s.step = STEPS.length - 1; stop(); draw(); return; }
        draw(); timer = setTimeout(tick, s.step === 2 || s.step === 4 ? 2600 : 2000); // kanal ve geri bildirimde mesaj yol alır
      };
      el.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        var a = b.getAttribute("data-is");
        if (a === "play") {
          if (s.playing) { stop(); draw(); return; }
          if (s.step >= STEPS.length - 1) { s.step = -1; draw(); el.offsetWidth; } // Tekrar izle: başa dön, sonra oynat
          s.playing = true; s.sel = ""; tick();
        } else if (a === "noise") { s.noise = !s.noise; draw(); }
        else if (b.classList.contains("is-part")) { var k = b.getAttribute("data-part"); s.sel = s.sel === k ? "" : k; draw(); }
      });
      draw();
    }
  };
})();
