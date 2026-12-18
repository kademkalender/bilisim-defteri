/* 5. sınıf 11. hafta · BTY.5.2.4 Kelime işlemci programlarından yararlanabilme (a, b, c, ç)
   İçerik öğretmenin "TYMM-5.SINIF-9.HAFTA" sunumundan (yazının geçmişi, tanım, özellikler, yapay zekâ araçları, seçim ölçütleri, karşılaştırma, uzantılar, telif) alındı. */
(function () {
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C", "#2F6FD6", "#C98A00", "#2F7F45"];
  var top = function (n, stil) { return '<span style="position:absolute;' + stil + ';width:46px;height:46px;border-radius:50%;background:' + REN[n - 1] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #fff;z-index:2">' + n + "</span>"; };
  var dugme = function (s, ek) { return '<span style="min-width:36px;height:36px;padding:0 8px;border-radius:7px;background:#fff;border:2px solid #C9D1DC;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800;color:#1B2440' + (ek || "") + '">' + s + "</span>"; };
  var arayuz = '<div style="display:flex;gap:40px;align-items:center">' +
    '<div style="position:relative;width:880px;flex:none">' +
      '<div style="border:2px solid #C9D1DC;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 10px 30px rgba(27,36,64,.08)">' +
        '<div style="background:#2B3445;color:#fff;font-weight:700;font-size:20px;padding:9px 22px">davetiye.docx - Word</div>' +
        '<div style="display:flex;gap:24px;padding:7px 22px;font-size:19px;font-weight:700;color:#1B2440;background:#F4F6F9">' + ["Dosya", "Giriş", "Ekle", "Tasarım", "Düzen", "Gözden Geçir"].map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>" +
        '<div style="display:flex;gap:8px;align-items:center;padding:8px 22px;background:#F4F6F9;border-top:1px solid #DDE2EA">' + dugme("⤓") + dugme("↶") + dugme("↷") + '<span style="width:24px"></span>' + dugme("Calibri ▾", ";font-weight:600;width:200px;justify-content:flex-start") + dugme("11 ▾", ";font-weight:600") + dugme("K") + dugme("T", ";font-style:italic") + dugme("A", ";text-decoration:underline") + dugme("A", ";color:#D94A2B") + dugme("≡") + "</div>" +
        '<div style="height:22px;background:#fff;border-top:1px solid #DDE2EA;border-bottom:1px solid #DDE2EA;background-image:repeating-linear-gradient(90deg,#C9D1DC 0 1px,transparent 1px 30px);margin:0 120px"></div>' +
        '<div style="background:#DDE3EC;padding:18px 120px 0;height:300px"><div style="background:#fff;height:100%;padding:30px 50px">' +
          '<div style="font-family:Fredoka;font-weight:600;font-size:34px;color:#6448D1;text-align:center">Doğum Günü Davetiyesi</div>' +
          '<div style="font-size:20px;line-height:1.6;color:#1B2440;margin-top:14px">Sevgili arkadaşım,<br>Cumartesi saat 14.00\'te <b>doğum günü</b> partime seni de bekliyorum.<span style="display:inline-block;width:2px;height:22px;background:#1B2440;vertical-align:middle;margin-left:2px"></span></div>' +
        "</div></div>" +
        '<div style="display:flex;justify-content:space-between;padding:7px 22px;font-size:17px;color:#4A5570;background:#F4F6F9;border-top:1px solid #DDE2EA"><span>Sayfa 1 / 1</span><span>19 kelime</span><span>Türkçe</span></div>' +
      "</div>" +
      top(1, "left:-23px;top:44px") + top(2, "left:60px;top:118px") + top(3, "left:420px;top:118px") + top(4, "right:-23px;top:142px") + top(5, "right:-23px;top:300px") + top(6, "left:-23px;bottom:12px") +
    "</div>" +
    '<ol style="list-style:none;display:flex;flex-direction:column;gap:11px;flex:1">' + [["Sekmeler", "Dosya, Giriş, Ekle → Resim"], ["Hızlı erişim", "Kaydet, geri al, yinele"], ["Giriş sekmesi", "Yazı tipi, boyut, K T A, renk"], ["Cetvel", "Kenar boşlukları"], ["Yazma alanı", "Metni yazdığımız sayfa"], ["Durum çubuğu", "Sayfa ve kelime sayısı"]].map(function (a, i) {
      return '<li style="display:flex;gap:16px;align-items:center;background:#fff;border-radius:16px;padding:11px 18px"><span style="width:42px;height:42px;border-radius:50%;background:' + REN[i] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:24px;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span><b style="font-family:Fredoka;font-weight:600;font-size:26px;display:block">' + a[0] + '</b><span style="font-size:21px;color:#4A5570">' + a[1] + "</span></span></li>";
    }).join("") + "</ol></div>";

  // Program karşılaştırma tablosu
  var satir = function (a, bas) {
    return "<tr>" + a.map(function (x, i) {
      return (bas ? '<th style="background:#1B2440;color:#fff;font-family:Fredoka;font-weight:600;font-size:31px;padding:20px 22px;text-align:left">' : '<td style="background:#fff;font-size:27px;padding:20px 22px;border-top:3px solid #F1F6F9' + (i === 0 ? ';font-family:Fredoka;font-weight:600;font-size:30px;color:#1B2440' : ";color:#4A5570") + '">') + x + (bas ? "</th>" : "</td>");
    }).join("") + "</tr>";
  };
  var tablo = '<table style="width:100%;border-collapse:collapse;border-radius:18px;overflow:hidden">' +
    satir(["Program", "Neler yapılır?", "İnternet", "Ücret", "Nerede?"], true) +
    satir(["LibreOffice Writer", "Biçim, tablo, resim, PDF", "Gerekmez", "Ücretsiz", "Pardus'ta hazır, Windows"]) +
    satir(['<img class="logo-satir" src="logolar/word.png" alt="">Microsoft Word', "Biçim, tablo, resim, PDF", "Gerekmez", "Ücretli", "Windows ve Mac"]) +
    satir(['<img class="logo-satir" src="logolar/google-docs.png" alt="">Google Dokümanlar', "Birlikte yazma", "Gerekir", "Ücretsiz, hesap ister", "Tarayıcıda"]) +
    satir(["Metin düzenleyici", "Yalnızca düz yazı", "Gerekmez", "Ücretsiz", "Not Defteri, Metin Düzenleyici"]) +
    "</table>";

  window.DESTE = { id: "5-2-4-kelime-islemci", sinif: 5, hafta: 11, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Kelime İşlemci Programlarına Giriş", alt: "Özellikler · Uygun program · Word arayüzü · Değerlendirme", ill: "belge" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Büyüklerimiz mektuplarını nasıl yazıyordu?", adimlar: [
      { ill: "kalem", b: "Kalem ve kâğıt", p: "Hata olunca baştan yaz", renk: "yellow" },
      { ill: "daktilo", b: "Daktilo", p: "Harfler kâğıda basılır", renk: "teal" },
      { ill: "belge", b: "Kelime işlemci", p: "Yaz, düzelt, kaydet, yazdır", renk: "blue" }
    ], not: "Bugün mektup, dilekçe, ödev, kitap ve gazete gibi yazıları çoğunlukla kelime işlemci programlarıyla hazırlıyoruz." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "belge", b: "Özellikler", p: "Kelime işlemci neler yapar?", renk: "blue" },
      { ill: "ekran", b: "Uygun program", p: "Hangisini seçeriz?", renk: "teal" },
      { ill: "bicim", b: "Arayüz", p: "Word ile ilk belgemiz", renk: "purple" },
      { ill: "terazi", b: "Değerlendirme", p: "Nerede işimize yarar?", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "blue", baslik: "Kelime İşlemci Nedir?", alt: "Temel özelliklerini tanıyalım", ill: "belge" },
    { tip: "yan", ad: "tanim", ust: "Kelime işlemci", baslik: "Kelime işlemci programı nedir?", b: "a", ill: "belge", tanimlar: [
      { t: "<b>Kelime işlemci:</b> Metin yazmamızı ve düzenlememizi sağlayan programdır." },
      { t: "Metnin içine <b>resim, tablo, şekil</b> ve grafik de ekleyebiliriz.", renk: "teal" },
      { t: "Yazdığımızı <b>kaydeder, yazdırır</b> ya da PDF olarak paylaşırız.", renk: "purple" }
    ] },
    { tip: "kartlar", ad: "ozellik", ust: "Temel özellikler", baslik: "Kelime işlemci neler yapar?", b: "a", kolon: 3, kartlar: [
      { ill: "bicim", b: "Biçimlendirme", p: "Yazı tipi, boyutu, rengi", renk: "purple" },
      { ill: "kalem", b: "Düzeltme", p: "Hatalı kelimeyi sil, düzelt", renk: "coral" },
      { ill: "liste", b: "Kopyalama", p: "Metni çoğalt, taşı", renk: "teal" },
      { ill: "resim", b: "Ekleme", p: "Resim, tablo, şekil", renk: "yellow" },
      { ill: "belge", b: "Sayfa düzeni", p: "Kenar boşluğu, yönü", renk: "blue" },
      { ill: "pdf", b: "Dönüştürme", p: "PDF olarak kaydet", renk: "green" }
    ] },
    { site: { eslestir: { ust: "ÖZELLİĞİ BULALIM", text: "Her işi **kelime işlemcinin uygun özelliğiyle** eşleştir.", pairs: [["Başlığı büyük ve kırmızı yapmak", "Biçimlendirme"], ["Yanlış yazılan kelimeyi değiştirmek", "Düzeltme"], ["Ödeve bir resim koymak", "Resim ekleme"], ["Belgeyi değiştirilemez paylaşmak", "PDF olarak kaydetme"]] }, h: "Özelliği bulalım", b: "a" } },
    { tip: "kartlar", ad: "uzanti", ust: "Dosya uzantıları", baslik: "Kelime işlemci dosyalarının uzantıları", b: "a", kolon: 4, kartlar: [
      { ill: "logo:word", b: ".docx", p: "Microsoft Word belgesi", renk: "teal" },
      { ill: "belge", b: ".odt", p: "LibreOffice Writer belgesi", renk: "blue" },
      { ill: "bicim", b: ".rtf", p: "Çoğu programda açılan zengin metin", renk: "purple" },
      { ill: "pdf", b: ".pdf", p: "Değiştirilemez, kolay paylaşılır", renk: "coral" }
    ], not: "Not Defteri gibi programlar .txt uzantılı düz metin kaydeder: kalın yazı, renk ve resim olmaz." },
    { tip: "bolum", ad: "b2", no: 2, renk: "teal", baslik: "Hangi Programı Seçelim?", alt: "Programlar ve seçim ölçütleri", ill: "ekran" },
    { tip: "serbest", ad: "tablo", ust: "Karşılaştıralım", baslik: "Kelime işlemci programları", b: "b", html: tablo },
    { tip: "kartlar", ad: "secim", ust: "Uygun program", baslik: "Programı seçerken kendimize soralım", b: "b", kolon: 3, kartlar: [
      { ill: "hedef", b: "İşime yetiyor mu?", p: "Tablo, resim, PDF gerekiyor mu?", renk: "coral" },
      { ill: "tamam", b: "Kullanımı kolay mı?", p: "Hemen yazmaya başlayabilir miyim?", renk: "green" },
      { ill: "kilit", b: "Güvenli mi?", p: "Dosyam nerede saklanıyor?", renk: "purple" },
      { ill: "dunya", b: "İnternet ister mi?", p: "Okulda, evde çalışır mı?", renk: "blue" },
      { ill: "kumbara", b: "Ücretsiz mi?", p: "Lisans gerektiriyor mu?", renk: "yellow" },
      { ill: "yapayzeka", b: "Yapay zekâ gerekli mi?", p: "Fikir yardımı istiyor muyum?", renk: "teal" }
    ] },
    { tip: "karsi", ad: "yapayzeka", ust: "Yapay zekâ destekli yazı araçları", baslik: "Yapay zekâ yazmama yardım edebilir mi?",
      sol: { renk: "purple", ill: "yapayzeka", b: "Yardım eder", maddeler: ["Fikir ve başlık önerir", "Yazım hatalarını gösterir", "Metni kısaltabilir"] },
      sag: { renk: "coral", ill: "kilit", b: "Dikkat et", maddeler: ["Yanlış bilgi verebilir", "Ödevi senin yerine yazmamalı", "Başkasının yazısını kopyalama"] },
      not: "Yapay zekâ araçlarının çoğu internet ve hesap ister; çoğu 13 yaşından küçüklere uygun değildir. Okulda yalnızca öğretmeninle kullan." },
    { tip: "kartlar", ad: "kullanim", ust: "Değerlendirme", baslik: "Kelime işlemci nerede işimize yarar?", b: "ç", kolon: 3, kartlar: [
      { ill: "egitim", b: "Ödev, proje", p: "Kapaklı, düzenli ödev", renk: "blue" },
      { ill: "mektup", b: "Mektup, dilekçe", p: "Resmî ve kişisel yazılar", renk: "coral" },
      { ill: "davetiye", b: "Davetiye, afiş", p: "Doğum günü, okul şenliği", renk: "purple" },
      { ill: "kitaplik", b: "Gazete, dergi", p: "Okul gazetesi, broşür", renk: "yellow" },
      { ill: "liste", b: "Not, liste", p: "Telefon, adres, alışveriş", renk: "teal" },
      { ill: "kalem", b: "Günlük, hikâye", p: "Kendi yazılarım", renk: "green" }
    ] },
    { tip: "kartlar", ad: "telif", ust: "Metin hazırlarken", baslik: "Başkasının emeğine saygı", kolon: 3, kartlar: [
      { ill: "kitaplik", b: "Kaynak belirt", p: "Alıntı ve görselin nereden geldiğini yaz", renk: "teal" },
      { ill: "tamam", b: "Açık lisans seç", p: "Kullanımına izin verilen içerikleri kullan", renk: "green" },
      { ill: "kilit", b: "Telife dikkat", p: "Başkasının yazısını kendi yazın gibi gösterme", renk: "coral" }
    ] },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Resim çizmek", "Metin yazıp biçimlendirmek", "Video kurgulamak", "Hesap tablosu hazırlamak"], ok: 1, why: "Kelime işlemci programları metin yazmak ve biçimlendirmek için kullanılır." }, h: "Kelime işlemci programı en çok hangi iş için kullanılır?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Google Dokümanlar", "Yapay zekâ yazı aracı", "Microsoft Word", "Hiçbiri"], ok: 2, why: "Word bilgisayara kuruludur, internetsiz çalışır; tablo, resim ve PDF işlerini yapar." }, h: "Okulda internet yok, bilgisayarlarda Word kurulu. Ödevi hangi programla yazarız?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Microsoft Word", "Google Dokümanlar", "İkisi de çalışmaz", "İkisi de aynı"], ok: 0, why: "Word bilgisayara kuruludur, internetsiz çalışır; Google Dokümanlar internet ister." }, h: "Okulda internet kesildi. Hangisiyle yazmaya devam edebilirsin?", b: "b" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Hatalı kelimeyi silip düzeltebilmek", "Her seferinde baştan yazmak", "Yazıyı yalnızca bir kez yazdırabilmek", "Resim ekleyememek"], ok: 0, why: "Kelime işlemcide hatayı düzeltir, metni kopyalarız; baştan yazmak gerekmez. Bu zaman kazandırır." }, h: "Kelime işlemci, kâğıt kaleme göre neden daha verimlidir?", b: "ç" } },
    { tip: "oz", ad: "oz", maddeler: ["Kelime işlemci programlarının temel özelliklerini sayabilirim.", "İşime ve okuluma uygun kelime işlemci programını seçebilirim.", "Word ile Google Dokümanlar'ı karşılaştırabilirim.", "Kelime işlemcinin nerelerde işime yaradığını açıklayabilirim."] },
    { tip: "karsi", ad: "word-docs", ust: "Karşılaştıralım", baslik: "Microsoft Word ve Google Dokümanlar", b: "b",
      sol: { renk: "blue", ill: "logo:word", b: "Microsoft Word", maddeler: ["İnternetsiz çalışır", "Ücretli: lisans gerekir", "Bilgisayara kurulur, dosya bilgisayarda", "Kaydetmeyi sen yaparsın: Ctrl + S"] },
      sag: { renk: "green", ill: "logo:google-docs", b: "Google Dokümanlar", maddeler: ["İnternet gerekir", "Ücretsiz: Google hesabı gerekir", "Tarayıcıda açılır, dosya internette", "Kendiliğinden kaydeder, birlikte yazılır"] } },
    { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Uygulama: Word", alt: "Arayüzü tanıyalım, ilk belgemizi hazırlayalım", ill: "logo:word" },
    { tip: "serbest", ad: "arayuz", ust: "Arayüz", baslik: "Microsoft Word ekranı", b: "c", html: arayuz, not: "Pardus'taki LibreOffice Writer'ın ekranı da buna benzer: menüler üstte, yazma alanı ortada.", altEk: "Ekranda Word'de davetiye.docx dosyası açık. Sayfada Doğum Günü Davetiyesi başlığı ve Sevgili arkadaşım, Cumartesi saat 14.00'te doğum günü partime seni de bekliyorum yazısı var. Etiketler: 1 Sekmeler: Dosya, Giriş, Ekle, Resim. 2 Hızlı erişim: kaydet, geri al, yinele. 3 Giriş sekmesi: yazı tipi, boyut, kalın, italik, altı çizili, renk. 4 Cetvel: kenar boşlukları. 5 Yazma alanı: metni yazdığımız sayfa. 6 Durum çubuğu: sayfa ve kelime sayısı" },
    { tip: "akis", ad: "adimlar", ust: "Uygulama", baslik: "İlk belgemiz: Davetiye", b: "c", adimlar: [
      { ill: "logo:word", b: "Aç", p: "Microsoft Word", renk: "blue" },
      { ill: "kalem", b: "Yaz", p: "Başlık ve iki cümle", renk: "teal" },
      { ill: "bicim", b: "Biçimlendir", p: "Boyut, renk, kalın", renk: "purple" },
      { ill: "belge", b: "Kaydet", p: "davetiye.docx", renk: "yellow" },
      { ill: "pdf", b: "PDF yap", p: "Farklı Kaydet → PDF", renk: "coral" }
    ], not: "Kısayollar: Ctrl + S kaydeder, Ctrl + Z son yaptığını geri alır." },
  ] };
})();
