/* 5. sınıf 8. hafta · BTY.5.1.6 Dosya ve klasör yönetimi ile ilgili temel işlemlerle çalışabilme (a, b, c)
   İçerik öğretmenin "8" sunumundan (dosya, dosya yapısı, uzantılar, klasör, oluşturma, taşıma-kopyalama, silme, arama, sıkıştırma) alındı.
   Düzen: konu anlatımı → değerlendirme → Windows ve Pardus karşılaştırması → uygulama (sitedeki sanal masaüstü etkinliği). */
(function () {
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C"];
  // Dosya adının parçaları
  var parca = function (t, renk, n) { return '<span style="position:relative;display:inline-block;padding:18px 26px;border-radius:18px;background:#fff;border:5px solid ' + renk + ';color:' + renk + '">' + t + '<i style="position:absolute;left:50%;top:-30px;transform:translateX(-50%);width:46px;height:46px;border-radius:50%;background:' + renk + ';color:#fff;font-style:normal;font-size:26px;display:flex;align-items:center;justify-content:center">' + n + "</i></span>"; };
  var yapi = '<div style="display:flex;flex-direction:column;gap:40px;align-items:center">' +
    '<div style="font-family:JetBrains Mono,monospace;font-weight:700;font-size:76px;display:flex;gap:14px;align-items:center;margin-top:20px">' + parca("tatil_resmi", REN[0], 1) + parca(".", REN[1], 2) + parca("jpg", REN[2], 3) + "</div>" +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px;width:100%">' + [["Dosya adı", "Kaydederken verdiğimiz isim"], ["Nokta", "Adı ve uzantıyı ayırır"], ["Uzantı", "Dosyanın türünü gösterir"]].map(function (a, i) {
      return '<div style="background:#fff;border-radius:20px;padding:20px 24px;border-left:10px solid ' + REN[i] + '"><b style="font-family:Fredoka;font-weight:600;font-size:32px;color:' + REN[i] + '">' + (i + 1) + ". " + a[0] + '</b><div style="font-size:25px;color:#4A5570;margin-top:4px">' + a[1] + "</div></div>";
    }).join("") + "</div></div>";

  // Klasör ağacı
  var klasor = function (ad, renk) { return '<span style="display:inline-flex;align-items:center;gap:12px"><i style="display:inline-block;width:56px;height:42px;background:' + renk + ';border-radius:4px 10px 6px 6px;position:relative"></i><b style="font-family:Fredoka;font-weight:600;font-size:38px">' + ad + "</b></span>"; };
  var dosya = function (ad) { return '<span style="display:inline-flex;align-items:center;gap:12px;font-size:26px;color:#4A5570"><i style="display:inline-block;width:28px;height:36px;background:#fff;border:3px solid #8A94A6;border-radius:3px"></i><span class="mono" style="font-size:30px">' + ad + "</span></span>"; };
  var satir = function (ic, girinti) { return '<div style="padding-left:' + girinti * 56 + 'px;display:flex;align-items:center;gap:10px">' + (girinti ? '<span style="color:#8A94A6;font-size:26px">└</span>' : "") + ic + "</div>"; };
  var agac = '<div style="display:flex;gap:50px;align-items:center">' +
    '<div style="flex:1;display:flex;flex-direction:column;gap:22px">' +
      '<div class="tanim"><b>Klasör:</b> Ortak özelliği olan dosyaları bir arada tuttuğumuz yerdir. Bir rafa benzer.</div>' +
      '<div class="tanim teal">Klasörün içinde başka klasörler olabilir. Bunlara <b>alt klasör</b> denir.</div>' +
    "</div>" +
    '<div style="width:600px;flex:none;background:#fff;border-radius:24px;padding:36px 40px;display:flex;flex-direction:column;gap:20px">' +
      satir(klasor("5A_Ayse", "#E5A100"), 0) +
      satir(klasor("Resimler", "#0E7C7C"), 1) + satir(dosya("tatil.jpg"), 2) +
      satir(klasor("Yazilar", "#6448D1"), 1) + satir(dosya("odev.docx"), 2) + satir(dosya("siir.txt"), 2) +
    "</div></div>";

  // Arama tablosu
  var tsat = function (a, bas) {
    return "<tr>" + a.map(function (x, i) {
      return (bas ? '<th style="background:#1B2440;color:#fff;font-family:Fredoka;font-weight:600;font-size:30px;padding:16px 22px;text-align:left">' : '<td style="background:#fff;font-size:27px;padding:16px 22px;border-top:3px solid #F1F6F9;color:#4A5570' + (i === 0 ? ';font-family:JetBrains Mono,monospace;font-weight:700;color:#1B2440' : "") + '">') + x + (bas ? "</th>" : "</td>");
    }).join("") + "</tr>";
  };
  var arama = '<table style="width:100%;border-collapse:collapse;border-radius:18px;overflow:hidden">' +
    tsat(["Arama kutusuna yazılan", "Ne bulur?"], true) +
    tsat(["odev", "Adında “odev” geçen dosya ve klasörler"]) +
    tsat(["*.docx", "Uzantısı .docx olan bütün dosyalar"]) +
    tsat(["Bil*.docx", "Adı “Bil” ile başlayan .docx dosyaları"]) +
    tsat(["?ayar.txt", "Başında tek harf olan: hayar.txt, sayar.txt…"]) +
    "</table>";

  // Windows ve Pardus karşılaştırma tablosu
  var ksat = function (a, bas) {
    return "<tr>" + a.map(function (x, i) {
      return (bas ? '<th style="background:' + (i === 1 ? "#2F6FD6" : i === 2 ? "#D94A2B" : "#1B2440") + ';color:#fff;font-family:Fredoka;font-weight:600;font-size:30px;padding:16px 22px;text-align:left">' : '<td style="background:#fff;font-size:25px;padding:15px 22px;border-top:3px solid #F1F6F9;color:#4A5570' + (i === 0 ? ';font-family:Fredoka;font-weight:600;font-size:28px;color:#1B2440' : "") + '">') + x + (bas ? "</th>" : "</td>");
    }).join("") + "</tr>";
  };
  var wp = '<table style="width:100%;border-collapse:collapse;border-radius:18px;overflow:hidden">' +
    ksat(["İşlem", "Windows", "Pardus"], true) +
    ksat(["Yeni klasör", "Sağ tık → Yeni → Klasör", "Sağ tık → Klasör Oluştur…"]) +
    ksat(["Yeniden adlandır", "F2 ya da sağ tık → Yeniden adlandır", "F2 ya da sağ tık → Yeniden Adlandır…"]) +
    ksat(["Sıkıştır", "Sağ tık → ZIP dosyasına sıkıştır", "Sağ tık → Sıkıştır…"]) +
    ksat(["Silinenler", "Geri Dönüşüm Kutusu", "Çöp"]) +
    ksat(["Kes, kopyala, yapıştır", "Ctrl + X, Ctrl + C, Ctrl + V", "Ctrl + X, Ctrl + C, Ctrl + V"]) +
    "</table>";

  window.DESTE = { id: "5-1-6-dosya-klasor", sinif: 5, hafta: 8, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Dosya ve Klasör Yönetimi", alt: "Dosya · Klasör · Temel işlemler · Sıkıştırma", ill: "kitaplik" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Masaüstü dosyalarla doldu. Aradığın belgeyi nasıl bulursun?", adimlar: [
      { ill: "eskipc", b: "Karışık masaüstü", p: "Yüzlerce dosya üst üste", renk: "coral" },
      { ill: "kitaplik", b: "Klasörlere ayır", p: "Resimler, yazılar, sesler", renk: "yellow" },
      { ill: "buyutec", b: "Hemen bul", p: "Aradığın yerde durur", renk: "green" }
    ], not: "Kütüphanede raflar olmasaydı aradığın kitabı bulamazdın. Bilgisayarda raflarımız klasörlerdir." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "belge", b: "Dosya", p: "Dosya adı ve uzantısı", renk: "blue" },
      { ill: "kitaplik", b: "Klasör", p: "Ana klasör, alt klasör", renk: "yellow" },
      { ill: "liste", b: "Temel işlemler", p: "Oluştur, taşı, kopyala, sil, ara", renk: "teal" },
      { ill: "kumbara", b: "Sıkıştırma", p: "Daha az yer, hızlı gönderme", renk: "purple" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "blue", baslik: "Dosya ve Klasör", alt: "Bilgilerimizi nasıl saklarız?", ill: "belge" },
    { tip: "yan", ad: "dosya", ust: "Dosya", baslik: "Dosya nedir?", b: "a", ill: "belge", tanimlar: [
      { t: "<b>Dosya:</b> Bilgisayara kaydettiğimiz her bilgidir." },
      { t: "Bir dosyanın içinde <b>yazı, resim, ses ya da video</b> olabilir.", renk: "teal" },
      { t: "Her dosyanın bir <b>adı</b> ve bir <b>uzantısı</b> vardır.", renk: "purple" }
    ] },
    { tip: "serbest", ad: "yapi", ust: "Dosya yapısı", baslik: "Bir dosya adının parçaları", b: "a", html: yapi, not: "Dosya ve klasör adlarında şu işaretler kullanılamaz:  ? * / \\ | \" : < >", altEk: "Örnek dosya adı: tatil_resmi.jpg. 1 dosya adı: tatil_resmi. 2 nokta. 3 uzantı: jpg" },
    { tip: "kartlar", ad: "uzantilar", ust: "Dosya uzantıları", baslik: "Uzantı dosyanın türünü söyler", b: "a", kolon: 3, kartlar: [
      { ill: "nota", b: "Ses", p: ".mp3  .wav", renk: "purple" },
      { ill: "resim", b: "Resim", p: ".jpg  .png  .gif", renk: "teal" },
      { ill: "film", b: "Video", p: ".mp4  .avi  .mov", renk: "coral" },
      { ill: "belge", b: "Yazı ve belge", p: ".docx  .odt  .pdf  .txt", renk: "blue" },
      { ill: "tablo", b: "Sunum ve tablo", p: ".pptx  .xlsx", renk: "green" },
      { ill: "kumbara", b: "Diğer", p: ".zip, .rar (sıkıştırılmış)  .exe (program)", renk: "yellow" }
    ] },
    { tip: "serbest", ad: "klasor", ust: "Klasör", baslik: "Klasör nedir?", b: "a", html: agac, altEk: "Örnek klasör ağacı: 5A_Ayse ana klasörünün içinde Resimler ve Yazilar alt klasörleri var. Resimler'de tatil.jpg, Yazilar'da odev.docx ve siir.txt dosyaları duruyor" },
    { site: { eslestir: { ust: "UZANTIYI TANI", text: "Her uzantıyı **dosya türüyle** eşleştir.", pairs: [[".mp3", "Ses dosyası"], [".jpg", "Resim dosyası"], [".mp4", "Video dosyası"], [".docx", "Word belgesi"], [".zip", "Sıkıştırılmış dosya"]] }, h: "Uzantıyı tanı", b: "a" } },
    { tip: "bolum", ad: "b2", no: 2, renk: "teal", baslik: "Temel İşlemler", alt: "Oluştur, taşı, kopyala, sil, ara", ill: "liste" },
    { tip: "kartlar", ad: "islemler", ust: "Temel işlemler", baslik: "Dosya ve klasörlerle neler yaparız?", b: "a", kolon: 3, kartlar: [
      { ill: "kitaplik", b: "Oluştur", p: "Sağ tık → Yeni → Klasör", renk: "yellow" },
      { ill: "kalem", b: "Yeniden adlandır", p: "Seç ve F2'ye bas", renk: "purple" },
      { ill: "liste", b: "Kopyala", p: "Ctrl + C", renk: "teal" },
      { ill: "makas", b: "Kes (taşı)", p: "Ctrl + X", renk: "coral" },
      { ill: "tamam", b: "Yapıştır", p: "Ctrl + V", renk: "green" },
      { ill: "yanlis", b: "Sil", p: "Seç ve Delete'e bas", renk: "blue" }
    ] },
    { tip: "karsi", ad: "tasi-kopyala", ust: "Taşıma ve kopyalama", baslik: "Taşımak mı, kopyalamak mı?", b: "b",
      sol: { renk: "coral", ill: "makas", b: "Taşıma", p: "Kes → Yapıştır (Ctrl + X → Ctrl + V)", maddeler: ["Dosya eski yerinden gider", "Yeni yerinde tek bir tane olur"] },
      sag: { renk: "teal", ill: "liste", b: "Kopyalama", p: "Kopyala → Yapıştır (Ctrl + C → Ctrl + V)", maddeler: ["Aslı yerinde kalır", "Yeni yerde bir eşi daha olur"] } },
    { tip: "kartlar", ad: "silme", ust: "Silme", baslik: "Bir dosyayı silmenin üç yolu", b: "b", kolon: 3, kartlar: [
      { ill: "yanlis", b: "Sürükle", p: "Geri Dönüşüm Kutusu'nun üstüne bırak", renk: "coral" },
      { ill: "liste", b: "Sağ tık", p: "Açılan menüden Sil'i seç", renk: "purple" },
      { ill: "tamam", b: "Delete", p: "Dosyayı seç, Delete tuşuna bas", renk: "blue" }
    ], not: "Yanlışlıkla mı sildin? Hemen Ctrl + Z ile geri al ya da Geri Dönüşüm Kutusu'ndan geri yükle." },
    { tip: "kartlar", ad: "duzen", ust: "Düzenli olmak", baslik: "Dosyalarımızı nasıl düzenli tutarız?", b: "b", kolon: 3, kartlar: [
      { ill: "kitaplik", b: "Gruplandır", p: "Benzer dosyalar aynı klasöre", renk: "yellow" },
      { ill: "kalem", b: "İyi adlandır", p: "Adında konu ya da tarih olsun", renk: "purple" },
      { ill: "sirala", b: "Sırala", p: "Ada, türe ya da tarihe göre", renk: "teal" }
    ] },
    { tip: "serbest", ad: "arama", ust: "Arama", baslik: "Kaybolan dosyayı arayarak bul", b: "b", html: arama, not: "Arama kutusu klasör penceresinin üstünde, büyüteç simgesinin yanındadır. * birçok harfin, ? tek bir harfin yerini tutar." },
    { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Sıkıştırma", alt: "Daha az yer, daha hızlı gönderme", ill: "kumbara" },
    { tip: "akis", ad: "cop", ust: "Düşünelim", baslik: "Çöp poşetine daha çok kâğıt nasıl sığdırırız?", b: "c", adimlar: [
      { ill: "kitaplik", b: "Kâğıtlar", p: "Dosyalar gibi", renk: "yellow" },
      { ill: "boyut", b: "Bastır, küçült", p: "Sıkıştırma gibi", renk: "purple" },
      { ill: "tamam", b: "Daha çok sığar", p: "Depolama alanı gibi", renk: "green" }
    ], not: "Diskler, flaş bellekler ve bulut gibi depolama alanlarının da bir sınırı vardır. Sıkıştırma dosyaları küçültür." },
    { tip: "kartlar", ad: "sikistirma", ust: "Sıkıştırma", baslik: "Dosyaları neden sıkıştırırız?", b: "c", kolon: 3, kartlar: [
      { ill: "kumbara", b: "Yer kazanırız", p: "Dosyalar daha az yer kaplar", renk: "green" },
      { ill: "mektup", b: "Hızlı göndeririz", p: "Tek paket, daha küçük boyut", renk: "blue" },
      { ill: "kitaplik", b: "Çok dosya saklarız", p: "Eski dosyaları arşivleriz", renk: "purple" }
    ], not: "Sıkıştırılmış dosyaların uzantısı .zip ya da .rar olur. Açmak için: sağ tık → Buraya Çıkart (Windows'ta: Tümünü ayıkla)." },
    { tip: "karsi", ad: "ne-zaman", ust: "Verimlilik", baslik: "Ne zaman sıkıştırmalıyız?", b: "c",
      sol: { renk: "green", ill: "tamam", b: "Sıkıştır", maddeler: ["Çok dosyayı birlikte göndereceksen", "Bilgisayarda yer azaldıysa", "Eski dosyaları saklayacaksan"] },
      sag: { renk: "coral", ill: "yanlis", b: "Gerek yok", maddeler: ["Her gün kullandığın dosyada", ".jpg, .mp4 gibi zaten sıkışık dosyalarda", "Tek, küçük bir dosyada"] },
      not: "Yazı dosyaları (.txt) çok küçülür; fotoğraf ve videolar pek küçülmez." },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["odev", "Nokta", "docx", "Klasör"], ok: 2, why: "Noktadan sonra gelen kısım uzantıdır; dosyanın türünü gösterir." }, h: "odev.docx dosyasında uzantı hangisidir?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Ctrl + C, sonra Ctrl + V", "Ctrl + X, sonra Ctrl + V", "Delete", "F2"], ok: 1, why: "Taşımak için önce keseriz (Ctrl + X), sonra yeni yere yapıştırırız (Ctrl + V)." }, h: "Bir dosyayı başka bir klasöre taşımak için hangisini kullanırız?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Geri Dönüşüm Kutusu'ndan geri yüklerim", "Bilgisayarı kapatırım", "Yeni bir klasör açarım", "Hiçbir şey yapamam"], ok: 0, why: "Silinen dosyalar önce Geri Dönüşüm Kutusu'na gider; oradan geri yüklenebilir." }, h: "Yanlışlıkla bir dosya sildin. Ne yaparsın?", b: "b" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Her gün açtığın tek bir dosyayı", "Öğretmenine göndereceğin 20 fotoğraflık klasörü", "Masaüstündeki bir kısayolu", "Hiçbir dosyayı"], ok: 1, why: "Çok sayıda dosyayı tek pakette ve daha küçük göndermek için sıkıştırmak verimlidir." }, h: "Hangisini sıkıştırmak daha verimli olur?", b: "c" } },
    { tip: "oz", ad: "oz", maddeler: ["Dosya adı ile uzantıyı ayırt edebilirim.", "Klasör oluşturup dosyaları taşıyabilir, kopyalayabilirim.", "Sildiğim dosyayı geri getirebilirim.", "Ne zaman sıkıştırmanın işe yarayacağını açıklayabilirim."] },
    { tip: "serbest", ad: "windows-pardus", ust: "Karşılaştıralım", baslik: "Windows ve Pardus'ta aynı işler", html: wp, not: "İki işletim sisteminde de işler aynıdır; yalnızca menülerin adları biraz farklıdır." },
    { tip: "bolum", ad: "b4", no: 4, renk: "coral", baslik: "Uygulama: Bilgisayarımı Düzenliyorum", alt: "Etkinlik bölümündeki sanal masaüstünde dene", ill: "eskipc" },
    { tip: "akis", ad: "uygulama", ust: "Uygulama", baslik: "Görevlerin", adimlar: [
      { ill: "kitaplik", b: "Klasörünü aç", p: "Adı: 5A_Adın", renk: "yellow" },
      { ill: "liste", b: "Alt klasörler", p: "Resimler, Yazilar", renk: "teal" },
      { ill: "makas", b: "Taşı", p: "Dosyaları yerine koy", renk: "coral" },
      { ill: "kalem", b: "Adlandır", p: "F2 ile düzelt", renk: "purple" },
      { ill: "kumbara", b: "Sıkıştır", p: ".zip yap", renk: "green" }
    ], not: "Önce sitedeki sanal masaüstünde dene, sonra aynı adımları gerçek bilgisayarda yap." }
  ] };
})();
