/* 6. sınıf 14. hafta · BTY.6.5.1 Yapay zekâ girdileri hakkında bilgi toplayabilme (a, b, c, ç)
   1. ders: yapay zekâ neyle öğrenir (girdi, girdi türleri, iyi girdi, doğru bilgi / yanlış bilgi / kişisel görüş)
   2. ders: girdiler hakkında bilgi toplama (aracı belirle, bul, doğrula, kaydet) ve ikili araştırma */
(function () {
  var CUMLE = [
    "Kaktüsler çöl iklimine uyum sağlar.",
    "Mantarlar bir bitki türüdür.",
    "En güzel mevsim ilkbahardır.",
    "Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar.",
    "Örümcekler birer böcektir.",
    "Ayçiçeği en sevdiğim çiçektir."
  ];
  var satir = function (no, metin) {
    return '<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:20px;padding:14px 24px"><div style="width:52px;height:52px;border-radius:50%;background:#1B2440;color:#fff;font-family:Fredoka;font-weight:600;font-size:30px;display:flex;align-items:center;justify-content:center;flex:none">' + no + '</div><div style="font-size:32px;color:#1B2440">' + metin + "</div></div>";
  };
  var cip = function (no, ad, renk) {
    return '<div style="display:flex;align-items:center;gap:12px;font-family:Fredoka;font-weight:600;font-size:30px;color:' + renk + '"><span style="width:46px;height:46px;border-radius:50%;background:' + renk + ';color:#fff;display:flex;align-items:center;justify-content:center">' + no + "</span>" + ad + "</div>";
  };
  var avci = '<div style="display:flex;gap:40px;justify-content:center;margin-bottom:22px">' + cip(1, "Doğru bilgi", "#2F7F45") + cip(2, "Yanlış bilgi", "#D94A2B") + cip(3, "Kişisel görüş", "#6448D1") + "</div>" +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">' + CUMLE.map(function (c, i) { return satir(String.fromCharCode(65 + i), c); }).join("") + "</div>";

  var sutun = function (renk, acik, bas, maddeler) {
    return '<div style="background:' + acik + ';border-radius:26px;padding:26px 30px"><div style="font-family:Fredoka;font-weight:600;font-size:38px;color:' + renk + ';margin-bottom:16px">' + bas + "</div>" +
      maddeler.map(function (m) { return '<div style="background:#fff;border-radius:16px;padding:14px 20px;font-size:28px;color:#1B2440;margin-top:12px">' + m + "</div>"; }).join("") + "</div>";
  };
  var cevap = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:26px">' +
    sutun("#2F7F45", "#E3F1E6", "Doğru bilgi", ["A. Kaktüsler çöl iklimine uyum sağlar.", "D. Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar."]) +
    sutun("#D94A2B", "#FBE3DD", "Yanlış bilgi", ["B. Mantarlar bitki değildir; ayrı bir canlı grubudur.", "E. Örümcekler böcek değildir; böceklerin 6, örümceklerin 8 bacağı vardır."]) +
    sutun("#6448D1", "#E6E0FA", "Kişisel görüş", ["C. En güzel mevsim ilkbahardır.", "F. Ayçiçeği en sevdiğim çiçektir."]) + "</div>";

  var hucre = function (t, bas) { return '<td style="border:2px solid #C9D3E3;padding:14px 16px;font-size:25px;' + (bas ? "background:#1B2440;color:#fff;font-weight:700" : "background:#fff;color:#1B2440") + '">' + t + "</td>"; };
  var tablo = '<table style="border-collapse:collapse;width:100%;border-radius:18px;overflow:hidden">' +
    "<tr>" + ["Uygulama", "Girdi türü", "Örnek girdi", "Kaynak 1", "Kaynak 2", "Bilgiler uyuşuyor mu?"].map(function (t) { return hucre(t, true); }).join("") + "</tr>" +
    "<tr>" + ["Çeviri uygulaması", "Metin", "Türkçe cümleler ve İngilizce karşılıkları", "Bir e-ansiklopedi", "Resmî bir bilim sitesi", "Evet"].map(function (t) { return hucre(t); }).join("") + "</tr>" +
    "<tr>" + ["Sesli asistan", "?", "?", "?", "?", "?"].map(function (t) { return hucre(t); }).join("") + "</tr>" +
    "<tr>" + ["Sizin uygulamanız", "", "", "", "", ""].map(function (t) { return hucre(t); }).join("") + "</tr></table>";

  window.DESTE = { id: "6-5-1-yapay-zeka-girdileri", hafta: 14, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Yapay Zekâ Girdileri", alt: "Yapay zekâ neyle öğrenir? · Girdiler hakkında bilgi toplama", ill: "yapayzeka" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Telefon yüzünü nereden tanıyor?", adimlar: [
      { ill: "telefon", b: "Kilitli telefon", p: "Ekrana bakarsın", renk: "blue" },
      { ill: "kamera", b: "Kamera yüzünü görür", p: "Yüzünü fotoğraflar", renk: "purple" },
      { ill: "tamam", b: "Kilit açılır", p: "Seni tanıdı", renk: "green" }
    ], not: "Telefon seni tanıyabilmek için önce bir şeyler öğrenmiş olmalı. Neyle öğrendi?" },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 3, kartlar: [
      { ill: "yapayzeka", b: "Girdi nedir?", p: "Yapay zekâ neyle öğrenir?", renk: "blue" },
      { ill: "tamam", b: "İyi girdi", p: "Doğru bilgi, yanlış bilgi, kişisel görüş", renk: "green" },
      { ill: "arama", b: "Bilgi toplama", p: "Aracı belirle, bul, doğrula, kaydet", renk: "purple" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "blue", baslik: "Yapay Zekâ Neyle Öğrenir?", alt: "Girdi, öğrenme, model, çıktı", ill: "robot" },
    { site: { video: "yz-nasil-ogrenir.mp4", webm: "yz-nasil-ogrenir.webm", poster: "video-kapak.jpg", alt: "Video: Yapay zekâ neyle öğrenir? (71 saniye, sesli ve altyazılı). Telefon yüzü tanıyıp kilidi açıyor: bunu ona kim öğretti? Kimse kural yazmadı, yapay zekâ örneklerden öğrenir. Küçük bir çocuk kediyi defalarca görür ve her seferinde bu bir kedi diye duyar; sonra hiç görmediği bir kediyi de tanır. Yapay zekâya verilen örneklere girdi denir: altında kedi ya da köpek yazan binlerce fotoğraf. Yapay zekâ kulak, bıyık, kuyruk gibi ortak özellikleri bulur; buna öğrenme denir. Öğrendiklerini bir modelde toplar. Yeni bir fotoğraf gösterilince model bu bir kedi der; bu cevaba çıktı denir. Girdi, öğrenme, model, çıktı: yapay zekâ aldığı girdi kadar iyi öğrenir. Telefon da yüzünü kurulumda farklı açılardan gösterilen fotoğraflarla öğrendi; onlar telefonun girdisiydi." } },
    { tip: "yan", ad: "tanim", ust: "Kavramlar", baslik: "Yapay zekâ ve girdi", ill: "yapayzeka", tanimlar: [
      { t: "Yapay zekâ: bilgisayarların görüntü tanıma, çeviri yapma, öneri sunma gibi normalde insan zekâsı gerektiren işleri yapmasını sağlayan teknolojidir.", renk: "blue" },
      { t: "Girdi: yapay zekâya öğrenmesi ya da işlemesi için verilen metin, görsel, ses, sayı gibi her türlü veridir.", renk: "purple" }
    ] },
    { tip: "akis", ad: "ogrenme", ust: "Öğrenme", baslik: "Yapay zekâ nasıl öğrenir?", adimlar: [
      { ill: "resim", b: "1. Girdi", p: "Örnekler verilir", renk: "blue" },
      { ill: "buyutec", b: "2. Öğrenme", p: "Örneklerdeki benzerlikler bulunur", renk: "purple" },
      { ill: "yapayzeka", b: "3. Model", p: "Öğrendikleriyle bir model oluşur", renk: "teal" },
      { ill: "tamam", b: "4. Çıktı", p: "Yeni bir durumda sonuç üretir", renk: "green" }
    ], not: "Videodaki çocuk kediyi örneklerden tanımayı öğrendi. Yapay zekâ da verilen girdilerle öğrenir." },
    { tip: "kartlar", ad: "turler", ust: "Girdi türleri", baslik: "Yapay zekâya hangi girdiler verilir?", kolon: 5, kartlar: [
      { ill: "yazi", b: "Metin", p: "Sohbet robotuna yazılan soru", renk: "blue" },
      { ill: "resim", b: "Görsel", p: "Yüz tanımaya verilen fotoğraf", renk: "purple" },
      { ill: "mikrofon", b: "Ses", p: "Sesli asistana söylenen komut", renk: "coral" },
      { ill: "grafik", b: "Sayısal veri", p: "Hava sıcaklığı ölçümleri", renk: "teal" },
      { ill: "saat", b: "Sensör verisi", p: "Akıllı saatin hareket sensörü", renk: "green" }
    ] },
    { tip: "kartlar", ad: "hangi-tur", ust: "Söz sende", baslik: "Hangi girdi türü? Parmağınla göster", kolon: 5, kartlar: [
      { b: "1", p: "Çeviri uygulamasına bir cümle yazmak", renk: "beyaz" },
      { b: "2", p: "Telefonun kilidini yüzünle açmak", renk: "beyaz" },
      { b: "3", p: "Sesli asistana \"Yarın hava nasıl?\" demek", renk: "beyaz" },
      { b: "4", p: "Akıllı saatin attığın adımları sayması", renk: "beyaz" },
      { b: "5", p: "Son 10 yılın yağış miktarları", renk: "beyaz" }
    ], not: "1 parmak: metin · 2 parmak: görsel · 3 parmak: ses · 4 parmak: sayısal veri · 5 parmak: sensör verisi" },
    { tip: "kartlar", ad: "hangi-tur-cevap", ust: "Cevaplar", baslik: "Hangi girdi türü?", kolon: 5, kartlar: [
      { ill: "yazi", b: "Metin", p: "Çeviri uygulamasına bir cümle yazmak", renk: "blue" },
      { ill: "resim", b: "Görsel", p: "Telefonun kilidini yüzünle açmak", renk: "purple" },
      { ill: "mikrofon", b: "Ses", p: "Sesli asistana \"Yarın hava nasıl?\" demek", renk: "coral" },
      { ill: "saat", b: "Sensör verisi", p: "Akıllı saatin attığın adımları sayması", renk: "green" },
      { ill: "grafik", b: "Sayısal veri", p: "Son 10 yılın yağış miktarları", renk: "teal" }
    ] },
    { tip: "bolum", ad: "b2", no: 2, renk: "green", baslik: "İyi Girdi", alt: "Çok veri yetmez, doğru veri gerekir", ill: "tamam" },
    { tip: "karsi", ad: "miktar", ust: "Veri miktarı", baslik: "Bitkileri tanıyan bir yapay zekâ",
      sol: { renk: "coral", ill: "yanlis", b: "100 bitki resmi", maddeler: ["Az sayıda örnek", "Bitkileri sık sık karıştırır"] },
      sag: { renk: "green", ill: "tamam", b: "500.000 doğru etiketli resim", maddeler: ["Çok sayıda ve çeşitli örnek", "Bitkileri daha doğru tanır"] },
      not: "Peki resimler çok ama etiketleri yanlışsa ne olur?" },
    { tip: "yan", ad: "kedi", ust: "Söz sende", baslik: "1000 kedi fotoğrafı", ill: "resim", tanimlar: [
      { t: "Bir yapay zekâya 1000 kedi fotoğrafı veriliyor. Ama fotoğrafların yarısının altında \"köpek\" yazıyor.", renk: "coral" },
      { t: "1. Yapay zekâ bu fotoğraflardan doğru şeyler öğrenebilir mi?", renk: "blue" },
      { t: "2. Fotoğraf çok olduğu hâlde neden yanlış sonuç verebilir?", renk: "blue" },
      { t: "3. Fotoğrafların doğru etiketlenmesi neden önemli?", renk: "blue" }
    ] },
    { tip: "karsi", ad: "cop", ust: "Çöp girerse çöp çıkar", baslik: "Girdi nasılsa sonuç da öyle olur",
      sol: { renk: "coral", ill: "yanlis", b: "Hatalı girdi", maddeler: ["Yanlış etiket", "Eski bilgi", "Konuyla ilgisiz veri", "Sonuç: yanlış cevap"] },
      sag: { renk: "green", ill: "tamam", b: "İyi girdi", maddeler: ["Doğru etiket", "Güncel bilgi", "Çeşitli ve güvenilir kaynaklar", "Sonuç: doğru cevap"] },
      not: "Çok veri vermek tek başına yetmez. Veriler doğru, güncel ve konuya uygun olmalı." },
    { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Girdi Avcıları", alt: "Doğru bilgi mi, yanlış bilgi mi, kişisel görüş mü?", ill: "buyutec" },
    { tip: "kartlar", ad: "bilgi-turleri", ust: "Her bilgi iyi bir girdi midir?", baslik: "Üç tür ifade", kolon: 3, kartlar: [
      { ill: "tamam", b: "Doğru bilgi", p: "Güvenilir kaynaklarda yer alır, kanıtlanabilir", renk: "green" },
      { ill: "yanlis", b: "Yanlış bilgi", p: "Bilimsel olarak hatalı ya da yanıltıcıdır", renk: "coral" },
      { ill: "dusunce", b: "Kişisel görüş", p: "Bir kişinin beğenisine ve düşüncesine dayanır", renk: "purple" }
    ], not: "Bitkileri tanıyan bir yapay zekâya girdi olarak yalnızca doğru bilgileri vermeliyiz." },
    { tip: "serbest", ad: "avcilar", ust: "Girdi avcıları", baslik: "Bu cümle hangisi? Parmağınla göster", html: avci,
      altEk: "1 parmak doğru bilgi, 2 parmak yanlış bilgi, 3 parmak kişisel görüş. A. " + CUMLE[0] + " B. " + CUMLE[1] + " C. " + CUMLE[2] + " D. " + CUMLE[3] + " E. " + CUMLE[4] + " F. " + CUMLE[5] },
    { tip: "serbest", ad: "avcilar-cevap", ust: "Cevaplar", baslik: "Yapay zekâya hangilerini girdi olarak veririz?", html: cevap,
      not: "Yalnızca doğru bilgileri. Yanlış bilgi yapay zekâyı yanıltır, kişisel görüş ise herkes için doğru değildir.",
      altEk: "Doğru bilgi: A. Kaktüsler çöl iklimine uyum sağlar. D. Bitkiler besin üretmek için güneş ışığına ihtiyaç duyar. Yanlış bilgi: B. Mantarlar bitki değildir; ayrı bir canlı grubudur. E. Örümcekler böcek değildir; böceklerin 6, örümceklerin 8 bacağı vardır. Kişisel görüş: C. En güzel mevsim ilkbahardır. F. Ayçiçeği en sevdiğim çiçektir." },
    { tip: "bolum", ad: "b4", no: 4, renk: "coral", baslik: "Girdiler Hakkında Bilgi Toplama", alt: "Aracı belirle, bul, doğrula, kaydet", ill: "arama" },
    { tip: "akis", ad: "adimlar", ust: "Bilgi toplama", baslik: "Dört adımda bilgi toplarız", adimlar: [
      { ill: "liste", b: "1. Aracı belirle", p: "Bilgiyi nerede arayacağım?", renk: "blue" },
      { ill: "arama", b: "2. Bilgiyi bul", p: "Seçtiğim araçla ararım", renk: "purple" },
      { ill: "guvenilir", b: "3. Doğrula", p: "İkinci bir güvenilir kaynakla karşılaştırırım", renk: "green" },
      { ill: "tablo", b: "4. Kaydet", p: "Bulduklarımı tabloya yazarım", renk: "coral" }
    ] },
    { tip: "kartlar", ad: "araclar", ust: "1. Aracı belirle", baslik: "Bilgiyi nerede arayabiliriz?", b: "a", kolon: 4, kartlar: [
      { ill: "arama", b: "Arama motoru", p: "Anahtar kelimelerle sayfaları buluruz", renk: "blue" },
      { ill: "kitaplik", b: "E-ansiklopedi", p: "Kavramların anlamını ve temel bilgileri öğreniriz", renk: "teal" },
      { ill: "site", b: "Resmî web siteleri", p: "Kurumların kendi sitelerinde güvenilir bilgi", renk: "purple" },
      { ill: "yapayzeka", b: "Yapay zekâ sohbet aracı", p: "Hızlı cevap verir ama cevabı mutlaka doğrularız", renk: "coral" }
    ] },
    { tip: "kartlar", ad: "dogrula", ust: "3. Doğrula", baslik: "Bilgiyi nasıl doğrularız?", b: "c", kolon: 3, kartlar: [
      { ill: "buyutec", b: "Kim yazmış?", p: "Bir kurum ya da uzman mı, adı belli mi?", renk: "blue" },
      { ill: "takvim", b: "Ne zaman yazılmış?", p: "Bilgi güncel mi?", renk: "purple" },
      { ill: "terazi", b: "Başka kaynak ne diyor?", p: "Aynı bilgiyi ikinci bir güvenilir kaynakta ararız", renk: "green" }
    ], not: "Reklamlar ve \"sponsorlu\" diye işaretli sonuçlar kaynak değildir." },
    { tip: "kartlar", ad: "uygulamalar", ust: "Araştırma", baslik: "Hangi uygulama, hangi girdi?", b: "b", kolon: 5, kartlar: [
      { ill: "dunya", b: "Çeviri uygulaması", p: "Metin", renk: "blue" },
      { ill: "mikrofon", b: "Sesli asistan", p: "Ses", renk: "coral" },
      { ill: "kamera", b: "Yüz tanıma", p: "Görsel", renk: "purple" },
      { ill: "saat", b: "Akıllı saat", p: "Sensör ve sayısal veri", renk: "green" },
      { ill: "oneri", b: "Öneri sistemi", p: "İzlediğin ve beğendiğin içerikler", renk: "teal" }
    ], not: "1. derste öğrendiğimiz girdi türleri bu uygulamalarda karşımıza çıkıyor." },
    { tip: "serbest", ad: "kaydet", ust: "4. Kaydet", baslik: "Bulduklarımızı tabloya yazalım", b: "ç", html: tablo,
      not: "Çeviri uygulamasını birlikte inceledik, sesli asistanı sınıfça dolduracağız. Sonra sıra sizin uygulamanızda.",
      altEk: "Tablonun sütunları: Uygulama, Girdi türü, Örnek girdi, Kaynak 1, Kaynak 2, Bilgiler uyuşuyor mu? Örnek satır: Çeviri uygulaması, Metin, Türkçe cümleler ve İngilizce karşılıkları, Bir e-ansiklopedi, Resmî bir bilim sitesi, Evet. İkinci satır sesli asistan için sınıfça doldurulacak. Üçüncü satır sizin uygulamanız." },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Görsel", "Ses", "Sensör verisi", "Sayısal veri"], ok: 1, why: "Sesli asistana konuşarak soru sorarız. Mikrofonun kaydettiği ses, yapay zekânın girdisidir." }, h: "Sesli asistana \"Yarın hava nasıl?\" diye sorduğunda yapay zekâya hangi tür girdi verirsin?" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Fotoğraf çok olduğu için kedileri doğru tanır", "Etiketler önemsiz olduğu için hiçbir şey değişmez", "Kedi ile köpeği karıştırabilir, çünkü girdi hatalıdır", "Yalnızca köpekleri tanımayı öğrenir"], ok: 2, why: "Çok veri tek başına yetmez. Etiketler yanlışsa yapay zekâ da yanlış öğrenir: çöp girerse çöp çıkar." }, h: "Bir yapay zekâya 1000 kedi fotoğrafı veriliyor ama yarısının altında \"köpek\" yazıyor. Ne olur?" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Bitkiler güneş ışığına ihtiyaç duyar.", "Kaktüsler çöl iklimine uyum sağlar.", "Mantarlar bir bitki türü değildir.", "Lale dünyanın en güzel çiçeğidir."], ok: 3, why: "\"En güzel\" bir beğenidir, kişiden kişiye değişir. Diğer üçü güvenilir kaynaklarda yer alan doğru bilgilerdir." }, h: "Hangisi kişisel görüştür?" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Aynı bilgiyi ikinci bir güvenilir kaynakta ararım", "İlk çıkan sonuca güvenirim", "Reklamdaki bilgiyi kullanırım", "Bir arkadaşıma sorar, o ne derse kabul ederim"], ok: 0, why: "Bilgiyi doğrulamak için ikinci bir güvenilir kaynakla karşılaştırırız. Bilgiler uyuşmuyorsa üçüncü bir kaynağa bakarız." }, h: "Yapay zekâ girdileri hakkında bir sitede bilgi buldun. Bu bilgiyi nasıl doğrularsın?", b: "c" } },
    { tip: "oz", ad: "oz", maddeler: [
      "Yapay zekânın girdilerle öğrendiğini açıklayabilirim.",
      "Metin, görsel, ses, sayısal veri ve sensör verisine örnek verebilirim.",
      "Doğru bilgiyi, yanlış bilgiyi ve kişisel görüşü ayırt edebilirim.",
      "Yapay zekâ girdileri hakkında bilgi aramak için uygun aracı seçebilirim.",
      "Bulduğum bilgiyi ikinci bir kaynakla doğrulayıp tabloya kaydedebilirim."
    ] }
  ] };
})();
