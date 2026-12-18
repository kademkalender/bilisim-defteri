/* 6. Sınıf · Tema 2 · BTY.6.2.1 Tablolama programlarından yararlanabilme (haftada ayrıca BTY.6.2.2)
   Süreç bileşenleri: a) temel özelliklerini tanır  b) uygun tablolama programını belirler
   c) belirlenen programın arayüz özelliklerini kullanır  ç) kullanım alanları/verimliliği açısından değerlendirir
   BTY.6.2.2: a) kullanıma uygun gerçek yaşam durumunu belirler  b) veriye dayalı cevaplanabilecek araştırma soruları oluşturur
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik (tablolama benzetimi, assets/tablo.js).
   Slaytlar tools/deste/desteler/6-2-1-tablolama.js destesinden çekilir: node tools/deste/cek.js 6-2-1-tablolama */
BD.lesson({
  id: "6-2-1-tablolama",
  grade: "6", theme: 2, week: 3,
  title: "Tablolama Programları ve Veri Soruları",
  outcome: "BTY.6.2.1",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  // Etkinlik: sitede tablolama benzetimi. cozum alanı yalnızca tools/tablo.test.js için cevap anahtarıdır, ekranda görünmez.
  uygulama: { tur: "tablo", dosya: "kutuphane.ods", sutun: 4, satir: 9,
    aciklama: "Sınıf kütüphanesinin tablosunu tamamla. Görevleri sırayla yap, site her adımı kontrol eder. Sonra gerçek tablolama programında dene.",
    not: "Kütüphane defterinden: Bu ay Bilim türünde 6 kitap okundu.",
    veri: { A2: "Macera", B2: "14", A3: "Masal", B3: "9", A4: "Şiir", B4: "4", A5: "Bilim" },
    gorevler: [
      { metin: "C3 hücresini seç. Ad kutusunda ne yazıyor?", ipucu: "C sütunu ile 3. satırın kesiştiği kutuya tıkla. Ad kutusu sol üstte, hücrenin adını gösterir.", sart: { tip: "sec", hucre: "C3" }, cozum: [{ sec: "C3" }] },
      { metin: "A1 hücresine Tür yaz ve Enter'a bas.", ipucu: "A1'e tıkla, Tür yaz, Enter'a bas. Enter yazdığını hücreye kaydeder.", sart: { tip: "deger", hucre: "A1", esit: "Tür" }, cozum: [{ yaz: { A1: "Tür" } }] },
      { metin: "B1 hücresine Kitap sayısı yaz.", ipucu: "B1, A1'in hemen sağındaki hücre.", sart: { tip: "deger", hucre: "B1", esit: "Kitap sayısı" }, cozum: [{ yaz: { B1: "Kitap sayısı" } }] },
      { metin: "Tablonun üstündeki nota bak. Bilim kitaplarının sayısını B5'e yaz.", ipucu: "Notta Bilim türünde 6 kitap okunduğu yazıyor. B5'e 6 yaz.", sart: { tip: "deger", hucre: "B5", esit: "6" }, cozum: [{ yaz: { B5: "6" } }] },
      { metin: "A6 hücresine Toplam yaz.", ipucu: "A6, Bilim'in hemen altındaki hücre.", sart: { tip: "deger", hucre: "A6", esit: "Toplam" }, cozum: [{ yaz: { A6: "Toplam" } }] },
      { metin: "B6'da toplam kitap sayısını formülle bul: =TOPLA(B2:B5)", ipucu: "B6'ya tıkla, =TOPLA(B2:B5) yaz, Enter'a bas. Formül = ile başlar. Sonuç 33 olmalı.", sart: { tip: "formul", hucre: "B6", fonk: "TOPLA", deger: 33 }, cozum: [{ yaz: { B6: "=TOPLA(B2:B5)" } }] },
      { metin: "A7'ye Ortalama yaz, B7'de ortalamayı formülle bul.", ipucu: "B7'ye =ORTALAMA(B2:B5) yaz. Sonuç 8,25 olmalı.", sart: { tip: "formul", hucre: "B7", fonk: "ORTALAMA", deger: 8.25 }, cozum: [{ yaz: { A7: "Ortalama", B7: "=ORTALAMA(B2:B5)" } }] },
      { metin: "B4'teki Şiir sayısını 10 yap. Toplam ve ortalama ne oldu?", ipucu: "B4'e tıkla, 10 yaz, Enter'a bas. Formüller kendiliğinden yeniden hesaplanır: toplam 39 olur.", sart: { tip: "deger", hucre: "B6", esit: "39" }, cozum: [{ yaz: { B4: "10" } }] },
      { metin: "Başlıkları kalın yap: A1 ve B1'i birlikte seç, Kalın'a tıkla.", ipucu: "A1'e tıkla, fareyi basılı tutup B1'e sürükle (ya da Shift'e basılıyken B1'e tıkla). Sonra araç çubuğunda Kalın'a tıkla.", sart: { tip: "kalin", alan: "A1:B1" }, cozum: [{ sec: "A1:B1", kalin: "A1:B1" }] }
    ] },

  activities: {
    lab: {
      title: "Sınıf kütüphanesi tablosu", b: ["a", "c"],
      goal: "Önce sitede tabloyu tamamla. Sonra aynı tabloyu gerçek tablolama programında yap ve kaydet.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      steps: [
        "Etkinlik bölümündeki görevleri bitir.",
        { t: "Tablolama programını aç.", pardus: "Uygulamalar menüsünden Ofis → LibreOffice Calc'ı aç.", windows: "Başlat menüsünden Excel'i ya da LibreOffice Calc'ı aç." },
        "A1'e Tür, B1'e Kitap sayısı yaz. A2'den A5'e Macera, Masal, Şiir, Bilim; B2'den B5'e 14, 9, 4, 6 yaz.",
        "A6'ya Toplam yaz. B6'ya =TOPLA(B2:B5) yazıp Enter'a bas. Sonuç 33 mü?",
        "B7'ye =ORTALAMA(B2:B5) yaz. Sonra bir sayıyı değiştir: Toplam ve ortalama kendiliğinden değişti mi?",
        "Başlık satırını seç ve kalın yap.",
        { t: "Dosyayı Belgeler klasörüne Sınıf_Adın_Kutuphane adıyla kaydet.", pardus: "Dosya → Farklı Kaydet, Belgeler klasörünü seç, adı yaz, dosya türü ODF Hesap Tablosu (.ods) olsun ve Kaydet'e tıkla.", windows: "Dosya → Farklı Kaydet → Bu bilgisayar → Belgeler, adı yaz ve Kaydet'e tıkla." },
        "Sıra arkadaşınla konuşun: Bu tablo için kelime işlemci mi daha uygun, tablolama programı mı? Neden?"
      ]
    },
    tahta: {
      title: "Tabloyu tahtada birlikte dolduruyoruz", b: ["a", "c"],
      goal: "Tablolama benzetimini tahtada sınıfça yap, her adımda bir öğrenci hücre adını söylesin.",
      needs: ["Etkileşimli tahta ya da projeksiyon"],
      steps: [
        "Öğretmen Etkinlik bölümündeki tablolama benzetimini tahtada açar.",
        "Her görevden önce sınıf hücre adını söyler: \"Hangi hücreye yazacağız?\"",
        "Bir gönüllü tahtada hücreye tıklar ve yazar. Formülü sınıf birlikte heceler: eşittir, TOPLA, parantez aç, B2, iki nokta, B5, parantez kapat.",
        "Şiir sayısı değiştirilince sınıfa sorulur: Toplamı kim değiştirdi?",
        "Son olarak sıra grupları kendi sınıflarıyla ilgili veriyle cevaplanabilecek bir soru yazar, birkaçı okunur."
      ]
    },
    kagit: {
      title: "Kâğıtta tablo ve hücre adları", b: ["a", "c"],
      goal: "Çalışma kâğıdındaki tabloda hücre adlarını bul, toplamı hesapla, bir veri sorusu yaz.",
      needs: ["Yazdırılmış çalışma kâğıdı"],
      steps: [
        "Birinci tablodaki her sayının hücre adını yaz (örnek: 14 → B2).",
        "Toplam satırına yazılacak formülü yaz ve toplamı elle hesapla.",
        "Veriyle cevaplanabilecek bir araştırma sorusu yaz.",
        "Sıra arkadaşınla sorularınızı karşılaştırın: İkisi de veriyle cevaplanabiliyor mu?"
      ],
      sheet: [
        { h: "1. Hücre adlarını yaz", type: "table", head: ["Sayı", "Hücre adı"], rows: [["14 (Macera)", ""], ["9 (Masal)", ""], ["4 (Şiir)", ""], ["6 (Bilim)", ""]] },
        { h: "2. B6 hücresine yazılacak toplama formülü ve sonucu", type: "lines", n: 2 },
        { h: "3. Veriyle cevaplanabilecek bir araştırma sorusu yaz", type: "lines", n: 2 }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Sınıf kütüphanemizde bu ay kaç kitap okundu?\" (2. slayt). Kâğıtta ve programla hesaplamanın farkı konuşulur. Hedefler (3. slayt)." },
    { m: 15, h: "Temel özellikler ve arayüz", d: "Tablolama programının tanımı (5. slayt), satır, sütun, hücre, formül, fonksiyon, grafik (6. slayt), ekranın bölümleri (7. slayt). Öğrencilere birkaç hücre adı sorulur." },
    { m: 10, h: "Uygun program", d: "Tablolama programlarına örnekler ve seçme ölçütleri (9. slayt), hangi iş hangi program (10. slayt), eşleştirme (11. slayt)." },
    { m: 10, h: "İlk formül", d: "Dört adımda formül (13. slayt), TOPLA, ORTALAMA, MAK, MİN (14. slayt), verimlilik değerlendirmesi (15. slayt)." },
    { part: "2. ders" },
    { m: 8, h: "Veriye dayalı sorular", d: "Gerçek yaşam durumları (17. slayt), veriyle cevaplanan soru ile görüş sorusu farkı (18. slayt). Öğrencilerden birer örnek soru istenir. (BTY.6.2.2)" },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 20, h: "Etkinlik", d: "Tablolama benzetimi (9 görev), ardından aynı tablo LibreOffice Calc'ta. Tahtalı sınıfta benzetim sınıfça, bilgisayarsız sınıfta çalışma kâğıdıyla." },
    { m: 7, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Satır, sütun, hücre, hücre adı, formül, fonksiyon ve grafik kavramlarını açıklar. (a)",
      "Bir iş için tablolama, kelime işlemci ya da sunu programından uygun olanı seçer. (b)",
      "Ad kutusu ve formül çubuğunu kullanır, TOPLA ve ORTALAMA formüllerini yazar. (c)",
      "Tablolama programını hız, hatasızlık ve kullanım alanı yönünden değerlendirir. (ç)",
      "Tablolama programıyla çözülebilecek bir gerçek yaşam durumu ve veriye dayalı bir araştırma sorusu yazar. (BTY.6.2.2 a, b)"
    ]
  },
  teacherNotes: [
    "Benzetimde formüller Türkçe adlarla yazılır (TOPLA, ORTALAMA, MAK, MİN) ve küçük harfle de kabul edilir. LibreOffice Calc ve Excel'in Türkçe sürümleri de aynı adları kullanır.",
    "Pardus'ta LibreOffice Calc yüklü gelir; dosyalar .ods uzantısıyla kaydedilir. Excel .xlsx kullanır; iki program da birbirinin dosyasını açabilir.",
    "Çevrim içi tablolar hesap gerektirir. Okulda öğrencilere hesap açtırılmaz; yalnızca bir seçenek olarak anlatılır.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Sınıf kütüphanemizde bu ay kaç kitap okundu? 40 öğrencinin sayısını kâğıtta toplamak uzun sürer. Tablolama programı saniyede toplar, bir sayı değişince sonucu da kendisi değiştirir.",

  // Slaytlar tools/deste ile çizildi (1600×900). Program eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 3. HAFTA. Tablolama Programları ve Veri Soruları. Temel özellikler · Uygun program · Arayüz · Değerlendirme · Veriye dayalı sorular." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Sınıf kütüphanemizde bu ay kaç kitap okundu? 40 öğrenci. Her biri farklı sayıda kitap okudu. Kâğıtta hesap. Uzun sürer, hata yapabiliriz. Tablolama programı. Saniyede toplar, grafik çizer. Bir sayı değişince kâğıttaki hesabı baştan yaparız. Tablolama programı ise sonucu kendisi günceller." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Temel özellikler. Satır, sütun, hücre, formül, grafik. Uygun program. Hangi iş için hangi program? Arayüz. Ad kutusu, formül çubuğu, ilk formül. Veri soruları. Veriyle cevaplanan sorular." },
    { img: "04-b1.png", alt: "1. Tablolama Programları. Temel özelliklerini tanıyalım." },
    { img: "05-tanim.png", alt: "TEMEL ÖZELLİKLER. Tablolama programı nedir? Tablolama programı, verileri satır ve sütunlardan oluşan tablolarda düzenleyen, hesaplama yapan ve grafik çizen programdır. Neden kullanırız? Çok sayıda veriyi hızlı ve hatasız hesaplamak, sıralamak ve grafiğe dönüştürmek için. Bir sayı değişince formüllerin sonucu kendiliğinden güncellenir.", b: "a" },
    { img: "06-ozellikler.png", alt: "TEMEL ÖZELLİKLER. Tablonun yapı taşları. Satır. Yatay sıralar. 1, 2, 3 diye sayıyla adlandırılır. Sütun. Dikey sıralar. A, B, C diye harfle adlandırılır. Hücre. Satır ile sütunun kesiştiği kutu. Adı: B3. Formül. = ile başlar, hesap yapar. Örnek: =B2+B3. Fonksiyon. Hazır hesap. Örnek: =TOPLA(B2:B5). Grafik. Verileri resme dönüştürür.", b: "a" },
    { img: "07-arayuz.png", alt: "ARAYÜZ. Tablolama programının ekranı. Ekranda kutuphane.ods dosyası açık; tabloda Tür ve Kitap sayısı sütunları var. Ad kutusunda B3, formül çubuğunda 9 yazıyor. Etiketler: Ad kutusu, seçili hücrenin adı. Formül çubuğu, hücrenin içeriği. Sütun, harfle adlandırılır. Satır, sayıyla adlandırılır. Hücre B3, B sütunu ve 3. satır.", b: "c" },
    { img: "08-b2.png", alt: "2. Hangi Programı Seçmeliyim? İşe ve imkâna uygun programı belirleyelim." },
    { img: "09-programlar.png", alt: "UYGUN PROGRAM. Tablolama programlarına örnekler. LibreOffice Calc. Ücretsiz. Pardus'ta yüklü gelir. İnternetsiz çalışır. Microsoft Excel. Ücretli. Windows bilgisayarlarda yaygındır. Çevrim içi tablolar. Tarayıcıda çalışır. İnternet ve hesap gerekir; birlikte düzenlenebilir. Seçerken sor: Bilgisayarımda hangisi var? İnternet gerekiyor mu? Ücretli mi? Birlikte mi çalışacağız?", b: "b" },
    { img: "10-hangi-is.png", alt: "UYGUN PROGRAM. Hangi iş, hangi program? Kelime işlemci. Mektup, hikâye, ödev metni yazmak. Tablolama. Not ortalaması, anket sonucu, harçlık hesabı. Sunu programı. Bir konuyu slaytlarla sınıfa anlatmak. İçinde hesap, sayı ve tablo varsa doğru program tablolama programıdır.", b: "b" },
    {eslestir: {ust: "HANGİ PROGRAM?",text: "Her işi **uygun programla** eşleştir.",pairs: [["Sınıfın not ortalamasını hesaplamak","Tablolama"],["Annene doğum günü mektubu yazmak","Kelime işlemci"],["Bilim fuarında konuyu anlatmak","Sunu programı"],["Anket sonuçlarını grafiğe dökmek","Tablolama"]]},h: "Hangi program?",b: "b"},
    { img: "12-b3.png", alt: "3. Arayüzü Kullanalım. İlk formülümüzü yazalım." },
    { img: "13-ilk-formul.png", alt: "ARAYÜZ. İlk formülüm: dört adım. 1. Hücreyi seç. Sonuç nereye yazılacak? B6'ya tıkla. 2. = yaz. Her formül eşittir ile başlar. 3. Fonksiyonu yaz. TOPLA(B2:B5). 4. Enter'a bas. Sonuç hücrede görünür. B2:B5 demek “B2'den B5'e kadar bütün hücreler” demektir.", b: "c" },
    { img: "14-fonksiyonlar.png", alt: "ARAYÜZ. En çok kullanılan fonksiyonlar. TOPLA. Sayıları toplar. =TOPLA(B2:B5). ORTALAMA. Ortalamayı bulur. =ORTALAMA(B2:B5). MAK. En büyük sayıyı bulur. =MAK(B2:B5). MİN. En küçük sayıyı bulur. =MİN(B2:B5).", b: "c" },
    { img: "15-degerlendir.png", alt: "DEĞERLENDİRME. Tablolama programı verimli mi? Neden verimli? Çok veriyi saniyede hesaplar. Bir sayı değişince sonuç güncellenir. Sıralar, grafik çizer. Okulda, evde, işte kullanılır. Nelere dikkat edelim? Yanlış veri, yanlış sonuç verir. Formülün doğru hücreleri seçtiğine bak. Dosyayı kaydetmeyi unutma. Kısa bir yazı için kelime işlemci daha uygun.", b: "ç" },
    { img: "16-b4.png", alt: "4. Veriye Dayalı Sorular. Tabloyla hangi soruları cevaplayabiliriz?" },
    { img: "17-durumlar.png", alt: "GERÇEK YAŞAM. Tablolama programı nerede işimize yarar? Sınıf kütüphanesi. Hangi kitaplar kaç kez okundu? Harçlık. Bir ayda ne kadar biriktirdim? Hava durumu. Bu hafta sıcaklık nasıl değişti? Sınıf anketi. En sevilen spor hangisi? İçinde sayılar, sayma, karşılaştırma ya da değişim varsa tablolama programı işe yarar." },
    { img: "18-soru-mu.png", alt: "VERİYE DAYALI SORU. Veriyle cevaplanabilir mi? Evet: veriyle cevaplanır. Bu ay sınıfça kaç kitap okuduk? En çok hangi tür kitap okunuyor? Bu hafta en sıcak gün hangisiydi? Hayır: görüş sorusu. Kitap okumak güzel mi? En iyi yazar kim? Yaz mı daha güzel, kış mı? Veriye dayalı soru: Veri toplayıp sayarak, ölçerek ya da hesaplayarak cevaplayabildiğimiz sorudur." },
    { img: "19-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["A2","B3","3B","C2"],ok: 1,why: "Hücre adı önce sütun harfi, sonra satır numarasıyla yazılır: B sütunu, 3. satır → B3."},h: "B sütunu ile 3. satırın kesiştiği hücrenin adı nedir?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Kelime işlemci","Sunu programı","Tablolama programı","Resim programı"],ok: 2,why: "Sayıları toplamak ve ortalamasını almak hesap işidir. Hesap için tablolama programı kullanılır."},h: "40 öğrencinin not ortalamasını hesaplamak için hangi program en uygundur?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["TOPLA(B2:B5)","=TOPLA(B2:B5)","=TOPLA B2 B5","B2+B5="],ok: 1,why: "Formül = ile başlar. B2:B5, B2'den B5'e kadar bütün hücreleri seçer.",mono: true},h: "B2'den B5'e kadar olan sayıları toplayan doğru formül hangisidir?",b: "c"},
    {soru: {ust: "SORU 4 / 4",opts: ["Hangi renk daha güzel?","Sınıfımızda en çok hangi spor seviliyor?","Futbol eğlenceli mi?","En iyi oyuncu kim?"],ok: 1,why: "Sınıfa anket yapıp cevapları sayarak bu soruyu cevaplayabiliriz. Ötekiler görüş sorusudur."},h: "Hangisi veriye dayalı cevaplanabilecek bir araştırma sorusudur?"},
    { img: "24-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Satır, sütun, hücre, formül ve fonksiyonun ne olduğunu söyleyebilirim. Bir iş için uygun programı seçebilirim. Ad kutusu ve formül çubuğunu kullanıp formül yazabilirim. Veriyle cevaplanabilecek bir araştırma sorusu yazabilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Tablolama programı</mark>, verileri satır ve sütunlardan oluşan tablolarda düzenleyen, hesaplama yapan ve grafik çizen programdır.", b: "a" },
    { t: "<mark>Satır</mark> sayıyla, <mark>sütun</mark> harfle adlandırılır. İkisinin kesiştiği kutu <mark>hücredir</mark>; adı önce harf, sonra sayıdır: B3.", b: "a" },
    { t: "Tablolama programlarına örnekler: <mark>LibreOffice Calc</mark> (ücretsiz, Pardus'ta yüklü), <mark>Microsoft Excel</mark>, <mark>çevrim içi tablolar</mark>. İçinde hesap varsa tablolama programı seçilir.", b: "b" },
    { t: "Tablolama programı <mark>verimlidir</mark>: çok veriyi hızlı ve hatasız hesaplar, sonuçları kendiliğinden günceller. Ama <mark>yanlış veri yanlış sonuç</mark> verir.", b: "ç" },
    { t: "<mark>Formül</mark> = ile başlar. Fonksiyonlar: <mark>=TOPLA(B2:B5)</mark>, <mark>=ORTALAMA</mark>, <mark>=MAK</mark>, <mark>=MİN</mark>. B2:B5, B2'den B5'e kadar demektir.", b: "c" },
    { t: "<mark>Veriye dayalı soru</mark>, veri toplayıp sayarak, ölçerek ya da hesaplayarak cevaplanabilen sorudur: \"Sınıfımızda en çok hangi spor seviliyor?\"" }
  ],
  defterSayfa: [
    { h: "Tablolama programları" },
    { p: "<b>Tablolama programı</b>, verileri satır ve sütunlardan oluşan tablolarda düzenleyen, hesaplama yapan ve grafik çizen programdır. Bir sayı değişince formüllerin sonucu kendiliğinden güncellenir." },
    { alt: "Temel özellikler" },
    { dl: [
      ["Satır", "Yatay sıralar; sayıyla adlandırılır (1, 2, 3)."],
      ["Sütun", "Dikey sıralar; harfle adlandırılır (A, B, C)."],
      ["Hücre", "Satır ile sütunun kesiştiği kutu. Adı önce sütun harfi, sonra satır sayısıdır: B3."],
      ["Formül", "= ile başlar, hesap yapar: =B2+B3"],
      ["Fonksiyon", "Hazır hesap: =TOPLA(B2:B5), =ORTALAMA(B2:B5), =MAK(B2:B5), =MİN(B2:B5)"],
      ["Grafik", "Verileri resme dönüştürür."]
    ] },
    { alt: "Ekranın bölümleri" },
    { ul: ["Ad kutusu: seçili hücrenin adını gösterir.", "Formül çubuğu: hücrenin içeriğini ya da formülünü gösterir.", "Araç çubuğu: kalın, sıralama, grafik gibi düğmeler."] },
    { h: "Uygun programı seçmek" },
    { tablo: { bas: ["Program", "Özelliği"], satir: [
      ["LibreOffice Calc", "Ücretsiz, Pardus'ta yüklü, internetsiz çalışır (.ods)"],
      ["Microsoft Excel", "Ücretli, Windows'ta yaygın (.xlsx)"],
      ["Çevrim içi tablolar", "Tarayıcıda çalışır, internet ve hesap gerekir, birlikte düzenlenebilir"]
    ] } },
    { p: "Mektup ve hikâye için <b>kelime işlemci</b>, sınıfa anlatım için <b>sunu programı</b>, hesap ve tablo için <b>tablolama programı</b> kullanılır." },
    { h: "Verimli mi?" },
    { cols: [
      [{ alt: "Neden verimli?" }, { ul: ["Çok veriyi saniyede hesaplar", "Sonuçlar kendiliğinden güncellenir", "Sıralar ve grafik çizer"] }],
      [{ alt: "Dikkat" }, { ul: ["Yanlış veri yanlış sonuç verir", "Formülün doğru hücreleri seçtiğine bakılır", "Dosya kaydedilir"] }]
    ] },
    { h: "Veriye dayalı araştırma soruları" },
    { p: "Veri toplayıp sayarak, ölçerek ya da hesaplayarak cevaplayabildiğimiz sorulardır. <b>Örnek:</b> \"Bu ay sınıfça kaç kitap okuduk?\" Görüş soruları (\"Kitap okumak güzel mi?\") veriyle cevaplanamaz." }
  ]
});
