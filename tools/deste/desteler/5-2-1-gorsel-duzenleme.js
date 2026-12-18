/* 5. sınıf 9. hafta · BTY.5.2.1 Görsel düzenleme programlarından yararlanabilme (a, b, c, ç)
   İçerik öğretmenin "TYMM-5.SINIF-7.HAFTA" sunumundan (piksel, 2B/3B, programlar, seçim tablosu, Paint) alındı, bu destenin düzenine getirildi. */
(function () {
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C", "#2F6FD6", "#C98A00"];
  var top = function (n, stil) { return '<span style="position:absolute;' + stil + ';width:46px;height:46px;border-radius:50%;background:' + REN[n - 1] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #fff;z-index:2">' + n + "</span>"; };
  var liste = function (a) {
    return '<ol style="list-style:none;display:flex;flex-direction:column;gap:14px;flex:1">' + a.map(function (x, i) {
      return '<li style="display:flex;gap:18px;align-items:center;background:#fff;border-radius:18px;padding:14px 20px"><span style="width:46px;height:46px;border-radius:50%;background:' + REN[i] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span><b style="font-family:Fredoka;font-weight:600;font-size:28px;display:block">' + x[0] + '</b><span style="font-size:22px;color:#4A5570">' + x[1] + "</span></span></li>";
    }).join("") + "</ol>";
  };

  // Piksel slaytı: aynı kalp, az piksel ve çok piksel
  var kalp = function (m, boy) {
    var n = m[0].length, h = "";
    m.forEach(function (row) { row.split("").forEach(function (v) { h += '<i style="display:block;background:' + (v === "1" ? "#D94A2B" : v === "2" ? "#F28B6F" : "#fff") + '"></i>'; }); });
    return '<div style="width:' + boy + 'px;height:' + boy * m.length / n + 'px;display:grid;grid-template-columns:repeat(' + n + ',1fr);gap:' + (n > 10 ? 1 : 3) + 'px;background:#C9D1DC;border:3px solid #C9D1DC">' + h + "</div>";
  };
  var az = ["01100110", "11111111", "11111111", "11111111", "01111110", "00111100", "00011000", "00000000"];
  var cok = ["0000000000000000", "0011100000111000", "0111110001111100", "1121111011111110", "1211111111111110", "1111111111111110", "1111111111111110", "0111111111111100", "0011111111111000", "0001111111110000", "0000111111100000", "0000011111000000", "0000001110000000", "0000000100000000", "0000000000000000", "0000000000000000"];
  var pikselHtml = '<div style="display:flex;gap:50px;align-items:center">' +
    '<div style="flex:1;display:flex;flex-direction:column;gap:22px">' +
      '<div class="tanim"><b>Piksel:</b> Dijital resimleri oluşturan çok küçük karelerdir. Her pikselin bir rengi vardır.</div>' +
      '<div class="tanim teal">Bir fotoğrafta <b>milyonlarca piksel</b> bulunur. Resmi çok büyütünce kareleri görürüz.</div>' +
    "</div>" +
    '<div style="display:flex;gap:34px;align-items:flex-end">' +
      '<div style="text-align:center">' + kalp(az, 250) + '<div style="font-size:24px;font-weight:800;margin-top:14px;color:#4A5570">Az piksel: köşeli</div></div>' +
      '<div style="text-align:center">' + kalp(cok, 250) + '<div style="font-size:24px;font-weight:800;margin-top:14px;color:#4A5570">Çok piksel: daha düzgün</div></div>' +
    "</div></div>";

  // Program karşılaştırma tablosu
  var satir = function (a, bas) {
    return "<tr>" + a.map(function (x, i) {
      return (bas ? '<th style="background:#1B2440;color:#fff;font-family:Fredoka;font-weight:600;font-size:28px;padding:16px 20px;text-align:left">' : '<td style="background:#fff;font-size:25px;padding:15px 20px;border-top:3px solid #F1F6F9' + (i === 0 ? ';font-family:Fredoka;font-weight:600;font-size:28px;color:#1B2440' : ";color:#4A5570") + '">') + x + (bas ? "</th>" : "</td>");
    }).join("") + "</tr>";
  };
  var tablo = '<table style="width:100%;border-collapse:collapse;border-radius:18px;overflow:hidden">' +
    satir(["Program", "Nerede çalışır?", "Ücret", "Kolaylık", "Ne için?"], true) +
    satir(['<img class="logo-satir" src="logolar/paint.png" alt="">Paint', "Windows'ta hazır gelir", "Ücretsiz", "Çok kolay", "Basit çizim, boyama"]) +
    satir(["Pinta", "Pardus (Yazılım Merkezi)", "Ücretsiz", "Kolay", "Paint'e benzer çizim"]) +
    satir(["LibreOffice Draw", "Pardus'ta hazır, Windows", "Ücretsiz", "Orta", "Afiş, şema, şekil"]) +
    satir(["GIMP", "Pardus ve Windows", "Ücretsiz", "Orta", "Fotoğraf düzenleme"]) +
    satir(["Canva, Photopea", "Tarayıcıda, internetle", "Çoğu ücretsiz", "Kolay / orta", "Afiş, fotoğraf"]) +
    satir(["Photoshop", "Windows ve Mac", "Ücretli", "Zor", "Profesyonel tasarım"]) +
    "</table>";

  // Paint arayüzü: numaralı etiketlerle sade bir resim programı çizimi
  var arac = function (s) { return '<span style="width:40px;height:40px;border-radius:8px;background:#fff;border:2px solid #C9D1DC;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;color:#1B2440">' + s + "</span>"; };
  var renkler = ["#1B2440", "#D94A2B", "#FFC23D", "#2F7F45", "#2F6FD6", "#6448D1", "#FFFFFF", "#8A94A6"];
  var arayuz = '<div style="display:flex;gap:46px;align-items:center">' +
    '<div style="position:relative;width:860px;flex:none">' +
      '<div style="border:2px solid #C9D1DC;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 10px 30px rgba(27,36,64,.08)">' +
        '<div style="background:#2B3445;color:#fff;font-weight:700;font-size:21px;padding:10px 22px">İlk Görsel Çalışmam.png - Paint</div>' +
        '<div style="display:flex;gap:26px;padding:8px 22px;font-size:20px;font-weight:700;color:#1B2440;background:#F4F6F9">' + ["Dosya", "Düzen", "Görünüm", "Resim"].map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>" +
        '<div style="display:flex;gap:26px;align-items:center;padding:12px 22px;background:#F4F6F9;border-bottom:1px solid #DDE2EA">' +
          '<div style="display:flex;gap:8px">' + arac("✎") + arac("A") + arac("▧") + arac("⌫") + "</div>" +
          '<div style="display:flex;gap:8px">' + arac("○") + arac("□") + arac("△") + arac("╱") + "</div>" +
          '<div style="display:grid;grid-template-columns:repeat(4,30px);gap:6px">' + renkler.map(function (c) { return '<i style="display:block;width:30px;height:30px;border-radius:6px;background:' + c + ';border:2px solid #C9D1DC"></i>'; }).join("") + "</div>" +
        "</div>" +
        '<div style="background:#DDE3EC;padding:22px;height:330px"><div style="background:#fff;height:100%;position:relative;overflow:hidden">' +
          '<div style="position:absolute;left:60px;top:40px;width:110px;height:110px;border-radius:50%;background:#FFC23D"></div>' +
          '<div style="position:absolute;left:0;right:0;bottom:0;height:90px;background:#2F7F45"></div>' +
          '<div style="position:absolute;left:330px;top:110px;width:180px;height:120px;background:#D94A2B"></div>' +
          '<div style="position:absolute;left:310px;top:30px;width:0;height:0;border-left:110px solid transparent;border-right:110px solid transparent;border-bottom:80px solid #1B2440"></div>' +
          '<div style="position:absolute;left:560px;top:40px;font-family:Fredoka;font-size:34px;font-weight:600;color:#6448D1">Okulum</div>' +
        "</div></div>" +
      "</div>" +
      top(1, "left:-23px;top:44px") + top(2, "left:92px;top:146px") + top(3, "left:302px;top:146px") + top(4, "left:500px;top:146px") + top(5, "right:-23px;top:300px") +
    "</div>" +
    liste([["Menü", "Dosya → Kaydet, Aç, Yeni"], ["Araçlar", "Kalem, yazı, doldurma, silgi"], ["Şekiller", "Daire, kare, üçgen, çizgi"], ["Renkler", "Önce rengi seç, sonra çiz"], ["Çizim alanı", "Resmin yapıldığı beyaz alan"]]) +
    "</div>";

  window.DESTE = { id: "5-2-1-gorsel-duzenleme", sinif: 5, hafta: 9, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Görsel Düzenleme Programlarına Giriş", alt: "Görsellerin özellikleri · Programlar · Paint arayüzü · Değerlendirme", ill: "palet" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Sınıf panosuna bir resim hazırlayacağız. Bilgisayar nasıl yardım eder?", adimlar: [
      { ill: "firca", b: "Çiz", p: "Şekil, renk, yazı", renk: "coral" },
      { ill: "kirp", b: "Düzenle", p: "Kırp, döndür, düzelt", renk: "teal" },
      { ill: "resim", b: "Kaydet", p: "Paylaşılabilir resim dosyası", renk: "purple" }
    ], not: "Resim yapmak ve düzenlemek için kullanılan programlara görsel düzenleme programı denir." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "piksel", b: "Görseller", p: "Piksel, 2B, 3B, uzantılar", renk: "coral" },
      { ill: "ekran", b: "Uygun program", p: "Hangi iş için hangi program?", renk: "teal" },
      { ill: "palet", b: "Arayüz", p: "Paint ile ilk resmimiz", renk: "blue" },
      { ill: "terazi", b: "Değerlendirme", p: "Program işimize yaradı mı?", renk: "purple" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "coral", baslik: "Görseller", alt: "Dijital resimlerin özelliklerini tanıyalım", ill: "resim" },
    { tip: "serbest", ad: "piksel", ust: "Görselin yapısı", baslik: "Piksel nedir?", b: "a", html: pikselHtml, altEk: "Yanda aynı kalp iki kez çizilmiş: az pikselle köşeli, çok pikselle daha düzgün görünüyor." },
    { tip: "karsi", ad: "boyut", ust: "Görsel türleri", baslik: "İki boyutlu ve üç boyutlu görseller", b: "a",
      sol: { renk: "blue", ill: "afis", b: "2B (iki boyutlu)", p: "Eni ve boyu vardır, düzdür.", maddeler: ["Logolar", "Afişler", "Çizimler, fotoğraflar"] },
      sag: { renk: "purple", ill: "robot", b: "3B (üç boyutlu)", p: "Eni, boyu ve derinliği vardır.", maddeler: ["Oyun karakterleri", "Mimari çizimler", "Üç boyutlu yazıcı modelleri"] } },
    { tip: "kartlar", ad: "uzanti", ust: "Dosya uzantıları", baslik: "Resim dosyalarının uzantıları", b: "a", kolon: 4, kartlar: [
      { ill: "resim", b: ".jpg", p: "Fotoğraflar için, dosya boyutu küçük", renk: "coral" },
      { ill: "piksel", b: ".png", p: "Net görünür, arka planı saydam olabilir", renk: "teal" },
      { ill: "film", b: ".gif", p: "Basit hareketli resimler", renk: "yellow" },
      { ill: "boyut", b: ".svg", p: "Vektörel: büyütünce bozulmaz", renk: "purple" }
    ], not: "Logolar gibi vektörel çizimler .svg, .ai ya da .eps uzantılı olabilir. Bunlar piksel yerine çizgilerle saklanır." },
    { site: { eslestir: { ust: "EŞLEŞTİRELİM", text: "Her kavramı **doğru açıklamayla** eşleştir.", pairs: [["Piksel", "Resmin küçük karesi"], [".gif", "Hareketli resim"], ["3B görsel", "Derinliği olan görsel"], [".jpg", "Fotoğraf dosyası"]] }, h: "Görselleri tanıyalım", b: "a" } },
    { tip: "bolum", ad: "b2", no: 2, renk: "teal", baslik: "Görsel Düzenleme Programları", alt: "Neler yapar, hangisini seçeriz?", ill: "palet" },
    { tip: "kartlar", ad: "neler", ust: "Görsel düzenleme programları", baslik: "Bu programlarla neler yapabiliriz?", kolon: 3, kartlar: [
      { ill: "kirp", b: "Kırpma", p: "Resmin istenmeyen kenarını kes", renk: "coral" },
      { ill: "palet", b: "Renk düzeltme", p: "Karanlık fotoğrafı aydınlat", renk: "yellow" },
      { ill: "firca", b: "Onarma", p: "Eski, çizik resimleri düzelt", renk: "teal" },
      { ill: "kalem", b: "Serbest çizim", p: "Kendi resmini çiz", renk: "purple" },
      { ill: "afis", b: "Afiş, broşür", p: "Davetiye, dergi kapağı", renk: "blue" },
      { ill: "dondur", b: "Dönüştürme", p: ".png dosyasını .jpg yap", renk: "green" }
    ] },
    { tip: "kartlar", ad: "yollar", ust: "Görsel oluşturmak", baslik: "Bilgisayarla görsel oluşturmanın yolları", kolon: 3, kartlar: [
      { ill: "tablet", b: "Çizim tableti", p: "Kalemle ekrana çizer gibi çizeriz", renk: "teal" },
      { ill: "ekran", b: "Bilgisayar programları", p: "Paint, Pinta, GIMP, LibreOffice Draw", renk: "blue" },
      { ill: "yapayzeka", b: "Yapay zekâ araçları", p: "Yazdığımız tarife göre resim üretir", renk: "purple" }
    ], not: "Yapay zekâ araçlarının çoğu internet ve hesap ister; çoğu 13 yaşından küçüklere uygun değildir. Okulda yalnızca öğretmeninle kullan." },
    { tip: "serbest", ad: "tablo", ust: "Karşılaştıralım", baslik: "Hangi program ne işe yarar?", b: "b", html: tablo },
    { tip: "kartlar", ad: "secim", ust: "Uygun program", baslik: "Programı seçerken kendimize soralım", b: "b", kolon: 3, kartlar: [
      { ill: "hedef", b: "İşime uygun mu?", p: "Çizim mi, fotoğraf mı, afiş mi?", renk: "coral" },
      { ill: "ekran", b: "Bilgisayarda var mı?", p: "Pardus'ta, Windows'ta çalışıyor mu?", renk: "teal" },
      { ill: "kumbara", b: "Ücretsiz mi?", p: "Lisans gerektiriyor mu?", renk: "yellow" },
      { ill: "dunya", b: "İnternet ister mi?", p: "Okulda internet olmayabilir", renk: "blue" },
      { ill: "kilit", b: "Güvenli mi?", p: "Hesap, kişisel bilgi istiyor mu?", renk: "purple" },
      { ill: "tamam", b: "Kolay mı?", p: "Hemen kullanabilir miyim?", renk: "green" }
    ] },
    { tip: "karsi", ad: "degerlendir", ust: "Değerlendirme", baslik: "Paint ne zaman yeter, ne zaman başka program gerekir?", b: "ç",
      sol: { renk: "green", ill: "tamam", b: "Paint yeter", maddeler: ["Basit çizim ve boyama", "Kırpma, döndürme", "Hızlıca küçük bir resim"] },
      sag: { renk: "blue", ill: "buyutec", b: "Başka program", maddeler: ["Fotoğrafı ayrıntılı düzeltme: GIMP", "Şema ve afiş: LibreOffice Draw", "Saydam arka planlı logo"] },
      not: "Verimlilik: İşe uygun program seçersek aynı işi daha kısa sürede ve daha güzel bitiririz." },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Dosya", "Piksel", "Klasör", "Uzantı"], ok: 1, why: "Dijital resimler piksel denen küçük renkli karelerden oluşur." }, h: "Dijital resimleri oluşturan küçük karelere ne denir?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Ücretli ve hesap isteyen bir program", "Yalnızca internette çalışan bir site", "Okulun bilgisayarında olan, ücretsiz bir program", "Profesyonel bir tasarım programı"], ok: 2, why: "Okulda internet olmayabilir; bilgisayarda kurulu, ücretsiz ve kolay bir program en uygunudur." }, h: "Okulda internet yok. Basit bir çizim için hangisi uygundur?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: [".jpg", ".png", ".gif", ".txt"], ok: 1, why: ".png dosyaları net görünür ve arka planı saydam olabilir; logolar için uygundur." }, h: "Arka planı saydam bir logoyu hangi uzantıyla kaydederiz?", b: "a" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Paint, çünkü en kolayı", "Hiçbir program bunu yapamaz", "Not Defteri", "GIMP gibi daha çok aracı olan bir program"], ok: 3, why: "Fotoğrafı ayrıntılı düzeltmek için GIMP gibi daha çok aracı olan bir program daha verimlidir." }, h: "Eski bir aile fotoğrafını ayrıntılı onarmak istiyorsun. Hangisi daha verimli olur?", b: "ç" } },
    { tip: "oz", ad: "oz", maddeler: ["Pikseli ve görsellerin temel özelliklerini açıklayabilirim.", "İşime uygun görsel düzenleme programını seçebilirim.", "Paint ile Canva'yı internet ve ücret açısından karşılaştırabilirim.", "Kullandığım programın işime yarayıp yaramadığını değerlendirebilirim."] },
    { tip: "karsi", ad: "paint-canva", ust: "Karşılaştıralım", baslik: "Paint ve Canva", b: "b",
      sol: { renk: "blue", ill: "logo:paint", b: "Paint", maddeler: ["İnternetsiz çalışır", "Ücretsiz, Windows'ta hazır gelir", "Boş sayfaya kendin çizersin", "Dosya bilgisayarda kalır"] },
      sag: { renk: "teal", ill: "dunya", b: "Canva", maddeler: ["İnternet gerekir", "Ücretsiz sürümü var, hesap ister", "Hazır şablonlarla afiş yapılır", "Dosya internette saklanır"] },
      not: "Pardus'ta Paint yerine Pinta kullanılır; o da internetsiz ve ücretsizdir." },
    { tip: "bolum", ad: "b3", no: 3, renk: "blue", baslik: "Uygulama: Paint", alt: "Arayüzü tanıyalım, ilk görselimizi yapalım", ill: "logo:paint" },
    { tip: "serbest", ad: "arayuz", ust: "Arayüz", baslik: "Paint programının ekranı", b: "c", html: arayuz, not: "Pardus'ta Pinta programının ekranı da buna benzer: araçlar solda, renkler altta.", altEk: "Ekranda İlk Görsel Çalışmam.png dosyası açık; çizim alanında güneş, çimen, kırmızı bir ev ve Okulum yazısı var. Etiketler: 1 Menü: Dosya, Kaydet, Aç, Yeni. 2 Araçlar: kalem, yazı, doldurma, silgi. 3 Şekiller: daire, kare, üçgen, çizgi. 4 Renkler: önce rengi seç, sonra çiz. 5 Çizim alanı: resmin yapıldığı beyaz alan" },
    { tip: "akis", ad: "adimlar", ust: "Uygulama", baslik: "İlk görsel çalışmamız: Okulum", b: "c", adimlar: [
      { ill: "logo:paint", b: "Aç", p: "Paint ya da Pinta", renk: "blue" },
      { ill: "boyut", b: "Şekil çiz", p: "Kare, üçgen, daire", renk: "teal" },
      { ill: "palet", b: "Boya", p: "Doldurma aracıyla", renk: "yellow" },
      { ill: "yazi", b: "Yazı ekle", p: "Başlık yaz", renk: "purple" },
      { ill: "resim", b: "Kaydet", p: "Masaüstü, .png", renk: "green" }
    ], not: "Dosyanın adı: İlk Görsel Çalışmam. Dosya → Farklı Kaydet ile Masaüstüne kaydet." },
  ] };
})();
