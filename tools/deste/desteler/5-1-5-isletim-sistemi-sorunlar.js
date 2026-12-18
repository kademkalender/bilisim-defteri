/* 5. sınıf 7. hafta · BTY.5.1.5 Bilgisayar sistemlerini çözümleyebilme (a, b) · 2. ders: Yazılım
   İçerik öğretmenin "6ve7" sunumunun yazılım bölümünden (yazılım türleri, işletim sistemleri, açık kaynak, kapasite ve depolama birimleri, temel sorunlar ve çözümleri) alındı.
   6. haftada işlenenler (donanım birimleri, giriş-çıkış, bit ve bayt) tekrar edilmedi. */
(function () {
  // Kapasite birimleri merdiveni
  var BIR = [["bit", "0 ya da 1", "#8A94A6"], ["Bayt", "1 harf · 8 bit", "#2F7F45"], ["Kilobayt (KB)", "Kısa bir yazı", "#0E7C7C"], ["Megabayt (MB)", "Bir şarkı, bir fotoğraf", "#2F6FD6"], ["Gigabayt (GB)", "Bir film", "#6448D1"], ["Terabayt (TB)", "Binlerce film", "#D94A2B"]];
  var merdiven = '<div style="display:flex;gap:16px;align-items:flex-end;height:450px">' + BIR.map(function (b, i) {
    return '<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%">' +
      '<div style="font-size:23px;color:#4A5570;font-weight:700;text-align:center;margin-bottom:10px;line-height:1.25">' + b[1] + "</div>" +
      '<div style="height:' + (90 + i * 56) + 'px;background:' + b[2] + ';border-radius:18px 18px 6px 6px;color:#fff;display:flex;align-items:flex-start;justify-content:center;padding-top:18px;font-family:Fredoka;font-weight:600;font-size:' + (i > 1 ? 27 : 32) + 'px;text-align:center;line-height:1.1">' + b[0] + "</div></div>";
  }).join("") + "</div>";

  // Sorun tablosu
  var satir = function (a, bas) {
    return "<tr>" + a.map(function (x, i) {
      return (bas ? '<th style="background:#1B2440;color:#fff;font-family:Fredoka;font-weight:600;font-size:31px;padding:18px 22px;text-align:left">' : '<td style="background:#fff;font-size:27px;padding:16px 22px;border-top:3px solid #F1F6F9' + (i === 0 ? ';font-family:Fredoka;font-weight:600;font-size:29px;color:#1B2440' : ";color:#4A5570") + '">') + x + (bas ? "</th>" : "</td>");
    }).join("") + "</tr>";
  };
  var sorunlar = '<table style="width:100%;border-collapse:collapse;border-radius:18px;overflow:hidden">' +
    satir(["Sorun", "Olası sebep", "Ne yaparım?"], true) +
    satir(["Bilgisayar açılmıyor", "Güç kablosu takılı değil", "Fişi ve düğmeyi kontrol et"]) +
    satir(["Ekranda görüntü yok", "Ekran kapalı, kablosu çıkmış", "Ekranın düğmesine ve kablosuna bak"]) +
    satir(["Çok yavaş çalışıyor", "Aynı anda çok program açık", "Kullanmadığın programları kapat"]) +
    satir(["Donup kaldı", "Bir program yanıt vermiyor", "Biraz bekle, sonra yeniden başlat"]) +
    satir(["Ses gelmiyor", "Ses kısık, hoparlör takılı değil", "Ses ayarına ve kabloya bak"]) +
    satir(["İnternet yok", "Kablo çıkmış, modem kapalı", "Kabloyu kontrol et, öğretmenine söyle"]) +
    "</table>";

  window.DESTE = { id: "5-1-5-isletim-sistemi-sorunlar", sinif: 5, hafta: 7, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Bilgisayar Sistemlerinin Kullanımı: Yazılım", alt: "Yazılım türleri · İşletim sistemleri · Depolama · Sorunlar ve çözümler", ill: "ekran" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Okulda müdür, zil ve ders programı olmasaydı ne olurdu?", adimlar: [
      { ill: "sinif", b: "Öğrenciler", p: "Hangi derse gireceğini bilmez", renk: "coral" },
      { ill: "takvim", b: "Ders programı yok", p: "Herkes aynı sınıfa gider", renk: "yellow" },
      { ill: "soru", b: "Karışıklık", p: "Hiçbir iş yolunda gitmez", renk: "purple" }
    ], not: "Bilgisayarda bu düzeni bir yazılım sağlar: işletim sistemi. Bugün onu ve diğer yazılımları tanıyacağız." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "ekran", b: "Yazılım", p: "İşletim sistemi ve uygulamalar", renk: "blue" },
      { ill: "dunya", b: "İşletim sistemleri", p: "Pardus, Windows, Android…", renk: "teal" },
      { ill: "bulut", b: "Depolama", p: "Kapasite birimleri, depolama yerleri", renk: "purple" },
      { ill: "liste", b: "Sorunlar", p: "Sorun çıkınca ne yaparım?", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "blue", baslik: "Yazılım", alt: "İşletim sistemi ve uygulama yazılımları", ill: "ekran" },
    { tip: "yan", ad: "yazilim", ust: "Yazılım", baslik: "Yazılım nedir?", b: "a", ill: "yapayzeka", tanimlar: [
      { t: "<b>Yazılım:</b> Bilgisayarın parçalarını yöneten ve işlerimizi yapmamızı sağlayan komutların bütünüdür." },
      { t: "Günlük hayatta <b>program</b> ya da <b>uygulama</b> da deriz.", renk: "teal" },
      { t: "İki gruba ayrılır: <b>işletim sistemi</b> ve <b>uygulama yazılımları</b>.", renk: "purple" }
    ] },
    { tip: "karsi", ad: "turler", ust: "Yazılım türleri", baslik: "İşletim sistemi ve uygulama yazılımları", b: "a",
      sol: { renk: "blue", ill: "ekran", b: "İşletim sistemi", maddeler: ["En temel yazılımdır", "Donanımı ve programları yönetir", "O olmadan bilgisayar çalışmaz"] },
      sag: { renk: "green", ill: "eglence", b: "Uygulama yazılımı", maddeler: ["İşletim sisteminden sonra kurulur", "Belli bir işi yapar: yazı, resim, oyun", "İşletim sistemi olmadan çalışmaz"] },
      not: "Telefon ve tabletlerin de işletim sistemi ve uygulamaları vardır." },
    { tip: "akis", ad: "kopru", ust: "Birlikte çalışma", baslik: "İşletim sistemi bir köprüdür", b: "b", adimlar: [
      { ill: "cocuklar", b: "Kullanıcı", p: "Şarkıya çift tıklar", renk: "coral" },
      { ill: "nota", b: "Uygulama", p: "Müzik çalar şarkıyı açar", renk: "green" },
      { ill: "ekran", b: "İşletim sistemi", p: "İsteği donanıma iletir", renk: "blue" },
      { ill: "hoparlor", b: "Donanım", p: "Hoparlörden ses gelir", renk: "purple" }
    ] },
    { tip: "kartlar", ad: "gorevler", ust: "İşletim sisteminin görevleri", baslik: "İşletim sistemi neleri yönetir?", b: "b", kolon: 4, kartlar: [
      { ill: "kitaplik", b: "Dosyalar", p: "Dosyaları klasörlerde saklar ve bulur", renk: "yellow" },
      { ill: "sesseviye", b: "Bellek", p: "Açık programlara yer ayırır", renk: "teal" },
      { ill: "sirala", b: "İşlemler", p: "Programları sıraya koyar", renk: "purple" },
      { ill: "hoparlor", b: "Donanım", p: "Ekranı, yazıcıyı, sesi çalıştırır", renk: "coral" }
    ] },
    { site: { eslestir: { ust: "GÖREVİ BULALIM", text: "Her yazılımı ya da görevi **ne yaptığıyla** eşleştir.", pairs: [["Dosya yönetimi", "Dosyaları düzenler"], ["Bellek yönetimi", "Programlara yer ayırır"], ["İşlem yönetimi", "Programları sıralar"], ["Uygulama yazılımı", "Belli bir işi yapar"]] }, h: "Görevi bulalım", b: "b" } },
    { tip: "bolum", ad: "b2", no: 2, renk: "teal", baslik: "İşletim Sistemleri", alt: "Bilgisayarda ve telefonda", ill: "dunya" },
    { tip: "kartlar", ad: "isletim", ust: "İşletim sistemleri", baslik: "Hangi işletim sistemleri var?", b: "a", kolon: 3, kartlar: [
      { ill: "ekran", b: "Pardus", p: "TÜBİTAK'ın yaptığı yerli ve millî işletim sistemi", renk: "coral" },
      { ill: "ekran", b: "Windows", p: "Bilgisayarlarda en çok kullanılan", renk: "blue" },
      { ill: "ekran", b: "macOS", p: "Apple bilgisayarlarda", renk: "purple" },
      { ill: "eskipc", b: "Linux", p: "Açık kaynaklı; Pardus Linux tabanlıdır", renk: "yellow" },
      { ill: "telefon", b: "Android", p: "Telefon ve tabletlerde en yaygın", renk: "green" },
      { ill: "telefon", b: "iOS", p: "Apple telefonlarda", renk: "teal" }
    ] },
    { tip: "karsi", ad: "acik-kaynak", ust: "Açık kaynak", baslik: "Açık kaynak kodlu yazılım nedir?",
      sol: { renk: "green", ill: "kitaplik", b: "Açık kaynak", p: "Kodunu herkes görebilir ve geliştirebilir.", maddeler: ["Genellikle ücretsizdir", "Pardus, Linux, Android"] },
      sag: { renk: "blue", ill: "kilit", b: "Kapalı kaynak", p: "Kodunu yalnızca yapan şirket görür.", maddeler: ["Çoğu lisans ücreti ister", "Windows, macOS, iOS"] } },
    { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Veri ve Depolama", alt: "Kapasite birimleri ve depolama yerleri", ill: "bulut" },
    { tip: "serbest", ad: "kapasite", ust: "Kapasite birimleri", baslik: "Veriler ne kadar yer kaplar?", b: "a", html: merdiven, not: "En küçük birim bit'tir. 8 bit 1 bayt eder; sonraki her birim bir öncekinin yaklaşık 1000 katıdır (tam olarak 1024).", altEk: "Soldan sağa büyüyen basamaklar: bit, 0 ya da 1. Bayt, 1 harf, 8 bit. Kilobayt KB, kısa bir yazı. Megabayt MB, bir şarkı, bir fotoğraf. Gigabayt GB, bir film. Terabayt TB, binlerce film" },
    { tip: "kartlar", ad: "depolama", ust: "Depolama birimleri", baslik: "Verilerimizi nerede saklarız?", b: "a", kolon: 3, kartlar: [
      { ill: "eskipc", b: "Dahili depolama", p: "Kasanın içindeki disk. İşletim sistemi ve programlar burada.", renk: "blue" },
      { ill: "flas", b: "Harici depolama", p: "Flaş bellek, taşınabilir disk. Yedekleme ve taşıma için.", renk: "yellow" },
      { ill: "bulut", b: "Bulut depolama", p: "İnternetteki sunucular. İnternet gerekir; ücretli ya da ücretsiz.", renk: "teal" }
    ] },
    { tip: "bolum", ad: "b4", no: 4, renk: "coral", baslik: "Sorunlar ve Çözümler", alt: "Bilgisayar bozulunca bir uzman gibi düşünelim", ill: "buyutec" },
    { tip: "serbest", ad: "sorunlar", ust: "Temel sorunlar", baslik: "Sık karşılaşılan sorunlar ve çözümleri", b: "b", html: sorunlar },
    { tip: "karsi", ad: "donanim-yazilim", ust: "Sorunun kaynağı", baslik: "Donanım sorunu mu, yazılım sorunu mu?", b: "b",
      sol: { renk: "coral", ill: "eskipc", b: "Donanım sorunu", p: "Parçada ya da kabloda sorun var.", maddeler: ["Kablo çıkmış", "Farenin pili bitmiş", "Yazıcıda kâğıt yok"] },
      sag: { renk: "blue", ill: "ekran", b: "Yazılım sorunu", p: "Programda ya da ayarda sorun var.", maddeler: ["Ses kısılmış", "Program donmuş", "Yanlış yazıcı seçilmiş"] } },
    { tip: "akis", ad: "adimlar", ust: "Sorun çözme", baslik: "Sorun çıkınca adım adım", b: "b", adimlar: [
      { ill: "buyutec", b: "Tanımla", p: "Ne çalışmıyor?", renk: "coral" },
      { ill: "liste", b: "Kontrol et", p: "Kablo takılı mı, açık mı?", renk: "yellow" },
      { ill: "dondur", b: "Yeniden başlat", p: "Programı ya da bilgisayarı", renk: "teal" },
      { ill: "cocuklar", b: "Yardım iste", p: "Öğretmenine söyle", renk: "purple" }
    ], not: "Güvenlik: Kasayı asla kendin açma, fişe ıslak elle dokunma. Bilmediğin dosyayı açma, korsan oyun ve program indirme." },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Hesap makinesi", "Resim programı", "Pardus", "Oyun"], ok: 2, why: "Pardus bir işletim sistemidir; diğerleri işletim sisteminin üzerine kurulan uygulama yazılımlarıdır." }, h: "Hangisi bir işletim sistemidir?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Uygulama yazılımları", "İşletim sistemi", "Hoparlör", "Bulut depolama"], ok: 1, why: "İşletim sistemi kullanıcıyla donanım arasında köprü kurar; uygulamalar onun üzerinde çalışır." }, h: "Kullanıcı ile donanım arasında köprü kuran yazılım hangisidir?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Kilobayt", "Bit", "Gigabayt", "Megabayt"], ok: 2, why: "Bir film genellikle gigabayt (GB) büyüklüğündedir." }, h: "Bir filmin boyutu genellikle hangi birimle ölçülür?", b: "a" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Kasayı açıp kabloları değiştiririm", "Ses ayarına ve hoparlörün kablosuna bakarım", "Hemen yeni bilgisayar isterim", "Bilgisayarı fişten çekerim"], ok: 1, why: "Önce en kolay olanları kontrol ederiz: ses ayarı ve kablo." }, h: "Bilgisayardan ses gelmiyor. Önce ne yaparsın?", b: "b" } },
    { tip: "oz", ad: "oz", maddeler: ["İşletim sistemi ile uygulama yazılımını ayırt edebilirim.", "Farklı işletim sistemlerine örnek verebilirim.", "Kapasite birimlerini ve depolama yerlerini sayabilirim.", "Bir sorun çıkınca adım adım çözüm arayabilirim."] }
  ] };
})();
