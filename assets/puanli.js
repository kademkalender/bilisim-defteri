/* Puanlı bilgi yarışması (uygulama türü "puanli"): her öğrenci kendi hızında, bireysel oynar.
   Bir bilgisayarda bir ya da iki öğrenci olur: ikisinin adı baştan alınır; önce 1. öğrenci bütün soruları çözer, araya "Sıra X'te" ekranı
   girer (süre işlemez), sonra 2. öğrenci aynı soruları baştan çözer. Sonda iki puan yan yana görünür.
   Akış: ad(lar)ı yazar → Başla → sorular sırayla, her biri cfg.sure saniye (varsayılan 60), dört şık → cevaptan sonra doğru şık, gerekçe ve puan,
   "Sonraki soru" → sonda toplam puan ve doğru sayısı (öğretmen dolaşıp bakar). Doğru cevap 500 + kalan süreye göre en çok 500 puan.
   İsteğe bağlı araştırmacı görevi (cfg.gorev): yarışma bitince sonucun altında, bu bilgisayara rastgele düşen bir araştırma konusu ve
   adım adım yönerge çıkar. Öğrenci gerçek bir arama motorunda araştırır; 1-4. adımları "Yaptım" ile işaretler, son adımda bulduğu bilgiyi
   ve sitenin adını yazar. Konu bilgisayarda saklanır, sayfa yenilense ya da yarışma yeniden oynansa da değişmez.
   Ders dosyasında: uygulama: { tur: "puanli", aciklama, sure: 60, sorular: [{ q, opts: [4 şık], ok: 0-3, why }], sorular2 (isteğe bağlı, 2. öğrencinin aynı sayıda sorusu),
     gorev: { baslik, konular: [{ t: "görev cümlesi", ara: "örnek arama" }], adimlar: [{ t, y }] } }   (y içinde {ara} konunun örnek aramasıyla değişir;
     son adım kayıt adımıdır: altında "Bulduğun bilgi" ve "Sitenin adı" kutuları çıkar)
   Kayıt: bd:puanli:<id> (adlar, sıradaki öğrenci, sıradaki soru, sorunun başladığı an, cevaplar); sayfa yenilenince kaldığı yerden sürer.
   bd:puanli-gorev:<id> (konu sırası, işaretli adımlar, bilgi, site).
   Durum fonksiyonları (yeni, basla, kalan, cevapla, ileri, toplam, gorevYeni, gorevBitti) DOM'a dokunmaz. Test: node --test tools/puanli.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var HARF = "ABCD";

  var sureOf = function (cfg) { return cfg.sure || 60; };
  // 2. öğrenci cfg.sorular2 varsa onu çözer (aynı sayıda, aynı düzeyde farklı sorular)
  var setOf = function (cfg, o) { return o === 1 && cfg.sorular2 ? cfg.sorular2 : cfg.sorular; };
  // q: -1 giriş, sorular.length o öğrenci bitti; o: sıradaki öğrenci; sonuc: bitenlerin { ad, puan, dogru }
  var yeni = function () { return { adlar: [], o: 0, q: -1, t: 0, cevap: [], sonuc: [] }; };
  var basla = function (st, adlar, t) { st.adlar = adlar.slice(0, 2); st.o = 0; st.q = 0; st.t = t; st.cevap = []; st.sonuc = []; return st; };
  // Ad denetimi: ilk ad zorunlu, ikinci isteğe bağlı, ikisi aynı olamaz. Hata metni ya da null döner.
  var adHata = function (a, b) {
    if (!a) return { alan: 0, metin: "1. öğrencinin adını yaz." };
    if (b && a.toLocaleLowerCase("tr") === b.toLocaleLowerCase("tr")) return { alan: 1, metin: "İki ad aynı olmasın; soyadının ilk harfini ekle." };
    return null;
  };
  var siradaBiri = function (st, N) { return st.q >= N && st.o + 1 < st.adlar.length; };
  var hepsiBitti = function (st, N) { return st.q >= N && st.o + 1 >= st.adlar.length; };
  var siraGec = function (st, N, t) { if (siradaBiri(st, N)) { st.o++; st.q = 0; st.t = t; st.cevap = []; } return st; };
  var kalan = function (st, cfg, t) { return Math.max(0, Math.ceil(sureOf(cfg) - (t - st.t) / 1000)); };
  var puan = function (ok, k, S) { return ok ? 500 + Math.round(500 * Math.max(0, Math.min(k, S)) / S) : 0; };
  // Cevap ya da süre dolması (sec: null). Aynı soruya ikinci cevap sayılmaz.
  var cevapla = function (st, cfg, sec, t) {
    var S = setOf(cfg, st.o);
    if (st.q < 0 || st.q >= S.length || st.cevap[st.q]) return null;
    var Q = S[st.q], k = kalan(st, cfg, t), ok = sec != null && k > 0 && sec === Q.ok;
    st.cevap[st.q] = { sec: k > 0 ? sec : null, ok: ok, puan: puan(ok, k, sureOf(cfg)) };
    return st.cevap[st.q];
  };
  var ileri = function (st, cfg, t) {
    if (st.cevap[st.q]) { st.q++; st.t = t; }
    if (st.q >= cfg.sorular.length && !st.sonuc[st.o]) st.sonuc[st.o] = { ad: st.adlar[st.o], puan: toplam(st), dogru: dogru(st) };
    return st;
  };
  var toplam = function (st) { return st.cevap.reduce(function (p, c) { return p + (c ? c.puan : 0); }, 0); };
  // Araştırmacı görevi: konu rastgele seçilir (r: 0-1 arası sayı, test için verilebilir)
  var gorevYeni = function (g, r) { return { i: Math.min(g.konular.length - 1, Math.floor((r == null ? Math.random() : r) * g.konular.length)), tik: [], bilgi: "", site: "" }; };
  var gorevSayi = function (gs, g) {
    var n = 0; for (var i = 0; i < g.adimlar.length - 1; i++) if (gs.tik[i]) n++;
    return n + (gs.bilgi.trim() && gs.site.trim() ? 1 : 0);
  };
  var gorevBitti = function (gs, g) { return gorevSayi(gs, g) === g.adimlar.length; };
  var dogru = function (st) { return st.cevap.filter(function (c) { return c && c.ok; }).length; };

  var depo = {
    al: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    koy: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* kayıt yapılamazsa da çalışır */ } }
  };

  function mount(el, cfg, o) {
    o = o || {};
    var esc = BD.uyg.esc, key = "bd:puanli:" + (o.id || "x"), N = cfg.sorular.length, timer = null;
    var st = depo.al(key) || yeni(), yeniSor = false;
    if (!st.cevap || !st.adlar || !st.sonuc) st = yeni(); // eski kayıt biçimi
    var kaydet = function () { depo.koy(key, st); };
    var G = cfg.gorev, gkey = "bd:puanli-gorev:" + (o.id || "x"), gs = null;
    if (G) { gs = depo.al(gkey); if (!gs || !gs.tik || !G.konular[gs.i]) { gs = gorevYeni(G); depo.koy(gkey, gs); } }
    var durum = function () { return gorevSayi(gs, G) + " / " + G.adimlar.length + " adım"; };
    var gorevHtml = function () {
      var K = G.konular[gs.i], son = G.adimlar.length - 1;
      return '<section class="card pu-gorev" aria-labelledby="pu-gb"><p class="pu-gust">' + esc(G.baslik || "Araştırmacı görevi") + '</p>' +
        '<h3 id="pu-gb" class="pu-gkonu">' + esc(K.t) + '</h3>' +
        '<ol class="pu-gliste">' + G.adimlar.map(function (A, i) {
          var dolu = i < son ? !!gs.tik[i] : !!(gs.bilgi.trim() && gs.site.trim());
          var h = '<li class="pu-gadim' + (dolu ? " dolu" : "") + '"><span class="pu-gno" aria-hidden="true">' + (dolu ? "✓" : i + 1) + '</span><div class="pu-gic">' +
            '<p class="pu-gbas">' + esc(A.t) + '</p>' + (A.y ? '<p class="pu-gyar">' + esc(A.y.replace("{ara}", "\"" + K.ara + "\"")) + "</p>" : "");
          if (i < son) h += '<button type="button" class="chip-btn pu-gtik" data-g="' + i + '" aria-pressed="' + dolu + '">' + (dolu ? "✓ Yaptım" : "Yaptım") + "</button>";
          else h += '<label class="pu-etiket" for="pu-gbilgi">Bulduğun bilgi</label><textarea id="pu-gbilgi" class="pu-yazi pu-galan" rows="3" maxlength="400">' + esc(gs.bilgi) + '</textarea>' +
            '<label class="pu-etiket" for="pu-gsite">Yararlandığın sitenin adı</label><input id="pu-gsite" class="pu-yazi" maxlength="80" autocomplete="off" value="' + esc(gs.site) + '">';
          return h + "</div></li>";
        }).join("") + "</ol>" +
        '<p class="pu-gdurum" aria-live="polite">' + durum() + '</p>' +
        '<p class="pu-gson"' + (gorevBitti(gs, G) ? "" : " hidden") + '>Görev tamam! Artık bir araştırmacısın. Bulduklarını öğretmenine göster.</p></section>';
    };

    var iki = function () { return st.adlar.length > 1; };
    var sonucKart = function (r, i) { return '<div class="pu-skor"><span class="pu-kim">' + (iki() ? (i + 1) + ". öğrenci" : "Puanın") + '</span><b class="pu-skad">' + esc(r.ad) + '</b><div class="pu-buyuk">' + r.puan + ' <small>puan</small></div><p>' + N + " sorudan " + r.dogru + " doğru</p></div>"; };
    var html = function () {
      if (st.q < 0) return '<div class="pu-giris"><p class="pu-yon">' + N + " soru, her soru için " + sureOf(cfg) + " saniye. Ne kadar hızlı doğru cevap verirsen o kadar çok puan alırsın.</p>" +
        '<p class="pu-yon"><b>Bilgisayarda iki kişiyseniz</b> ikinizin adını yazın. Önce 1. öğrenci ' + N + " sorunun hepsini cevaplar, sonra 2. öğrenci başlar.</p>" +
        '<label class="pu-etiket" for="pu-ad">1. öğrencinin adı</label><input id="pu-ad" class="pu-yazi" maxlength="30" autocomplete="off" value="' + esc(st.adlar[0] || "") + '" aria-describedby="pu-hata">' +
        '<label class="pu-etiket" for="pu-ad2">2. öğrencinin adı <span class="pu-ist">(tek başınaysan boş bırak)</span></label><input id="pu-ad2" class="pu-yazi" maxlength="30" autocomplete="off" value="' + esc(st.adlar[1] || "") + '" aria-describedby="pu-hata">' +
        '<p class="pu-hata" id="pu-hata" role="alert"></p><button type="button" class="btn primary pu-basla">Başla</button></div>';
      if (siradaBiri(st, N)) { var r = st.sonuc[st.o], sonra = st.adlar[st.o + 1];
        return '<div class="pu-son pu-ara"><p class="pu-adim" tabindex="-1"><span class="pu-ok">✓</span> ' + esc(r.ad) + ' bitirdi</p>' + sonucKart(r, st.o) +
          '<div class="pu-sira"><p>Şimdi sıra: <b>' + esc(sonra) + "</b>. Bilgisayarın başına geç; süre sen başlayınca işler.</p>" +
          '<button type="button" class="btn primary pu-sirabas">' + esc(sonra) + ", başla</button></div></div>"; }
      if (st.q >= N) return '<div class="pu-son"><p class="pu-adim" tabindex="-1">Yarışma bitti!</p><div class="pu-skorlar">' + st.sonuc.map(sonucKart).join("") + '</div><p>' + (iki() ? "Puanlarınızı öğretmeninize gösterin." : "Puanını öğretmenine göster.") + "</p>" +
        (yeniSor ? '<div class="confirm-box pu-onay"><p><b>Emin misin?</b> Bu puanlar silinecek ve yarışma yeni adlarla baştan açılacak.</p><div class="row"><button type="button" class="btn primary pu-yenievet">Evet, baştan başla</button><button type="button" class="btn pu-vazgec">Vazgeç</button></div></div>'
          : '<button type="button" class="btn pu-yeni">Yeni oyuncularla baştan başla</button>') + "</div>";
      var Q = setOf(cfg, st.o)[st.q], c = st.cevap[st.q];
      var h = '<div class="pu-ust">' + (iki() ? '<span class="pu-kimde">Sıra: ' + esc(st.adlar[st.o]) + " (" + (st.o + 1) + ". öğrenci)</span>" : "") + "<span>Soru " + (st.q + 1) + " / " + N + "</span><span>" + toplam(st) + " puan</span>" + (c ? "" : '<span class="pu-sayac" aria-label="Kalan süre">' + kalan(st, cfg, Date.now()) + "</span>") + "</div>" +
        '<p class="pu-soru">' + esc(Q.q) + '</p><div class="pu-siklar">' + Q.opts.map(function (x, i) {
          var cls = c ? (i === Q.ok ? " dogru" : c.sec === i ? " yanlis" : " soluk") : "";
          return '<button type="button" class="pu-sik pu-s' + i + cls + '" data-i="' + i + '"' + (c ? " disabled" : "") + '><b aria-hidden="true">' + (c && c.sec === i && i !== Q.ok ? "✗" : c && i === Q.ok ? "✓" : HARF[i]) + "</b><span>" + esc(x) + "</span></button>";
        }).join("") + "</div>";
      if (c) h += '<p class="pu-not ' + (c.ok ? "ok" : "no") + '" role="status">' + (c.ok ? "✓ Doğru! +" + c.puan + " puan." : c.sec == null ? "Süre doldu." : "Bu sefer olmadı.") + " " + esc(Q.why || "") + "</p>" +
        '<div class="pu-ileri"><button type="button" class="btn primary pu-sonraki">' + (st.q + 1 < N ? "Sonraki soru" : "Sonucu gör") + "</button></div>";
      return h;
    };
    var ciz = function (odak) {
      el.innerHTML = '<div class="card pu">' + html() + "</div>" + (G && st.q >= N ? gorevHtml() : "");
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
        var temiz = function (id) { return el.querySelector(id).value.replace(/\s+/g, " ").trim(); };
        var a1 = temiz("#pu-ad"), a2 = temiz("#pu-ad2"), hata = adHata(a1, a2);
        if (hata) { el.querySelector(".pu-hata").textContent = hata.metin; el.querySelector(hata.alan ? "#pu-ad2" : "#pu-ad").focus(); return; }
        basla(st, a2 ? [a1, a2] : [a1], Date.now()); kaydet(); ciz(".pu-sik");
      } else if (c.contains("pu-sirabas")) { siraGec(st, N, Date.now()); kaydet(); ciz(".pu-sik");
      } else if (b.hasAttribute("data-i")) { if (cevapla(st, cfg, +b.getAttribute("data-i"), Date.now())) { kaydet(); ciz(".pu-sonraki"); } }
      else if (c.contains("pu-sonraki")) {
        ileri(st, cfg, Date.now()); kaydet(); ciz(st.q < N ? ".pu-sik" : ".pu-adim"); // sonuçta odak başlıkta: yanlışlıkla Enter sıradakinin süresini başlatmasın
        if (hepsiBitti(st, N) && o.onDone) o.onDone(true);
      } else if (c.contains("pu-gtik")) {
        var gi = +b.getAttribute("data-g"); gs.tik[gi] = !gs.tik[gi]; depo.koy(gkey, gs); ciz('.pu-gtik[data-g="' + gi + '"]');
      } else if (c.contains("pu-yeni")) { yeniSor = true; ciz(".pu-vazgec"); } // puanlar silinmeden önce sorulur
      else if (c.contains("pu-vazgec")) { yeniSor = false; ciz(".pu-yeni"); }
      else if (c.contains("pu-yenievet")) { yeniSor = false; st = yeni(); kaydet(); ciz("#pu-ad"); }
    });
    // Kayıt kutuları: yazdıkça saklanır; yeniden çizmeden adım durumu güncellenir
    el.addEventListener("input", function (e) {
      if (!G || (e.target.id !== "pu-gbilgi" && e.target.id !== "pu-gsite")) return;
      gs[e.target.id === "pu-gbilgi" ? "bilgi" : "site"] = e.target.value; depo.koy(gkey, gs);
      var dolu = !!(gs.bilgi.trim() && gs.site.trim()), li = el.querySelector(".pu-gadim:last-child");
      li.classList.toggle("dolu", dolu); li.querySelector(".pu-gno").textContent = dolu ? "✓" : G.adimlar.length;
      el.querySelector(".pu-gdurum").textContent = durum();
      el.querySelector(".pu-gson").hidden = !gorevBitti(gs, G);
    });
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" && /^pu-ad2?$/.test(e.target.id)) { var b = el.querySelector(".pu-basla"); if (b) b.click(); } });
    ciz();
    if (hepsiBitti(st, N) && o.onDone) o.onDone(true);
    timer = setInterval(tik, 250);
  }

  BD.puanli = { setOf: setOf, yeni: yeni, basla: basla, adHata: adHata, siraGec: siraGec, siradaBiri: siradaBiri, hepsiBitti: hepsiBitti, kalan: kalan, puan: puan, cevapla: cevapla, ileri: ileri, toplam: toplam, dogru: dogru, gorevYeni: gorevYeni, gorevBitti: gorevBitti, mount: mount };
  if (BD.uyg) BD.uyg.kayit("puanli", { mount: mount, sayi: function (cfg) { return cfg.sorular.length; } });
})();
