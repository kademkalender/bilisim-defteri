/* 5. Sınıf · Tema 2 · BTY.5.2.1 Görsel düzenleme programlarından yararlanabilme
   Süreç bileşenleri: a) görsellerin temel özelliklerini tanır  b) uygun görsel düzenleme programını belirler
   c) arayüz özelliklerini kullanır  ç) programı kullanım alanları/verimliliği açısından değerlendirir
   SADECE SUNUM (sadeceSunum: true): 9. haftaya tıklayan doğrudan sunumu görür.
   Slaytlar tools/deste/desteler/5-2-1-gorsel-duzenleme.js destesinden çizildi (içerik öğretmenin "TYMM-5.SINIF-7.HAFTA" sunumundan). */
BD.lesson({
  id: "5-2-1-gorsel-duzenleme",
  grade: "5", theme: 2, week: 9,
  title: "Görsel Düzenleme Programlarına Giriş",
  outcome: "BTY.5.2.1",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,
  sadeceSunum: true, // yalnızca Sunum sekmesi; hafta satırı doğrudan sunumu açar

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
  notebook: []
});
