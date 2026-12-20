/* Boşluk doldurma etkinliği (uygulama türü "doldur"): tek bir görev kartı, altında numaralı boşluklar.
   Her boşluğun yanında yardımcı bilgi durur; görev listesi ve tablo yoktur. Gerçek bilgisayarda yapılan işin kaydıdır.
   Ders dosyasında:
     uygulama: { tur: "doldur", aciklama, ust: "İddia", gorev: "Kartta duran metin", bitis: "Bitince çıkan cümle",
       alanlar: [{ id, etiket, yardim, sec: ["Doğru", "Yanlış"] }   // sec varsa seçim düğmeleri, yoksa yazı kutusu
     ] }
   Yazılanlar bu bilgisayarda saklanır (bd:doldur:<ders id>). Bütün boşluklar dolunca bitti sayılır.
   BD.doldur.yeni(cfg), yaz(st, id, deger), bitti(st, cfg): durum işlemleri, DOM'a dokunmaz. Test: node --test tools/doldur.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};

  var yeni = function (cfg, eski) {
    var st = { v: {} };
    cfg.alanlar.forEach(function (a) { var x = eski && eski[a.id]; st.v[a.id] = typeof x === "string" ? x : ""; });
    return st;
  };
  var yaz = function (st, id, deger) { if (id in st.v) st.v[id] = String(deger == null ? "" : deger); return st; };
  var dolu = function (st, a) { var x = st.v[a.id].replace(/\s+/g, " ").trim(); return a.sec ? a.sec.indexOf(x) >= 0 : x.length > 0; };
  var sayi = function (st, cfg) { return cfg.alanlar.filter(function (a) { return dolu(st, a); }).length; };
  var bitti = function (st, cfg) { return sayi(st, cfg) === cfg.alanlar.length; };

  var depo = {
    al: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    koy: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* kayıt yapılamazsa da çalışır */ } }
  };

  function mount(el, cfg, o) {
    o = o || {};
    var esc = BD.uyg.esc, key = "bd:doldur:" + (o.id || "x"), st = yeni(cfg, depo.al(key)), sonBitti = bitti(st, cfg);
    var alanHtml = function (a, i) {
      var no = '<span class="dl-no" aria-hidden="true">' + (i + 1) + "</span>", lid = "dl-" + a.id;
      var giris = a.sec ?
        '<div class="dl-sec" role="group" aria-labelledby="' + lid + '">' + a.sec.map(function (s) {
          return '<button type="button" class="chip-btn" data-id="' + esc(a.id) + '" data-v="' + esc(s) + '" aria-pressed="' + (st.v[a.id] === s) + '">' + esc(s) + "</button>";
        }).join("") + "</div>" :
        '<input type="text" class="dl-yazi" id="' + lid + '-g" data-id="' + esc(a.id) + '" value="' + esc(st.v[a.id]) + '" autocomplete="off" maxlength="120">';
      return '<li class="dl-alan' + (dolu(st, a) ? " dolu" : "") + '">' + no + '<div class="dl-ic">' +
        (a.sec ? '<span class="dl-etiket" id="' + lid + '">' + esc(a.etiket) + "</span>" : '<label class="dl-etiket" id="' + lid + '" for="' + lid + '-g">' + esc(a.etiket) + "</label>") +
        (a.yardim ? '<p class="dl-yardim">' + esc(a.yardim) + "</p>" : "") + giris + "</div></li>";
    };
    var durum = function () {
      var n = sayi(st, cfg), N = cfg.alanlar.length, b = n === N;
      var s = el.querySelector(".dl-durum");
      s.textContent = b ? "" : n + " / " + N + " boşluk dolu";
      el.querySelector(".dl-son").hidden = !b;
      [].forEach.call(el.querySelectorAll(".dl-alan"), function (li, i) { li.classList.toggle("dolu", dolu(st, cfg.alanlar[i])); });
      if (b && !sonBitti && o.onDone) o.onDone(true);
      sonBitti = b;
    };
    el.innerHTML = '<div class="card dl">' +
      (cfg.gorev ? '<div class="dl-gorev">' + (cfg.ust ? "<small>" + esc(cfg.ust) + "</small>" : "") + "<b>" + esc(cfg.gorev) + "</b></div>" : "") +
      '<ol class="dl-liste">' + cfg.alanlar.map(alanHtml).join("") + "</ol>" +
      '<p class="dl-durum hint" aria-live="polite"></p>' +
      '<div class="dl-son end-msg" role="status" hidden><span>' + esc(cfg.bitis || "Görev tamam! Bütün boşlukları doldurdun.") + "</span></div></div>";
    var kaydet = function () { depo.koy(key, st.v); durum(); };
    el.addEventListener("input", function (e) { var t = e.target; if (!t.classList || !t.classList.contains("dl-yazi")) return; yaz(st, t.getAttribute("data-id"), t.value); kaydet(); });
    el.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".dl-sec button") : null; if (!b) return;
      var id = b.getAttribute("data-id"), v = b.getAttribute("data-v");
      yaz(st, id, v);
      [].forEach.call(b.parentNode.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      kaydet();
    });
    durum();
    if (sonBitti && o.onDone) o.onDone(true);
  }

  BD.doldur = { yeni: yeni, yaz: yaz, dolu: dolu, bitti: bitti, mount: mount };
  if (BD.uyg) BD.uyg.kayit("doldur", { mount: mount, sayi: function () { return 1; } });
})();
