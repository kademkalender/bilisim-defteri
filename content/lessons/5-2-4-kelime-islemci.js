/* 5. Sınıf · Tema 2 · BTY.5.2.4 Kelime işlemci programlarından yararlanabilme
   Süreç bileşenleri: a) temel özellikleri tanır  b) uygun kelime işlemci programını belirler
   c) arayüz özelliklerini kullanır  ç) programı kullanım alanları/verimliliği açısından değerlendirir
   SADECE SUNUM (sadeceSunum: true): 11. haftaya tıklayan doğrudan sunumu görür.
   Slaytlar tools/deste/desteler/5-2-4-kelime-islemci.js destesinden çizildi (içerik öğretmenin "TYMM-5.SINIF-9.HAFTA" sunumundan). */
BD.lesson({
  id: "5-2-4-kelime-islemci",
  grade: "5", theme: 2, week: 11,
  title: "Kelime İşlemci Programlarına Giriş",
  outcome: "BTY.5.2.4",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,
  sadeceSunum: true, // yalnızca Sunum sekmesi; hafta satırı doğrudan sunumu açar

  // Slaytlar 1600×900 görsel; eşleştirme ve 4 soru sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 11. HAFTA. Kelime İşlemci Programlarına Giriş. Özellikler · Uygun program · Word arayüzü · Değerlendirme." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Büyüklerimiz mektuplarını nasıl yazıyordu? Kalem ve kâğıt. Hata olunca baştan yaz. Daktilo. Harfler kâğıda basılır. Kelime işlemci. Yaz, düzelt, kaydet, yazdır. Bugün mektup, dilekçe, ödev, kitap ve gazete gibi yazıları çoğunlukla kelime işlemci programlarıyla hazırlıyoruz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Özellikler. Kelime işlemci neler yapar? Uygun program. Hangisini seçeriz? Arayüz. Word ile ilk belgemiz. Değerlendirme. Nerede işimize yarar?" },
    { img: "04-b1.png", alt: "1. Kelime İşlemci Nedir? Temel özelliklerini tanıyalım." },
    { img: "05-tanim.png", alt: "KELİME İŞLEMCİ. Kelime işlemci programı nedir? Kelime işlemci: Metin yazmamızı ve düzenlememizi sağlayan programdır. Metnin içine resim, tablo, şekil ve grafik de ekleyebiliriz. Yazdığımızı kaydeder, yazdırır ya da PDF olarak paylaşırız.", b: "a" },
    { img: "06-ozellik.png", alt: "TEMEL ÖZELLİKLER. Kelime işlemci neler yapar? Biçimlendirme. Yazı tipi, boyutu, rengi. Düzeltme. Hatalı kelimeyi sil, düzelt. Kopyalama. Metni çoğalt, taşı. Ekleme. Resim, tablo, şekil. Sayfa düzeni. Kenar boşluğu, yönü. Dönüştürme. PDF olarak kaydet.", b: "a" },
    {eslestir: {ust: "ÖZELLİĞİ BULALIM",text: "Her işi **kelime işlemcinin uygun özelliğiyle** eşleştir.",pairs: [["Başlığı büyük ve kırmızı yapmak","Biçimlendirme"],["Yanlış yazılan kelimeyi değiştirmek","Düzeltme"],["Ödeve bir resim koymak","Resim ekleme"],["Belgeyi değiştirilemez paylaşmak","PDF olarak kaydetme"]]},h: "Özelliği bulalım",b: "a"},
    { img: "08-uzanti.png", alt: "DOSYA UZANTILARI. Kelime işlemci dosyalarının uzantıları. .docx. Microsoft Word belgesi. .odt. LibreOffice Writer belgesi. .rtf. Çoğu programda açılan zengin metin. .pdf. Değiştirilemez, kolay paylaşılır. Not Defteri gibi programlar .txt uzantılı düz metin kaydeder: kalın yazı, renk ve resim olmaz.", b: "a" },
    { img: "09-b2.png", alt: "2. Hangi Programı Seçelim? Programlar ve seçim ölçütleri." },
    { img: "10-tablo.png", alt: "KARŞILAŞTIRALIM. Kelime işlemci programları.", b: "b" },
    { img: "11-secim.png", alt: "UYGUN PROGRAM. Programı seçerken kendimize soralım. İşime yetiyor mu? Tablo, resim, PDF gerekiyor mu? Kullanımı kolay mı? Hemen yazmaya başlayabilir miyim? Güvenli mi? Dosyam nerede saklanıyor? İnternet ister mi? Okulda, evde çalışır mı? Ücretsiz mi? Lisans gerektiriyor mu? Yapay zekâ gerekli mi? Fikir yardımı istiyor muyum?", b: "b" },
    { img: "12-yapayzeka.png", alt: "YAPAY ZEKÂ DESTEKLİ YAZI ARAÇLARI. Yapay zekâ yazmama yardım edebilir mi? Yardım eder. Fikir ve başlık önerir. Yazım hatalarını gösterir. Metni kısaltabilir. Dikkat et. Yanlış bilgi verebilir. Ödevi senin yerine yazmamalı. Başkasının yazısını kopyalama. Yapay zekâ araçlarının çoğu internet ve hesap ister; çoğu 13 yaşından küçüklere uygun değildir. Okulda yalnızca öğretmeninle kullan." },
    { img: "13-kullanim.png", alt: "DEĞERLENDİRME. Kelime işlemci nerede işimize yarar? Ödev, proje. Kapaklı, düzenli ödev. Mektup, dilekçe. Resmî ve kişisel yazılar. Davetiye, afiş. Doğum günü, okul şenliği. Gazete, dergi. Okul gazetesi, broşür. Not, liste. Telefon, adres, alışveriş. Günlük, hikâye. Kendi yazılarım.", b: "ç" },
    { img: "14-telif.png", alt: "METİN HAZIRLARKEN. Başkasının emeğine saygı. Kaynak belirt. Alıntı ve görselin nereden geldiğini yaz. Açık lisans seç. Kullanımına izin verilen içerikleri kullan. Telife dikkat. Başkasının yazısını kendi yazın gibi gösterme." },
    { img: "15-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Resim çizmek","Metin yazıp biçimlendirmek","Video kurgulamak","Hesap tablosu hazırlamak"],ok: 1,why: "Kelime işlemci programları metin yazmak ve biçimlendirmek için kullanılır."},h: "Kelime işlemci programı en çok hangi iş için kullanılır?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Google Dokümanlar","Yapay zekâ yazı aracı","Microsoft Word","Hiçbiri"],ok: 2,why: "Word bilgisayara kuruludur, internetsiz çalışır; tablo, resim ve PDF işlerini yapar."},h: "Okulda internet yok, bilgisayarlarda Word kurulu. Ödevi hangi programla yazarız?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Microsoft Word","Google Dokümanlar","İkisi de çalışmaz","İkisi de aynı"],ok: 0,why: "Word bilgisayara kuruludur, internetsiz çalışır; Google Dokümanlar internet ister."},h: "Okulda internet kesildi. Hangisiyle yazmaya devam edebilirsin?",b: "b"},
    {soru: {ust: "SORU 4 / 4",opts: ["Hatalı kelimeyi silip düzeltebilmek","Her seferinde baştan yazmak","Yazıyı yalnızca bir kez yazdırabilmek","Resim ekleyememek"],ok: 0,why: "Kelime işlemcide hatayı düzeltir, metni kopyalarız; baştan yazmak gerekmez. Bu zaman kazandırır."},h: "Kelime işlemci, kâğıt kaleme göre neden daha verimlidir?",b: "ç"},
    { img: "20-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Kelime işlemci programlarının temel özelliklerini sayabilirim. İşime ve okuluma uygun kelime işlemci programını seçebilirim. Word ile Google Dokümanlar'ı karşılaştırabilirim. Kelime işlemcinin nerelerde işime yaradığını açıklayabilirim." },
    { img: "21-word-docs.png", alt: "KARŞILAŞTIRALIM. Microsoft Word ve Google Dokümanlar. Microsoft Word. İnternetsiz çalışır. Ücretli: lisans gerekir. Bilgisayara kurulur, dosya bilgisayarda. Kaydetmeyi sen yaparsın: Ctrl + S. Google Dokümanlar. İnternet gerekir. Ücretsiz: Google hesabı gerekir. Tarayıcıda açılır, dosya internette. Kendiliğinden kaydeder, birlikte yazılır.", b: "b" },
    { img: "22-b3.png", alt: "3. Uygulama: Word. Arayüzü tanıyalım, ilk belgemizi hazırlayalım." },
    { img: "23-arayuz.png", alt: "ARAYÜZ. Microsoft Word ekranı. Ekranda Word'de davetiye.docx dosyası açık. Sayfada Doğum Günü Davetiyesi başlığı ve Sevgili arkadaşım, Cumartesi saat 14.00'te doğum günü partime seni de bekliyorum yazısı var. Etiketler: 1 Sekmeler: Dosya, Giriş, Ekle, Resim. 2 Hızlı erişim: kaydet, geri al, yinele. 3 Giriş sekmesi: yazı tipi, boyut, kalın, italik, altı çizili, renk. 4 Cetvel: kenar boşlukları. 5 Yazma alanı: metni yazdığımız sayfa. 6 Durum çubuğu: sayfa ve kelime sayısı. Pardus'taki LibreOffice Writer'ın ekranı da buna benzer: menüler üstte, yazma alanı ortada.", b: "c" },
    { img: "24-adimlar.png", alt: "UYGULAMA. İlk belgemiz: Davetiye. Aç. Microsoft Word. Yaz. Başlık ve iki cümle. Biçimlendir. Boyut, renk, kalın. Kaydet. davetiye.docx. PDF yap. Farklı Kaydet → PDF. Kısayollar: Ctrl + S kaydeder, Ctrl + Z son yaptığını geri alır.", b: "c", end: true }
    // DESTE-BITIR
  ],
  notebook: []
});
