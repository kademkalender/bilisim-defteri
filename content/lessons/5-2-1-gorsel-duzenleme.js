/* 5. Sınıf · Tema 2 · BTY.5.2.1 Görsel düzenleme programlarından yararlanabilme
   Süreç bileşenleri: a) görsellerin temel özelliklerini tanır  b) uygun görsel düzenleme programını belirler
   c) arayüz özelliklerini kullanır  ç) programı kullanım alanları/verimliliği açısından değerlendirir
   Slaytlar tools/deste/desteler/5-2-1-gorsel-duzenleme.js destesinden çizildi (içerik öğretmenin "TYMM-5.SINIF-7.HAFTA" sunumundan). */
BD.lesson({
  id: "5-2-1-gorsel-duzenleme",
  grade: "5", theme: 2, week: 9,
  title: "Görsel Düzenleme Programlarına Giriş",
  outcome: "BTY.5.2.1",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Sınıf panosuna bir resim hazırlayacağız. Kâğıda çizsek silmek zor, bilgisayarda çizsek silmek, boyamak ve büyütmek çok kolay! Bugün görsel düzenleme programlarını tanıyacak ve ilk resmimizi yapacağız.",

  // Slaytlar 1600×900 görsel; eşleştirme ve 4 soru sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 9. HAFTA. Görsel Düzenleme Programlarına Giriş. Görsellerin özellikleri · Programlar · Paint arayüzü · Değerlendirme." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Sınıf panosuna bir resim hazırlayacağız. Bilgisayar nasıl yardım eder? Çiz. Şekil, renk, yazı. Düzenle. Kırp, döndür, düzelt. Kaydet. Paylaşılabilir resim dosyası. Resim yapmak ve düzenlemek için kullanılan programlara görsel düzenleme programı denir." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Görseller. Piksel, 2B, 3B, uzantılar. Uygun program. Hangi iş için hangi program? Arayüz. Paint ile ilk resmimiz. Değerlendirme. Program işimize yaradı mı?" },
    { img: "04-b1.png", alt: "1. Görseller. Dijital resimlerin özelliklerini tanıyalım." },
    { img: "05-piksel.png", alt: "GÖRSELİN YAPISI. Piksel nedir? Yanda aynı kalp iki kez çizilmiş: az pikselle köşeli, çok pikselle daha düzgün görünüyor.", b: "a" },
    { img: "06-boyut.png", alt: "GÖRSEL TÜRLERİ. İki boyutlu ve üç boyutlu görseller. 2B (iki boyutlu). Eni ve boyu vardır, düzdür. Logolar. Afişler. Çizimler, fotoğraflar. 3B (üç boyutlu). Eni, boyu ve derinliği vardır. Oyun karakterleri. Mimari çizimler. Üç boyutlu yazıcı modelleri.", b: "a" },
    { img: "07-uzanti.png", alt: "DOSYA UZANTILARI. Resim dosyalarının uzantıları. .jpg. Fotoğraflar için, dosya boyutu küçük. .png. Net görünür, arka planı saydam olabilir. .gif. Basit hareketli resimler. .svg. Vektörel: büyütünce bozulmaz. Logolar gibi vektörel çizimler .svg, .ai ya da .eps uzantılı olabilir. Bunlar piksel yerine çizgilerle saklanır.", b: "a" },
    {eslestir: {ust: "EŞLEŞTİRELİM",text: "Her kavramı **doğru açıklamayla** eşleştir.",pairs: [["Piksel","Resmin küçük karesi"],[".gif","Hareketli resim"],["3B görsel","Derinliği olan görsel"],[".jpg","Fotoğraf dosyası"]]},h: "Görselleri tanıyalım",b: "a"},
    { img: "09-b2.png", alt: "2. Görsel Düzenleme Programları. Neler yapar, hangisini seçeriz?" },
    { img: "10-neler.png", alt: "GÖRSEL DÜZENLEME PROGRAMLARI. Bu programlarla neler yapabiliriz? Kırpma. Resmin istenmeyen kenarını kes. Renk düzeltme. Karanlık fotoğrafı aydınlat. Onarma. Eski, çizik resimleri düzelt. Serbest çizim. Kendi resmini çiz. Afiş, broşür. Davetiye, dergi kapağı. Dönüştürme. .png dosyasını .jpg yap." },
    { img: "11-yollar.png", alt: "GÖRSEL OLUŞTURMAK. Bilgisayarla görsel oluşturmanın yolları. Çizim tableti. Kalemle ekrana çizer gibi çizeriz. Bilgisayar programları. Paint, Pinta, GIMP, LibreOffice Draw. Yapay zekâ araçları. Yazdığımız tarife göre resim üretir. Yapay zekâ araçlarının çoğu internet ve hesap ister; çoğu 13 yaşından küçüklere uygun değildir. Okulda yalnızca öğretmeninle kullan." },
    { img: "12-tablo.png", alt: "KARŞILAŞTIRALIM. Hangi program ne işe yarar?", b: "b" },
    { img: "13-secim.png", alt: "UYGUN PROGRAM. Programı seçerken kendimize soralım. İşime uygun mu? Çizim mi, fotoğraf mı, afiş mi? Bilgisayarda var mı? Pardus'ta, Windows'ta çalışıyor mu? Ücretsiz mi? Lisans gerektiriyor mu? İnternet ister mi? Okulda internet olmayabilir. Güvenli mi? Hesap, kişisel bilgi istiyor mu? Kolay mı? Hemen kullanabilir miyim?", b: "b" },
    { img: "14-degerlendir.png", alt: "DEĞERLENDİRME. Paint ne zaman yeter, ne zaman başka program gerekir? Paint yeter. Basit çizim ve boyama. Kırpma, döndürme. Hızlıca küçük bir resim. Başka program. Fotoğrafı ayrıntılı düzeltme: GIMP. Şema ve afiş: LibreOffice Draw. Saydam arka planlı logo. Verimlilik: İşe uygun program seçersek aynı işi daha kısa sürede ve daha güzel bitiririz.", b: "ç" },
    { img: "15-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Dosya","Piksel","Klasör","Uzantı"],ok: 1,why: "Dijital resimler piksel denen küçük renkli karelerden oluşur."},h: "Dijital resimleri oluşturan küçük karelere ne denir?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Ücretli ve hesap isteyen bir program","Yalnızca internette çalışan bir site","Okulun bilgisayarında olan, ücretsiz bir program","Profesyonel bir tasarım programı"],ok: 2,why: "Okulda internet olmayabilir; bilgisayarda kurulu, ücretsiz ve kolay bir program en uygunudur."},h: "Okulda internet yok. Basit bir çizim için hangisi uygundur?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: [".jpg",".png",".gif",".txt"],ok: 1,why: ".png dosyaları net görünür ve arka planı saydam olabilir; logolar için uygundur."},h: "Arka planı saydam bir logoyu hangi uzantıyla kaydederiz?",b: "a"},
    {soru: {ust: "SORU 4 / 4",opts: ["Paint, çünkü en kolayı","Hiçbir program bunu yapamaz","Not Defteri","GIMP gibi daha çok aracı olan bir program"],ok: 3,why: "Fotoğrafı ayrıntılı düzeltmek için GIMP gibi daha çok aracı olan bir program daha verimlidir."},h: "Eski bir aile fotoğrafını ayrıntılı onarmak istiyorsun. Hangisi daha verimli olur?",b: "ç"},
    { img: "20-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Pikseli ve görsellerin temel özelliklerini açıklayabilirim. İşime uygun görsel düzenleme programını seçebilirim. Paint ile Canva'yı internet ve ücret açısından karşılaştırabilirim. Kullandığım programın işime yarayıp yaramadığını değerlendirebilirim." },
    { img: "21-paint-canva.png", alt: "KARŞILAŞTIRALIM. Paint ve Canva. Paint. İnternetsiz çalışır. Ücretsiz, Windows'ta hazır gelir. Boş sayfaya kendin çizersin. Dosya bilgisayarda kalır. Canva. İnternet gerekir. Ücretsiz sürümü var, hesap ister. Hazır şablonlarla afiş yapılır. Dosya internette saklanır. Pardus'ta Paint yerine Pinta kullanılır; o da internetsiz ve ücretsizdir.", b: "b" },
    { img: "22-b3.png", alt: "3. Uygulama: Paint. Arayüzü tanıyalım, ilk görselimizi yapalım." },
    { img: "23-arayuz.png", alt: "ARAYÜZ. Paint programının ekranı. Ekranda İlk Görsel Çalışmam.png dosyası açık; çizim alanında güneş, çimen, kırmızı bir ev ve Okulum yazısı var. Etiketler: 1 Menü: Dosya, Kaydet, Aç, Yeni. 2 Araçlar: kalem, yazı, doldurma, silgi. 3 Şekiller: daire, kare, üçgen, çizgi. 4 Renkler: önce rengi seç, sonra çiz. 5 Çizim alanı: resmin yapıldığı beyaz alan. Pardus'ta Pinta programının ekranı da buna benzer: araçlar solda, renkler altta.", b: "c" },
    { img: "24-adimlar.png", alt: "UYGULAMA. İlk görsel çalışmamız: Okulum. Aç. Paint ya da Pinta. Şekil çiz. Kare, üçgen, daire. Boya. Doldurma aracıyla. Yazı ekle. Başlık yaz. Kaydet. Masaüstü, .png. Dosyanın adı: İlk Görsel Çalışmam. Dosya → Farklı Kaydet ile Masaüstüne kaydet.", b: "c", end: true }
    // DESTE-BITIR
  ],

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Görsel türleri: Bu görsel 2B mi, 3B mi?", ipucu: "Görselin yalnızca eni ve boyu mu var, yoksa derinliği de var mı? Etrafında dönüp arkasına bakabilir misin?",
      gruplar: ["2B görsel", "3B görsel"],
      kartlar: [
        ["Okulun logosu", 0, "Logo düzdür, eni ve boyu vardır."],
        ["Duvardaki afiş", 0, "Afiş kâğıt gibi düzdür."],
        ["Tatil fotoğrafı", 0, "Fotoğraf düz bir görseldir."],
        ["Kâğıda çizilen resim", 0, "Kâğıttaki çizimin derinliği yoktur."],
        ["Oyundaki karakter", 1, "Oyun karakterinin etrafında dönebiliriz, derinliği vardır."],
        ["Mimarın bina modeli", 1, "Mimari çizimler binayı her yönden gösterir."],
        ["Üç boyutlu yazıcı modeli", 1, "Üç boyutlu yazıcı derinliği olan bir nesne basar."],
        ["Dönen dünya modeli", 1, "Dönen modelin önü ve arkası vardır."]
      ] },
    { baslik: "Uzantılar: Bu görseli hangi uzantıyla kaydederiz?", ipucu: "Fotoğraf mı, arka planı saydam bir logo mu, yoksa hareket eden bir resim mi?",
      gruplar: [".jpg", ".png", ".gif"],
      kartlar: [
        ["Telefonla çekilen manzara", 0, ".jpg fotoğraflar için kullanılır, dosya boyutu küçüktür."],
        ["Okul gezisinin fotoğrafı", 0, "Fotoğraflar çoğunlukla .jpg kaydedilir."],
        ["Arka planı saydam logo", 1, ".png dosyasının arka planı saydam olabilir."],
        ["Net görünmesi gereken rozet", 1, ".png net görünür."],
        ["Göz kırpan basit resim", 2, ".gif basit hareketli resimler içindir."],
        ["El sallayan küçük simge", 2, "Hareket eden resim .gif olur."]
      ] },
    { baslik: "Uygun program: Bu iş için hangi program daha verimli?", ipucu: "İş basit mi, fotoğrafı ayrıntılı düzeltmek mi, yoksa şema ve afiş mi?",
      gruplar: ["Paint ya da Pinta", "GIMP", "LibreOffice Draw"],
      kartlar: [
        ["Basit bir çizim ve boyama", 0, "Basit çizime Paint ya da Pinta yeter."],
        ["Hızlıca küçük bir resim", 0, "Küçük, hızlı işlerde en kolayı Paint ya da Pinta."],
        ["Eski bir fotoğrafı ayrıntılı onarmak", 1, "Fotoğrafı ayrıntılı düzeltmek için GIMP'in daha çok aracı var."],
        ["Karanlık fotoğrafın rengini ince ayarlamak", 1, "Renk düzeltmeyi GIMP daha ayrıntılı yapar."],
        ["Sınıf için bir şema çizmek", 2, "Şema ve afiş için LibreOffice Draw uygundur."],
        ["Okul şenliği afişi", 2, "Afiş için LibreOffice Draw uygundur."]
      ] }
  ] },

  notebook: [
    { t: "<mark>Piksel</mark>: Dijital resmi oluşturan küçük renkli karelerdir. <mark>2B görsel</mark>in eni ve boyu, <mark>3B görsel</mark>in derinliği de vardır.", b: "a" },
    { t: "Resim uzantıları: <mark>.jpg</mark> fotoğraf, <mark>.png</mark> net ve saydam olabilir, <mark>.gif</mark> hareketli resim.", b: "a" },
    { t: "Program seçerken sorarız: <mark>İşime uygun mu, bilgisayarda var mı, ücretsiz mi, internet ister mi?</mark>", b: "b" },
    { t: "Paint'te <mark>şekil, doldurma ve yazı</mark> araçlarıyla resim yapar, <mark>Dosya → Farklı Kaydet</mark> ile .png kaydederiz.", b: "c" },
    { t: "Paint basit çizime yeter. Fotoğrafı ayrıntılı düzeltmek için <mark>GIMP</mark>, şema ve afiş için <mark>LibreOffice Draw</mark> daha verimlidir.", b: "ç" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Görsellerin özellikleri" },
    { dl: [
      ["Piksel", "Dijital resmi oluşturan küçük renkli karelerdir. Piksel sayısı arttıkça resim daha düzgün görünür."],
      ["2B görsel", "Eni ve boyu vardır, düzdür. Logo, afiş, çizim, fotoğraf."],
      ["3B görsel", "Eni, boyu ve derinliği vardır. Oyun karakteri, mimari çizim, üç boyutlu yazıcı modeli."]
    ] },
    { tablo: { bas: ["Uzantı", "Ne için?"], satir: [
      [".jpg", "Fotoğraflar. Dosya boyutu küçüktür."],
      [".png", "Net görünür, arka planı saydam olabilir."],
      [".gif", "Basit hareketli resimler."],
      [".svg", "Vektörel çizim: büyütünce bozulmaz."]
    ] } },
    { h: "Görsel düzenleme programları" },
    { p: "Resim yapmak ve düzenlemek için kullanılan programlara <b>görsel düzenleme programı</b> denir. Bu programlarla kırpar, rengi düzeltir, eski resmi onarır, serbest çizer, afiş yapar ve uzantıyı değiştiririz." },
    { tablo: { bas: ["Program", "Nerede çalışır?", "Ücret", "Ne için?"], satir: [
      ["Paint", "Windows'ta hazır gelir", "Ücretsiz", "Basit çizim, boyama"],
      ["Pinta", "Pardus (Yazılım Merkezi)", "Ücretsiz", "Paint'e benzer çizim"],
      ["LibreOffice Draw", "Pardus'ta hazır, Windows", "Ücretsiz", "Afiş, şema, şekil"],
      ["GIMP", "Pardus ve Windows", "Ücretsiz", "Fotoğraf düzenleme"],
      ["Canva", "Tarayıcıda, internetle", "Ücretsiz sürümü var", "Şablonla afiş"]
    ] } },
    { h: "Programı seçerken kendime sorarım" },
    { ul: ["İşime uygun mu? Çizim mi, fotoğraf mı, afiş mi?", "Bilgisayarımda var mı? Pardus'ta, Windows'ta çalışıyor mu?", "Ücretsiz mi? İnternet ister mi?", "Güvenli mi? Hesap ya da kişisel bilgi istiyor mu?"] },
    { cols: [
      ["<b>Paint</b>", "İnternetsiz çalışır.", "Ücretsizdir, Windows'ta hazır gelir.", "Boş sayfaya kendin çizersin.", "Dosya bilgisayarda kalır."],
      ["<b>Canva</b>", "İnternet gerekir.", "Ücretsiz sürümü var, hesap ister.", "Hazır şablonlarla afiş yapılır.", "Dosya internette saklanır."]
    ] },
    { h: "Paint arayüzü" },
    { dl: [
      ["Menü", "Dosya: Yeni, Aç, Kaydet, Farklı Kaydet."],
      ["Araçlar", "Kalem, yazı, doldurma, silgi."],
      ["Şekiller", "Daire, kare, üçgen, çizgi."],
      ["Renkler", "Önce rengi seçeriz, sonra çizeriz."],
      ["Çizim alanı", "Resmin yapıldığı beyaz alan."]
    ] },
    { p: "Paint basit işlere yeter. Fotoğrafı ayrıntılı düzeltmek için <b>GIMP</b>, şema ve afiş için <b>LibreOffice Draw</b> daha verimlidir. Pardus'ta Paint yerine <b>Pinta</b> kullanılır." }
  ],

  // Oyun bölümü şu an kapalı (app.js EK_BOLUM); açılırsa yakala oyunu çıkar.
  sort: {
    title: "2B mi, 3B mi?",
    intro: "Her görseli doğru gruba yerleştir.",
    oyun: "yakala",
    b: "a",
    cats: ["2B görsel", "3B görsel"],
    items: [
      { t: "Okulun logosu", c: 0 }, { t: "Duvardaki afiş", c: 0 }, { t: "Tatil fotoğrafı", c: 0 }, { t: "Kâğıttaki çizim", c: 0 },
      { t: "Oyundaki karakter", c: 1 }, { t: "Mimarın bina modeli", c: 1 }, { t: "Üç boyutlu yazıcı modeli", c: 1 }, { t: "Dönen dünya modeli", c: 1 }
    ]
  },

  activities: {
    lab: {
      title: "İlk görsel çalışmam: Okulum",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra resim programında okulunu çiz, boya, başlık yaz ve .png olarak kaydet.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: 2B mi 3B mi, uzantılar, hangi iş için ne kullanılır.",
        { t: "Resim programını aç.", pardus: "Uygulamalar menüsünde Pinta'yı aç. Pinta yoksa Grafik → LibreOffice Draw'ı aç.", windows: "Başlat menüsüne Paint yaz ve aç." },
        "Şekiller bölümünden kare ve üçgenle bir okul binası çiz. Bir daireyle güneş ekle.",
        { t: "Doldurma aracıyla şekilleri boya: Önce rengi seç, sonra şeklin içine tıkla.", pardus: "Pinta'da kova simgeli Boya Kovası aracını seç.", windows: "Paint'te kova simgeli Renkle doldur aracını seç." },
        "Yazı aracıyla resmin üstüne \"Okulum\" başlığını yaz.",
        { t: "Resmini Masaüstüne .png olarak kaydet. Dosyanın adı: İlk Görsel Çalışmam.", pardus: "Dosya → Farklı Kaydet'e bas, dosya türünden PNG'yi seç, Masaüstünü seçip Kaydet'e bas.", windows: "Dosya → Farklı kaydet → PNG resmi'ne bas, Masaüstünü seçip Kaydet'e bas." },
        "Yanındaki arkadaşınla konuşun: Paint ya da Pinta bu resim için yetti mi? Hangi işte zorlandın? Defterine bir cümle yaz."
      ]
    },
    tahta: {
      title: "Tahtada grupla, sınıfça çiz",
      goal: "Kart gruplamayı tahtada sınıfça yap, sonra resim programında birlikte bir resim hazırla ve programı değerlendir.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Tahtadaki bilgisayarda Paint ya da Pinta"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar.",
        "Her kart için sıra grupları 20 saniye konuşur, sonra parmakla grubu gösterir. Çoğunluğun seçtiği grubu bir gönüllü yerleştirir.",
        "Öğretmen tahtada Paint ya da Pinta'yı açar. Arayüz slaytındaki 5 bölüm (menü, araçlar, şekiller, renkler, çizim alanı) tahtada gösterilir.",
        "Gönüllüler sırayla tahtaya gelir: Biri kare ve üçgenle okul binasını, biri güneşi çizer, biri boyar, biri \"Okulum\" yazar.",
        "Son gönüllü resmi Dosya → Farklı Kaydet ile .png olarak kaydeder. Sınıf uzantıyı yüksek sesle söyler.",
        "Sınıfça tartışın: Bu resmi Paint'le mi yapmak kolaydı, yoksa Canva'yla mı? Okulda internet yoksa hangisi işe yarar?"
      ]
    },
    kagit: {
      title: "Piksel resmi ve program seçimi",
      goal: "Kareli kâğıtta piksellerle resim yap, uzantıları ve programları işlerine göre ayır.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kareli kâğıt", "Boya kalemleri"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Kareli kâğıtta 8 x 8 karelik bir alan çiz. Kareleri boyayarak bir kalp yap. Her kare bir pikseldir.",
        "Aynı kalbi 16 x 16 karelik bir alanda tekrar boya. Hangisi daha düzgün göründü? Nedenini yaz.",
        "Çalışma kâğıdının 1. ve 2. görevini tek başına yap.",
        "3. görevde Paint ekranının 5 bölümünü kutulara yaz. Öğretmen tahtaya ya da kâğıda Paint ekranını çizerek yardım eder.",
        "Sıra arkadaşınla kâğıtlarınızı karşılaştırın. 4. görevde Paint'in yetmediği bir iş yazın."
      ],
      sheet: [
        { h: "1. Bu görseli hangi uzantıyla kaydedersin? .jpg, .png ya da .gif yaz.", type: "table", head: ["Görsel", "Uzantı"], rows: [["Tatil fotoğrafı", ""], ["Arka planı saydam logo", ""], ["Göz kırpan basit resim", ""], ["Okul gezisinin fotoğrafı", ""]] },
        { h: "2. Bu iş için hangi program uygun? Paint, GIMP ya da LibreOffice Draw yaz.", type: "table", head: ["İş", "Program"], rows: [["Basit bir çizim", ""], ["Eski fotoğrafı ayrıntılı onarmak", ""], ["Okul şenliği afişi", ""]] },
        { h: "3. Paint ekranının 5 bölümünü yaz: menü, araçlar, şekiller, renkler, çizim alanı. Her birinin ne işe yaradığını bir kelimeyle anlat.", type: "lines", n: 3 },
        { h: "4. Paint hangi işte yetmez? Hangi program daha verimli olur? Neden?", type: "lines", n: 2 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "Resminde yalnızca iki şekil kullan: bir kare ve bir üçgen. Sonra ikisini boya.",
      "Uzantı kartlarını yalnızca iki türle ayır: fotoğraf (.jpg) ve logo (.png).",
      "Arayüz slaytındaki 5 bölümü arkadaşınla ekranda parmakla göster."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Resmini bir de .jpg olarak kaydet. İki dosyanın boyutunu karşılaştır: hangisi daha küçük?",
      "Resmini kırp ya da döndür. Bu işlemleri hangi menüde buldun? Defterine yaz.",
      "LibreOffice Draw'ı aç ve aynı resmi orada yapmayı dene. Hangisi daha kolaydı?"
    ] }
  },

  quiz: [
    { q: "Dijital resimleri oluşturan küçük renkli karelere ne denir?", o: ["Piksel", "Uzantı", "Klasör"], a: 0, b: "a", hint: "Resmi çok büyütünce görünen küçük kareleri düşün.", why: "Dijital resimler piksel denen küçük renkli karelerden oluşur." },
    { q: "Arka planı saydam bir logoyu hangi uzantıyla kaydederiz?", o: [".jpg", ".png", ".gif"], a: 1, b: "a", hint: "Hangi uzantı net görünür ve arka planı saydam olabilir?", why: ".png dosyalarının arka planı saydam olabilir, logolar için uygundur." },
    { q: "Okulda internet yok. Basit bir çizim için hangi programı seçersin?", o: ["Canva", "Paint ya da Pinta", "İnternetteki bir yapay zekâ aracı"], a: 1, b: "b", hint: "Hangi program bilgisayara kurulu ve internetsiz çalışır?", why: "Paint ve Pinta bilgisayarda kuruludur, internetsiz çalışır ve ücretsizdir." },
    { q: "Paint'te bir şeklin içini boyamak için hangi aracı kullanırız?", o: ["Silgi", "Doldurma", "Kalem"], a: 1, b: "c", hint: "Kova simgeli aracı düşün.", why: "Doldurma aracı seçilen rengi şeklin içine döker." },
    { q: "Eski bir aile fotoğrafını ayrıntılı onarmak istiyorsun. Hangisi daha verimli?", o: ["Paint", "Not Defteri", "GIMP"], a: 2, b: "ç", hint: "Hangi programın fotoğraf düzeltmek için daha çok aracı var?", why: "GIMP'in fotoğraf düzeltmek için daha çok aracı vardır, Paint basit işlere yeter." }
  ],

  crossword: [
    { a: "Piksel", c: "Dijital resmi oluşturan küçük renkli kare" },
    { a: "Paint", c: "Windows'ta hazır gelen basit resim programı" },
    { a: "Pinta", c: "Pardus'ta Paint'e benzeyen program" },
    { a: "Saydam", c: ".png dosyasının arka planı böyle olabilir" },
    { a: "Kırpma", c: "Resmin istenmeyen kenarını kesmek" },
    { a: "Doldurma", c: "Şeklin içini boyayan araç" },
    { a: "Afiş", c: "LibreOffice Draw ile yapılabilen duyuru görseli" },
    { a: "Uzantı", c: ".jpg, .png ve .gif birer dosya ..." }
  ],

  assessment: {
    tool: "Kontrol listesi (görsel çalışması) ve öz değerlendirme",
    items: [
      "Pikseli, 2B ve 3B görseli kendi cümleleriyle açıklar. (a)",
      "Bir görsel için uygun uzantıyı seçer: .jpg, .png, .gif. (a)",
      "İşine ve okulun bilgisayarına uygun görsel düzenleme programını gerekçesiyle seçer. (b)",
      "Resim programında şekil çizer, boyar, yazı ekler ve .png olarak kaydeder. (c)",
      "Kullandığı programın bu iş için yeterli olup olmadığını söyler, gerekirse daha verimli bir program önerir. (ç)",
      "Her ölçüt Evet / Kısmen / Henüz değil diye işaretlenir. Sunum sonundaki 4 soru da kullanılabilir."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Sınıf panosu sorusu (2. slayt): bilgisayar resim yaparken nasıl yardım eder? Dersin konuları (3. slayt)." },
    { m: 15, h: "Görseller", d: "Piksel, 2B ve 3B görseller, resim uzantıları (4-7. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler (8. slayt)." },
    { m: 15, h: "Görsel düzenleme programları", d: "Programlarla neler yapılır, görsel oluşturmanın yolları, programlar tablosu, seçim soruları (9-13. slayt)." },
    { m: 5, h: "Programı değerlendirme", d: "Paint ne zaman yeter, ne zaman başka program gerekir (14. slayt)." },
    { part: "2. ders" },
    { m: 7, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla gösterir, sonra doğru şık açılır. Öz değerlendirme slaytı (15-20. slayt)." },
    { m: 5, h: "Karşılaştırma ve arayüz", d: "Paint ve Canva: internet ve ücret (21. slayt). Paint ekranının bölümleri (22-23. slayt)." },
    { m: 20, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve \"Okulum\" resmi (laboratuvar), sınıfça çizim (tahta) ya da piksel resmi (bilgisayarsız sınıf). Adımlar 24. slaytta." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Pardus'ta Paint yoktur. Dersten önce laboratuvarda Pinta'nın kurulu olup olmadığına bakın (Yazılım Merkezi). Yoksa LibreOffice Draw ile aynı adımlar yapılır.",
    "Canva ve yapay zekâ araçları internet ve hesap ister, çoğu 13 yaşından küçüklere uygun değildir. Bu derste yalnızca karşılaştırma için anılır, öğrenciye hesap açtırılmaz.",
    "Kâğıt etkinliğindeki piksel resmi bilgisayarlı sınıflarda da 5 dakikalık bir ısınma olarak kullanılabilir.",
    "Okul bilgisayarlarında Derin Dondurucu varsa kaydedilen resimler yeniden başlatınca silinir. Öğrencilerin resmini ders bitmeden görün.",
    "Öğrencilerin kaydettiği resim 10. haftada afiş çalışmasında yeniden kullanılabilir."
  ]
});
