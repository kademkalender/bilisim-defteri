/* 6. sınıf 8. hafta · BTY.6.2.8 Video düzenleme programlarından yararlanabilme (a, b, c, ç) · BTY.6.2.9 Video dosyası için kurgu oluşturabilme (a, b, c, ç) */
(function () {
  // Arayüz slaytı: etiketli video düzenleyici çizimi (numaralı işaretler + açıklama listesi)
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C", "#2F6FD6", "#C98A00"];
  var no = function (n, stil) { return '<span style="position:absolute;' + stil + ';width:46px;height:46px;border-radius:50%;background:' + REN[n - 1] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #fff;z-index:2">' + n + "</span>"; };
  var kare = function (renk, t) { return '<div style="flex:1;height:64px;border-radius:8px;background:' + renk + ';color:#fff;font-size:15px;font-weight:800;padding:4px 8px">' + t + "</div>"; };
  var aciklama = [["Medya kutusu", "Videolar, fotoğraflar, sesler"], ["Önizleme", "Videonun o anki görüntüsü"], ["Zaman çizelgesi", "Klipler soldan sağa sıralanır"], ["Video ve ses izleri", "Görüntü üstte, müzik altta"], ["Oynatma çizgisi", "Şu an gösterilen yer"]];
  var arayuz = '<div style="display:flex;gap:46px;align-items:center">' +
    '<div style="position:relative;width:880px;flex:none">' +
      '<div style="border:2px solid #C9D1DC;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 10px 30px rgba(27,36,64,.08)">' +
        '<div style="background:#2B3445;color:#fff;font-weight:700;font-size:22px;padding:12px 22px">okul-tanitim - Video düzenleyici</div>' +
        '<div style="display:flex;gap:14px;padding:14px;background:#F4F6F9;border-bottom:1px solid #DDE2EA">' +
          '<div style="width:250px;display:grid;grid-template-columns:1fr 1fr;gap:8px">' + ["#2F7F45", "#2F6FD6", "#C98A00", "#6448D1"].map(function (c, i) { return '<div style="height:62px;border-radius:8px;background:' + c + ';color:#fff;font-size:14px;font-weight:800;padding:4px 6px">' + ["bahçe", "sınıf", "kütüphane", "müzik"][i] + "</div>"; }).join("") + "</div>" +
          '<div style="flex:1;height:140px;border-radius:12px;background:#1B2440;display:flex;align-items:center;justify-content:center;color:#FFC23D;font-family:Fredoka;font-size:30px;font-weight:600">Okulumuza hoş geldiniz!</div>' +
        "</div>" +
        '<div style="position:relative;padding:10px 16px 16px">' +
          '<div style="display:flex;justify-content:space-between;font-size:16px;color:#5B6270;border-bottom:2px solid #DDE2EA;padding:0 0 4px 96px">' + [0, 5, 10, 15, 20, 25].map(function (t) { return "<span>" + t + " sn</span>"; }).join("") + "</div>" +
          '<div style="display:flex;align-items:center;gap:10px;margin-top:10px"><span style="width:86px;font-weight:800;font-size:18px;color:#5B6270">Video</span><div style="flex:1;display:flex;gap:4px">' + kare("#2F7F45", "bahçe") + kare("#2F6FD6", "sınıf") + kare("#C98A00", "kütüphane") + "</div></div>" +
          '<div style="display:flex;align-items:center;gap:10px;margin-top:8px"><span style="width:86px;font-weight:800;font-size:18px;color:#5B6270">Ses</span><div style="flex:1;height:46px;border-radius:8px;background:#EEE8FB;border:3px solid #6448D1;color:#6448D1;font-size:15px;font-weight:800;padding:2px 8px">fon müziği</div></div>' +
          '<i style="position:absolute;left:470px;top:10px;bottom:14px;width:4px;background:#D7263D;border-radius:2px"></i>' +
        "</div></div>" +
      no(1, "left:-23px;top:90px") + no(2, "right:-23px;top:120px") + no(3, "right:-23px;top:242px") + no(4, "left:-23px;top:300px") + no(5, "left:450px;top:242px") +
    "</div>" +
    '<ol style="list-style:none;display:flex;flex-direction:column;gap:16px;flex:1">' + aciklama.map(function (a, i) {
      return '<li style="display:flex;gap:18px;align-items:center;background:#fff;border-radius:18px;padding:16px 20px"><span style="width:46px;height:46px;border-radius:50%;background:' + REN[i] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span><b style="font-family:Fredoka;font-weight:600;font-size:30px;color:' + REN[i] + ';display:block">' + a[0] + '</b><span style="font-size:24px;color:#4A5570">' + a[1] + "</span></span></li>";
    }).join("") + "</ol></div>";

  // Hikâye tahtası slaytı: altı kare
  var kareler = [["1", "Kapak yazısı", "\"Okulumuzu tanıyalım\"", "yazi"], ["2", "Okul bahçesi", "Geniş çekim, 4 sn", "kamera"], ["3", "Sınıfımız", "Yakın çekim, 4 sn", "sinif"], ["4", "Kütüphane", "Kitap rafları, 4 sn", "kitaplik"], ["5", "Laboratuvar", "Bilgisayarlar, 4 sn", "ekran"], ["6", "Bitiş yazısı", "\"Seni de bekliyoruz!\"", "yazi"]];
  var hikaye = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px">' + kareler.map(function (k) {
    return '<div style="background:#fff;border-radius:22px;padding:18px 22px;display:flex;gap:18px;align-items:center"><div style="width:120px;height:88px;flex:none;border:3px dashed #9AA6BC;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:Fredoka;font-size:38px;color:#6448D1">' + k[0] + '</div><div><b style="font-family:Fredoka;font-weight:600;font-size:30px;color:#1B2440;display:block">' + k[1] + '</b><span style="font-size:23px;color:#4A5570">' + k[2] + "</span></div></div>";
  }).join("") + "</div>";

  window.DESTE = { id: "6-2-8-video-duzenleme", hafta: 8, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Video Düzenleme ve Kurgu", alt: "Video programının özellikleri · Uygun program · Arayüz · Hikâye tahtası", ill: "film" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Okulumuzu yeni gelen öğrencilere nasıl tanıtırız?", adimlar: [
      { ill: "kamera", b: "Çekimler", p: "Bahçe, sınıf, kütüphane", renk: "teal" },
      { ill: "makas", b: "Düzenleme", p: "Kes, sırala, yazı ve müzik ekle", renk: "coral" },
      { ill: "film", b: "Tanıtım videosu", p: "30 saniyede okulumuz", renk: "purple" }
    ], not: "Çektiğimiz kısa videoları video düzenleme programıyla birleştirip anlamlı bir hikâyeye dönüştürürüz." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "film", b: "Temel özellikler", p: "Kesme, sıralama, yazı, geçiş", renk: "purple" },
      { ill: "ekran", b: "Uygun program", p: "Hangi iş için hangi program?", renk: "teal" },
      { ill: "zamancizelgesi", b: "Arayüz", p: "Medya, önizleme, zaman çizelgesi", renk: "blue" },
      { ill: "hikayetahtasi", b: "Kurgu", p: "Hikâye tahtası hazırlama", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "purple", baslik: "Video Düzenleme Programları", alt: "Temel özelliklerini tanıyalım", ill: "klaket" },
    { tip: "kartlar", ad: "ozellik", ust: "Temel özellikler", baslik: "Video düzenleme programı neler yapar?", b: "a", kolon: 3, kartlar: [
      { ill: "makas", b: "Kesme, bölme", p: "Gereksiz yerleri çıkarır", renk: "coral" },
      { ill: "zamancizelgesi", b: "Sıralama", p: "Klipleri istenen sıraya dizer", renk: "blue" },
      { ill: "yazi", b: "Yazı ekleme", p: "Başlık, alt yazı, bitiş yazısı", renk: "yellow" },
      { ill: "gecis", b: "Geçiş", p: "İki klip arasında yumuşak geçiş", renk: "purple" },
      { ill: "nota", b: "Ses ve müzik", p: "Müzik, seslendirme, ses seviyesi", renk: "teal" },
      { ill: "oynat", b: "Dışa aktarma", p: "MP4 gibi oynatılabilir dosya", renk: "green" }
    ] },
    { tip: "kartlar", ad: "program", ust: "Uygun program", baslik: "Hangi program bize uygun?", b: "b", kolon: 3, kartlar: [
      { ill: "ekran", b: "OpenShot", p: "Ücretsiz, kolay; Pardus ve Windows'ta çalışır", renk: "blue" },
      { ill: "film", b: "Shotcut", p: "Ücretsiz, daha çok araç; Pardus ve Windows", renk: "purple" },
      { ill: "telefon", b: "Telefonda", p: "Galeri uygulamasının video düzenleyicisi: hızlı kesme", renk: "teal" }
    ], not: "Seçerken soralım: Ücretsiz mi? Üyelik istiyor mu? Okuldaki bilgisayarda çalışıyor mu? Bilgisayarı yavaşlatıyor mu?" },
    { tip: "serbest", ad: "arayuz", ust: "Arayüz", baslik: "Video düzenleme programının ekranı", b: "c", html: arayuz, altEk: "Ekranda okul-tanitim dosyası açık. Solda medya kutusunda bahçe, sınıf, kütüphane ve müzik dosyaları; sağda önizlemede Okulumuza hoş geldiniz yazısı; altta Video izinde bahçe, sınıf, kütüphane klipleri ve Ses izinde fon müziği. Etiketler: Medya kutusu, Önizleme, Zaman çizelgesi, Video ve ses izleri, Oynatma çizgisi" },
    { tip: "akis", ad: "adimlar", ust: "Arayüz", baslik: "Bir videoyu düzenlemenin adımları", b: "c", adimlar: [
      { ill: "kitaplik", b: "İçe aktar", p: "Dosyaları medya kutusuna al", renk: "yellow" },
      { ill: "zamancizelgesi", b: "Diz", p: "Zaman çizelgesine sürükle", renk: "blue" },
      { ill: "makas", b: "Kes", p: "Fazlasını çıkar", renk: "coral" },
      { ill: "yazi", b: "Süsle", p: "Yazı, geçiş, müzik", renk: "purple" },
      { ill: "oynat", b: "Dışa aktar", p: "MP4 olarak kaydet", renk: "green" }
    ] },
    { tip: "kartlar", ad: "degerlendirme-program", ust: "Değerlendirme", baslik: "Video düzenleme nerede işimize yarar?", b: "ç", kolon: 4, kartlar: [
      { ill: "egitim", b: "Ödev ve proje", p: "Deney videosu, sunum", renk: "blue" },
      { ill: "sinif", b: "Okul tanıtımı", p: "Etkinlik, gezi, tören", renk: "green" },
      { ill: "cevre", b: "Kamu spotu", p: "Çevre, sağlık, güvenlik", renk: "teal" },
      { ill: "cocuklar", b: "Aile anıları", p: "Doğum günü, tatil", renk: "coral" }
    ], not: "Verimlilik: Hepsini baştan çekmek yerine iyi çekimleri seçip birleştiririz; bilgisayar ne kadar güçlüyse dışa aktarma o kadar hızlı biter." },
    { site: { eslestir: { ust: "ARACI BULALIM", text: "Her işi **video programındaki uygun araçla** eşleştir.", pairs: [["Videonun başındaki sallantılı kısmı atmak", "Kesme"], ["İki sahne arasını yumuşatmak", "Geçiş"], ["Videonun başına okulun adını yazmak", "Yazı ekleme"], ["Videoyu herkesin izleyebileceği dosya yapmak", "MP4 olarak dışa aktarma"]] }, h: "Aracı bulalım", b: "c" } },
    { tip: "bolum", ad: "b2", no: 2, renk: "coral", baslik: "Video İçin Kurgu", alt: "Çekmeden önce plan yapalım", ill: "hikayetahtasi" },
    { tip: "kartlar", ad: "problem", ust: "Gerçek hayat problemi", baslik: "Video hangi sorunu çözecek?", kolon: 3, kartlar: [
      { ill: "sinif", b: "Yeni öğrenciler okulu tanımıyor", p: "Okul tanıtım videosu", renk: "blue" },
      { ill: "cevre", b: "Kantinde çok çöp çıkıyor", p: "Atık azaltma kamu spotu", renk: "green" },
      { ill: "kilit", b: "Şifreler paylaşılıyor", p: "Güvenli şifre uyarı videosu", renk: "coral" }
    ], not: "Önce sorunu, izleyiciyi ve mesajı belirleriz: Kim izleyecek? İzleyince ne yapsın?" },
    { tip: "kartlar", ad: "unsurlar", ust: "Senaryo unsurları", baslik: "Video senaryosunda neler olur?", kolon: 4, kartlar: [
      { ill: "kamera", b: "Sahneler", p: "Hangi görüntüler, hangi sırayla?", renk: "teal" },
      { ill: "yazi", b: "Yazılar", p: "Başlık, alt yazı, bitiş", renk: "yellow" },
      { ill: "nota", b: "Ses", p: "Müzik, seslendirme", renk: "purple" },
      { ill: "saat", b: "Süre", p: "Her sahne kaç saniye?", renk: "coral" }
    ] },
    { tip: "serbest", ad: "hikaye-tahtasi", ust: "Hikâye tahtası", baslik: "Örnek hikâye tahtası: Okulumuzu tanıyalım", html: hikaye, not: "Hikâye tahtası, videonun kare kare çizilmiş planıdır. Her karede ne görüneceği ve kaç saniye süreceği yazılır." },
    { tip: "karsi", ad: "senaryo-degerlendir", ust: "Senaryoyu değerlendirme", baslik: "Hikâye tahtamız hazır mı?",
      sol: { renk: "green", ill: "tamam", b: "Bütünlük", maddeler: ["Başı, ortası, sonu var", "Sahneler mantıklı sırada", "Mesaj tek ve açık"] },
      sag: { renk: "blue", ill: "buyutec", b: "Kullanışlılık", maddeler: ["Süre kısa: en fazla 60 saniye", "Çekimler okulda yapılabilir", "Kişilerin izni alınmış"] } },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Tablo hesaplamak", "İki klip arasına geçiş eklemek", "E-posta göndermek", "Klasör oluşturmak"], ok: 1, why: "Video düzenleme programları kesme, sıralama, yazı, geçiş, müzik ve dışa aktarma işlerini yapar." }, h: "Hangisi video düzenleme programıyla yapılır?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Ücretli ve üyelik isteyen", "Yalnızca bir telefonda çalışan", "Okul bilgisayarında açılmayan", "Ücretsiz, üyelik istemeyen, Pardus'ta çalışan"], ok: 3, why: "Okul laboratuvarı için ücretsiz, üyelik istemeyen ve Pardus'ta çalışan program uygundur." }, h: "Okul laboratuvarı için hangi video programı uygundur?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Zaman çizelgesi", "Medya kutusu", "Önizleme", "Dışa aktarma"], ok: 0, why: "Klipler zaman çizelgesinde soldan sağa sıralanır." }, h: "Klipleri sıraya dizdiğimiz alanın adı nedir?", b: "c" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Bitmiş videonun adı", "Videonun kare kare çizilmiş planı", "Bir video programı", "Kameranın ayarı"], ok: 1, why: "Hikâye tahtası, videonun her karesinde ne görüneceğini ve süresini gösteren plandır." }, h: "Hikâye tahtası nedir?" } },
    { tip: "oz", ad: "oz", maddeler: ["Video düzenleme programlarının temel özelliklerini sayabilirim.", "İhtiyacıma uygun video programını seçebilirim.", "Video programında içe aktarma, kesme ve sıralama yapabilirim.", "Bir problem için hikâye tahtası hazırlayıp değerlendirebilirim."] }
  ] };
})();
