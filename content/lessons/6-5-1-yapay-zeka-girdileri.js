/* 6. Sınıf · Tema 5 · BTY.6.5.1 Yapay zekâ girdileri hakkında bilgi toplayabilme
   Süreç bileşenleri: a) bilgiye ulaşmak için kullanacağı araçları belirler  b) araçları kullanarak bilgileri bulur
   c) ulaşılan bilgileri doğrular  ç) ulaşılan bilgileri kaydeder
   1. ders: girdi kavramı, girdi türleri, iyi girdi, doğru bilgi / yanlış bilgi / kişisel görüş (tüm sınıfla, parmak kaldırarak).
   2. ders: dört adımda bilgi toplama; öğretmen çeviri uygulamasıyla gösterir, sesli asistan sınıfça yapılır,
   ikililer kendi seçtikleri uygulamanın girdilerini gerçek bir arama motorunda arar, iki kaynakla doğrular ve sitedeki tabloya kaydeder.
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

  // Etkinlik: araştırma tablosu. Arama gerçek bir arama motorunda (tarayıcının başka sekmesinde) yapılır, bulunanlar buraya yazılır.
  uygulama: { tur: "tablo", dosya: "yapay-zeka-girdileri.ods", sutun: 6, satir: 6,
    aciklama: "Bir yapay zekâ uygulaması seçin, girdilerini gerçek bir arama motorunda araştırın, iki kaynakla doğrulayın ve bu tabloya kaydedin. Arama için tarayıcıda yeni bir sekme açın.",
    not: "Seçebileceğiniz uygulamalar: yüz tanıma, akıllı saat, öneri sistemi. Çeviri uygulamasını ve sesli asistanı sınıfça inceledik.",
    veri: { A1: "Uygulama", B1: "Girdi türü", C1: "Örnek girdi", D1: "Kaynak 1", E1: "Kaynak 2", F1: "Bilgiler uyuşuyor mu?",
      A2: "Çeviri uygulaması", B2: "Metin", C2: "Türkçe cümleler ve İngilizce karşılıkları", D2: "Bir e-ansiklopedi", E2: "Resmî bir bilim sitesi", F2: "Evet",
      A3: "Sesli asistan" },
    gorevler: [
      { metin: "Sınıfça bulduğunuz sesli asistan bilgilerini 3. satıra yazın: B3, C3, D3, E3 ve F3.", ipucu: "Sesli asistanın girdisi ses: mikrofonla kaydedilen konuşmalar. Kaynak sütunlarına tahtada birlikte açtığınız iki sitenin adını yazın.", sart: { tip: "dolu", alan: "B3:F3" }, cozum: [{ yaz: { B3: "Ses", C3: "Söylenen komutlar ve sorular", D3: "Bir e-ansiklopedi", E3: "Resmî bir bilim sitesi", F3: "Evet" } }] },
      { metin: "1. Aracı belirleyin: A4'e araştıracağınız uygulamayı yazın.", ipucu: "Yüz tanıma, akıllı saat ya da öneri sisteminden birini seçin ve A4'e yazın.", sart: { tip: "dolu", alan: "A4" }, cozum: [{ yaz: { A4: "Yüz tanıma" } }] },
      { metin: "2. Bilgiyi bulun: arama motorunda arayın. Uygulamanın girdi türünü B4'e, örnek bir girdiyi C4'e yazın.", ipucu: "Tarayıcıda yeni sekme açın. Örnek aramalar: \"yüz tanıma nasıl çalışır\", \"akıllı saat sensörleri\", \"öneri sistemi nasıl çalışır\". Sponsorlu sonuçları atlayın.", sart: { tip: "dolu", alan: "B4:C4" }, cozum: [{ yaz: { B4: "Görsel", C4: "Yüz fotoğrafları" } }] },
      { metin: "Bilgiyi bulduğunuz sitenin adını D4'e yazın.", ipucu: "Sitenin adı sayfanın üstünde ya da adres çubuğunda yazar. Kimin yazdığı belli olan bir site seçin.", sart: { tip: "dolu", alan: "D4" }, cozum: [{ yaz: { D4: "Bir e-ansiklopedi" } }] },
      { metin: "3. Doğrulayın: aynı bilgiyi ikinci bir güvenilir kaynakta arayın. Sitenin adını E4'e yazın.", ipucu: "Farklı bir site seçin: e-ansiklopedi, resmî bir kurumun ya da üniversitenin sitesi. Sohbet aracının cevabı kaynak sayılmaz.", sart: { tip: "dolu", alan: "E4" }, cozum: [{ yaz: { E4: "Resmî bir bilim sitesi" } }] },
      { metin: "İki kaynaktaki bilgiler uyuşuyor mu? F4'e Evet ya da Hayır yazın.", ipucu: "İki kaynak aynı girdi türünü söylüyorsa Evet yazın. Farklı şeyler söylüyorsa Hayır yazın ve üçüncü bir kaynağa bakın.", sart: { tip: "dolu", alan: "F4" }, cozum: [{ yaz: { F4: "Evet" } }] },
      { metin: "4. Kaydedin: başlıkları kalın yapın. A1'den F1'e kadar seçip Kalın'a tıklayın.", ipucu: "A1'e tıklayın, Shift'e basılıyken F1'e tıklayın. Sonra araç çubuğunda Kalın'a tıklayın.", sart: { tip: "kalin", alan: "A1:F1" }, cozum: [{ sec: "A1:F1", kalin: "A1:F1" }] }
    ] },

  activities: {
    lab: {
      title: "Bir yapay zekâ uygulamasının girdilerini araştırıyoruz", b: ["a", "b", "c", "ç"],
      goal: "İkili olarak bir yapay zekâ uygulaması seçin. Girdilerini arama motorunda bulun, ikinci bir kaynakla doğrulayın ve tabloya kaydedin.",
      needs: ["Her iki öğrenciye internete bağlı bir bilgisayar", "Tarayıcı (Firefox ya da Chrome)", "Üyelik gerekmez"],
      steps: [
        "Etkinlik bölümündeki tabloyu açık tutun.",
        { t: "Tarayıcıda yeni bir sekme açın ve bir arama motoruna gidin.", pardus: "Firefox'ta Ctrl+T ile yeni sekme açın. Adres çubuğuna bir arama motorunun adresini yazın.", windows: "Chrome'da ya da Edge'de Ctrl+T ile yeni sekme açın. Adres çubuğuna bir arama motorunun adresini yazın." },
        "Uygulamanızı seçin: yüz tanıma, akıllı saat ya da öneri sistemi.",
        "Arayın: \"yüz tanıma nasıl çalışır\", \"akıllı saat sensörleri\" ya da \"öneri sistemi nasıl çalışır\".",
        "Sponsorlu sonuçları atlayın. Kimin yazdığı belli olan bir sayfa açın, uygulamanın hangi girdileri kullandığını bulun.",
        "Aynı bilgiyi ikinci bir güvenilir sitede arayın. İki kaynak aynı şeyi söylüyor mu?",
        "Bulduklarınızı Etkinlik bölümündeki tabloya yazın.",
        { t: "Erken bitirdiyseniz ikinci bir uygulamayı 5. satıra ekleyin.", pardus: "Sekmeler arasında Ctrl+Tab ile geçebilirsiniz.", windows: "Sekmeler arasında Ctrl+Tab ile geçebilirsiniz." }
      ]
    },
    tahta: {
      title: "Girdileri tahtada birlikte araştırıyoruz", b: ["a", "b", "c", "ç"],
      goal: "Sınıfça bir yapay zekâ uygulamasının girdilerini bul, iki kaynakla doğrula ve tabloya yaz.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "İnternet bağlantısı"],
      steps: [
        "Öğretmen tahtada Etkinlik bölümündeki tabloyu ve yeni bir sekmede arama motorunu açar.",
        "Sınıf parmak kaldırarak bir uygulama seçer: yüz tanıma, akıllı saat ya da öneri sistemi.",
        "Bir öğrenci arama kelimelerini söyler, öğretmen yazar. Sınıf açılacak sonucu seçer ve nedenini söyler.",
        "Bulunan bilgi ikinci bir sitede kontrol edilir. Sınıf \"Bilgiler uyuşuyor mu?\" sorusuna parmak kaldırarak cevap verir.",
        "Öğretmen bulunanları tabloya yazar."
      ]
    },
    kagit: {
      title: "Yapay zekâ girdileri çalışma kâğıdı", b: ["a", "c", "ç"],
      goal: "Girdi türlerini ayırt et, bilgileri sınıflandır ve bir araştırma planı yaz.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem"],
      steps: [
        "Birinci bölümde her örneğin girdi türünü yaz.",
        "İkinci bölümde her cümlenin doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü olduğunu yaz.",
        "Üçüncü bölümde bir uygulama seç; bilgiyi hangi araçla arayacağını ve nasıl doğrulayacağını yaz."
      ],
      sheet: [
        { h: "1. Hangi girdi türü? (metin, görsel, ses, sayısal veri, sensör verisi)", type: "table", head: ["Örnek", "Girdi türü"], rows: [["Çeviri uygulamasına bir cümle yazmak", ""], ["Telefonun kilidini yüzünle açmak", ""], ["Sesli asistana \"Yarın hava nasıl?\" demek", ""], ["Akıllı saatin attığın adımları sayması", ""], ["Son 10 yılın yağış miktarları", ""]] },
        { h: "2. Doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü?", type: "table", head: ["Cümle", "Türü"], rows: [["Kaktüsler çöl iklimine uyum sağlar.", ""], ["Mantarlar bir bitki türüdür.", ""], ["En güzel mevsim ilkbahardır.", ""], ["Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar.", ""], ["Örümcekler birer böcektir.", ""], ["Ayçiçeği en sevdiğim çiçektir.", ""]] },
        { h: "3. Araştırma planım", type: "table", head: ["Soru", "Cevabım"], rows: [["Hangi uygulamayı araştıracağım?", ""], ["Bilgiyi hangi araçla arayacağım?", ""], ["Arama kutusuna ne yazacağım?", ""], ["Bilgiyi nasıl doğrulayacağım?", ""], ["Bulduklarımı nereye kaydedeceğim?", ""]] }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Telefon yüzünü nereden tanıyor?\" (2. slayt): 2-3 öğrenci parmak kaldırarak cevaplar. Hedefler (3. slayt)." },
    { m: 12, h: "Girdi nedir?", d: "Yapay zekâ ve girdi (5. slayt), girdi, öğrenme, model, çıktı (6. slayt). Video: yapay zekâ neyle öğrenir? (7. slayt, 71 sn, sesli), beş girdi türü ve örnekleri (8. slayt). Kontrol: \"Hangi girdi türü?\" öğrenciler parmakla 1-5 gösterir (8-10. slaytlar)." },
    { m: 10, h: "İyi girdi", d: "100 resim ile 500.000 doğru etiketli resim (12. slayt). 1000 kedi fotoğrafının yarısı \"köpek\" diye etiketli: üç soru tüm sınıfla (13. slayt). Çöp girerse çöp çıkar (14. slayt)." },
    { m: 10, h: "Girdi avcıları", d: "Doğru bilgi, yanlış bilgi, kişisel görüş (16. slayt). Altı cümle: öğrenciler parmakla 1-2-3 gösterir, birkaç öğrenci gerekçesini söyler (17. slayt), cevaplar (18. slayt)." },
    { m: 3, h: "Kapanış", d: "\"Yapay zekâya hangi girdileri vermeliyiz?\" sorusuyla özet." },
    { part: "2. ders" },
    { m: 4, h: "Dört adım", d: "Aracı belirle, bul, doğrula, kaydet (20. slayt). Araçlar (21. slayt), doğrulama (22. slayt)." },
    { m: 6, h: "Öğretmen gösterir", d: "Uygulamalar ve girdi türleri (23. slayt). Öğretmen tahtada çeviri uygulamasının girdilerini arar, bir kaynak açar ve sesli düşünür: kim yazmış, ne zaman, reklam mı? İkinci kaynakla karşılaştırır, tabloya yazar (24. slayt). Sık hatalar: ilk sonuca güvenmek, reklamı kaynak sanmak, tek kaynakla yetinmek." },
    { m: 5, h: "Birlikte yapalım", d: "Sesli asistan sınıfça: hangi araç, hangi arama kelimeleri, bu kaynak güvenilir mi? Öğrenciler parmak kaldırarak cevaplar, öğretmen tabloya yazar." },
    { m: 17, h: "İkili araştırma", d: "İkililer yüz tanıma, akıllı saat ya da öneri sisteminden birini seçer; Etkinlik bölümündeki tabloyu doldurur. 5. dakikada kısa ara: birkaç ikilinin ilk satırına bakılır." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır." },
    { m: 3, h: "Öz değerlendirme", d: "Öz değerlendirme slaytıyla kapanış. Deftere yaz bölümü evde ya da sonraki dersin başında." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Yapay zekâ girdileri hakkında bilgi aramak için arama motoru, e-ansiklopedi ve resmî siteler gibi uygun araçları belirler. (a)",
      "Seçtiği araçla bir yapay zekâ uygulamasının girdi türünü ve örnek girdisini bulur. (b)",
      "Bulduğu bilgiyi ikinci bir güvenilir kaynakla karşılaştırarak doğrular. (c)",
      "Bulduğu bilgileri tabloya düzenli biçimde kaydeder. (ç)"
    ]
  },
  teacherNotes: [
    "Laboratuvarda güvenli arama (SafeSearch) ayarının açık olduğunu kontrol edin.",
    "Öğrenciler yapay zekâ sohbet aracı kullanmaz; çoğu üyelik ister. Sohbet aracının cevabının da doğrulanması gerektiği yalnızca konuşulur.",
    "Tablo tarayıcıda o bilgisayara kaydedilir. Ders sonunda birkaç ikilinin tablosunu tahtaya yansıtabilirsiniz.",
    "\"Bilgiler uyuşuyor mu?\" sütununa Hayır yazan ikililerle iki kaynağın neden farklı olabileceğini konuşun: tarih, yazar, konunun farklı yanı.",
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
    { img: "09-hangi-tur.png", alt: "SÖZ SENDE. Hangi girdi türü? Parmağınla göster. 1. Çeviri uygulamasına bir cümle yazmak. 2. Telefonun kilidini yüzünle açmak. 3. Sesli asistana “Yarın hava nasıl?” demek. 4. Akıllı saatin attığın adımları sayması. 5. Son 10 yılın yağış miktarları. 1 parmak: metin · 2 parmak: görsel · 3 parmak: ses · 4 parmak: sayısal veri · 5 parmak: sensör verisi." },
    { img: "10-hangi-tur-cevap.png", alt: "CEVAPLAR. Hangi girdi türü? Metin. Çeviri uygulamasına bir cümle yazmak. Görsel. Telefonun kilidini yüzünle açmak. Ses. Sesli asistana “Yarın hava nasıl?” demek. Sensör verisi. Akıllı saatin attığın adımları sayması. Sayısal veri. Son 10 yılın yağış miktarları." },
    { img: "11-b2.png", alt: "2. İyi Girdi. Çok veri yetmez, doğru veri gerekir." },
    { img: "12-miktar.png", alt: "VERİ MİKTARI. Bitkileri tanıyan bir yapay zekâ. 100 bitki resmi. Az sayıda örnek. Bitkileri sık sık karıştırır. 500.000 doğru etiketli resim. Çok sayıda ve çeşitli örnek. Bitkileri daha doğru tanır. Peki resimler çok ama etiketleri yanlışsa ne olur?" },
    { img: "13-kedi.png", alt: "SÖZ SENDE. 1000 kedi fotoğrafı. Bir yapay zekâya 1000 kedi fotoğrafı veriliyor. Ama fotoğrafların yarısının altında “köpek” yazıyor. 1. Yapay zekâ bu fotoğraflardan doğru şeyler öğrenebilir mi? 2. Fotoğraf çok olduğu hâlde neden yanlış sonuç verebilir? 3. Fotoğrafların doğru etiketlenmesi neden önemli?" },
    { img: "14-cop.png", alt: "ÇÖP GİRERSE ÇÖP ÇIKAR. Girdi nasılsa sonuç da öyle olur. Hatalı girdi. Yanlış etiket. Eski bilgi. Konuyla ilgisiz veri. Sonuç: yanlış cevap. İyi girdi. Doğru etiket. Güncel bilgi. Çeşitli ve güvenilir kaynaklar. Sonuç: doğru cevap. Çok veri vermek tek başına yetmez. Veriler doğru, güncel ve konuya uygun olmalı." },
    { img: "15-b3.png", alt: "3. Girdi Avcıları. Doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü?" },
    { img: "16-bilgi-turleri.png", alt: "HER BİLGİ İYİ BİR GİRDİ MİDİR? Üç tür ifade. Doğru bilgi. Güvenilir kaynaklarda yer alır, kanıtlanabilir. Yanlış bilgi. Bilimsel olarak hatalı ya da yanıltıcıdır. Kişisel görüş. Bir kişinin beğenisine ve düşüncesine dayanır. Bitkileri tanıyan bir yapay zekâya girdi olarak yalnızca doğru bilgileri vermeliyiz." },
    { img: "17-avcilar.png", alt: "GİRDİ AVCILARI. Bu cümle hangisi? Parmağınla göster. 1 parmak doğru bilgi, 2 parmak yanlış bilgi, 3 parmak kişisel görüş. A. Kaktüsler çöl iklimine uyum sağlar. B. Mantarlar bir bitki türüdür. C. En güzel mevsim ilkbahardır. D. Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar. E. Örümcekler birer böcektir. F. Ayçiçeği en sevdiğim çiçektir." },
    { img: "18-avcilar-cevap.png", alt: "CEVAPLAR. Yapay zekâya hangilerini girdi olarak veririz? Doğru bilgi: A. Kaktüsler çöl iklimine uyum sağlar. D. Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar. Yanlış bilgi: B. Mantarlar bitki değildir; ayrı bir canlı grubudur. E. Örümcekler böcek değildir; böceklerin 6, örümceklerin 8 bacağı vardır. Kişisel görüş: C. En güzel mevsim ilkbahardır. F. Ayçiçeği en sevdiğim çiçektir. Yalnızca doğru bilgileri. Yanlış bilgi yapay zekâyı yanıltır, kişisel görüş ise herkes için doğru değildir." },
    { img: "19-b4.png", alt: "4. Girdiler Hakkında Bilgi Toplama. Aracı belirle, bul, doğrula, kaydet." },
    { img: "20-adimlar.png", alt: "BİLGİ TOPLAMA. Dört adımda bilgi toplarız. 1. Aracı belirle. Bilgiyi nerede arayacağım? 2. Bilgiyi bul. Seçtiğim araçla ararım. 3. Doğrula. İkinci bir güvenilir kaynakla karşılaştırırım. 4. Kaydet. Bulduklarımı tabloya yazarım." },
    { img: "21-araclar.png", alt: "1. ARACI BELİRLE. Bilgiyi nerede arayabiliriz? Arama motoru. Anahtar kelimelerle sayfaları buluruz. E-ansiklopedi. Kavramların anlamını ve temel bilgileri öğreniriz. Resmî web siteleri. Kurumların kendi sitelerinde güvenilir bilgi. Yapay zekâ sohbet aracı. Hızlı cevap verir ama cevabı mutlaka doğrularız.", b: "a" },
    { img: "22-dogrula.png", alt: "3. DOĞRULA. Bilgiyi nasıl doğrularız? Kim yazmış? Bir kurum ya da uzman mı, adı belli mi? Ne zaman yazılmış? Bilgi güncel mi? Başka kaynak ne diyor? Aynı bilgiyi ikinci bir güvenilir kaynakta ararız. Reklamlar ve “sponsorlu” diye işaretli sonuçlar kaynak değildir.", b: "c" },
    { img: "23-uygulamalar.png", alt: "ARAŞTIRMA. Hangi uygulama, hangi girdi? Çeviri uygulaması. Metin. Sesli asistan. Ses. Yüz tanıma. Görsel. Akıllı saat. Sensör ve sayısal veri. Öneri sistemi. İzlediğin ve beğendiğin içerikler. 1. derste öğrendiğimiz girdi türleri bu uygulamalarda karşımıza çıkıyor.", b: "b" },
    { img: "24-kaydet.png", alt: "4. KAYDET. Bulduklarımızı tabloya yazalım. Tablonun sütunları: Uygulama, Girdi türü, Örnek girdi, Kaynak 1, Kaynak 2, Bilgiler uyuşuyor mu? Örnek satır: Çeviri uygulaması, Metin, Türkçe cümleler ve İngilizce karşılıkları, Bir e-ansiklopedi, Resmî bir bilim sitesi, Evet. İkinci satır sesli asistan için sınıfça doldurulacak. Üçüncü satır sizin uygulamanız. Çeviri uygulamasını birlikte inceledik, sesli asistanı sınıfça dolduracağız. Sonra sıra sizin uygulamanızda.", b: "ç" },
    { img: "25-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Görsel","Ses","Sensör verisi","Sayısal veri"],ok: 1,why: "Sesli asistana konuşarak soru sorarız. Mikrofonun kaydettiği ses, yapay zekânın girdisidir."},h: "Sesli asistana \"Yarın hava nasıl?\" diye sorduğunda yapay zekâya hangi tür girdi verirsin?"},
    {soru: {ust: "SORU 2 / 4",opts: ["Fotoğraf çok olduğu için kedileri doğru tanır","Etiketler önemsiz olduğu için hiçbir şey değişmez","Kedi ile köpeği karıştırabilir, çünkü girdi hatalıdır","Yalnızca köpekleri tanımayı öğrenir"],ok: 2,why: "Çok veri tek başına yetmez. Etiketler yanlışsa yapay zekâ da yanlış öğrenir: çöp girerse çöp çıkar."},h: "Bir yapay zekâya 1000 kedi fotoğrafı veriliyor ama yarısının altında \"köpek\" yazıyor. Ne olur?"},
    {soru: {ust: "SORU 3 / 4",opts: ["Bitkiler güneş ışığına ihtiyaç duyar.","Kaktüsler çöl iklimine uyum sağlar.","Mantarlar bir bitki türü değildir.","Lale dünyanın en güzel çiçeğidir."],ok: 3,why: "\"En güzel\" bir beğenidir, kişiden kişiye değişir. Diğer üçü güvenilir kaynaklarda yer alan doğru bilgilerdir."},h: "Hangisi kişisel görüştür?"},
    {soru: {ust: "SORU 4 / 4",opts: ["Aynı bilgiyi ikinci bir güvenilir kaynakta ararım","İlk çıkan sonuca güvenirim","Reklamdaki bilgiyi kullanırım","Bir arkadaşıma sorar, o ne derse kabul ederim"],ok: 0,why: "Bilgiyi doğrulamak için ikinci bir güvenilir kaynakla karşılaştırırız. Bilgiler uyuşmuyorsa üçüncü bir kaynağa bakarız."},h: "Yapay zekâ girdileri hakkında bir sitede bilgi buldun. Bu bilgiyi nasıl doğrularsın?",b: "c"},
    { img: "30-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Yapay zekânın girdilerle öğrendiğini açıklayabilirim. Metin, görsel, ses, sayısal veri ve sensör verisine örnek verebilirim. Doğru bilgiyi, yanlış bilgiyi ve kişisel görüşü ayırt edebilirim. Yapay zekâ girdileri hakkında bilgi aramak için uygun aracı seçebilirim. Bulduğum bilgiyi ikinci bir kaynakla doğrulayıp tabloya kaydedebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Girdi</mark>: yapay zekâya öğrenmesi ya da işlemesi için verilen her türlü veri. Türleri: <mark>metin</mark>, <mark>görsel</mark>, <mark>ses</mark>, <mark>sayısal veri</mark>, <mark>sensör verisi</mark>.", b: "b" },
    { t: "Yapay zekâ <mark>girdi → öğrenme → model → çıktı</mark> sırasıyla çalışır. <mark>Çöp girerse çöp çıkar</mark>: girdi doğru, güncel ve konuya uygun olmalı.", b: "c" },
    { t: "Yapay zekâya girdi olarak <mark>doğru bilgi</mark> veririz; <mark>yanlış bilgi</mark> ve <mark>kişisel görüş</mark> vermeyiz.", b: "c" },
    { t: "Bilgi toplama: <mark>aracı belirle</mark>, <mark>bul</mark>, <mark>doğrula</mark> (ikinci kaynak), <mark>kaydet</mark> (tablo).", b: "a" },
    { t: "Bulduklarımızı <mark>tabloya kaydederiz</mark>: uygulama, girdi türü, örnek girdi, iki kaynak, <mark>bilgiler uyuşuyor mu?</mark>", b: "ç" }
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
    { ul: ["1. Aracı belirle: arama motoru, e-ansiklopedi, resmî web siteleri.", "2. Bilgiyi bul: seçtiğin araçla ara.", "3. Doğrula: kim yazmış, ne zaman yazılmış, ikinci bir kaynak ne diyor?", "4. Kaydet: bulduklarını tabloya yaz."] }
  ]
});
