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

  // "Doğru mu, yanlış mı? Kanıtla!" yarışması: iddia slaytları. Cevaplar öğretmende: örnek yanlış (yüz tanıma kamerayla çalışır), 1 yanlış (hareket sensörü), 2 doğru.
  var simge = {
    yuz: '<svg viewBox="0 0 120 120" width="150" height="150"><rect x="30" y="6" width="60" height="108" rx="12" fill="#1B2440"/><rect x="36" y="18" width="48" height="84" rx="6" fill="#E8F0FF"/><circle cx="60" cy="56" r="17" fill="#F2C29B"/><circle cx="54" cy="53" r="2.4" fill="#1B2440"/><circle cx="66" cy="53" r="2.4" fill="#1B2440"/><path d="M54 62q6 5 12 0" stroke="#1B2440" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M40 36v-8h8M80 36v-8h-8M40 76v8h8M80 76v8h-8" stroke="#6448D1" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>',
    saat: '<svg viewBox="0 0 120 120" width="150" height="150"><rect x="42" y="6" width="36" height="108" rx="12" fill="#2F7F45"/><rect x="28" y="30" width="64" height="60" rx="16" fill="#1B2440"/><path d="M44 60h8l5-12l7 24l5-12h8" stroke="#FFC23D" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    ceviri: '<svg viewBox="0 0 120 120" width="150" height="150"><rect x="6" y="14" width="70" height="44" rx="12" fill="#2F6FD6"/><path d="M22 58l-6 14l18-14z" fill="#2F6FD6"/><text x="41" y="43" font-size="17" font-weight="700" fill="#fff" text-anchor="middle" font-family="Nunito">Merhaba</text><rect x="44" y="62" width="70" height="44" rx="12" fill="#6448D1"/><path d="M98 106l6 12l-18-12z" fill="#6448D1"/><text x="79" y="91" font-size="17" font-weight="700" fill="#fff" text-anchor="middle" font-family="Nunito">Hello</text></svg>'
  };
  var adim = function (no, b, p, renk) { return '<div style="display:flex;gap:18px;align-items:center;background:#fff;border-radius:22px;padding:18px 22px"><span style="flex:none;width:54px;height:54px;border-radius:50%;background:' + renk + ';color:#fff;font:700 30px Fredoka;display:flex;align-items:center;justify-content:center">' + no + '</span><div><div style="font:600 30px Fredoka;color:#1B2440">' + b + '</div><div style="font-size:24px;color:#4A5672">' + p + "</div></div></div>"; };
  var secenek = function (t, renk) { return '<span style="flex:1;text-align:center;border:4px solid ' + renk + ";color:" + renk + ';border-radius:999px;padding:12px 0;font:700 34px Fredoka;background:#fff">' + t + "</span>"; };
  var iddia = function (ic, metin) {
    return '<div style="display:flex;gap:56px;align-items:center">' +
      '<div style="flex:1.45;background:#FFF4D6;border-radius:36px;padding:40px 44px">' +
        '<div style="display:flex;gap:30px;align-items:center"><div style="flex:none;background:#fff;border-radius:50%;width:190px;height:190px;display:flex;align-items:center;justify-content:center">' + simge[ic] + "</div>" +
        '<div style="font:600 42px/1.25 Fredoka;color:#1B2440">\u201C' + metin + '\u201D</div></div>' +
        '<div style="display:flex;gap:26px;margin-top:34px">' + secenek("Doğru", "#2F7F45") + secenek("Yanlış", "#D94A2B") + "</div></div>" +
      '<div style="flex:1;display:flex;flex-direction:column;gap:18px">' +
        '<div style="font:700 26px Fredoka;letter-spacing:2px;color:#D94A2B">KANITLA</div>' +
        adim(1, "Soruyu arayın", "İddiayı değil: … nasıl çalışır?", "#2F6FD6") +
        adim(2, "İki site açın", "İki bilgisayarda iki farklı site", "#6448D1") +
        adim(3, "Karşılaştırın", "İki site aynı şeyi söylüyor mu?", "#2F7F45") +
        adim(4, "Kaydedin", "Kararınızı ve iki sitenin adını yazın", "#D94A2B") +
      "</div></div>";
  };

  // "Hangi girdi türü?": durumlar harfle (A-E), cevaplar parmakla (1-5); harf ile parmak sayısı karışmasın. Cevaplar: A3 B4 C1 D5 E2
  var NV = "#1B2440", SK = "#F2C29B";
  var sv = function (b) { return '<svg viewBox="0 0 200 150" width="220" height="165">' + b + "</svg>"; };
  var sahne = {
    ses: sv('<rect x="22" y="20" width="62" height="112" rx="12" fill="' + NV + '"/><rect x="29" y="34" width="48" height="82" rx="6" fill="#DCE8FB"/><rect x="45" y="58" width="16" height="28" rx="8" fill="#D94A2B"/><path d="M39 78a14 14 0 0 0 28 0M53 92v10" stroke="#D94A2B" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M96 60q10 15 0 30M110 50q18 25 0 50" stroke="#D94A2B" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="160" cy="58" r="20" fill="#FFC23D"/><path d="M134 98a18 18 0 0 1 8 -30a22 22 0 0 1 40 6a14 14 0 0 1 2 24z" fill="#fff" stroke="#BFE0F5" stroke-width="5"/>'),
    sayi: sv('<path d="M40 64a20 20 0 0 1 4 -38a28 28 0 0 1 52 -4a20 20 0 0 1 6 42z" fill="#BFE0F5"/><path d="M52 78l-6 14M72 78l-6 14M92 78l-6 14" stroke="#2F6FD6" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="120" y="20" width="66" height="112" rx="10" fill="#fff" stroke="#C9D1DC" stroke-width="4"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<rect x="130" y="' + (32 + i * 19) + '" width="22" height="10" rx="3" fill="#C9D1DC"/><rect x="158" y="' + (32 + i * 19) + '" width="' + [18, 12, 20, 9, 15][i] + '" height="10" rx="3" fill="#0E7C7C"/>'; }).join("") +
      '<text x="70" y="132" font-family="Fredoka" font-weight="700" font-size="26" fill="' + NV + '" text-anchor="middle">10 yıl</text>'),
    metin: sv('<rect x="2" y="30" width="96" height="54" rx="14" fill="#fff" stroke="#2F6FD6" stroke-width="5"/><text x="50" y="64" font-family="Nunito" font-weight="800" font-size="17" fill="' + NV + '" text-anchor="middle">Merhaba</text>' +
      '<path d="M102 76h18M112 66l10 10l-10 10" stroke="#8A94A6" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="126" y="56" width="66" height="54" rx="14" fill="#2F6FD6"/><text x="159" y="91" font-family="Nunito" font-weight="800" font-size="19" fill="#fff" text-anchor="middle">Hello</text>'),
    sensor: sv('<rect x="70" y="8" width="44" height="30" rx="8" fill="' + NV + '"/><rect x="70" y="112" width="44" height="30" rx="8" fill="' + NV + '"/><rect x="58" y="32" width="68" height="86" rx="20" fill="' + NV + '"/><rect x="66" y="40" width="52" height="70" rx="14" fill="#0F1730"/>' +
      '<text x="92" y="72" font-family="Fredoka" font-weight="700" font-size="22" fill="#fff" text-anchor="middle">4.218</text><text x="92" y="94" font-family="Nunito" font-weight="800" font-size="13" fill="#FFC23D" text-anchor="middle">ADIM</text>' +
      '<path d="M140 60q10 15 0 30M154 50q18 25 0 50M44 60q-10 15 0 30M30 50q-18 25 0 50" stroke="#2F7F45" stroke-width="6" fill="none" stroke-linecap="round"/>'),
    gorsel: sv('<rect x="64" y="8" width="76" height="136" rx="14" fill="' + NV + '"/><rect x="72" y="24" width="60" height="104" rx="8" fill="#DCE8FB"/><circle cx="102" cy="66" r="20" fill="' + SK + '"/><path d="M82 64q0 -24 20 -24q20 0 20 24q-8 -10 -20 -10q-12 0 -20 10z" fill="#3B2A20"/>' +
      '<circle cx="95" cy="68" r="3" fill="' + NV + '"/><circle cx="109" cy="68" r="3" fill="' + NV + '"/><path d="M78 40v-8h8M126 40v-8h-8M78 92v8h8M126 92v8h-8" stroke="#6448D1" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<rect x="92" y="106" width="20" height="16" rx="4" fill="#6448D1"/><path d="M96 106v-5a6 6 0 0 1 12 0" stroke="#6448D1" stroke-width="4" fill="none"/>')
  };
  var DURUM = [["A", "ses", "Sesli asistana <b>\"Yarın hava nasıl?\"</b> demek"], ["B", "sayi", "Son 10 yılın <b>yağış miktarları</b>"], ["C", "metin", "Çeviri uygulamasına <b>bir cümle yazmak</b>"],
    ["D", "sensor", "Akıllı saatin <b>attığın adımları</b> sayması"], ["E", "gorsel", "Telefonun kilidini <b>yüzünle açmak</b>"]];
  var TUR = [["Metin", "#2F6FD6"], ["Görsel", "#6448D1"], ["Ses", "#D94A2B"], ["Sayısal veri", "#0E7C7C"], ["Sensör verisi", "#2F7F45"]];
  var hangiTur = '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:22px">' + DURUM.map(function (d) {
      return '<div style="background:#fff;border-radius:26px;box-shadow:0 2px 0 #E1E7EE;padding:20px 18px 24px;display:flex;flex-direction:column;align-items:center;gap:10px;position:relative">' +
        '<div style="position:absolute;left:16px;top:16px;width:52px;height:52px;border-radius:50%;background:' + NV + ';color:#fff;font-family:Fredoka;font-weight:600;font-size:32px;display:flex;align-items:center;justify-content:center">' + d[0] + "</div>" +
        '<div style="margin-top:14px">' + sahne[d[1]] + '</div><div style="font-size:26px;line-height:1.35;text-align:center;color:' + NV + '">' + d[2] + "</div></div>";
    }).join("") + "</div>" +
    '<div style="margin-top:30px;background:#fff;border-radius:24px;padding:18px 26px;display:flex;align-items:center;justify-content:space-between;gap:14px">' +
    '<div style="font-family:Fredoka;font-weight:600;font-size:28px;color:' + NV + '">Girdi türleri:</div>' + TUR.map(function (t, i) {
      return '<div style="display:flex;align-items:center;gap:14px;background:' + t[1] + '1A;border:3px solid ' + t[1] + ';border-radius:18px;padding:10px 18px">' +
        '<div style="width:52px;height:52px;border-radius:50%;background:' + t[1] + ';color:#fff;font-family:Fredoka;font-weight:600;font-size:32px;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</div>' +
        '<div style="font-family:Fredoka;font-weight:600;font-size:28px;color:' + t[1] + '">' + t[0] + "</div></div>";
    }).join("") + "</div>";

  // İyi girdi sorusu: kardeş senin hesabından hep çocuk şarkısı dinlerse öneriler ne olur?
  var sarki = function (renk, ic) {
    return '<div style="display:flex;align-items:center;gap:14px;background:#F1F6F9;border-radius:14px;padding:10px 14px"><div style="width:54px;height:54px;border-radius:12px;background:' + renk + ';display:flex;align-items:center;justify-content:center">' + ic + '</div>' +
      '<div style="flex:1"><div style="font-weight:800;font-size:22px;color:#1B2440">Çocuk şarkısı</div><div style="height:8px;width:60%;border-radius:4px;background:#C9D1DC;margin-top:6px"></div></div>' +
      '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M7 4l14 9l-14 9z" fill="#8A94A6"/></svg></div>';
  };
  var ordek = '<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="16" cy="16" r="9" fill="#FFC23D"/><ellipse cx="20" cy="28" rx="14" ry="9" fill="#FFC23D"/><path d="M24 15l8 2l-8 3z" fill="#D94A2B"/><circle cx="17" cy="14" r="2" fill="#1B2440"/></svg>';
  var ayi = '<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="10" cy="10" r="6" fill="#C98B5E"/><circle cx="30" cy="10" r="6" fill="#C98B5E"/><circle cx="20" cy="22" r="14" fill="#C98B5E"/><ellipse cx="20" cy="27" rx="6" ry="5" fill="#F6E3CC"/><circle cx="15" cy="19" r="2" fill="#1B2440"/><circle cx="25" cy="19" r="2" fill="#1B2440"/><circle cx="20" cy="25" r="2" fill="#1B2440"/></svg>';
  var tren = '<svg width="40" height="40" viewBox="0 0 40 40"><rect x="4" y="12" width="22" height="16" rx="3" fill="#D94A2B"/><rect x="24" y="6" width="12" height="22" rx="3" fill="#2F6FD6"/><circle cx="11" cy="31" r="4" fill="#1B2440"/><circle cx="29" cy="31" r="4" fill="#1B2440"/></svg>';
  var tablet = '<div style="width:470px;background:#1B2440;border-radius:40px;padding:22px"><div style="background:#fff;border-radius:22px;padding:22px 22px 26px">' +
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill="#6448D1"/><path d="M13 10v12a4 4 0 1 1 -2 -3.5V10l11 -2v11a4 4 0 1 1 -2 -3.5V10.5z" fill="#fff"/></svg><b style="font-family:Fredoka;font-weight:600;font-size:28px;color:#1B2440">Müzik</b></div>' +
    '<div style="font-size:21px;font-weight:700;color:#8A94A6;margin:8px 0 12px">Senin hesabın · Bu hafta dinlenenler</div>' +
    '<div style="display:flex;flex-direction:column;gap:10px">' + sarki("#FFF1CC", ordek) + sarki("#FBE3DC", ayi) + sarki("#DCE8FB", tren) + sarki("#FFF1CC", ordek) + "</div></div></div>";
  var oneri = '<div style="display:flex;gap:60px;align-items:center">' +
    '<div style="flex:1;display:flex;flex-direction:column;gap:26px">' +
    '<div style="background:#fff;border-left:10px solid #D94A2B;border-radius:22px;padding:28px 34px;font-size:32px;line-height:1.45;color:#1B2440">Küçük kardeşin bir hafta boyunca <b>senin hesabından</b> hep çocuk şarkıları dinledi. Müzik uygulaması, sana şarkı önermek için dinlenenleri girdi olarak kullanır.</div>' +
    '<div style="background:#2F6FD6;border-radius:22px;padding:30px 34px;font-family:Fredoka;font-weight:600;font-size:42px;line-height:1.25;color:#fff">Uygulama şimdi sana hangi şarkıları önerir? Neden?</div>' +
    "</div>" + tablet + "</div>";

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
    { tip: "yan", ad: "tanim", ust: "Kavramlar", baslik: "Yapay zekâ ve girdi", ill: "yapayzeka", tanimlar: [
      { t: "Yapay zekâ: bilgisayarların görüntü tanıma, çeviri yapma, öneri sunma gibi normalde insan zekâsı gerektiren işleri yapmasını sağlayan teknolojidir.", renk: "blue" },
      { t: "Girdi: yapay zekâya öğrenmesi ya da işlemesi için verilen metin, görsel, ses, sayı gibi her türlü veridir.", renk: "purple" }
    ] },
    { tip: "akis", ad: "ogrenme", ust: "Öğrenme", baslik: "Yapay zekâ nasıl öğrenir?", adimlar: [
      { ill: "resim", b: "1. Girdi", p: "Örnekler verilir", renk: "blue" },
      { ill: "buyutec", b: "2. Öğrenme", p: "Örneklerdeki benzerlikler bulunur", renk: "purple" },
      { ill: "yapayzeka", b: "3. Model", p: "Öğrendikleriyle bir model oluşur", renk: "teal" },
      { ill: "tamam", b: "4. Çıktı", p: "Yeni bir durumda sonuç üretir", renk: "green" }
    ], not: "Bir bebek çevresini görüp dinleyerek öğrenir. Yapay zekâ da verilen girdilerle öğrenir." },
    { site: { video: "yz-nasil-ogrenir.mp4", webm: "yz-nasil-ogrenir.webm", poster: "video-kapak.jpg", alt: "Video: Yapay zekâ neyle öğrenir? (71 saniye, sesli ve altyazılı). Telefon yüzü tanıyıp kilidi açıyor: bunu ona kim öğretti? Kimse kural yazmadı, yapay zekâ örneklerden öğrenir. Küçük bir çocuk kediyi defalarca görür ve her seferinde bu bir kedi diye duyar; sonra hiç görmediği bir kediyi de tanır. Yapay zekâya verilen örneklere girdi denir: altında kedi ya da köpek yazan binlerce fotoğraf. Yapay zekâ kulak, bıyık, kuyruk gibi ortak özellikleri bulur; buna öğrenme denir. Öğrendiklerini bir modelde toplar. Yeni bir fotoğraf gösterilince model bu bir kedi der; bu cevaba çıktı denir. Girdi, öğrenme, model, çıktı: yapay zekâ aldığı girdi kadar iyi öğrenir. Telefon da yüzünü kurulumda farklı açılardan gösterilen fotoğraflarla öğrendi; onlar telefonun girdisiydi." } },
    { tip: "kartlar", ad: "turler", ust: "Girdi türleri", baslik: "Yapay zekâya hangi girdiler verilir?", kolon: 5, kartlar: [
      { ill: "yazi", b: "Metin", p: "Sohbet robotuna yazılan soru", renk: "blue" },
      { ill: "resim", b: "Görsel", p: "Yüz tanımaya verilen fotoğraf", renk: "purple" },
      { ill: "mikrofon", b: "Ses", p: "Sesli asistana söylenen komut", renk: "coral" },
      { ill: "grafik", b: "Sayısal veri", p: "Hava sıcaklığı ölçümleri", renk: "teal" },
      { ill: "saat", b: "Sensör verisi", p: "Akıllı saatin hareket sensörü", renk: "green" }
    ] },
    { tip: "serbest", ad: "hangi-tur", ust: "Söz sende", baslik: "Hangi girdi türü?", html: hangiTur, altEk: "A. Sesli asistana \"Yarın hava nasıl?\" demek. B. Son 10 yılın yağış miktarları. C. Çeviri uygulamasına bir cümle yazmak. D. Akıllı saatin attığın adımları sayması. E. Telefonun kilidini yüzünle açmak. Girdi türleri: 1 metin, 2 görsel, 3 ses, 4 sayısal veri, 5 sensör verisi" },
    { tip: "bolum", ad: "b2", no: 2, renk: "green", baslik: "İyi Girdi", alt: "Çok veri yetmez, doğru veri gerekir", ill: "tamam" },
    { tip: "karsi", ad: "miktar", ust: "Veri miktarı", baslik: "Bitkileri tanıyan bir yapay zekâ",
      sol: { renk: "coral", ill: "yanlis", b: "100 bitki resmi", maddeler: ["Az sayıda örnek", "Bitkileri sık sık karıştırır"] },
      sag: { renk: "green", ill: "tamam", b: "500.000 doğru etiketli resim", maddeler: ["Çok sayıda ve çeşitli örnek", "Bitkileri daha doğru tanır"] },
      not: "Peki resimler çok ama etiketleri yanlışsa ne olur?" },
    { tip: "serbest", ad: "oneri", ust: "Söz sende", baslik: "Senin hesabın, kardeşinin şarkıları", html: oneri, altEk: "Küçük kardeşin bir hafta boyunca senin hesabından hep çocuk şarkıları dinledi. Müzik uygulaması, sana şarkı önermek için dinlenenleri girdi olarak kullanır. Uygulama şimdi sana hangi şarkıları önerir? Neden? Tablette bu hafta dinlenenler: dört çocuk şarkısı" },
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
    { tip: "serbest", ad: "avcilar", ust: "Girdi avcıları", baslik: "Bu cümle hangisi?", html: avci,
      altEk: "1 doğru bilgi, 2 yanlış bilgi, 3 kişisel görüş. A. " + CUMLE[0] + " B. " + CUMLE[1] + " C. " + CUMLE[2] + " D. " + CUMLE[3] + " E. " + CUMLE[4] + " F. " + CUMLE[5] },
    { tip: "bolum", ad: "b4", no: 4, renk: "coral", baslik: "Girdiler Hakkında Bilgi Toplama", alt: "Aracı belirle, bul, doğrula, kaydet", ill: "arama" },
    { tip: "akis", ad: "adimlar", ust: "Bilgi toplama", baslik: "Dört adımda bilgi toplarız", adimlar: [
      { ill: "liste", b: "1. Aracı belirle", p: "Bilgiyi nerede arayacağım?", renk: "blue" },
      { ill: "arama", b: "2. Bilgiyi bul", p: "Seçtiğim araçla ararım", renk: "purple" },
      { ill: "guvenilir", b: "3. Doğrula", p: "İkinci bir güvenilir kaynakla karşılaştırırım", renk: "green" },
      { ill: "tablo", b: "4. Kaydet", p: "Bulduklarımı düzenli bir şekilde kaydederim", renk: "coral" }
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
    { tip: "kartlar", ad: "yarisma", ust: "Grup yarışması", baslik: "Doğru mu, yanlış mı? Kanıtla!", b: "ç", kolon: 4, kartlar: [
      { ill: "cocuklar", b: "Grubunuzla", p: "3-4 kişi, iki bilgisayar", renk: "blue" },
      { ill: "arama", b: "Soruyu arayın", p: "İddiayı değil, soruyu yazın: … nasıl çalışır?", renk: "purple" },
      { ill: "terazi", b: "Karşılaştırın", p: "İki farklı site aynı şeyi söylüyor mu?", renk: "green" },
      { ill: "kalem", b: "Kaydedin", p: "Kararınızı ve iki sitenin adını yazın", renk: "coral" }
    ], not: "Puan: doğru karar 1 · iki kaynak aynı şeyi söylüyor 1 · sitenin kimin olduğunu söyleyebilmek 1. Hız puanı yok." },
    { tip: "serbest", ad: "ornek-iddia", ust: "Önce ben göstereyim", baslik: "Örnek iddia", b: "b", html: iddia("yuz", "Telefonun yüz tanıma özelliği, yüzünü tanımak için mikrofonu kullanır."), altEk: "İddia: Telefonun yüz tanıma özelliği, yüzünü tanımak için mikrofonu kullanır. Doğru mu, yanlış mı? Kanıtla: 1. Soruyu arayın: iddiayı olduğu gibi yazmayın, soruya çevirin (… nasıl çalışır?). 2. İki site açın: iki bilgisayarda iki farklı site. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararınızı ve iki sitenin adını yazın." },
    { tip: "serbest", ad: "iddia-1", ust: "Grup yarışması · 1. iddia", baslik: "Doğru mu, yanlış mı?", b: "c", html: iddia("saat", "Akıllı saatler attığın adımları kamerayla sayar."), altEk: "İddia: Akıllı saatler attığın adımları kamerayla sayar. Kanıtla: 1. Soruyu arayın: iddiayı olduğu gibi yazmayın, soruya çevirin (… nasıl çalışır?). 2. İki site açın: iki bilgisayarda iki farklı site. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararınızı ve iki sitenin adını yazın." },
    { tip: "serbest", ad: "iddia-2", ust: "Grup yarışması · 2. iddia", baslik: "Doğru mu, yanlış mı?", b: "c", html: iddia("ceviri", "Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle eğitilir."), altEk: "İddia: Çeviri uygulamaları, iki dilde yazılmış çok sayıda metinle eğitilir. Kanıtla: 1. Soruyu arayın: iddiayı olduğu gibi yazmayın, soruya çevirin (… nasıl çalışır?). 2. İki site açın: iki bilgisayarda iki farklı site. 3. Karşılaştırın: iki site aynı şeyi söylüyor mu? 4. Kaydedin: kararınızı ve iki sitenin adını yazın." },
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
      "Bulduğum bilgiyi ikinci bir kaynakla doğrulayıp düzenli bir şekilde kaydedebilirim."
    ] }
  ] };
})();
