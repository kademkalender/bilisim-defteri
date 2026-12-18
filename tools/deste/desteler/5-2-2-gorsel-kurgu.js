/* 5. sınıf 10. hafta · BTY.5.2.2 Görsel için kurgu oluşturabilme (a, b, c, ç) · BTY.5.2.3 Görsel dosyası geliştirebilme (a, b)
   İçerik öğretmenin "TYMM-5.SINIF-8.HAFTA" sunumundan (gerçek hayat problemi, hikâye adımları, kurgu, düzenleme işlemleri, yapay zekâ, dosya adı, kontrol listesi) alındı. */
(function () {
  // Örnek hikâye: dört unsur doldurulmuş
  var unsur = function (renk, acik, ad, soru, cevap) {
    return '<div style="background:' + acik + ';border-radius:24px;padding:30px 34px;display:flex;flex-direction:column;gap:12px">' +
      '<b style="font-family:Fredoka;font-weight:600;font-size:40px;color:' + renk + '">' + ad + ' <span style="font-family:Nunito;font-weight:700;font-size:26px;color:#4A5570">' + soru + "</span></b>" +
      '<span style="font-size:32px;line-height:1.35;color:#1B2440">' + cevap + "</span></div>";
  };
  var ornek = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px">' +
    unsur("#D94A2B", "#FBE3DC", "Kahramanlar", "Kim var?", "Ece ve sınıf arkadaşları") +
    unsur("#0E7C7C", "#D7EFEE", "Mekân", "Nerede geçiyor?", "Okul bahçesi, teneffüs") +
    unsur("#6448D1", "#E6E0FA", "Olay", "Ne oluyor?", "Çöpler yere atılıyor. Ece çöp kutusunun yanına renkli bir ok çiziyor.") +
    unsur("#2F7F45", "#DCEFE0", "Mesaj", "Ne anlatıyor?", "“Çöpünü kutuya at, bahçen gülsün!”") +
    "</div>";

  // Afiş taslağı: etiketli parçalar
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C", "#2F6FD6"];
  var top = function (n, stil) { return '<span style="position:absolute;' + stil + ';width:46px;height:46px;border-radius:50%;background:' + REN[n - 1] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #fff;z-index:2">' + n + "</span>"; };
  var afis = '<div style="display:flex;gap:60px;align-items:center">' +
    '<div style="position:relative;width:420px;height:560px;flex:none">' +
      '<div style="width:100%;height:100%;background:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(27,36,64,.12);padding:28px;display:flex;flex-direction:column;align-items:center;gap:18px">' +
        '<div style="background:#2F7F45;color:#fff;font-family:Fredoka;font-weight:600;font-size:38px;line-height:1.1;text-align:center;padding:14px 18px;border-radius:12px;width:100%">Bahçemiz temiz kalsın!</div>' +
        '<div style="flex:1;width:100%;border-radius:12px;background:#DCEFE0;position:relative;overflow:hidden">' +
          '<div style="position:absolute;left:150px;bottom:30px;width:70px;height:96px;background:#2F6FD6;border-radius:6px 6px 12px 12px"></div>' +
          '<div style="position:absolute;left:140px;bottom:122px;width:90px;height:14px;background:#1B2440;border-radius:6px"></div>' +
          '<div style="position:absolute;left:44px;bottom:70px;font-size:64px;color:#D94A2B;font-weight:800">➜</div>' +
          '<div style="position:absolute;right:34px;top:26px;width:60px;height:60px;border-radius:50%;background:#FFC23D"></div>' +
        "</div>" +
        '<div style="font-family:Fredoka;font-weight:600;font-size:30px;color:#D94A2B;text-align:center">Çöpünü kutuya at, bahçen gülsün!</div>' +
        '<div style="font-size:18px;color:#8A94A6">5-A sınıfı · Görsel: kendi çizimimiz</div>' +
      "</div>" +
      top(1, "left:-23px;top:40px") + top(2, "right:-23px;top:220px") + top(3, "left:-23px;top:440px") + top(4, "right:-23px;top:515px") +
    "</div>" +
    '<ol style="list-style:none;display:flex;flex-direction:column;gap:16px;flex:1">' + [["Başlık", "Kısa, büyük, uzaktan okunur"], ["Görsel", "Mesajı anlatan çizim ya da simge"], ["Ana mesaj", "İzleyene ne yapmasını söylüyor?"], ["Kaynak", "Görsel kimin? Kendi çizimimiz mi?"]].map(function (a, i) {
      return '<li style="display:flex;gap:18px;align-items:center;background:#fff;border-radius:18px;padding:18px 22px"><span style="width:46px;height:46px;border-radius:50%;background:' + REN[i] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span><b style="font-family:Fredoka;font-weight:600;font-size:32px;display:block">' + a[0] + '</b><span style="font-size:25px;color:#4A5570">' + a[1] + "</span></span></li>";
    }).join("") + "</ol></div>";

  // Kontrol listesi
  var kontrol = '<div style="display:flex;gap:50px;align-items:center"><ul style="list-style:none;display:flex;flex-direction:column;gap:16px;flex:1">' +
    ["Görsel, seçtiğim gerçek hayat problemine uygun mu?", "Başlık, görsel ve mesaj birbiriyle uyumlu mu?", "Renkler ve yazılar kolay okunuyor mu?", "Mesaj kısa ve açık mı?", "Başkasının görselini kullandıysam kaynağını yazdım mı?"].map(function (m, i) {
      return '<li style="background:#fff;border-radius:18px;padding:20px 26px;font-size:29px;font-weight:600;display:flex;gap:20px;align-items:center"><span style="width:44px;height:44px;border-radius:10px;border:4px solid ' + ["#D94A2B", "#0E7C7C", "#6448D1", "#2F6FD6", "#2F7F45"][i] + ';flex:none"></span>' + m + "</li>";
    }).join("") + '</ul></div>';

  window.DESTE = { id: "5-2-2-gorsel-kurgu", sinif: 5, hafta: 10, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Görsel Tasarıma Yönelik Kurgu ve Görsel Ürün Geliştirme", alt: "Gerçek hayat problemi · Hikâye · Kurgu · Afiş", ill: "afis" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Okul bahçesine çöp atılıyor. Bir afiş bunu değiştirebilir mi?", adimlar: [
      { ill: "buyutec", b: "Sorun", p: "Bahçe kirleniyor", renk: "coral" },
      { ill: "hikaye", b: "Hikâye", p: "Kim, nerede, ne oldu?", renk: "purple" },
      { ill: "afis", b: "Afiş", p: "Herkes görsün, fark etsin", renk: "green" }
    ], not: "Bir görsel hazırlamadan önce plan yaparız: Sorun ne, hangi hikâyeyi anlatacağız, mesajımız ne?" },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "buyutec", b: "Problem", p: "Gerçek hayattan bir sorun seç", renk: "coral" },
      { ill: "hikaye", b: "Hikâye", p: "Unsurları belirle, hikâyeyi yaz", renk: "purple" },
      { ill: "afis", b: "Görsel", p: "Hikâyeyi afişe dönüştür", renk: "teal" },
      { ill: "liste", b: "Değerlendirme", p: "Kontrol listesiyle bak", renk: "blue" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "coral", baslik: "Gerçek Hayat Problemi", alt: "Günlük yaşamda çözülmesi ya da fark edilmesi gereken bir durum", ill: "buyutec" },
    { tip: "kartlar", ad: "problem", ust: "Gerçek hayat problemi", baslik: "Hangi konuda farkındalık oluşturabiliriz?", b: "a", kolon: 3, kartlar: [
      { ill: "cevre", b: "Çevre bilinci", p: "Çöp, su ve enerji tasarrufu", renk: "green" },
      { ill: "telefon", b: "Ekran süresi", p: "Ekran başında çok kalmak", renk: "blue" },
      { ill: "iletisim", b: "Siber zorbalık", p: "İnternette kırıcı mesajlar", renk: "coral" },
      { ill: "kitaplik", b: "Kültürel miras", p: "Eski eserleri korumak", renk: "yellow" },
      { ill: "kilit", b: "Dijital güvenlik", p: "Şifreni kimseyle paylaşma", renk: "purple" },
      { ill: "saglik", b: "Sağlıklı yaşam", p: "Spor, uyku, beslenme", renk: "teal" }
    ] },
    { tip: "kartlar", ad: "sen", ust: "Kısa etkinlik", baslik: "Sen hangi konuda farkındalık oluşturmak istersin?", b: "a", kolon: 1, yatay: true, kartlar: [
      { ill: "dusunce", b: "Okulumuzda / çevremizde … sorunu var.", p: "Sorunu bir cümleyle yaz.", renk: "coral" },
      { ill: "hedef", b: "Görselim … kişilere … yapmayı hatırlatacak.", p: "Kimin göreceğini ve ne yapmasını istediğini yaz.", renk: "teal" }
    ] },
    { tip: "bolum", ad: "b2", no: 2, renk: "purple", baslik: "Hikâye ve Senaryo", alt: "Görselimizin hikâyesini kuralım", ill: "hikaye" },
    { tip: "kartlar", ad: "unsurlar", ust: "Hikâye unsurları", baslik: "Bir hikâyede neler olur?", b: "b", kolon: 4, kartlar: [
      { ill: "cocuklar", b: "Kahramanlar", p: "Kim var?", renk: "coral" },
      { ill: "yer", b: "Mekân", p: "Nerede geçiyor?", renk: "teal" },
      { ill: "olay", b: "Olay", p: "Ne oluyor?", renk: "purple" },
      { ill: "hedef", b: "Mesaj", p: "Ne anlatmak istiyoruz?", renk: "green" }
    ], not: "Unutma: Başkasının resmini ya da yazısını kullanırsan kaynağını belirt." },
    { tip: "serbest", ad: "ornek", ust: "Örnek hikâye", baslik: "Bahçemiz temiz kalsın", b: "c", html: ornek },
    { site: { eslestir: { ust: "UNSURLARI BULALIM", text: "Can, oyun sohbetinde arkadaşı Mert'e kırıcı mesajlar yazıldığını görür ve öğretmenine söyler. Bu hikâyenin **unsurlarını** eşleştir.", pairs: [["Kahramanlar", "Can ve Mert"], ["Mekân", "Oyun sohbeti"], ["Olay", "Kırıcı mesajlar yazılıyor"], ["Mesaj", "Gördüğünü büyüğüne söyle"]] }, h: "Hikâyenin unsurları", b: "b" } },
    { tip: "karsi", ad: "hikaye-degerlendir", ust: "Hikâyeyi değerlendirme", baslik: "Hikâyemiz hazır mı?", b: "ç",
      sol: { renk: "green", ill: "tamam", b: "Bütünlük", maddeler: ["Dört unsur da var", "Olaylar mantıklı sırada", "Mesaj tek ve açık"] },
      sag: { renk: "blue", ill: "buyutec", b: "Kullanışlılık", maddeler: ["Tek bir görselle anlatılabilir", "Okuyan hemen anlar", "Sorunun çözümüne yardım eder"] } },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["En sevdiğim çizgi film", "Okul bahçesine çöp atılması", "Yarın hava güneşli olacak", "Bilgisayarın rengi"], ok: 1, why: "Gerçek hayat problemi, çözülmesi ya da fark edilmesi gereken bir durumdur; bahçeye çöp atılması böyle bir sorundur." }, h: "Hangisi afiş hazırlanabilecek bir gerçek hayat problemidir?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Kahramanlar", "Mekân", "Dosya uzantısı", "Mesaj"], ok: 2, why: "Hikâye unsurları kahramanlar, mekân, olay ve mesajdır; dosya uzantısı hikâyenin parçası değildir." }, h: "Hangisi bir hikâyenin unsurlarından biri değildir?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Mesajı tek ve açık olması", "Çok fazla yazı olması", "Her rengin kullanılması", "Başlığın olmaması"], ok: 0, why: "İyi bir hikâye ve afişte mesaj tek ve açıktır; okuyan hemen anlar." }, h: "Bir hikâyenin ve afişin bütünlüğü için hangisi gerekir?", b: "ç" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Kahramanlar", "Olay", "Mekân", "Mesaj"], ok: 2, why: "Hikâyenin nerede geçtiği mekândır: okul bahçesi, teneffüs." }, h: "\"Okul bahçesi, teneffüs\" hikâyenin hangi unsurudur?", b: "c" } },
    { tip: "oz", ad: "oz", maddeler: ["Görsel için bir gerçek hayat problemi seçebilirim.", "Hikâyenin unsurlarını sayabilirim.", "Bu unsurlarla kısa bir hikâye yazabilirim.", "Hikâyemi bütünlük ve kullanışlılık açısından değerlendirebilirim."] },
    { tip: "karsi", ad: "paint-canva", ust: "Karşılaştıralım", baslik: "Afişimi hangisiyle yaparım: Paint mi, Canva mı?",
      sol: { renk: "blue", ill: "logo:paint", b: "Paint", maddeler: ["İnternetsiz çalışır", "Ücretsiz, Windows'ta hazır gelir", "Her şeyi kendin çizersin", "Dosya bilgisayarda kalır"] },
      sag: { renk: "teal", ill: "dunya", b: "Canva", maddeler: ["İnternet gerekir", "Ücretsiz sürümü var, hesap ister", "Hazır afiş şablonları ve görseller", "Bazı görseller ücretlidir"] },
      not: "Canva 13 yaşından küçükler için yalnızca öğretmen hesabıyla kullanılır. Pardus'ta Paint yerine Pinta ya da LibreOffice Draw kullanılır." },
    { tip: "bolum", ad: "b3", no: 3, renk: "teal", baslik: "Uygulama: Afişimi Tasarlıyorum", alt: "Hikâyeden görsele", ill: "afis" },
    { tip: "akis", ad: "kurgu", ust: "Kurgu oluşturma", baslik: "Hikâyeni görsele dönüştür", adimlar: [
      { ill: "yazi", b: "Başlık", p: "Kısa ve dikkat çekici", renk: "coral" },
      { ill: "hedef", b: "Ana mesaj", p: "Tek bir cümle", renk: "purple" },
      { ill: "resim", b: "Görsel öğeler", p: "Resim, simge, yazı", renk: "teal" },
      { ill: "palet", b: "Uyum", p: "Metin, renk ve resim birlikte", renk: "yellow" }
    ], not: "Programlar: Paint, Pinta ya da LibreOffice Draw (internetsiz). İnternet varsa öğretmeninle Canva da kullanılabilir." },
    { tip: "serbest", ad: "afis", ust: "Örnek afiş", baslik: "Afişin parçaları", html: afis, altEk: "Örnek afiş: Yeşil zeminde Bahçemiz temiz kalsın başlığı, ortada mavi bir çöp kutusu ve ona doğru kırmızı bir ok, altta Çöpünü kutuya at, bahçen gülsün mesajı, en altta 5-A sınıfı, görsel kendi çizimimiz yazısı. Etiketler: 1 Başlık: kısa, büyük, uzaktan okunur. 2 Görsel: mesajı anlatan çizim ya da simge. 3 Ana mesaj: izleyene ne yapmasını söylüyor. 4 Kaynak: görsel kimin" },
    { tip: "kartlar", ad: "islemler", ust: "Görsel düzenleme işlemleri", baslik: "Görselimizi düzenleyelim", kolon: 4, kartlar: [
      { ill: "dondur", b: "Döndürme", p: "Yan duran resmi düzelt", renk: "teal" },
      { ill: "kirp", b: "Kırpma", p: "Fazla kenarları kes", renk: "coral" },
      { ill: "boyut", b: "Boyutlandırma", p: "Büyüt ya da küçült", renk: "purple" },
      { ill: "resim", b: "Kaydetme", p: ".png, .jpg, .gif", renk: "green" }
    ], not: "Tartışalım: Aynı afişi .png ve .jpg olarak kaydedelim. Hangisi daha net, hangisinin dosya boyutu daha küçük?" },
    { tip: "karsi", ad: "yapayzeka", ust: "Yapay zekâ ile görsel", baslik: "Yapay zekâ resim üretebilir ama…",
      sol: { renk: "purple", ill: "yapayzeka", b: "Neler yapar?", maddeler: ["Tarif yazınca resim çizer", "Fikir bulmamıza yardım eder", "Hızlıca örnek gösterir"] },
      sag: { renk: "coral", ill: "kilit", b: "Nelere dikkat?", maddeler: ["Gerçek kişileri taklit etme", "Yapay zekâyla yapıldığını yaz", "Başkasının eserine saygı göster"] },
      not: "Yapay zekâ araçlarının çoğu 13 yaşından küçüklere uygun değildir. Okulda yalnızca öğretmeninle kullan." },
    { tip: "kartlar", ad: "dosya", ust: "Dosya yönetimi", baslik: "Afişimi nasıl adlandırırım?", kolon: 1, yatay: true, kartlar: [
      { ill: "resim", b: "ad_soyad_konu.png", p: "Örnek: ece_yilmaz_cevre.png", renk: "teal" },
      { ill: "tamam", b: "Adı okuyan ne olduğunu anlar", p: "Boşluk yerine alt çizgi ( _ ) kullan, sonunda uzantı olsun.", renk: "green" }
    ] },
    { tip: "serbest", ad: "kontrol", ust: "Görseli değerlendirme", baslik: "Kontrol listesi", html: kontrol, not: "Görev: Seçtiğin problem için bir afiş tasarla ve kontrol listesiyle kendin değerlendir." },
  ] };
})();
