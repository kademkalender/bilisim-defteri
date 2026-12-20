/* 6. Sınıf · Tema 5 · BTY.6.5.1 Yapay zekâ girdileri hakkında bilgi toplayabilme
   Süreç bileşenleri: a) bilgiye ulaşmak için kullanacağı araçları belirler  b) araçları kullanarak bilgileri bulur
   c) ulaşılan bilgileri doğrular  ç) ulaşılan bilgileri kaydeder
   1. ders: girdi kavramı, girdi türleri, iyi girdi, doğru bilgi / yanlış bilgi / kişisel görüş (tüm sınıfla, parmak kaldırarak).
   2. ders: dört adımda bilgi toplama; "Doğru mu, yanlış mı? Kanıtla!" yarışması: öğretmen bir iddiayı tahtada gösterir,
   3-4 kişilik gruplar (rol yok, grup başına iki bilgisayar) iki iddiayı gerçek bir arama motorunda araştırır, iki kaynakla kanıtlar ve sitedeki tabloya kaydeder.
   Hiçbir araç üyelik istemez. */
BD.lesson({
  id: "6-5-1-yapay-zeka-girdileri",
  grade: "6", theme: 5, week: 14,
  title: "Yapay Zekâ Girdileri",
  outcome: "BTY.6.5.1",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  // Etkinlik: yarışmanın kayıt tablosu. Arama gerçek bir arama motorunda (tarayıcının başka sekmesinde) yapılır, kanıtlar buraya yazılır.
  uygulama: { tur: "tablo", dosya: "dogru-mu-yanlis-mi.ods", sutun: 5, satir: 4,
    aciklama: "Doğru mu, yanlış mı? Kanıtla! Grubunuzla iki iddiayı gerçek bir arama motorunda araştırın. Her iddia için kararınızı ve iki kaynağınızı bu tabloya yazın. Arama için tarayıcıda yeni bir sekme açın.",
    not: "2. satır öğretmenin tahtada çözdüğü örnektir. Siz 3. ve 4. satırları doldurun.",
    veri: { A1: "İddia", B1: "Doğru mu, yanlış mı?", C1: "Kaynak 1", D1: "Kaynak 2", E1: "İki kaynak aynı şeyi söylüyor mu?",
      A2: "Telefonun yüz tanıma özelliği, yüzünü tanımak için mikrofonu kullanır.", B2: "Yanlış: yüzü kamerayla tanır", C2: "Bir e-ansiklopedi", D2: "Resmî bir bilim sitesi", E2: "Evet",
      A3: "Akıllı saatler attığın adımları kamerayla sayar.", A4: "Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle eğitilir." },
    gorevler: [
      { metin: "1. iddiayı araştırın: \"Akıllı saatler attığın adımları kamerayla sayar.\" Kararınızı B3'e, iki kaynağın adını C3 ve D3'e, kaynaklar aynı şeyi söylüyor mu E3'e yazın.", ipucu: "İddiayı olduğu gibi yazmayın, soruya çevirin. Örnek arama: akıllı saat adımları nasıl sayar. Sponsorlu sonuçları atlayın. Kimin yazdığı belli olan iki farklı site açın. Yanlışsa doğrusunu da yazın: saat neyle sayıyor?", sart: { tip: "dolu", alan: "B3:E3" }, cozum: [{ yaz: { B3: "Yanlış: hareket sensörüyle sayar", C3: "Bir e-ansiklopedi", D3: "Bir teknoloji sitesi", E3: "Evet" } }] },
      { metin: "2. iddiayı araştırın: \"Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle eğitilir.\" Kararınızı B4'e, iki kaynağın adını C4 ve D4'e, kaynaklar aynı şeyi söylüyor mu E4'e yazın.", ipucu: "İddiayı olduğu gibi yazmayın, soruya çevirin. Örnek arama: çeviri uygulaması nasıl öğrenir. İki farklı site açın; ikisi de aynı şeyi söylüyor mu, karşılaştırın.", sart: { tip: "dolu", alan: "B4:E4" }, cozum: [{ yaz: { B4: "Doğru", C4: "Bir e-ansiklopedi", D4: "Bir üniversite sitesi", E4: "Evet" } }] }
    ] },

  activities: {
    lab: {
      title: "Doğru mu, yanlış mı? Kanıtla!", b: ["a", "b", "c", "ç"],
      goal: "Grubunuzla iki iddiayı gerçek bir arama motorunda araştırın. İddia doğru mu, yanlış mı? İki güvenilir kaynakla kanıtlayın ve tabloya kaydedin.",
      needs: ["3-4 kişilik gruba iki internete bağlı bilgisayar", "Tarayıcı (Firefox ya da Chrome)", "Üyelik gerekmez"],
      steps: [
        "Bir bilgisayarda Etkinlik bölümündeki tabloyu açık tutun.",
        { t: "İki bilgisayarda da tarayıcıda yeni bir sekme açın ve bir arama motoruna gidin.", pardus: "Firefox'ta Ctrl+T ile yeni sekme açın. Adres çubuğuna bir arama motorunun adresini yazın.", windows: "Chrome'da ya da Edge'de Ctrl+T ile yeni sekme açın. Adres çubuğuna bir arama motorunun adresini yazın." },
        "İddiayı olduğu gibi yazmayın, soruya çevirip arayın. Örnek: \"akıllı saat adımları nasıl sayar\".",
        "Sponsorlu sonuçları atlayın. İki bilgisayarda iki farklı site açın: kimin yazdığı belli olsun.",
        "İki ekranı yan yana koyun: iki site aynı şeyi söylüyor mu? İddia doğru mu, yanlış mı? Grupça karar verin.",
        "Kararınızı ve iki sitenin adını tabloya yazın. İddia yanlışsa doğrusunu da yazın.",
        "Süre bitince öğretmen sorar: grubunuz kararını ve kaynaklarını söyler."
      ]
    },
    tahta: {
      title: "Doğru mu, yanlış mı? Sınıfça kanıtlıyoruz", b: ["a", "b", "c", "ç"],
      goal: "Sınıfça iki iddiayı araştır, iki kaynakla kanıtla ve tabloya yaz.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "İnternet bağlantısı"],
      steps: [
        "Öğretmen tahtada Etkinlik bölümündeki tabloyu ve yeni bir sekmede arama motorunu açar.",
        "Öğretmen iddiayı okur. Sınıf tahmin eder: doğru mu, yanlış mı? Parmak kaldırarak oylanır.",
        "Bir öğrenci iddiayı soruya çevirir (\"… nasıl çalışır?\"), öğretmen arama kutusuna yazar. Sınıf açılacak sonucu seçer ve nedenini söyler.",
        "İkinci bir site açılır. Sınıf karşılaştırır: iki site aynı şeyi söylüyor mu?",
        "Öğretmen kararı ve iki kaynağı tabloya yazar. Tahmin doğru çıktı mı, konuşulur."
      ]
    },
    kagit: {
      title: "Yapay zekâ girdileri çalışma kâğıdı", b: ["a", "c", "ç"],
      goal: "Girdi türlerini ayırt et, bilgileri sınıflandır ve bir iddiayı kanıtlama planı yaz.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem"],
      steps: [
        "Birinci bölümde her örneğin girdi türünü yaz.",
        "İkinci bölümde her cümlenin doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü olduğunu yaz.",
        "Üçüncü bölümde iddiayı nasıl kanıtlayacağını planla: hangi araç, ne arayacaksın, nasıl doğrulayacaksın?"
      ],
      sheet: [
        { h: "1. Hangi girdi türü? (metin, görsel, ses, sayısal veri, sensör verisi)", type: "table", head: ["Örnek", "Girdi türü"], rows: [["Çeviri uygulamasına bir cümle yazmak", ""], ["Telefonun kilidini yüzünle açmak", ""], ["Sesli asistana \"Yarın hava nasıl?\" demek", ""], ["Akıllı saatin attığın adımları sayması", ""], ["Son 10 yılın yağış miktarları", ""]] },
        { h: "2. Doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü?", type: "table", head: ["Cümle", "Türü"], rows: [["Kaktüsler çöl iklimine uyum sağlar.", ""], ["Mantarlar bir bitki türüdür.", ""], ["En güzel mevsim ilkbahardır.", ""], ["Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar.", ""], ["Örümcekler birer böcektir.", ""], ["Ayçiçeği en sevdiğim çiçektir.", ""]] },
        { h: "3. Bu iddiayı nasıl kanıtlarım? \"Akıllı saatler attığın adımları kamerayla sayar.\"", type: "table", head: ["Soru", "Cevabım"], rows: [["Bilgiyi hangi araçla arayacağım?", ""], ["Arama kutusuna ne yazacağım?", ""], ["Bilgiyi nasıl doğrulayacağım?", ""], ["Bulduklarımı nasıl kaydedeceğim?", ""]] }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Telefon yüzünü nereden tanıyor?\" (2. slayt): 2-3 öğrenci parmak kaldırarak cevaplar. Hedefler (3. slayt)." },
    { m: 12, h: "Girdi nedir?", d: "Yapay zekâ ve girdi (5. slayt), girdi, öğrenme, model, çıktı (6. slayt). Video: yapay zekâ neyle öğrenir? (7. slayt, 71 sn, sesli). Beş girdi türü ve örnekleri (8. slayt). Kontrol: \"Hangi girdi türü?\" (9. slayt): öğretmen A-E durumlarını sırayla okur, öğrenciler parmakla 1-5 gösterir, öğretmen doğru cevabı söyler (A 3 ses, B 4 sayısal veri, C 1 metin, D 5 sensör verisi, E 2 görsel)." },
    { m: 10, h: "İyi girdi", d: "100 resim ile 500.000 doğru etiketli resim (11. slayt). Kardeşin senin hesabından hep çocuk şarkısı dinlerse müzik uygulaması sana ne önerir, neden? Tek soru tüm sınıfla, parmak kaldırarak (12. slayt). Beklenen: çocuk şarkıları; girdi (dinlenenler) senin zevkini göstermiyor, girdi yanlışsa öneri de yanlış olur. Çöp girerse çöp çıkar (13. slayt)." },
    { m: 10, h: "Girdi avcıları", d: "Doğru bilgi, yanlış bilgi, kişisel görüş (15. slayt). Altı cümle: öğrenciler parmakla 1-2-3 gösterir, birkaç öğrenci gerekçesini söyler, öğretmen doğru cevabı söyler (16. slayt). Cevaplar öğretmende: A ve D doğru bilgi; B yanlış (mantarlar bitki değil, ayrı bir canlı grubu), E yanlış (örümceklerin 8, böceklerin 6 bacağı var); C ve F kişisel görüş. Yapay zekâya girdi olarak yalnızca doğru bilgiler verilir." },
    { m: 3, h: "Kapanış", d: "\"Yapay zekâya hangi girdileri vermeliyiz?\" sorusuyla özet." },
    { part: "2. ders" },
    { m: 4, h: "Dört adım", d: "Aracı belirle, bul, doğrula, kaydet (18. slayt). Araçlar (19. slayt), doğrulama (20. slayt)." },
    { m: 6, h: "Öğretmen gösterir", d: "Yarışma kuralları (21. slayt). Öğretmen tahtada \"Telefonun yüz tanıma özelliği, yüzünü tanımak için mikrofonu kullanır.\" iddiasını araştırır ve sesli düşünür: iddiayı olduğu gibi yazmaz, soruya çevirir (\"yüz tanıma nasıl çalışır\"); ilk sonuç reklam mı, bu siteyi kim yazmış, ikinci kaynak ne diyor? Kararı ve iki kaynağı tablonun 2. satırına yazar (22. slayt). Sık hatalar: ilk sonuca güvenmek, reklamı kaynak sanmak, tek kaynakla yetinmek." },
    { m: 2, h: "Gruplar", d: "Sınıf 3-4 kişilik gruplara ayrılır, her gruba iki bilgisayar. Rol yok: herkes arar, herkes karar verir." },
    { m: 8, h: "1. iddia", d: "\"Akıllı saatler attığın adımları kamerayla sayar.\" (23. slayt). 6 dakika araştırma ve kayıt, 2 dakika sınıfça açıklama: birkaç grup kararını ve kaynaklarını söyler, iki grubun sitesi tahtaya yansıtılıp karşılaştırılır. Cevap: yanlış; akıllı saat adımları hareket sensörüyle (ivmeölçer) sayar." },
    { m: 8, h: "2. iddia", d: "\"Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle eğitilir.\" (24. slayt). Aynı akış. Cevap: doğru; çeviri uygulamaları iki dilde yazılmış çok sayıda metinle eğitilir. Puan: doğru karar 1, iki kaynak aynı şeyi söylüyorsa +1, kaynağın kimin olduğunu söyleyebilirse +1. Hız puanı yok." },
    { m: 2, h: "Puanlar", d: "Puanlar söylenir. Kapanış sorusu: \"İki kaynak bize tek kaynağın söyleyemeyeceği neyi söyledi?\"" },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır." },
    { m: 3, h: "Öz değerlendirme", d: "Öz değerlendirme slaytıyla kapanış. Deftere yaz bölümü evde ya da sonraki dersin başında." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Yapay zekâ girdileri hakkında bilgi aramak için arama motoru, e-ansiklopedi ve resmî siteler gibi uygun araçları belirler. (a)",
      "Seçtiği araçla bir yapay zekâ uygulamasının girdileri hakkındaki bir iddiayla ilgili bilgiyi bulur. (b)",
      "Bulduğu bilgiyi ikinci bir güvenilir kaynakla karşılaştırarak doğrular. (c)",
      "Bulduğu bilgileri tabloya düzenli biçimde kaydeder. (ç)"
    ]
  },
  teacherNotes: [
    "Laboratuvarda güvenli arama (SafeSearch) ayarının açık olduğunu kontrol edin.",
    "Öğrenciler yapay zekâ sohbet aracı kullanmaz; çoğu üyelik ister. Sohbet aracının cevabının da doğrulanması gerektiği yalnızca konuşulur.",
    "Tablo tarayıcıda o bilgisayara kaydedilir. Her grup tabloyu bir bilgisayarda açık tutar, diğer bilgisayarda ikinci kaynağı açar.",
    "Yarışmada hız puanı vermeyin: hız, ilk sonucu ya da reklamı alıp geçmeyi ödüllendirir. \"İki kaynak aynı şeyi söylüyor mu?\" sorusuna Hayır diyen gruplarla iki kaynağın neden farklı olabileceğini konuşun: tarih, yazar, konunun farklı yanı.",
    "7. slayttaki video (71 sn) seslidir: akıllı tahtanın hoparlörünü önceden açın. Video, tanım ve akış slaytlarında anlatılanları kedi örneğiyle toplar; sonra \"Videoda girdi neydi, çıktı neydi?\" diye sorun.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Telefon yüzünü tanıyıp kilidi açıyor, sesli asistan sorunu anlıyor. Yapay zekâ bunları neyle öğrendi?",

  // Slaytlar tools/deste ile çizildi (1600×900). 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 14. HAFTA. Yapay Zekâ Girdileri. Yapay zekâ neyle öğrenir? · Girdiler hakkında bilgi toplama." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Telefon yüzünü nereden tanıyor? Kilitli telefon. Ekrana bakarsın. Kamera yüzünü görür. Yüzünü fotoğraflar. Kilit açılır. Seni tanıdı. Telefon seni tanıyabilmek için önce bir şeyler öğrenmiş olmalı. Neyle öğrendi?" },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Girdi nedir? Yapay zekâ neyle öğrenir? İyi girdi. Doğru bilgi, yanlış bilgi, kişisel görüş. Bilgi toplama. Aracı belirle, bul, doğrula, kaydet." },
    { img: "04-b1.png", alt: "1. Yapay Zekâ Neyle Öğrenir? Girdi, öğrenme, model, çıktı." },
    { img: "05-tanim.png", alt: "KAVRAMLAR. Yapay zekâ ve girdi. Yapay zekâ: bilgisayarların görüntü tanıma, çeviri yapma, öneri sunma gibi normalde insan zekâsı gerektiren işleri yapmasını sağlayan teknolojidir. Girdi: yapay zekâya öğrenmesi ya da işlemesi için verilen metin, görsel, ses, sayı gibi her türlü veridir." },
    { img: "06-ogrenme.png", alt: "ÖĞRENME. Yapay zekâ nasıl öğrenir? 1. Girdi. Örnekler verilir. 2. Öğrenme. Örneklerdeki benzerlikler bulunur. 3. Model. Öğrendikleriyle bir model oluşur. 4. Çıktı. Yeni bir durumda sonuç üretir. Bir bebek çevresini görüp dinleyerek öğrenir. Yapay zekâ da verilen girdilerle öğrenir." },
    {video: "yz-nasil-ogrenir.mp4",webm: "yz-nasil-ogrenir.webm",poster: "video-kapak.jpg",alt: "Video: Yapay zekâ neyle öğrenir? (71 saniye, sesli ve altyazılı). Telefon yüzü tanıyıp kilidi açıyor: bunu ona kim öğretti? Kimse kural yazmadı, yapay zekâ örneklerden öğrenir. Küçük bir çocuk kediyi defalarca görür ve her seferinde bu bir kedi diye duyar; sonra hiç görmediği bir kediyi de tanır. Yapay zekâya verilen örneklere girdi denir: altında kedi ya da köpek yazan binlerce fotoğraf. Yapay zekâ kulak, bıyık, kuyruk gibi ortak özellikleri bulur; buna öğrenme denir. Öğrendiklerini bir modelde toplar. Yeni bir fotoğraf gösterilince model bu bir kedi der; bu cevaba çıktı denir. Girdi, öğrenme, model, çıktı: yapay zekâ aldığı girdi kadar iyi öğrenir. Telefon da yüzünü kurulumda farklı açılardan gösterilen fotoğraflarla öğrendi; onlar telefonun girdisiydi."},
    { img: "08-turler.png", alt: "GİRDİ TÜRLERİ. Yapay zekâya hangi girdiler verilir? Metin. Sohbet robotuna yazılan soru. Görsel. Yüz tanımaya verilen fotoğraf. Ses. Sesli asistana söylenen komut. Sayısal veri. Hava sıcaklığı ölçümleri. Sensör verisi. Akıllı saatin hareket sensörü." },
    { img: "09-hangi-tur.png", alt: "SÖZ SENDE. Hangi girdi türü? A. Sesli asistana “Yarın hava nasıl?” demek. B. Son 10 yılın yağış miktarları. C. Çeviri uygulamasına bir cümle yazmak. D. Akıllı saatin attığın adımları sayması. E. Telefonun kilidini yüzünle açmak. Girdi türleri: 1 metin, 2 görsel, 3 ses, 4 sayısal veri, 5 sensör verisi." },
    { img: "10-b2.png", alt: "2. İyi Girdi. Çok veri yetmez, doğru veri gerekir." },
    { img: "11-miktar.png", alt: "VERİ MİKTARI. Bitkileri tanıyan bir yapay zekâ. 100 bitki resmi. Az sayıda örnek. Bitkileri sık sık karıştırır. 500.000 doğru etiketli resim. Çok sayıda ve çeşitli örnek. Bitkileri daha doğru tanır. Peki resimler çok ama etiketleri yanlışsa ne olur?" },
    { img: "12-oneri.png", alt: "SÖZ SENDE. Senin hesabın, kardeşinin şarkıları. Küçük kardeşin bir hafta boyunca senin hesabından hep çocuk şarkıları dinledi. Müzik uygulaması, sana şarkı önermek için dinlenenleri girdi olarak kullanır. Uygulama şimdi sana hangi şarkıları önerir? Neden? Tablette bu hafta dinlenenler: dört çocuk şarkısı." },
    { img: "13-cop.png", alt: "ÇÖP GİRERSE ÇÖP ÇIKAR. Girdi nasılsa sonuç da öyle olur. Hatalı girdi. Yanlış etiket. Eski bilgi. Konuyla ilgisiz veri. Sonuç: yanlış cevap. İyi girdi. Doğru etiket. Güncel bilgi. Çeşitli ve güvenilir kaynaklar. Sonuç: doğru cevap. Çok veri vermek tek başına yetmez. Veriler doğru, güncel ve konuya uygun olmalı." },
    { img: "14-b3.png", alt: "3. Girdi Avcıları. Doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü?" },
    { img: "15-bilgi-turleri.png", alt: "HER BİLGİ İYİ BİR GİRDİ MİDİR? Üç tür ifade. Doğru bilgi. Güvenilir kaynaklarda yer alır, kanıtlanabilir. Yanlış bilgi. Bilimsel olarak hatalı ya da yanıltıcıdır. Kişisel görüş. Bir kişinin beğenisine ve düşüncesine dayanır. Bitkileri tanıyan bir yapay zekâya girdi olarak yalnızca doğru bilgileri vermeliyiz." },
    { img: "16-avcilar.png", alt: "GİRDİ AVCILARI. Bu cümle hangisi? 1 doğru bilgi, 2 yanlış bilgi, 3 kişisel görüş. A. Kaktüsler çöl iklimine uyum sağlar. B. Mantarlar bir bitki türüdür. C. En güzel mevsim ilkbahardır. D. Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar. E. Örümcekler birer böcektir. F. Ayçiçeği en sevdiğim çiçektir." },
    { img: "17-b4.png", alt: "4. Girdiler Hakkında Bilgi Toplama. Aracı belirle, bul, doğrula, kaydet." },
    { img: "18-adimlar.png", alt: "BİLGİ TOPLAMA. Dört adımda bilgi toplarız. 1. Aracı belirle. Bilgiyi nerede arayacağım? 2. Bilgiyi bul. Seçtiğim araçla ararım. 3. Doğrula. İkinci bir güvenilir kaynakla karşılaştırırım. 4. Kaydet. Bulduklarımı düzenli bir şekilde kaydederim." },
    { img: "19-araclar.png", alt: "1. ARACI BELİRLE. Bilgiyi nerede arayabiliriz? Arama motoru. Anahtar kelimelerle sayfaları buluruz. E-ansiklopedi. Kavramların anlamını ve temel bilgileri öğreniriz. Resmî web siteleri. Kurumların kendi sitelerinde güvenilir bilgi. Yapay zekâ sohbet aracı. Hızlı cevap verir ama cevabı mutlaka doğrularız.", b: "a" },
    { img: "20-dogrula.png", alt: "3. DOĞRULA. Bilgiyi nasıl doğrularız? Kim yazmış? Bir kurum ya da uzman mı, adı belli mi? Ne zaman yazılmış? Bilgi güncel mi? Başka kaynak ne diyor? Aynı bilgiyi ikinci bir güvenilir kaynakta ararız. Reklamlar ve “sponsorlu” diye işaretli sonuçlar kaynak değildir.", b: "c" },
    { img: "21-yarisma.png", alt: "GRUP YARIŞMASI. Doğru mu, yanlış mı? Kanıtla! Grubunuzla. 3-4 kişi, iki bilgisayar. Soruyu arayın. İddiayı değil, soruyu yazın: … nasıl çalışır? Karşılaştırın. İki farklı site aynı şeyi söylüyor mu? Kaydedin. Kararınızı ve iki sitenin adını yazın. Puan: doğru karar 1 · iki kaynak aynı şeyi söylüyor 1 · sitenin kimin olduğunu söyleyebilmek 1. Hız puanı yok.", b: "ç" },
    { img: "22-ornek-iddia.png", alt: "ÖNCE BEN GÖSTEREYİM. Örnek iddia. İddia: Telefonun yüz tanıma özelliği, yüzünü tanımak için mikrofonu kullanır. Doğru mu, yanlış mı? Kanıtla: 1. Soruyu arayın: iddiayı olduğu gibi yazmayın, soruya çevirin (… nasıl çalışır?). 2. İki site açın: iki bilgisayarda iki farklı site. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararınızı ve iki sitenin adını yazın.", b: "b" },
    { img: "23-iddia-1.png", alt: "GRUP YARIŞMASI · 1. İDDİA. Doğru mu, yanlış mı? İddia: Akıllı saatler attığın adımları kamerayla sayar. Kanıtla: 1. Soruyu arayın: iddiayı olduğu gibi yazmayın, soruya çevirin (… nasıl çalışır?). 2. İki site açın: iki bilgisayarda iki farklı site. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararınızı ve iki sitenin adını yazın.", b: "c" },
    { img: "24-iddia-2.png", alt: "GRUP YARIŞMASI · 2. İDDİA. Doğru mu, yanlış mı? İddia: Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle eğitilir. Kanıtla: 1. Soruyu arayın: iddiayı olduğu gibi yazmayın, soruya çevirin (… nasıl çalışır?). 2. İki site açın: iki bilgisayarda iki farklı site. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararınızı ve iki sitenin adını yazın.", b: "c" },
    { img: "25-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Görsel","Ses","Sensör verisi","Sayısal veri"],ok: 1,why: "Sesli asistana konuşarak soru sorarız. Mikrofonun kaydettiği ses, yapay zekânın girdisidir."},h: "Sesli asistana \"Yarın hava nasıl?\" diye sorduğunda yapay zekâya hangi tür girdi verirsin?"},
    {soru: {ust: "SORU 2 / 4",opts: ["Fotoğraf çok olduğu için kedileri doğru tanır","Etiketler önemsiz olduğu için hiçbir şey değişmez","Kedi ile köpeği karıştırabilir, çünkü girdi hatalıdır","Yalnızca köpekleri tanımayı öğrenir"],ok: 2,why: "Çok veri tek başına yetmez. Etiketler yanlışsa yapay zekâ da yanlış öğrenir: çöp girerse çöp çıkar."},h: "Bir yapay zekâya 1000 kedi fotoğrafı veriliyor ama yarısının altında \"köpek\" yazıyor. Ne olur?"},
    {soru: {ust: "SORU 3 / 4",opts: ["Bitkiler güneş ışığına ihtiyaç duyar.","Kaktüsler çöl iklimine uyum sağlar.","Mantarlar bir bitki türü değildir.","Lale dünyanın en güzel çiçeğidir."],ok: 3,why: "\"En güzel\" bir beğenidir, kişiden kişiye değişir. Diğer üçü güvenilir kaynaklarda yer alan doğru bilgilerdir."},h: "Hangisi kişisel görüştür?"},
    {soru: {ust: "SORU 4 / 4",opts: ["Aynı bilgiyi ikinci bir güvenilir kaynakta ararım","İlk çıkan sonuca güvenirim","Reklamdaki bilgiyi kullanırım","Bir arkadaşıma sorar, o ne derse kabul ederim"],ok: 0,why: "Bilgiyi doğrulamak için ikinci bir güvenilir kaynakla karşılaştırırız. Bilgiler uyuşmuyorsa üçüncü bir kaynağa bakarız."},h: "Yapay zekâ girdileri hakkında bir sitede bilgi buldun. Bu bilgiyi nasıl doğrularsın?",b: "c"},
    { img: "30-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Yapay zekânın girdilerle öğrendiğini açıklayabilirim. Metin, görsel, ses, sayısal veri ve sensör verisine örnek verebilirim. Doğru bilgiyi, yanlış bilgiyi ve kişisel görüşü ayırt edebilirim. Yapay zekâ girdileri hakkında bilgi aramak için uygun aracı seçebilirim. Bulduğum bilgiyi ikinci bir kaynakla doğrulayıp düzenli bir şekilde kaydedebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Girdi</mark>: yapay zekâya öğrenmesi ya da işlemesi için verilen her türlü veri. Türleri: <mark>metin</mark>, <mark>görsel</mark>, <mark>ses</mark>, <mark>sayısal veri</mark>, <mark>sensör verisi</mark>.", b: "b" },
    { t: "Yapay zekâ <mark>girdi → öğrenme → model → çıktı</mark> sırasıyla çalışır. <mark>Çöp girerse çöp çıkar</mark>: girdi doğru, güncel ve konuya uygun olmalı.", b: "c" },
    { t: "Yapay zekâya girdi olarak <mark>doğru bilgi</mark> veririz; <mark>yanlış bilgi</mark> ve <mark>kişisel görüş</mark> vermeyiz.", b: "c" },
    { t: "Bilgi toplama: <mark>aracı belirle</mark>, <mark>bul</mark>, <mark>doğrula</mark> (ikinci kaynak), <mark>kaydet</mark> (tablo).", b: "a" },
    { t: "Bulduklarımızı <mark>düzenli bir şekilde kaydederiz</mark>, örneğin bir tabloya: uygulama, girdi türü, örnek girdi, iki kaynak, <mark>bilgiler uyuşuyor mu?</mark>", b: "ç" }
  ],
  defterSayfa: [
    { h: "Yapay zekâ ve girdi" },
    { p: "Yapay zekâ, bilgisayarların görüntü tanıma, çeviri yapma, öneri sunma gibi normalde insan zekâsı gerektiren işleri yapmasını sağlayan teknolojidir. Girdi, yapay zekâya öğrenmesi ya da işlemesi için verilen her türlü veridir." },
    { p: "Yapay zekâ şu sırayla çalışır: girdi → öğrenme → model → çıktı." },
    { tablo: { bas: ["Girdi türü", "Örnek"], satir: [
      ["Metin", "Sohbet robotuna yazılan soru"],
      ["Görsel", "Yüz tanımaya verilen fotoğraf"],
      ["Ses", "Sesli asistana söylenen komut"],
      ["Sayısal veri", "Hava sıcaklığı ölçümleri"],
      ["Sensör verisi", "Akıllı saatin hareket sensörü"]
    ] } },
    { h: "İyi girdi" },
    { p: "Çok veri vermek tek başına yetmez. Veriler doğru etiketlenmiş, güncel ve konuya uygun olmalıdır. Çöp girerse çöp çıkar: hatalı girdi yanlış sonuç verir." },
    { cols: [
      [{ alt: "Doğru bilgi" }, { ul: ["Güvenilir kaynaklarda yer alır", "Kaktüsler çöl iklimine uyum sağlar."] }],
      [{ alt: "Yanlış bilgi" }, { ul: ["Bilimsel olarak hatalıdır", "Mantarlar bir bitki türüdür. (Yanlış)"] }],
      [{ alt: "Kişisel görüş" }, { ul: ["Beğeniye dayanır", "En güzel mevsim ilkbahardır."] }]
    ] },
    { h: "Bilgi toplama adımları" },
    { ul: ["1. Aracı belirle: arama motoru, e-ansiklopedi, resmî web siteleri.", "2. Bilgiyi bul: seçtiğin araçla ara.", "3. Doğrula: kim yazmış, ne zaman yazılmış, ikinci bir kaynak ne diyor?", "4. Kaydet: bulduklarını düzenli bir şekilde kaydet; örneğin bir tabloya."] }
  ]
});
