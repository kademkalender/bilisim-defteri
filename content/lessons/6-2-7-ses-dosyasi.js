/* 6. Sınıf · Tema 2 · BTY.6.2.7 Ses dosyası geliştirebilme
   Süreç bileşenleri: a) tasarlanan hikâye/senaryo unsurlarından uyumlu bir ses dosyası oluşturur  b) oluşturulan sesi belirlenen ölçütler açısından değerlendirir
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik. Etkinlikte benzetim yok: önerilen program (Audacity) ve adımlar.
   Slaytlar tools/deste/desteler/6-2-7-ses-dosyasi.js destesinden çekilir: node tools/deste/cek.js 6-2-7-ses-dosyasi */
BD.lesson({
  id: "6-2-7-ses-dosyasi",
  grade: "6", theme: 2, week: 7,
  title: "Ses Dosyamızı Oluşturalım",
  outcome: "BTY.6.2.7",
  covers: ["a", "b"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  activities: {
    lab: {
      title: "Senaryomuzdan ses dosyası oluşturuyoruz", b: ["a", "b"],
      goal: "Önerilen program: Audacity (ücretsiz, Pardus ve Windows). Sıra arkadaşınla geçen hafta yazdığınız senaryodan kendi ses dosyanızı oluşturun: konuşmayı kaydedin, müzik ve efekt ekleyin, sesleri senaryodaki sıraya dizin, müziği kısın ve MP3 olarak kaydedin. Sonra ölçütlerle değerlendirin.",
      needs: ["Her iki öğrenciye bir bilgisayar", "Audacity", "Mikrofon ya da kulaklıklı mikrofon (yoksa sınıfta tek mikrofon sırayla)", "Öğretmenin paylaştığı telifsiz müzik ve efekt dosyaları"],
      steps: [
        { t: "Audacity'yi aç.", pardus: "Uygulamalar menüsünden Audacity'yi aç.", windows: "Başlat menüsünden Audacity'yi aç." },
        "Önce 3 saniyelik bir deneme kaydı yap ve dinle. Ses çok kısık ya da bozuksa mikrofonu bir karış uzağa ayarla.",
        "Senaryonuzdaki konuşmayı kaydedin. Yanlış söylenen yerleri seçip Delete ile silin.",
        { t: "Müzik ve efekt dosyalarını ekle.", pardus: "Dosya → İçe aktar → Ses menüsünden öğretmenin paylaştığı dosyayı seç. Dosya yeni bir ize gelir.", windows: "Dosya → İçe aktar → Ses menüsünden öğretmenin paylaştığı dosyayı seç. Dosya yeni bir ize gelir." },
        "Sesleri klibin üst çubuğundan tutup sürükleyerek senaryodaki zamana taşıyın (eski sürümlerde Zaman Kaydırma aracı).",
        "Müzik izinin ses seviyesini kısın; müziğin başına yavaşça açma, sonuna yavaşça kapatma efektini uygulayın.",
        { t: "Dosyayı dışa aktar.", pardus: "Dosya → Dışa aktar → MP3 olarak dışa aktar (ya da OGG). Yeni sürümlerde: Dosya → Sesi Dışa Aktar, biçim MP3. Belgeler klasörüne Sınıf_Adınız_Ses adıyla kaydedin.", windows: "Dosya → Sesi Dışa Aktar, biçim olarak MP3 seç (eski sürümlerde: Dışa aktar → MP3 olarak dışa aktar). Belgeler klasörüne Sınıf_Adınız_Ses adıyla kaydedin." },
        "Yan sıradaki ikiliyle dosyalarınızı değiştirip dinleyin. Ölçüt tablosunu doldurun: bir güzel yan, bir öneri söyleyin."
      ]
    },
    tahta: {
      title: "Ses dosyasını tahtada birlikte kurguluyoruz", b: ["a", "b"],
      goal: "Sınıfça kütüphane duyurusunu senaryoya göre kurgula ve ölçütlerle değerlendir.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Hoparlör"],
      steps: [
        "Öğretmen tahtada Audacity'yi açar ve örnek senaryoyu (zil, duyuru, fon müziği, alkış) sınıfla okur.",
        "Bir gönüllü duyuruyu okur, öğretmen kaydeder; müzik ve efekt dosyalarını içe aktarır.",
        "Her adımda bir sıra grubu hangi sesin nereye geleceğini ve müziğin ne kadar kısılacağını söyler, öğretmen uygular.",
        "Sınıf sonucu dinler ve ölçüt tablosuyla kontrol eder.",
        "Sıra grupları kendi senaryolarından birini sesli okur (canlı radyo gibi); diğer gruplar ölçüt tablosuyla değerlendirir."
      ]
    },
    kagit: {
      title: "Ses dosyası kurgu ve değerlendirme kâğıdı", b: ["a", "b"],
      goal: "Senaryodan bir zaman çizelgesi çiz ve bir ses dosyasını ölçütlerle değerlendir.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem ve cetvel"],
      steps: [
        "Birinci bölümde ses dosyası oluşturma adımlarını sıraya koy.",
        "İkinci bölümde senaryodaki sesleri zaman çizelgesine çiz: hangi iz, kaçıncı saniye.",
        "Üçüncü bölümde öğretmenin çaldığı ya da okuduğu duyuruyu ölçüt tablosuyla değerlendir."
      ],
      sheet: [
        { h: "1. Adımları sırala (1-5): Dışa aktar · Kaydet · Müziği kıs · Sesleri sıraya taşı · Müzik ve efekt ekle", type: "lines", n: 2 },
        { h: "2. Zaman çizelgesi (0-20 sn): Konuşma, Müzik ve Efekt izlerine sesleri çiz", type: "table", head: ["İz", "0-5 sn", "5-10 sn", "10-15 sn", "15-20 sn"], rows: [["Konuşma", "", "", "", ""], ["Müzik", "", "", "", ""], ["Efekt", "", "", "", ""]] },
        { h: "3. Ölçüt tablosu", type: "table", head: ["Ölçüt", "Tamam", "Geliştirilmeli"], rows: [["Sesler senaryodaki sırada", "", ""], ["Konuşma anlaşılır", "", ""], ["Müzik konuşmayı bastırmıyor", "", ""], ["30 saniyeyi geçmiyor", "", ""], ["Müziğin kullanım izni var", "", ""]] }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Geçen haftanın senaryosundan ses dosyasına (2. slayt). Öğrenciler defterlerindeki senaryoyu açar. Hedefler (3. slayt)." },
    { m: 12, h: "Ses dosyası oluşturma", d: "Kayıt ipuçları (5. slayt), birleştirme adımları (6. slayt), ses dengesi (7. slayt), dosya biçimleri (8. slayt), müzik ve telif (9. slayt), sorun ve çözüm eşleştirme (10. slayt)." },
    { m: 23, h: "Etkinlik 1", d: "İkililer Audacity'de deneme kaydı yapar, sonra senaryodaki konuşmayı kaydedip hataları keser. Tahtalı sınıfta öğretmen tahtada sınıfla birlikte yapar." },
    { part: "2. ders" },
    { m: 22, h: "Etkinlik 2", d: "İkililer müzik ve efektleri ekleyip senaryodaki sıraya dizer, müziği dengeler, MP3 olarak dışa aktarır. Bilgisayarsız sınıfta çalışma kâğıdıyla zaman çizelgesi." },
    { m: 8, h: "Ölçütlerle değerlendirme", d: "Ölçütler (12. slayt) ve akran değerlendirme tablosu (13. slayt). İkililer dosyalarını yan sıradaki ikiliyle değiştirip değerlendirir." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 5, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir." }
  ],
  assessment: {
    tool: "Akran değerlendirme tablosu ve öz değerlendirme",
    items: [
      "Senaryodaki konuşma, müzik ve efektleri doğru sırayla birleştirerek ses dosyası oluşturur. (a)",
      "Müziğin seviyesini konuşmayı bastırmayacak şekilde ayarlar, yavaşça açma ve kapatma uygular. (a)",
      "Ses dosyasını uygun biçimde ve anlamlı bir adla dışa aktarır. (a)",
      "Kendi ses dosyasını ve arkadaşınınkini senaryoya uygunluk, anlaşılırlık, denge, süre ve telif ölçütleriyle değerlendirir. (b)"
    ]
  },
  teacherNotes: [
    "Dersten önce telifsiz birkaç müzik ve efekt dosyasını (zil, alkış) laboratuvardaki ortak klasöre koyun. Öğrenciler internetten şarkı indirmez.",
    "Laboratuvarda mikrofon azsa kayıtları sırayla yaptırın; bekleyen ikililer müzik ve efektleri yerleştirir. Hiç mikrofon yoksa konuşma telefonla kaydedilip bilgisayara aktarılabilir.",
    "Kayıt sırasında sınıfın sessiz olması gerekir. Kayıt yapan ikili için kısa bir \"stüdyo sessizliği\" işareti kararlaştırın.",
    "Bu derste Mini test yok. Ölçme akran değerlendirme tablosu, sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Geçen hafta senaryomuzu yazdık. Bugün o senaryo okul radyosunda çalınabilecek gerçek bir ses dosyasına dönüşüyor.",

  // Slaytlar tools/deste ile çizildi (1600×900). Sorun ve çözüm eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 7. HAFTA. Ses Dosyamızı Oluşturalım. Kayıt · Kurgu · Dışa aktarma · Ölçütlerle değerlendirme." },
    { img: "02-dusunelim.png", alt: "GEÇEN HAFTA. Senaryomuz hazır. Şimdi sese dönüştürelim. Senaryo. Zaman, ses, söylenecek cümle. Kayıt. Konuşmayı kaydet. Kurgu. Sesleri sıraya diz. Ses dosyası. Okul radyosunda çal. Bugün geçen hafta yazdığımız senaryodan bir ses dosyası oluşturup ölçütlerle değerlendireceğiz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler yapacağız? Kaydet ve kurgula. Senaryodaki sesleri birleştir. Dışa aktar. Uygun biçimde dosya oluştur. Değerlendir. Ölçütlere göre kontrol et." },
    { img: "04-b1.png", alt: "1. Ses Dosyası Oluşturma. Senaryodan ses dosyasına." },
    { img: "05-kayit-ipucu.png", alt: "KAYIT. İyi bir kayıt için dört ipucu. Sessiz ortam. Kapı, pencere kapalı; sınıf sessiz. Bir karış uzaklık. Mikrofona çok yakın ya da uzak durma. Yavaş ve net. Senaryodaki cümleyi okuyarak konuş. Deneme kaydı. Önce 3 saniye kaydet ve dinle.", b: "a" },
    { img: "06-adimlar.png", alt: "KURGU. Senaryodaki sesleri birleştirme adımları. 1. Kaydet. Konuşmayı kaydet, hataları kes. 2. Ekle. Müzik ve efektleri kendi izine al. 3. Sırala. Senaryodaki zamana taşı. 4. Dengele. Müziği kıs, yavaşça aç ve kapat. 5. Dışa aktar. Ad ver, biçim seç.", b: "a" },
    { img: "07-denge.png", alt: "SES DENGESİ. Müzik konuşmayı bastırmasın. Dengesiz. Müzik %100, konuşma duyulmuyor. Müzik birden başlıyor. Sonda müzik tek başına uzayıp gidiyor. Dengeli. Müzik %30-40, konuşma net. Müzik yavaşça açılıyor. Müzik konuşmayla birlikte bitiyor.", b: "a" },
    { img: "08-bicim.png", alt: "DIŞA AKTARMA. Hangi dosya biçimi? MP3. Küçük dosya, her cihazda çalar. Paylaşmak için. WAV. Büyük dosya, kalite kaybı yok. Sonra düzenlemek için. OGG. Küçük dosya, özgür biçim. Pardus'ta sorunsuz. Dosyaya ne olduğunu anlatan bir ad verelim: kutuphane-haftasi.mp3.", b: "a" },
    { img: "09-telif.png", alt: "MÜZİK VE EFEKTLER. Hangi müziği kullanabiliriz? Kendi sesimiz. Kendi kaydımız, kendi ritmimiz. Telifsiz müzik. Kullanım izni olan müzikler; kaynağı yazılır. Ünlü şarkılar. İzin almadan kullanılmaz.", b: "a" },
    {eslestir: {ust: "ADIMLARI EŞLEŞTİRELİM",text: "Her sorunu **ses programındaki çözümüyle** eşleştir.",pairs: [["Müzik konuşmayı bastırıyor","Müziğin seviyesini kıs"],["Kayıtta bir yanlış cümle var","O bölümü seçip sil"],["Alkış duyurudan önce çalıyor","Alkışı sona taşı"],["Dosya telefonda çalınacak","MP3 olarak dışa aktar"]]},h: "Sorunu çözelim",b: "a"},
    { img: "11-b2.png", alt: "2. Ölçütlerle Değerlendirme. Ses dosyamız amacına ulaştı mı?" },
    { img: "12-olcutler.png", alt: "ÖLÇÜTLER. Ses dosyasını hangi ölçütlerle değerlendiririz? Senaryoya uygun. Sesler senaryodaki sırada mı? Anlaşılır. Konuşma net duyuluyor mu? Dengeli. Müzik konuşmayı bastırıyor mu? Süre. 30 saniyeyi geçiyor mu? Telif. Müziği kullanma iznimiz var mı? Amaç. Dinleyen ne yapacağını anladı mı?", b: "b" },
    { img: "13-puanlama.png", alt: "AKRAN DEĞERLENDİRMESİ. Arkadaşımızın ses dosyasını dinleyelim. Önce güzel olan bir şeyi söyleyelim, sonra bir öneri verelim: “Müzik güzel, biraz daha kısabilirsin.”", b: "b" },
    { img: "14-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Kalabalık koridorda","Mikrofona yapışarak","Sessiz bir odada, bir karış uzaktan","Müzik çalarken"],ok: 2,why: "Sessiz ortam ve mikrofona bir karış uzaklık net bir kayıt sağlar."},h: "İyi bir konuşma kaydı nasıl yapılır?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Müziği kısmak","Konuşmayı silmek","Müziği %100 yapmak","Dosyayı WAV yapmak"],ok: 0,why: "Müziğin seviyesini kısarsak konuşma net duyulur."},h: "Fon müziği konuşmayı bastırıyorsa ne yaparız?",b: "a"},
    {soru: {ust: "SORU 3 / 4",opts: ["WAV","MP3","Hiçbiri","Ses dosyası paylaşılamaz"],ok: 1,why: "MP3 küçük bir dosyadır ve neredeyse her cihazda çalar."},h: "Ses dosyasını telefonla paylaşmak için hangi biçim uygundur?"},
    {soru: {ust: "SORU 4 / 4",opts: ["Dosyanın adı uzun mu?","Bilgisayar yeni mi?","Mikrofon pahalı mı?","Sesler senaryodaki sırada mı?"],ok: 3,why: "Ses dosyası senaryoya uygunluk, anlaşılırlık, denge, süre ve telif ölçütleriyle değerlendirilir."},h: "Hangisi ses dosyasını değerlendirme ölçütüdür?",b: "b"},
    { img: "19-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Senaryodaki konuşma, müzik ve efektleri birleştirip ses dosyası oluşturabilirim. Müziğin seviyesini ayarlayıp yavaşça açıp kapatabilirim. Ses dosyamı uygun biçimde dışa aktarabilirim. Ses dosyamı ve arkadaşımınkini ölçütlere göre değerlendirebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "Ses dosyası oluşturma: <mark>kaydet</mark> → müzik ve efekt <mark>ekle</mark> → senaryodaki zamana <mark>sırala</mark> → <mark>dengele</mark> → <mark>dışa aktar</mark>.", b: "a" },
    { t: "İyi kayıt: <mark>sessiz ortam</mark>, mikrofona <mark>bir karış</mark> uzaklık, <mark>yavaş ve net</mark> konuşma, önce <mark>deneme kaydı</mark>.", b: "a" },
    { t: "Biçimler: <mark>MP3</mark> küçük ve her yerde çalar, <mark>WAV</mark> büyük ve kayıpsız, <mark>OGG</mark> küçük ve özgür biçim. Müzik <mark>kullanım izni</mark> olan kaynaktan alınır.", b: "a" },
    { t: "Değerlendirme ölçütleri: <mark>senaryoya uygun</mark>, <mark>anlaşılır</mark>, <mark>dengeli</mark>, <mark>süre</mark>, <mark>telif</mark>, <mark>amaç</mark>.", b: "b" }
  ],
  defterSayfa: [
    { h: "Ses dosyası oluşturma" },
    { alt: "Adımlar" },
    { ul: ["1. Kaydet: konuşmayı kaydet, hataları kes.", "2. Ekle: müzik ve efektleri kendi izine al.", "3. Sırala: sesleri senaryodaki zamana taşı.", "4. Dengele: müziği kıs, yavaşça aç ve kapat.", "5. Dışa aktar: anlamlı bir ad ver, biçim seç."] },
    { cols: [
      [{ alt: "İyi bir kayıt için" }, { ul: ["Sessiz ortam", "Mikrofona bir karış uzaklık", "Yavaş ve net konuşma", "Önce deneme kaydı"] }],
      [{ alt: "Dosya biçimleri" }, { ul: ["MP3: küçük, her yerde çalar", "WAV: büyük, kalite kaybı yok", "OGG: küçük, özgür biçim"] }]
    ] },
    { p: "Müzik ve efektleri <b>kullanım izni olan</b> kaynaklardan alırız ve kaynağını yazarız. Ünlü şarkılar izinsiz kullanılmaz." },
    { h: "Ölçütlerle değerlendirme" },
    { tablo: { bas: ["Ölçüt", "Soru"], satir: [
      ["Senaryoya uygun", "Sesler senaryodaki sırada mı?"],
      ["Anlaşılır", "Konuşma net duyuluyor mu?"],
      ["Dengeli", "Müzik konuşmayı bastırıyor mu?"],
      ["Süre", "30 saniyeyi geçiyor mu?"],
      ["Telif", "Müziği kullanma iznimiz var mı?"],
      ["Amaç", "Dinleyen ne yapacağını anladı mı?"]
    ] } },
    { p: "Arkadaşımızı değerlendirirken önce güzel bir yanını, sonra bir öneri söyleriz: <b>\"Müzik güzel, biraz daha kısabilirsin.\"</b>" }
  ]
});
