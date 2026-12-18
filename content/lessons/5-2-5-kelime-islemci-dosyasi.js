/* 5. Sınıf · Tema 2 · BTY.5.2.5 Kelime işlemci dosyası geliştirebilme
   Süreç bileşenleri: a) kelime işlemci dosyası oluşturur  b) oluşturulan dosyayı belirlenen ölçütler açısından değerlendirir
   Öğretmenin isteğiyle uygulama Microsoft PowerPoint ile (Pardus'ta PowerPoint yoksa LibreOffice Impress); 11. haftadaki Word becerilerinin devamı.
   Slaytlar tools/deste/desteler/5-2-5-kelime-islemci-dosyasi.js destesinden çizildi. Kaynak sunum yok; içerik kazanımdan ve yıllık plandan
   (akran değerlendirmesi, destekleme: İstiklal Marşı'nın ilk iki kıtası, zenginleştirme: engellilerle ilgili dergi) yazıldı. */
BD.lesson({
  id: "5-2-5-kelime-islemci-dosyasi",
  grade: "5", theme: 2, week: 12,
  title: "Kelime İşlemci Dosyası Geliştirme",
  outcome: "BTY.5.2.5",
  covers: ["a", "b"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Geçen hafta Word'de bir davetiye yazdın. Bu hafta daha büyük bir iş var: Sınıfa tasarrufu anlatan dört slaytlık bir dosya! Başlığı, resmi, tablosu olan düzenli bir dosyayı nasıl hazırlarız ve hazır olduğunu nasıl anlarız?",

  // Slaytlar 1600×900 görsel; eşleştirme ve 4 soru sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 12. HAFTA. Kelime İşlemci Dosyası Geliştirme. Dosyayı planlama · PowerPoint'te geliştirme · Değerlendirme." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Sınıfça bir konuyu anlatacağız. İyi bir dosya nasıl hazırlanır? Planla. Ne anlatacağım, kaç slayt olacak? Geliştir. Yaz, biçimlendir, resim ve tablo ekle. Değerlendir. Ölçütlere bak, arkadaşına göster. Geçen hafta Word'de ilk belgemizi yaptık. Bugün aynı becerilerle PowerPoint'te düzenli ve okunaklı bir dosya geliştireceğiz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Planlama. Dosyanın bölümleri. Biçimlendirme. Başlık, yazı, tema. Ekleme. Resim, tablo, slayt numarası. Değerlendirme. Ölçütler ve akran." },
    { img: "04-b1.png", alt: "1. Dosyamı Planlıyorum. Başlamadan önce düşünelim." },
    { img: "05-planla.png", alt: "PLANLAMA. Başlamadan önce kendine sor. Amaç. Dosya ne için? Anlatım, duyuru, ödev? İzleyici. Kim görecek? Arkadaşlar, aileler? Bölümler. Kaç slayt, her slaytta ne var? Bilgi ve kaynak. Bilgi doğru mu, nereden aldım?", b: "a" },
    { img: "06-bolumler.png", alt: "ÖRNEK DOSYA. Dört slaytlık bir dosyanın bölümleri. Damla Damla Tasarruf adlı dört slaytlık örnek dosya. 1 Kapak slaytı: başlık, sınıf, ad; ortada Damla Damla Tasarruf, altında 5-A sınıfı, Aralık. 2 İçerik slaytı: Neden tasarruf? başlığı, kısa maddeler ve su damlası resmi. 3 Tablolu slayt: Sınıfımızın sözleri başlığı ve bir tablo. 4 Kaynak slaytı: Görseller: kendi çizimimiz; Bilgi: Fen bilimleri ders kitabı.", b: "a" },
    { img: "07-b2.png", alt: "2. Dosyamı Geliştiriyorum. PowerPoint'te biçimlendirme ve ekleme." },
    { img: "08-bicimlendir.png", alt: "BİÇİMLENDİRME. Slaytları okunaklı yapalım. Yeni slayt. Giriş → Yeni Slayt. Her konuya bir slayt. Yazı tipi ve boyut. Sade yazı tipi; başlık büyük, metin en az 24. Tema ve renk. Tasarım → Temalar. Açık zemine koyu yazı. Az yazı. Bir slaytta en fazla 4 kısa madde. Başlık. Her slaytın kısa bir başlığı olsun. Düzen. Yazı ve resim birbirinin üstüne binmesin.", b: "a" },
    { img: "09-ekle.png", alt: "EKLEME. Slayta resim, tablo ve slayt numarası ekleyelim. Resim. Ekle → Resimler → Bu Cihaz. Köşesinden tutup boyutlandır. Tablo. Ekle → Tablo. Satır ve sütun sayısını seç. Slayt numarası. Ekle → Slayt Numarası → Tümüne Uygula. Resim olarak 9. ve 10. haftada kendi çizdiğin resmi ya da afişi kullanabilirsin. Başkasının resmini kullanırsan kaynağını yaz.", b: "a" },
    { img: "10-duzen.png", alt: "DÜZEN VE YAZIM. Sırayı düzenleyelim, hataları bulalım. Slayt sırası. Soldaki bölmede slaytı sürükleyerek taşı. Yazım denetimi. Gözden Geçir → Yazım Denetimi (F7). Slayt gösterisi. F5 ile baştan izle, eksikleri bul.", b: "a" },
    { img: "11-sekmeler.png", alt: "POWERPOİNT EKRANI. Hangi iş hangi sekmede? PowerPoint'te 5A_Ayse_Tasarruf.pptx açık. Sekmeler: Dosya, Giriş, Ekle, Tasarım, Geçişler, Gözden Geçir. Solda slayt bölmesinde üç küçük slayt var, ikincisi seçili. Ortadaki slaytta Neden tasarruf? başlığı, üç madde ve su damlası resmi var; söndürrüm kelimesinin altında kırmızı dalgalı çizgi var. Etiketler: 1 Giriş: yeni slayt, yazı tipi, boyut, renk. 2 Ekle: resim, tablo, slayt numarası. 3 Tasarım: tema, arka plan. 4 Gözden Geçir: yazım denetimi (F7). 5 Kırmızı dalgalı çizgi: yazım hatası olabilir. 6 Slayt bölmesi: slaytları sırala. Pardus'taki LibreOffice Impress'te aynı işler menülerdedir: Slayt → Yeni Slayt, Ekle → Görüntü, Araçlar → Yazım Denetimi (F7).", b: "a" },
    {eslestir: {ust: "SEKMEYİ BULALIM",text: "Her işi **PowerPoint'te yapıldığı sekmeyle** eşleştir.",pairs: [["Yeni slayt açmak","Giriş"],["Slayta tablo koymak","Ekle"],["Tema seçmek","Tasarım"],["Yazım hatalarını bulmak","Gözden Geçir"]]},h: "Sekmeyi bulalım",b: "a"},
    { img: "13-kaydet.png", alt: "KAYDETME. Dosyamı iki biçimde kaydederim. .pptx. Düzenlemeye devam edebilirim. Dosya → Farklı Kaydet. Ctrl + S ile sık sık kaydederim. .pdf. Değiştirilemez, her yerde aynı görünür. Farklı Kaydet → Dosya türü: PDF. Paylaşmak ve yazdırmak için. Dosya adı örneği: 5A_Ayse_Tasarruf.pptx. Boşluk yerine alt çizgi kullan.", b: "a" },
    { img: "14-b3.png", alt: "3. Dosyamı Değerlendiriyorum. Ölçütler ve akran değerlendirmesi." },
    { img: "15-olcutler.png", alt: "DEĞERLENDİRME ÖLÇÜTLERİ. Dosyam hazır mı? Altı ölçüt: İçerik: konuya uygun, bilgiler doğru. Düzen: her slaytın başlığı var, sıra mantıklı. Okunurluk: az yazı, büyük harf, renkler okunuyor. Ekler: resim ve tablo konuyla ilgili, kaynak slaytı var. Yazım: yazım hatası yok, noktalama doğru. Dosya: anlaşılır adla kaydedildi, PDF'si var.", b: "b" },
    { img: "16-akran.png", alt: "AKRAN DEĞERLENDİRMESİ. Arkadaşımın dosyasına bakıyorum: 2 yıldız, 1 dilek. İzle. Arkadaşının dosyasını F5 ile izle. 2 yıldız. Beğendiğin iki şeyi yaz. 1 dilek. Geliştirebileceği bir şey öner. Düzelt. Önerilere göre dosyanı geliştir. Öneriyi nazikçe söyleriz: “Başlığın daha büyük olursa arkadan da okunur.”", b: "b" },
    { img: "17-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Hemen yazmaya başlamak","Dosyanın amacını ve izleyicisini düşünmek","Önce temayı seçmek","Dosyayı PDF yapmak"],ok: 1,why: "Başlamadan önce dosyanın ne için olduğunu ve kimin göreceğini düşünürüz; slaytları buna göre planlarız."},h: "Bir dosya hazırlarken ilk ne yaparız?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Giriş","Tasarım","Ekle","Gözden Geçir"],ok: 2,why: "Resim, tablo ve slayt numarası Ekle sekmesinden eklenir."},h: "PowerPoint'te slayta tablo eklemek için hangi sekmeyi açarız?",b: "a"},
    {soru: {ust: "SORU 3 / 4",opts: ["Resmi büyütürüm","Temayı değiştiririm","Dosyayı kapatırım","Kelimeyi kontrol eder, yanlışsa düzeltirim"],ok: 3,why: "Kırmızı dalgalı çizgi yazım hatası olabileceğini gösterir; kelimeyi kontrol eder, F7 ile yazım denetimi yaparız."},h: "Bir kelimenin altında kırmızı dalgalı çizgi var. Ne yaparsın?",b: "b"},
    {soru: {ust: "SORU 4 / 4",opts: ["Dosyan çok kötü olmuş.","Başlığın daha büyük olursa arkadan da okunur.","Hiçbir şey söylemem.","Benimki daha güzel."],ok: 1,why: "Akran değerlendirmesinde öneriyi nazikçe ve ölçüte bakarak söyleriz."},h: "Arkadaşının dosyasına bir dilek yazacaksın. Hangisi uygun?",b: "b"},
    { img: "22-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Bir dosyayı amacına ve izleyicisine göre planlayabilirim. PowerPoint'te slayt ekleyip biçimlendirebilir, resim ve tablo koyabilirim. Dosyamı .pptx ve PDF olarak kaydedebilirim. Dosyamı ölçütlerle değerlendirip arkadaşıma nazikçe öneri verebilirim." },
    { img: "23-powerpoint-impress.png", alt: "KARŞILAŞTIRALIM. Microsoft PowerPoint ve LibreOffice Impress. Microsoft PowerPoint. İnternetsiz çalışır. Ücretli: lisans gerekir. Windows ve Mac. Kaydeder: .pptx. LibreOffice Impress. İnternetsiz çalışır. Ücretsiz, açık kaynak. Pardus'ta hazır, Windows'a da kurulur. Kaydeder: .odp, .pptx da açar. İki programda da aynı işleri yaparız; yalnızca düğme ve menü yerleri biraz farklıdır.", b: "b" },
    { img: "24-b4.png", alt: "4. Uygulama: Damla Damla Tasarruf. PowerPoint'te dört slaytlık bir dosya geliştirelim." },
    { img: "25-adimlar.png", alt: "UYGULAMA. Dosyam: Damla Damla Tasarruf. Planla. Konu, izleyici, 4 slayt. Slaytlar. Kapak, içerik, tablo, kaynak. Biçimlendir. Tema, boyut, renk. Ekle. Resim, tablo, slayt no. Denetle, kaydet. F7, sonra .pptx ve PDF. Bitirince F5 ile baştan izle, ölçütlerle kendine bak, sonra arkadaşınla 2 yıldız 1 dilek yapın.", b: "a", end: true }
    // DESTE-BITIR
  ],

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Sekmeler: Bu işi PowerPoint'te hangi sekmede yaparız?", ipucu: "Yeni slayt ve yazının görünüşü Giriş'te, slayta konan şeyler Ekle'de, tema Tasarım'da, hata bulma Gözden Geçir'de.",
      gruplar: ["Giriş", "Ekle", "Tasarım", "Gözden Geçir"],
      kartlar: [
        ["Yeni slayt açmak", 0, "Yeni Slayt düğmesi Giriş sekmesindedir."],
        ["Başlığı ortalamak", 0, "Hizalama düğmeleri Giriş sekmesindedir."],
        ["Resim koymak", 1, "Resimler Ekle sekmesinden eklenir."],
        ["Tablo eklemek", 1, "Tablo Ekle sekmesindedir."],
        ["Tema seçmek", 2, "Temalar Tasarım sekmesindedir."],
        ["Arka planı değiştirmek", 2, "Arka planı biçimlendir Tasarım sekmesindedir."],
        ["Yazım hatalarını bulmak", 3, "Yazım denetimi Gözden Geçir sekmesindedir (F7)."],
        ["Yorum eklemek", 3, "Yorumlar Gözden Geçir sekmesindedir."]
      ] },
    { baslik: "Ölçütler: Bu dosya ölçüte uyuyor mu?", ipucu: "Kontrol listesini hatırla: içerik, düzen, okunurluk, ekler, yazım, dosya.",
      gruplar: ["Ölçüte uygun", "Geliştirilmeli"],
      kartlar: [
        ["Her slaytın kısa bir başlığı var", 0, "Başlık slaytın ne anlattığını söyler."],
        ["Son slaytta kaynaklar yazıyor", 0, "Kaynak yazmak başkasının emeğine saygıdır."],
        ["Bir slaytta 3-4 kısa madde", 0, "Az yazı arkadan da okunur."],
        ["Dosya adı 5A_Ayse_Tasarruf.pptx", 0, "Ad, kimin ve ne olduğunu söylüyor."],
        ["Sarı zemine beyaz yazı", 1, "Açık zemine koyu yazı daha kolay okunur."],
        ["Altı kırmızı çizili kelimeler duruyor", 1, "Yazım hataları düzeltilmeli."],
        ["Slaytı dolduran uzun paragraf", 1, "Uzun yazı slaytta okunmaz."],
        ["Dosya adı Sunu1.pptx", 1, "Bu adla dosyanın ne olduğu anlaşılmaz."]
      ] },
    { baslik: "Kaydetme: .pptx mi, .pdf mi?", ipucu: "Dosyayı değiştirmeye devam edecek misin, yoksa değişmeden paylaşılacak mı?",
      gruplar: [".pptx", ".pdf"],
      kartlar: [
        ["Yarın yazmaya devam edeceğim", 0, "Düzenlemeye devam etmek için .pptx kaydederiz."],
        ["Arkadaşımın önerisiyle düzelteceğim", 0, "Değiştireceğimiz dosya .pptx kalır."],
        ["Bir slayt daha ekleyeceğim", 0, ".pptx dosyası düzenlenebilir."],
        ["Panoya asılmak için yazdırılacak", 1, "PDF her yerde aynı görünür."],
        ["Öğretmene değişmeden gönderilecek", 1, "PDF değiştirilemez."],
        ["Her bilgisayarda aynı görünmeli", 1, "PDF her bilgisayarda aynı açılır."]
      ] }
  ] },

  notebook: [
    { t: "Dosya hazırlamadan önce <mark>planlarım</mark>: Amaç ne, kim izleyecek, kaç slayt ve hangi slaytlar olacak?", b: "a" },
    { t: "PowerPoint'te <mark>Giriş</mark> sekmesinden yeni slayt açar ve yazıyı biçimlendiririm. <mark>Ekle</mark> sekmesinden resim, tablo ve slayt numarası eklerim.", b: "a" },
    { t: "<mark>Tasarım</mark> sekmesinden tema seçerim. <mark>F7</mark> ile yazım hatalarını bulurum, <mark>F5</mark> ile dosyamı baştan izlerim.", b: "a" },
    { t: "Dosyamı <mark>.pptx</mark> (düzenlemek için) ve <mark>.pdf</mark> (paylaşmak için) olarak kaydederim.", b: "a" },
    { t: "Dosyamı <mark>ölçütlerle</mark> değerlendiririm: içerik, düzen, okunurluk, ekler, yazım, dosya. Arkadaşıma <mark>2 yıldız 1 dilek</mark> yazarım.", b: "b" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Dosyamı planlıyorum" },
    { dl: [
      ["Amaç", "Dosya ne için? Bir konuyu anlatmak, tanıtmak, duyurmak."],
      ["İzleyici", "Kim izleyecek? Arkadaşlar, aileler, öğretmenler."],
      ["Slaytlar", "Kapak, içerik, tablolu slayt, kaynak slaytı."],
      ["Bilgi ve kaynak", "Bilgi doğru mu? Nereden aldım?"]
    ] },
    { h: "Dosyamı geliştiriyorum" },
    { tablo: { bas: ["İş", "PowerPoint'te nerede?"], satir: [
      ["Yeni slayt, yazı tipi, boyut, renk, hizalama", "Giriş sekmesi"],
      ["Resim", "Ekle → Resimler → Bu Cihaz"],
      ["Tablo", "Ekle → Tablo"],
      ["Slayt numarası", "Ekle → Slayt Numarası → Tümüne Uygula"],
      ["Tema, arka plan", "Tasarım sekmesi"],
      ["Yazım denetimi", "Gözden Geçir → Yazım Denetimi (F7)"],
      ["Slayt gösterisi", "F5 (baştan başlatır)"]
    ] } },
    { ul: ["Her slaytın kısa bir başlığı olur.", "Bir slayta 3-4 kısa madde yazarım, uzun paragraf yazmam.", "Az ve uyumlu renk kullanırım: açık zemine koyu yazı.", "Kırmızı dalgalı çizgi yazım hatası olabilir, kontrol ederim."] },
    { cols: [
      ["<b>.pptx</b>", "Düzenlemeye devam ederim.", "Dosya → Farklı Kaydet", "Ctrl + S ile sık sık kaydederim."],
      ["<b>.pdf</b>", "Değiştirilemez, her yerde aynı görünür.", "Farklı Kaydet → Kayıt türü: PDF", "Paylaşmak ve yazdırmak için."]
    ] },
    { p: "Dosya adı örneği: <b>5A_Ayse_Tasarruf.pptx</b>. Pardus'ta LibreOffice Impress'te yeni slayt <b>Slayt</b> menüsünde, resim ve tablo <b>Ekle</b> menüsünde, yazım denetimi <b>Araçlar</b> menüsündedir (F7). Impress dosyayı <b>.odp</b> olarak kaydeder." },
    { h: "Dosyamı değerlendiriyorum" },
    { tablo: { bas: ["Ölçüt", "Kendime sorarım"], satir: [
      ["İçerik", "Konuya uygun mu, bilgiler doğru mu?"],
      ["Düzen", "Her slaytın başlığı var mı, sıra mantıklı mı?"],
      ["Okunurluk", "Yazı az ve büyük mü, renkler okunuyor mu?"],
      ["Ekler", "Resim ve tablo konuyla ilgili mi, kaynak slaytı var mı?"],
      ["Yazım", "Yazım hatası yok mu, noktalama doğru mu?"],
      ["Dosya", "Anlaşılır adla kaydettim mi, PDF'si var mı?"]
    ] } },
    { p: "<b>Akran değerlendirmesi: 2 yıldız, 1 dilek.</b> Arkadaşımın dosyasında beğendiğim iki şeyi ve geliştirebileceği bir şeyi nazikçe yazarım. Örnek: \"Başlığın daha büyük olursa arkadan da okunur.\"" }
  ],

  // Oyun bölümü şu an kapalı (app.js EK_BOLUM); açılırsa balon oyunu çıkar.
  sort: {
    title: "Hangi sekmede?",
    intro: "Her işi PowerPoint'teki doğru sekmeye yerleştir.",
    oyun: "balon",
    b: "a",
    cats: ["Giriş", "Ekle", "Tasarım", "Gözden Geçir"],
    items: [
      { t: "Yeni slayt aç", c: 0 }, { t: "Başlığı ortala", c: 0 },
      { t: "Resim koy", c: 1 }, { t: "Tablo ekle", c: 1 },
      { t: "Tema seç", c: 2 }, { t: "Arka planı değiştir", c: 2 },
      { t: "Yazım denetimi", c: 3 }, { t: "Yorum ekle", c: 3 }
    ]
  },

  activities: {
    lab: {
      title: "Damla Damla Tasarruf dosyam",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra PowerPoint'te dört slaytlık bir dosya geliştir, ölçütlerle değerlendir ve arkadaşının önerisiyle düzelt.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar", "9. ya da 10. haftada kaydedilen resim (yoksa Paint'te yeni bir çizim)"],
      b: ["a", "b"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: sekmeler, ölçütler, .pptx mi .pdf mi.",
        { t: "PowerPoint'i aç ve boş bir sunu başlat.", windows: "Başlat'a PowerPoint yaz, Microsoft PowerPoint'i aç, Boş Sunu'ya tıkla.", pardus: "Pardus'ta PowerPoint yoksa Uygulamalar → Ofis → LibreOffice Impress'i aç. Adımlar aynıdır." },
        { t: "Dört slaytı planla: kapak, içerik, tablolu slayt, kaynak slaytı. Kapak slaytına Damla Damla Tasarruf başlığını ve adını yaz. Üç yeni slayt aç ve her birine kısa bir başlık yaz.", windows: "Giriş → Yeni Slayt'a üç kez bas. Başlık kutusuna tıklayıp yaz.", pardus: "Slayt → Yeni Slayt'a üç kez bas. Başlık kutusuna tıklayıp yaz." },
        { t: "Bir tema seç. İçerik slaytına 3-4 kısa madde yaz, başlığı büyüt ve renklendir.", windows: "Tasarım sekmesinden bir tema seç. Giriş sekmesinde boyut kutusuna 40 yaz, renk düğmesinden bir renk seç.", pardus: "Sağdaki Ana Sayfalar panelinden bir tasarım seç. Biçimlendirme çubuğunda boyut kutusuna 40 yaz, yazı rengini seç." },
        { t: "İçerik slaytına kendi resmini ekle. Altına \"Görsel: kendi çizimim\" yaz.", windows: "Ekle → Resimler → Bu Cihaz'a bas, resmini seç, köşesinden tutup boyutunu ayarla.", pardus: "Ekle → Görüntü'ye bas, resmini seç, köşesinden tutup boyutunu ayarla." },
        { t: "Üçüncü slayta iki sütunlu, üç satırlı bir tablo ekle: Nerede? ve Ne yaparım? Sonra tüm slaytlara slayt numarası koy.", windows: "Ekle → Tablo'ya bas, 2 x 3 kareyi seç. Slayt numarası için Ekle → Slayt Numarası, kutuyu işaretle, Tümüne Uygula.", pardus: "Ekle → Tablo'ya bas, 2 sütun 3 satır yaz. Slayt numarası için Ekle → Slayt Numarası, kutuyu işaretle, Tümüne Uygula." },
        { t: "Son slayta kaynaklarını yaz. Yazım denetimi yap, sonra dosyanı 5A_Adin_Tasarruf adıyla kaydet ve PDF'sini de al.", windows: "F7'ye bas ve önerilere bak. Dosya → Farklı Kaydet ile Belgeler'e kaydet. PDF için Kayıt türü listesinden PDF'yi seç.", pardus: "F7'ye bas ve önerilere bak. Dosya → Farklı Kaydet ile Belgeler'e kaydet. PDF için Dosya → PDF Olarak Dışa Aktar." },
        "F5 ile dosyanı baştan izle ve ölçütlerle kendine bak. Sonra yanındaki arkadaşınla bilgisayar değiştirin, birbirinize 2 yıldız 1 dilek söyleyin.",
        "Arkadaşının dileğine göre dosyanda bir şeyi düzelt ve Ctrl + S ile yeniden kaydet."
      ]
    },
    tahta: {
      title: "Sınıfça dosya, sınıfça değerlendirme",
      goal: "Kart gruplamayı tahtada yap, sonra PowerPoint'te sınıfça dört slaytlık bir dosya geliştir ve ölçütlerle değerlendir.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Tahtadaki bilgisayarda PowerPoint ya da LibreOffice Impress"],
      b: ["a", "b"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar. Sıra grupları her kart için 20 saniye konuşur, bir gönüllü yerleştirir.",
        "Sınıf dosyanın konusunu, izleyicisini ve dört slaytını söyler. Öğretmen tahtanın kenarına plan olarak yazar.",
        "Gönüllüler sırayla gelir: Biri kapak slaytını yazar, biri yeni slayt açıp başlık yazar, biri tema seçer.",
        "Bir gönüllü Ekle sekmesinden tablo ekler, sınıf tabloya ne yazılacağını söyler. Başka bir gönüllü slayt numarası koyar.",
        "Bir gönüllü F7 ile yazım denetimi yapar. Sınıf kırmızı çizili kelimeleri birlikte düzeltir, sonra F5 ile dosya baştan izlenir.",
        "Sınıf altı ölçütü tek tek okur. Her ölçüt için parmakla 1 (geliştirilmeli) ya da 2 (uygun) gösterilir, 1 çıkan ölçüt birlikte düzeltilir."
      ]
    },
    kagit: {
      title: "Slayt taslağı ve akran değerlendirmesi",
      goal: "Kâğıtta dört slaytlık bir dosya planla ve slaytlarını çiz, arkadaşının taslağını ölçütlerle değerlendir.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Boya kalemleri"],
      b: ["a", "b"],
      steps: [
        "Çalışma kâğıdının 1. görevinde dosyanın amacını, izleyicisini ve dört slaytını yaz.",
        "2. görevdeki kutuyu dörde böl ve slaytlarını çiz: kapak, içerik, tablolu slayt, kaynak slaytı. Her slayta başlık ve slayt numarası koy.",
        "Taslağının yanına oklarla not düş: Bu işi PowerPoint'te hangi sekmeyle yaparsın?",
        "Sıra arkadaşınla kâğıtları değiştirin. 3. görevdeki ölçütlerle arkadaşının taslağına bak.",
        "4. görevde arkadaşına 2 yıldız 1 dilek yaz. Kâğıdını geri al ve dileğe göre taslağında bir şeyi düzelt."
      ],
      sheet: [
        { h: "1. Dosyamın planı: Amacı ne, kim izleyecek, hangi slaytlar olacak?", type: "lines", n: 3 },
        { h: "2. Slayt taslağım (kutuyu dörde böl: kapak, içerik, tablo, kaynak)", type: "box", height: 220 },
        { h: "3. Arkadaşımın taslağı ölçüte uyuyor mu? Evet ya da Hayır yaz.", type: "table", head: ["Ölçüt", "Evet / Hayır"], rows: [["Her slaytın başlığı var mı?", ""], ["Slaytlarda yazı az ve kısa mı?", ""], ["Resim konuyla ilgili mi?", ""], ["Kaynak slaytı var mı?", ""]] },
        { h: "4. Arkadaşıma 2 yıldız 1 dilek", type: "lines", n: 3 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "İstiklal Marşı'nın ilk iki kıtasını PowerPoint'te iki slayta yaz: her slayta bir kıta. Başlığı büyüt ve ortala.",
      "Dosyan yalnızca kapak, bir içerik slaytı ve bir resimden oluşsun.",
      "Ölçütlerden yalnızca üçüne bak: başlık, okunurluk, yazım."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "3 Aralık Dünya Engelliler Günü için 3 sayfalık (3 slaytlık) bir dergi hazırla: kapak, bir yazı ve bir tablo. Her slayta slayt numarası koy.",
      "Dosyana madde işaretli bir \"Tasarruf ipuçları\" slaytı ekle.",
      "Slaytlar arasına geçiş ekle (Geçişler sekmesi). Hepsine aynı geçişi uygula; çok fazla hareket dikkati dağıtır mı?"
    ] }
  },

  quiz: [
    { q: "Bir dosya hazırlarken ilk ne yaparız?", o: ["Temayı seçeriz", "Amacını ve izleyicisini düşünürüz", "PDF olarak kaydederiz"], a: 1, b: "a", hint: "Yazmaya başlamadan önce neyi bilmemiz gerekir?", why: "Dosyanın ne için olduğunu ve kimin izleyeceğini bilirsek slaytları doğru planlarız." },
    { q: "PowerPoint'te slayta tablo eklemek için hangi sekmeyi açarız?", o: ["Ekle", "Tasarım", "Giriş"], a: 0, b: "a", hint: "Slayta yeni bir şey konuyor.", why: "Resim, tablo ve slayt numarası Ekle sekmesinden eklenir." },
    { q: "Dosyayı kimse değiştiremesin ve her yerde aynı görünsün istiyorsun. Hangi biçimde kaydedersin?", o: [".pptx", ".txt", ".pdf"], a: 2, b: "a", hint: "Paylaşmak ve yazdırmak için hangi biçimi kullanıyorduk?", why: "PDF değiştirilemez ve her bilgisayarda aynı görünür." },
    { q: "Bir kelimenin altında kırmızı dalgalı çizgi var. Ne yaparsın?", o: ["Kelimeyi kontrol eder, yanlışsa düzeltirim", "Temayı değiştiririm", "Dosyayı kapatırım"], a: 0, b: "b", hint: "Bu çizgi neyi haber verir?", why: "Kırmızı dalgalı çizgi yazım hatası olabileceğini gösterir." },
    { q: "Arkadaşının dosyasına bir dilek yazacaksın. Hangisi uygun?", o: ["Dosyan çok kötü olmuş.", "Başlığın daha büyük olursa arkadan da okunur.", "Benimki daha güzel."], a: 1, b: "b", hint: "Dilek, nazik ve işe yarar bir öneridir.", why: "Öneriyi nazikçe ve bir ölçüte bakarak söyleriz." }
  ],

  crossword: [
    { a: "Slayt", c: "Sunudaki her bir sayfa" },
    { a: "Tablo", c: "Ekle sekmesinden eklenen satır ve sütunlar" },
    { a: "Ekle", c: "Resim ve slayt numarası bu sekmede" },
    { a: "Tema", c: "Tasarım sekmesinden seçilen hazır renk ve yazı uyumu" },
    { a: "Ölçüt", c: "Dosyayı değerlendirirken baktığımız kural" },
    { a: "Dilek", c: "2 yıldız 1 ...: akran değerlendirmesi" },
    { a: "Başlık", c: "Her slaytın en üstündeki kısa yazı" },
    { a: "Tasarruf", c: "Dosyamızın konusu: damla damla ..." }
  ],

  assessment: {
    tool: "Dijital değerlendirme ölçeği (6 ölçüt) ve akran değerlendirmesi (2 yıldız 1 dilek)",
    items: [
      "Dosyanın amacını, izleyicisini ve slaytlarını planlar. (a)",
      "PowerPoint'te slayt ekler ve metni biçimlendirir: başlık, tema, boyut, renk. (a)",
      "Dosyaya resim, tablo ve slayt numarası ekler; .pptx ve PDF olarak kaydeder. (a)",
      "Dosyasını içerik, düzen, okunurluk, ekler, yazım ve dosya ölçütleriyle değerlendirir. (b)",
      "Arkadaşının dosyasına nazik ve ölçüte dayalı bir öneri yazar, aldığı öneriyle dosyasını geliştirir. (b)",
      "Her ölçüt 3 düzeyde puanlanır: 3 tam, 2 kısmen, 1 geliştirilmeli."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Sınıfça bir konu anlatılacak (2. slayt): iyi bir dosya nasıl hazırlanır? Dersin konuları (3. slayt)." },
    { m: 8, h: "Dosyamı planlıyorum", d: "Amaç, izleyici, slaytlar, bilgi ve kaynak; örnek dosyanın dört slaytı (4-6. slayt)." },
    { m: 17, h: "Dosyamı geliştiriyorum", d: "Biçimlendirme, ekleme, slayt düzeni, yazım denetimi ve PowerPoint sekmeleri (7-11. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler (12. slayt). .pptx ve PDF (13. slayt)." },
    { m: 10, h: "Dosyamı değerlendiriyorum", d: "Altı ölçüt ve 2 yıldız 1 dilek (14-16. slayt). Sunum sonundaki 4 soru ve öz değerlendirme (17-22. slayt)." },
    { part: "2. ders" },
    { m: 3, h: "Karşılaştırma", d: "PowerPoint ve LibreOffice Impress (23. slayt), uygulama adımları (24-25. slayt)." },
    { m: 29, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve Damla Damla Tasarruf dosyası (laboratuvar), sınıfça dosya (tahta) ya da slayt taslağı (bilgisayarsız sınıf). Son 8 dakika akran değerlendirmesi ve düzeltme." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Bu hafta 11. haftanın devamıdır. Öğretmenin isteğiyle uygulama Microsoft PowerPoint ile yapılır; kazanım (BTY.5.2.5) aynıdır: öğrenci bir dosya oluşturur ve ölçütlerle değerlendirir. Pardus laboratuvarında PowerPoint yoksa aynı adımlar LibreOffice Impress'te yapılır, yönergeler Pardus satırlarında yazılıdır.",
    "Öğrenciler resim olarak 9. haftada kaydettikleri İlk Görsel Çalışmam.png ya da 10. haftadaki afişlerini kullanabilir. İnternetten resim indirilmez.",
    "Yıllık plandaki destekleme etkinliği (İstiklal Marşı'nın ilk iki kıtası) ve zenginleştirme etkinliği (3 Aralık Dünya Engelliler Günü dergisi) farklılaştırma kartlarına konmuştur.",
    "Akran değerlendirmesinde öğrencilere önce nazik öneri örnekleri verin. Öneriler dosyaya yöneliktir, kişiye değil.",
    "Dosyaların PDF'leri sınıf panosu için yazdırılabilir. Okul bilgisayarlarında Derin Dondurucu varsa dosyaları ders bitmeden toplayın."
  ]
});
