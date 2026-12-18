/* 6. Sınıf · Tema 2 · BTY.6.2.8 Video düzenleme programlarından yararlanabilme (haftada ayrıca BTY.6.2.9)
   Süreç bileşenleri: a) temel özellikleri tanır  b) uygun programı belirler  c) arayüz özelliklerini kullanır  ç) kullanım alanları/verimliliği açısından değerlendirir
   BTY.6.2.9: a) gerçek hayat problemini belirler  b) senaryo unsurlarını belirler  c) senaryo oluşturur  ç) bütünlük/kullanışlılık açısından değerlendirir
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik. Etkinlikte benzetim yok: önerilen programlar (OpenShot, Shotcut) ve adımlar.
   Slaytlar tools/deste/desteler/6-2-8-video-duzenleme.js destesinden çekilir: node tools/deste/cek.js 6-2-8-video-duzenleme */
BD.lesson({
  id: "6-2-8-video-duzenleme",
  grade: "6", theme: 2, week: 8,
  title: "Video Düzenleme ve Kurgu",
  outcome: "BTY.6.2.8",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  activities: {
    lab: {
      title: "Video programını tanıyorum ve hikâye tahtamı çiziyorum", b: ["a", "b", "c", "ç"],
      goal: "Önerilen programlar: OpenShot (kolay) ya da Shotcut (daha çok araç). İkisi de ücretsizdir, üyelik istemez, Pardus'ta ve Windows'ta çalışır. Onlarla videoları ve fotoğrafları sıraya dizebilir, fazlasını kesebilir, yazı, geçiş ve müzik ekleyebilir, sonucu MP4 olarak kaydedebilirsin. Bugün programı keşfet, sonra sıra arkadaşınla gelecek hafta yapacağınız videonun hikâye tahtasını çiz.",
      needs: ["Her iki öğrenciye bir bilgisayar", "OpenShot ya da Shotcut", "Öğretmenin paylaştığı birkaç kısa video ve fotoğraf (okul bahçesi, sınıf, kütüphane)"],
      steps: [
        { t: "Video düzenleme programını aç.", pardus: "Uygulamalar menüsünden OpenShot'u (ya da Shotcut'ı) aç. Yoksa Pardus Yazılım Merkezi'nde arayıp kurun.", windows: "Başlat menüsünden OpenShot'u (ya da Shotcut'ı) aç." },
        "Ekranda medya kutusunu, önizlemeyi ve zaman çizelgesini bul. Sıra arkadaşına göster.",
        { t: "Öğretmenin paylaştığı iki video ya da fotoğrafı içe aktar.", pardus: "OpenShot: Dosya → Dosyaları İçe Aktar. Shotcut: Dosya → Dosya Aç. Ortak klasördeki dosyaları seç. Dosyalar medya kutusuna gelir.", windows: "OpenShot: Dosya → Dosyaları İçe Aktar. Shotcut: Dosya → Dosya Aç. Ortak klasördeki dosyaları seç. Dosyalar medya kutusuna gelir." },
        "Dosyaları medya kutusundan zaman çizelgesine sürükle ve yan yana diz. Oynat düğmesiyle izle.",
        "Bir klibin fazlalığını kes: oynatma çizgisini kesilecek yere getir, klibi böl ve fazla parçayı sil.",
        "Programın bu iş için uygun olup olmadığını konuşun: Ücretsiz mi? Üyelik istiyor mu? Okul bilgisayarında hızlı çalışıyor mu?",
        "Gelecek hafta için bir okul problemi seçin (örnek: yeni öğrenciler okulu tanımıyor). Defterinize 6 karelik bir hikâye tahtası çizin: her karede ne görünecek, kaç saniye sürecek, hangi yazı ve müzik olacak.",
        "Hikâye tahtanızı kontrol edin: Başı, ortası, sonu var mı? 60 saniyeyi geçiyor mu? Çekimleri okulda yapabilir misiniz?"
      ]
    },
    tahta: {
      title: "Video programını tahtada birlikte tanıyoruz", b: ["a", "b", "c", "ç"],
      goal: "Video programının ekranını sınıfça incele ve bir okul problemi için hikâye tahtası hazırla.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "OpenShot ya da Shotcut kurulu öğretmen bilgisayarı"],
      steps: [
        "Öğretmen tahtada video programını açar ve iki kısa klibi içe aktarıp zaman çizelgesine dizer.",
        "Her adımda bir sıra grubu hangi aracın kullanılacağını söyler: kesme, yazı ekleme, geçiş, dışa aktarma.",
        "Sınıf okul için bir problem seçer (okul tanıtımı, atık azaltma, güvenli şifre).",
        "Sıra grupları defterlerine 6 karelik bir hikâye tahtası çizer.",
        "İki grup hikâye tahtasını gösterir, sınıf bütünlük ve kullanışlılık açısından değerlendirir."
      ]
    },
    kagit: {
      title: "Video programı ve hikâye tahtası çalışma kâğıdı", b: ["a", "b", "c", "ç"],
      goal: "Video programının araçlarını eşleştir ve bir video için hikâye tahtası çiz.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem ve boya kalemi"],
      steps: [
        "Birinci bölümde her işi uygun araçla eşleştir.",
        "İkinci bölümde problemi, izleyiciyi ve mesajı yaz.",
        "Üçüncü bölümde 6 karelik hikâye tahtasını çiz; her karenin altına süresini yaz.",
        "Hikâye tahtanı iki soruyla kontrol et: Başı, ortası, sonu var mı? 60 saniyeyi geçiyor mu?"
      ],
      sheet: [
        { h: "1. Hangi araç? (Kesme · Geçiş · Yazı ekleme · MP4 olarak dışa aktarma)", type: "table", head: ["İş", "Araç"], rows: [["Videonun başındaki sallantılı kısmı atmak", ""], ["İki sahne arasını yumuşatmak", ""], ["Videonun başına okulun adını yazmak", ""], ["Videoyu herkesin izleyebileceği dosya yapmak", ""]] },
        { h: "2. Problem, izleyici ve mesaj", type: "table", head: ["Soru", "Cevap"], rows: [["Hangi okul problemi?", ""], ["Kim izleyecek?", ""], ["Tek cümlelik mesaj", ""]] },
        { h: "3. Hikâye tahtası (kare · ne görünecek · süre · yazı veya müzik)", type: "table", head: ["Kare", "Ne görünecek?", "Süre", "Yazı / müzik"], rows: [["1", "", "", ""], ["2", "", "", ""], ["3", "", "", ""], ["4", "", "", ""], ["5", "", "", ""], ["6", "", "", ""]] }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Okulu yeni öğrencilere nasıl tanıtırız? (2. slayt). Hedefler (3. slayt)." },
    { m: 10, h: "Temel özellikler ve uygun program", d: "Kesme, sıralama, yazı, geçiş, ses, dışa aktarma (5. slayt). OpenShot, Shotcut ve telefon; seçim soruları (6. slayt)." },
    { m: 10, h: "Arayüz", d: "Medya kutusu, önizleme, zaman çizelgesi, izler, oynatma çizgisi (7. slayt). Düzenleme adımları (8. slayt)." },
    { m: 5, h: "Kullanım alanları ve eşleştirme", d: "Ödev, okul tanıtımı, kamu spotu, aile anıları (9. slayt). Araç eşleştirme (10. slayt)." },
    { m: 10, h: "Etkinlik 1", d: "İkililer video programını açar, iki klibi içe aktarıp dizer ve birini keser. Tahtalı sınıfta öğretmen tahtada gösterir." },
    { part: "2. ders" },
    { m: 12, h: "Video için kurgu", d: "Gerçek hayat problemi (12. slayt), senaryo unsurları (13. slayt), örnek hikâye tahtası (14. slayt), bütünlük ve kullanışlılık (15. slayt)." },
    { m: 15, h: "Etkinlik 2", d: "İkililer programın uygunluğunu konuşur, sonra seçtikleri problem için 6 karelik hikâye tahtasını defterlerine çizer. Bilgisayarsız sınıfta çalışma kâğıdıyla." },
    { m: 6, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 7, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Hikâye tahtası gelecek haftaya saklanır." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Video düzenleme programlarının kesme, sıralama, yazı, geçiş, ses ve dışa aktarma özelliklerini sayar. (a)",
      "Okul laboratuvarı için ücretsiz, üyelik istemeyen ve Pardus'ta çalışan programı gerekçesiyle seçer. (b)",
      "Video programında dosya içe aktarır, klipleri zaman çizelgesine dizer ve keser. (c)",
      "Video düzenlemenin kullanım alanlarını ve verimliliğini açıklar. (ç)",
      "Bir okul problemi için sahne, yazı, ses ve süreyi belirleyip hikâye tahtası çizer ve değerlendirir. (BTY.6.2.9)"
    ]
  },
  teacherNotes: [
    "OpenShot ve Shotcut ücretsizdir, üyelik istemez. Pardus'ta Pardus Yazılım Merkezi'nden kurulur. Eski bilgisayarlarda OpenShot daha hafif çalışır; dersten önce birinde deneyin.",
    "Dersten önce ortak klasöre 3-4 kısa video ya da fotoğraf koyun (okul bahçesi, sınıf, kütüphane). Görüntülerde öğrencilerin yüzü olmamasına dikkat edin.",
    "Öğrencilerin çizdiği hikâye tahtası 9. haftada videoya dönüşecek. Çekimler için kişilerin izninin alınması gerektiğini hatırlatın.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Okulumuzu yeni gelen öğrencilere 30 saniyede nasıl tanıtırız? Birkaç kısa çekim ve bir video düzenleme programı yeter.",

  // Slaytlar tools/deste ile çizildi (1600×900). Araç eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 8. HAFTA. Video Düzenleme ve Kurgu. Video programının özellikleri · Uygun program · Arayüz · Hikâye tahtası." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Okulumuzu yeni gelen öğrencilere nasıl tanıtırız? Çekimler. Bahçe, sınıf, kütüphane. Düzenleme. Kes, sırala, yazı ve müzik ekle. Tanıtım videosu. 30 saniyede okulumuz. Çektiğimiz kısa videoları video düzenleme programıyla birleştirip anlamlı bir hikâyeye dönüştürürüz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Temel özellikler. Kesme, sıralama, yazı, geçiş. Uygun program. Hangi iş için hangi program? Arayüz. Medya, önizleme, zaman çizelgesi. Kurgu. Hikâye tahtası hazırlama." },
    { img: "04-b1.png", alt: "1. Video Düzenleme Programları. Temel özelliklerini tanıyalım." },
    { img: "05-ozellik.png", alt: "TEMEL ÖZELLİKLER. Video düzenleme programı neler yapar? Kesme, bölme. Gereksiz yerleri çıkarır. Sıralama. Klipleri istenen sıraya dizer. Yazı ekleme. Başlık, alt yazı, bitiş yazısı. Geçiş. İki klip arasında yumuşak geçiş. Ses ve müzik. Müzik, seslendirme, ses seviyesi. Dışa aktarma. MP4 gibi oynatılabilir dosya.", b: "a" },
    { img: "06-program.png", alt: "UYGUN PROGRAM. Hangi program bize uygun? OpenShot. Ücretsiz, kolay; Pardus ve Windows'ta çalışır. Shotcut. Ücretsiz, daha çok araç; Pardus ve Windows. Telefonda. Galeri uygulamasının video düzenleyicisi: hızlı kesme. Seçerken soralım: Ücretsiz mi? Üyelik istiyor mu? Okuldaki bilgisayarda çalışıyor mu? Bilgisayarı yavaşlatıyor mu?", b: "b" },
    { img: "07-arayuz.png", alt: "ARAYÜZ. Video düzenleme programının ekranı. Ekranda okul-tanitim dosyası açık. Solda medya kutusunda bahçe, sınıf, kütüphane ve müzik dosyaları; sağda önizlemede Okulumuza hoş geldiniz yazısı; altta Video izinde bahçe, sınıf, kütüphane klipleri ve Ses izinde fon müziği. Etiketler: Medya kutusu, Önizleme, Zaman çizelgesi, Video ve ses izleri, Oynatma çizgisi.", b: "c" },
    { img: "08-adimlar.png", alt: "ARAYÜZ. Bir videoyu düzenlemenin adımları. İçe aktar. Dosyaları medya kutusuna al. Diz. Zaman çizelgesine sürükle. Kes. Fazlasını çıkar. Süsle. Yazı, geçiş, müzik. Dışa aktar. MP4 olarak kaydet.", b: "c" },
    { img: "09-degerlendirme-program.png", alt: "DEĞERLENDİRME. Video düzenleme nerede işimize yarar? Ödev ve proje. Deney videosu, sunum. Okul tanıtımı. Etkinlik, gezi, tören. Kamu spotu. Çevre, sağlık, güvenlik. Aile anıları. Doğum günü, tatil. Verimlilik: Hepsini baştan çekmek yerine iyi çekimleri seçip birleştiririz; bilgisayar ne kadar güçlüyse dışa aktarma o kadar hızlı biter.", b: "ç" },
    {eslestir: {ust: "ARACI BULALIM",text: "Her işi **video programındaki uygun araçla** eşleştir.",pairs: [["Videonun başındaki sallantılı kısmı atmak","Kesme"],["İki sahne arasını yumuşatmak","Geçiş"],["Videonun başına okulun adını yazmak","Yazı ekleme"],["Videoyu herkesin izleyebileceği dosya yapmak","MP4 olarak dışa aktarma"]]},h: "Aracı bulalım",b: "c"},
    { img: "11-b2.png", alt: "2. Video İçin Kurgu. Çekmeden önce plan yapalım." },
    { img: "12-problem.png", alt: "GERÇEK HAYAT PROBLEMİ. Video hangi sorunu çözecek? Yeni öğrenciler okulu tanımıyor. Okul tanıtım videosu. Kantinde çok çöp çıkıyor. Atık azaltma kamu spotu. Şifreler paylaşılıyor. Güvenli şifre uyarı videosu. Önce sorunu, izleyiciyi ve mesajı belirleriz: Kim izleyecek? İzleyince ne yapsın?" },
    { img: "13-unsurlar.png", alt: "SENARYO UNSURLARI. Video senaryosunda neler olur? Sahneler. Hangi görüntüler, hangi sırayla? Yazılar. Başlık, alt yazı, bitiş. Ses. Müzik, seslendirme. Süre. Her sahne kaç saniye?" },
    { img: "14-hikaye-tahtasi.png", alt: "HİKÂYE TAHTASI. Örnek hikâye tahtası: Okulumuzu tanıyalım. Hikâye tahtası, videonun kare kare çizilmiş planıdır. Her karede ne görüneceği ve kaç saniye süreceği yazılır." },
    { img: "15-senaryo-degerlendir.png", alt: "SENARYOYU DEĞERLENDİRME. Hikâye tahtamız hazır mı? Bütünlük. Başı, ortası, sonu var. Sahneler mantıklı sırada. Mesaj tek ve açık. Kullanışlılık. Süre kısa: en fazla 60 saniye. Çekimler okulda yapılabilir. Kişilerin izni alınmış." },
    { img: "16-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Tablo hesaplamak","İki klip arasına geçiş eklemek","E-posta göndermek","Klasör oluşturmak"],ok: 1,why: "Video düzenleme programları kesme, sıralama, yazı, geçiş, müzik ve dışa aktarma işlerini yapar."},h: "Hangisi video düzenleme programıyla yapılır?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Ücretli ve üyelik isteyen","Yalnızca bir telefonda çalışan","Okul bilgisayarında açılmayan","Ücretsiz, üyelik istemeyen, Pardus'ta çalışan"],ok: 3,why: "Okul laboratuvarı için ücretsiz, üyelik istemeyen ve Pardus'ta çalışan program uygundur."},h: "Okul laboratuvarı için hangi video programı uygundur?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Zaman çizelgesi","Medya kutusu","Önizleme","Dışa aktarma"],ok: 0,why: "Klipler zaman çizelgesinde soldan sağa sıralanır."},h: "Klipleri sıraya dizdiğimiz alanın adı nedir?",b: "c"},
    {soru: {ust: "SORU 4 / 4",opts: ["Bitmiş videonun adı","Videonun kare kare çizilmiş planı","Bir video programı","Kameranın ayarı"],ok: 1,why: "Hikâye tahtası, videonun her karesinde ne görüneceğini ve süresini gösteren plandır."},h: "Hikâye tahtası nedir?"},
    { img: "21-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Video düzenleme programlarının temel özelliklerini sayabilirim. İhtiyacıma uygun video programını seçebilirim. Video programında içe aktarma, kesme ve sıralama yapabilirim. Bir problem için hikâye tahtası hazırlayıp değerlendirebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "Video düzenleme programı: klipleri <mark>keser</mark>, <mark>sıralar</mark>, <mark>yazı</mark>, <mark>geçiş</mark> ve <mark>müzik</mark> ekler, <mark>MP4</mark> olarak dışa aktarır.", b: "a" },
    { t: "Uygun program: <mark>ücretsiz</mark>, <mark>üyelik istemeyen</mark>, okuldaki bilgisayarda çalışan. Örnek: <mark>OpenShot</mark>, <mark>Shotcut</mark>.", b: "b" },
    { t: "Arayüz: <mark>medya kutusu</mark>, <mark>önizleme</mark>, <mark>zaman çizelgesi</mark>, <mark>video ve ses izleri</mark>, <mark>oynatma çizgisi</mark>.", b: "c" },
    { t: "Kullanım alanları: <mark>ödev ve proje</mark>, <mark>okul tanıtımı</mark>, <mark>kamu spotu</mark>, aile anıları. İyi çekimleri seçip birleştirmek <mark>zaman kazandırır</mark>.", b: "ç" },
    { t: "<mark>Hikâye tahtası</mark>: videonun kare kare çizilmiş planı. Her karede <mark>görüntü</mark>, <mark>süre</mark>, <mark>yazı ve ses</mark> yazılır." }
  ],
  defterSayfa: [
    { h: "Video düzenleme programları" },
    { alt: "Temel özellikler" },
    { dl: [
      ["Kesme, bölme", "Gereksiz yerleri çıkarır."],
      ["Sıralama", "Klipleri zaman çizelgesinde istenen sıraya dizer."],
      ["Yazı ekleme", "Başlık, alt yazı ve bitiş yazısı ekler."],
      ["Geçiş", "İki klip arasını yumuşatır."],
      ["Ses ve müzik", "Müzik, seslendirme ekler, ses seviyesini ayarlar."],
      ["Dışa aktarma", "Videoyu MP4 gibi oynatılabilir bir dosyaya dönüştürür."]
    ] },
    { cols: [
      [{ alt: "Arayüz" }, { ul: ["Medya kutusu: video, fotoğraf, ses", "Önizleme: o anki görüntü", "Zaman çizelgesi: klipler soldan sağa", "İzler: görüntü üstte, ses altta", "Oynatma çizgisi: şu an gösterilen yer"] }],
      [{ alt: "Uygun program" }, { ul: ["Ücretsiz mi?", "Üyelik istiyor mu?", "Okuldaki bilgisayarda çalışıyor mu?", "Örnek: OpenShot, Shotcut (Pardus ve Windows)"] }]
    ] },
    { h: "Video için kurgu" },
    { ul: ["Önce gerçek hayat problemi belirlenir: \"Yeni öğrenciler okulu tanımıyor.\"", "Unsurlar: sahneler, yazılar, ses, süre"] },
    { tablo: { bas: ["Kare", "Ne görünecek?", "Süre"], satir: [
      ["1", "Kapak yazısı: \"Okulumuzu tanıyalım\"", "3 sn"],
      ["2", "Okul bahçesi (geniş çekim)", "4 sn"],
      ["3", "Sınıfımız (yakın çekim)", "4 sn"],
      ["4", "Kütüphane", "4 sn"],
      ["5", "Laboratuvar", "4 sn"],
      ["6", "Bitiş yazısı: \"Seni de bekliyoruz!\"", "3 sn"]
    ] } },
    { p: "Hikâye tahtası değerlendirilir: <b>Bütünlük</b> (başı, ortası, sonu var mı, sahneler mantıklı sırada mı?) ve <b>kullanışlılık</b> (kısa mı, çekimler okulda yapılabilir mi, kişilerin izni alındı mı?)." }
  ]
});
