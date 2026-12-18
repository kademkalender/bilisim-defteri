/* 6. Sınıf · Tema 2 · BTY.6.2.5 Ses düzenleme programlarından yararlanabilme (haftada ayrıca BTY.6.2.6)
   Süreç bileşenleri: a) temel özellikleri tanır  b) uygun programı belirler  c) arayüz özelliklerini kullanır  ç) kullanım alanları/verimlilik açısından değerlendirir
   BTY.6.2.6: a) gerçek hayat problemini belirler  b) senaryo unsurlarını belirler  c) senaryo oluşturur  ç) bütünlük/kullanışlılık açısından değerlendirir
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik (ses düzenleme benzetimi, assets/ses.js).
   Slaytlar tools/deste/desteler/6-2-5-ses-duzenleme.js destesinden çekilir: node tools/deste/cek.js 6-2-5-ses-duzenleme */
BD.lesson({
  id: "6-2-5-ses-duzenleme",
  grade: "6", theme: 2, week: 6,
  title: "Ses Düzenleme ve Kurgu",
  outcome: "BTY.6.2.5",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  // cozum alanı yalnızca tools/ses.test.js için cevap anahtarıdır, ekranda görünmez.
  uygulama: { tur: "ses", dosya: "radyo-duyurusu", sure: 14,
    aciklama: "Okul radyosu duyurusundaki uğultuyu ve öksürüğü temizle, jenerik müziği ekle ve dosyayı dışa aktar. Site her adımı kontrol eder. Sonra gerçek ses programında dene.",
    kaynaklar: {
      duyuru: { ad: "Radyo duyurusu", tur: "ses", sure: 10, gurultu: true, isaretler: [{ kb: 4, ks: 5, ad: "öksürük" }] },
      jenerik: { ad: "Jenerik müziği", tur: "muzik", sure: 12 },
      zil: { ad: "Okul zili", tur: "efekt", ses: "zil", sure: 2 }
    },
    baslangic: [{ kaynak: "duyuru", bas: 0 }],
    bitis: "Görev tamam! Duyurun okul radyosunda çalınmaya hazır.",
    gorevler: [
      { metin: "Oynat'a bas ve duyuruyu dinle. Ne gibi sorunlar var?", ipucu: "Araç çubuğundaki ▶ Oynat düğmesine bas. Arkadaki hışırtıyı ve 4. saniyedeki öksürüğü fark et.", sart: { tip: "oynat" }, cozum: [{ oynat: true }] },
      { metin: "Konuşma izindeki duyuru klibine tıklayıp seç.", ipucu: "Konuşma satırındaki mavi kutuya tıkla. Seçilince sarı çerçeve alır ve ayarları altta görünür.", sart: { tip: "secili", kaynak: "duyuru" }, cozum: [{ sec: "duyuru" }] },
      { metin: "Arkadaki uğultuyu azalt.", ipucu: "Alttaki ayarlarda Gürültüyü azalt düğmesine tıkla. Dalganın altındaki tabanın inceldiğini gör.", sart: { tip: "gurultu", kaynak: "duyuru" }, cozum: [{ ayar: ["azalt", true] }] },
      { metin: "Öksürüğü çıkar: 4 ile 5. saniye arasını seçip sil.", ipucu: "Dalganın üstünde kırmızı \"öksürük\" bölgesini fareyle soldan sağa sürükleyerek seç (ya da alttaki Seçim kutularına 4 ve 5 yaz). Sonra ✂ Seçimi sil.", sart: { tip: "cikarildi", kaynak: "duyuru", kb: 4, ks: 5 }, cozum: [{ sec: "duyuru" }, { secim: [4, 5] }, { sil: true }] },
      { metin: "Kütüphaneden jenerik müziğini ekle.", ipucu: "Soldaki Kütüphane'de Jenerik müziğinin yanındaki + Ekle düğmesine tıkla. Müzik kendi izine gelir.", sart: { tip: "eklendi", kaynak: "jenerik" }, cozum: [{ ekle: "jenerik" }] },
      { metin: "Müzik konuşmayı bastırmasın: ses seviyesini %50 ya da altına indir.", ipucu: "Müzik klibi seçiliyken alttaki Ses seviyesi kaydırıcısını sola çek, %50 ya da daha az yap.", sart: { tip: "seviye", kaynak: "jenerik", enCok: 0.5 }, cozum: [{ sec: "jenerik" }, { ayar: ["seviye", 0.5] }] },
      { metin: "Müziğin sonu birden kesilmesin: yavaşça kapat.", ipucu: "Müzik klibi seçiliyken alttaki Yavaşça kapat kutusunu işaretle.", sart: { tip: "solma", kaynak: "jenerik", yon: "cik" }, cozum: [{ ayar: ["cik", true] }] },
      { metin: "Dosyayı MP3 olarak dışa aktar.", ipucu: "Araç çubuğunda ↓ Dışa aktar'a tıkla, biçim olarak MP3'ü seç ve Kaydet'e bas.", sart: { tip: "disa", bicim: "mp3" }, cozum: [{ disa: ["radyo-duyurusu", "mp3"] }] }
    ] },

  activities: {
    lab: {
      title: "Ses programını tanıyorum ve senaryomu yazıyorum", b: ["a", "b", "c", "ç"],
      goal: "Önce sitede radyo duyurusunu düzelt. Sonra gerçek ses programının ekranını keşfet ve sıra arkadaşınla gelecek hafta kaydedeceğiniz ses dosyasının senaryosunu yaz.",
      needs: ["Her iki öğrenciye bir bilgisayar", "Audacity (ücretsiz ses düzenleme programı)", "Varsa kulaklık"],
      steps: [
        "Etkinlik bölümündeki görevleri bitir.",
        { t: "Ses düzenleme programını aç.", pardus: "Uygulamalar menüsünden Audacity'yi aç. Yoksa Pardus Yazılım Merkezi'nde Audacity'yi arayıp kurun.", windows: "Başlat menüsünden Audacity'yi aç." },
        "Ekranda araç çubuğunu, zaman çizelgesini ve oynatma çizgisini bul. Sıra arkadaşına göster.",
        "Mikrofon varsa 5 saniyelik bir cümle kaydet. Yoksa Oluştur menüsünden kısa bir ses (ton) oluştur.",
        "Sesin bir bölümünü fareyle seç ve Delete tuşuyla sil. Sonra dinle.",
        "Programın bu iş için uygun olup olmadığını konuşun: Ücretsiz mi? Pardus'ta çalışıyor mu? Hangi araçları var?",
        "Gelecek hafta için bir okul problemi seçin (örnek: kütüphane boş kalıyor). Senaryo tablosunu defterinize yazın: zaman, ses, söylenecek cümle.",
        "Senaryonuzu kontrol edin: başı, ortası, sonu var mı? 30 saniyeyi geçiyor mu?"
      ]
    },
    tahta: {
      title: "Duyuruyu tahtada birlikte düzeltiyoruz", b: ["a", "b", "c", "ç"],
      goal: "Sınıfça radyo duyurusunu düzelt ve bir okul problemi için ses senaryosu yaz.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Hoparlör"],
      steps: [
        "Öğretmen Etkinlik bölümündeki benzetimi açar ve duyuruyu çalar. Öğrenciler sorunları söyler.",
        "Her görevde bir sıra grubu ne yapılacağını söyler, öğretmen tahtada uygular.",
        "Sınıf okul radyosu için bir problem seçer (kütüphane, geri dönüşüm, teneffüs dönüşü).",
        "Sıra grupları senaryo tablosunu defterlerine yazar: zaman, ses, söylenecek cümle.",
        "İki grup senaryosunu okur, sınıf bütünlük ve kullanışlılık açısından değerlendirir."
      ]
    },
    kagit: {
      title: "Ses programı ve senaryo çalışma kâğıdı", b: ["a", "b", "c", "ç"],
      goal: "Ses programının parçalarını eşleştir ve bir ses dosyası için senaryo yaz.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem"],
      steps: [
        "Birinci bölümde her işi uygun araçla eşleştir.",
        "İkinci bölümde problemi, dinleyiciyi ve mesajı yaz.",
        "Üçüncü bölümde senaryo tablosunu doldur.",
        "Senaryonu iki soruyla kontrol et: Başı, ortası, sonu var mı? 30 saniyeyi geçiyor mu?"
      ],
      sheet: [
        { h: "1. Hangi araç? (Seçip silme · Gürültü azaltma · Yavaşça kapatma · Dışa aktarma)", type: "table", head: ["İş", "Araç"], rows: [["Kayıttaki öksürüğü çıkarmak", ""], ["Arkadaki uğultuyu azaltmak", ""], ["Müziğin sonunu yumuşatmak", ""], ["Dosyayı telefonda dinlemek", ""]] },
        { h: "2. Problem, dinleyici ve mesaj", type: "table", head: ["Soru", "Cevap"], rows: [["Hangi okul problemi?", ""], ["Kim dinleyecek?", ""], ["Tek cümlelik mesaj", ""]] },
        { h: "3. Senaryo tablosu", type: "table", head: ["Zaman (sn)", "Ses (konuşma, müzik, efekt)", "Ne söylenecek / ne duyulacak?"], rows: [["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]] }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Okul radyosu duyurusundaki uğultu ve öksürük sorunu (2. slayt). İsterseniz Etkinlik bölümündeki benzetimde duyuruyu bir kez çalın. Hedefler (3. slayt)." },
    { m: 10, h: "Temel özellikler ve uygun program", d: "Kayıt, kesme, birleştirme, seviye, efekt, dışa aktarma (5. slayt). Bilgisayar, telefon, çevrim içi programlar ve seçim soruları (6. slayt)." },
    { m: 10, h: "Arayüz", d: "Araç çubuğu, zaman çizelgesi, oynatma çizgisi, izler, dalga biçimi (7. slayt). Kaydı düzeltme adımları (8. slayt)." },
    { m: 5, h: "Kullanım alanları ve eşleştirme", d: "Okul radyosu, podcast, sesli kitap, video sesi (9. slayt). Araç eşleştirme (10. slayt)." },
    { m: 10, h: "Etkinlik 1", d: "Ses düzenleme benzetimi (8 görev). Tahtalı sınıfta sınıfça." },
    { part: "2. ders" },
    { m: 12, h: "Ses dosyası için kurgu", d: "Gerçek hayat problemi (12. slayt), senaryo unsurları (13. slayt), örnek senaryo (14. slayt), bütünlük ve kullanışlılık (15. slayt)." },
    { m: 15, h: "Etkinlik 2", d: "İkililer Audacity'nin ekranını keşfeder, sonra seçtikleri okul problemi için senaryo tablosunu defterlerine yazar. Bilgisayarsız sınıfta çalışma kâğıdıyla." },
    { m: 6, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 7, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Senaryo tablosu gelecek haftaya saklanır." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Ses düzenleme programlarının kayıt, kesme, birleştirme, seviye, efekt ve dışa aktarma özelliklerini sayar. (a)",
      "Okul laboratuvarı için ücretsiz ve Pardus'ta çalışan uygun programı gerekçesiyle seçer. (b)",
      "Benzetimde ve gerçek programda seçme, silme, seviye ayarlama ve dışa aktarma araçlarını kullanır. (c)",
      "Ses düzenlemenin kullanım alanlarını ve zaman kazandırmasını açıklar. (ç)",
      "Bir okul problemi için dinleyici, mesaj, sesler ve süreyi belirleyip senaryo tablosu yazar ve değerlendirir. (BTY.6.2.6)"
    ]
  },
  teacherNotes: [
    "Audacity ücretsizdir; Pardus'ta Pardus Yazılım Merkezi'nden, Windows'ta resmî sitesinden kurulur. Dersten önce laboratuvarda kurulu olduğunu kontrol edin.",
    "Laboratuvarda mikrofon yoksa öğrenciler Oluştur menüsünden kısa bir ses oluşturup onunla çalışır. Kayıt işi 7. haftada telefon ya da tek bir mikrofonla da yapılabilir.",
    "Benzetimdeki sesler tarayıcıda üretilir; hoparlör kapalıysa da görevler yapılabilir, dalga biçimleri ekranda görünür.",
    "Öğrencilerin yazdığı senaryo 7. haftada ses dosyasına dönüşecek. Defterlerinde saklamalarını hatırlatın.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Okul radyosu için bir duyuru kaydettik ama arkada uğultu, ortada bir öksürük var. Baştan mı kaydedelim, yoksa düzeltelim mi?",

  // Slaytlar tools/deste ile çizildi (1600×900). Araç eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 6. HAFTA. Ses Düzenleme ve Kurgu. Ses programının özellikleri · Uygun program · Arayüz · Ses dosyası için senaryo." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Okul radyosu için bir duyuru kaydettik. Ama... Arkada uğultu var. Sınıfın sesi kayda girmiş. Ortada öksürük var. Baştan mı kaydedelim? Ses düzenleme. Uğultuyu azaltır, öksürüğü keseriz. Ses düzenleme programıyla kaydı baştan yapmadan düzeltebilir, müzik ve efekt ekleyebiliriz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Temel özellikler. Kayıt, kesme, efekt, dışa aktarma. Uygun program. Hangi iş için hangi program? Arayüz. İzler, zaman çizelgesi, araçlar. Kurgu. Ses dosyası için senaryo yazma." },
    { img: "04-b1.png", alt: "1. Ses Düzenleme Programları. Temel özelliklerini tanıyalım." },
    { img: "05-ozellik.png", alt: "TEMEL ÖZELLİKLER. Ses düzenleme programı neler yapar? Kayıt. Mikrofondan sesi kaydeder. Kesme, bölme. İstenmeyen yerleri çıkarır. Birleştirme. Konuşma, müzik, efekti üst üste koyar. Ses seviyesi. Sesi açar, kısar, yavaşça açar ve kapatır. Efekt. Gürültüyü azaltır, yankı ekler. Dışa aktarma. MP3, WAV, OGG dosyası oluşturur.", b: "a" },
    { img: "06-program.png", alt: "UYGUN PROGRAM. Hangi program bize uygun? Bilgisayarda. Audacity: ücretsiz, Pardus ve Windows'ta çalışır, çok izli. Telefonda. Ses kaydedici uygulamaları: hızlı kayıt, az düzenleme. Çevrim içi. Tarayıcıda çalışanlar: kurulum yok, internet ister. Seçerken soralım: Ücretsiz mi? Okuldaki bilgisayarda çalışıyor mu? İhtiyacım olan araçlar var mı?", b: "b" },
    { img: "07-arayuz.png", alt: "ARAYÜZ. Ses düzenleme programının ekranı. Ekranda radyo-duyurusu dosyası açık. Üç iz var: Konuşma izinde Duyuru, Müzik izinde Jenerik müziği, Efekt izinde Zil. Etiketler: Araç çubuğu, Zaman çizelgesi, Oynatma çizgisi, İzler, Dalga biçimi.", b: "c" },
    { img: "08-duzeltme.png", alt: "ARAYÜZ. Bir kaydı düzeltmenin adımları. Dinle. Sorunlu yeri bul. Seç. Dalganın üstünde sürükle. Sil. Seçili bölgeyi çıkar. Tekrar dinle. Düzeldi mi?", b: "c" },
    { img: "09-degerlendirme-program.png", alt: "DEĞERLENDİRME. Ses düzenleme nerede işimize yarar? Okul radyosu. Duyuru, haber, tören sunumu. Podcast. Konuşma bölümleri hazırlama. Sesli kitap. Hikâyeyi seslendirme. Video sesi. Videoya müzik ve efekt. Verimlilik: Baştan kaydetmek yerine küçük bir hatayı birkaç saniyede düzeltiriz.", b: "ç" },
    {eslestir: {ust: "ARACI BULALIM",text: "Her işi **ses programındaki uygun araçla** eşleştir.",pairs: [["Kayıttaki öksürüğü çıkarmak","Seçip silme"],["Arkadaki uğultuyu azaltmak","Gürültü azaltma"],["Müziğin sonunu yumuşatmak","Yavaşça kapatma"],["Dosyayı telefonda dinlemek","MP3 olarak dışa aktarma"]]},h: "Aracı bulalım",b: "c"},
    { img: "11-b2.png", alt: "2. Ses Dosyası İçin Kurgu. Kaydetmeden önce senaryo yazalım." },
    { img: "12-problem.png", alt: "GERÇEK HAYAT PROBLEMİ. Ses dosyası hangi sorunu çözecek? Kütüphane boş kalıyor. Okul radyosunda kütüphane haftası duyurusu. Çöpler karışık atılıyor. Geri dönüşüm hakkında kısa bir anons. Teneffüs dönüşü gecikme. Zil öncesi hatırlatma sesi. Önce sorunu ve dinleyiciyi belirleriz: Kim dinleyecek? Dinleyince ne yapsın?" },
    { img: "13-unsurlar.png", alt: "SENARYO UNSURLARI. Senaryoda neler olur? Dinleyici. Kime sesleniyoruz? Mesaj. Tek cümlelik ana fikir. Sesler. Konuşmacı, müzik, efekt. Süre ve sıra. Ne zaman ne duyulacak?" },
    { img: "14-senaryo-ornek.png", alt: "SENARYO. Örnek senaryo: Kütüphane haftası. Senaryo bir tablo gibidir: zaman, ses, ne söylendiği. Kayıt yaparken bu tabloya bakarız." },
    { img: "15-senaryo-degerlendir.png", alt: "SENARYOYU DEĞERLENDİRME. Senaryomuz hazır mı? Bütünlük. Başı, ortası, sonu var. Tüm unsurlar yer alıyor. Mesaj tek ve açık. Kullanışlılık. Süre kısa: 20-30 saniye. Dinleyici ne yapacağını anlıyor. Okul radyosunda çalınabilir." },
    { img: "16-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Fotoğrafı kırpmak","Kayıttaki uğultuyu azaltmak","Tablo hesaplamak","Sunum hazırlamak"],ok: 1,why: "Ses düzenleme programları kayıt, kesme, gürültü azaltma ve efekt gibi işleri yapar."},h: "Hangisi ses düzenleme programıyla yapılır?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Ücretli ve yalnızca bir işletim sisteminde çalışan","Okulda kurulamayan","Ücretsiz, Pardus'ta çalışan ve çok izli","İnternetsiz hiç açılmayan"],ok: 2,why: "Okul laboratuvarı için ücretsiz, Pardus'ta çalışan ve ihtiyacımız olan araçları olan program uygundur."},h: "Okul laboratuvarı için hangi ses programı uygundur?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Oynatma çizgisi","Dışa aktar düğmesi","Dalga biçimi","İz adı"],ok: 0,why: "Oynatma çizgisi, şu anda duyulan yeri gösterir."},h: "Ses programında şu anda duyulan yeri gösteren dikey çizgiye ne denir?",b: "c"},
    {soru: {ust: "SORU 4 / 4",opts: ["Dosyanın adı","Bilgisayarın hızı","Mikrofonun rengi","Dinleyici ve mesaj"],ok: 3,why: "Senaryo unsurları dinleyici, mesaj, sesler, süre ve sıradır."},h: "Hangisi bir ses senaryosunun unsurudur?"},
    { img: "21-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Ses düzenleme programlarının temel özelliklerini sayabilirim. İhtiyacıma uygun ses programını seçebilirim. Ses programında kesme, seviye ve dışa aktarma araçlarını kullanabilirim. Bir problem için dinleyici, mesaj ve sesleri belirleyip senaryo yazabilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "Ses düzenleme programı: sesi <mark>kaydeder</mark>, <mark>keser</mark>, <mark>birleştirir</mark>, <mark>seviyesini</mark> ayarlar, <mark>efekt</mark> ekler ve <mark>dışa aktarır</mark>.", b: "a" },
    { t: "Uygun program seçerken: <mark>ücretsiz</mark> mi, okuldaki <mark>işletim sisteminde</mark> çalışıyor mu, ihtiyacım olan <mark>araçlar</mark> var mı? Örnek: Audacity.", b: "b" },
    { t: "Arayüz: <mark>araç çubuğu</mark>, <mark>zaman çizelgesi</mark>, <mark>oynatma çizgisi</mark>, <mark>izler</mark> ve <mark>dalga biçimi</mark>.", b: "c" },
    { t: "Kullanım alanları: <mark>okul radyosu</mark>, <mark>podcast</mark>, <mark>sesli kitap</mark>, video sesi. Küçük bir hatayı baştan kaydetmeden düzeltmek <mark>zaman kazandırır</mark>.", b: "ç" },
    { t: "Ses senaryosunun unsurları: <mark>dinleyici</mark>, <mark>mesaj</mark>, <mark>sesler</mark> (konuşma, müzik, efekt), <mark>süre ve sıra</mark>." }
  ],
  defterSayfa: [
    { h: "Ses düzenleme programları" },
    { alt: "Temel özellikler" },
    { dl: [
      ["Kayıt", "Mikrofondan sesi kaydeder."],
      ["Kesme, bölme", "İstenmeyen yerleri çıkarır."],
      ["Birleştirme", "Konuşma, müzik ve efekti ayrı izlerde üst üste koyar."],
      ["Ses seviyesi", "Sesi açar, kısar; yavaşça açar ve kapatır."],
      ["Efekt", "Gürültüyü azaltır, yankı ekler."],
      ["Dışa aktarma", "MP3, WAV ya da OGG dosyası oluşturur."]
    ] },
    { cols: [
      [{ alt: "Arayüz" }, { ul: ["Araç çubuğu: oynat, kes, böl, dışa aktar", "Zaman çizelgesi: saniyeler", "Oynatma çizgisi: şu an duyulan yer", "İzler: konuşma, müzik, efekt", "Dalga biçimi: yüksek dalga, yüksek ses"] }],
      [{ alt: "Uygun program" }, { ul: ["Ücretsiz mi?", "Okuldaki bilgisayarda çalışıyor mu?", "İhtiyacım olan araçlar var mı?", "Örnek: Audacity (Pardus ve Windows)"] }]
    ] },
    { h: "Ses dosyası için kurgu" },
    { ul: ["Önce gerçek hayat problemi belirlenir: \"Kütüphane boş kalıyor.\"", "Unsurlar: dinleyici, mesaj, sesler, süre ve sıra"] },
    { tablo: { bas: ["Zaman", "Ses", "Ne duyulacak?"], satir: [
      ["0-2 sn", "Efekt", "Zil sesi"],
      ["2-16 sn", "Konuşma", "\"Kütüphane haftası başlıyor!\""],
      ["0-18 sn", "Müzik", "Kısık fon müziği"],
      ["16-19 sn", "Efekt", "Alkış"]
    ] } },
    { p: "Senaryo değerlendirilir: <b>Bütünlük</b> (başı, ortası, sonu var mı, tüm unsurlar yer alıyor mu?) ve <b>kullanışlılık</b> (kısa mı, dinleyici ne yapacağını anlıyor mu?)." }
  ]
});
