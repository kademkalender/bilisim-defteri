/* Gmail simülasyonu: öğretmene ilk e-postayı gönderme (6. sınıf, BTY.6.3.3 b).
   Görünüm gerçek Gmail'e benzer. Uygulamaların ilk açılış rehberi gibi: ekran kararır, yalnızca sıradaki yer aydınlanır,
   yanındaki balon ne yapılacağını söyler; öğrenci o adımı yapınca sonrakine geçilir. Öteki yerler o sırada tıklanmaz.
   Sıra: Oluştur → Kime → Cc → Cc adresi → Konu → ileti → ataş → dosya → Gönder → öğretmenin cevabı → cevabı aç.
   Rehber bitince Gmail serbestçe denenir. Yazılanlar yalnızca bellekte durur, hiçbir yere gönderilmez.
   Ders dosyasında: gmail: { ben: "...@gmail.com", ogretmen: "...@ornekposta.com", arkadas: "...@ornekposta.com", dosyalar: ["odev.pdf", ...] }
   BD.gmail.yeni(o), olustur(), adresEkle(), gonder(), teslim(), ac(), ilerle(), devam(): durum işlemleri, DOM'a dokunmaz.
   BD.gmail.html(st, o): işaretleme, yerlestir(el, st, o): spotu ve balonu hedefe taşır (katalog ikisini de kullanır). BD.gmail.mount(el, o): olaylar, spot ışığı ve balonun yeri.
   Test: node --test tools/gmail.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var EPOSTA = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  var low = function (s) { return String(s).trim().toLowerCase(); };
  var icinde = function (liste, a) { return liste.map(low).indexOf(low(a)) >= 0; };
  var saat = function (o) { var d = (o && o.bugun) || new Date(); return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes(); };

  var yeni = function (o) {
    var st = { hesap: { ad: "Öğrenci", adres: o.ben }, kutu: [], klasor: "gelen", acik: null, yaz: null, ara: { kime: "", cc: "", bcc: "" }, not: "", bekleyen: null, sira: 1, adim: 0, rehber: true, uyar: "" };
    st.kutu = [
      { id: st.sira++, klasor: "gelen", kimden: "Google", kimdenAdres: "no-reply@accounts.google.com", kime: [o.ben], cc: [], konu: "Gmail'e hoş geldiniz", saat: saat(o), okundu: true, ekler: [],
        govde: "Merhaba,\n\nGmail hesabınız kullanıma hazır. Hesabınızı korumak için şifrenizi kimseyle paylaşmayın.\n\nGoogle Hesapları Ekibi" },
      { id: st.sira++, klasor: "gelen", kimden: "Bilişim öğretmenin", kimdenAdres: o.ogretmen, kime: [o.ben], cc: [], konu: "Bugünkü görevin", saat: saat(o), okundu: false, ekler: [],
        govde: "Merhaba,\n\nBugün bana ilk e-postanı göndereceksin. Arkadaşın da Cc'de olsun, konusunu yaz, ödevini ekle.\n\nBilişim öğretmenin" }
    ];
    return st;
  };

  var olustur = function (st, kime, konu) { st.yaz = { kime: kime ? [kime] : [], cc: [], bcc: [], ccAcik: false, bccAcik: false, konu: konu || "", govde: "", ekler: [], hata: "", sor: false, secici: false }; st.ara = { kime: "", cc: "", bcc: "" }; st.not = ""; st.acik = null; return st; };
  var adresEkle = function (st, alan) {
    var y = st.yaz; if (!y) return st;
    String(st.ara[alan] || "").split(/[,;\s]+/).forEach(function (a) { if (a) y[alan].push(a); });
    st.ara[alan] = ""; return st;
  };
  var ac = function (st, id) { st.acik = id; st.not = ""; st.kutu.forEach(function (m) { if (m.id === id) m.okundu = true; }); return st; };
  // Öğretmenin cevabı: eksik varsa söyler (rehber bittikten sonra serbest denemede işe yarar)
  var cevapla = function (st, m, o) {
    var tum = m.kime.concat(m.cc, m.bcc);
    if (!icinde(tum, o.ogretmen)) return null;
    var eksik = [];
    if (!icinde(m.kime, o.ogretmen)) eksik.push("beni Kime kutusuna yazmayı");
    if (!icinde(m.cc, o.arkadas)) eksik.push("arkadaşını Cc'ye eklemeyi");
    if (!m.konu.trim()) eksik.push("konu yazmayı");
    if (!m.govde.trim()) eksik.push("bir ileti yazmayı");
    if (!m.ekler.length) eksik.push("ödevini eklemeyi");
    var tamam = !eksik.length;
    return { id: st.sira++, klasor: "gelen", kimden: "Bilişim öğretmenin", kimdenAdres: o.ogretmen, kime: [st.hesap.adres], cc: tamam ? [o.arkadas] : [], konu: "Ynt: " + (m.konu.trim() || "(konu yok)"), saat: saat(o), okundu: false, ekler: [], ogretmen: true, tamam: tamam,
      govde: tamam ? "Merhaba,\n\nE-postan ve ekin bana ulaştı. Konuyu yazman ve arkadaşını Cc'ye eklemen çok iyi. Eline sağlık!\n\nBilişim öğretmenin"
        : "Merhaba,\n\nE-postan bana ulaştı ama " + eksik.join(", ") + " unutmuşsun. Eksiği tamamlayıp yeniden gönderir misin?\n\nBilişim öğretmenin" };
  };
  var gonder = function (st, o, zorla) {
    var y = st.yaz; if (!y) return st;
    ["kime", "cc", "bcc"].forEach(function (a) { adresEkle(st, a); });
    var tum = y.kime.concat(y.cc, y.bcc), bad = tum.filter(function (a) { return !EPOSTA.test(a); })[0];
    y.hata = ""; y.sor = false;
    if (!tum.length) { y.hata = "En az bir alıcı belirtin."; return st; }
    if (bad) { y.hata = "\"" + bad + "\" adresi tanınmadı. Lütfen tüm adreslerin doğru biçimlendirildiğinden emin olun."; return st; }
    if (!zorla && (!y.konu.trim() || !y.govde.trim())) { y.sor = true; return st; }
    var m = { id: st.sira++, klasor: "gonderilen", kimden: "ben", kimdenAdres: st.hesap.adres, kime: y.kime, cc: y.cc, bcc: y.bcc, konu: y.konu, govde: y.govde, ekler: y.ekler, saat: saat(o), okundu: true };
    st.kutu.push(m); st.yaz = null; st.not = "İleti gönderildi."; st.klasor = "gelen";
    st.bekleyen = cevapla(st, m, o);
    return st;
  };
  var teslim = function (st) { if (st.bekleyen) { st.kutu.push(st.bekleyen); st.bekleyen = null; st.not = "Yeni bir iletin var."; } return st; };
  var cevap = function (st) { return st.kutu.filter(function (m) { return m.ogretmen && m.tamam; })[0]; };

  // ---------- Rehber ----------
  // hedef: aydınlanacak yer; tamam: adım bitti mi; izin: o adımda çalışan düğmeler; devam: balonda Devam düğmesi (yazı adımları)
  var ADIM = [
    { hedef: function () { return ".gml-compose"; }, izin: ["olustur"], tamam: function (st) { return !!st.yaz; },
      metin: function () { return "Yeni bir e-posta yazalım. <b>Oluştur</b> düğmesine bas."; } },
    { hedef: function () { return '[data-r="kime"]'; }, izin: ["adresSil"], tamam: function (st, o) { return st.yaz && icinde(st.yaz.kime, o.ogretmen); },
      metin: function (st, o) { return "<b>Kime</b> kutusuna öğretmeninin adresini yaz, sonra <b>Enter</b>'a bas:<code>" + esc(o.ogretmen) + "</code>"; },
      uyar: function (st, o) { return st.yaz && st.yaz.kime.length && !icinde(st.yaz.kime, o.ogretmen) ? "Bu adres öğretmeninin adresi değil. × ile sil, yeniden yaz." : ""; } },
    { hedef: function () { return '[data-a="ccAc"]'; }, izin: ["ccAc"], tamam: function (st) { return st.yaz && st.yaz.ccAcik; },
      metin: function () { return "Arkadaşın da bu e-postayı görsün. <b>Cc</b>'ye bas. Cc'deki kişiye e-postanın bir kopyası gider."; } },
    { hedef: function () { return '[data-r="cc"]'; }, izin: ["adresSil"], tamam: function (st, o) { return st.yaz && icinde(st.yaz.cc, o.arkadas); },
      metin: function (st, o) { return "<b>Cc</b> kutusuna arkadaşının adresini yaz, sonra <b>Enter</b>'a bas:<code>" + esc(o.arkadas) + "</code>"; },
      uyar: function (st, o) { return st.yaz && st.yaz.cc.length && !icinde(st.yaz.cc, o.arkadas) ? "Bu adres arkadaşının adresi değil. × ile sil, yeniden yaz." : ""; } },
    { hedef: function () { return '[data-r="konu"]'; }, izin: [], devam: function (st) { return st.yaz.konu.trim().length >= 2 ? "" : "Önce Konu kutusuna bir başlık yaz."; },
      metin: function () { return "<b>Konu</b> kutusuna kısa bir başlık yaz. Örnek: <i>İletişim ödevim</i>. Konu boş bırakılmaz."; } },
    { hedef: function () { return ".gmc textarea"; }, izin: [], devam: function (st) { return st.yaz.govde.trim().length >= 5 ? "" : "Önce iletini yaz: en az birkaç kelime."; },
      metin: function () { return "Şimdi iletini yaz: öğretmenine merhaba de, kendini bir iki cümleyle tanıt."; } },
    { hedef: function () { return '[data-a="secici"]'; }, izin: ["secici"], tamam: function (st) { return st.yaz && st.yaz.secici; },
      metin: function () { return "Ödevini ekleyelim. Alttaki <b>ataş</b> simgesine bas."; } },
    { hedef: function (st, o) { return '[data-a="ekle"][data-v="' + o.dosyalar[0] + '"]'; }, izin: ["ekle"], tamam: function (st, o) { return st.yaz && st.yaz.ekler.indexOf(o.dosyalar[0]) >= 0; },
      metin: function (st, o) { return "<b>" + esc(o.dosyalar[0]) + "</b> dosyasını seç."; } },
    { hedef: function () { return ".gmc-send"; }, izin: ["gonder", "gonderZorla", "sorKapat"], tamam: function (st) { return !st.yaz && st.kutu.some(function (m) { return m.klasor === "gonderilen"; }); },
      metin: function () { return "Her şey hazır! <b>Gönder</b>'e bas."; } },
    { hedef: function () { return null; }, izin: [], tamam: function (st) { return !!cevap(st); },
      metin: function () { return "E-postan gönderildi. Öğretmeninin cevabı geliyor…"; } },
    { hedef: function (st) { return '[data-a="ac"][data-v="' + cevap(st).id + '"]'; }, izin: ["ac"], tamam: function (st) { return cevap(st).okundu; },
      metin: function () { return "Öğretmeninden cevap geldi! Açmak için iletiye bas."; } },
    { hedef: function () { return null; }, izin: ["rehberKapat", "bastan"], son: true,
      metin: function () { return "<b>Tebrikler!</b> İlk e-postanı gönderdin, öğretmeninin cevabını okudun. İstersen Gmail'i serbestçe dene."; } }
  ];
  var SON = ADIM.length - 1;
  var ilerle = function (st, o) { st.uyar = ""; while (st.rehber && st.adim < SON && ADIM[st.adim].tamam && ADIM[st.adim].tamam(st, o)) st.adim++; return st; };
  var devam = function (st, o) { var d = ADIM[st.adim].devam, m = d ? d(st, o) : ""; st.uyar = m; if (!m) { st.adim++; ilerle(st, o); } return st; };
  var bitti = function (st) { return st.adim >= SON; };

  // ---------- Görünüm ----------
  var P = { menu: "M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z", ara: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    kalem: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    gelen: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 12h-4a3 3 0 0 1-6 0H5V5h14v10z",
    yildiz: "M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z",
    saat: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
    gonder: "M2.01 21 23 12 2.01 3 2 10l15 2-15 2z", taslak: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11z",
    atas: "M16.5 6v11.5a4 4 0 0 1-8 0V5a2.5 2.5 0 0 1 5 0v10.5a1 1 0 0 1-2 0V6H10v9.5a2.5 2.5 0 0 0 5 0V5a4 4 0 0 0-8 0v12.5a5.5 5.5 0 0 0 11 0V6h-1.5z",
    geri: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
    kilit: "M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6z",
    kapat: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" };
  var svg = function (k) { return '<svg class="gm-i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[k] + '"/></svg>'; };

  var kisi = function (m) { return m.kimden === "ben" ? "Alıcı: " + m.kime.join(", ") : m.kimden; };
  var ozet = function (s) { return s.replace(/\s+/g, " ").slice(0, 90); };
  var chips = function (st, k) {
    var y = st.yaz;
    return '<span class="gmc-chips">' + y[k].map(function (a, i) { return '<span class="gmc-chip' + (EPOSTA.test(a) ? "" : " bad") + '">' + esc(a) + '<button type="button" data-a="adresSil" data-v="' + k + ':' + i + '" aria-label="' + esc(a) + ' adresini kaldır">' + svg("kapat") + '</button></span>'; }).join("") +
      '<input data-k="' + k + '" data-chip="1" value="' + esc(st.ara[k]) + '" aria-label="' + { kime: "Kime", cc: "Cc", bcc: "Bcc" }[k] + '" autocomplete="off" spellcheck="false"></span>';
  };
  var yeniIleti = function (st, o) {
    var y = st.yaz;
    return '<div class="gmc" role="dialog" aria-label="Yeni İleti"><div class="gmc-h"><span>Yeni İleti</span><button type="button" data-a="kapat" aria-label="Kapat">' + svg("kapat") + '</button></div>' +
      '<div class="gmc-r" data-r="kime"><span class="gmc-l">Kime</span>' + chips(st, "kime") + '<span class="gmc-ccb">' + (y.ccAcik ? "" : '<button type="button" data-a="ccAc">Cc</button>') + (y.bccAcik ? "" : '<button type="button" data-a="bccAc">Bcc</button>') + '</span></div>' +
      (y.ccAcik ? '<div class="gmc-r" data-r="cc"><span class="gmc-l">Cc</span>' + chips(st, "cc") + '</div>' : "") +
      (y.bccAcik ? '<div class="gmc-r" data-r="bcc"><span class="gmc-l">Bcc</span>' + chips(st, "bcc") + '</div>' : "") +
      '<div class="gmc-r" data-r="konu"><input data-k="konu" placeholder="Konu" aria-label="Konu" value="' + esc(y.konu) + '" autocomplete="off"></div>' +
      '<textarea data-k="govde" aria-label="İleti gövdesi">' + esc(y.govde) + '</textarea>' +
      (y.ekler.length ? '<div class="gmc-ekler">' + y.ekler.map(function (a, i) { return '<span class="gmc-ek">' + svg("atas") + '<b>' + esc(a) + '</b><button type="button" data-a="ekSil" data-v="' + i + '" aria-label="' + esc(a) + ' ekini kaldır">' + svg("kapat") + '</button></span>'; }).join("") + '</div>' : "") +
      (y.hata ? '<p class="gmc-err" role="alert">' + esc(y.hata) + '</p>' : "") +
      '<div class="gmc-f"><button type="button" class="gmc-send" data-a="gonder">Gönder</button><button type="button" class="gmc-ico" data-a="secici" aria-label="Dosya ekle" title="Dosya ekle">' + svg("atas") + '</button></div>' +
      (y.secici ? '<div class="gmc-pick" role="dialog" aria-label="Dosya seç"><b>Bilgisayarından dosya seç</b>' + o.dosyalar.map(function (d) { return '<button type="button" data-a="ekle" data-v="' + esc(d) + '">' + svg("taslak") + esc(d) + '</button>'; }).join("") + '<button type="button" class="gmc-cancel" data-a="seciciKapat">İptal</button></div>' : "") +
      (y.sor ? '<div class="gmc-ask" role="alertdialog" aria-label="Onay"><p>Bu ileti konu satırı veya gövde metni olmadan gönderilsin mi?</p><div><button type="button" data-a="sorKapat">İptal</button><button type="button" data-a="gonderZorla">Tamam</button></div></div>' : "") +
      '</div>';
  };
  var gmailHtml = function (st, o) {
    var h = st.hesap, liste = st.kutu.filter(function (m) { return m.klasor === st.klasor; }).slice().reverse(), m = st.acik ? st.kutu.filter(function (x) { return x.id === st.acik; })[0] : null;
    var okunmamis = st.kutu.filter(function (x) { return x.klasor === "gelen" && !x.okundu; }).length;
    var nav = function (k, ad, ik, n) { return '<button type="button" class="gml-n' + (st.klasor === k && !m ? " on" : "") + '"' + (k ? ' data-a="klasor" data-v="' + k + '"' : ' disabled') + '>' + svg(ik) + '<span>' + ad + '</span>' + (n ? '<b>' + n + '</b>' : "") + '</button>'; };
    var govde = m ? '<div class="gml-read"><button type="button" class="gml-back" data-a="geri" aria-label="Geri">' + svg("geri") + '</button><h3>' + esc(m.konu || "(konu yok)") + '</h3>' +
      '<div class="gml-meta"><span class="gm-av">' + esc((m.kimden === "ben" ? h.ad : m.kimden).charAt(0).toLocaleUpperCase("tr")) + '</span><span><b>' + esc(m.kimden === "ben" ? h.ad : m.kimden) + '</b> <small>&lt;' + esc(m.kimdenAdres) + '&gt;</small><small class="gml-to">alıcı: ' + esc(m.kime.join(", ")) + (m.cc.length ? " · Cc: " + esc(m.cc.join(", ")) : "") + '</small></span><small class="gml-t">' + m.saat + '</small></div>' +
      '<div class="gml-text">' + esc(m.govde) + '</div>' + (m.ekler.length ? '<div class="gmc-ekler">' + m.ekler.map(function (a) { return '<span class="gmc-ek">' + svg("atas") + '<b>' + esc(a) + '</b></span>'; }).join("") + '</div>' : "") +
      (m.kimden === "ben" ? "" : '<button type="button" class="gml-reply" data-a="yanitla">Yanıtla</button>') + '</div>'
      : '<div class="gml-list" role="list">' + (liste.length ? liste.map(function (x) {
        return '<button type="button" role="listitem" class="gml-row' + (x.okundu ? "" : " unread") + '" data-a="ac" data-v="' + x.id + '"><span class="gml-from">' + esc(kisi(x)) + '</span><span class="gml-subj"><b>' + esc(x.konu || "(konu yok)") + '</b> - ' + esc(ozet(x.govde)) + '</span>' + (x.ekler.length ? svg("atas") : "") + '<span class="gml-time">' + x.saat + '</span></button>';
      }).join("") : '<p class="gml-empty">' + (st.klasor === "gelen" ? "Gelen kutunuz boş." : "Gönderilmiş ileti yok.") + '</p>') + '</div>';
    return '<div class="gml"><div class="gml-top"><span class="gml-burger" aria-hidden="true">' + svg("menu") + '</span><img src="' + o.img + 'gm-gmail.png" alt="" class="gml-logo"><b class="gml-word">Gmail</b>' +
      '<span class="gml-search" aria-hidden="true">' + svg("ara") + 'Postalarda arayın</span><span class="gm-av" title="' + esc(h.adres) + '">' + esc(h.ad.charAt(0).toLocaleUpperCase("tr")) + '</span></div>' +
      '<div class="gml-body"><nav class="gml-nav" aria-label="Klasörler"><button type="button" class="gml-compose" data-a="olustur">' + svg("kalem") + 'Oluştur</button>' +
      nav("gelen", "Gelen Kutusu", "gelen", okunmamis) + nav("", "Yıldızlı", "yildiz") + nav("", "Ertelenenler", "saat") + nav("gonderilen", "Gönderilmiş", "gonder") + nav("", "Taslaklar", "taslak") + '</nav>' +
      '<div class="gml-main">' + govde + '</div></div>' + (st.yaz ? yeniIleti(st, o) : "") + (st.not ? '<div class="gml-toast" role="status">' + esc(st.not) + '</div>' : "") + '</div>';
  };
  // Balon: adım sayacı, yönerge, uyarı, gerekirse Devam ya da son düğmeleri. Yeri mount'ta hedefin yanına göre ayarlanır.
  var balonHtml = function (st, o) {
    var A = ADIM[st.adim], u = st.uyar || (A.uyar ? A.uyar(st, o) : "");
    return (A.son ? "" : '<div class="gm-spot" aria-hidden="true"></div>') + '<div class="gm-balon' + (A.son ? " son" : A.hedef(st, o) ? "" : " orta") + '" role="status" aria-live="polite">' +
      (A.son ? "" : '<small class="gm-say">Adım ' + (st.adim + 1) + ' / ' + SON + '</small>') + '<p>' + A.metin(st, o) + '</p>' + (u ? '<p class="gm-uyar">' + esc(u) + '</p>' : "") +
      (A.devam ? '<button type="button" class="gm-b1" data-a="devam">Devam</button>' : "") +
      (A.son ? '<div class="gm-b2"><button type="button" class="gm-b0" data-a="bastan">Baştan başla</button><button type="button" class="gm-b1" data-a="rehberKapat">Serbest dene</button></div>' : "") + '</div>';
  };
  var html = function (st, o) {
    return '<div class="gm' + (st.rehber ? " gm-rehber" : "") + '"><p class="gm-band">' + svg("kilit") + '<span><b>Simülasyon.</b> Yazdıkların hiçbir yere gönderilmez ve kaydedilmez.</span></p>' +
      '<div class="gm-win"><div class="gm-bar" aria-hidden="true"><span class="gm-dots"><i></i><i></i><i></i></span><span class="gm-url">' + svg("kilit") + 'mail.google.com/mail/u/0/#inbox</span></div>' +
      '<div class="gm-page">' + gmailHtml(st, o) + (st.rehber ? balonHtml(st, o) : "") + '</div></div></div>';
  };

  // ---------- Olaylar ----------
  // Spot ışığı hedefin üstüne, balon boş bir kenarına: önce alt, sonra üst, sol, sağ
  var yerlestir = function (el, st, o) {
    var page = el.querySelector(".gm-page"), spot = el.querySelector(".gm-spot"), bal = el.querySelector(".gm-balon"); if (!spot) return;
    var sel = ADIM[st.adim].hedef(st, o), t = sel ? el.querySelector(sel) : null, P0 = page.getBoundingClientRect();
    Array.prototype.forEach.call(el.querySelectorAll(".gm-hedef"), function (x) { x.classList.remove("gm-hedef"); });
    if (!t) { spot.style.cssText = "left:50%;top:50%;width:0;height:0"; return; }
    t.classList.add("gm-hedef");
    var r = t.getBoundingClientRect(), x = r.left - P0.left - 6, y = r.top - P0.top - 6, w = r.width + 12, h = r.height + 12, bw = bal.offsetWidth, bh = bal.offsetHeight, W = page.clientWidth, H = page.clientHeight, g = 14;
    spot.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px";
    var cl = function (v, a, b) { return Math.max(a, Math.min(b, v)); }, bx, by;
    if (y + h + g + bh <= H) { by = y + h + g; bx = cl(x, 8, W - bw - 8); }
    else if (y - g - bh >= 0) { by = y - g - bh; bx = cl(x, 8, W - bw - 8); }
    else if (x - g - bw >= 0) { bx = x - g - bw; by = cl(y, 8, H - bh - 8); }
    else { bx = cl(x + w + g, 8, W - bw - 8); by = cl(y, 8, H - bh - 8); }
    bal.style.left = bx + "px"; bal.style.top = by + "px";
  };
  var HER_ZAMAN = ["devam"]; // rehberde her adımda çalışan
  var mount = function (el, o) {
    var st = yeni(o), zaman = null;
    var ciz = function (odak) {
      el.innerHTML = html(st, o);
      if (st.rehber) { yerlestir(el, st, o); if (!odak && odak !== false) { var t = el.querySelector(".gm-hedef"); odak = t ? (t.matches("input,textarea,button") ? t : t.querySelector("input")) : el.querySelector(".gm-balon button"); } }
      var hedef = typeof odak === "string" ? el.querySelector(odak) : odak || null;
      if (hedef) { hedef.focus(); if (hedef.setSelectionRange && hedef.value) try { hedef.setSelectionRange(hedef.value.length, hedef.value.length); } catch (e) {} }
      if (o.onDone) o.onDone(bitti(st));
    };
    var yap = function (a, v) {
      if (st.rehber && HER_ZAMAN.indexOf(a) < 0 && ADIM[st.adim].izin.indexOf(a) < 0) return; // rehberde yalnızca aydınlanan yer çalışır
      var y = st.yaz;
      if (a === "devam") { devam(st, o); return ciz(); }
      if (a === "rehberKapat") { st.rehber = false; return ciz(".gml-compose"); }
      if (a === "bastan") { clearTimeout(zaman); st = yeni(o); return ciz(); }
      if (a === "olustur") { olustur(st); ilerle(st, o); return ciz(st.rehber ? null : '[data-k="kime"]'); }
      if (a === "kapat") { st.yaz = null; return ciz(".gml-compose"); }
      if (a === "klasor") { st.klasor = v; st.acik = null; st.not = ""; return ciz('[data-a="klasor"][data-v="' + v + '"]'); }
      if (a === "ac") { ac(st, +v); ilerle(st, o); return ciz(st.rehber ? null : ".gml-back"); }
      if (a === "geri") { st.acik = null; return ciz(".gml-row"); }
      if (a === "yanitla") { var m = st.kutu.filter(function (x) { return x.id === st.acik; })[0]; olustur(st, m.kimdenAdres, "Ynt: " + m.konu); return ciz('[data-k="konu"]'); }
      if (!y) return;
      if (a === "ccAc") { y.ccAcik = true; ilerle(st, o); return ciz(st.rehber ? null : '[data-k="cc"]'); }
      if (a === "bccAc") { y.bccAcik = true; return ciz('[data-k="bcc"]'); }
      if (a === "adresSil") { var p = v.split(":"); y[p[0]].splice(+p[1], 1); return ciz('[data-k="' + p[0] + '"]'); }
      if (a === "secici") { y.secici = true; ilerle(st, o); return ciz(st.rehber ? null : ".gmc-pick button"); }
      if (a === "seciciKapat") { y.secici = false; return ciz('[data-a="secici"]'); }
      if (a === "ekle") { if (y.ekler.indexOf(v) < 0) y.ekler.push(v); y.secici = false; ilerle(st, o); return ciz(st.rehber ? null : '[data-a="secici"]'); }
      if (a === "ekSil") { y.ekler.splice(+v, 1); return ciz('[data-a="secici"]'); }
      if (a === "sorKapat") { y.sor = false; return ciz('[data-k="konu"]'); }
      if (a === "gonder" || a === "gonderZorla") {
        gonder(st, o, a === "gonderZorla");
        if (!st.yaz) { ilerle(st, o); clearTimeout(zaman); zaman = setTimeout(function () { teslim(st); ilerle(st, o); ciz(); }, o.gecikme === undefined ? 2500 : o.gecikme); return ciz(st.rehber ? null : ".gml-compose"); }
        return ciz(st.yaz.sor ? '[data-a="gonderZorla"]' : '[data-k="kime"]');
      }
    };
    var adresKoy = function (k) { adresEkle(st, k); ilerle(st, o); ciz(st.rehber && ADIM[st.adim].hedef(st, o) !== '[data-r="' + k + '"]' ? null : '[data-k="' + k + '"]'); };
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-a]"); if (b && el.contains(b) && !b.disabled) yap(b.getAttribute("data-a"), b.getAttribute("data-v")); });
    el.addEventListener("input", function (e) {
      var k = e.target.getAttribute("data-k"); if (!k || !st.yaz) return;
      if (e.target.getAttribute("data-chip")) { st.ara[k] = e.target.value; if (/[,;\s]/.test(e.target.value) && e.target.value.trim()) adresKoy(k); }
      else st.yaz[k] = e.target.value;
    });
    el.addEventListener("keydown", function (e) {
      var t = e.target, k = t.getAttribute && t.getAttribute("data-k");
      if (t.getAttribute && t.getAttribute("data-chip")) {
        if (e.key === "Enter" || e.key === "," || e.key === ";") { e.preventDefault(); if (st.ara[k].trim()) adresKoy(k); }
        else if (e.key === "Backspace" && !t.value && st.yaz[k].length) { st.yaz[k].pop(); ciz('[data-k="' + k + '"]'); }
        return;
      }
      if (e.key === "Enter" && k === "konu" && st.rehber && ADIM[st.adim].devam) { e.preventDefault(); yap("devam"); }
      if (e.key === "Escape" && st.yaz && (st.yaz.secici || st.yaz.sor) && !st.rehber) { st.yaz.secici = false; st.yaz.sor = false; ciz('[data-k="konu"]'); }
    });
    var boyut = function () { if (st.rehber && el.isConnected) yerlestir(el, st, o); };
    window.addEventListener("resize", boyut);
    ciz(false); // ilk açılışta odak alınmaz, sayfa simülasyona kaymasın
    // Bölüm gizliyken (hidden) ölçü sıfırdır: görününce balon yerine otursun
    if (window.ResizeObserver) new ResizeObserver(boyut).observe(el);
    return { st: function () { return st; } };
  };

  BD.gmail = { ADIM: ADIM, yeni: yeni, olustur: olustur, adresEkle: adresEkle, gonder: gonder, cevapla: cevapla, teslim: teslim, ac: ac, ilerle: ilerle, devam: devam, bitti: bitti, html: html, yerlestir: yerlestir, mount: mount };
})();
