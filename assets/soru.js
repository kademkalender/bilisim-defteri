/* Soru slaytı: dört şıklı, tıklanabilir soru. Destedeki "soru" ve "cevap" slaytları tek slaytta.
   Şıkka basılır: doğruysa şık yeşile döner, yanında ✓ çıkar, öteki şıklar soluklaşır ve gerekçe görünür.
   Yanlışsa şık kırmızı çizilir ve kapanır, öğrenci yeniden dener. Sınıfta öğrenciler parmakla gösterir, öğretmen sınıfın cevabına basar.
   Görünüm Claude Slaytlar destesiyle aynı (--deck-* tokenları, style.css "Soru slaytı").
   Ders slaytında: { soru: { ust: "SORU 1 / 4", opts: ["Kanal", "Gürültü", "Geri bildirim", "Alıcı"], ok: 1, why: "Gerekçe", mono: false }, h: "Soru metni" }
   ok: doğru şıkkın sırası (0 = A). mono: şıklar kod yazısıyla (kullanıcı adı, adres gibi).
   BD.soru.html(q, state): işaretleme, DOM'a dokunmaz (katalog da bunu kullanır). state = { wrong: [0], done: true }
   BD.soru.mount(el, q): tıklama. Test: node --test tools/soru.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var L = "ABCD";
  var START = "Cevabın hangisi? Şıkka bas.";
  var WRONG = "Bu değil. Tekrar dene.";
  var why = function (q) { return '<b>Doğru cevap ' + L.charAt(q.ok) + '.</b> ' + esc(q.why || ""); };

  BD.soru = {
    START: START, WRONG: WRONG,
    html: function (q, state) {
      var s = state || {}, wrong = s.wrong || [];
      return '<div class="soru' + (s.done ? " done" : "") + (q.mono ? " mono" : "") + '">' +
        '<div class="sr-opts">' + q.opts.map(function (o, i) {
          var cls = s.done ? (i === q.ok ? " ok" : " dim") : wrong.indexOf(i) >= 0 ? " no" : "";
          return '<button type="button" class="sr-opt' + cls + '" data-i="' + i + '"' + (s.done || wrong.indexOf(i) >= 0 ? " disabled" : "") + '>' +
            '<span class="sr-let sr-l' + i + '" aria-hidden="true">' + L.charAt(i) + '</span><span class="sr-txt"><span class="sr-sr">' + L.charAt(i) + ' şıkkı: </span>' + esc(o) + '</span></button>';
        }).join("") + '</div>' +
        '<p class="sr-why" aria-live="polite">' + (s.done ? why(q) : wrong.length ? WRONG : START) + '</p>' +
      '</div>';
    },
    mount: function (el, q) {
      var why_ = el.querySelector(".sr-why");
      var opts = Array.prototype.slice.call(el.querySelectorAll(".sr-opt"));
      el.addEventListener("click", function (ev) {
        var b = ev.target.closest(".sr-opt"); if (!b || b.disabled) return;
        var i = +b.getAttribute("data-i"), kb = document.activeElement === b;
        if (i !== q.ok) { // yanlış: şık kapanır, öğrenci yeniden dener
          b.classList.add("no"); b.disabled = true; why_.textContent = WRONG;
          if (kb) { var next = opts.filter(function (x) { return !x.disabled; })[0]; if (next) next.focus(); }
          return;
        }
        opts.forEach(function (x, j) { x.classList.remove("no"); x.classList.add(j === q.ok ? "ok" : "dim"); x.disabled = true; });
        el.classList.add("done"); why_.innerHTML = why(q);
        if (kb) { why_.setAttribute("tabindex", "-1"); why_.focus(); }
      });
    }
  };
})();
