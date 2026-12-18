/* 6. Sınıf · Tema 1 · BTY.6.1.2 Bilişim teknolojinin gelecekteki durumlarına yönelik çıkarım yapabilme
   Süreç bileşenleri: a) günümüze kadar olan gelişiminden yola çıkarak varsayımlarda bulunur
   b) gelecekteki olası durumlarına yönelik örüntüleri listeler  c) gelecekteki olası durumlarına yönelik karşılaştırmalar yapar
   ç) olası gelişimlerinin toplum üzerindeki etkilerine ilişkin önermeler sunar  d) toplum üzerindeki etkilerini değerlendirir
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik (kart gruplama, assets/grupla.js).
   Slaytlar tools/deste/desteler/6-1-2-bt-gelecegi.js destesinden çekilir: node tools/deste/cek.js 6-1-2-bt-gelecegi */
BD.lesson({
  id: "6-1-2-bt-gelecegi",
  grade: "6", theme: 1, week: 2,
  title: "Bilişim Teknolojilerinin Geleceği",
  outcome: "BTY.6.1.2",
  covers: ["a", "b", "c", "ç", "d"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Dünden bugüne: Her teknolojiyi zamanına yerleştir.", ipucu: "Büyüklerin çocukken kullandığı şeyler geçmişte. Bugün senin kullandığın şeyler bugün. Henüz yaygın olmayan, hayal edilen şeyler gelecekte.",
      gruplar: ["Geçmişte", "Bugün", "Gelecekte olabilir"],
      kartlar: [
        ["Duvara bağlı kablolu telefon", 0, "Bu telefonu büyüklerin çocukken kullanırdı."],
        ["Daktilo", 0, "Bilgisayardan önce yazı daktiloyla yazılırdı."],
        ["Oda büyüklüğünde bilgisayar", 0, "İlk bilgisayarlar böyleydi."],
        ["Görüntülü görüşme", 1, "Bugün telefonla kolayca yapabiliyoruz."],
        ["Nabzı ölçen akıllı saat", 1, "Bugün mağazalarda satılıyor."],
        ["Düşünceyle yazı yazan bilgisayar", 2, "Henüz herkesin kullanabildiği bir teknoloji değil."],
        ["Şehirde uçan taksiler", 2, "Bugün denemeleri yapılıyor ama yaygın değil."],
        ["Her derste yanında oturan robot öğretmen", 2, "Bu henüz bir hayal, olabilir de olmayabilir de."]
      ] },
    { baslik: "Örüntüler: Her örnek hangi değişime uyuyor?", ipucu: "Küçülüyor: boyutu azalıyor. Akıllanıyor: öğreniyor, tahmin ediyor. Bağlanıyor: internete bağlanıp haberleşiyor. Kendi kendine çalışıyor: insan yönetmeden iş yapıyor.",
      gruplar: ["Küçülüyor", "Akıllanıyor", "Bağlanıyor", "Kendi kendine çalışıyor"],
      kartlar: [
        ["Bileğe sığan bilgisayar: akıllı saat", 0, "Bilgisayar bilek boyutuna indi."],
        ["Kulağa sığan kulaklık", 0, "Eskiden kulaklıklar büyük ve kabloluydu."],
        ["Fotoğraftaki kişileri tanıyan telefon", 1, "Telefon yüzleri örneklerden öğreniyor."],
        ["Sorularına cevap veren sesli asistan", 1, "Asistan konuşmayı anlayıp cevap üretiyor."],
        ["Telefondan açılan akıllı kapı kilidi", 2, "Kilit internetle telefona bağlanıyor."],
        ["Süt bitince sipariş veren buzdolabı", 2, "Buzdolabı internete bağlı."],
        ["Evi kendi temizleyen robot süpürge", 3, "Süpürgeyi kimse yönetmiyor."],
        ["Sürücüsüz otobüs", 3, "Otobüsü bir şoför kullanmıyor."]
      ] },
    { baslik: "Toplum üzerindeki etkiler: Olumlu mu, olumsuz mu?", ipucu: "Kendine sor: Bu durum insanlara yarar mı, yoksa bir sorun mu çıkarır? Aynı teknolojinin iki etkisi de olabilir; karttaki duruma bak.",
      gruplar: ["Olası olumlu etki", "Olası olumsuz etki"],
      kartlar: [
        ["Akıllı saat hastalığı erkenden fark eder", 0, "Hastalığın erken fark edilmesi sağlığa yarar."],
        ["Köydeki öğrenci sanal derse katılır", 0, "Uzaktaki öğrenci de iyi eğitim alır."],
        ["Sürücüsüz araçlarla kazalar azalır", 0, "Kazaların azalması insanların hayatını korur."],
        ["Engelli biri robot kolla rahat yaşar", 0, "Teknoloji onun hayatını kolaylaştırır."],
        ["Fabrikada robotlar işçilerin işini alır", 1, "İşini kaybeden insanlar zor durumda kalır."],
        ["Kişisel veriler internette ele geçirilir", 1, "Verilerimizin başkasının eline geçmesi bir tehlikedir."],
        ["İnsanlar ekran başında az hareket eder", 1, "Hareketsizlik sağlığa zarar verir."],
        ["Cihazı alamayanlar geride kalır", 1, "Herkesin aynı imkâna sahip olmaması adil değildir."]
      ] }
  ] },

  activities: {
    lab: {
      title: "Gelecekten bir haber yazıyorum", b: ["a", "b", "c", "ç", "d"],
      goal: "Önce sitede kartları gruplara yerleştir. Sonra gerçek bilgisayarda 20 yıl sonrasından bir haber yaz.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: dünden bugüne, örüntüler, toplum üzerindeki etkiler.",
        { t: "Kelime işlemci programını aç.", pardus: "Uygulamalar menüsünden Ofis → LibreOffice Writer'ı aç.", windows: "Başlat menüsünden Word'ü ya da LibreOffice Writer'ı aç." },
        "En üste haberin başlığını yaz. Örnek: \"Okullara robot öğretmenler geldi\". Başlığı kalın yap.",
        "Birinci paragraf: Bu teknoloji bugün nasıl? Geçmişten bugüne nasıl değişti? Varsayımını yaz: \"... olduğuna göre ... olabilir.\"",
        "İkinci paragraf: Bu gelişme toplumu nasıl etkiler? Bir olumlu, bir olumsuz etki yaz.",
        "Son cümle: Önerini yaz: \"Bu yüzden ... .\"",
        { t: "Dosyayı Belgeler klasörüne Sınıf_Adın_Gelecek adıyla kaydet.", pardus: "Dosya → Farklı Kaydet, Belgeler klasörünü seç, adı yaz ve Kaydet'e tıkla.", windows: "Dosya → Farklı Kaydet → Bu bilgisayar → Belgeler, adı yaz ve Kaydet'e tıkla." },
        "Sıra arkadaşın haberini okusun ve şunu söylesin: Bu gelişme toplum için iyi mi? Neden?"
      ]
    },
    tahta: {
      title: "Geleceği tahtada birlikte tahmin ediyoruz", b: ["a", "b", "c", "ç", "d"],
      goal: "Kart gruplamayı tahtada sınıfça yap, sonra bir gelişmeyi birlikte değerlendir.",
      needs: ["Etkileşimli tahta ya da projeksiyon"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar.",
        "Her kart için sıra grupları 20 saniye konuşur, sonra parmakla grubu gösterir.",
        "Çoğunluğun seçtiği grubu bir gönüllü yerleştirir. Yanlışsa sitenin ipucu sesli okunur.",
        "Üçüncü turdan sonra sınıf bir gelişme seçer (ör. sürücüsüz araçlar). Tahtaya iki sütun açılır: yararları, zararları.",
        "Sıra grupları birer önerme söyler: \"Gelecekte ... olursa, toplumda ... olabilir. Bu yüzden ... .\""
      ]
    },
    kagit: {
      title: "Gelecek tablomu dolduruyorum", b: ["a", "b", "c", "ç", "d"],
      goal: "Çalışma kâğıdında bugünü ve geleceği karşılaştır, bir önerme yaz.",
      needs: ["Yazdırılmış çalışma kâğıdı"],
      steps: [
        "Birinci tabloda her teknolojinin yanına G (geçmişte), B (bugün) ya da GO (gelecekte olabilir) yaz.",
        "İkinci tabloda okul ve ulaşım için bugünkü durumu ve gelecekteki olası durumu yaz.",
        "Önerme kalıbını kullanarak bir önerme yaz.",
        "Sıra arkadaşınla önermelerinizi değiştirin: Bu gelişme toplum için iyi mi? Konuşun."
      ],
      sheet: [
        { h: "1. Geçmişte mi, bugün mü, gelecekte mi? G, B ya da GO yaz.", type: "table", head: ["Teknoloji", "Zamanı"], rows: [["Daktilo", ""], ["Görüntülü görüşme", ""], ["Şehirde uçan taksiler", ""], ["Kablolu telefon", ""]] },
        { h: "2. Bugün ve gelecekte", type: "table", head: ["Alan", "Bugün", "Gelecekte olabilir"], rows: [["Okul", "", ""], ["Ulaşım", "", ""]] },
        { h: "3. Önermeni yaz: Gelecekte ... olursa, toplumda ... olabilir. Bu yüzden ... .", type: "lines", n: 3 }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Telefonun 40 yıllık değişimi (2. slayt). \"20 yıl sonra telefon nasıl olacak?\" Birkaç tahmin alınır, tahtaya yazılır. Hedefler (3. slayt)." },
    { m: 12, h: "Dünden bugüne ve varsayım", d: "Bilgisayarın gelişimi (5. slayt), varsayımın ne olduğu ve kalıbı (6. slayt). Başta yazılan tahminler \"... olduğuna göre ... olabilir\" kalıbıyla yeniden söylenir." },
    { m: 10, h: "Örüntüler", d: "Altı örüntü (8. slayt). Örüntü eşleştirme: sıra grupları konuşur, bir gönüllü tahtada sürükler (9. slayt)." },
    { m: 13, h: "Bugün ve gelecek", d: "Okul (11. slayt), sağlık ve ulaşım (12. slayt) karşılaştırmaları. Öğrencilerden bir alan daha seçip sözlü karşılaştırma yapmaları istenir." },
    { part: "2. ders" },
    { m: 10, h: "Toplum ve gelecek", d: "Olası olumlu ve olumsuz etkiler (14. slayt), önerme kurma (15. slayt), değerlendirme soruları (16. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 18, h: "Etkinlik", d: "Kart gruplama (3 tur), ardından kelime işlemcide \"Gelecekten bir haber\". Tahtalı sınıfta sınıfça, bilgisayarsız sınıfta çalışma kâğıdıyla." },
    { m: 7, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Bir teknolojinin geçmişten bugüne gelişimine dayanarak varsayımda bulunur. (a)",
      "Küçülme, hızlanma, akıllanma, bağlanma gibi örüntüleri listeler. (b)",
      "Bir alanda bugünkü durumu gelecekteki olası durumla karşılaştırır. (c)",
      "Olası bir gelişmenin toplum üzerindeki etkisine ilişkin önerme kurar. (ç)",
      "Olası bir gelişmenin yararlarını ve zararlarını tartarak değerlendirir. (d)"
    ]
  },
  teacherNotes: [
    "Gelecek tahminlerinde tek doğru cevap yoktur. Değerlendirmede tahminin doğruluğuna değil, bir kanıta (geçmişteki değişime) dayanıp dayanmadığına bakılır.",
    "Gruplamanın üçüncü turunda her kartın bir doğru cevabı vardır; ama aynı teknolojinin hem olumlu hem olumsuz etkisi olabileceği tartışmada vurgulanmalıdır.",
    "İşsizlik gibi etkiler konuşulurken ailelerinde işini kaybeden olabilecek öğrencilere duyarlı olun; örnekleri kişiselleştirmeyin.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Büyüklerin çocukken telefon duvara bağlıydı. Bugün cebimizde. Peki 20 yıl sonra telefon nerede olacak? Geçmişe bakarak geleceği tahmin edebilir miyiz?",

  // Slaytlar tools/deste ile çizildi (1600×900). Örüntü eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 2. HAFTA. Bilişim Teknolojilerinin Geleceği. Dünden bugüne gelişim · Geleceğin örüntüleri · Bugün ve gelecek · Toplum üzerindeki etkiler." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Telefon 40 yılda nasıl değişti? 20 yıl sonra nasıl olacak? Kablolu telefon. Evde, duvara bağlı. Akıllı telefon. Cebimizde, internete bağlı. 20 yıl sonra? Sence nasıl olacak? Geçmişe bakarak geleceği tahmin edebilir miyiz? Bugün bunu deneyeceğiz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Gelişim ve varsayım. Geçmişe bakıp geleceği tahmin etmek. Örüntüler. Teknoloji hep hangi yöne değişiyor? Karşılaştırma. Bugün ve gelecekte olası durumlar. Toplum. Olası etkiler, önermeler ve değerlendirme." },
    { img: "04-b1.png", alt: "1. Dünden Bugüne. Gelişime bakıp varsayımda bulunalım." },
    { img: "05-bilgisayar.png", alt: "GELİŞİM. Bilgisayarlar nasıl değişti? Oda büyüklüğünde. İlk bilgisayarlar bir odayı doldururdu. Masaüstü. Evlere ve okullara girdi. Dizüstü ve tablet. Çantada taşınır oldu. Saat ve gözlük. Üzerimizde taşıyoruz. Her adımda daha küçük, daha hızlı ve daha çok kişinin kullanabileceği hâle geldi.", b: "a" },
    { img: "06-varsayim.png", alt: "GELİŞİM. Varsayım nedir? Varsayım, geçmişte olan değişimlere bakarak gelecekte ne olabileceğine dair yaptığımız tahmindir. Kesin değildir, doğru da çıkabilir yanlış da. Kalıp: “Bilgisayarlar hep küçüldüğüne göre, gelecekte gözlüğe sığan bilgisayarlar yaygınlaşabilir.” İyi bir varsayım bir kanıta dayanır: “... olduğuna göre ... olabilir.”", b: "a" },
    { img: "07-b2.png", alt: "2. Geleceğin Örüntüleri. Teknoloji hep hangi yöne değişiyor?" },
    { img: "08-oruntuler.png", alt: "ÖRÜNTÜLER. Teknoloji hep bu yönlerde değişiyor. Küçülüyor. Odadan cebe, cepten bileğe. Hızlanıyor. Günler süren iş saniyede biter. Akıllanıyor. Cihazlar öğreniyor, tahmin ediyor. Bağlanıyor. Her şey internete bağlanıyor. Kendi kendine çalışıyor. Sürücüsüz araç, robot süpürge. Herkese ulaşıyor. Daha ucuz, daha çok kişi kullanıyor. Örüntü, tekrar eden bir değişimdir. Örüntüleri bilirsek geleceği daha iyi tahmin ederiz.", b: "b" },
    {eslestir: {ust: "ÖRÜNTÜLERİ EŞLEŞTİRELİM",text: "Her örneği **hangi örüntüye** uyduğuyla eşleştir.",pairs: [["Akıllı saat","Küçülüyor"],["Sürücüsüz araç","Kendi kendine çalışıyor"],["Akıllı buzdolabı","Bağlanıyor"],["Sesli asistan","Akıllanıyor"],["Saniyede inen film","Hızlanıyor"]]},h: "Örüntüleri eşleştirelim",b: "b"},
    { img: "10-b3.png", alt: "3. Bugün ve Gelecek. Olası durumları karşılaştıralım." },
    { img: "11-okul.png", alt: "KARŞILAŞTIRMA. Okul: bugün ve gelecekte. Bugün. Etkileşimli tahta ve kitap. Herkes aynı konuyu aynı hızda işler. Ödev kâğıtta ya da bilgisayarda. Müze gezisi için yolculuk. Gelecekte olabilir. Sanal gerçeklikle ders. Yapay zekâ herkese kendi hızında konu anlatır. Ödevini sesli anlatırsın. Sınıftan çıkmadan dünyayı gezersin. Gelecek kesin değildir. “Olabilir” deriz; çünkü bunlar varsayımdır.", b: "c" },
    { img: "12-saglik-ulasim.png", alt: "KARŞILAŞTIRMA. Sağlık ve ulaşım: bugün ve gelecekte. Sağlık. Bugün: Hastaneye gidip sıra bekleriz. Gelecekte: Akıllı saat hastalığı erkenden fark edebilir. Bugün: Doktor ameliyatı yapar. Gelecekte: Robotlar doktora daha çok yardım edebilir. Ulaşım. Bugün: Arabayı sürücü kullanır. Gelecekte: Araçlar kendi kendine gidebilir. Bugün: Kargo günler sonra gelir. Gelecekte: Uçan araçlar dakikalar içinde getirebilir.", b: "c" },
    { img: "13-b4.png", alt: "4. Toplum ve Gelecek. Olası etkiler, önermeler, değerlendirme." },
    { img: "14-etkiler.png", alt: "TOPLUM ÜZERİNDEKİ ETKİLER. Her yenilik toplumu iki yönden etkileyebilir. Olası olumlu etkiler. Hastalıklar erken fark edilir. Uzaktaki öğrenciler de iyi eğitim alır. Trafik kazaları azalır. Engelli bireyler daha kolay yaşar. Olası olumsuz etkiler. Bazı meslekler kaybolabilir. Kişisel veriler tehlikeye girebilir. İnsanlar daha az hareket edebilir. Teknolojiye ulaşamayanlar geride kalabilir.", b: "ç" },
    { img: "15-onerme.png", alt: "ÖNERME. Önerme nasıl kurulur? 1. Olası gelişme. “Gelecekte sürücüsüz araçlar yaygınlaşırsa...” 2. Topluma etkisi. “...şoförlük yapan kişiler işsiz kalabilir.” 3. Öneri. “Bu yüzden onlara yeni meslek kursları açılmalı.” Önerme: “Gelecekte ... olursa, toplumda ... olabilir. Bu yüzden ... .”", b: "ç" },
    { img: "16-degerlendir.png", alt: "DEĞERLENDİRME. Bir gelişmeyi değerlendirirken sor. Kime yarar? Kimin hayatını kolaylaştırır? Kime zarar verebilir? Kimin işini ya da verisini tehlikeye atar? Adil mi? Herkes ulaşabilir mi? Çevreye etkisi? Enerji ve atık ne olur? Yararları ve zararları tartıp karar veririz: Bu gelişme toplum için iyi mi, nelere dikkat edilmeli?", b: "d" },
    { img: "17-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Bilgisayarlar hiç değişmeyecek","Bilgisayarlar hep küçüldüğüne göre gelecekte daha da küçülebilir","Bilgisayarlar kesinlikle yok olacak","Bilgisayarlar yeniden oda büyüklüğünde olacak"],ok: 1,why: "İyi bir varsayım geçmişteki değişime dayanır: Bilgisayarlar odadan cebe hep küçüldü, öyleyse küçülmeye devam edebilir."},h: "Hangisi geçmişteki gelişime dayanan bir varsayımdır?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Kendi kendine çalışıyor","Küçülüyor","Bağlanıyor","Ucuzluyor"],ok: 2,why: "Lamba, buzdolabı ve saat internete bağlanıp birbiriyle haberleşiyor. Bu, \"bağlanıyor\" örüntüsüdür."},h: "Lamba, buzdolabı ve saatin internete bağlanması hangi örüntüye örnektir?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Bugün de gelecekte de ders hep aynı hızda işlenir","Bugün yapay zekâ ders anlatır, gelecekte öğretmen anlatacak","Bugün herkes aynı hızda işler, gelecekte herkes kendi hızında öğrenebilir","Gelecekte okul olmayacak"],ok: 2,why: "Karşılaştırmada bugünkü durumu gelecekteki olası durumla yan yana koyarız. Gelecek için \"olabilir\" deriz."},h: "Hangisi okul için doğru bir bugün-gelecek karşılaştırmasıdır?",b: "c"},
    {soru: {ust: "SORU 4 / 4",opts: ["Robotlar güzeldir.","Gelecekte robotlar fabrikada çalışırsa bazı işçiler işsiz kalabilir; bu yüzden yeni meslekler öğretilmeli.","Robotları sevmiyorum.","Robotlar çok pahalıdır."],ok: 1,why: "Önermede olası gelişme, toplum üzerindeki etkisi ve bir öneri birlikte bulunur."},h: "Hangisi toplum üzerindeki etkiye ilişkin bir önermedir?",b: "ç"},
    { img: "22-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Teknolojinin gelişimine bakarak bir varsayımda bulunabilirim. Küçülme, akıllanma, bağlanma gibi örüntüleri sayabilirim. Bir alanda bugünü ve olası geleceği karşılaştırabilirim. Bir gelişmenin topluma etkisi için önerme kurup değerlendirebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Varsayım</mark>, geçmişteki değişimlere bakarak gelecekte ne olabileceğine dair yaptığımız tahmindir: \"... olduğuna göre ... olabilir.\"", b: "a" },
    { t: "Teknolojinin <mark>örüntüleri</mark>: küçülüyor, hızlanıyor, akıllanıyor, bağlanıyor, kendi kendine çalışıyor, herkese ulaşıyor.", b: "b" },
    { t: "Karşılaştırmada <mark>bugünkü durumu</mark> gelecekteki <mark>olası durumla</mark> yan yana koyarız. Gelecek için \"olabilir\" deriz.", b: "c" },
    { t: "<mark>Önerme</mark>: \"Gelecekte ... olursa, toplumda ... olabilir. Bu yüzden ... .\"", b: "ç" },
    { t: "Bir gelişmeyi <mark>değerlendirirken</mark> sorarız: Kime yarar? Kime zarar verebilir? Adil mi? Çevreye etkisi ne?", b: "d" }
  ],
  defterSayfa: [
    { h: "Dünden bugüne: varsayım" },
    { p: "Bilgisayarlar oda büyüklüğünden masaüstüne, oradan dizüstüne ve akıllı saate kadar küçüldü. Her adımda daha hızlı ve daha çok kişinin kullanabileceği hâle geldi." },
    { p: "<b>Varsayım</b>, geçmişteki değişimlere bakarak gelecekte ne olabileceğine dair yaptığımız tahmindir. Kesin değildir. İyi bir varsayım bir kanıta dayanır: <b>\"... olduğuna göre ... olabilir.\"</b>" },
    { h: "Geleceğin örüntüleri" },
    { dl: [
      ["Küçülüyor", "Odadan cebe, cepten bileğe (akıllı saat)"],
      ["Hızlanıyor", "Günler süren iş saniyede biter"],
      ["Akıllanıyor", "Cihazlar öğreniyor, tahmin ediyor (sesli asistan)"],
      ["Bağlanıyor", "Her şey internete bağlanıyor (akıllı buzdolabı)"],
      ["Kendi kendine çalışıyor", "Sürücüsüz araç, robot süpürge"],
      ["Herkese ulaşıyor", "Daha ucuz, daha çok kişi kullanıyor"]
    ] },
    { h: "Bugün ve gelecek" },
    { tablo: { bas: ["Alan", "Bugün", "Gelecekte olabilir"], satir: [
      ["Okul", "Herkes aynı konuyu aynı hızda işler", "Yapay zekâ herkese kendi hızında anlatır"],
      ["Sağlık", "Hastaneye gidip sıra bekleriz", "Akıllı saat hastalığı erkenden fark eder"],
      ["Ulaşım", "Arabayı sürücü kullanır", "Araçlar kendi kendine gider"]
    ] } },
    { h: "Toplum ve gelecek" },
    { cols: [
      [
        { alt: "Olası olumlu etkiler" },
        { ul: ["Hastalıklar erken fark edilir", "Uzaktaki öğrenciler de iyi eğitim alır", "Trafik kazaları azalır"] }
      ],
      [
        { alt: "Olası olumsuz etkiler" },
        { ul: ["Bazı meslekler kaybolabilir", "Kişisel veriler tehlikeye girebilir", "Teknolojiye ulaşamayanlar geride kalabilir"] }
      ]
    ] },
    { p: "<b>Önerme:</b> \"Gelecekte ... olursa, toplumda ... olabilir. Bu yüzden ... .\"" },
    { p: "<b>Değerlendirirken sor:</b> Kime yarar? Kime zarar verebilir? Adil mi? Çevreye etkisi ne?" }
  ]
});
