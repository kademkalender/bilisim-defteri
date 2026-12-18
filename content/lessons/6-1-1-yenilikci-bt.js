/* 6. Sınıf · Tema 1 · BTY.6.1.1 Yenilikçi bilişim teknolojilerini sınıflandırabilme
   Süreç bileşenleri: a) yenilikçi bilişim teknolojileri ile ilgili kavramları belirler
   b) yenilikçi bilişim teknolojilerini günlük hayatı kolaylaştırmadaki rolüyle ilişkilendirir
   c) yenilikçi bilişim teknolojilerini kullanım alanlarına göre gruplandırır
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik (kart gruplama, assets/grupla.js).
   Slaytlar tools/deste/desteler/6-1-1-yenilikci-bt.js destesinden çekilir: node tools/deste/cek.js 6-1-1-yenilikci-bt */
BD.lesson({
  id: "6-1-1-yenilikci-bt",
  grade: "6", theme: 1, week: 1,
  title: "Yenilikçi Bilişim Teknolojileri",
  outcome: "BTY.6.1.1",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true, // oyun, bulmaca, mini test yok; Ders planı var (flow)
  testYok: true,

  // Etkinlik: sitede kart gruplama (3 tur). Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Teknolojileri tanı: Her örneği doğru teknolojiye yerleştir.", ipucu: "AR'de gerçek dünyayı görmeye devam edersin. VR'de tamamen dijital bir dünyadasın. Yapay zekâ örneklerden öğrenir. Nesnelerin internetinde eşyalar internete bağlanır.",
      gruplar: ["Artırılmış gerçeklik (AR)", "Sanal gerçeklik (VR)", "Yapay zekâ", "Nesnelerin interneti"],
      kartlar: [
        ["Telefonla odaya sanal koltuk yerleştirmek", 0, "Oda gerçek, koltuk dijital. Gerçek dünyayı görmeye devam ediyorsun."],
        ["Kitaptaki kalbin ekranda canlanması", 0, "Kitap gerçek, kalp dijital olarak üstüne ekleniyor."],
        ["Gözlükle sanal uzay istasyonunu gezmek", 1, "Gözlüğü takınca gerçek dünyayı hiç görmüyorsun."],
        ["Sınıftan çıkmadan sanal müze gezmek", 1, "Müze tamamen dijital bir dünya."],
        ["Yazdığın cümleyi anında çeviren uygulama", 2, "Uygulama binlerce örnekten çeviri yapmayı öğrenmiş."],
        ["Sorulara sesli cevap veren sesli asistan", 2, "Sesli asistan konuşmayı örneklerden öğrenerek anlıyor."],
        ["Telefondan açılıp kapanan akıllı lamba", 3, "Lamba internete bağlanıyor, telefonla haberleşiyor."],
        ["Süt bitince haber veren akıllı buzdolabı", 3, "Buzdolabı internete bağlı bir eşya."]
      ] },
    { baslik: "Hayatı kolaylaştırma: Her teknoloji en çok neyi kolaylaştırıyor?", ipucu: "Kendine sor: Bu teknoloji bana zaman mı kazandırıyor, sağlığımı mı koruyor, yoksa bir şeyi daha kolay öğrenmemi mi sağlıyor?",
      gruplar: ["Zaman kazandırır", "Sağlığımızı korur", "Öğrenmeyi kolaylaştırır"],
      kartlar: [
        ["En kısa yolu bulan harita uygulaması", 0, "Yolu aramakla uğraşmazsın, daha çabuk varırsın."],
        ["Paketi kapıya getiren insansız hava aracı", 0, "Kargonun gelmesini günlerce beklemezsin."],
        ["Bulaşığı kendi yıkayan makine", 0, "Elde yıkamaya harcanan süreyi sana bırakır."],
        ["Nabzı ölçen akıllı saat", 1, "Nabız sağlıkla ilgili bir ölçüm."],
        ["Ameliyatta doktora yardım eden robot", 1, "Robot ameliyatı daha güvenli yapar."],
        ["Uzun süre oturunca uyaran bileklik", 1, "Hareketsiz kalmak sağlığa zararlı."],
        ["Gezegenleri üç boyutlu gösteren AR kitap", 2, "Konuyu gözünle görerek daha kolay anlarsın."],
        ["Tarihi yerleri gezdiren VR gözlük", 2, "Gidemediğin yeri görerek öğrenirsin."]
      ] },
    { baslik: "Kullanım alanları: Her teknolojiyi kullanıldığı alana yerleştir.", ipucu: "Teknolojinin kim tarafından, nerede kullanıldığını düşün: hastanede mi, okulda mı, yolda mı, fabrikada mı?",
      gruplar: ["Sağlık", "Eğitim", "Ulaşım", "Sanayi"],
      kartlar: [
        ["Ameliyat robotu", 0, "Ameliyat hastanede yapılır."],
        ["Hastaya ilaç saatini hatırlatan uygulama", 0, "İlaç kullanmak sağlıkla ilgili."],
        ["Etkileşimli tahta", 1, "Etkileşimli tahta sınıfta kullanılır."],
        ["Sanal müze gezisi", 1, "Müze gezisi öğrenmek için yapılır."],
        ["Sürücüsüz otobüs", 2, "Otobüs insanları bir yerden bir yere taşır."],
        ["Trafiği gösteren akıllı harita", 2, "Trafik yolculukla ilgili."],
        ["Araba üreten robot kol", 3, "Robot kol fabrikada çalışır."],
        ["Yedek parça basan 3B yazıcı", 3, "Parça üretmek fabrikanın işi."]
      ] }
  ] },

  activities: {
    lab: {
      title: "Teknolojileri gruplandırıyorum", b: ["a", "b", "c"],
      goal: "Önce sitede kartları gruplara yerleştir. Sonra gerçek bilgisayarda kendi teknoloji kartını hazırla.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: kavramlar, hayatı kolaylaştırma, kullanım alanları.",
        { t: "Kelime işlemci programını aç.", pardus: "Uygulamalar menüsünden Ofis → LibreOffice Writer'ı aç.", windows: "Başlat menüsünden Word'ü ya da LibreOffice Writer'ı aç." },
        "Gruplamada gördüğün teknolojilerden birini seç. Adını büyük harflerle başlık olarak yaz.",
        "Altına üç satır yaz: Ne işe yarar? Hayatımı nasıl kolaylaştırır? Hangi alanda kullanılır?",
        "Bir dikkat edilmesi gereken şey ekle: Bu teknolojiyi kullanırken neye dikkat etmeliyim?",
        { t: "Dosyayı Belgeler klasörüne Sınıf_Adın_Teknoloji adıyla kaydet.", pardus: "Dosya → Farklı Kaydet, Belgeler klasörünü seç, adı yaz ve Kaydet'e tıkla.", windows: "Dosya → Farklı Kaydet → Bu bilgisayar → Belgeler, adı yaz ve Kaydet'e tıkla." },
        "Sıra arkadaşınla kartlarınızı değiştirin. Arkadaşının teknolojisi hangi alanda kullanılıyor? Söyle."
      ]
    },
    tahta: {
      title: "Teknolojileri tahtada gruplandırıyoruz", b: ["a", "b", "c"],
      goal: "Kart gruplamayı tahtada sınıfça yap, her kararın nedenini konuş.",
      needs: ["Etkileşimli tahta ya da projeksiyon"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar.",
        "Her kart için sıra grupları 20 saniye konuşur, sonra parmakla grubu gösterir (1, 2, 3, 4).",
        "Çoğunluğun seçtiği grubu bir gönüllü tahtada yerleştirir. Yanlışsa sitenin ipucu sesli okunur.",
        "İkinci turda her karttan sonra sorulur: Bu teknoloji senin hayatında neyi kolaylaştırırdı?",
        "Üçüncü tur bitince sınıfça konuşulur: Hangi teknoloji birden çok alanda kullanılabilir?"
      ]
    },
    kagit: {
      title: "Teknoloji kartlarını grupluyorum", b: ["a", "b", "c"],
      goal: "Çalışma kâğıdındaki teknolojileri gruplara ayır ve birini anlat.",
      needs: ["Yazdırılmış çalışma kâğıdı"],
      steps: [
        "Birinci tablodaki her durumun yanına AR, VR, YZ ya da Nİ yaz.",
        "İkinci tablodaki her teknolojinin kullanım alanını yaz: sağlık, eğitim, ulaşım ya da sanayi.",
        "Bir teknoloji seç. Hayatını nasıl kolaylaştırdığını iki cümleyle yaz.",
        "Sıra arkadaşınla kâğıtlarınızı karşılaştırın, farklı yazdıklarınızı konuşun."
      ],
      sheet: [
        { h: "1. Hangi teknoloji? AR, VR, YZ (yapay zekâ) ya da Nİ (nesnelerin interneti) yaz.", type: "table", head: ["Durum", "Teknoloji"], rows: [["Telefonla odaya sanal koltuk yerleştiriyorum.", ""], ["Gözlük takıp sanal bir müzeyi geziyorum.", ""], ["Uygulama yazdığım cümleyi anında çeviriyor.", ""], ["Lambayı telefondan açıp kapatıyorum.", ""]] },
        { h: "2. Kullanım alanını yaz: sağlık, eğitim, ulaşım ya da sanayi.", type: "table", head: ["Teknoloji", "Kullanım alanı"], rows: [["Ameliyat robotu", ""], ["Sürücüsüz otobüs", ""], ["Etkileşimli tahta", ""], ["Araba üreten robot kol", ""]] },
        { h: "3. Bir yenilikçi teknoloji seç. Hayatını nasıl kolaylaştırır?", type: "lines", n: 3 }
      ]
    }
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Bunlardan hangilerini gördün ya da duydun?\" (2. slayt). Öğrenciler parmak kaldırır; doğdukları yıllarda olmayanlar konuşulur. Hedefler (3. slayt)." },
    { m: 20, h: "Yenilikçi bilişim teknolojileri", d: "Tanım ve örnek (5. slayt), AR ile VR farkı (6. slayt), yapay zekâ, nesnelerin interneti, bulut bilişim (7. slayt), giyilebilir teknoloji, robot, 3B yazıcı, insansız hava aracı (8. slayt). Kavram eşleştirme: sıra grupları konuşur, bir gönüllü tahtada sürükler (9. slayt)." },
    { m: 15, h: "Hayatımızı nasıl kolaylaştırıyor?", d: "Eskiden ve bugün (11. slayt), örneklerle kolaylıklar (12. slayt), her teknolojinin iki yüzü (13. slayt). Öğrencilerden kendi hayatlarından bir örnek istenir." },
    { part: "2. ders" },
    { m: 7, h: "Kullanım alanları", d: "Sağlık, eğitim, ulaşım, sanayi, eğlence, iletişim (15. slayt). Bir teknolojinin birden çok alanda kullanılabileceği vurgulanır." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 3 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 20, h: "Etkinlik", d: "Kart gruplama (3 tur), ardından gerçek bilgisayarda kelime işlemciyle teknoloji kartı. Tahtalı sınıfta gruplama sınıfça, bilgisayarsız sınıfta çalışma kâğıdıyla." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Yenilikçi bilişim teknolojisinin ne demek olduğunu açıklar; AR, VR, yapay zekâ ve nesnelerin internetini örnekle ayırır. (a)",
      "Bir yenilikçi teknolojinin günlük hayatta neyi kolaylaştırdığını örnekle anlatır. (b)",
      "Yenilikçi teknolojileri sağlık, eğitim, ulaşım, sanayi gibi kullanım alanlarına göre gruplandırır. (c)"
    ]
  },
  teacherNotes: [
    "Kart gruplama sitenin içinde çalışır, internet ya da üyelik gerekmez. Öğrenci yanlış gruba koyduğunda kart yerinde kalır ve kısa bir ipucu çıkar.",
    "Sunumda marka adı kullanılmadı (\"sesli asistan\", \"harita uygulaması\"). Öğrenciler marka söylerse genel adı birlikte bulun.",
    "Bir teknoloji birden çok alanda kullanılabilir (VR hem oyunda hem eğitimde). Gruplamada her kartın tek doğru cevabı var; tartışmada çoklu kullanım ayrıca konuşulur.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 3 soru ve öz değerlendirme slaytıyla yapılır.",
    "Evde hangi cihazların olduğu sorulurken öğrenciler sahip olduklarını söylemeye zorlanmamalıdır; \"gördün ya da duydun mu?\" diye sorun."
  ],

  hook: "Akıllı saat, sanal gerçeklik gözlüğü, robot, insansız hava aracı... Bunlardan hangileri sen doğduğunda yoktu? Bugün yeni teknolojileri tanıyıp gruplandıracağız.",

  // Slaytlar tools/deste ile çizildi (1600×900). Kavram eşleştirme sürükle-bırak (assets/eslestir.js), 3 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 1. HAFTA. Yenilikçi Bilişim Teknolojileri. Yenilikçi teknoloji nedir · Örnekler · Hayatımızı nasıl kolaylaştırır · Kullanım alanları." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Bunlardan hangilerini gördün ya da duydun? Akıllı saat. Sanal gerçeklik gözlüğü. Robot. İnsansız hava aracı. Sürücüsüz araç. 3B yazıcı. Hangileri senin doğduğun yıllarda yoktu? Bugün bu yeni teknolojileri tanıyacağız." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Yenilikçi teknoloji. Ne demek, nasıl anlaşılır? Örnekler. AR, VR, yapay zekâ, nesnelerin interneti ve dahası. Hayatı kolaylaştırma. Bu teknolojiler işimizi nasıl kolaylaştırıyor? Kullanım alanları. Sağlık, eğitim, ulaşım ve daha fazlası." },
    { img: "04-b1.png", alt: "1. Yenilikçi Bilişim Teknolojileri. Yeni teknolojiler nedir, hangileri var?" },
    { img: "05-tanim.png", alt: "YENİLİKÇİ TEKNOLOJİ. Yenilikçi bilişim teknolojisi nedir? Yenilikçi bilişim teknolojileri, bir işi eskisinden daha hızlı, daha kolay ya da farklı bir yolla yapmamızı sağlayan yeni teknolojilerdir. Örnek: Eskiden yol bulmak için kâğıt harita kullanılırdı. Bugün telefondaki harita uygulaması en kısa yolu anında bulur. Yenilikçi teknolojiler sürekli değişir: Bugün yeni olan, birkaç yıl sonra sıradan olur.", b: "a" },
    { img: "06-ar-vr.png", alt: "YENİLİKÇİ TEKNOLOJİ. Artırılmış gerçeklik ve sanal gerçeklik. Artırılmış gerçeklik (AR). Gerçek dünyanın üstüne dijital görüntü ekler. Gerçek dünyayı görmeye devam ederiz. Telefon ya da tabletle kullanılır. Örnek: Odaya sanal koltuk yerleştirmek. Sanal gerçeklik (VR). Bizi tamamen dijital bir dünyaya götürür. Gerçek dünyayı görmeyiz. Özel bir gözlükle kullanılır. Örnek: Sınıftan çıkmadan müze gezmek.", b: "a" },
    { img: "07-yz-iot.png", alt: "YENİLİKÇİ TEKNOLOJİ. Akıllı ve bağlantılı teknolojiler. Yapay zekâ. Örneklerden öğrenip tahmin yapan bilgisayar sistemleridir. Örnek: anlık çeviri, sesli asistan. Nesnelerin interneti. İnternete bağlanıp birbirleriyle haberleşen eşyalardır. Örnek: telefondan açılan akıllı lamba. Bulut bilişim. Dosyaları internetteki bilgisayarlarda saklamaktır. İnternet olan her yerden ulaşılır.", b: "a" },
    { img: "08-cihazlar.png", alt: "YENİLİKÇİ TEKNOLOJİ. Giyilebilir, üretilebilir, uçabilir. Giyilebilir teknoloji. Üzerimizde taşıdığımız akıllı cihazlar: akıllı saat, bileklik. Robotlar. Tekrar eden ya da tehlikeli işleri yapan makineler. 3B yazıcı. Bilgisayarda çizilen nesneyi katman katman üretir. İnsansız hava aracı. Uzaktan yönetilen uçan araç: haritalama, kargo, kurtarma.", b: "a" },
    {eslestir: {ust: "KAVRAMLARI EŞLEŞTİRELİM",text: "Her teknolojiyi **ne yaptığıyla** eşleştir.",pairs: [["AR","Gerçeğe dijital ekler"],["VR","Tamamen dijital dünya"],["Yapay zekâ","Örneklerden öğrenir"],["Nesnelerin interneti","Eşyalar haberleşir"],["Bulut bilişim","İnternette saklar"],["3B yazıcı","Katman katman üretir"]]},h: "Kavramları eşleştirelim",b: "a"},
    { img: "10-b2.png", alt: "2. Hayatımızı Nasıl Kolaylaştırıyor? Eskiden ve bugün." },
    { img: "11-eskiden-bugun.png", alt: "GÜNLÜK HAYAT. Eskiden nasıldı, bugün nasıl? Eskiden. Yolu kâğıt haritadan bulurduk. Bilmediğimiz dili sözlükten çevirirdik. Nabzımızı doktorda ölçtürürdük. Fotoğraflar albümde saklanırdı. Bugün. Harita uygulaması en kısa yolu bulur. Çeviri uygulaması anında çevirir. Akıllı saat nabzı her an ölçer. Fotoğraflar bulutta saklanır. Yenilikçi teknolojiler bize zaman kazandırır, işimizi kolaylaştırır ve yeni şeyler yapmamızı sağlar.", b: "b" },
    { img: "12-kolaylik.png", alt: "GÜNLÜK HAYAT. Hangi işi kolaylaştırıyor? Akıllı ev. Evden çıkarken açık kalan ışıkları telefondan kapatırız. Enerji tasarrufu sağlar. Akıllı saat. Adımlarımızı ve nabzımızı ölçer. Sağlığımızı takip etmemize yardım eder. AR ders kitabı. Kitaptaki kalp ekranda üç boyutlu canlanır. Konuyu daha kolay anlarız. İnsansız hava aracı. Ulaşılması zor yere ilaç taşır. Kurtarma çalışmalarında zaman kazandırır.", b: "b" },
    { img: "13-iki-yuz.png", alt: "GÜNLÜK HAYAT. Her teknolojinin iki yüzü var. Kolaylıklar. Zaman kazandırır. Sağlığımızı takip eder. Öğrenmeyi eğlenceli yapar. Uzaktakilere ulaştırır. Dikkat edilmesi gerekenler. Kişisel verilerimizi korumalıyız. Ekran süremizi sınırlamalıyız. Her bilgiye hemen inanmamalıyız. Cihazları amacına uygun kullanmalıyız.", b: "b" },
    { img: "14-b3.png", alt: "3. Kullanım Alanları. Yenilikçi teknolojileri gruplandıralım." },
    { img: "15-alanlar.png", alt: "KULLANIM ALANLARI. Nerelerde kullanılıyor? Sağlık. Akıllı saat, ameliyat robotu. Eğitim. AR kitap, sanal müze gezisi. Ulaşım. Sürücüsüz araç, harita uygulaması. Sanayi. Robot kol, 3B yazıcı. Eğlence. VR oyun, AR oyun. İletişim. Anlık çeviri, görüntülü görüşme. Bir teknoloji birden çok alanda kullanılabilir. VR hem oyunda hem eğitimde kullanılır.", b: "c" },
    { img: "16-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 3 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 3",opts: ["Sanal gerçeklik","Artırılmış gerçeklik","3B yazıcı","Bulut bilişim"],ok: 1,why: "Artırılmış gerçeklik gerçek dünyanın üstüne dijital görüntü ekler. Oda gerçek, koltuk dijitaldir."},h: "Telefon kamerasıyla odaya sanal bir koltuk yerleştiren uygulama hangi teknolojiyi kullanır?",b: "a"},
    {soru: {ust: "SORU 2 / 3",opts: ["Oyunları daha hızlı açar","Dosyaları internette saklar","Evi uzaktan temizler","Sağlığımızı takip etmemize yardım eder"],ok: 3,why: "Akıllı saat nabzı ve adımları ölçer. Bir sorun olursa bizi uyarır."},h: "Nabzı ölçen akıllı saat hayatımızı nasıl kolaylaştırır?",b: "b"},
    {soru: {ust: "SORU 3 / 3",opts: ["Robot kolla araba üretmek","Sürücüsüz otobüs","Sanal müze gezisi","Ameliyat robotu"],ok: 2,why: "Sanal müze gezisi öğrenmeye yardım eder, eğitim alanındadır. Ötekiler sanayi, ulaşım ve sağlık alanındadır."},h: "Hangisi eğitim alanında kullanılan yenilikçi bir teknolojidir?",b: "c"},
    { img: "20-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Yenilikçi bilişim teknolojisinin ne demek olduğunu açıklayabilirim. AR, VR, yapay zekâ gibi örnekleri birbirinden ayırabilirim. Bir teknolojinin hayatımı nasıl kolaylaştırdığını örnekle anlatabilirim. Yenilikçi teknolojileri kullanım alanlarına göre gruplandırabilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Yenilikçi bilişim teknolojileri</mark>, bir işi eskisinden daha hızlı, daha kolay ya da farklı bir yolla yapmamızı sağlayan yeni teknolojilerdir.", b: "a" },
    { t: "<mark>Artırılmış gerçeklik (AR)</mark> gerçek dünyanın üstüne dijital görüntü ekler. <mark>Sanal gerçeklik (VR)</mark> bizi tamamen dijital bir dünyaya götürür.", b: "a" },
    { t: "<mark>Yapay zekâ</mark> örneklerden öğrenir. <mark>Nesnelerin interneti</mark>nde eşyalar internete bağlanıp haberleşir. <mark>Bulut bilişim</mark> dosyaları internette saklar.", b: "a" },
    { t: "Yenilikçi teknolojiler bize <mark>zaman kazandırır</mark>, <mark>sağlığımızı korumaya</mark> ve <mark>daha kolay öğrenmeye</mark> yardım eder.", b: "b" },
    { t: "Kullanım alanları: <mark>sağlık, eğitim, ulaşım, sanayi, eğlence, iletişim</mark>. Bir teknoloji birden çok alanda kullanılabilir.", b: "c" }
  ],
  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js)
  defterSayfa: [
    { h: "Yenilikçi bilişim teknolojileri" },
    { p: "Bir işi eskisinden <b>daha hızlı, daha kolay ya da farklı bir yolla</b> yapmamızı sağlayan yeni teknolojilerdir. Yenilikçi teknolojiler sürekli değişir: bugün yeni olan, birkaç yıl sonra sıradan olur." },
    { alt: "Örnekler" },
    { dl: [
      ["Artırılmış gerçeklik (AR)", "Gerçek dünyanın üstüne dijital görüntü ekler. Telefon ya da tabletle kullanılır."],
      ["Sanal gerçeklik (VR)", "Bizi tamamen dijital bir dünyaya götürür. Özel bir gözlükle kullanılır."],
      ["Yapay zekâ", "Örneklerden öğrenip tahmin yapan bilgisayar sistemleridir (anlık çeviri, sesli asistan)."],
      ["Nesnelerin interneti", "İnternete bağlanıp birbirleriyle haberleşen eşyalardır (akıllı lamba, akıllı buzdolabı)."],
      ["Bulut bilişim", "Dosyaları internetteki bilgisayarlarda saklamaktır."],
      ["Giyilebilir teknoloji", "Üzerimizde taşıdığımız akıllı cihazlardır (akıllı saat, bileklik)."],
      ["Robot, 3B yazıcı, insansız hava aracı", "Tekrar eden işleri yapan makineler, nesneyi katman katman üreten yazıcı ve uzaktan yönetilen uçan araç."]
    ] },
    { h: "Hayatımızı nasıl kolaylaştırıyor?" },
    { cols: [
      [
        { alt: "Kolaylıklar" },
        { ul: ["Zaman kazandırır (harita uygulaması)", "Sağlığımızı takip eder (akıllı saat)", "Öğrenmeyi kolaylaştırır (AR kitap)", "Uzaktakilere ulaştırır (insansız hava aracı)"] }
      ],
      [
        { alt: "Dikkat edilmesi gerekenler" },
        { ul: ["Kişisel verilerimizi korumalıyız", "Ekran süremizi sınırlamalıyız", "Her bilgiye hemen inanmamalıyız", "Cihazları amacına uygun kullanmalıyız"] }
      ]
    ] },
    { h: "Kullanım alanları" },
    { tablo: { bas: ["Alan", "Örnek"], satir: [
      ["Sağlık", "Akıllı saat, ameliyat robotu"],
      ["Eğitim", "AR kitap, sanal müze gezisi, etkileşimli tahta"],
      ["Ulaşım", "Sürücüsüz araç, harita uygulaması"],
      ["Sanayi", "Robot kol, 3B yazıcı"],
      ["Eğlence", "VR oyun, AR oyun"],
      ["İletişim", "Anlık çeviri, görüntülü görüşme"]
    ] } },
    { p: "Bir teknoloji birden çok alanda kullanılabilir: VR hem oyunda hem eğitimde kullanılır." }
  ]
});
