/* Gmail simülasyonu: Google hesabı açma ve ilk e-postayı gönderme (6. sınıf, BTY.6.3.3 b).
   Ekranlar ve hata iletileri gerçek Google kayıt akışını izler: ad → temel bilgiler (13 yaş altında veli) →
   Gmail adresi → şifre → kurtarma e-postası → inceleme → şartlar → Gmail gelen kutusu → yeni ileti → öğretmenden cevap.
   Yazılanlar yalnızca bellekte durur: hiçbir yere gönderilmez, localStorage'a da yazılmaz (yalnızca "bitti" işareti).
   Ders dosyasında: gmail: { ogretmen: "...@gmail.com", arkadas: "...@gmail.com", dosyalar: ["odev.pdf", ...] }
   BD.gmail.yeni(), ileri(), gonder(), cevapla(), teslim(), ac(): durum işlemleri, DOM'a dokunmaz.
   BD.gmail.html(st, o): işaretleme (katalog da bunu kullanır). BD.gmail.mount(el, o): olaylar.
   Test: node --test tools/gmail.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var TRC = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u" };
  var ascii = function (s) { return String(s).toLocaleLowerCase("tr").replace(/[çğıöşü]/g, function (c) { return TRC[c]; }).replace(/[^a-z0-9]/g, ""); };
  var EPOSTA = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  var low = function (s) { return String(s).trim().toLowerCase(); };

  var GOREV = ["Adını ve soyadını yaz.", "Doğum tarihini ve cinsiyetini gir.", "Kendine bir Gmail adresi seç.", "Güçlü bir şifre oluştur.",
    "Şartları kabul et, hesabını aç.", "Öğretmenine e-posta gönder.", "Öğretmeninden gelen cevabı aç."];

  var yeni = function () {
    return { ekran: "ad", f: { ad: "", soyad: "", gun: "", ay: "", yil: "", cins: "", veli: "", secim: "", kadi: "", sifre: "", sifre2: "", goster: false, kurtarma: "" },
      err: {}, gorev: [0, 0, 0, 0, 0, 0, 0], hesap: null, kutu: [], klasor: "gelen", acik: null, yaz: null, ara: { kime: "", cc: "", bcc: "" }, not: "", uyari: "", bekleyen: null, sira: 1 };
  };

  var saat = function (o) { var d = (o && o.bugun) || new Date(); return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes(); };
  var yas = function (f, bugun) {
    var b = bugun || new Date(), y = b.getFullYear() - +f.yil;
    if (b.getMonth() + 1 < +f.ay || (b.getMonth() + 1 === +f.ay && b.getDate() < +f.gun)) y--;
    return y;
  };
  var oneriler = function (f) {
    var a = ascii(f.ad), s = ascii(f.soyad), h = 0, k = a + "|" + s;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 100000;
    var n = 1000 + h % 9000; if (String(n) === String(f.yil)) n++;
    return [(a + s).slice(0, 24) + n, (s ? a + "." + s : a + ".mail").slice(0, 26) + (10 + h % 90)];
  };
  // Gmail kullanıcı adı kuralları. Doğum yılı kuralı alıştırmanındır (Google'da yok): [ileti, ipucu mu]
  var kadiHata = function (k, f) {
    k = String(k).trim();
    if (!k) return ["Gmail adresi girin"];
    if (/[^a-zA-Z0-9.]/.test(k)) return ["Yalnızca harflere (a-z), rakamlara (0-9) ve noktalara (.) izin verilir"];
    if (k.replace(/\./g, "").length < 6 || k.length > 30) return ["Kullanıcı adınız 6 ile 30 karakter arasında olmalıdır"];
    if (/^\.|\.$/.test(k)) return ["Kullanıcı adının ilk ve son karakteri bir harf (a-z) veya rakam (0-9) olmalıdır"];
    if (/\.\./.test(k)) return ["Kullanıcı adında art arda nokta (.) kullanılamaz"];
    var a = ascii(f.ad), s = ascii(f.soyad), d = k.toLowerCase().replace(/\./g, "");
    if ([a + s, s + a, a, "zeynepyilmaz", "ahmetyilmaz", "ogrenci123"].indexOf(d) >= 0) return ["Bu kullanıcı adı alınmış. Başka bir ad deneyin."];
    if (f.yil && k.indexOf(String(f.yil)) >= 0) return ["Kullanıcı adında doğum yılın olmasın. Doğum tarihi kişisel bir bilgidir.", true];
    return null;
  };
  var sifreHata = function (f) {
    var s = f.sifre, e = {};
    if (!s) e.sifre = "Şifre girin";
    else if (s.length < 8) e.sifre = "8 veya daha fazla karakter kullanın";
    else if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(s) || !/[^a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(s) || (ascii(f.ad).length > 2 && ascii(s).indexOf(ascii(f.ad)) >= 0) || /^(12345678|sifre123|password1?)$/i.test(s))
      e.sifre = "Daha güçlü bir şifre seçin. Harf, rakam ve simgelerin bir karışımını kullanın";
    else if (!f.sifre2) e.sifre2 = "Şifrenizi onaylayın";
    else if (f.sifre2 !== s) e.sifre2 = "Şifreler eşleşmedi. Tekrar deneyin.";
    return e;
  };
  var adres = function (st) { var f = st.f; return (f.secim === "ozel" ? f.kadi.trim() : oneriler(f)[+f.secim]).toLowerCase() + "@gmail.com"; };

  var hosgeldin = function (st, o) {
    var h = st.hesap;
    st.kutu = [
      { id: st.sira++, klasor: "gelen", kimden: "Google", kimdenAdres: "no-reply@accounts.google.com", kime: [h.adres], cc: [], konu: "Yeni Google Hesabınızın güvenliği", saat: saat(o), okundu: false, ekler: [],
        govde: "Merhaba " + h.ad + ",\n\nYeni Google Hesabınız (" + h.adres + ") oluşturuldu.\n\nHesabınızı korumak için şifrenizi kimseyle paylaşmayın. Size şifrenizi soran e-postalara cevap vermeyin.\n\nGoogle Hesapları Ekibi" },
      { id: st.sira++, klasor: "gelen", kimden: "Bilişim öğretmenin", kimdenAdres: o.ogretmen, kime: [h.adres], cc: [], konu: "Hoş geldin! İlk görevin", saat: saat(o), okundu: false, ekler: [],
        govde: "Merhaba " + h.ad + ",\n\nE-posta hesabın hazır. Şimdi bana bir e-posta gönder:\n\n• Kime: " + o.ogretmen + "\n• Cc: sınıf arkadaşın (" + o.arkadas + ")\n• Konu: kısa bir başlık yaz\n• İleti: kendini birkaç cümleyle tanıt\n• Ek: " + o.dosyalar[0] + " dosyasını ekle\n\nGörüşmek üzere!\nBilişim öğretmenin" }
    ];
  };

  // İleri: bulunulan ekranı denetler, hata yoksa sonrakine geçer
  var ileri = function (st, o, atla) {
    var f = st.f, e = {}, b = (o && o.bugun) || new Date();
    switch (st.ekran) {
      case "ad":
        if (!f.ad.trim()) e.ad = "Adınızı girin";
        else { st.gorev[0] = 1; st.ekran = "bilgi"; }
        break;
      case "bilgi":
        var g = +f.gun, y = +f.yil, d = new Date(y, +f.ay - 1, g);
        if (!f.gun || !f.ay || !f.yil) e.tarih = "Lütfen doğum tarihinizi eksiksiz girin";
        else if (!/^\d{4}$/.test(f.yil) || !/^\d{1,2}$/.test(f.gun) || d.getDate() !== g || d.getMonth() !== +f.ay - 1 || d > b || y < 1900) e.tarih = "Lütfen geçerli bir tarih girin";
        if (!f.cins) e.cins = "Lütfen cinsiyetinizi seçin";
        if (!e.tarih && !e.cins) {
          if (yas(f, b) < 13) st.ekran = "veli";
          else { st.gorev[1] = 1; st.ekran = "adres"; }
        }
        break;
      case "veli":
        if (!EPOSTA.test(f.veli.trim())) e.veli = "Geçerli bir e-posta adresi girin";
        else st.ekran = "veliOnay";
        break;
      case "veliOnay":
        st.gorev[1] = 1; st.ekran = "adres";
        break;
      case "adres":
        if (!f.secim) e.secim = "Bir Gmail adresi seçin veya kendi adresinizi oluşturun";
        else if (f.secim === "ozel") { var k = kadiHata(f.kadi, f); if (k) { e.kadi = k[0]; if (k[1]) e.ipucu = 1; } }
        if (!e.secim && !e.kadi) { st.gorev[2] = 1; st.ekran = "sifre"; }
        break;
      case "sifre":
        e = sifreHata(f);
        if (!e.sifre && !e.sifre2) { st.gorev[3] = 1; st.ekran = "kurtarma"; }
        break;
      case "kurtarma":
        if (!atla && f.kurtarma.trim() && !EPOSTA.test(f.kurtarma.trim())) e.kurtarma = "Geçerli bir e-posta adresi girin";
        else { if (atla) f.kurtarma = ""; st.ekran = "incele"; }
        break;
      case "incele":
        st.ekran = "sartlar";
        break;
      case "sartlar":
        st.gorev[4] = 1; st.hesap = { ad: f.ad.trim(), soyad: f.soyad.trim(), adres: adres(st) }; st.ekran = "gmail";
        hosgeldin(st, o);
        break;
    }
    st.err = e;
    return st;
  };

  var olustur = function (st, kime, konu) { st.yaz = { kime: kime ? [kime] : [], cc: [], bcc: [], ccAcik: false, bccAcik: false, konu: konu || "", govde: "", ekler: [], hata: "", sor: false, secici: false }; st.ara = { kime: "", cc: "", bcc: "" }; st.not = ""; return st; };
  var adresEkle = function (st, alan) {
    var y = st.yaz; if (!y) return st;
    String(st.ara[alan] || "").split(/[,;\s]+/).forEach(function (a) { if (a) y[alan].push(a); });
    st.ara[alan] = ""; return st;
  };
  var ac = function (st, id) {
    st.acik = id; st.not = "";
    st.kutu.forEach(function (m) { if (m.id === id) { m.okundu = true; if (m.ogretmen && m.tamam) st.gorev[6] = 1; } });
    return st;
  };
  // Öğretmenin cevabı: eksikleri söyler, hepsi tamamsa görev biter
  var cevapla = function (st, m, o) {
    var ogr = low(o.ogretmen), kime = m.kime.map(low), tum = kime.concat(m.cc.map(low), m.bcc.map(low));
    if (tum.indexOf(ogr) < 0) { st.uyari = "E-postan gitti ama öğretmenine gitmedi. Kime kutusuna öğretmeninin adresini yaz."; return null; }
    var eksik = [];
    if (kime.indexOf(ogr) < 0) eksik.push("beni Kime kutusuna yazmayı");
    if (m.cc.map(low).indexOf(low(o.arkadas)) < 0) eksik.push("arkadaşını Cc'ye eklemeyi");
    if (!m.konu.trim()) eksik.push("konu yazmayı");
    if (!m.govde.trim()) eksik.push("bir ileti yazmayı");
    if (!m.ekler.length) eksik.push("ödevini eklemeyi");
    var h = st.hesap, tamam = !eksik.length;
    st.uyari = tamam ? "" : "Öğretmenin bir eksik buldu. Gelen kutundaki cevabı oku, e-postayı yeniden gönder.";
    if (tamam) st.gorev[5] = 1;
    return { id: st.sira++, klasor: "gelen", kimden: "Bilişim öğretmenin", kimdenAdres: o.ogretmen, kime: [h.adres], cc: tamam ? [o.arkadas] : [], konu: "Ynt: " + (m.konu.trim() || "(konu yok)"), saat: saat(o), okundu: false, ekler: [], ogretmen: true, tamam: tamam,
      govde: tamam ? "Merhaba " + h.ad + ",\n\nE-postan ve ekin bana ulaştı. Konuyu yazman ve arkadaşını Cc'ye eklemen çok iyi. Eline sağlık!\n\nBilişim öğretmenin"
        : "Merhaba " + h.ad + ",\n\nE-postan bana ulaştı ama " + eksik.join(", ") + " unutmuşsun. Eksiği tamamlayıp yeniden gönderir misin?\n\nBilişim öğretmenin" };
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
    st.kutu.push(m); st.yaz = null; st.not = "İleti gönderildi."; st.uyari = "";
    st.bekleyen = cevapla(st, m, o);
    return st;
  };
  var teslim = function (st) { if (st.bekleyen) { st.kutu.push(st.bekleyen); st.bekleyen = null; st.not = "Yeni bir iletin var."; } return st; };
  var bitti = function (st) { return st.gorev.every(function (x) { return x; }); };

  // ---------- Görünüm ----------
  var P = { menu: "M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z", ara: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    kalem: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    gelen: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 12h-4a3 3 0 0 1-6 0H5V5h14v10z",
    yildiz: "M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z",
    saat: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
    gonder: "M2.01 21 23 12 2.01 3 2 10l15 2-15 2z", taslak: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11z",
    atas: "M16.5 6v11.5a4 4 0 0 1-8 0V5a2.5 2.5 0 0 1 5 0v10.5a1 1 0 0 1-2 0V6H10v9.5a2.5 2.5 0 0 0 5 0V5a4 4 0 0 0-8 0v12.5a5.5 5.5 0 0 0 11 0V6h-1.5z",
    hata: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z", geri: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
    kilit: "M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6z",
    tik: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z", kapat: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" };
  var svg = function (k) { return '<svg class="gm-i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[k] + '"/></svg>'; };

  var hataP = function (id, m) { return m ? '<p class="gs-err" id="gm-' + id + '-e">' + svg("hata") + esc(m) + '</p>' : ""; };
  var alan = function (st, k, etiket, tip, hataK) {
    var m = st.err[hataK || k];
    return '<div class="gs-f' + (m ? " bad" : "") + '"><input id="gm-' + k + '" data-k="' + k + '" type="' + (tip || "text") + '" value="' + esc(st.f[k]) + '" placeholder=" " autocomplete="off" spellcheck="false"' +
      (m ? ' aria-invalid="true" aria-describedby="gm-' + (hataK || k) + '-e"' : "") + '><label for="gm-' + k + '">' + etiket + '</label></div>';
  };
  var secim = function (st, k, etiket, ops, hataK) {
    var m = st.err[hataK || k];
    return '<div class="gs-f gs-sel' + (m ? " bad" : "") + '"><select id="gm-' + k + '" data-k="' + k + '"' + (m ? ' aria-invalid="true" aria-describedby="gm-' + (hataK || k) + '-e"' : "") + '><option value=""></option>' +
      ops.map(function (x) { return '<option value="' + x[0] + '"' + (String(st.f[k]) === String(x[0]) ? " selected" : "") + '>' + x[1] + '</option>'; }).join("") + '</select><label for="gm-' + k + '">' + etiket + '</label></div>';
  };

  var EKRAN = {
    ad: ["Google Hesabı oluşturun", "Adınızı girin", function (st) { return alan(st, "ad", "Ad") + hataP("ad", st.err.ad) + alan(st, "soyad", "Soyadı (isteğe bağlı)"); }],
    bilgi: ["Temel bilgiler", "Doğum gününüzü ve cinsiyetinizi girin", function (st) {
      return '<div class="gs-row3">' + alan(st, "gun", "Gün", "text", "tarih") + secim(st, "ay", "Ay", AYLAR.map(function (a, i) { return [i + 1, a]; }), "tarih") + alan(st, "yil", "Yıl", "text", "tarih") + '</div>' + hataP("tarih", st.err.tarih) +
        secim(st, "cins", "Cinsiyet", [["k", "Kadın"], ["e", "Erkek"], ["b", "Belirtmek istemiyorum"]]) + hataP("cins", st.err.cins) +
        '<p class="gs-link">Neden doğum günü ve cinsiyet bilgilerini istiyoruz?</p>';
    }],
    veli: ["Velinizle birlikte devam edin", "13 yaşından küçük olduğunuz için bu hesabı veliniz yönetecek", function (st) {
      return '<p class="gs-text">Velinizin e-posta adresini girin. Veliniz hesabınızı Family Link uygulamasıyla onaylar ve yönetir.</p>' + alan(st, "veli", "Velinizin e-posta adresi", "email") + hataP("veli", st.err.veli);
    }],
    veliOnay: ["Velinizin onayı bekleniyor", "", function (st) {
      return '<p class="gs-text"><b>' + esc(st.f.veli) + '</b> adresine bir onay isteği gönderildi.</p><p class="gs-text gs-sim">Gerçekte velin bu isteği kendi telefonunda ya da bilgisayarında onaylar. Alıştırmada onay hazır.</p>';
    }],
    adres: ["Gmail adresinizi seçin", "Bir Gmail adresi seçin veya kendi adresinizi oluşturun", function (st) {
      var o = oneriler(st.f), r = function (v, t) { return '<label class="gs-radio"><input type="radio" name="gm-secim" data-k="secim" value="' + v + '"' + (st.f.secim === v ? " checked" : "") + '><span>' + t + '</span></label>'; };
      return '<div class="gs-radios" role="radiogroup" aria-label="Gmail adresi">' + r("0", esc(o[0]) + "@gmail.com") + r("1", esc(o[1]) + "@gmail.com") + r("ozel", "Kendi Gmail adresinizi oluşturun") + '</div>' + hataP("secim", st.err.secim) +
        (st.f.secim === "ozel" ? '<div class="gs-suffix">' + alan(st, "kadi", "Gmail adresi") + '<span>@gmail.com</span></div>' +
          (st.err.kadi ? (st.err.ipucu ? '<p class="gs-tip" id="gm-kadi-e">' + esc(st.err.kadi) + '</p>' : hataP("kadi", st.err.kadi)) : '<p class="gs-help">Harf, rakam ve nokta kullanabilirsiniz</p>') : "");
    }],
    sifre: ["Güçlü bir şifre oluşturun", "Harf, rakam ve simgelerin bir karışımını kullanarak güçlü bir şifre oluşturun", function (st) {
      var t = st.f.goster ? "text" : "password";
      return alan(st, "sifre", "Şifre", t) + hataP("sifre", st.err.sifre) + alan(st, "sifre2", "Onayla", t) + hataP("sifre2", st.err.sifre2) +
        '<label class="gs-check"><input type="checkbox" data-k="goster"' + (st.f.goster ? " checked" : "") + '><span>Şifreyi göster</span></label>' +
        '<p class="gs-text gs-sim">Alıştırma: gerçek şifreni yazma, uydurma bir şifre seç.</p>';
    }],
    kurtarma: ["Kurtarma e-posta adresi ekleyin", "Hesabınızda olağan dışı bir etkinlik olursa veya hesabınıza erişemezseniz size bu adresten ulaşırız", function (st) {
      return alan(st, "kurtarma", "Kurtarma e-posta adresi", "email") + hataP("kurtarma", st.err.kurtarma);
    }],
    incele: ["Hesap bilgilerinizi inceleyin", "Bu e-posta adresiyle oturum açabilirsiniz", function (st) {
      var a = adres(st), ad = (st.f.ad + " " + st.f.soyad).trim();
      return '<div class="gs-review"><span class="gm-av">' + esc(ad.charAt(0).toLocaleUpperCase("tr")) + '</span><span><b>' + esc(ad) + '</b><small>' + esc(a) + '</small></span></div>';
    }],
    sartlar: ["Gizlilik ve Şartlar", "Google Hesabı oluşturmak için Hizmet Şartları'nı kabul etmeniz gerekir", function () {
      return '<div class="gs-terms" tabindex="0" aria-label="Şartlar metni"><p>Bir Google Hesabı oluşturduğunuzda adınız, e-posta adresiniz ve kullandığınız hizmetlerle ilgili bazı bilgiler işlenir.</p>' +
        '<p>Hesap ayarlarınızdan hangi bilgilerin saklanacağını seçebilirsiniz. Şifrenizi kimseyle paylaşmamak sizin sorumluluğunuzdadır.</p></div>' +
        '<p class="gs-text gs-sim">Gerçek hesapta bu metni dikkatle oku; anlamadığın yeri velinle birlikte oku.</p>';
    }]
  };
  var DUGME = { veliOnay: "Velim onayladı", sartlar: "Kabul ediyorum" };

  var kayitHtml = function (st, o) {
    var E = EKRAN[st.ekran];
    return '<div class="gs"><div class="gs-card"><div class="gs-left"><img src="' + o.img + 'gm-google-g.png" alt="Google" class="gs-logo"><h3 class="gs-h">' + E[0] + '</h3>' + (E[1] ? '<p class="gs-sub">' + E[1] + '</p>' : "") + '</div>' +
      '<div class="gs-right">' + E[2](st) + '<div class="gs-btns">' + (st.ekran === "kurtarma" ? '<button type="button" class="gs-skip" data-a="atla">Atla</button>' : "") +
      '<button type="button" class="gs-next" data-a="ileri">' + (DUGME[st.ekran] || "İleri") + '</button></div></div></div>' +
      '<div class="gs-foot" aria-hidden="true"><span>Türkçe</span><span>Yardım</span><span>Gizlilik</span><span>Şartlar</span></div></div>';
  };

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
      '<div class="gmc-r"><span class="gmc-l">Kime</span>' + chips(st, "kime") + '<span class="gmc-ccb">' + (y.ccAcik ? "" : '<button type="button" data-a="ccAc">Cc</button>') + (y.bccAcik ? "" : '<button type="button" data-a="bccAc">Bcc</button>') + '</span></div>' +
      (y.ccAcik ? '<div class="gmc-r"><span class="gmc-l">Cc</span>' + chips(st, "cc") + '</div>' : "") +
      (y.bccAcik ? '<div class="gmc-r"><span class="gmc-l">Bcc</span>' + chips(st, "bcc") + '</div>' : "") +
      '<div class="gmc-r"><input data-k="konu" placeholder="Konu" aria-label="Konu" value="' + esc(y.konu) + '" autocomplete="off"></div>' +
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
      '<div class="gml-meta"><span class="gm-av">' + esc((m.kimden === "ben" ? h.ad : m.kimden).charAt(0).toLocaleUpperCase("tr")) + '</span><span><b>' + esc(m.kimden === "ben" ? h.ad + " " + h.soyad : m.kimden) + '</b> <small>&lt;' + esc(m.kimdenAdres) + '&gt;</small><small class="gml-to">alıcı: ' + esc(m.kime.join(", ")) + (m.cc.length ? " · Cc: " + esc(m.cc.join(", ")) : "") + '</small></span><small class="gml-t">' + m.saat + '</small></div>' +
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

  var html = function (st, o) {
    var g = st.gorev, gmail = st.ekran === "gmail";
    var gorevler = '<aside class="gm-tasks" aria-label="Görevler"><h3>Görevler</h3><ol>' + GOREV.map(function (t, i) {
      return '<li class="' + (g[i] ? "done" : "") + '"><span class="gm-ck" aria-hidden="true">' + (g[i] ? svg("tik") : i + 1) + '</span><span>' + t + (g[i] ? '<span class="sr"> (tamam)</span>' : "") +
        (i === 5 ? '<small>Kime: ' + esc(o.ogretmen) + '<br>Cc: ' + esc(o.arkadas) + '<br>Konu yaz, ileti yaz, <b>' + esc(o.dosyalar[0]) + '</b> dosyasını ekle.</small>' : "") + '</span></li>';
    }).join("") + '</ol>' + (st.uyari ? '<p class="gm-warn" role="status">' + esc(st.uyari) + '</p>' : "") +
      (bitti(st) ? '<p class="gm-done" role="status">Görev tamam! Hesabını açtın ve ilk e-postanı gönderdin.</p>' : "") + '</aside>';
    return '<div class="gm"><p class="gm-band">' + svg("kilit") + '<span><b>Simülasyon.</b> Yazdıkların hiçbir yere gönderilmez ve kaydedilmez. Gerçek şifreni yazma.</span></p>' +
      '<div class="gm-grid"><div class="gm-win"><div class="gm-bar" aria-hidden="true"><span class="gm-dots"><i></i><i></i><i></i></span><span class="gm-url">' + svg("kilit") + (gmail ? "mail.google.com/mail/u/0/#inbox" : "accounts.google.com/signup") + '</span></div>' +
      '<div class="gm-page">' + (gmail ? gmailHtml(st, o) : kayitHtml(st, o)) + '</div></div>' + gorevler + '</div></div>';
  };

  // ---------- Olaylar ----------
  var mount = function (el, o) {
    var st = yeni(), zaman = null;
    var ciz = function (odak) {
      el.innerHTML = html(st, o);
      var hedef = odak ? el.querySelector(odak) : null;
      if (!hedef && odak !== false && st.ekran !== "gmail") { var e1 = el.querySelector('[aria-invalid="true"]'); hedef = e1 || el.querySelector(".gs-right input, .gs-right select, .gs-next"); }
      if (hedef) { hedef.focus(); if (hedef.setSelectionRange && hedef.type !== "email" && hedef.value) try { hedef.setSelectionRange(hedef.value.length, hedef.value.length); } catch (e) {} }
      if (o.onDone) o.onDone(bitti(st));
    };
    var yap = function (a, v) {
      var y = st.yaz;
      if (a === "ileri" || a === "atla") { ileri(st, o, a === "atla"); return ciz(); }
      if (a === "olustur") { olustur(st); return ciz('[data-k="kime"]'); }
      if (a === "kapat") { st.yaz = null; return ciz(".gml-compose"); }
      if (a === "klasor") { st.klasor = v; st.acik = null; st.not = ""; return ciz('[data-a="klasor"][data-v="' + v + '"]'); }
      if (a === "ac") { ac(st, +v); return ciz(".gml-back"); }
      if (a === "geri") { st.acik = null; return ciz(".gml-row"); }
      if (a === "yanitla") { var m = st.kutu.filter(function (x) { return x.id === st.acik; })[0]; olustur(st, m.kimdenAdres, "Ynt: " + m.konu); return ciz('[data-k="konu"]'); }
      if (!y) return;
      if (a === "ccAc") { y.ccAcik = true; return ciz('[data-k="cc"]'); }
      if (a === "bccAc") { y.bccAcik = true; return ciz('[data-k="bcc"]'); }
      if (a === "adresSil") { var p = v.split(":"); y[p[0]].splice(+p[1], 1); return ciz('[data-k="' + p[0] + '"]'); }
      if (a === "secici") { y.secici = true; return ciz(".gmc-pick button"); }
      if (a === "seciciKapat") { y.secici = false; return ciz('[data-a="secici"]'); }
      if (a === "ekle") { if (y.ekler.indexOf(v) < 0) y.ekler.push(v); y.secici = false; return ciz('[data-a="secici"]'); }
      if (a === "ekSil") { y.ekler.splice(+v, 1); return ciz('[data-a="secici"]'); }
      if (a === "sorKapat") { y.sor = false; return ciz('[data-k="konu"]'); }
      if (a === "gonder" || a === "gonderZorla") {
        gonder(st, o, a === "gonderZorla");
        if (!st.yaz) { clearTimeout(zaman); zaman = setTimeout(function () { teslim(st); ciz(); }, o.gecikme === undefined ? 2500 : o.gecikme); return ciz(".gml-compose"); }
        return ciz(st.yaz.sor ? '[data-a="gonderZorla"]' : '[data-k="kime"]');
      }
    };
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-a]"); if (b && el.contains(b) && !b.disabled) yap(b.getAttribute("data-a"), b.getAttribute("data-v")); });
    el.addEventListener("input", function (e) {
      var k = e.target.getAttribute("data-k"); if (!k) return;
      if (e.target.getAttribute("data-chip")) { st.ara[k] = e.target.value; if (/[,;\s]/.test(e.target.value) && e.target.value.trim()) { adresEkle(st, k); ciz('[data-k="' + k + '"]'); } }
      else if (st.yaz && (k === "konu" || k === "govde")) st.yaz[k] = e.target.value;
      else if (k in st.f && e.target.type !== "radio" && e.target.type !== "checkbox") st.f[k] = e.target.value;
    });
    el.addEventListener("change", function (e) {
      var k = e.target.getAttribute("data-k"); if (!k || st.ekran === "gmail") return;
      if (e.target.type === "radio") { st.f.secim = e.target.value; st.err = {}; ciz(e.target.value === "ozel" ? '[data-k="kadi"]' : '[data-k="secim"][value="' + e.target.value + '"]'); }
      else if (e.target.type === "checkbox") { st.f.goster = e.target.checked; ciz('[data-k="goster"]'); }
      else if (e.target.tagName === "SELECT") st.f[k] = e.target.value;
    });
    el.addEventListener("keydown", function (e) {
      var t = e.target, k = t.getAttribute && t.getAttribute("data-k");
      if (t.getAttribute && t.getAttribute("data-chip")) {
        if (e.key === "Enter" || e.key === "," || e.key === ";") { e.preventDefault(); if (st.ara[k].trim()) { adresEkle(st, k); ciz('[data-k="' + k + '"]'); } }
        else if (e.key === "Backspace" && !t.value && st.yaz[k].length) { st.yaz[k].pop(); ciz('[data-k="' + k + '"]'); }
        return;
      }
      if (e.key === "Enter" && k && st.ekran !== "gmail" && t.tagName !== "TEXTAREA") { e.preventDefault(); if (t.tagName === "SELECT") st.f[k] = t.value; yap("ileri"); }
      if (e.key === "Escape" && st.yaz) { if (st.yaz.secici || st.yaz.sor) { st.yaz.secici = false; st.yaz.sor = false; ciz('[data-k="konu"]'); } }
    });
    // Yazılan adres Enter, virgül ya da Gönder ile kutucuğa döner (odak kaybında çizilmez: tıklanan düğme yerinden oynamasın)
    ciz(false); // ilk açılışta odak alınmaz, sayfa simülasyona kaymasın
    return { st: st };
  };

  BD.gmail = { GOREV: GOREV, yeni: yeni, ileri: ileri, olustur: olustur, adresEkle: adresEkle, gonder: gonder, cevapla: cevapla, teslim: teslim, ac: ac, bitti: bitti,
    kadiHata: kadiHata, sifreHata: sifreHata, oneriler: oneriler, yas: yas, html: html, mount: mount };
})();
