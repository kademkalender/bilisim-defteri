/* 5. Sınıf · Tema 2 · BTY.5.2.4 Kelime işlemci programlarından yararlanabilme
   Süreç bileşenleri: a) temel özellikleri tanır  b) uygun kelime işlemci programını belirler
   c) arayüz özelliklerini kullanır  ç) programı kullanım alanları/verimliliği açısından değerlendirir
   Slaytlar tools/deste/desteler/5-2-4-kelime-islemci.js destesinden çizildi (içerik öğretmenin "TYMM-5.SINIF-9.HAFTA" sunumundan). */
BD.lesson({
  id: "5-2-4-kelime-islemci",
  grade: "5", theme: 2, week: 11,
  title: "Kelime İşlemci Programlarına Giriş",
  outcome: "BTY.5.2.4",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Büyüklerimiz mektuplarını kâğıda yazardı. Bir harf yanlış olunca sayfayı baştan yazarlardı! Bugün yazdığımızı silip düzeltebildiğimiz, süsleyip kaydedebildiğimiz kelime işlemci programlarını tanıyacak ve Word ile ilk belgemizi hazırlayacağız.",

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

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Özellikler: Bu iş kelime işlemcinin hangi özelliği?", ipucu: "Yazının görünüşünü mü değiştiriyorsun, belgeye bir şey mi koyuyorsun, yoksa sayfanın kendisini mi ayarlıyorsun?",
      gruplar: ["Biçimlendirme", "Ekleme", "Sayfa düzeni"],
      kartlar: [
        ["Başlığı kalın yapmak", 0, "Kalın yazı biçimlendirmedir."],
        ["Yazının rengini değiştirmek", 0, "Renk, boyut ve yazı tipi biçimlendirmedir."],
        ["Ödeve bir resim koymak", 1, "Resim, tablo ve şekil ekleme ile konur."],
        ["Belgeye tablo eklemek", 1, "Tablo ekleme özelliğidir."],
        ["Kenar boşluğunu ayarlamak", 2, "Kenar boşluğu sayfa düzenindendir."],
        ["Sayfayı yan çevirmek", 2, "Sayfanın yönü sayfa düzenindendir."]
      ] },
    { baslik: "Uzantılar: Bu belge hangi uzantıyla kaydedilir?", ipucu: "Hangi programla yazıldı? Değiştirilmesin mi isteniyor, yoksa içinde hiç biçim yok mu?",
      gruplar: [".docx", ".odt", ".pdf", ".txt"],
      kartlar: [
        ["Word ile yazılan davetiye", 0, ".docx Microsoft Word belgesidir."],
        ["Word ile yazılan ödev", 0, "Word belgeleri .docx kaydedilir."],
        ["Writer ile yazılan dilekçe", 1, ".odt LibreOffice Writer belgesidir."],
        ["Pardus'ta Writer'daki mektup", 1, "Writer belgeleri .odt kaydedilir."],
        ["Değiştirilemesin diye gönderilen belge", 2, ".pdf değiştirilemez, kolay paylaşılır."],
        ["Herkesin açabileceği okul duyurusu", 2, "PDF her bilgisayarda aynı görünür."],
        ["Not Defteri'ndeki alışveriş listesi", 3, "Not Defteri .txt düz metin kaydeder."],
        ["Kalın yazısı olmayan düz not", 3, ".txt dosyasında kalın yazı, renk ve resim olmaz."]
      ] },
    { baslik: "Karşılaştırma: Word mü, Google Dokümanlar mı?", ipucu: "Hangisi bilgisayara kurulur, hangisi tarayıcıda internetle açılır?",
      gruplar: ["Microsoft Word", "Google Dokümanlar"],
      kartlar: [
        ["İnternetsiz çalışır", 0, "Word bilgisayara kuruludur, internet istemez."],
        ["Lisans ister, ücretlidir", 0, "Word ücretli bir programdır."],
        ["Dosya bilgisayarda kalır", 0, "Word dosyayı bilgisayara kaydeder."],
        ["Ctrl + S ile kaydedersin", 0, "Word'de kaydetmeyi sen yaparsın."],
        ["İnternet gerekir", 1, "Google Dokümanlar tarayıcıda, internetle açılır."],
        ["Google hesabı ister", 1, "Ücretsizdir ama hesap gerekir."],
        ["Dosya internette saklanır", 1, "Belgeler internetteki sunucularda durur."],
        ["Kendiliğinden kaydeder", 1, "Google Dokümanlar yazdıkça kaydeder."]
      ] }
  ] },

  notebook: [
    { t: "<mark>Kelime işlemci</mark>: Metin yazmamızı ve düzenlememizi sağlayan programdır. İçine resim, tablo ve şekil de ekleriz.", b: "a" },
    { t: "Temel özellikler: <mark>biçimlendirme, düzeltme, kopyalama, ekleme, sayfa düzeni, PDF'ye dönüştürme</mark>.", b: "a" },
    { t: "Uzantılar: <mark>.docx</mark> Word, <mark>.odt</mark> LibreOffice Writer, <mark>.pdf</mark> değiştirilemez belge, <mark>.txt</mark> düz metin.", b: "b" },
    { t: "Word'de yazar, <mark>Giriş</mark> sekmesinden biçimlendirir, <mark>Ctrl + S</mark> ile kaydeder, <mark>Farklı Kaydet → PDF</mark> ile paylaşırız.", b: "c" },
    { t: "<mark>Word</mark> internetsiz çalışır ama ücretlidir. <mark>Google Dokümanlar</mark> ücretsizdir ama internet ve hesap ister. İşimize ve okulumuza göre seçeriz.", b: "ç" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Kelime işlemci programı" },
    { p: "Metin yazmamızı ve düzenlememizi sağlayan programlara <b>kelime işlemci</b> denir. Metnin içine resim, tablo, şekil ve grafik ekleyebiliriz. Yazdığımızı kaydeder, yazdırır ya da PDF olarak paylaşırız." },
    { dl: [
      ["Biçimlendirme", "Yazı tipi, boyutu, rengi; kalın, italik, altı çizili."],
      ["Düzeltme", "Hatalı kelimeyi sil, düzelt. Baştan yazmak gerekmez."],
      ["Kopyalama", "Metni çoğalt ya da taşı."],
      ["Ekleme", "Resim, tablo, şekil."],
      ["Sayfa düzeni", "Kenar boşluğu, sayfanın yönü."],
      ["Dönüştürme", "Belgeyi PDF olarak kaydet."]
    ] },
    { tablo: { bas: ["Uzantı", "Ne demek?"], satir: [
      [".docx", "Microsoft Word belgesi"],
      [".odt", "LibreOffice Writer belgesi"],
      [".rtf", "Çoğu programda açılan zengin metin"],
      [".pdf", "Değiştirilemez, kolay paylaşılır"],
      [".txt", "Düz metin: kalın yazı, renk ve resim olmaz"]
    ] } },
    { h: "Hangi programı seçelim?" },
    { tablo: { bas: ["Program", "İnternet", "Ücret", "Nerede?"], satir: [
      ["LibreOffice Writer", "Gerekmez", "Ücretsiz", "Pardus'ta hazır, Windows"],
      ["Microsoft Word", "Gerekmez", "Ücretli", "Windows ve Mac"],
      ["Google Dokümanlar", "Gerekir", "Ücretsiz, hesap ister", "Tarayıcıda"],
      ["Metin düzenleyici", "Gerekmez", "Ücretsiz", "Not Defteri, Metin Düzenleyici"]
    ] } },
    { ul: ["İşime yetiyor mu? Tablo, resim, PDF gerekiyor mu?", "Kullanımı kolay mı?", "İnternet ister mi? Okulda, evde çalışır mı?", "Ücretsiz mi? Dosyam nerede saklanıyor?"] },
    { cols: [
      ["<b>Microsoft Word</b>", "İnternetsiz çalışır.", "Ücretlidir, lisans gerekir.", "Bilgisayara kurulur, dosya bilgisayarda.", "Kaydetmeyi sen yaparsın: Ctrl + S"],
      ["<b>Google Dokümanlar</b>", "İnternet gerekir.", "Ücretsizdir, Google hesabı gerekir.", "Tarayıcıda açılır, dosya internette.", "Kendiliğinden kaydeder, birlikte yazılır."]
    ] },
    { h: "Word ekranı" },
    { dl: [
      ["Sekmeler", "Dosya, Giriş, Ekle, Resim."],
      ["Hızlı erişim", "Kaydet, geri al, yinele."],
      ["Giriş sekmesi", "Yazı tipi, boyut, kalın, italik, altı çizili, renk."],
      ["Cetvel", "Kenar boşlukları."],
      ["Yazma alanı", "Metni yazdığımız sayfa."],
      ["Durum çubuğu", "Sayfa ve kelime sayısı."]
    ] },
    { p: "Kısayollar: <b>Ctrl + S</b> kaydeder, <b>Ctrl + Z</b> son yaptığını geri alır, <b>Ctrl + B</b> kalın yapar. Başkasının yazısını kendi yazın gibi göstermeyiz, alıntının <b>kaynağını</b> yazarız." }
  ],

  // Oyun bölümü şu an kapalı (app.js EK_BOLUM); açılırsa yakala oyunu çıkar.
  sort: {
    title: "Word mü, Google Dokümanlar mı?",
    intro: "Her özelliği doğru programın altına yerleştir.",
    oyun: "yakala",
    b: "ç",
    cats: ["Microsoft Word", "Google Dokümanlar"],
    items: [
      { t: "İnternetsiz çalışır", c: 0 }, { t: "Ücretli, lisans ister", c: 0 }, { t: "Dosya bilgisayarda kalır", c: 0 }, { t: "Ctrl + S ile kaydedilir", c: 0 },
      { t: "İnternet gerekir", c: 1 }, { t: "Google hesabı ister", c: 1 }, { t: "Dosya internette saklanır", c: 1 }, { t: "Kendiliğinden kaydeder", c: 1 }
    ]
  },

  activities: {
    lab: {
      title: "İlk belgem: Davetiye",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra Word'de bir davetiye yaz, biçimlendir, kaydet ve PDF olarak paylaş.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: özellikler, uzantılar, Word ile Google Dokümanlar.",
        { t: "Microsoft Word'ü aç ve boş bir belge başlat.", windows: "Başlat menüsüne Word yaz, Microsoft Word'ü aç, Boş belge'ye tıkla.", pardus: "Pardus'ta Word yoksa Uygulamalar → Ofis → LibreOffice Writer'ı aç. Adımlar aynıdır." },
        "İlk satıra \"Doğum Günü Davetiyesi\" yaz. Altına iki cümle yaz: Kimi, ne zaman, nereye çağırıyorsun?",
        { t: "Başlığı seç. Boyutunu büyüt, rengini değiştir, kalın yap.", windows: "Giriş sekmesinde boyut kutusuna 28 yaz, A harfli renk düğmesinden bir renk seç, K düğmesine bas (Ctrl + B).", pardus: "Üstteki biçimlendirme çubuğunda boyut kutusuna 28 yaz, yazı rengi düğmesinden bir renk seç, K düğmesine bas (Ctrl + B)." },
        { t: "Davetiyene bir şekil ekle: Bir yıldız ya da kalp çiz.", windows: "Ekle sekmesi → Şekiller'e bas, bir yıldız seç ve sayfaya sürükleyerek çiz.", pardus: "Ekle → Şekil → Yıldızlar ve Afişler'den bir yıldız seç ve sayfaya sürükleyerek çiz." },
        { t: "Belgeni Belgeler klasörüne davetiye adıyla kaydet.", windows: "Dosya → Farklı Kaydet → Gözat'a bas, Belgeler'i seç, adı yazıp Kaydet'e bas. Dosyan davetiye.docx olur.", pardus: "Dosya → Farklı Kaydet'e bas, Belgeler'i seç, adı yazıp Kaydet'e bas. Dosyan davetiye.odt olur." },
        { t: "Davetiyeni PDF olarak da kaydet.", windows: "Dosya → Farklı Kaydet'e bas, Kayıt türü listesinden PDF'yi seç, Kaydet'e bas.", pardus: "Dosya → PDF Olarak Dışa Aktar'a bas, Belgeler'i seçip Kaydet'e bas." },
        "Sıra arkadaşınla konuşun: Bu davetiyeyi kâğıt kalemle yazsaydınız ne fark ederdi? Okulda internet olmasaydı Word mü, Google Dokümanlar mı işinize yarardı?"
      ]
    },
    tahta: {
      title: "Tahtada grupla, sınıfça davetiye",
      goal: "Kart gruplamayı tahtada sınıfça yap, sonra Word'de birlikte bir davetiye hazırla ve programları karşılaştır.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Tahtadaki bilgisayarda Word ya da LibreOffice Writer"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar. Sıra grupları her kart için 20 saniye konuşur, bir gönüllü yerleştirir.",
        "Öğretmen tahtada Word'ü açar. Arayüz slaytındaki 6 bölüm (sekmeler, hızlı erişim, Giriş sekmesi, cetvel, yazma alanı, durum çubuğu) tahtada gösterilir.",
        "Sınıf bir okul şenliği davetiyesinin metnini söyler, bir gönüllü yazar.",
        "Gönüllüler sırayla gelir: Biri başlığı büyütür, biri rengini değiştirir, biri kalın yapar, biri bir şekil ekler.",
        "Son gönüllü belgeyi Ctrl + S ile kaydeder, sonra Farklı Kaydet → PDF yapar. Sınıf iki uzantıyı yüksek sesle söyler.",
        "Sınıfça tartışın: Okulda internet kesilseydi Word mü, Google Dokümanlar mı çalışırdı? Hangisi ücretsiz?"
      ]
    },
    kagit: {
      title: "Kâğıt davetiye ve program seçimi",
      goal: "Kâğıtta bir davetiye taslağı hazırla, kelime işlemcinin özelliklerini ve programları karşılaştır.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Boya kalemleri"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Herkes çalışma kâğıdının 1. görevinde işleri kelime işlemcinin özellikleriyle eşleştirir.",
        "2. görevde Word ile Google Dokümanlar'ı internet ve ücret açısından karşılaştır.",
        "3. görevdeki kutuya bir davetiye taslağı çiz. Başlığı büyük ve renkli yaz, altına iki cümle ekle.",
        "Taslağının yanına okla not düş: Word'de başlığı büyütmek için hangi sekmeye bakarsın? Kalın yapmak için hangi kısayolu kullanırsın?",
        "Sıra arkadaşınla konuşun ve 4. görevi yazın: Kelime işlemci kâğıt kaleme göre ne kazandırır?"
      ],
      sheet: [
        { h: "1. Her işi kelime işlemcinin özelliğiyle eşleştir: biçimlendirme, düzeltme, ekleme, sayfa düzeni, dönüştürme.", type: "table", head: ["İş", "Özellik"], rows: [["Başlığı büyük ve kırmızı yapmak", ""], ["Yanlış yazılan kelimeyi değiştirmek", ""], ["Ödeve bir resim koymak", ""], ["Kenar boşluğunu ayarlamak", ""], ["Belgeyi PDF olarak kaydetmek", ""]] },
        { h: "2. Word ile Google Dokümanlar'ı karşılaştır.", type: "table", head: ["Soru", "Microsoft Word", "Google Dokümanlar"], rows: [["İnternet gerekir mi?", "", ""], ["Ücretli mi, ücretsiz mi?", "", ""], ["Dosya nerede saklanır?", "", ""]] },
        { h: "3. Davetiye taslağım", type: "box", height: 170 },
        { h: "4. Kelime işlemci, kâğıt ve kaleme göre bize ne kazandırır?", type: "lines", n: 2 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "Davetiyende yalnızca başlık ve bir cümle olsun. Başlığı kalın yapmak için Ctrl + B'ye bas.",
      "Arayüz slaytındaki 6 bölümü ekranda arkadaşınla parmakla göster.",
      "Uzantı kartlarını yalnızca iki türle ayır: .docx ve .pdf."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Davetiyene 2 satır, 2 sütunlu bir tablo ekle: Tarih ve Saat.",
      "Sayfanın yönünü yatay yap ve kenar boşluklarını değiştir. Hangi sekmede buldun?",
      "Davetiyeni bir de .txt olarak kaydet ve Not Defteri'nde aç. Renk ve kalın yazıya ne oldu? Nedenini yaz."
    ] }
  },

  quiz: [
    { q: "Kelime işlemci programı en çok hangi iş için kullanılır?", o: ["Resim çizmek", "Metin yazıp biçimlendirmek", "Video kurgulamak"], a: 1, b: "a", hint: "Programın adında bir ipucu var: kelime.", why: "Kelime işlemci metin yazmak ve biçimlendirmek için kullanılır." },
    { q: "Başlığı büyük ve kırmızı yapmak hangi özelliktir?", o: ["Biçimlendirme", "Sayfa düzeni", "Dönüştürme"], a: 0, b: "a", hint: "Yazının görünüşünü değiştiren özelliği düşün.", why: "Yazı tipi, boyutu ve rengini değiştirmek biçimlendirmedir." },
    { q: "Okulda internet yok, bilgisayarlarda Word kurulu. Ödevi hangi programla yazarız?", o: ["Google Dokümanlar", "Microsoft Word", "İnternetteki yapay zekâ aracı"], a: 1, b: "b", hint: "Hangi program bilgisayara kuruludur ve internet istemez?", why: "Word bilgisayara kuruludur, internetsiz çalışır." },
    { q: "Word'de belgeyi kaydetmek için hangi kısayolu kullanırız?", o: ["Ctrl + Z", "Ctrl + B", "Ctrl + S"], a: 2, b: "c", hint: "Kaydetmenin İngilizcesi \"save\" diye başlar.", why: "Ctrl + S kaydeder, Ctrl + Z geri alır, Ctrl + B kalın yapar." },
    { q: "Google Dokümanlar'ın Word'e göre farkı hangisidir?", o: ["İnternet ve hesap ister", "Bilgisayara kurulur", "Lisans ücreti vardır"], a: 0, b: "ç", hint: "Hangisi tarayıcıda açılıyordu?", why: "Google Dokümanlar ücretsizdir ama internet ve Google hesabı ister." }
  ],

  crossword: [
    { a: "Word", c: "Microsoft'un kelime işlemci programı" },
    { a: "Writer", c: "Pardus'ta hazır gelen LibreOffice kelime işlemcisi" },
    { a: "Biçimlendirme", c: "Yazı tipi, boyutu ve rengini değiştirmek" },
    { a: "Davetiye", c: "Derste Word ile hazırladığımız ilk belge" },
    { a: "Kalın", c: "Ctrl + B yazıyı böyle yapar" },
    { a: "Uzantı", c: ".docx, .odt ve .pdf birer dosya ..." },
    { a: "Cetvel", c: "Word ekranında kenar boşluklarını gösteren bölüm" },
    { a: "Kaynak", c: "Alıntı yapınca belirttiğimiz bilgi" }
  ],

  assessment: {
    tool: "Kontrol listesi (davetiye) ve öz değerlendirme",
    items: [
      "Kelime işlemci programının ne işe yaradığını ve temel özelliklerini sayar. (a)",
      "İşine, internet durumuna ve ücrete göre uygun kelime işlemci programını gerekçesiyle seçer. (b)",
      "Word'de metin yazar, biçimlendirir, şekil ekler, .docx ve PDF olarak kaydeder. (c)",
      "Word ile Google Dokümanlar'ı internet ve ücret açısından karşılaştırır, kelime işlemcinin kâğıt kaleme göre kazandırdığı zamanı açıklar. (ç)",
      "Başkasının yazısını kendi yazısı gibi göstermez, alıntının kaynağını yazar.",
      "Her ölçüt Evet / Kısmen / Henüz değil diye işaretlenir. Sunum sonundaki 4 soru da kullanılabilir."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Büyüklerimiz mektuplarını nasıl yazıyordu (2. slayt)? Dersin konuları (3. slayt)." },
    { m: 15, h: "Kelime işlemci nedir?", d: "Tanım ve temel özellikler (4-6. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler (7. slayt). Dosya uzantıları (8. slayt)." },
    { m: 15, h: "Hangi programı seçelim?", d: "Programlar tablosu, seçim soruları, yapay zekâ destekli yazı araçları (9-12. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Kelime işlemci nerede işimize yarar, başkasının emeğine saygı (13-14. slayt)." },
    { part: "2. ders" },
    { m: 7, h: "Sorular ve öz değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla gösterir, sonra doğru şık açılır. Öz değerlendirme slaytı (15-20. slayt)." },
    { m: 5, h: "Karşılaştırma ve arayüz", d: "Word ve Google Dokümanlar: internet ve ücret (21. slayt). Word ekranının bölümleri (22-23. slayt)." },
    { m: 20, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve davetiye (laboratuvar), sınıfça davetiye (tahta) ya da kâğıt davetiye (bilgisayarsız sınıf). Adımlar 24. slaytta." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Uygulama Microsoft Word ile yapılır. Pardus laboratuvarında Word yoksa aynı adımlar LibreOffice Writer'da yapılır; menü adları Pardus yönergelerinde yazılıdır. Writer belgeleri .odt kaydedilir.",
    "Word lisans gerektirir. Okulun lisansı yoksa öğrencileri Writer'a yönlendirin, bu programın ücretsiz olduğunu karşılaştırmada fırsat olarak kullanın.",
    "Google Dokümanlar ve yapay zekâ yazı araçları internet ve hesap ister, çoğu 13 yaşından küçüklere uygun değildir. Bu derste yalnızca karşılaştırma için anılır, öğrenciye hesap açtırılmaz.",
    "Davetiyede öğrencinin gerçek adresi ya da telefon numarası yazılmaz. Yer olarak \"okul bahçesi\" gibi genel bir yer seçilir.",
    "Kaydedilen davetiye 12. haftada (Kelime İşlemci Dosyası Geliştirme) yeniden açılıp geliştirilebilir."
  ]
});
