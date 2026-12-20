/* 6. Sınıf · Tema 5 · BTY.6.5.1 Yapay zekâ girdileri hakkında bilgi toplayabilme
   Süreç bileşenleri: a) bilgiye ulaşmak için kullanacağı araçları belirler  b) araçları kullanarak bilgileri bulur
   c) ulaşılan bilgileri doğrular  ç) ulaşılan bilgileri kaydeder
   1. ders: girdi kavramı, girdi türleri, doğru ve güvenilir girdi, doğru bilgi / yanlış bilgi / kişisel görüş (tüm sınıfla, parmak kaldırarak).
   2. ders: dört adımda bilgi toplama (araç belirle, bul, doğrula, kaydet).
   Etkinlik: önce internetsiz arama benzetiminde sesli asistanların girdisini araştırma (iki güvenilir sayfa), sonra her öğrencinin
   kendi bilgisayarında oynadığı puanlı bilgi yarışması (8 soru, 1'er dakika).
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

  // Etkinlik iki parça, sırayla: 1. internetsiz arama benzetiminde araştırma (assets/arama.js), 2. puanlı bilgi yarışması (assets/puanli.js).
  // Yarışma araştırma görevi bitince açılır. İnternet gerekmez; sonuçlar örnek sayfalardır.
  uygulama: [{ tur: "arama", baslik: "Araştır", adres: "ara.okul", operatorler: false, degerlendir: true,
    aciklama: "Önce araştır, sonra yarış! Sesli asistanlar hangi girdiyi kullanır? Ara, sayfaları aç ve her sonucu güvenilir ya da güvenilmez diye işaretle. Arama internetsiz çalışır, sonuçlar örnektir. Sonucunu görünce bilgi yarışması açılır.",
    sonuclar: [
      { id: "rek", guvenilir: false, etiket: "Sponsorlu", baslik: "Sesli Asistan Nedir? Akıllı Hoparlörde %40 İndirim", url: "www.ornekmarket.com/akilli-hoparlor", ozet: "Sesli asistanlı akıllı hoparlör kampanyası! Hemen satın al, kargo bedava.", icerik: "Akıllı hoparlörde büyük indirim! Sesli asistanlı hoparlörün şimdi %40 indirimli. Stoklar sınırlı, hemen sepete ekle. Kargo bedava.",
        neden: "Sponsorlu sonuç bir reklamdır. Satış yapar, sesli asistanın nasıl çalıştığını anlatmaz." },
      { id: "sos", guvenilir: false, baslik: "Sesli asistanlar seni kamerayla izliyor!!! HERKESE PAYLAŞ", url: "www.ornekpaylas.com/gonderi/48213", ozet: "Sesli asistan nedir biliyor musun? Ne dediğini anlamak için kameranı kullanıyormuş. Bunu herkes bilmeli!", icerik: "Paylaşan: @gizemli_hesap. \"Sesli asistan ne dediğini anlamak için kameranı kullanıyor, kesin bilgi! Herkese paylaşın!!!\"",
        neden: "Yazanın kim olduğu belli değil, tarih ve kaynak yok. Üstelik yanlış: sesli asistan seni sesinden anlar." },
      { id: "ans", guvenilir: true, baslik: "Sesli Asistan Nedir?", url: "www.cocukansiklopedisi.ornek.org/sesli-asistan", ozet: "Sesli asistan, konuşarak verilen komutları anlayıp cevap veren bir yapay zekâ uygulamasıdır.", icerik: "Yazar: Ansiklopedi yazı kurulu · Güncelleme: 2026. Sesli asistan, konuşarak verilen komutları anlayıp cevap veren bir yapay zekâ uygulamasıdır. Girdi olarak senin sesini kullanır: mikrofon sesi alır, yapay zekâ sesi yazıya çevirir ve ne istediğini anlar. Farklı kişilerin konuşmalarını tanımayı, binlerce ses kaydıyla öğrenmiştir.",
        neden: "Ansiklopedi: yazarı ve tarihi belli, güncel. Bilim merkezinin sayfasıyla aynı şeyi söylüyor." },
      { id: "eski", guvenilir: false, baslik: "Bilgisayarlar konuşmayı asla anlayamayacak", url: "www.eskiblog.ornek.net/2009/konusan-bilgisayar", ozet: "2009: Sesli asistan gibi konuşan bilgisayarlar daha çok uzak bir hayal.", icerik: "Yazı tarihi: 2009. Bilgisayarların insan sesini anlaması çok uzak bir hayal. Belki yıllar sonra konuşan bilgisayarlar olur ama bugün bu mümkün değil.",
        neden: "Yazı 2009'dan, çok eski. Bugün sesli asistanlar telefonlarda ve hoparlörlerde var; eski bilgi artık doğru değil." },
      { id: "bil", guvenilir: true, baslik: "Sesli Asistanlar Nasıl Çalışır?", url: "www.bilimmerkezi.ornek.gov.tr/sesli-asistanlar", ozet: "Bilim merkezinden: sesli asistanın girdisi nedir, sesini nasıl anlar?", icerik: "Hazırlayan: Bilim Merkezi eğitim ekibi · 2025. Sesli asistana \"Yarın hava nasıl?\" dediğinde girdi senin sesindir. Mikrofon sesi kaydeder, yapay zekâ onu yazıya çevirir, sorunu anlar ve cevap verir. Sesli asistan bunu, çok sayıda ses kaydı ve yazılı metinle eğitilerek öğrenir. Bazı cihazlarda ekran ya da kamera olsa da sesli komutu anlamak için kullanılan girdi sestir.",
        neden: "Resmî bir kurumun sitesi (gov.tr): hazırlayanı ve tarihi belli. Ansiklopediyle aynı şeyi söylüyor." },
      { id: "mes", guvenilir: false, baslik: "Asistanlık Mesleği Nedir?", url: "www.meslekrehberi.ornek.org/asistan", ozet: "Asistan ne iş yapar, nasıl asistan olunur? Meslek rehberi.", icerik: "Asistan, bir kişiye ya da ekibe işlerinde yardım eden kişidir. Asistan olmak için düzenli çalışmak ve iletişim becerileri gerekir.",
        neden: "Konuyla ilgisiz: insan asistanlık mesleğini anlatıyor, sesli asistanları değil. Aradığın bilgi için güvenilir kaynak değil." }
    ],
    gorevler: [
      { metin: "Sesli asistanlar hangi girdiyi kullanır? Ara, her sonucu güvenilir ya da güvenilmez diye işaretle, sonra Sonucu gör'e bas.", ipucu: "Kutuya konunun adını yaz. Sayfaları aç ve bak: Kim yazmış? Ne zaman yazılmış? Reklam mı? Konuyla ilgili mi?",
        sart: { tip: "degerlendirildi" }, cozum: [{ ara: "sesli asistan nedir" }, { isaret: { rek: false, sos: false, ans: true, eski: false, bil: true, mes: false } }, { degerlendir: true }] }
    ],
    bitis: "Görev tamam! Güvenilir iki sayfaya göre sesli asistanın girdisi senin sesin. Bunu ve iki sitenin adını defterine yaz."
  }, { tur: "puanli", baslik: "Bilgi yarışması", sure: 60,
    aciklama: "Bilgi yarışması! Adını yaz ve başla. 8 soru, her soru için 1 dakika. Ne kadar hızlı doğru cevap verirsen o kadar çok puan alırsın.",
    sorular: [
      { q: "Bir yüz tanıma sisteminin insanları nasıl tanıdığını araştırmak istiyorsun. Hangi aracı kullanırsın?", opts: ["Hesap makinesi", "Resim programı", "Arama motoru", "Müzik uygulaması"], ok: 2, why: "Arama motoru anahtar kelimelerle bilgi bulmamızı sağlar. Ötekiler bilgi aramak için yapılmamıştır." },
      { q: "Yapay zekâda kullanılan \"girdi\" kelimesinin anlamını öğrenmek istiyorsun. Hangi kaynaktan yararlanabilirsin?", opts: ["E-ansiklopedi ya da sözlük", "Oyun uygulaması", "Fotoğraf galerisi", "Hesap makinesi"], ok: 0, why: "E-ansiklopedi ve sözlük, kelimelerin ve kavramların anlamını verir." },
      { q: "Akıllı hoparlöre sesinle komut verdiğinde yapay zekâya hangi bilgi ulaşır? Bunu öğrenmek için arama motoruna ne yazarsın?", opts: ["Görsel; \"akıllı hoparlör fiyatları\" diye ararım", "Ses (sesli komut); \"yapay zekâ sesli komutları nasıl algılar\" diye ararım", "Metin; \"hoparlör\" diye ararım", "Sensör verisi; \"müzik dinle\" diye ararım"], ok: 1, why: "Mikrofonun aldığı sesli komut yapay zekâya ses girdisi olarak ulaşır. Konuyu açıkça yazan bir arama doğru sayfalara götürür." },
      { q: "Bir yapay zekâ uygulamasına fotoğraf yükleyerek soru sorabiliyorsun. Bu fotoğraf yapay zekâ için ne ifade eder?", opts: ["Çıktı", "Model", "Program", "Girdi"], ok: 3, why: "Yapay zekâya verdiğimiz fotoğraf, metin ya da ses girdidir. Yapay zekânın verdiği cevap ise çıktıdır." },
      { q: "Bir internet sitesinde yapay zekânın yalnızca yazıları girdi olarak kullanabildiği yazıyor. Bu bilginin doğruluğunu nasıl kontrol edersin?", opts: ["Siteye hemen inanırım", "Sitenin rengine bakarım", "Başka güvenilir kaynaklardan araştırırım", "Arkadaşlarımla paylaşırım"], ok: 2, why: "Bir bilgiyi tek siteye bakarak kabul etmeyiz. Başka güvenilir kaynaklar, yapay zekânın görsel, ses ve sayısal verileri de girdi olarak kullandığını gösterir." },
      { q: "İki farklı internet sitesinde yapay zekânın kullanabildiği girdiler hakkında farklı bilgiler buldun. Ne yaparsın?", opts: ["İlk okuduğuma inanırım", "Kaynakları karşılaştırır, başka güvenilir bir kaynaktan kontrol ederim", "Daha uzun yazılmış olana inanırım", "Hoşuma gidene inanırım"], ok: 1, why: "Kaynaklar uyuşmazsa kimin ve ne zaman yazdığına bakar, başka güvenilir bir kaynakla karşılaştırırız." },
      { q: "Araştırmanda yapay zekânın metin, fotoğraf ve sesleri girdi olarak kullanabildiğini öğrendin. Bu bilgileri daha sonra kullanmak üzere nasıl kaydedersin?", opts: ["Kısa notlar alır ya da bir belgeye yazarım", "Aklımda tutmaya çalışırım", "Tarayıcıyı kapatırım", "Hiçbir şey yapmam, sonra yine ararım"], ok: 0, why: "Bulduklarımızı kısa notlarla ya da bir belgeye düzenli yazarsak sonra kolayca kullanırız." },
      { q: "Araştırmanda yararlandığın internet sitesinin adını neden not etmelisin?", opts: ["Sayfa dolsun diye", "Site sahibi istediği için", "Yazı daha uzun görünsün diye", "Bilginin nereden geldiğini göstermek ve gerektiğinde yeniden kontrol edebilmek için"], ok: 3, why: "Kaynağı yazarsak bilginin nereden geldiği bellidir; gerektiğinde tekrar bakıp kontrol ederiz." }
    ] }],

  activities: {
    lab: {
      title: "Araştır, sonra yarış", b: ["a", "b", "c", "ç"],
      goal: "Önce sesli asistanların hangi girdiyi kullandığını ara, her sonucun güvenilir olup olmadığına karar ver. Sonra 8 soruluk bilgi yarışmasını oyna.",
      needs: ["Her iki öğrenciye bir bilgisayar", "Tarayıcı (Firefox ya da Chrome)", "İnternet gerekmez"],
      steps: [
        "Etkinlik bölümündeki arama kutusuna konunun adını yaz ve ara.",
        "Sayfaları aç: kim yazmış, ne zaman yazılmış, reklam mı, konuyla ilgili mi? Her sonucu Güvenilir ya da Güvenilmez diye işaretle.",
        "Hepsini işaretleyince Sonucu gör'e bas; doğru ve yanlış işaretlerini nedenleriyle oku.",
        "Bulduğunu ve iki sitenin adını defterine yaz.",
        "Bilgi yarışmasında adını yaz ve Başla'ya tıkla. Soruyu oku, dört şıktan birine tıkla.",
        "Doğru cevabı ve nedenini oku, Sonraki soru'ya tıkla.",
        "Yarışma bitince puanını öğretmenine göster."
      ]
    },
    tahta: {
      title: "Sınıfça araştır, sonra yarış", b: ["a", "b", "c", "ç"],
      goal: "Aramayı sınıfça yap, hangi sayfaya güvenileceğine birlikte karar ver. Sonra bilgi yarışmasını sınıfça oyna.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "İnternet gerekmez"],
      steps: [
        "Öğretmen Etkinlik bölümünü tahtada açar. Bir öğrenci arama kutusuna ne yazılacağını söyler, öğretmen yazar.",
        "Sonuçlar sırayla açılır, yazar ve tarih okunur. Sınıf her sonuç için parmakla oy verir (1 güvenilir, 2 güvenilmez); öğretmen çoğunluğun kararını işaretler.",
        "Hepsi işaretlenince Sonucu gör'e basılır, nedenler sesli okunur. İki güvenilir sayfanın aynı şeyi söyleyip söylemediği konuşulur.",
        "Bilgi yarışmasında öğretmen ad yerine sınıfın adını yazar ve Başla'ya tıklar.",
        "Bir öğrenci soruyu sesli okur. Herkes cevabını parmakla gösterir: A için 1, B için 2, C için 3, D için 4.",
        "Öğretmen sınıfın çoğunluğunun gösterdiği şıkka tıklar.",
        "Doğru cevap ve nedeni sesli okunur. Yanlış seçen öğrencilerden biri doğru cevabın nedenini kendi sözleriyle söyler.",
        "Sekiz soru bitince sınıfın puanı söylenir."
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
    { m: 10, h: "Doğru ve güvenilir girdi", d: "100 resim ile 500.000 doğru etiketli resim (11. slayt). Kardeşin senin hesabından hep çocuk şarkısı dinlerse müzik uygulaması sana ne önerir, neden? Tek soru tüm sınıfla, parmak kaldırarak (12. slayt). Beklenen: çocuk şarkıları; girdi (dinlenenler) senin zevkini göstermiyor, girdi yanlışsa öneri de yanlış olur. Çöp girerse çöp çıkar (13. slayt)." },
    { m: 10, h: "Girdi avcıları", d: "Doğru bilgi, yanlış bilgi, kişisel görüş (15. slayt). Altı cümle: öğrenciler parmakla 1-2-3 gösterir, birkaç öğrenci gerekçesini söyler, öğretmen doğru cevabı söyler (16. slayt). Cevaplar öğretmende: A ve D doğru bilgi; B yanlış (mantarlar bitki değil, ayrı bir canlı grubu), E yanlış (örümceklerin 8, böceklerin 6 bacağı var); C ve F kişisel görüş. Yapay zekâya girdi olarak yalnızca doğru bilgiler verilir." },
    { m: 3, h: "Kapanış", d: "\"Yapay zekâya hangi girdileri vermeliyiz?\" sorusuyla özet." },
    { part: "2. ders" },
    { m: 4, h: "Dört adım", d: "Aracı belirle, bul, doğrula, kaydet (18. slayt). Araçlar (19. slayt), doğrulama (20. slayt)." },
    { m: 8, h: "Araştır", d: "Araştırma görevi (21. slayt). Etkinlik bölümünde internetsiz arama: \"Sesli asistanlar hangi girdiyi kullanır?\" Öğrenciler konunun adıyla arar (sesli asistan nedir), sayfaları açar ve altı sonucun her birini Güvenilir ya da Güvenilmez diye işaretler. Site doğru cevabı önceden söylemez. Hepsi işaretlenince Sonucu gör: kaç tanesi doğru, her sonucun nedeni (reklam, kaynağı belirsiz sosyal medya, 2009 tarihli eski yazı, ilgisiz sayfa; güvenilir olanlar ansiklopedi ve bilim merkezi). Öğrenci bulduğunu iki sitenin adıyla defterine yazar; sonucu görünce yarışma açılır. Öğretmen dolaşırken \"Bu sayfaya neden güvendin?\" diye sorar." },
    { m: 13, h: "Bilgi yarışması", d: "Kurallar (22. slayt). Araştırmayı bitiren her öğrenci (bilgisayarda ikiyse ikili) Etkinlik bölümünde adını yazar ve 8 soruluk yarışmayı kendi hızında oynar: her soru 1 dakika, hızlı ve doğru cevap daha çok puan. Öğretmen dolaşıp bitirenlerin puanına bakar." },
    { m: 3, h: "Kapanış", d: "En yüksek puanlar söylenir. \"Bir bilgiyi neden ikinci bir siteden kontrol ederiz?\" Ders yarışmayla biter. Deftere yaz bölümü evde ya da sonraki dersin başında." }
  ],
  assessment: {
    tool: "Araştırma sırasında gözlem ve bilgi yarışması puanları",
    items: [
      "Yapay zekâ girdileri hakkında bilgi aramak için arama motoru, e-ansiklopedi ve resmî siteler gibi uygun araçları belirler. (a)",
      "Yapay zekâ girdileri hakkında bilgi bulmak için uygun arama ifadesini ve siteyi seçer. (b)",
      "Bulduğu bilgiyi ikinci bir güvenilir kaynakla karşılaştırarak doğrular. (c)",
      "Bulduğu bilgileri düzenli biçimde kaydeder. (ç)"
    ]
  },
  teacherNotes: [
    "Laboratuvarda güvenli arama (SafeSearch) ayarının açık olduğunu kontrol edin.",
    "Gündelik sorular sosyal medya ve alışveriş sonuçları getirebilir. Konunun adıyla aratın: \"sesli asistan nedir\", \"yüz tanıma sistemi nedir\". Gerekirse sonuna \"vikipedi\" eklenir.",
    "Öğrenciler yapay zekâ sohbet aracı kullanmaz; çoğu üyelik ister. Sohbet aracının cevabının da doğrulanması gerektiği yalnızca konuşulur.",
    "Araştırma görevi internetsiz arama benzetimidir; sonuçlar ders dosyasındaki örnek sayfalardır, reklam ve sosyal medya sonucu bilerek konmuştur. Site hangi sayfanın güvenilir olduğunu önceden söylemez; öğrenci altı sonucu da işaretleyip Sonucu gör'e basınca doğru sayısını ve nedenleri görür, yarışma o zaman açılır. Sonuç ekranındaki doğru sayısı dolaşırken bakılacak ikinci ölçüdür. Hızlı bitirenler bulduklarını deftere yazar.",
    "Bilgi yarışması internet gerektirmez; her bilgisayar kendi puanını tutar, sayfa yenilense de kaldığı yerden sürer. Bilgisayarlar birbirini görmez: bitirenlerin puanına dolaşarak bakın.",
    "7. slayttaki video (71 sn) seslidir: akıllı tahtanın hoparlörünü önceden açın. Video, tanım ve akış slaytlarında anlatılanları kedi örneğiyle toplar; sonra \"Videoda girdi neydi, çıktı neydi?\" diye sorun.",
    "Bu derste Mini test ve sunum sonu soruları yok; ders bilgi yarışmasıyla biter. Ölçme araştırma sırasındaki gözlem ve yarışma puanlarıyla yapılır."
  ],

  hook: "Telefon yüzünü tanıyıp kilidi açıyor, sesli asistan sorunu anlıyor. Yapay zekâ bunları neyle öğrendi?",

  // Slaytlar tools/deste ile çizildi (1600×900).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 14. HAFTA. Yapay Zekâ Girdileri. Yapay zekâ neyle öğrenir? · Girdiler hakkında bilgi toplama." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Telefon yüzünü nereden tanıyor? Kilitli telefon. Ekrana bakarsın. Kamera yüzünü görür. Yüzünü fotoğraflar. Kilit açılır. Seni tanıdı. Telefon seni tanıyabilmek için önce bir şeyler öğrenmiş olmalı. Neyle öğrendi?" },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Girdi nedir? Yapay zekâ neyle öğrenir? Doğru ve güvenilir girdi. Doğru bilgi, yanlış bilgi, kişisel görüş. Bilgi toplama. Aracı belirle, bul, doğrula, kaydet." },
    { img: "04-b1.png", alt: "1. Yapay Zekâ Neyle Öğrenir? Girdi, öğrenme, model, çıktı." },
    { img: "05-tanim.png", alt: "KAVRAMLAR. Yapay zekâ ve girdi. Yapay zekâ: bilgisayarların görüntü tanıma, çeviri yapma, öneri sunma gibi normalde insan zekâsı gerektiren işleri yapmasını sağlayan teknolojidir. Girdi: yapay zekâya öğrenmesi ya da işlemesi için verilen metin, görsel, ses, sayı gibi her türlü veridir." },
    { img: "06-ogrenme.png", alt: "ÖĞRENME. Yapay zekâ nasıl öğrenir? 1. Girdi. Örnekler verilir. 2. Öğrenme. Örneklerdeki benzerlikler bulunur. 3. Model. Öğrendikleriyle bir model oluşur. 4. Çıktı. Yeni bir durumda sonuç üretir. Bir bebek çevresini görüp dinleyerek öğrenir. Yapay zekâ da verilen girdilerle öğrenir." },
    {video: "yz-nasil-ogrenir.mp4",webm: "yz-nasil-ogrenir.webm",poster: "video-kapak.jpg",alt: "Video: Yapay zekâ neyle öğrenir? (71 saniye, sesli ve altyazılı). Telefon yüzü tanıyıp kilidi açıyor: bunu ona kim öğretti? Kimse kural yazmadı, yapay zekâ örneklerden öğrenir. Küçük bir çocuk kediyi defalarca görür ve her seferinde bu bir kedi diye duyar; sonra hiç görmediği bir kediyi de tanır. Yapay zekâya verilen örneklere girdi denir: altında kedi ya da köpek yazan binlerce fotoğraf. Yapay zekâ kulak, bıyık, kuyruk gibi ortak özellikleri bulur; buna öğrenme denir. Öğrendiklerini bir modelde toplar. Yeni bir fotoğraf gösterilince model bu bir kedi der; bu cevaba çıktı denir. Girdi, öğrenme, model, çıktı: yapay zekâ aldığı girdi kadar iyi öğrenir. Telefon da yüzünü kurulumda farklı açılardan gösterilen fotoğraflarla öğrendi; onlar telefonun girdisiydi."},
    { img: "08-turler.png", alt: "GİRDİ TÜRLERİ. Yapay zekâya hangi girdiler verilir? Metin. Sohbet robotuna yazılan soru. Görsel. Yüz tanımaya verilen fotoğraf. Ses. Sesli asistana söylenen komut. Sayısal veri. Hava sıcaklığı ölçümleri. Sensör verisi. Akıllı saatin hareket sensörü." },
    { img: "09-hangi-tur.png", alt: "SÖZ SENDE. Hangi girdi türü? A. Sesli asistana “Yarın hava nasıl?” demek. B. Son 10 yılın yağış miktarları. C. Çeviri uygulamasına bir cümle yazmak. D. Akıllı saatin attığın adımları sayması. E. Telefonun kilidini yüzünle açmak. Girdi türleri: 1 metin, 2 görsel, 3 ses, 4 sayısal veri, 5 sensör verisi." },
    { img: "10-b2.png", alt: "2. Doğru ve Güvenilir Girdi. Çok veri yetmez, doğru veri gerekir." },
    { img: "11-miktar.png", alt: "VERİ MİKTARI. Bitkileri tanıyan bir yapay zekâ. 100 bitki resmi. Az sayıda örnek. Bitkileri sık sık karıştırır. 500.000 doğru etiketli resim. Çok sayıda ve çeşitli örnek. Bitkileri daha doğru tanır. Peki resimler çok ama etiketleri yanlışsa ne olur?" },
    { img: "12-oneri.png", alt: "SÖZ SENDE. Senin hesabın, kardeşinin şarkıları. Küçük kardeşin bir hafta boyunca senin hesabından hep çocuk şarkıları dinledi. Müzik uygulaması, sana şarkı önermek için dinlenenleri girdi olarak kullanır. Uygulama şimdi sana hangi şarkıları önerir? Neden? Tablette bu hafta dinlenenler: dört çocuk şarkısı." },
    { img: "13-cop.png", alt: "ÇÖP GİRERSE ÇÖP ÇIKAR. Girdi nasılsa sonuç da öyle olur. Hatalı girdi. Yanlış etiket. Eski bilgi. Konuyla ilgisiz veri. Sonuç: yanlış cevap. Doğru ve güvenilir girdi. Doğru etiket. Güncel bilgi. Çeşitli ve güvenilir kaynaklar. Sonuç: doğru cevap. Çok veri vermek tek başına yetmez. Veriler doğru, güncel ve konuya uygun olmalı." },
    { img: "14-b3.png", alt: "3. Girdi Avcıları. Doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü?" },
    { img: "15-bilgi-turleri.png", alt: "HER BİLGİ DOĞRU VE GÜVENİLİR BİR GİRDİ MİDİR? Üç tür ifade. Doğru bilgi. Güvenilir kaynaklarda yer alır, kanıtlanabilir. Yanlış bilgi. Bilimsel olarak hatalı ya da yanıltıcıdır. Kişisel görüş. Bir kişinin beğenisine ve düşüncesine dayanır. Bitkileri tanıyan bir yapay zekâya girdi olarak yalnızca doğru bilgileri vermeliyiz." },
    { img: "16-avcilar.png", alt: "GİRDİ AVCILARI. Bu cümle hangisi? 1 doğru bilgi, 2 yanlış bilgi, 3 kişisel görüş. A. Kaktüsler çöl iklimine uyum sağlar. B. Mantarlar bir bitki türüdür. C. En güzel mevsim ilkbahardır. D. Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar. E. Örümcekler birer böcektir. F. Ayçiçeği en sevdiğim çiçektir." },
    { img: "17-b4.png", alt: "4. Girdiler Hakkında Bilgi Toplama. Aracı belirle, bul, doğrula, kaydet." },
    { img: "18-adimlar.png", alt: "BİLGİ TOPLAMA. Dört adımda bilgi toplarız. 1. Aracı belirle. Bilgiyi nerede arayacağım? 2. Bilgiyi bul. Seçtiğim araçla ararım. 3. Doğrula. İkinci bir güvenilir kaynakla karşılaştırırım. 4. Kaydet. Bulduklarımı düzenli bir şekilde kaydederim.", b: "b" },
    { img: "19-araclar.png", alt: "1. ARACI BELİRLE. Bilgiyi nerede arayabiliriz? Arama motoru. Anahtar kelimelerle sayfaları buluruz. E-ansiklopedi. Kavramların anlamını ve temel bilgileri öğreniriz. Resmî web siteleri. Kurumların kendi sitelerinde güvenilir bilgi. Yapay zekâ sohbet aracı. Hızlı cevap verir ama cevabı mutlaka doğrularız.", b: "a" },
    { img: "20-dogrula.png", alt: "3. DOĞRULA. Bilgiyi nasıl doğrularız? Kim yazmış? Bir kurum ya da uzman mı, adı belli mi? Ne zaman yazılmış? Bilgi güncel mi? Başka kaynak ne diyor? Aynı bilgiyi ikinci bir güvenilir kaynakta ararız. Reklamlar ve “sponsorlu” diye işaretli sonuçlar kaynak değildir.", b: "c" },
    { img: "21-arastir.png", alt: "ETKİNLİK 1. Sesli asistanlar hangi girdiyi kullanır? Ara. Konunun adıyla ara: sesli asistan nedir. İncele. Sayfayı aç: kim yazmış, ne zaman, reklam mı? İşaretle. Her sonuç güvenilir mi, güvenilmez mi? Sonucu gör ve kaydet. Bulduğunu ve iki sitenin adını defterine yaz. Arama internetsiz çalışır, sonuçlar örnektir. Sonucunu görünce bilgi yarışması açılır.", b: "c" },
    { img: "22-bilgi-yarismasi.png", alt: "ETKİNLİK 2. Bilgi yarışması. Adını yaz. Araştırmanın altında adını yaz, Başla'ya tıkla. 8 soru. Her soru için 1 dakikan var. Hızlı ve doğru. Hızlı doğru cevap daha çok puan getirir. Puanını göster. Bitince puanını öğretmenine göster. Yanlış cevapta puan yok. Her sorudan sonra doğru cevabı ve nedenini oku.", b: "ç", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Girdi</mark>: yapay zekâya öğrenmesi ya da işlemesi için verilen her türlü veri. Türleri: <mark>metin</mark>, <mark>görsel</mark>, <mark>ses</mark>, <mark>sayısal veri</mark>, <mark>sensör verisi</mark>.", b: "b" },
    { t: "Yapay zekâ <mark>girdi → öğrenme → model → çıktı</mark> sırasıyla çalışır. <mark>Çöp girerse çöp çıkar</mark>: girdi doğru, güncel ve konuya uygun olmalı.", b: "c" },
    { t: "Yapay zekâya girdi olarak <mark>doğru bilgi</mark> veririz; <mark>yanlış bilgi</mark> ve <mark>kişisel görüş</mark> vermeyiz.", b: "c" },
    { t: "Bilgi toplama: <mark>aracı belirle</mark>, <mark>bul</mark>, <mark>doğrula</mark> (ikinci kaynak), <mark>kaydet</mark>.", b: "a" },
    { t: "Bulduklarımızı <mark>düzenli bir şekilde kaydederiz</mark>: ne aradık, iki sitenin adı, <mark>iki site aynı şeyi söylüyor mu?</mark>, kararımız", b: "ç" }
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
    { h: "Doğru ve güvenilir girdi" },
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
