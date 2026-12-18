/* 5. Sınıf · Tema 2 · BTY.5.2.5 Kelime işlemci dosyası geliştirebilme
   Süreç bileşenleri: a) kelime işlemci dosyası oluşturur  b) oluşturulan dosyayı belirlenen ölçütler açısından değerlendirir
   11. haftanın devamı: uygulama Microsoft Word ile (Pardus'ta Word yoksa LibreOffice Writer).
   Slaytlar tools/deste/desteler/5-2-5-kelime-islemci-dosyasi.js destesinden çizildi. Kaynak sunum yok; içerik kazanımdan ve yıllık plandan
   (akran değerlendirmesi, destekleme: İstiklal Marşı'nın ilk iki kıtası, zenginleştirme: engellilerle ilgili dergi) yazıldı. */
BD.lesson({
  id: "5-2-5-kelime-islemci-dosyasi",
  grade: "5", theme: 2, week: 12,
  title: "Kelime İşlemci Dosyası Geliştirme",
  outcome: "BTY.5.2.5",
  covers: ["a", "b"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Geçen hafta Word'de bir davetiye yazdın. Bu hafta daha büyük bir iş var: Sınıf panosuna asılacak bir bülten! Başlığı, resmi, tablosu olan düzenli bir belgeyi nasıl hazırlarız ve hazır olduğunu nasıl anlarız?",

  // Slaytlar 1600×900 görsel; eşleştirme ve 4 soru sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 12. HAFTA. Kelime İşlemci Dosyası Geliştirme. Belgeyi planlama · Biçimlendirme · Resim ve tablo · Değerlendirme." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Sınıf bültenimiz panoya asılacak. İyi bir belge nasıl olur? Planla. Ne anlatacağım, hangi bölümler olacak? Geliştir. Yaz, biçimlendir, resim ve tablo ekle. Değerlendir. Ölçütlere bak, arkadaşına göster. Geçen hafta Word'de ilk belgemizi yaptık. Bugün tek sayfalık, düzenli ve okunaklı bir belge geliştireceğiz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Planlama. Belgenin bölümleri. Biçimlendirme. Başlık, paragraf, hizalama. Ekleme. Resim, tablo, sayfa numarası. Değerlendirme. Ölçütler ve akran." },
    { img: "04-b1.png", alt: "1. Belgemi Planlıyorum. Yazmadan önce düşünelim." },
    { img: "05-planla.png", alt: "PLANLAMA. Yazmaya başlamadan önce kendine sor. Amaç. Belge ne için? Bülten, ödev, davetiye? Okuyucu. Kim okuyacak? Arkadaşlar, aileler? Bölümler. Başlık, alt başlıklar, resim, tablo. Bilgi ve kaynak. Bilgi doğru mu, nereden aldım?", b: "a" },
    { img: "06-bolumler.png", alt: "ÖRNEK BELGE. Bir belgenin bölümleri. Örnek belge: 5-A sınıfının Damla Damla Tasarruf bülteni. En üstte mavi, ortalanmış başlık; Neden tasarruf? alt başlığı ve yanında su damlası resmi olan bir paragraf; Sınıfımızın sözleri alt başlığı altında Nerede? ve Ne yaparım? sütunlu bir tablo: Lavabo, musluğu kapatırım; Sınıf, çıkarken ışığı söndürürüm. En altta Görsel: kendi çizimimiz ve Sayfa 1. Etiketler: 1 Başlık: büyük, renkli, ortada. 2 Alt başlık: bölümleri ayırır. 3 Resim: konuyla ilgili, kaynağı yazılı. 4 Tablo: bilgiyi düzenli gösterir. 5 Kaynak ve sayfa numarası: belgenin sonunda.", b: "a" },
    { img: "07-b2.png", alt: "2. Belgemi Geliştiriyorum. Word'de biçimlendirme ve ekleme." },
    { img: "08-bicimlendir.png", alt: "BİÇİMLENDİRME. Metni okunaklı yapalım. Yazı tipi ve boyut. Sade bir yazı tipi; başlık büyük, metin 12-14. Renk. Az ve uyumlu renk; açık zemine koyu yazı. Hizalama. Başlık ortada, paragraf iki yana ya da sola. Madde işareti. Sıralı bilgiyi madde madde yaz. Satır aralığı. Satırlar sıkışık durmasın. Alt başlık. Her bölüme kısa bir başlık.", b: "a" },
    { img: "09-ekle.png", alt: "EKLEME. Belgeye resim, tablo ve sayfa numarası ekleyelim. Resim. Ekle → Resimler → Bu Cihaz. Sonra Metni Kaydır ile yerleştir. Tablo. Ekle → Tablo. Satır ve sütun sayısını seç. Sayfa numarası. Ekle → Sayfa Numarası → Sayfanın Altı. Resim olarak 9. ve 10. haftada kendi çizdiğin resmi ya da afişi kullanabilirsin. Başkasının resmini kullanırsan kaynağını yaz.", b: "a" },
    { img: "10-duzen.png", alt: "SAYFA DÜZENİ VE YAZIM. Sayfayı düzenleyelim, hataları bulalım. Kenar boşlukları. Düzen → Kenar Boşlukları → Normal. Sayfa yönü. Düzen → Yönlendirme: dikey ya da yatay. Yazım denetimi. Gözden Geçir → Yazım (F7). Kırmızı dalgalı çizgiye bak.", b: "a" },
    { img: "11-sekmeler.png", alt: "WORD EKRANI. Hangi iş hangi sekmede? Word'de 5A_Ayse_Bulten.docx açık. Sekmeler: Dosya, Giriş, Ekle, Tasarım, Düzen, Gözden Geçir. Sayfada Damla Damla Tasarruf başlığı, bir paragraf ve altında resim ile tablo var; paragraftaki dikatli kelimesinin altında kırmızı dalgalı çizgi var. Etiketler: 1 Giriş: yazı tipi, boyut, renk, hizalama, madde işareti. 2 Ekle: resim, tablo, sayfa numarası. 3 Düzen: kenar boşlukları, sayfa yönü. 4 Gözden Geçir: yazım denetimi (F7). 5 Kırmızı dalgalı çizgi: yazım hatası olabilir. Pardus'taki LibreOffice Writer'da aynı işler menülerdedir: Biçim, Ekle, Tablo, Araçlar → Yazım Denetimi (F7).", b: "a" },
    {eslestir: {ust: "SEKMEYİ BULALIM",text: "Her işi **Word'de yapıldığı sekmeyle** eşleştir.",pairs: [["Başlığı ortalamak","Giriş"],["Belgeye tablo koymak","Ekle"],["Sayfayı yatay çevirmek","Düzen"],["Yazım hatalarını bulmak","Gözden Geçir"]]},h: "Sekmeyi bulalım",b: "a"},
    { img: "13-kaydet.png", alt: "KAYDETME. Belgemi iki biçimde kaydederim. .docx. Düzenlemeye devam edebilirim. Dosya → Farklı Kaydet. Ctrl + S ile sık sık kaydederim. .pdf. Değiştirilemez, her yerde aynı görünür. Farklı Kaydet → Kayıt türü: PDF. Paylaşmak ve yazdırmak için. Dosya adı örneği: 5A_Ayse_Bulten.docx. Boşluk yerine alt çizgi kullan.", b: "a" },
    { img: "14-b3.png", alt: "3. Belgemi Değerlendiriyorum. Ölçütler ve akran değerlendirmesi." },
    { img: "15-olcutler.png", alt: "DEĞERLENDİRME ÖLÇÜTLERİ. Belgem hazır mı? Altı ölçüt: İçerik: konuya uygun, bilgiler doğru. Düzen: başlık, alt başlık ve paragraflar belirgin. Okunurluk: yazı tipi sade, boyut yeterli, renkler okunuyor. Ekler: resim ve tablo konuyla ilgili, kaynağı yazılı. Yazım: yazım hatası yok, noktalama doğru. Dosya: anlaşılır adla kaydedildi, PDF'si var.", b: "b" },
    { img: "16-akran.png", alt: "AKRAN DEĞERLENDİRMESİ. Arkadaşımın belgesine bakıyorum: 2 yıldız, 1 dilek. Oku. Arkadaşının belgesini ölçütlerle oku. 2 yıldız. Beğendiğin iki şeyi yaz. 1 dilek. Geliştirebileceği bir şey öner. Düzelt. Önerilere göre belgeni geliştir. Öneriyi nazikçe söyleriz: “Başlığın daha büyük olursa uzaktan okunur.”", b: "b" },
    { img: "17-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Hemen yazmaya başlamak","Belgenin amacını ve okuyucusunu düşünmek","Önce renkleri seçmek","Dosyayı PDF yapmak"],ok: 1,why: "Yazmadan önce belgenin ne için olduğunu ve kimin okuyacağını düşünürüz; bölümleri buna göre planlarız."},h: "Bir belge hazırlarken ilk ne yaparız?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Giriş","Düzen","Ekle","Gözden Geçir"],ok: 2,why: "Resim, tablo ve sayfa numarası Ekle sekmesinden eklenir."},h: "Word'de belgeye tablo eklemek için hangi sekmeyi açarız?",b: "a"},
    {soru: {ust: "SORU 3 / 4",opts: ["Resmi büyütürüm","Yazı rengini değiştiririm","Belgeyi kapatırım","Kelimeyi kontrol eder, yanlışsa düzeltirim"],ok: 3,why: "Kırmızı dalgalı çizgi yazım hatası olabileceğini gösterir; kelimeyi kontrol eder, F7 ile yazım denetimi yaparız."},h: "Bir kelimenin altında kırmızı dalgalı çizgi var. Ne yaparsın?",b: "b"},
    {soru: {ust: "SORU 4 / 4",opts: ["Belgen çok kötü olmuş.","Başlığın daha büyük olursa uzaktan okunur.","Hiçbir şey söylemem.","Benimki daha güzel."],ok: 1,why: "Akran değerlendirmesinde öneriyi nazikçe ve ölçüte bakarak söyleriz."},h: "Arkadaşının belgesine bir dilek yazacaksın. Hangisi uygun?",b: "b"},
    { img: "22-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Bir belgeyi amacına ve okuyucusuna göre planlayabilirim. Word'de metni biçimlendirip resim, tablo ve sayfa numarası ekleyebilirim. Belgemi .docx ve PDF olarak kaydedebilirim. Belgemi ölçütlerle değerlendirip arkadaşıma nazikçe öneri verebilirim." },
    { img: "23-word-writer.png", alt: "KARŞILAŞTIRALIM. Microsoft Word ve LibreOffice Writer. Microsoft Word. İnternetsiz çalışır. Ücretli: lisans gerekir. Windows ve Mac. Kaydeder: .docx. LibreOffice Writer. İnternetsiz çalışır. Ücretsiz, açık kaynak. Pardus'ta hazır, Windows'a da kurulur. Kaydeder: .odt, .docx da açar. İki programda da aynı işleri yaparız; yalnızca düğme ve menü yerleri biraz farklıdır.", b: "b" },
    { img: "24-b4.png", alt: "4. Uygulama: Sınıf Bültenim. Word'de tek sayfalık bir belge geliştirelim." },
    { img: "25-adimlar.png", alt: "UYGULAMA. Sınıf bültenim: Damla Damla Tasarruf. Planla. Konu, okuyucu, bölümler. Yaz. Başlık, 2 alt başlık, paragraflar. Biçimlendir. Boyut, renk, hizalama. Ekle. Resim, tablo, sayfa no. Denetle, kaydet. F7, sonra .docx ve PDF. Bitirince ölçütlerle kendine bak, sonra arkadaşınla 2 yıldız 1 dilek yapın ve belgeni geliştir.", b: "a", end: true }
    // DESTE-BITIR
  ],

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Sekmeler: Bu işi Word'de hangi sekmede yaparız?", ipucu: "Yazının görünüşü Giriş'te, belgeye konan şeyler Ekle'de, sayfanın kendisi Düzen'de, hata bulma Gözden Geçir'de.",
      gruplar: ["Giriş", "Ekle", "Düzen", "Gözden Geçir"],
      kartlar: [
        ["Başlığı ortalamak", 0, "Hizalama düğmeleri Giriş sekmesindedir."],
        ["Madde işareti koymak", 0, "Madde işareti Giriş sekmesindedir."],
        ["Resim koymak", 1, "Resimler Ekle sekmesinden eklenir."],
        ["Tablo eklemek", 1, "Tablo Ekle sekmesindedir."],
        ["Kenar boşluğunu değiştirmek", 2, "Kenar boşlukları Düzen sekmesindedir."],
        ["Sayfayı yatay çevirmek", 2, "Yönlendirme Düzen sekmesindedir."],
        ["Yazım hatalarını bulmak", 3, "Yazım denetimi Gözden Geçir sekmesindedir (F7)."],
        ["Kelime sayısına bakmak", 3, "Sözcük Sayısı Gözden Geçir sekmesindedir."]
      ] },
    { baslik: "Ölçütler: Bu belge ölçüte uyuyor mu?", ipucu: "Kontrol listesini hatırla: içerik, düzen, okunurluk, ekler, yazım, dosya.",
      gruplar: ["Ölçüte uygun", "Geliştirilmeli"],
      kartlar: [
        ["Başlık büyük ve ortada", 0, "Başlık belirgin olunca belge düzenli görünür."],
        ["Her bölümün kısa bir alt başlığı var", 0, "Alt başlıklar bölümleri ayırır."],
        ["Resmin altında kaynağı yazıyor", 0, "Kaynak yazmak başkasının emeğine saygıdır."],
        ["Dosya adı 5A_Ayse_Bulten.docx", 0, "Ad, kimin ve ne olduğunu söylüyor."],
        ["Sarı zemine beyaz yazı", 1, "Açık zemine koyu yazı daha kolay okunur."],
        ["Altı kırmızı çizili kelimeler duruyor", 1, "Yazım hataları düzeltilmeli."],
        ["Konuyla ilgisi olmayan resim", 1, "Resim belgenin konusunu anlatmalı."],
        ["Dosya adı yeni_belge1.docx", 1, "Bu adla dosyanın ne olduğu anlaşılmaz."]
      ] },
    { baslik: "Kaydetme: .docx mi, .pdf mi?", ipucu: "Belgeyi değiştirmeye devam edecek misin, yoksa değişmeden paylaşılacak mı?",
      gruplar: [".docx", ".pdf"],
      kartlar: [
        ["Yarın yazmaya devam edeceğim", 0, "Düzenlemeye devam etmek için .docx kaydederiz."],
        ["Arkadaşımın önerisiyle düzelteceğim", 0, "Değiştireceğimiz belge .docx kalır."],
        ["Başlığın rengini sonra değiştireceğim", 0, ".docx dosyası düzenlenebilir."],
        ["Panoya asılmak üzere yazdırılacak", 1, "PDF her yerde aynı görünür."],
        ["Öğretmene değişmeden gönderilecek", 1, "PDF değiştirilemez."],
        ["Her bilgisayarda aynı görünmeli", 1, "PDF her bilgisayarda aynı açılır."]
      ] }
  ] },

  notebook: [
    { t: "Belge hazırlamadan önce <mark>planlarım</mark>: Amaç ne, kim okuyacak, hangi bölümler olacak?", b: "a" },
    { t: "Word'de <mark>Giriş</mark> sekmesinden biçimlendirir, <mark>Ekle</mark> sekmesinden resim, tablo ve sayfa numarası eklerim.", b: "a" },
    { t: "<mark>Düzen</mark> sekmesinden kenar boşluğu ve sayfa yönünü ayarlarım. <mark>F7</mark> ile yazım hatalarını bulurum.", b: "a" },
    { t: "Belgemi <mark>.docx</mark> (düzenlemek için) ve <mark>.pdf</mark> (paylaşmak için) olarak kaydederim.", b: "a" },
    { t: "Belgemi <mark>ölçütlerle</mark> değerlendiririm: içerik, düzen, okunurluk, ekler, yazım, dosya. Arkadaşıma <mark>2 yıldız 1 dilek</mark> yazarım.", b: "b" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Belgemi planlıyorum" },
    { dl: [
      ["Amaç", "Belge ne için? Bülten, ödev, davetiye, mektup."],
      ["Okuyucu", "Kim okuyacak? Arkadaşlar, aileler, öğretmenler."],
      ["Bölümler", "Başlık, alt başlıklar, paragraflar, resim, tablo."],
      ["Bilgi ve kaynak", "Bilgi doğru mu? Nereden aldım?"]
    ] },
    { h: "Belgemi geliştiriyorum" },
    { tablo: { bas: ["İş", "Word'de nerede?"], satir: [
      ["Yazı tipi, boyut, renk, hizalama, madde işareti", "Giriş sekmesi"],
      ["Resim", "Ekle → Resimler → Bu Cihaz, sonra Metni Kaydır"],
      ["Tablo", "Ekle → Tablo"],
      ["Sayfa numarası", "Ekle → Sayfa Numarası"],
      ["Kenar boşlukları, sayfa yönü", "Düzen sekmesi"],
      ["Yazım denetimi", "Gözden Geçir → Yazım (F7)"]
    ] } },
    { ul: ["Başlık büyük ve ortada, metin 12-14 boyutunda olur.", "Az ve uyumlu renk kullanırım: açık zemine koyu yazı.", "Her bölüme kısa bir alt başlık yazarım.", "Kırmızı dalgalı çizgi yazım hatası olabilir, kontrol ederim."] },
    { cols: [
      ["<b>.docx</b>", "Düzenlemeye devam ederim.", "Dosya → Farklı Kaydet", "Ctrl + S ile sık sık kaydederim."],
      ["<b>.pdf</b>", "Değiştirilemez, her yerde aynı görünür.", "Farklı Kaydet → Kayıt türü: PDF", "Paylaşmak ve yazdırmak için."]
    ] },
    { p: "Dosya adı örneği: <b>5A_Ayse_Bulten.docx</b>. Pardus'ta LibreOffice Writer'da aynı işler <b>Biçim, Ekle, Tablo</b> menülerinde, yazım denetimi <b>Araçlar</b> menüsündedir (F7). Writer belgeyi <b>.odt</b> olarak kaydeder." },
    { h: "Belgemi değerlendiriyorum" },
    { tablo: { bas: ["Ölçüt", "Kendime sorarım"], satir: [
      ["İçerik", "Konuya uygun mu, bilgiler doğru mu?"],
      ["Düzen", "Başlık, alt başlık ve paragraflar belirgin mi?"],
      ["Okunurluk", "Yazı tipi sade, boyut yeterli, renkler okunuyor mu?"],
      ["Ekler", "Resim ve tablo konuyla ilgili mi, kaynağı yazılı mı?"],
      ["Yazım", "Yazım hatası yok mu, noktalama doğru mu?"],
      ["Dosya", "Anlaşılır adla kaydettim mi, PDF'si var mı?"]
    ] } },
    { p: "<b>Akran değerlendirmesi: 2 yıldız, 1 dilek.</b> Arkadaşımın belgesinde beğendiğim iki şeyi ve geliştirebileceği bir şeyi nazikçe yazarım. Örnek: \"Başlığın daha büyük olursa uzaktan okunur.\"" }
  ],

  // Oyun bölümü şu an kapalı (app.js EK_BOLUM); açılırsa balon oyunu çıkar.
  sort: {
    title: "Hangi sekmede?",
    intro: "Her işi Word'deki doğru sekmeye yerleştir.",
    oyun: "balon",
    b: "a",
    cats: ["Giriş", "Ekle", "Düzen", "Gözden Geçir"],
    items: [
      { t: "Başlığı ortala", c: 0 }, { t: "Yazıyı kalın yap", c: 0 },
      { t: "Resim koy", c: 1 }, { t: "Tablo ekle", c: 1 },
      { t: "Kenar boşluğu", c: 2 }, { t: "Sayfayı yatay çevir", c: 2 },
      { t: "Yazım denetimi", c: 3 }, { t: "Kelime sayısı", c: 3 }
    ]
  },

  activities: {
    lab: {
      title: "Sınıf bültenim",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra Word'de tek sayfalık bir bülten hazırla, ölçütlerle değerlendir ve arkadaşının önerisiyle geliştir.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar", "9. ya da 10. haftada kaydedilen resim (yoksa Paint'te yeni bir çizim)"],
      b: ["a", "b"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: sekmeler, ölçütler, .docx mi .pdf mi.",
        { t: "Microsoft Word'ü aç ve boş bir belge başlat.", windows: "Başlat menüsüne Word yaz, Microsoft Word'ü aç, Boş belge'ye tıkla.", pardus: "Pardus'ta Word yoksa Uygulamalar → Ofis → LibreOffice Writer'ı aç. Adımlar aynıdır." },
        "Bülteninin başlığını yaz (örnek: Damla Damla Tasarruf). Altına iki alt başlık ve her birinin altına 2-3 cümle yaz.",
        { t: "Başlığı büyüt, renklendir ve ortala. Alt başlıkları kalın yap.", windows: "Giriş sekmesinde boyut kutusuna 28 yaz, renk düğmesinden bir renk seç, Ortala düğmesine bas (Ctrl + E). Kalın için Ctrl + B.", pardus: "Biçimlendirme çubuğunda boyut kutusuna 28 yaz, yazı rengi düğmesinden bir renk seç, Ortala düğmesine bas (Ctrl + E). Kalın için Ctrl + B." },
        { t: "Kendi resmini ekle ve metnin yanına yerleştir. Altına \"Görsel: kendi çizimim\" yaz.", windows: "Ekle → Resimler → Bu Cihaz'a bas, resmini seç. Resmi seçince çıkan Metni Kaydır düğmesinden Kare'yi seç.", pardus: "Ekle → Görüntü'ye bas, resmini seç. Resme sağ tıkla → Kaydır → Sayfa Kaydırma'yı seç." },
        { t: "İki sütunlu, üç satırlı bir tablo ekle: Nerede? ve Ne yaparım? Sonra sayfanın altına sayfa numarası koy.", windows: "Ekle → Tablo'ya bas, 2 x 3 kareyi seç. Sayfa numarası için Ekle → Sayfa Numarası → Sayfanın Altı.", pardus: "Tablo → Tablo Ekle'ye bas, 2 sütun 3 satır yaz. Sayfa numarası için Ekle → Sayfa Numarası." },
        { t: "Yazım denetimi yap, sonra belgeni 5A_Adin_Bulten adıyla kaydet ve PDF'sini de al.", windows: "F7'ye bas ve önerilere bak. Dosya → Farklı Kaydet ile Belgeler'e kaydet. PDF için Kayıt türü listesinden PDF'yi seç.", pardus: "F7'ye bas ve önerilere bak. Dosya → Farklı Kaydet ile Belgeler'e kaydet. PDF için Dosya → PDF Olarak Dışa Aktar." },
        "Ölçütlerle kendine bak. Sonra yanındaki arkadaşınla bilgisayar değiştirin, birbirinize 2 yıldız 1 dilek söyleyin.",
        "Arkadaşının dileğine göre belgende bir şeyi düzelt ve Ctrl + S ile yeniden kaydet."
      ]
    },
    tahta: {
      title: "Sınıfça bülten, sınıfça değerlendirme",
      goal: "Kart gruplamayı tahtada yap, sonra Word'de sınıfça bir bülten geliştir ve ölçütlerle değerlendir.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Tahtadaki bilgisayarda Word ya da LibreOffice Writer"],
      b: ["a", "b"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar. Sıra grupları her kart için 20 saniye konuşur, bir gönüllü yerleştirir.",
        "Sınıf bültenin konusunu, okuyucusunu ve bölümlerini söyler. Öğretmen tahtanın kenarına plan olarak yazar.",
        "Gönüllüler sırayla gelir: Biri başlığı yazıp ortalar, biri alt başlık ekler, biri bir paragraf yazar.",
        "Bir gönüllü Ekle sekmesinden tablo ekler, sınıf tabloya ne yazılacağını söyler. Başka bir gönüllü sayfa numarası koyar.",
        "Bir gönüllü F7 ile yazım denetimi yapar. Sınıf kırmızı çizili kelimeleri birlikte düzeltir.",
        "Sınıf altı ölçütü tek tek okur. Her ölçüt için parmakla 1 (geliştirilmeli) ya da 2 (uygun) gösterilir, 1 çıkan ölçüt birlikte düzeltilir."
      ]
    },
    kagit: {
      title: "Bülten taslağı ve akran değerlendirmesi",
      goal: "Kâğıtta bir bülten planla ve taslağını çiz, arkadaşının taslağını ölçütlerle değerlendir.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Boya kalemleri"],
      b: ["a", "b"],
      steps: [
        "Çalışma kâğıdının 1. görevinde bülteninin amacını, okuyucusunu ve bölümlerini yaz.",
        "2. görevdeki kutuya bülteninin taslağını çiz: başlık, iki alt başlık, resim yeri, tablo ve sayfa numarası.",
        "Taslağının yanına oklarla not düş: Bu işi Word'de hangi sekmeyle yaparsın?",
        "Sıra arkadaşınla kâğıtları değiştirin. 3. görevdeki ölçütlerle arkadaşının taslağına bak.",
        "4. görevde arkadaşına 2 yıldız 1 dilek yaz. Kâğıdını geri al ve dileğe göre taslağında bir şeyi düzelt."
      ],
      sheet: [
        { h: "1. Bültenimin planı: Amacı ne, kim okuyacak, hangi bölümler olacak?", type: "lines", n: 3 },
        { h: "2. Bülten taslağım", type: "box", height: 200 },
        { h: "3. Arkadaşımın taslağı ölçüte uyuyor mu? Evet ya da Hayır yaz.", type: "table", head: ["Ölçüt", "Evet / Hayır"], rows: [["Başlık büyük ve ortada mı?", ""], ["Bölümlerin alt başlığı var mı?", ""], ["Resim konuyla ilgili mi?", ""], ["Tablo bilgiyi düzenli gösteriyor mu?", ""]] },
        { h: "4. Arkadaşıma 2 yıldız 1 dilek", type: "lines", n: 3 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "İstiklal Marşı'nın ilk iki kıtasını Word'de yaz. Başlığı büyüt ve ortala, kıtaların arasına boş satır bırak.",
      "Bültenin yalnızca başlık, bir paragraf ve bir resimden oluşsun.",
      "Ölçütlerden yalnızca üçüne bak: başlık, okunurluk, yazım."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "3 Aralık Dünya Engelliler Günü için 3 sayfalık bir dergi hazırla: kapak, bir yazı ve bir tablo. Her sayfaya sayfa numarası koy.",
      "Bültenine madde işaretli bir \"Tasarruf ipuçları\" listesi ekle.",
      "Sayfanın yönünü yatay yap ve bülteni iki sütuna böl (Düzen → Sütunlar). Hangisi daha okunaklı oldu?"
    ] }
  },

  quiz: [
    { q: "Bir belge hazırlarken ilk ne yaparız?", o: ["Renkleri seçeriz", "Amacını ve okuyucusunu düşünürüz", "PDF olarak kaydederiz"], a: 1, b: "a", hint: "Yazmaya başlamadan önce neyi bilmemiz gerekir?", why: "Belgenin ne için olduğunu ve kimin okuyacağını bilirsek bölümleri doğru planlarız." },
    { q: "Word'de belgeye tablo eklemek için hangi sekmeyi açarız?", o: ["Ekle", "Düzen", "Giriş"], a: 0, b: "a", hint: "Belgeye yeni bir şey konuyor.", why: "Resim, tablo ve sayfa numarası Ekle sekmesinden eklenir." },
    { q: "Belgeyi kimse değiştiremesin ve her yerde aynı görünsün istiyorsun. Hangi biçimde kaydedersin?", o: [".docx", ".txt", ".pdf"], a: 2, b: "a", hint: "Paylaşmak ve yazdırmak için hangi biçimi kullanıyorduk?", why: "PDF değiştirilemez ve her bilgisayarda aynı görünür." },
    { q: "Bir kelimenin altında kırmızı dalgalı çizgi var. Ne yaparsın?", o: ["Kelimeyi kontrol eder, yanlışsa düzeltirim", "Yazı rengini değiştiririm", "Belgeyi kapatırım"], a: 0, b: "b", hint: "Bu çizgi neyi haber verir?", why: "Kırmızı dalgalı çizgi yazım hatası olabileceğini gösterir." },
    { q: "Arkadaşının belgesine bir dilek yazacaksın. Hangisi uygun?", o: ["Belgen çok kötü olmuş.", "Başlığın daha büyük olursa uzaktan okunur.", "Benimki daha güzel."], a: 1, b: "b", hint: "Dilek, nazik ve işe yarar bir öneridir.", why: "Öneriyi nazikçe ve bir ölçüte bakarak söyleriz." }
  ],

  crossword: [
    { a: "Bülten", c: "Sınıf panosuna astığımız tek sayfalık belge" },
    { a: "Tablo", c: "Ekle sekmesinden eklenen satır ve sütunlar" },
    { a: "Ekle", c: "Resim ve sayfa numarası bu sekmede" },
    { a: "Düzen", c: "Kenar boşlukları bu sekmede" },
    { a: "Ölçüt", c: "Belgeyi değerlendirirken baktığımız kural" },
    { a: "Dilek", c: "2 yıldız 1 ...: akran değerlendirmesi" },
    { a: "Başlık", c: "Belgenin en üstündeki büyük, ortalanmış yazı" },
    { a: "Tasarruf", c: "Bültenimizin konusu: damla damla ..." }
  ],

  assessment: {
    tool: "Dijital değerlendirme ölçeği (6 ölçüt) ve akran değerlendirmesi (2 yıldız 1 dilek)",
    items: [
      "Belgenin amacını, okuyucusunu ve bölümlerini planlar. (a)",
      "Word'de metni biçimlendirir: başlık, alt başlık, hizalama, renk. (a)",
      "Belgeye resim, tablo ve sayfa numarası ekler; .docx ve PDF olarak kaydeder. (a)",
      "Belgesini içerik, düzen, okunurluk, ekler, yazım ve dosya ölçütleriyle değerlendirir. (b)",
      "Arkadaşının belgesine nazik ve ölçüte dayalı bir öneri yazar, aldığı öneriyle belgesini geliştirir. (b)",
      "Her ölçüt 3 düzeyde puanlanır: 3 tam, 2 kısmen, 1 geliştirilmeli."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Sınıf bülteni panoya asılacak (2. slayt): iyi bir belge nasıl olur? Dersin konuları (3. slayt)." },
    { m: 8, h: "Belgemi planlıyorum", d: "Amaç, okuyucu, bölümler, bilgi ve kaynak; örnek bültenin bölümleri (4-6. slayt)." },
    { m: 17, h: "Belgemi geliştiriyorum", d: "Biçimlendirme, ekleme, sayfa düzeni ve yazım denetimi, Word sekmeleri (7-11. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler (12. slayt). .docx ve PDF (13. slayt)." },
    { m: 10, h: "Belgemi değerlendiriyorum", d: "Altı ölçüt ve 2 yıldız 1 dilek (14-16. slayt). Sunum sonundaki 4 soru ve öz değerlendirme (17-22. slayt)." },
    { part: "2. ders" },
    { m: 3, h: "Karşılaştırma", d: "Word ve LibreOffice Writer (23. slayt), uygulama adımları (24-25. slayt)." },
    { m: 29, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve sınıf bülteni (laboratuvar), sınıfça bülten (tahta) ya da bülten taslağı (bilgisayarsız sınıf). Son 8 dakika akran değerlendirmesi ve düzeltme." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Bu hafta 11. haftanın devamıdır; uygulama Microsoft Word ile yapılır. Pardus laboratuvarında Word yoksa aynı adımlar LibreOffice Writer'da yapılır, yönergeler Pardus satırlarında yazılıdır.",
    "Öğrenciler resim olarak 9. haftada kaydettikleri İlk Görsel Çalışmam.png ya da 10. haftadaki afişlerini kullanabilir. İnternetten resim indirilmez.",
    "Yıllık plandaki destekleme etkinliği (İstiklal Marşı'nın ilk iki kıtası) ve zenginleştirme etkinliği (3 Aralık Dünya Engelliler Günü dergisi) farklılaştırma kartlarına konmuştur.",
    "Akran değerlendirmesinde öğrencilere önce nazik öneri örnekleri verin. Öneriler belgeye yöneliktir, kişiye değil.",
    "Bültenlerin PDF'leri sınıf panosu için yazdırılabilir. Okul bilgisayarlarında Derin Dondurucu varsa dosyaları ders bitmeden toplayın."
  ]
});
