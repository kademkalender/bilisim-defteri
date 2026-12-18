/* 6. Sınıf · Tema 3 · BTY.6.3.1 İnternet ile amacına uygun olarak çalışabilme
   Süreç bileşenleri: a) ileri düzey arama için kullanabileceği arama motorlarını belirler  b) belirlediği arama motorlarını kullanır
   c) öğrendiği yeni internet teknolojilerini verimlilik kapsamında değerlendirir
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik (internetsiz arama benzetimi, assets/arama.js).
   Slaytlar tools/deste/desteler/6-3-1-ileri-arama.js destesinden çekilir: node tools/deste/cek.js 6-3-1-ileri-arama */
BD.lesson({
  id: "6-3-1-ileri-arama",
  grade: "6", theme: 3, week: 10,
  title: "İleri Düzey İnternet Araması",
  outcome: "BTY.6.3.1",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  // Sonuçlar ders için yazılmış örneklerdir; sayfalar gerçek değildir. cozum alanı yalnızca tools/arama.test.js için cevap anahtarıdır.
  uygulama: { tur: "arama", adres: "ara.okul",
    aciklama: "Güneş enerjisi ödevi için arama yap ve operatörlerle sonuçları daralt. Arama internetsiz çalışır, sonuçlar örnektir. Site her adımı kontrol eder.",
    sonuclar: [
      { id: "cb", baslik: "Güneş Enerjisi Nedir? Nasıl Çalışır?", url: "www.cocukbilim.ornek.org/gunes-enerjisi", ozet: "Güneş enerjisi, güneşten gelen ışığın ve ısının elektriğe ya da sıcak suya dönüştürülmesidir. Güneş panelleri ışığı elektriğe çevirir.", icerik: "Güneş enerjisi, güneşten gelen ışığın ve ısının kullanılmasıdır. Çatılardaki güneş panelleri ışığı elektriğe, güneş kolektörleri ise suyu ısıtmaya yarar. Güneş enerjisi tükenmez ve çevreyi kirletmez; bu yüzden yenilenebilir enerji kaynağıdır." },
      { id: "pf", baslik: "Güneş Paneli Fiyatları ve Kampanyalar", url: "www.ornekpanel.com/gunes-paneli", ozet: "Güneş enerjisi sistemleri en uygun fiyatla! Hemen satın al, kargo bedava.", icerik: "Bu bir alışveriş sayfasıdır: ürünler, fiyatlar ve sepete ekle düğmeleri. Ödev için bilgi vermez." },
      { id: "meb", baslik: "Yenilenebilir Enerji Kaynakları: Güneş Enerjisi Ders Notu", url: "www.meb.gov.tr/dosyalar/gunes-enerjisi.pdf", tur: "pdf", ozet: "Güneş enerjisinin nasıl elde edildiğini, kullanım alanlarını ve çevreye etkisini anlatan ders notu.", icerik: "Ders notu (PDF): Güneş enerjisi yenilenebilir bir enerji kaynağıdır. Güneş panelleri, güneş kolektörleri ve güneş enerjisi santralleri ile kullanılır. Evlerde su ısıtmada ve elektrik üretiminde yararlanılır." },
      { id: "sunu", baslik: "Güneş Enerjisi Sunumu (6. sınıf)", url: "ogretmen.ornekblog.net/gunes-enerjisi-sunu", tur: "pptx", ozet: "Bir öğretmenin hazırladığı güneş enerjisi sunusu: 12 slayt, resimli.", icerik: "Sunu dosyası: Güneş enerjisinin tanımı, panellerin resmi ve kullanım alanları. Hazırlayan bir öğretmen; kaynakları son slaytta yazıyor." },
      { id: "haber", baslik: "Köyümüze Güneş Enerjisi Santrali Kuruldu", url: "www.ornekhaber.com/koyumuze-santral", ozet: "Köyün tarlasına kurulan güneş enerjisi santrali 300 evin elektriğini karşılayacak.", icerik: "Haber: Köyde kurulan güneş enerjisi santralinin açılışı yapıldı. Haberde santralin kaç eve elektrik vereceği yazıyor." },
      { id: "deney", baslik: "Güneş Enerjisiyle Çalışan Oyuncak Araba Yapalım", url: "www.deneyatolyesi.ornek.org/gunes-araba", ozet: "Küçük bir güneş paneli ve motorla güneş enerjisiyle giden araba yapımı, adım adım.", icerik: "Deney sayfası: Malzemeler, adımlar ve fotoğraflar. Güneş ışığı panele düşünce motor döner, araba ilerler." },
      { id: "atlas", baslik: "Türkiye Güneş Enerjisi Potansiyel Atlası", url: "www.enerji.gov.tr/gunes-atlasi", ozet: "Türkiye'nin her ili için güneşlenme süresini ve güneş enerjisi potansiyelini gösteren harita.", icerik: "Atlas sayfası: Türkiye haritası üzerinde her ilin yıllık güneşlenme süresi ve güneş enerjisi potansiyeli renklerle gösterilir. Kırmızıya yaklaşan bölgelerde güneşten daha çok enerji elde edilebilir." },
      { id: "rapor", baslik: "Güneş Enerjisi Bilgi Notu", url: "www.enerji.gov.tr/dosyalar/gunes-enerjisi-bilgi-notu.pdf", tur: "pdf", ozet: "Güneş enerjisinin Türkiye'deki kullanımı hakkında resmî bilgi notu.", icerik: "Bilgi notu (PDF): Türkiye'de güneş enerjisinden elektrik üretimi, kurulu santraller ve hedefler hakkında bilgiler." },
      { id: "teklif", baslik: "Güneş Enerjisi Fiyat Teklifi Alın", url: "www.ornekmarket.com/gunes-teklif", ozet: "Çatınıza güneş enerjisi sistemi için ücretsiz fiyat teklifi isteyin.", icerik: "Bu bir satış sayfasıdır: telefon numaranızı bırakmanız isteniyor. Ödev için bilgi vermez." },
      { id: "sistem", baslik: "Güneş Sistemi ve Gezegenler", url: "www.cocukbilim.ornek.org/gunes-sistemi", ozet: "Güneş ve çevresinde dönen sekiz gezegen hakkında bilgiler.", icerik: "Gezegenler sayfası: Merkür, Venüs, Dünya, Mars, Jüpiter, Satürn, Uranüs ve Neptün. Enerjiyle ilgili değil." },
      { id: "gozluk", baslik: "Güneş Gözlüğü Modelleri", url: "www.ornekgozluk.com/gunes-gozlugu", ozet: "Yeni sezon güneş gözlüğü modelleri uygun fiyatlarla.", icerik: "Alışveriş sayfası: gözlük modelleri ve fiyatları. Ödevle ilgili değil." },
      { id: "ruzgar", baslik: "Rüzgâr Enerjisi Nasıl Elektriğe Dönüşür?", url: "www.cocukbilim.ornek.org/ruzgar-enerjisi", ozet: "Rüzgâr türbinlerinin pervaneleri dönerek elektrik üretir. Rüzgâr enerjisi de yenilenebilir.", icerik: "Rüzgâr enerjisi sayfası: Rüzgâr türbinin pervanelerini döndürür, jeneratör de bu hareketi elektriğe çevirir. Güneş enerjisi gibi rüzgâr enerjisi de yenilenebilir bir kaynaktır." },
      { id: "eba", baslik: "Güneş Enerjisinin Avantajları ve Dezavantajları", url: "www.eba.gov.tr/icerik/gunes-enerjisi", ozet: "Güneş enerjisi tükenmez ve temizdir; ama geceleri ve bulutlu havada daha az enerji elde edilir.", icerik: "Ders içeriği: Avantajlar: tükenmez, çevreyi kirletmez. Dezavantajlar: gece ve bulutlu havada az enerji, panellerin ilk kurulumu pahalı." }
    ],
    bitis: "Görev tamam! Operatörlerle aradığını hızla buluyorsun.",
    gorevler: [
      { metin: "Kutuya güneş enerjisi yaz ve ara. Sonuçlar ödevine uygun mu?", ipucu: "Arama kutusuna güneş enerjisi yaz, Ara'ya bas. Güneş gözlüğü, güneş sistemi gibi ilgisiz sonuçlara dikkat et.", sart: { tip: "sonuc", icerir: ["cb", "gozluk"] }, cozum: [{ ara: "güneş enerjisi" }] },
      { metin: "İki kelime yan yana geçsin: tırnak içinde ara.", ipucu: "Kutuya \"güneş enerjisi\" yaz: iki kelime çift tırnak içinde olsun. Güneş gözlüğü ve güneş sistemi kaybolur.", sart: { tip: "sonuc", op: ["tirnak"], icerir: ["cb"], icermez: ["gozluk", "sistem", "ruzgar"] }, cozum: [{ ara: "\"güneş enerjisi\"" }] },
      { metin: "Alışveriş sayfalarını çıkar: fiyat kelimesi geçenler gelmesin.", ipucu: "Sorgunun sonuna boşluk bırakıp -fiyat ekle: \"güneş enerjisi\" -fiyat. Eksi ile kelime bitişik yazılır.", sart: { tip: "sonuc", op: ["tirnak", "eksi"], icerir: ["cb"], icermez: ["pf", "teklif"] }, cozum: [{ ara: "\"güneş enerjisi\" -fiyat" }] },
      { metin: "Yalnızca devlet kurumlarının sitelerinde ara.", ipucu: "Devlet kurumlarının adresleri gov.tr ile biter. Sorguya site:gov.tr ekle: \"güneş enerjisi\" site:gov.tr", sart: { tip: "sonuc", op: ["site"], icerir: ["meb", "atlas"], icermez: ["cb", "haber"] }, cozum: [{ ara: "\"güneş enerjisi\" site:gov.tr" }] },
      { metin: "Ödevin için yalnızca PDF belgeleri bul.", ipucu: "filetype:pdf yalnızca PDF dosyalarını getirir: \"güneş enerjisi\" filetype:pdf", sart: { tip: "sonuc", op: ["filetype"], icerir: ["meb"], icermez: ["sunu", "cb"] }, cozum: [{ ara: "\"güneş enerjisi\" filetype:pdf" }] },
      { metin: "Güneş ve rüzgâr enerjisini aynı aramada bul.", ipucu: "İki ifadeyi büyük harfle OR yazarak bağla: \"güneş enerjisi\" OR \"rüzgâr enerjisi\"", sart: { tip: "sonuc", op: ["or"], icerir: ["ruzgar", "cb"], icermez: ["sistem", "gozluk"] }, cozum: [{ ara: "\"güneş enerjisi\" OR \"rüzgâr enerjisi\"" }] },
      { metin: "Türkiye'nin güneş enerjisi atlasını resmî bir sitede bul ve aç.", ipucu: "site:gov.tr ile ara, sonuçlarda Türkiye Güneş Enerjisi Potansiyel Atlası'nın başlığına tıkla.", sart: { tip: "acildi", id: "atlas" }, cozum: [{ ara: "güneş atlası site:gov.tr" }, { ac: "atlas" }] }
    ] },

  activities: {
    lab: {
      title: "Operatörlerle güneş enerjisi araştırması", b: ["a", "b", "c"],
      goal: "Önce sitede arama görevlerini bitir. Sonra gerçek bir arama motorunda aynı operatörleri dene ve sonuç sayılarını karşılaştır.",
      needs: ["Her iki öğrenciye internete bağlı bir bilgisayar", "Tarayıcı (Firefox ya da Chrome)"],
      steps: [
        "Etkinlik bölümündeki görevleri bitir.",
        { t: "Tarayıcıyı aç ve bir arama motoruna git.", pardus: "Uygulamalar menüsünden Firefox'u aç. Adres çubuğuna bir arama motorunun adresini yaz.", windows: "Başlat menüsünden Chrome'u ya da Edge'i aç. Adres çubuğuna bir arama motorunun adresini yaz." },
        "Defterine üç satırlık bir tablo çiz: sorgu, ilk üç sonuç uygun mu, not.",
        "Önce güneş enerjisi yaz ve ara. İlk üç sonuca bak, uygun mu yaz.",
        "Sonra \"güneş enerjisi\" site:gov.tr ile ara. İlk üç sonucu karşılaştır.",
        "\"güneş enerjisi\" filetype:pdf ile ara. Bir PDF'i aç, başlığını defterine yaz.",
        "Aynı aramayı ikinci bir arama motorunda yap. Hangisi ödevin için daha iyi sonuç verdi? Nedenini yaz.",
        "Sıra arkadaşınla konuşun: Sesli ya da görsel arama bu ödevde işinize yarar mıydı?"
      ]
    },
    tahta: {
      title: "Operatörleri tahtada birlikte deniyoruz", b: ["a", "b", "c"],
      goal: "Sınıfça bir arama sorusunu operatörlerle daraltarak cevapla.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "İnternet bağlantısı (yoksa Etkinlik bölümündeki benzetim yeterli)"],
      steps: [
        "Öğretmen Etkinlik bölümündeki arama benzetimini açar.",
        "Her görevde bir sıra grubu sorguyu söyler, bir öğrenci tahtada yazar; sınıf sonuç sayısının nasıl değiştiğini izler.",
        "İnternet varsa aynı sorgular gerçek bir arama motorunda denenir.",
        "Sıra grupları sesli, görsel ve yapay zekâlı aramanın bir kolay, bir dikkat edilecek yanını söyler."
      ]
    },
    kagit: {
      title: "Arama operatörleri çalışma kâğıdı", b: ["a", "b", "c"],
      goal: "İhtiyaca uygun sorguları yaz ve yeni arama teknolojilerini değerlendir.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem"],
      steps: [
        "Birinci bölümde her ihtiyaç için sorguyu yaz.",
        "İkinci bölümde verilen sorgunun ne bulacağını yaz.",
        "Üçüncü bölümde yeni arama teknolojilerinin kolaylığını ve dikkat edilecek yanını yaz."
      ],
      sheet: [
        { h: "1. Sorguyu yaz", type: "table", head: ["İhtiyaç", "Sorgu"], rows: [["\"Van kedisi\" sözcükleri yan yana geçsin", ""], ["Kapadokya hakkında yalnızca PDF belgeleri", ""], ["Futbol haberleri, transfer kelimesi geçmesin", ""], ["Yalnızca devlet kurumlarının sayfalarında deprem bilgisi", ""]] },
        { h: "2. Bu sorgu ne bulur?", type: "table", head: ["Sorgu", "Ne bulur?"], rows: [["\"geri dönüşüm\" site:gov.tr", ""], ["kedi OR köpek bakımı", ""], ["\"güneş enerjisi\" filetype:pdf", ""]] },
        { h: "3. Sesli arama, görsel arama ve yapay zekâlı arama: kolaylığı ve dikkat edilecek yanı", type: "lines", n: 4 }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Güneş enerjisi ödevi için karışık sonuçlar (2. slayt). Hedefler (3. slayt)." },
    { m: 10, h: "Arama motorları", d: "Arama motoru nedir, örnekler (5. slayt). Arama motoru seçme ölçütleri (6. slayt)." },
    { m: 15, h: "Arama operatörleri", d: "Beş operatör (8. slayt), sonuçların daralması (9. slayt), aynı ödev iki farklı arama (10. slayt), eşleştirme (11. slayt)." },
    { m: 10, h: "Etkinlik 1", d: "Arama benzetimi: ilk dört görev. Tahtalı sınıfta sınıfça." },
    { part: "2. ders" },
    { m: 15, h: "Etkinlik 2", d: "Benzetimin kalan görevleri, ardından ikililer gerçek bir arama motorunda aynı sorguları dener ve iki arama motorunu karşılaştırır. Bilgisayarsız sınıfta çalışma kâğıdıyla." },
    { m: 10, h: "Yeni internet teknolojileri", d: "Sesli, görsel ve yapay zekâlı arama (13. slayt), verimlilik: kolaylık ve dikkat (14. slayt)." },
    { m: 8, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 7, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Arama motorlarına örnek verir ve gelişmiş arama, gizlilik, güvenli arama ve dil ölçütleriyle seçer. (a)",
      "Tırnak, eksi, site:, filetype: ve OR operatörleriyle ihtiyacına uygun sorgu yazar. (b)",
      "Sonuçları daraltarak aradığı bilgiye ulaşır ve iki arama motorunun sonuçlarını karşılaştırır. (b)",
      "Sesli, görsel ve yapay zekâlı aramanın kolaylıklarını ve dikkat edilecek yanlarını açıklar. (c)"
    ]
  },
  teacherNotes: [
    "Benzetimdeki sonuçlar ders için yazılmış örneklerdir; gov.tr adresli sonuçlar gerçek kurumların alan adlarını gösterir ama sayfaların kendisi örnektir. Öğrencilere bunu söyleyin.",
    "Gerçek arama motorlarında sonuç sayıları her gün değişir ve çok büyüktür. Önemli olan sayının operatörle küçülmesini görmektir.",
    "Laboratuvarda güvenli arama (SafeSearch) ayarının açık olduğunu kontrol edin.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Güneş enerjisi ödevi için arama yaptık ama karşımıza güneş gözlükleri ve panel fiyatları çıktı. Arama motoruna tam olarak ne istediğimizi nasıl söyleriz?",

  // Slaytlar tools/deste ile çizildi (1600×900). Operatör eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 10. HAFTA. İleri Düzey İnternet Araması. Arama motorları · Arama operatörleri · Yeni internet teknolojileri." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Güneş enerjisi ödevi için aradık. Ama... Binlerce sonuç. Hangisine bakacağız? Karışık sonuçlar. Güneş gözlüğü, panel fiyatları. İleri düzey arama. Sonuçları daraltırız. Arama motoruna nasıl sorduğumuz, bulduğumuz sonuçları değiştirir." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Arama motorları. Hangileri var, nasıl seçeriz? Arama operatörleri. Tırnak, eksi, site:, filetype:, OR. Yeni teknolojiler. Sesli, görsel ve yapay zekâlı arama." },
    { img: "04-b1.png", alt: "1. Arama Motorları. İnternette bilgi nasıl bulunur?" },
    { img: "05-tanim.png", alt: "ARAMA MOTORU. Arama motoru nedir? Arama motoru, internetteki milyonlarca sayfayı tarayıp yazdığımız kelimelere uyan sayfaları listeleyen bir hizmettir. Örnekler: Google, Bing, Yandex, DuckDuckGo. Hepsi tarayıcıdan açılır, üyelik gerektirmez.", b: "a" },
    { img: "06-secim.png", alt: "ARAMA MOTORU SEÇME. Hangi arama motorunu kullanalım? Gelişmiş arama. Operatörleri ve gelişmiş arama sayfası var mı? Gizlilik. Aramalarımı kaydediyor mu? Güvenli arama. Uygunsuz içeriği süzüyor mu? Dil. Türkçe sonuçlarda başarılı mı? Aynı aramayı iki farklı arama motorunda yapıp sonuçları karşılaştırabiliriz.", b: "a" },
    { img: "07-b2.png", alt: "2. Arama Operatörleri. Arama motoruna tam olarak ne istediğimizi söyleyelim." },
    { img: "08-operatorler.png", alt: "OPERATÖRLER. Beş operatör, beş işlem. “...”: Tam ifade: “güneş enerjisi”. -. Çıkar: -fiyat. site: Yalnızca o alanda: site:gov.tr. filetype: Dosya türü: filetype:pdf. OR. Ya da: güneş OR rüzgâr. OR büyük harfle yazılır. Eksi ile site: kelimeye bitişik yazılır, arada boşluk olmaz.", b: "b" },
    { img: "09-daralma.png", alt: "SONUÇLARI DARALTMA. Her operatör sonuçları daraltır. güneş enerjisi 13 sonuç. Tırnakla 10 sonuç. -fiyat eklenince 8 sonuç. site:gov.tr ile 4 sonuç. filetype:pdf ile 2 sonuç.", b: "b" },
    { img: "10-ornek.png", alt: "ÖRNEK. Aynı ödev, iki farklı arama. güneş enerjisi. Güneş gözlüğü modelleri. Güneş paneli fiyatları. Güneş sistemi ve gezegenler. “güneş enerjisi” site:gov.tr. Güneş enerjisi ders notu. Güneş enerjisi potansiyel atlası. Güneş enerjisinin avantajları.", b: "b" },
    {eslestir: {ust: "OPERATÖRÜ SEÇELİM",text: "Her ihtiyacı **uygun arama operatörüyle** eşleştir.",pairs: [["Yalnızca devlet kurumlarının sayfaları","site:gov.tr"],["Ödev için PDF belgesi","filetype:pdf"],["Alışveriş sayfaları gelmesin","-fiyat"],["Sözcükler yan yana ve bu sırada geçsin","\"tam ifade\""]]},h: "Operatörü seçelim",b: "b"},
    { img: "12-b3.png", alt: "3. Yeni İnternet Teknolojileri. Aramanın yeni yolları." },
    { img: "13-yeni.png", alt: "YENİ TEKNOLOJİLER. Artık yazmadan da arayabiliyoruz. Sesli arama. Konuşarak sorarız. Eller serbest, hızlı. Görsel arama. Fotoğrafla ararız. Bu bitki ne? Yapay zekâ ile arama. Soruya özet cevap verir. Kaynağını kontrol ederiz.", b: "c" },
    { img: "14-verimlilik.png", alt: "VERİMLİLİK. Yeni teknolojiler işimizi kolaylaştırıyor mu? Kolaylık. Daha hızlı sonuç. Yazmadan, konuşarak ya da fotoğrafla. Uzun sayfalar yerine kısa özet. Dikkat. Özet yanlış olabilir: kaynağa bak. Ses ve fotoğraf kaydedilebilir. Tek kaynakla yetinme.", b: "c" },
    { img: "15-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Hesap tablosu","Arama motoru","Ses düzenleyici","E-posta"],ok: 1,why: "Arama motoru internetteki sayfaları tarayıp aradığımız kelimelere uyan sayfaları listeler."},h: "İnternetteki sayfalar arasından yazdığımız kelimelere uyanları listeleyen hizmete ne denir?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["güneş enerjisi pdf","\"güneş enerjisi\" -pdf","\"güneş enerjisi\" filetype:pdf","pdf OR güneş"],ok: 2,why: "filetype:pdf yalnızca PDF belgelerini getirir; tırnak da sözcükleri birlikte arar.",mono: true},h: "Güneş enerjisi hakkında yalnızca PDF belgeleri bulmak için hangi sorguyu yazarız?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Eksi (-)","site:","OR","Tırnak"],ok: 0,why: "Eksi işareti, istemediğimiz kelimenin geçtiği sonuçları çıkarır: -fiyat",mono: true},h: "\"fiyat\" kelimesi geçen sonuçların gelmemesi için hangi operatörü kullanırız?",b: "b"},
    {soru: {ust: "SORU 4 / 4",opts: ["Hiçbir şeye bakmadan kabul ederiz","Yalnızca ilk cümlesini okuruz","Arkadaşımıza göndeririz","Verdiği bilgiyi güvenilir bir kaynakta kontrol ederiz"],ok: 3,why: "Yapay zekâ ile arama hızlıdır ama yanlış bilgi verebilir. Bilgiyi güvenilir bir kaynakta doğrularız."},h: "Yapay zekâlı arama bir soruya kısa cevap verdi. Ne yaparız?",b: "c"},
    { img: "20-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Arama motorlarını sayıp ihtiyacıma göre seçebilirim. Tırnak, eksi, site:, filetype: ve OR operatörleriyle arama yapabilirim. Sonuçları daraltarak aradığımı hızlı bulabilirim. Sesli, görsel ve yapay zekâlı aramayı verimlilik açısından değerlendirebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Arama motoru</mark>: internetteki sayfaları tarayıp kelimelerimize uyanları listeler. Seçerken: <mark>gelişmiş arama</mark>, <mark>gizlilik</mark>, <mark>güvenli arama</mark>, <mark>dil</mark>.", b: "a" },
    { t: "Operatörler: <mark>\"tam ifade\"</mark>, <mark>-çıkar</mark>, <mark>site:gov.tr</mark>, <mark>filetype:pdf</mark>, <mark>a OR b</mark>.", b: "b" },
    { t: "Her operatör sonuçları <mark>daraltır</mark>; aradığımızı daha hızlı buluruz.", b: "b" },
    { t: "Yeni teknolojiler: <mark>sesli</mark>, <mark>görsel</mark> ve <mark>yapay zekâlı</mark> arama. Hızlıdır ama bilgiyi <mark>güvenilir kaynakta doğrularız</mark>.", b: "c" }
  ],
  defterSayfa: [
    { h: "Arama motorları" },
    { p: "Arama motoru, internetteki sayfaları tarayıp yazdığımız kelimelere uyan sayfaları listeleyen hizmettir. Örnekler: Google, Bing, Yandex, DuckDuckGo." },
    { ul: ["Gelişmiş arama: operatörler ve gelişmiş arama sayfası var mı?", "Gizlilik: aramalarımı kaydediyor mu?", "Güvenli arama: uygunsuz içeriği süzüyor mu?", "Dil: Türkçe sonuçlarda başarılı mı?"] },
    { h: "Arama operatörleri" },
    { tablo: { bas: ["Operatör", "Ne yapar?", "Örnek"], satir: [
      ["\"...\"", "Sözcükleri yan yana ve bu sırada arar", "\"güneş enerjisi\""],
      ["-", "Kelimenin geçtiği sonuçları çıkarır", "\"güneş enerjisi\" -fiyat"],
      ["site:", "Yalnızca o alandaki sayfalarda arar", "\"güneş enerjisi\" site:gov.tr"],
      ["filetype:", "Yalnızca o dosya türünü getirir", "\"güneş enerjisi\" filetype:pdf"],
      ["OR", "İki ifadeden birini içerenleri getirir", "\"güneş enerjisi\" OR \"rüzgâr enerjisi\""]
    ] } },
    { p: "OR büyük harfle yazılır. Eksi ve site: kelimeye bitişik yazılır, arada boşluk olmaz." },
    { h: "Yeni internet teknolojileri" },
    { cols: [
      [{ alt: "Kolaylık" }, { ul: ["Sesli arama: konuşarak sorarız", "Görsel arama: fotoğrafla ararız", "Yapay zekâ: kısa özet cevap verir"] }],
      [{ alt: "Dikkat" }, { ul: ["Özet yanlış olabilir: kaynağa bak", "Ses ve fotoğraf kaydedilebilir", "Tek kaynakla yetinme"] }]
    ] }
  ]
});
