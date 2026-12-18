/* 6. sınıf 6. hafta · BTY.6.2.5 Ses düzenleme programlarından yararlanabilme (a, b, c, ç) · BTY.6.2.6 Ses dosyası için kurgu oluşturabilme (a, b, c, ç) */
(function () {
  // Arayüz slaytı: etiketli ses düzenleyici çizimi (numaralı işaretler + açıklama listesi)
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C", "#2F6FD6", "#C98A00"];
  var no = function (n, stil) { return '<span style="position:absolute;' + stil + ';width:46px;height:46px;border-radius:50%;background:' + REN[n - 1] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #fff;z-index:2">' + n + "</span>"; };
  var dalga = function (renk, n, tohum) {
    var h = "";
    for (var i = 0; i < n; i++) { var g = 0.25 + 0.7 * Math.abs(Math.sin(i * 0.55 + tohum) * Math.cos(i * 0.21)); h += '<rect x="' + i * 6 + '" y="' + (30 - g * 28) + '" width="4" height="' + g * 56 + '" rx="2"/>'; }
    return '<svg viewBox="0 0 ' + n * 6 + ' 60" preserveAspectRatio="none" style="width:100%;height:58px;fill:' + renk + ';display:block">' + h + "</svg>";
  };
  var iz = function (ad, renk, sol, gen, n, t) {
    return '<div style="display:flex;align-items:center;gap:12px;margin-top:12px"><span style="width:110px;font-weight:800;font-size:20px;color:#5B6270">' + ad + '</span><div style="position:relative;flex:1;height:84px;background:#F0F3F7;border-radius:10px">' +
      '<div style="position:absolute;left:' + sol + '%;width:' + gen + '%;top:6px;bottom:6px;border:3px solid ' + renk + ';border-radius:10px;background:#fff;overflow:hidden"><div style="background:' + renk + ';color:#fff;font-size:15px;font-weight:800;padding:1px 8px">' + t + "</div>" + dalga(renk, n, gen) + "</div></div></div>";
  };
  var aciklama = [["Araç çubuğu", "Oynat, durdur, kes, böl, dışa aktar"], ["Zaman çizelgesi", "Saniyeler soldan sağa akar"], ["Oynatma çizgisi", "Şu an duyulan yer"], ["İzler", "Konuşma, müzik, efekt ayrı satırlarda"], ["Dalga biçimi", "Yüksek dalga, yüksek ses"]];
  var arayuz = '<div style="display:flex;gap:46px;align-items:center">' +
    '<div style="position:relative;width:860px;flex:none">' +
      '<div style="border:2px solid #C9D1DC;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 10px 30px rgba(27,36,64,.08)">' +
        '<div style="background:#2B3445;color:#fff;font-weight:700;font-size:22px;padding:12px 22px">radyo-duyurusu - Ses düzenleyici</div>' +
        '<div style="display:flex;gap:10px;align-items:center;padding:12px 18px;border-bottom:1px solid #DDE2EA;background:#F4F6F9;font-size:20px;font-weight:800">' + ["▶ Oynat", "✂ Kes", "| Böl", "↓ Dışa aktar"].map(function (b) { return '<span style="border:2px solid #C9D1DC;border-radius:8px;padding:6px 14px;background:#fff">' + b + "</span>"; }).join("") + "</div>" +
        '<div style="position:relative;padding:8px 18px 18px">' +
          '<div style="display:flex;margin-left:122px;justify-content:space-between;font-size:17px;color:#5B6270;border-bottom:2px solid #DDE2EA;padding-bottom:4px">' + [0, 5, 10, 15, 20, 25].map(function (t) { return "<span>" + t + " sn</span>"; }).join("") + "</div>" +
          iz("Konuşma", "#2D6CDF", 2, 58, 70, "Duyuru") + iz("Müzik", "#7A4FD0", 0, 84, 90, "Jenerik müziği") + iz("Efekt", "#C8551F", 62, 14, 16, "Zil") +
          '<i style="position:absolute;left:420px;top:8px;bottom:14px;width:4px;background:#D7263D;border-radius:2px"></i>' +
        "</div></div>" +
      no(1, "left:-23px;top:72px") + no(2, "right:-23px;top:126px") + no(3, "left:400px;top:126px") + no(4, "left:-23px;top:240px") + no(5, "left:250px;top:300px") +
    "</div>" +
    '<ol style="list-style:none;display:flex;flex-direction:column;gap:16px;flex:1">' + aciklama.map(function (a, i) {
      return '<li style="display:flex;gap:18px;align-items:center;background:#fff;border-radius:18px;padding:16px 20px"><span style="width:46px;height:46px;border-radius:50%;background:' + REN[i] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span><b style="font-family:Fredoka;font-weight:600;font-size:30px;color:' + REN[i] + ';display:block">' + a[0] + '</b><span style="font-size:24px;color:#4A5570">' + a[1] + "</span></span></li>";
    }).join("") + "</ol></div>";

  window.DESTE = { id: "6-2-5-ses-duzenleme", hafta: 6, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Ses Düzenleme ve Kurgu", alt: "Ses programının özellikleri · Uygun program · Arayüz · Ses dosyası için senaryo", ill: "mikrofon" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Okul radyosu için bir duyuru kaydettik. Ama...", adimlar: [
      { ill: "sessiz", b: "Arkada uğultu var", p: "Sınıfın sesi kayda girmiş", renk: "coral" },
      { ill: "yanlis", b: "Ortada öksürük var", p: "Baştan mı kaydedelim?", renk: "yellow" },
      { ill: "makas", b: "Ses düzenleme", p: "Uğultuyu azaltır, öksürüğü keseriz", renk: "teal" }
    ], not: "Ses düzenleme programıyla kaydı baştan yapmadan düzeltebilir, müzik ve efekt ekleyebiliriz." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "dalga", b: "Temel özellikler", p: "Kayıt, kesme, efekt, dışa aktarma", renk: "blue" },
      { ill: "ekran", b: "Uygun program", p: "Hangi iş için hangi program?", renk: "teal" },
      { ill: "zamancizelgesi", b: "Arayüz", p: "İzler, zaman çizelgesi, araçlar", renk: "purple" },
      { ill: "senaryo", b: "Kurgu", p: "Ses dosyası için senaryo yazma", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "blue", baslik: "Ses Düzenleme Programları", alt: "Temel özelliklerini tanıyalım", ill: "dalga" },
    { tip: "kartlar", ad: "ozellik", ust: "Temel özellikler", baslik: "Ses düzenleme programı neler yapar?", b: "a", kolon: 3, kartlar: [
      { ill: "kayit", b: "Kayıt", p: "Mikrofondan sesi kaydeder", renk: "coral" },
      { ill: "makas", b: "Kesme, bölme", p: "İstenmeyen yerleri çıkarır", renk: "teal" },
      { ill: "nota", b: "Birleştirme", p: "Konuşma, müzik, efekti üst üste koyar", renk: "purple" },
      { ill: "sesseviye", b: "Ses seviyesi", p: "Sesi açar, kısar, yavaşça açar ve kapatır", renk: "blue" },
      { ill: "efekt", b: "Efekt", p: "Gürültüyü azaltır, yankı ekler", renk: "yellow" },
      { ill: "hoparlor", b: "Dışa aktarma", p: "MP3, WAV, OGG dosyası oluşturur", renk: "green" }
    ] },
    { tip: "kartlar", ad: "program", ust: "Uygun program", baslik: "Hangi program bize uygun?", b: "b", kolon: 3, kartlar: [
      { ill: "ekran", b: "Bilgisayarda", p: "Audacity: ücretsiz, Pardus ve Windows'ta çalışır, çok izli", renk: "blue" },
      { ill: "telefon", b: "Telefonda", p: "Ses kaydedici uygulamaları: hızlı kayıt, az düzenleme", renk: "teal" },
      { ill: "bulut", b: "Çevrim içi", p: "Tarayıcıda çalışanlar: kurulum yok, internet ister", renk: "purple" }
    ], not: "Seçerken soralım: Ücretsiz mi? Okuldaki bilgisayarda çalışıyor mu? İhtiyacım olan araçlar var mı?" },
    { tip: "serbest", ad: "arayuz", ust: "Arayüz", baslik: "Ses düzenleme programının ekranı", b: "c", html: arayuz, altEk: "Ekranda radyo-duyurusu dosyası açık. Üç iz var: Konuşma izinde Duyuru, Müzik izinde Jenerik müziği, Efekt izinde Zil. Etiketler: Araç çubuğu, Zaman çizelgesi, Oynatma çizgisi, İzler, Dalga biçimi" },
    { tip: "akis", ad: "duzeltme", ust: "Arayüz", baslik: "Bir kaydı düzeltmenin adımları", b: "c", adimlar: [
      { ill: "oynat", b: "Dinle", p: "Sorunlu yeri bul", renk: "blue" },
      { ill: "buyutec", b: "Seç", p: "Dalganın üstünde sürükle", renk: "yellow" },
      { ill: "makas", b: "Sil", p: "Seçili bölgeyi çıkar", renk: "coral" },
      { ill: "hoparlor", b: "Tekrar dinle", p: "Düzeldi mi?", renk: "green" }
    ] },
    { tip: "kartlar", ad: "degerlendirme-program", ust: "Değerlendirme", baslik: "Ses düzenleme nerede işimize yarar?", b: "ç", kolon: 4, kartlar: [
      { ill: "radyo", b: "Okul radyosu", p: "Duyuru, haber, tören sunumu", renk: "blue" },
      { ill: "podcast", b: "Podcast", p: "Konuşma bölümleri hazırlama", renk: "purple" },
      { ill: "kitaplik", b: "Sesli kitap", p: "Hikâyeyi seslendirme", renk: "green" },
      { ill: "film", b: "Video sesi", p: "Videoya müzik ve efekt", renk: "coral" }
    ], not: "Verimlilik: Baştan kaydetmek yerine küçük bir hatayı birkaç saniyede düzeltiriz." },
    { site: { eslestir: { ust: "ARACI BULALIM", text: "Her işi **ses programındaki uygun araçla** eşleştir.", pairs: [["Kayıttaki öksürüğü çıkarmak", "Seçip silme"], ["Arkadaki uğultuyu azaltmak", "Gürültü azaltma"], ["Müziğin sonunu yumuşatmak", "Yavaşça kapatma"], ["Dosyayı telefonda dinlemek", "MP3 olarak dışa aktarma"]] }, h: "Aracı bulalım", b: "c" } },
    { tip: "bolum", ad: "b2", no: 2, renk: "coral", baslik: "Ses Dosyası İçin Kurgu", alt: "Kaydetmeden önce senaryo yazalım", ill: "senaryo" },
    { tip: "kartlar", ad: "problem", ust: "Gerçek hayat problemi", baslik: "Ses dosyası hangi sorunu çözecek?", kolon: 3, kartlar: [
      { ill: "kitaplik", b: "Kütüphane boş kalıyor", p: "Okul radyosunda kütüphane haftası duyurusu", renk: "green" },
      { ill: "cevre", b: "Çöpler karışık atılıyor", p: "Geri dönüşüm hakkında kısa bir anons", renk: "teal" },
      { ill: "saat", b: "Teneffüs dönüşü gecikme", p: "Zil öncesi hatırlatma sesi", renk: "yellow" }
    ], not: "Önce sorunu ve dinleyiciyi belirleriz: Kim dinleyecek? Dinleyince ne yapsın?" },
    { tip: "kartlar", ad: "unsurlar", ust: "Senaryo unsurları", baslik: "Senaryoda neler olur?", kolon: 4, kartlar: [
      { ill: "cocuklar", b: "Dinleyici", p: "Kime sesleniyoruz?", renk: "blue" },
      { ill: "iletisim", b: "Mesaj", p: "Tek cümlelik ana fikir", renk: "coral" },
      { ill: "mikrofon", b: "Sesler", p: "Konuşmacı, müzik, efekt", renk: "purple" },
      { ill: "saat", b: "Süre ve sıra", p: "Ne zaman ne duyulacak?", renk: "yellow" }
    ] },
    { tip: "serbest", ad: "senaryo-ornek", ust: "Senaryo", baslik: "Örnek senaryo: Kütüphane haftası", html: '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:22px">' + [["0-2 sn", "Zil sesi", "Dikkat çeker", "#C8551F", "efekt"], ["2-16 sn", "Duyuru", "\"Kütüphane haftası başlıyor! Her teneffüs kitap ödünç alabilirsiniz.\"", "#2D6CDF", "mikrofon"], ["0-18 sn", "Fon müziği", "Kısık ve yavaşça açılır", "#7A4FD0", "nota"], ["16-19 sn", "Alkış", "Neşeli bir bitiş", "#2F7F45", "cocuklar"]].map(function (x) {
        return '<div style="background:#fff;border-radius:24px;padding:26px;border-top:10px solid ' + x[3] + '"><b style="font-family:Fredoka;font-size:26px;color:' + x[3] + '">' + x[0] + '</b><div style="font-family:Fredoka;font-weight:600;font-size:36px;color:#1B2440;margin:8px 0">' + x[1] + '</div><div style="font-size:24px;color:#4A5570;line-height:1.35">' + x[2] + "</div></div>";
      }).join("") + "</div>", not: "Senaryo bir tablo gibidir: zaman, ses, ne söylendiği. Kayıt yaparken bu tabloya bakarız." },
    { tip: "karsi", ad: "senaryo-degerlendir", ust: "Senaryoyu değerlendirme", baslik: "Senaryomuz hazır mı?",
      sol: { renk: "green", ill: "tamam", b: "Bütünlük", maddeler: ["Başı, ortası, sonu var", "Tüm unsurlar yer alıyor", "Mesaj tek ve açık"] },
      sag: { renk: "blue", ill: "buyutec", b: "Kullanışlılık", maddeler: ["Süre kısa: en fazla 30 saniye", "Dinleyici ne yapacağını anlıyor", "Okul radyosunda çalınabilir"] } },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Fotoğrafı kırpmak", "Kayıttaki uğultuyu azaltmak", "Tablo hesaplamak", "Sunum hazırlamak"], ok: 1, why: "Ses düzenleme programları kayıt, kesme, gürültü azaltma ve efekt gibi işleri yapar." }, h: "Hangisi ses düzenleme programıyla yapılır?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Ücretli ve yalnızca bir işletim sisteminde çalışan", "Okulda kurulamayan", "Ücretsiz, Pardus'ta çalışan ve çok izli", "İnternetsiz hiç açılmayan"], ok: 2, why: "Okul laboratuvarı için ücretsiz, Pardus'ta çalışan ve ihtiyacımız olan araçları olan program uygundur." }, h: "Okul laboratuvarı için hangi ses programı uygundur?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Oynatma çizgisi", "Dışa aktar düğmesi", "Dalga biçimi", "İz adı"], ok: 0, why: "Oynatma çizgisi, şu anda duyulan yeri gösterir." }, h: "Ses programında şu anda duyulan yeri gösteren dikey çizgiye ne denir?", b: "c" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Dosyanın adı", "Bilgisayarın hızı", "Mikrofonun rengi", "Dinleyici ve mesaj"], ok: 3, why: "Senaryo unsurları dinleyici, mesaj, sesler, süre ve sıradır." }, h: "Hangisi bir ses senaryosunun unsurudur?" } },
    { tip: "oz", ad: "oz", maddeler: ["Ses düzenleme programlarının temel özelliklerini sayabilirim.", "İhtiyacıma uygun ses programını seçebilirim.", "Ses programında kesme, seviye ve dışa aktarma araçlarını kullanabilirim.", "Bir problem için dinleyici, mesaj ve sesleri belirleyip senaryo yazabilirim."] }
  ] };
})();
