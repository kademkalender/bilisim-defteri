/* Eşleştirme slaytı: kısa bir durum metni, solda etiketli kutular, altta karışık cevap kartları.
   Öğrenci kartı doğru kutuya sürükler (fare, dokunma) ya da önce karta sonra kutuya basar (klavye, etkileşimli tahta).
   Doğru kart kutuya yerleşir, yeşile döner, yanında ✓ çıkar. Yanlışta kart yerine döner, kutu kısa süre kırmızı yanar.
   Ders slaytında: { eslestir: { text: "Durum", pairs: [["Gönderen", "Elif"], ...] }, h: "Başlık", b: "a" }
   Görünüm Claude Slaytlar destesiyle aynı: açık zemin, renkli satırlar, sarı not kutusu. İsteğe bağlı alanlar:
   ust (başlık üstündeki küçük yazı, app.js çizer), img + alt (not kutusunun yanındaki çizim, content/img/<ders>/ altında),
   metinde **kalın** yazılabilir.
   BD.eslestir.html(e, seed, state, base): işaretleme, DOM'a dokunmaz (katalog da bunu kullanır). state = { done: [0, 2], sel: 1 },
   base = görselin klasörü ("content/img/<ders>/").
   BD.eslestir.mount(el, e, seed, base): sürükleme, tıklama ve klavye. Test: node --test tools/eslestir.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var START = "Kartı sürükleyip doğru kutuya bırak. Ya da önce karta, sonra kutuya bas.";
  var DONE = "Hepsini buldun!";
  var WRONG = "Bu kart oraya uymuyor. Tekrar dene.";

  // Kartların sırası: ders id'sine göre hep aynı karışık sıra (assets/shuffle.js)
  var order = function (n, seed) { return window.shuffleOrder ? window.shuffleOrder(n, "eslestir:" + seed) : Array.apply(null, Array(n)).map(function (_, i) { return i; }); };
  var info = function (n, done, msg) { return msg || (done === n ? DONE : done ? n + " kutudan " + done + " tanesi doldu." : START); };

  BD.eslestir = {
    START: START, DONE: DONE, WRONG: WRONG, order: order, info: info,
    html: function (e, seed, state, base) {
      var s = state || {}, done = s.done || [], n = e.pairs.length;
      var chip = function (i) {
        return '<button type="button" class="em-chip" data-i="' + i + '" aria-pressed="' + (s.sel === i) + '">' + esc(e.pairs[i][1]) + '</button>';
      };
      return '<div class="eslestir' + (done.length === n ? " all" : "") + '">' +
        (e.text || e.img ? '<div class="em-top">' +
          (e.text ? '<p class="em-text">' + esc(e.text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>") + '</p>' : "") +
          (e.img ? '<img class="em-art" src="' + esc((base || "") + e.img) + '" alt="' + esc(e.alt || "") + '">' : "") + '</div>' : "") +
        '<div class="em-rows">' + e.pairs.map(function (p, i) {
          var ok = done.indexOf(i) >= 0;
          return '<div class="em-row em-c' + (i % 5) + '"><b>' + esc(p[0]) + '</b><button type="button" class="em-slot' + (ok ? " ok" : "") + '" data-i="' + i + '" aria-label="' + esc(p[0]) + ': ' + (ok ? esc(p[1]) : "boş") + '"' + (ok ? " disabled" : "") + '>' +
            (ok ? esc(p[1]) : "") + '</button></div>';
        }).join("") + '</div>' +
        '<div class="em-pool" role="group" aria-label="Cevap kartları">' + order(n, seed).filter(function (i) { return done.indexOf(i) < 0; }).map(chip).join("") + '</div>' +
        '<div class="em-foot"><p class="em-info" aria-live="polite">' + esc(info(n, done.length)) + '</p><button type="button" class="em-reset"' + (done.length ? "" : " hidden") + '>Baştan başla</button></div>' +
      '</div>';
    },
    mount: function (el, e, seed, base) {
      var n = e.pairs.length, sel = null, drag = null, dragged = 0;
      var q = function (c) { return el.querySelector(c); };
      var qa = function (c) { return Array.prototype.slice.call(el.querySelectorAll(c)); };
      var done = function () { return qa(".em-slot.ok").length; };
      var say = function (m) { q(".em-info").textContent = info(n, done(), m); q(".em-reset").hidden = !done(); el.classList.toggle("all", done() === n); };
      var select = function (c) { sel = c; qa(".em-pool .em-chip").forEach(function (x) { x.setAttribute("aria-pressed", x === c); }); };
      // Kartı kutuya koymayı dener: doğruysa yerleştirir, yanlışsa kutuyu kısa süre kırmızı yakar
      var drop = function (c, slot) {
        if (!c || !slot || slot.classList.contains("ok")) return false;
        if (c.getAttribute("data-i") !== slot.getAttribute("data-i")) {
          slot.classList.remove("bad"); void slot.offsetWidth; slot.classList.add("bad");
          setTimeout(function () { slot.classList.remove("bad"); }, 700);
          say(WRONG); return false;
        }
        var kb = document.activeElement === slot; // klavyeyle mi bırakıldı: odak sıradaki karta geçecek
        slot.textContent = c.textContent; slot.classList.add("ok"); slot.disabled = true;
        c.parentNode.removeChild(c);
        slot.setAttribute("aria-label", e.pairs[+slot.getAttribute("data-i")][0] + ": " + c.textContent);
        select(null); say();
        var next = q(".em-pool .em-chip"); if (kb) (next || q(".em-reset")).focus();
        return true;
      };
      el.addEventListener("click", function (ev) {
        var t = ev.target.closest("button"); if (!t || t.disabled || Date.now() - dragged < 400) return;
        if (t.classList.contains("em-reset")) { // baştan: kök öğe yeniden çizilir ve bağlanır
          var d = document.createElement("div"); d.innerHTML = BD.eslestir.html(e, seed, null, base);
          var ne = d.firstChild; el.parentNode.replaceChild(ne, el); BD.eslestir.mount(ne, e, seed, base);
          ne.querySelector(".em-chip").focus(); return;
        }
        if (t.classList.contains("em-chip")) { select(sel === t ? null : t); if (sel) say("Şimdi bu kartın kutusuna bas."); else say(); return; }
        if (t.classList.contains("em-slot")) { if (sel) drop(sel, t); else say("Önce aşağıdan bir kart seç."); }
      });
      // Sürükleme: pointer olayları (fare, dokunma, kalem). 6 pikselden az kayma tıklama sayılır.
      el.addEventListener("pointerdown", function (ev) {
        var c = ev.target.closest(".em-pool .em-chip"); if (!c || ev.button > 0) return;
        drag = { c: c, x: ev.clientX, y: ev.clientY, on: false, id: ev.pointerId };
      });
      el.addEventListener("pointermove", function (ev) {
        if (!drag || ev.pointerId !== drag.id) return;
        var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
        if (!drag.on && dx * dx + dy * dy < 36) return;
        if (!drag.on) { drag.on = true; try { drag.c.setPointerCapture(ev.pointerId); } catch (x) {} drag.c.classList.add("drag"); select(drag.c); }
        ev.preventDefault();
        drag.c.style.transform = "translate(" + dx + "px," + dy + "px)";
        var over = document.elementFromPoint(ev.clientX, ev.clientY);
        qa(".em-slot").forEach(function (s) { s.classList.toggle("over", !!over && s.contains(over) && !s.classList.contains("ok")); });
      });
      var end = function (ev) {
        if (!drag || ev.pointerId !== drag.id) return;
        var d = drag; drag = null;
        if (!d.on) return; // tıklama: click olayı işler
        d.c.classList.remove("drag"); d.c.style.transform = "";
        qa(".em-slot").forEach(function (s) { s.classList.remove("over"); });
        var over = ev.type === "pointerup" && document.elementFromPoint(ev.clientX, ev.clientY);
        if (!drop(d.c, over && over.closest && over.closest(".em-slot"))) select(null);
        dragged = Date.now(); // sürüklemenin sonundaki click kartı yeniden seçmesin
      };
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
    }
  };
})();
