/* 6. sınıf 3. hafta · BTY.6.2.1 Tablolama programlarından yararlanabilme (a, b, c, ç) · BTY.6.2.2 problemleri belirleyebilme (a, b) */
(function () {
  // Arayüz slaytı için etiketli hesap tablosu çizimi
  var hucre = function (t, ek) { return '<td style="border:1px solid #D5DBE4;padding:10px 16px;font-size:24px;height:30px;' + (ek || "") + '">' + t + "</td>"; };
  var bas = function (t, on) { return '<th style="background:' + (on ? "#D8EEDF" : "#F1F3F7") + ';color:' + (on ? "#1F5A36" : "#5B6270") + ';border:1px solid #D5DBE4;padding:6px 16px;font-size:20px">' + t + "</th>"; };
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C", "#2F6FD6", "#C98A00"];
  var no = function (n, stil) { return '<span style="position:absolute;' + stil + ';width:46px;height:46px;border-radius:50%;background:' + REN[n - 1] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #fff">' + n + "</span>"; };
  var satirlar = [["Tür", "Kitap sayısı"], ["Macera", "14"], ["Masal", "9"], ["Şiir", "4"], ["Bilim", "6"]], tbody = "";
  satirlar.forEach(function (s, i) {
    tbody += "<tr>" + bas(i + 1, i === 2) + hucre(s[0], i === 0 ? "font-weight:800" : "") + hucre(s[1], (i === 0 ? "font-weight:800;" : "text-align:right;") + (i === 2 ? "outline:4px solid #1F7A45;outline-offset:-3px;background:#fff" : "")) + "</tr>";
  });
  var aciklama = [["Ad kutusu", "Seçili hücrenin adı"], ["Formül çubuğu", "Hücrenin içeriği ya da formülü"], ["Sütun", "Harfle adlandırılır: A, B, C"], ["Satır", "Sayıyla adlandırılır: 1, 2, 3"], ["Hücre B3", "B sütunu ile 3. satırın kesişimi"]];
  var arayuz = '<div style="display:flex;gap:50px;align-items:center">' +
    '<div style="position:relative;width:820px;flex:none">' +
      '<div style="border:2px solid #C9D1DC;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 10px 30px rgba(27,36,64,.08)">' +
        '<div style="background:#1F7A45;color:#fff;font-weight:700;font-size:22px;padding:12px 22px">kutuphane.ods - Tablolama programı</div>' +
        '<div style="display:flex;gap:14px;align-items:center;padding:12px 18px;border-bottom:1px solid #DDE2EA;background:#F4F6F9"><span style="border:2px solid #C9D1DC;border-radius:8px;padding:6px 18px;font-weight:800;font-size:22px;background:#fff">B3</span><i style="font-family:Georgia;font-weight:700;color:#5B6270;font-size:22px">fx</i><span style="flex:1;border:2px solid #C9D1DC;border-radius:8px;padding:6px 14px;font-family:JetBrains Mono;font-size:22px;background:#fff">9</span></div>' +
        '<table style="border-collapse:collapse;width:100%"><tr>' + bas("") + bas("A") + bas("B", true) + "</tr>" + tbody + "</table></div>" +
      no(1, "left:-23px;top:64px") + no(2, "right:-23px;top:64px") + no(3, "left:675px;top:102px") + no(4, "left:-23px;top:274px") + no(5, "left:540px;top:274px") +
    "</div>" +
    '<ol style="list-style:none;display:flex;flex-direction:column;gap:16px;flex:1">' + aciklama.map(function (a, i) {
      return '<li style="display:flex;gap:18px;align-items:center;background:#fff;border-radius:18px;padding:16px 20px"><span style="width:46px;height:46px;border-radius:50%;background:' + REN[i] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span><b style="font-family:Fredoka;font-weight:600;font-size:30px;color:' + REN[i] + ';display:block">' + a[0] + '</b><span style="font-size:24px;color:#4A5570">' + a[1] + "</span></span></li>";
    }).join("") + "</ol></div>";

  window.DESTE = { id: "6-2-1-tablolama", hafta: 3, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Tablolama Programları ve Veri Soruları", alt: "Temel özellikler · Uygun program · Arayüz · Değerlendirme · Veriye dayalı sorular", ill: "tablo" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Sınıf kütüphanemizde bu ay kaç kitap okundu?", adimlar: [
      { ill: "kitaplik", b: "40 öğrenci", p: "Her biri farklı sayıda kitap okudu", renk: "yellow" },
      { ill: "liste", b: "Kâğıtta hesap", p: "Uzun sürer, hata yapabiliriz", renk: "coral" },
      { ill: "tablo", b: "Tablolama programı", p: "Saniyede toplar, grafik çizer", renk: "green" }
    ], not: "Bir sayı değişince kâğıttaki hesabı baştan yaparız. Tablolama programı ise sonucu kendisi günceller." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "tablo", b: "Temel özellikler", p: "Satır, sütun, hücre, formül, grafik", renk: "green" },
      { ill: "ekran", b: "Uygun program", p: "Hangi iş için hangi program?", renk: "blue" },
      { ill: "formul", b: "Arayüz", p: "Ad kutusu, formül çubuğu, ilk formül", renk: "purple" },
      { ill: "buyutec", b: "Veri soruları", p: "Veriyle cevaplanan sorular", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "green", baslik: "Tablolama Programları", alt: "Temel özelliklerini tanıyalım", ill: "tablo" },
    { tip: "yan", ad: "tanim", ust: "Temel özellikler", baslik: "Tablolama programı nedir?", b: "a", ill: "hucre", tanimlar: [
      { t: "<b>Tablolama programı</b>, verileri satır ve sütunlardan oluşan tablolarda düzenleyen, hesaplama yapan ve grafik çizen programdır." },
      { t: "<b>Neden kullanırız?</b> Çok sayıda veriyi hızlı ve hatasız hesaplamak, sıralamak ve grafiğe dönüştürmek için.", renk: "teal" },
      { t: "Bir sayı değişince formüllerin sonucu <b>kendiliğinden güncellenir</b>.", renk: "purple" }
    ] },
    { tip: "kartlar", ad: "ozellikler", ust: "Temel özellikler", baslik: "Tablonun yapı taşları", b: "a", kolon: 3, yatay: true, kartlar: [
      { ill: "sirala", b: "Satır", p: "Yatay sıralar. 1, 2, 3 diye sayıyla adlandırılır.", renk: "blue" },
      { ill: "sesseviye", b: "Sütun", p: "Dikey sıralar. A, B, C diye harfle adlandırılır.", renk: "teal" },
      { ill: "hucre", b: "Hücre", p: "Satır ile sütunun kesiştiği kutu. Adı: B3", renk: "yellow" },
      { ill: "formul", b: "Formül", p: "= ile başlar, hesap yapar. Örnek: =B2+B3", renk: "purple" },
      { ill: "toplam", b: "Fonksiyon", p: "Hazır hesap. Örnek: =TOPLA(B2:B5)", renk: "green" },
      { ill: "pasta", b: "Grafik", p: "Verileri resme dönüştürür.", renk: "coral" }
    ] },
    { tip: "serbest", ad: "arayuz", ust: "Arayüz", baslik: "Tablolama programının ekranı", b: "c", html: arayuz, altEk: "Ekranda kutuphane.ods dosyası açık; tabloda Tür ve Kitap sayısı sütunları var. Ad kutusunda B3, formül çubuğunda 9 yazıyor. Etiketler: Ad kutusu, seçili hücrenin adı. Formül çubuğu, hücrenin içeriği. Sütun, harfle adlandırılır. Satır, sayıyla adlandırılır. Hücre B3, B sütunu ve 3. satır" },
    { tip: "bolum", ad: "b2", no: 2, renk: "blue", baslik: "Hangi Programı Seçmeliyim?", alt: "İşe ve imkâna uygun programı belirleyelim", ill: "ekran" },
    { tip: "kartlar", ad: "programlar", ust: "Uygun program", baslik: "Tablolama programlarına örnekler", b: "b", kolon: 3, kartlar: [
      { ill: "eskipc", b: "LibreOffice Calc", p: "Ücretsiz. Pardus'ta yüklü gelir. İnternetsiz çalışır.", renk: "green" },
      { ill: "ekran", b: "Microsoft Excel", p: "Ücretli. Windows bilgisayarlarda yaygındır.", renk: "blue" },
      { ill: "bulut", b: "Çevrim içi tablolar", p: "Tarayıcıda çalışır. İnternet ve hesap gerekir; birlikte düzenlenebilir.", renk: "yellow" }
    ], not: "Seçerken sor: Bilgisayarımda hangisi var? İnternet gerekiyor mu? Ücretli mi? Birlikte mi çalışacağız?" },
    { tip: "kartlar", ad: "hangi-is", ust: "Uygun program", baslik: "Hangi iş, hangi program?", b: "b", kolon: 3, kartlar: [
      { ill: "senaryo", b: "Kelime işlemci", p: "Mektup, hikâye, ödev metni yazmak", renk: "blue" },
      { ill: "tablo", b: "Tablolama", p: "Not ortalaması, anket sonucu, harçlık hesabı", renk: "green" },
      { ill: "ekran", b: "Sunu programı", p: "Bir konuyu slaytlarla sınıfa anlatmak", renk: "coral" }
    ], not: "İçinde hesap, sayı ve tablo varsa doğru program tablolama programıdır." },
    { site: { eslestir: { ust: "HANGİ PROGRAM?", text: "Her işi **uygun programla** eşleştir.", pairs: [["Sınıfın not ortalamasını hesaplamak", "Tablolama"], ["Annene doğum günü mektubu yazmak", "Kelime işlemci"], ["Bilim fuarında konuyu anlatmak", "Sunu programı"], ["Anket sonuçlarını grafiğe dökmek", "Tablolama"]] }, h: "Hangi program?", b: "b" } },
    { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Arayüzü Kullanalım", alt: "İlk formülümüzü yazalım", ill: "formul" },
    { tip: "akis", ad: "ilk-formul", ust: "Arayüz", baslik: "İlk formülüm: dört adım", b: "c", adimlar: [
      { ill: "hucre", b: "1. Hücreyi seç", p: "Sonuç nereye yazılacak? B6'ya tıkla.", renk: "yellow" },
      { ill: "formul", b: "2. = yaz", p: "Her formül eşittir ile başlar.", renk: "purple" },
      { ill: "toplam", b: "3. Fonksiyonu yaz", p: "TOPLA(B2:B5)", renk: "green" },
      { ill: "tamam", b: "4. Enter'a bas", p: "Sonuç hücrede görünür.", renk: "blue" }
    ], not: "B2:B5 demek \"B2'den B5'e kadar bütün hücreler\" demektir." },
    { tip: "kartlar", ad: "fonksiyonlar", ust: "Arayüz", baslik: "En çok kullanılan fonksiyonlar", b: "c", kolon: 4, kartlar: [
      { ill: "toplam", b: "TOPLA", p: "Sayıları toplar. =TOPLA(B2:B5)", renk: "green" },
      { ill: "terazi", b: "ORTALAMA", p: "Ortalamayı bulur. =ORTALAMA(B2:B5)", renk: "blue" },
      { ill: "grafik", b: "MAK", p: "En büyük sayıyı bulur. =MAK(B2:B5)", renk: "coral" },
      { ill: "sesseviye", b: "MİN", p: "En küçük sayıyı bulur. =MİN(B2:B5)", renk: "purple" }
    ] },
    { tip: "karsi", ad: "degerlendir", ust: "Değerlendirme", baslik: "Tablolama programı verimli mi?", b: "ç",
      sol: { renk: "green", ill: "hizli", b: "Neden verimli?", maddeler: ["Çok veriyi saniyede hesaplar", "Bir sayı değişince sonuç güncellenir", "Sıralar, grafik çizer", "Okulda, evde, işte kullanılır"] },
      sag: { renk: "coral", ill: "buyutec", b: "Nelere dikkat edelim?", maddeler: ["Yanlış veri, yanlış sonuç verir", "Formülün doğru hücreleri seçtiğine bak", "Dosyayı kaydetmeyi unutma", "Kısa bir yazı için kelime işlemci daha uygun"] } },
    { tip: "bolum", ad: "b4", no: 4, renk: "coral", baslik: "Veriye Dayalı Sorular", alt: "Tabloyla hangi soruları cevaplayabiliriz?", ill: "buyutec" },
    { tip: "kartlar", ad: "durumlar", ust: "Gerçek yaşam", baslik: "Tablolama programı nerede işimize yarar?", kolon: 4, kartlar: [
      { ill: "kitaplik", b: "Sınıf kütüphanesi", p: "Hangi kitaplar kaç kez okundu?", renk: "yellow" },
      { ill: "kumbara", b: "Harçlık", p: "Bir ayda ne kadar biriktirdim?", renk: "coral" },
      { ill: "termometre", b: "Hava durumu", p: "Bu hafta sıcaklık nasıl değişti?", renk: "blue" },
      { ill: "anket", b: "Sınıf anketi", p: "En sevilen spor hangisi?", renk: "green" }
    ], not: "İçinde sayılar, sayma, karşılaştırma ya da değişim varsa tablolama programı işe yarar." },
    { tip: "karsi", ad: "soru-mu", ust: "Veriye dayalı soru", baslik: "Veriyle cevaplanabilir mi?",
      sol: { renk: "green", ill: "tamam", b: "Evet: veriyle cevaplanır", maddeler: ["Bu ay sınıfça kaç kitap okuduk?", "En çok hangi tür kitap okunuyor?", "Bu hafta en sıcak gün hangisiydi?"] },
      sag: { renk: "coral", ill: "yanlis", b: "Hayır: görüş sorusu", maddeler: ["Kitap okumak güzel mi?", "En iyi yazar kim?", "Yaz mı daha güzel, kış mı?"] },
      not: "Veriye dayalı soru: Veri toplayıp sayarak, ölçerek ya da hesaplayarak cevaplayabildiğimiz sorudur." },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["A2", "B3", "3B", "C2"], ok: 1, why: "Hücre adı önce sütun harfi, sonra satır numarasıyla yazılır: B sütunu, 3. satır → B3." }, h: "B sütunu ile 3. satırın kesiştiği hücrenin adı nedir?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Kelime işlemci", "Sunu programı", "Tablolama programı", "Resim programı"], ok: 2, why: "Sayıları toplamak ve ortalamasını almak hesap işidir. Hesap için tablolama programı kullanılır." }, h: "40 öğrencinin not ortalamasını hesaplamak için hangi program en uygundur?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["TOPLA(B2:B5)", "=TOPLA(B2:B5)", "=TOPLA B2 B5", "B2+B5="], ok: 1, why: "Formül = ile başlar. B2:B5, B2'den B5'e kadar bütün hücreleri seçer.", mono: true }, h: "B2'den B5'e kadar olan sayıları toplayan doğru formül hangisidir?", b: "c" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Hangi renk daha güzel?", "Sınıfımızda en çok hangi spor seviliyor?", "Futbol eğlenceli mi?", "En iyi oyuncu kim?"], ok: 1, why: "Sınıfa anket yapıp cevapları sayarak bu soruyu cevaplayabiliriz. Ötekiler görüş sorusudur." }, h: "Hangisi veriye dayalı cevaplanabilecek bir araştırma sorusudur?" } },
    { tip: "oz", ad: "oz", maddeler: ["Satır, sütun, hücre, formül ve fonksiyonun ne olduğunu söyleyebilirim.", "Bir iş için uygun programı seçebilirim.", "Ad kutusu ve formül çubuğunu kullanıp formül yazabilirim.", "Veriyle cevaplanabilecek bir araştırma sorusu yazabilirim."] }
  ] };
})();
