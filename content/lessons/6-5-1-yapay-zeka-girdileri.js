/* 6. Sınıf · Tema 5 · BTY.6.5.1 Yapay zekâ girdileri hakkında bilgi toplayabilme
   Süreç bileşenleri: a) bilgiye ulaşmak için kullanacağı araçları belirler  b) araçları kullanarak bilgileri bulur
   c) ulaşılan bilgileri doğrular  ç) ulaşılan bilgileri kaydeder
   1. ders: girdi kavramı, girdi türleri, doğru ve güvenilir girdi, doğru bilgi / yanlış bilgi / kişisel görüş (tüm sınıfla, parmak kaldırarak).
   2. ders: dört adımda bilgi toplama; öğretmen bir iddiayı tahtada araştırarak gösterir, ikinci iddia sınıfça araştırılır (parmak kaldırarak).
   Ardından her öğrenci kendi bilgisayarında puanlı bilgi yarışmasını oynar (9 soru, 1'er dakika); yarışmadan sonra bilgisayarına rastgele düşen
   araştırmacı görevini gerçek bir arama motorunda yapar (ara, site bul, kontrol et, kaydet).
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

  // Etkinlik: puanlı bilgi yarışması (assets/puanli.js). Her öğrenci kendi bilgisayarında, kendi hızında; internet gerekmez.
  uygulama: { tur: "puanli", sure: 60,
    aciklama: "Bilgi yarışması! Adını yaz ve başla. 9 soru, her soru için 1 dakika. Ne kadar hızlı doğru cevap verirsen o kadar çok puan alırsın. Yarışmadan sonra seni bir araştırmacı görevi bekliyor.",
    sorular: [
      { q: "Yapay zekânın ne olduğunu öğrenmek istiyorsun. Arama motoruna nasıl bir ifade yazarsın?", opts: ["yapay zekâ nedir", "bilgisayar oyunları", "en güzel robot oyuncak", "telefon fiyatları"], ok: 0, why: "Konunun adını yazıp \"nedir\" eklersek konuyu anlatan sayfalara ulaşırız." },
      { q: "Arama yaptığında karşına yapay zekâ ile ilgili birçok sonuç çıktı. Hangisinin araştırma konunla daha ilgili olduğuna nasıl karar verirsin?", opts: ["En üstteki sonucu seçerim", "Başlığı ve kısa açıklamayı okuyup konumla ilgili olanı seçerim", "En renkli sonucu seçerim", "\"Sponsorlu\" yazan sonucu seçerim"], ok: 1, why: "Sonucun başlığı ve altındaki kısa açıklama, sayfanın konunla ilgili olup olmadığını gösterir. \"Sponsorlu\" sonuçlar reklamdır." },
      { q: "Yapay zekânın günlük hayatta nerelerde kullanıldığını araştırıyorsun. Daha doğru sonuçlara ulaşmak için nasıl bir arama yaparsın?", opts: ["yapay zekâ", "günlük hayat", "yapay zekâ günlük hayatta nerelerde kullanılır", "robot"], ok: 2, why: "Aradığımızı anahtar kelimelerle açıkça yazarsak sonuçlar konumuza daha uygun olur." },
      { q: "Arama sonuçlarında aynı konuyla ilgili farklı internet siteleri çıktı. İhtiyacın olan bilgiyi bulmak için ne yaparsın?", opts: ["Rastgele bir siteye girerim", "Yalnızca ilk siteye bakarım", "Reklamı en çok olan siteyi seçerim", "Sitelere göz atar, aradığım bilgiyi içeren güvenilir siteyi seçerim"], ok: 3, why: "Sayfaların başlıklarına göz atar, bilgiyi içeren ve kimin yazdığı belli olan siteyi seçeriz." },
      { q: "Aradığın bilgiyi bulamadığında nasıl bir yol izlersin?", opts: ["Farklı anahtar kelimelerle ya da başka bir araçla yeniden ararım", "Araştırmayı bırakırım", "Bilgiyi kendim uydururum", "Aynı aramayı tekrar tekrar yaparım"], ok: 0, why: "Farklı kelimeler denemek ya da e-ansiklopedi gibi başka bir araç kullanmak yeni sonuçlar getirir." },
      { q: "Bir internet sitesinde yapay zekânın insanlardan daha akıllı olduğu yazıyor. Bu bilginin doğruluğunu nasıl araştırırsın?", opts: ["Siteye hemen inanırım", "Arkadaşlarımla paylaşırım", "Bilgiyi başka güvenilir kaynaklarda da ararım", "Sitenin rengine bakarım"], ok: 2, why: "Bir bilgiyi tek siteye bakarak kabul etmeyiz. Kimin yazdığına bakar, başka güvenilir kaynaklarla karşılaştırırız." },
      { q: "Bulduğun iki internet sitesinde birbirinden farklı bilgiler var. Hangi bilginin doğru olduğuna nasıl karar verirsin?", opts: ["Daha uzun yazılmış olana inanırım", "İlk okuduğuma inanırım", "Hoşuma gidene inanırım", "Kimin ve ne zaman yazdığına bakar, üçüncü bir güvenilir kaynakla karşılaştırırım"], ok: 3, why: "Kaynaklar uyuşmazsa yazarına ve tarihine bakar, başka bir güvenilir kaynakla karşılaştırırız." },
      { q: "Araştırmanda kullanacağın bir bilgiyi buldun. Daha sonra tekrar ulaşabilmek için ne yaparsın?", opts: ["Aklımda tutmaya çalışırım", "Bilgiyi ve sitenin adresini düzenli bir şekilde kaydederim", "Tarayıcıyı kapatırım", "Hiçbir şey yapmam, sonra yine ararım"], ok: 1, why: "Bilgiyi ve sitenin adresini kaydedersek ya da sayfayı yer imlerine eklersek sonra kolayca ulaşırız." },
      { q: "Araştırmanda kullandığın internet sitesinin adını neden kaydetmelisin?", opts: ["Sayfa dolsun diye", "Site sahibi istediği için", "Bilginin nereden geldiğini göstermek ve gerektiğinde yeniden kontrol edebilmek için", "Yazı daha uzun görünsün diye"], ok: 2, why: "Kaynağı yazarsak bilginin nereden geldiği bellidir; gerektiğinde tekrar bakıp kontrol ederiz." }
    ],
    // Araştırmacı görevi: yarışmadan sonra, her bilgisayara rastgele bir konu (gerçek arama motorunda, ayrı sekmede)
    gorev: { baslik: "Araştırmacı görevi",
      konular: [
        { t: "Yapay zekânın yüz tanıma sistemlerinde nasıl kullanıldığını araştır.", ara: "yüz tanıma sistemi nedir" },
        { t: "Yapay zekânın çeviri uygulamalarında nasıl kullanıldığını araştır.", ara: "makine çevirisi nedir" },
        { t: "Yapay zekânın sesli asistanlarda nasıl kullanıldığını araştır.", ara: "sesli asistan nedir" },
        { t: "Yapay zekânın müzik ve video öneri sistemlerinde nasıl kullanıldığını araştır.", ara: "öneri sistemi nedir" },
        { t: "Yapay zekânın akıllı saatlerde nasıl kullanıldığını araştır.", ara: "akıllı saat nasıl çalışır" },
        { t: "Yapay zekânın sürücüsüz arabalarda nasıl kullanıldığını araştır.", ara: "sürücüsüz araba nedir" },
        { t: "Yapay zekânın hava durumu tahmininde nasıl kullanıldığını araştır.", ara: "yapay zekâ hava tahmini" },
        { t: "Yapay zekânın sağlıkta, hastanelerde nasıl kullanıldığını araştır.", ara: "yapay zekâ sağlıkta nasıl kullanılır" }
      ],
      adimlar: [
        { t: "Arama motorunu aç.", y: "Tarayıcıda yeni bir sekme aç (Ctrl+T) ve bir arama motoruna git. Bu sayfayı kapatma." },
        { t: "Konuyla ilgili bir arama yap.", y: "Görev cümlesini olduğu gibi yazma, konunun adını yaz. Örnek: {ara}. Sosyal medya ya da alışveriş sonuçları çıkarsa sonuna \"vikipedi\" ekle." },
        { t: "Araştırmana uygun bir internet sitesi bul.", y: "\"Sponsorlu\" sonuçları ve sosyal medyayı atla. Başlığı ve kısa açıklaması konuna uyan, kimin yazdığı belli bir site seç." },
        { t: "Bulduğun bilginin güncel ve güvenilir olup olmadığını kontrol et.", y: "Kim yazmış? Ne zaman yazılmış? İkinci bir site de aynı şeyi söylüyor mu?" },
        { t: "Bilgiyi ve yararlandığın sitenin adını kaydet.", y: "Yapay zekâ burada ne yapıyor, hangi girdileri kullanıyor? Bir iki cümleyle kendi sözlerinle yaz." }
      ] } },

  activities: {
    lab: {
      title: "Bilgi yarışması ve araştırmacı görevi", b: ["a", "b", "c", "ç"],
      goal: "Önce 9 soruluk bilgi yarışmasını oyna. Sonra bilgisayarına düşen araştırmacı görevini gerçek bir arama motorunda yap: ara, site bul, kontrol et, kaydet.",
      needs: ["Her iki öğrenciye bir bilgisayar", "Tarayıcı (Firefox ya da Chrome)", "Araştırmacı görevi için internet", "Üyelik gerekmez"],
      steps: [
        "Etkinlik bölümünde adını yaz ve Başla'ya tıkla. Her soru için 1 dakikan var.",
        "Soruyu oku, dört şıktan birine tıkla. Doğru cevabı ve nedenini okuyup Sonraki soru'ya geç.",
        "Yarışma bitince puanının altında araştırmacı görevin çıkar. Her bilgisayara farklı bir konu düşebilir.",
        { t: "Yeni bir sekmede arama motorunu aç. Etkinlik sayfasını kapatma.", pardus: "Firefox'ta Ctrl+T ile yeni sekme aç, adres çubuğuna bir arama motorunun adını yaz.", windows: "Chrome'da Ctrl+T ile yeni sekme aç, adres çubuğuna bir arama motorunun adını yaz." },
        "Görevdeki adımları sırayla yap, her birini bitirince Yaptım'a tıkla.",
        "Bulduğun bilgiyi ve sitenin adını kutulara yaz. Görev tamam yazınca öğretmenine göster."
      ]
    },
    tahta: {
      title: "İddiayı sınıfça araştırıyoruz", b: ["a", "b", "c", "ç"],
      goal: "Sınıfça bir iddiayı araştır, iki siteyle kanıtla ve sonucu tahtaya yaz.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "İnternet bağlantısı"],
      steps: [
        "Öğretmen iddiayı okur. Sınıf tahmin eder: doğru mu, yanlış mı? Parmak kaldırarak oylanır.",
        "Bir öğrenci konunun adını söyler (\"… nedir?\"), öğretmen arama kutusuna yazar. Sınıf açılacak sonucu seçer ve nedenini söyler.",
        "İkinci bir site açılır. Sınıf karşılaştırır: iki site aynı şeyi söylüyor mu?",
        "Öğretmen kararı ve iki sitenin adını tahtaya yazar. Tahmin doğru çıktı mı, konuşulur.",
        "Sonra bilgi yarışması tahtada sınıfça oynanabilir: öğrenciler cevabı parmakla (1-2-3-4) gösterir."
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
    { m: 6, h: "Öğretmen gösterir", d: "Öğretmen tahtada \"Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle öğrenir.\" iddiasını araştırır ve sesli düşünür (21. slayt): iddiayı olduğu gibi yazmaz, konunun adıyla arar (\"makine çevirisi nedir\"); ilk sonuç reklam mı, bu siteyi kim yazmış, ikinci site ne diyor? Kararı (doğru) ve iki sitenin adını tahtaya yazar. Sık hatalar: ilk sonuca güvenmek, reklamı kaynak sanmak, tek kaynakla yetinmek." },
    { m: 5, h: "Sınıfça araştıralım", d: "\"Akıllı saatler attığın adımları kamerayla sayar.\" (22. slayt). Sınıf önce parmak kaldırarak tahmin eder. Öğrenciler arama kelimesini (\"adımsayar nedir\"), açılacak siteyi ve ikinci siteyi söyler, öğretmen tahtada arar. Cevap: yanlış; akıllı saat adımları hareket sensörüyle (ivmeölçer) sayar." },
    { m: 10, h: "Bilgi yarışması", d: "Kurallar (23. slayt). Her öğrenci (bilgisayarda ikiyse ikili) Etkinlik bölümünde adını yazar ve 9 soruluk yarışmayı kendi hızında oynar: her soru 1 dakika, hızlı ve doğru cevap daha çok puan. İnternet gerekmez." },
    { m: 12, h: "Araştırmacı görevi", d: "24. slayt. Yarışma bitince puanın altında her bilgisayara rastgele bir araştırma konusu düşer (yüz tanıma, çeviri, sesli asistan, öneri sistemi, akıllı saat, sürücüsüz araba, hava tahmini, sağlık). Öğrenciler yeni sekmede gerçek bir arama motorunda beş adımı uygular: arama motorunu aç, konunun adıyla ara, uygun site bul, güncel ve güvenilir mi kontrol et, bilgiyi ve sitenin adını görevin altındaki kutulara kaydet. Öğretmen dolaşır: arama kelimesine, seçilen siteye ve yazılan site adına bakar." },
    { m: 3, h: "Kapanış", d: "Birkaç bilgisayar farklı konulardan ne bulduğunu söyler: yapay zekâ orada hangi girdiyi kullanıyor, hangi siteden öğrendin? \"Bir bilgiyi neden ikinci bir siteden kontrol ederiz?\" Deftere yaz bölümü evde ya da sonraki dersin başında." }
  ],
  assessment: {
    tool: "Gözlem, bilgi yarışması puanları ve araştırmacı görevi kayıtları",
    items: [
      "Yapay zekâ girdileri hakkında bilgi aramak için arama motoru, e-ansiklopedi ve resmî siteler gibi uygun araçları belirler. (a)",
      "Bir yapay zekâ uygulamasının girdileri hakkındaki bir iddiayla ilgili bilgiyi bulmak için arama kelimesi ve site önerir. (b)",
      "Bulduğu bilgiyi ikinci bir güvenilir kaynakla karşılaştırarak doğrular. (c)",
      "Bulduğu bilgileri düzenli biçimde kaydeder. (ç)"
    ]
  },
  teacherNotes: [
    "Laboratuvarda güvenli arama (SafeSearch) ayarının açık olduğunu kontrol edin.",
    "Gündelik sorular sosyal medya ve alışveriş sonuçları getirebilir. Konunun adıyla aratın: \"makine çevirisi nedir\", \"adımsayar nedir\". Gerekirse sonuna \"vikipedi\" eklenir.",
    "Öğrenciler yapay zekâ sohbet aracı kullanmaz; çoğu üyelik ister. Sohbet aracının cevabının da doğrulanması gerektiği yalnızca konuşulur.",
    "Bilgi yarışması internet gerektirmez; her bilgisayar kendi puanını tutar, sayfa yenilense de kaldığı yerden sürer. Bilgisayarlar birbirini görmez: bitirenlerin puanına dolaşarak bakın.",
    "Araştırmacı görevi yarışma bitince puanın altında çıkar ve internet ister. Konu her bilgisayara rastgele düşer (8 konu) ve o bilgisayarda saklanır: sayfa yenilense ya da yarışma yeniden oynansa da değişmez. Yan yana bilgisayarlar çoğunlukla farklı konu alır, bu yüzden kapanışta farklı konular dinlenir. Öğrencinin yazdığı bilgi ve site adı yalnızca o bilgisayarın tarayıcısında kalır; dolaşırken okuyun.",
    "7. slayttaki video (71 sn) seslidir: akıllı tahtanın hoparlörünü önceden açın. Video, tanım ve akış slaytlarında anlatılanları kedi örneğiyle toplar; sonra \"Videoda girdi neydi, çıktı neydi?\" diye sorun.",
    "Bu derste Mini test ve sunum sonu soruları yok; ders bilgi yarışması ve araştırmacı göreviyle biter. Ölçme gözlem, yarışma puanları ve görev kayıtlarıyla yapılır."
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
    { img: "18-adimlar.png", alt: "BİLGİ TOPLAMA. Dört adımda bilgi toplarız. 1. Aracı belirle. Bilgiyi nerede arayacağım? 2. Bilgiyi bul. Seçtiğim araçla ararım. 3. Doğrula. İkinci bir güvenilir kaynakla karşılaştırırım. 4. Kaydet. Bulduklarımı düzenli bir şekilde kaydederim." },
    { img: "19-araclar.png", alt: "1. ARACI BELİRLE. Bilgiyi nerede arayabiliriz? Arama motoru. Anahtar kelimelerle sayfaları buluruz. E-ansiklopedi. Kavramların anlamını ve temel bilgileri öğreniriz. Resmî web siteleri. Kurumların kendi sitelerinde güvenilir bilgi. Yapay zekâ sohbet aracı. Hızlı cevap verir ama cevabı mutlaka doğrularız.", b: "a" },
    { img: "20-dogrula.png", alt: "3. DOĞRULA. Bilgiyi nasıl doğrularız? Kim yazmış? Bir kurum ya da uzman mı, adı belli mi? Ne zaman yazılmış? Bilgi güncel mi? Başka kaynak ne diyor? Aynı bilgiyi ikinci bir güvenilir kaynakta ararız. Reklamlar ve “sponsorlu” diye işaretli sonuçlar kaynak değildir.", b: "c" },
    { img: "21-ornek-iddia.png", alt: "ÖNCE BEN GÖSTEREYİM. Örnek iddia. İddia: Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle öğrenir. Doğru mu, yanlış mı? Kanıtla: 1. Konunun adıyla arayın: iddiayı olduğu gibi yazmayın, konunun adını ve nedir yazın. 2. İki site açın: iki farklı site, kimin yazdığı belli. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararı ve iki sitenin adını yazın.", b: "b" },
    { img: "22-iddia-1.png", alt: "SINIFÇA ARAŞTIRALIM. Doğru mu, yanlış mı? İddia: Akıllı saatler attığın adımları kamerayla sayar. Kanıtla: 1. Konunun adıyla arayın: iddiayı olduğu gibi yazmayın, konunun adını ve nedir yazın. 2. İki site açın: iki farklı site, kimin yazdığı belli. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararı ve iki sitenin adını yazın.", b: "ç" },
    { img: "23-bilgi-yarismasi.png", alt: "ETKİNLİK. Bilgi yarışması. Adını yaz. Etkinlik bölümünde adını yaz, Başla'ya tıkla. 9 soru. Her soru için 1 dakikan var. Hızlı ve doğru. Hızlı doğru cevap daha çok puan getirir. Puanını göster. Bitince puanını öğretmenine göster. Yanlış cevapta puan yok. Her sorudan sonra doğru cevabı ve nedenini oku.", b: "c" },
    { img: "24-arastirmaci.png", alt: "YARIŞMADAN SONRA. Araştırmacı görevi. 1. Arama motorunu aç. Yeni sekmede. 2. Konuyla ilgili ara. Konunun adıyla: … nedir? 3. Uygun site bul. Reklamı ve sosyal medyayı atla. 4. Kontrol et. Güncel mi, güvenilir mi? 5. Kaydet. Bilgiyi ve sitenin adını yaz. Her bilgisayara rastgele bir konu düşer. Görev, yarışma bitince puanının altında çıkar.", b: "ç", end: true }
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
