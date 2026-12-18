/* 5. Sınıf · Tema 1 · BTY.5.1.1 Günlük yaşamda kullanılan bilişim teknolojilerini sınıflandırabilme
   Süreç bileşenleri: a) temel kavramları belirler  b) geçmişten günümüze benzerlik ve farklılıkları ilişkilendirir
   c) kullanım alanlarına göre gruplandırır
   2026-2027 yıllık planına göre 1. haftada a ve b işlenir; c (kullanım alanları) 2. haftada BTY.5.1.2 ile birlikte.
   Yapı 5. sınıf 13. hafta ve 6. sınıf 11. hafta derslerindeki gibi: görsel slaytlar, eşleştirme ve tıklanabilir sorular,
   A4 ders notu (defterSayfa) ve üç sınıf ortamı için etkinlik. Slayt görselleri: content/img/5-1-1-bilisim-teknolojileri/ */
BD.lesson({
  id: "5-1-1-bilisim-teknolojileri",
  grade: "5", theme: 1, week: 1,
  title: "Bilişim Teknolojilerinin Sınıflandırılması",
  outcome: "BTY.5.1.1",
  covers: ["a", "b"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Bu sabah uyandığından beri kaç teknoloji kullandın? Çalan alarm, açılan televizyon, okul zili, servisteki harita... Parmaklarınla say bakalım. Bugün bunların ortak adını öğreneceğiz!",

  // Slaytlar 1600×900 görsel. Kavram eşleştirmesi sürükle-bırak (assets/eslestir.js), değerlendirmenin 3 sorusu tıklanabilir (assets/soru.js).
  slides: [
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 1. HAFTA. Bilişim Teknolojilerinin Sınıflandırılması. Temel kavramlar · Bilişim teknolojileri · Dünden bugüne. Dizüstü bilgisayar, akıllı telefon, tablet ve bulut çizimi." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Bu sabah uyandığından beri kaç teknoloji kullandın? Çalar saat, televizyon, okul zili, akıllı telefon, yol haritası, etkileşimli tahta. Parmaklarınla say! Bugün bu araçların ortak adını öğreneceğiz." },
    { img: "03-konular.png", alt: "BU DERSTE. Neler öğreneceğiz? 1. Temel kavramlar: bilgi, iletişim, teknoloji ve bilişim. 2. Bilişim teknolojileri: nedir, BİT, bulut bilişim, sosyal medya. 3. Dünden bugüne: benzerlikler ve farklılıklar." },
    { img: "04-b1.png", alt: "1. Temel kavramlar. Bilgi · İletişim · Teknoloji · Bilişim." },
    { img: "05-kavramlar.png", alt: "TEMEL KAVRAMLAR. Dört anahtar kavram. Bilgi: Okuyarak, dinleyerek ya da gözlem yaparak öğrendiğimiz şeyler. Örnek: Yarın yağmur yağacağını bilmek. İletişim: Duygu, düşünce ve bilgiyi başkasıyla paylaşmak. Örnek: Konuşmak, yazmak, mesaj göndermek. Teknoloji: İşimizi kolaylaştırmak için ürettiğimiz araçlar. Örnek: Tekerlek, saat, bilgisayar. Bilişim: Bilginin bilgisayar gibi araçlarla toplanması, saklanması, işlenmesi ve iletilmesi. Örnek: Notlarını bilgisayarda saklamak.", b: "a" },
    { eslestir: {
      ust: "KAVRAMLARI EŞLEŞTİRELİM",
      text: "Her kavramı doğru **örnekle** eşleştir.",
      pairs: [["Bilgi", "Hava durumunu öğrenmek"], ["İletişim", "Arkadaşla konuşmak"], ["Teknoloji", "Tekerlek"], ["Bilişim", "Bilgisayarda not saklamak"]]
    }, h: "Kavram ve örnek", b: "a" },
    { img: "06-b2.png", alt: "2. Bilişim teknolojileri. Nedir? · BİT · Bulut bilişim · Sosyal medya." },
    { img: "07-nedir.png", alt: "BİLİŞİM TEKNOLOJİLERİ. Bilişim teknolojileri nedir? Bilgiyi toplamak, saklamak, işlemek ve iletmek için kullandığımız araçlardır. Toplar: klavye, kamera, mikrofon. Saklar: bellek, disk, bulut. İşler: hesap yapar, düzenler. İletir: internet, mesaj, e-posta. Örnekler: bilgisayar, akıllı telefon, tablet, etkileşimli tahta, yazıcı.", b: "a" },
    { img: "08-bit-bulut.png", alt: "BİLİŞİM TEKNOLOJİLERİ. BİT, bulut bilişim ve sosyal medya. BİT (bilgi ve iletişim teknolojileri): Bilgiyi paylaşmamızı ve haberleşmemizi sağlayan teknolojiler. Örnek: telefon, televizyon, radyo, internet. Bulut bilişim: Dosyaları kendi bilgisayarımız yerine internetteki bilgisayarlarda saklamak. İnternet olan her yerden açılır. Örnek: Ödevini okulda kaydedip evde açmak. Sosyal medya: İnsanların internette yazı, fotoğraf ve video paylaştığı ortamlar. Dikkat: Çoğu 13 yaşından büyükler için yapılmıştır.", b: "a" },
    { img: "09-neden.png", alt: "BİLİŞİM TEKNOLOJİLERİ. Bu teknolojileri neden kullanırız? Hayatı kolaylaştırır: Ödevini evden gönderebilirsin. İşleri hızlandırır: Mektup günler sürer, mesaj saniyeler. Maliyeti azaltır: Kâğıttan, yoldan ve paradan tasarruf edilir. Verimliliği artırır: Aynı sürede daha çok iş yapılır.", b: "a" },
    { img: "10-hangisi.png", alt: "KISA ETKİNLİK. Hangileri bilişim teknolojisidir? Elini kaldır, nedenini söyle. İpucu: iki doğru cevap var! A: Tablet. B: Çekiç. C: Yazıcı. D: Bisiklet.", b: "a" },
    { img: "11-b3.png", alt: "3. Dünden bugüne. Benzerlikler · Farklılıklar." },
    { img: "12-tahmin.png", alt: "KISA ETKİNLİK. Tahmin et: Bu ne? Saat, fotoğraf makinesi, harita, müzik çalar, mektup. Hem saat, hem fotoğraf makinesi, hem harita, hem müzik çalar, hem de mektup. Üstelik cebine sığıyor!", b: "b" },
    { img: "13-cevap.png", alt: "CEVAP. Akıllı telefon! Eskiden bu işlerin her biri için ayrı bir cihaz gerekiyordu. Saat, fotoğraf makinesi, harita, müzik çalar ve mektup: 5 ayrı cihaz. Bugün tek cihaz: akıllı telefon.", b: "b" },
    { img: "14-ayni-is.png", alt: "DÜNDEN BUGÜNE. İşler aynı, araçlar farklı. Daktilo → yazı programı. Benzerlik: İkisiyle de yazı yazılır. Farklılık: Hata tek tuşla silinir, yazı kaydedilir. Teyp → müzik uygulaması. Benzerlik: İkisiyle de müzik dinlenir. Farklılık: Binlerce şarkı tek cihaza sığar. Mektup → mesaj, e-posta. Benzerlik: İkisiyle de haber iletilir. Farklılık: Günler yerine saniyeler sürer. İlk bilgisayar → dizüstü. Benzerlik: İkisi de hesap yapar. Farklılık: Çok daha küçük ve hızlıdır.", b: "b" },
    { img: "15-kuculdu.png", alt: "DÜNDEN BUGÜNE. Bilgisayarlar nasıl küçüldü? ENIAC, 1946: İlk bilgisayarlardan biri. Yaklaşık 27 ton geliyordu, yani 4-5 fil kadar. Koca bir odayı dolduruyordu. Dizüstü: Yaklaşık 2 kilo. Çantaya sığar. Telefon: 200 gram kadar. Cebe sığar. Bugünkü bir telefon, ENIAC'tan milyonlarca kat hızlı hesap yapar.", b: "b" },
    { img: "16-ailene-sor.png", alt: "KISA ETKİNLİK. Büyüklerin çocukken ne kullanırdı? Tahmin et, sonra arkadaşınla karşılaştır. Her satır için bir benzerlik, bir farklılık söyle. Tablo: İş, Dün, Bugün. Müzik dinlemek, fotoğraf çekmek, haberleşmek, ödev yazmak.", b: "b" },
    { img: "17-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 3 soru: her bölümden bir soru." },
    { soru: { ust: "SORU 1 / 3", opts: ["Bilgi", "Bilişim", "İletişim", "Teknoloji"], ok: 2, why: "Duygu, düşünce ve bilgiyi başkasıyla paylaşmaya iletişim denir. Mesaj yazmak bir iletişimdir." }, h: "Arkadaşına “Yarın kütüphanede buluşalım.” diye mesaj yazdın. Bu hangi kavrama örnektir?" },
    { soru: { ust: "SORU 2 / 3", opts: ["Sosyal medya", "Bulut bilişim", "Daktilo", "Teyp"], ok: 1, why: "Dosyaları internetteki bilgisayarlarda saklayıp her yerden açmaya bulut bilişim denir." }, h: "Ödevini internette saklayıp hem okulda hem evde açıyorsun. Buna ne denir?" },
    { soru: { ust: "SORU 3 / 3", opts: ["İkisi de internete bağlanır.", "İkisi de cebe sığar.", "İkisinde de hata tek tuşla silinir.", "İkisiyle de yazı yazılır."], ok: 3, why: "İş aynı kaldı: yazı yazmak. Silme ve kaydetme ise yazı programının getirdiği farklılıktır." }, h: "Daktilo ile yazı programının benzerliği nedir?" },
    { img: "18-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Bilgi, iletişim, teknoloji ve bilişim kavramlarını açıklayabilirim. Bilişim teknolojilerine örnek verebilirim. Bulut bilişim ve sosyal medyanın ne olduğunu söyleyebilirim. Bir teknolojinin dünü ile bugünü arasında benzerlik ve farklılık bulabilirim.", end: true }
  ],

  // Kavram kavanozu etkinliğinde gruplar internet olmadan bu kartlardan araştırır.
  infoCards: [
    { h: "Bilgi", p: "Okuyarak, dinleyerek ya da gözlem yaparak öğrendiğimiz şeyler. Örnek: hava durumu." },
    { h: "İletişim", p: "Duygu, düşünce ve bilgiyi paylaşmak. Örnek: konuşmak, yazmak, mesaj göndermek." },
    { h: "Teknoloji", p: "İşimizi kolaylaştırmak için ürettiğimiz araçlar. Örnek: tekerlek, saat, bilgisayar." },
    { h: "Bilişim", p: "Bilginin bilgisayarla toplanması, saklanması, işlenmesi ve iletilmesi." },
    { h: "BİT", p: "Bilgi ve iletişim teknolojileri: telefon, bilgisayar, televizyon, radyo, internet." },
    { h: "Bulut Bilişim", p: "Dosyaları internetteki bilgisayarlarda saklamak. Her yerden ulaşılır, internet gerekir." },
    { h: "Sosyal Medya", p: "İnternette yazı, fotoğraf ve video paylaşılan ortamlar. Çoğu 13 yaş üstü içindir." }
  ],

  notebook: [
    { t: "<mark>Bilgi</mark> öğrendiğimiz şeylerdir. <mark>İletişim</mark> bilgiyi ve düşüncemizi başkasıyla paylaşmaktır. <mark>Teknoloji</mark> işimizi kolaylaştıran araçlardır.", b: "a" },
    { t: "<mark>Bilişim teknolojileri</mark>: Bilgiyi toplamak, saklamak, işlemek ve iletmek için kullandığımız araçlardır. Örnek: bilgisayar, tablet, akıllı telefon.", b: "a" },
    { t: "<mark>Bulut bilişim</mark> dosyaları internetteki bilgisayarlarda saklamaktır. <mark>Sosyal medya</mark> internette paylaşım yapılan ortamlardır; çoğu 13 yaş üstü içindir.", b: "a" },
    { t: "Geçmişten bugüne <mark>işler aynı kaldı, araçlar değişti</mark>. Daktilo yerine yazı programı, mektup yerine mesaj kullanıyoruz.", b: "b" },
    { t: "Bilgisayarlar zamanla <mark>küçüldü ve hızlandı</mark>. İlk bilgisayarlar bir odayı doldururdu, bugün cebimize sığıyor.", b: "b" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Temel kavramlar" },
    { dl: [
      ["Bilgi", "Okuyarak, dinleyerek ya da gözlem yaparak öğrendiğimiz şeylerdir."],
      ["İletişim", "Duygu, düşünce ve bilgiyi başkasıyla paylaşmaktır."],
      ["Teknoloji", "İşimizi kolaylaştırmak için ürettiğimiz araçlardır (tekerlek, saat, bilgisayar)."],
      ["Bilişim", "Bilginin bilgisayar gibi araçlarla toplanması, saklanması, işlenmesi ve iletilmesidir."]
    ] },
    { h: "Bilişim teknolojileri" },
    { p: "Bilgiyi <b>toplamak</b>, <b>saklamak</b>, <b>işlemek</b> ve <b>iletmek</b> için kullandığımız araçlardır." },
    { p: "<b>Örnekler:</b> bilgisayar, akıllı telefon, tablet, etkileşimli tahta, yazıcı" },
    { dl: [
      ["BİT", "Bilgi ve iletişim teknolojileri. Bilgiyi paylaşmamızı ve haberleşmemizi sağlar (telefon, televizyon, radyo, internet)."],
      ["Bulut bilişim", "Dosyaları internetteki bilgisayarlarda saklamaktır. İnternet olan her yerden açılır."],
      ["Sosyal medya", "İnsanların internette yazı, fotoğraf ve video paylaştığı ortamlardır. Çoğu 13 yaşından büyükler içindir."]
    ] },
    { alt: "Bilişim teknolojilerini neden kullanırız?" },
    { ul: ["Hayatı kolaylaştırır.", "İşleri hızlandırır.", "Maliyeti azaltır.", "Verimliliği artırır."] },
    { h: "Dünden bugüne bilişim teknolojileri" },
    { p: "Geçmişten bugüne <b>işler aynı kaldı, araçlar değişti.</b>" },
    { tablo: { bas: ["Dün → Bugün", "Benzerlik", "Farklılık"], satir: [
      ["Daktilo → Yazı programı", "Yazı yazılır.", "Hata silinir, yazı kaydedilir."],
      ["Teyp → Müzik uygulaması", "Müzik dinlenir.", "Binlerce şarkı tek cihaza sığar."],
      ["Mektup → Mesaj, e-posta", "Haber iletilir.", "Günler yerine saniyeler sürer."],
      ["İlk bilgisayar → Dizüstü", "Hesap yapılır.", "Çok daha küçük ve hızlıdır."]
    ] } },
    { p: "İlk bilgisayarlardan <b>ENIAC</b> (1946) yaklaşık 27 ton gelirdi ve bir odayı doldururdu. Bugün akıllı telefonlar cebimize sığıyor." }
  ],

  // Oyun bölümü şu an kapalı (app.js EK_BOLUM); açılırsa Dün / Bugün yakalama oyunu çıkar.
  sort: {
    title: "Dün mü, bugün mü?",
    intro: "Her aracı geldiği zamana göre yakala.",
    oyun: "yakala",
    b: "b",
    cats: ["Dün", "Bugün"],
    items: [
      { t: "Daktilo", c: 0 }, { t: "Teyp", c: 0 }, { t: "Mektup", c: 0 }, { t: "Oda büyüklüğünde bilgisayar", c: 0 },
      { t: "Yazı programı", c: 1 }, { t: "Müzik uygulaması", c: 1 }, { t: "E-posta", c: 1 }, { t: "Dizüstü bilgisayar", c: 1 }
    ]
  },

  activities: {
    lab: {
      title: "Kavram kartlarım",
      goal: "Bilgisayarda bir yazı programı aç; dört kavramı kendi örneklerinle yaz, bir dün ve bugün karşılaştırması ekle.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      b: ["a", "b"],
      steps: [
        { t: "Bir yazı programı aç.", pardus: "Uygulamalar menüsünden Ofis → LibreOffice Writer'ı aç.", windows: "Başlat menüsüne Not Defteri yaz ve aç." },
        "İlk satıra adını ve \"Kavram kartlarım\" başlığını yaz.",
        "Bilgi, iletişim, teknoloji ve bilişim kavramlarını alt alta yaz. Her birinin yanına kendi hayatından bir örnek yaz.",
        "Sınıfta gördüğün iki bilişim teknolojisini yaz. Her biri bilgiyi topluyor mu, saklıyor mu, işliyor mu, iletiyor mu?",
        "Bir dün ve bugün eşleşmesi seç (örnek: mektup → mesaj). Bir benzerlik ve bir farklılık yaz.",
        { t: "Dosyanı Belgeler klasörüne 5A_Ayse_Kavramlar gibi kendi sınıfın ve adınla kaydet.", pardus: "Dosya → Farklı Kaydet'e bas, Belgeler klasörünü seç, adı yazıp Kaydet'e bas.", windows: "Dosya → Farklı Kaydet'e bas, Belgeler klasörünü seç, adı yazıp Kaydet'e bas." },
        "Yazdıklarını yanındaki arkadaşına oku. Onun örneklerinden birini defterine yaz."
      ]
    },
    tahta: {
      title: "Kavram kavanozu",
      goal: "Temel kavramları gruplarla araştır ve sınıfa tanıt, sonra dün ve bugünü tahtada birlikte karşılaştır.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "İçinde kavram kâğıtları olan bir kavanoz ya da kutu", "Bilgi kartları (çalışma kâğıdıyla yazdırılır)"],
      b: ["a", "b"],
      steps: [
        "Sınıf 7 gruba ayrılır. Her grubun sözcüsü kavanozdan bir kavram kâğıdı çeker.",
        "Gruplar kendi kavramının bilgi kartını 5 dakika okur ve günlük hayattan bir örnek bulur.",
        "Her grup sözcüsü kavramını 1 dakikada sınıfa tanıtır. Diğer gruplar en az bir soru sorar.",
        "Öğretmen \"Kavramları eşleştirelim\" slaytını açar. Bir gönüllü tahtada kartları sürükler, sınıf kontrol eder.",
        "Öğretmen \"İşler aynı, araçlar farklı\" slaytını açar. Sınıf her satır için kendi örneğini söyler.",
        "\"Büyüklerin çocukken ne kullanırdı?\" tablosu sınıfça doldurulur. Gönüllüler cevapları tahtaya yazar."
      ]
    },
    kagit: {
      title: "Zaman tüneli afişi",
      goal: "Bir teknolojinin dününü ve bugününü anlatan bir afiş hazırla, çalışma kâğıdını doldur.",
      needs: ["Yazdırılmış çalışma kâğıdı (bilgi kartları dahil)", "A4 ya da A3 kâğıt, boya kalemleri"],
      b: ["a", "b"],
      steps: [
        "Sınıf 4 gruba ayrılır. Her grup bir eşleşme alır: daktilo-yazı programı, teyp-müzik uygulaması, mektup-mesaj, ilk bilgisayar-dizüstü bilgisayar.",
        "Grup, kâğıdın sol yarısına eski teknolojiyi, sağ yarısına bugünkü hâlini çizer.",
        "Ortaya bir ok çizip üstüne \"Benzerlik\", altına \"Farklılık\" yazarlar.",
        "Afişin köşesine bu araç bilgiyi topluyor mu, saklıyor mu, işliyor mu, iletiyor mu, yazarlar.",
        "Afişler tahtaya sırayla asılır ve bir zaman tüneli oluşur. Her grup 1 dakikada afişini anlatır.",
        "Herkes çalışma kâğıdındaki görevleri tek başına doldurur."
      ],
      sheet: [
        { h: "1. Her kavrama kendi hayatından bir örnek yaz.", type: "table", head: ["Kavram", "Benim örneğim"], rows: [["Bilgi", ""], ["İletişim", ""], ["Teknoloji", ""], ["Bilişim", ""]] },
        { h: "2. Dün ve bugün: Benzerlik ve farklılığı yaz.", type: "table", head: ["Dün → Bugün", "Benzerlik", "Farklılık"], rows: [["Daktilo → Yazı programı", "", ""], ["Teyp → Müzik uygulaması", "", ""], ["Mektup → Mesaj", "", ""]] },
        { h: "3. Bir büyüğüne sor: Çocukken müzik dinlemek için ne kullanırdı? Sen ne kullanıyorsun? Bir benzerlik ve bir farklılık yaz.", type: "lines", n: 3 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "\"Bilişim teknolojileri\" kavramını ortaya yazıp etrafına bildiğin örnekleri ekleyerek bir kavram haritası yap.",
      "Araç kartlarını (daktilo, yazı programı, teyp, müzik uygulaması, mektup, mesaj) \"Dün\" ve \"Bugün\" diye iki sıraya diz.",
      "Dört kavram kartını (bilgi, iletişim, teknoloji, bilişim) slayttaki örnek kartlarıyla eşleştir."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Bilişim teknolojilerinin temel kavramlarıyla 6 kelimelik bir bulmaca hazırla, arkadaşına çözdür.",
      "Evde bir aile büyüğüne çocukken hangi teknolojileri kullandığını sor. Cevaplarını bir röportaj olarak yaz.",
      "Telefonun 1876'dan bugüne nasıl değiştiğini gösteren bir zaman çizelgesi çiz."
    ] }
  },

  quiz: [
    { q: "Bilgiyi toplamak, saklamak, işlemek ve iletmek için kullandığımız araçlara ne denir?", o: ["Bilişim teknolojileri", "El aletleri", "Doğal kaynaklar"], a: 0, b: "a", hint: "Bilgisayar ve telefon bilgiyle ne yapar? Onları düşün.", why: "Bilgiyi toplayan, saklayan, işleyen ve ileten araçlara bilişim teknolojileri denir." },
    { q: "Dosyalarını internette saklayıp okuldan da evden de açıyorsun. Buna ne denir?", o: ["Sosyal medya", "Bulut bilişim", "Daktilo"], a: 1, b: "a", hint: "Dosyaların saklandığı bu yeri gökyüzündeki bir şeye benzetiriz.", why: "Dosyaları internette saklayıp her yerden açmaya bulut bilişim denir." },
    { q: "Arkadaşına mesaj yazıp düşünceni paylaşmak hangi kavrama örnektir?", o: ["Teknoloji", "Bilgi", "İletişim"], a: 2, b: "a", hint: "Düşünceni başkasıyla paylaştığında ne yapmış olursun?", why: "Duygu, düşünce ve bilgiyi paylaşmaya iletişim denir." },
    { q: "Daktilo ile bilgisayardaki yazı programının benzerliği nedir?", o: ["İkisi de internete bağlanır", "İkisinde de hata silinir", "İkisiyle de yazı yazılır"], a: 2, b: "b", why: "İş aynı kaldı: yazı yazmak. Silme ve kaydetme ise yazı programının getirdiği farklılıktır.", hint: "İki aracın ikisinin de yaptığı işi düşün." },
    { q: "Bugünkü bilgisayarların ilk bilgisayarlardan farkı nedir?", o: ["Daha küçük ve hızlıdır", "Daha büyük ve ağırdır", "Elektrik kullanmaz"], a: 0, b: "b", hint: "İlk bilgisayarlar koca bir odayı kaplardı.", why: "Bilgisayarlar zamanla küçüldü ve hızlandı. Bugün cebimize sığıyorlar." }
  ],

  crossword: [
    { a: "Bilgi", c: "Öğrendiğimiz ve anladığımız şeyler" },
    { a: "İletişim", c: "Düşüncemizi ve bilgimizi başkasıyla paylaşmak" },
    { a: "Teknoloji", c: "İşimizi kolaylaştırmak için ürettiğimiz araçlar" },
    { a: "Bilişim", c: "Bilginin bilgisayarla toplanması, saklanması, işlenmesi ve iletilmesi" },
    { a: "Bulut", c: "Dosyaları internetteki bilgisayarlarda saklamaya ... bilişim denir" },
    { a: "Daktilo", c: "Yazı programından önce kullanılan, hatası silinemeyen yazı makinesi" },
    { a: "Teyp", c: "Kasetle müzik çalan eski cihaz" },
    { a: "Mektup", c: "Mesaj ve e-postadan önce haber iletmek için kâğıda yazılırdı" }
  ],

  assessment: {
    tool: "Dereceli puanlama anahtarı (kavram kartları, kavram kavanozu sunumu ya da afiş)",
    items: [
      "İçerik: Bilgi, iletişim, teknoloji ve bilişim kavramlarını doğru açıklar ve örnek verir. (a)",
      "İçerik: Bilişim teknolojilerine örnek verir; bulut bilişim ve sosyal medyayı açıklar. (a)",
      "İçerik: Bir teknolojinin dünü ile bugünü arasında bir benzerlik ve bir farklılık söyler. (b)",
      "Düzen: Kartlar, sunum ya da afiş başlıklı, okunaklı ve sıralıdır.",
      "Her ölçüt 3 düzeyde puanlanır: 3 tam, 2 kısmen, 1 geliştirilmeli. Sunum sonundaki 3 soru ve öz değerlendirme slaytı da kullanılabilir."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Bu sabahtan beri kaç teknoloji kullandın?\" sorusu (2. slayt). Öğrencilerin saydığı teknolojiler tahtaya yazılır. Dersin konuları (3. slayt)." },
    { m: 15, h: "Temel kavramlar", d: "Bilgi, iletişim, teknoloji ve bilişim (4-5. slayt). Kavram eşleştirmesi: bir gönüllü tahtada kartları sürükler, sınıf kontrol eder (6. slayt)." },
    { m: 20, h: "Bilişim teknolojileri", d: "Tanım ve toplama, saklama, işleme, iletme; BİT, bulut bilişim, sosyal medya; neden kullanırız (7-10. slayt). \"Hangileri bilişim teknolojisidir?\" kısa etkinliği (11. slayt): tablet ve yazıcı." },
    { part: "2. ders" },
    { m: 15, h: "Dünden bugüne", d: "Akıllı telefon tahmini (13-14. slayt), işler aynı araçlar farklı, bilgisayarlar nasıl küçüldü (15-16. slayt). \"Büyüklerin çocukken ne kullanırdı?\" tablosu sözlü doldurulur (17. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 3 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 12, h: "Etkinlik", d: "Sınıf ortamına göre kavram kartları (laboratuvar), kavram kavanozu (tahta) ya da zaman tüneli afişi (bilgisayarsız sınıf)." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Yıllık plana göre bu hafta BTY.5.1.1'in a ve b bileşenleri işlenir. Bilişim teknolojilerini kullanım alanlarına göre gruplandırma (c) 2. haftada yapılır.",
    "\"Tahmin et\" slaytında cevap slaytını açmadan önce birkaç öğrencinin tahminini alın. ENIAC slaytında \"Kaç fil?\" diye sormak ilgiyi artırır.",
    "Kavram kavanozu için kavramları (bilgi, iletişim, teknoloji, bilişim, BİT, bulut bilişim, sosyal medya) ayrı kâğıtlara yazıp katlayın. Bilgi kartları çalışma kâğıdıyla yazdırılır, internet gerekmez.",
    "Sosyal medya yalnızca kavram olarak tanıtılır. Öğrencilere hesapları olup olmadığı sorulmamalıdır. Çoğu uygulamanın 13 yaş sınırı olduğunu hatırlatın.",
    "\"Büyüklerin çocukken ne kullanırdı?\" sorusunda öğrenciden aile bilgisi istenmez; tahmin yapılır. Evde sorma ödevi isteğe bağlıdır, aile büyüğüne ulaşamayan öğrenci bir komşu ya da öğretmenle yapabilir."
  ]
});
