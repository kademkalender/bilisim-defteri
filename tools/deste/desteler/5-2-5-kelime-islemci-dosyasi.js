/* 5. sınıf 12. hafta · BTY.5.2.5 Kelime işlemci dosyası geliştirebilme (a, b)
   Öğretmenin isteğiyle uygulama PowerPoint ile: dosyayı planlama, biçimlendirme, resim ve tablo ekleme, tema, yazım denetimi,
   ölçütlerle ve akranla değerlendirme. Yıllık plandaki destekleme (İstiklal Marşı'nın ilk iki kıtası) ve
   zenginleştirme (engellilerle ilgili dergi) etkinlikleri derste kullanıldı. Kaynak sunum yok, kazanımdan yazıldı. */
(function () {
  var REN = ["#D94A2B", "#6448D1", "#0E7C7C", "#2F6FD6", "#C98A00", "#2F7F45"];
  var top = function (n, stil) { return '<span style="position:absolute;' + stil + ';width:46px;height:46px;border-radius:50%;background:' + REN[n - 1] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #fff;z-index:2">' + n + "</span>"; };
  var etiketler = function (liste) {
    return '<ol style="list-style:none;display:flex;flex-direction:column;gap:12px;flex:1">' + liste.map(function (a, i) {
      return '<li style="display:flex;gap:16px;align-items:center;background:#fff;border-radius:16px;padding:12px 18px"><span style="width:42px;height:42px;border-radius:50%;background:' + REN[i] + ';color:#fff;font-family:Fredoka;font-weight:700;font-size:24px;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span><b style="font-family:Fredoka;font-weight:600;font-size:27px;display:block">' + a[0] + '</b><span style="font-size:22px;color:#4A5570">' + a[1] + "</span></span></li>";
    }).join("") + "</ol>";
  };

  // Küçük slayt çizimi (örnek sunumun slaytları)
  var mini = function (w, ic) { return '<div style="width:' + w + 'px;height:' + Math.round(w * 9 / 16) + 'px;background:#fff;border-radius:10px;box-shadow:0 6px 18px rgba(27,36,64,.14);padding:20px 30px;display:flex;flex-direction:column;gap:12px;overflow:hidden">' + ic + "</div>"; };
  var bas = function (t, k) { return '<div style="font-family:Fredoka;font-weight:600;font-size:' + (k || 28) + 'px;color:#2F6FD6">' + t + "</div>"; };
  var satirlar = function (n) { var o = ""; for (var i = 0; i < n; i++) o += '<div style="height:11px;border-radius:5px;background:#C9D1DC;width:' + (90 - i * 12) + '%"></div>'; return o; };
  var damla = '<div style="width:110px;height:84px;border-radius:8px;background:#D7EAFB;flex:none;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px"><div style="width:32px;height:46px;background:#2F6FD6;border-radius:50% 50% 50% 50%/60% 60% 40% 40%"></div></div>';
  var tab = '<div style="border:2px solid #C9D1DC;border-radius:6px;height:120px;background:repeating-linear-gradient(#fff 0 38px,#C9D1DC 38px 40px)"></div>';
  var slaytlar = [
    ["Kapak slaytı", "Başlık, sınıf, ad", '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px">' + bas("Damla Damla Tasarruf", 36) + '<div style="font-size:20px;color:#8A94A6">5-A sınıfı · Aralık</div></div>'],
    ["İçerik slaytı", "Başlık ve kısa maddeler", bas("Neden tasarruf?") + '<div style="display:flex;gap:10px"><div style="flex:1;display:flex;flex-direction:column;gap:7px;padding-top:6px">' + satirlar(3) + "</div>" + damla + "</div>"],
    ["Tablolu slayt", "Bilgiyi düzenli gösterir", bas("Sınıfımızın sözleri") + tab],
    ["Kaynak slaytı", "Görsel ve bilgi kaynakları", bas("Kaynaklar") + '<div style="font-size:21px;color:#4A5570;line-height:1.6">Görseller: kendi çizimimiz<br>Bilgi: Fen bilimleri ders kitabı</div>']
  ];
  var sunum = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:36px 50px">' + slaytlar.map(function (x, i) {
    return '<div style="display:flex;gap:26px;align-items:center"><div style="position:relative;flex:none">' + mini(420, x[2]) + top(i + 1, "left:-20px;top:-20px") + '</div><div><b style="font-family:Fredoka;font-weight:600;font-size:28px;color:' + REN[i] + ';display:block">' + x[0] + '</b><span style="font-size:22px;color:#4A5570">' + x[1] + "</span></div></div>";
  }).join("") + "</div>";

  // PowerPoint ekranı: hangi sekmede ne var
  var sekme = function (ad, renk) { return '<span style="padding:6px 12px;border-radius:8px;' + (renk ? "background:" + renk + ";color:#fff" : "") + '">' + ad + "</span>"; };
  var arayuz = '<div style="display:flex;gap:40px;align-items:center">' +
    '<div style="position:relative;width:880px;flex:none">' +
      '<div style="border:2px solid #C9D1DC;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 10px 30px rgba(27,36,64,.08)">' +
        '<div style="background:#2B3445;color:#fff;font-weight:700;font-size:20px;padding:9px 22px">5A_Ayse_Tasarruf.pptx - PowerPoint</div>' +
        '<div style="display:flex;gap:6px;padding:8px 14px;font-size:19px;font-weight:700;color:#1B2440;background:#F4F6F9">' + sekme("Dosya") + sekme("1 Giriş", REN[0]) + sekme("2 Ekle", REN[1]) + sekme("3 Tasarım", REN[2]) + sekme("Geçişler") + sekme("4 Gözden Geçir", REN[3]) + "</div>" +
        '<div style="display:flex;background:#DDE3EC;height:340px">' +
          '<div style="width:150px;background:#EEF1F5;padding:12px;display:flex;flex-direction:column;gap:10px">' + [1, 2, 3].map(function (n) { return '<div style="display:flex;gap:6px;align-items:flex-start"><span style="font-size:14px;color:#4A5570">' + n + '</span><div style="flex:1;aspect-ratio:16/9;background:#fff;border-radius:4px;' + (n === 2 ? "outline:3px solid #D94A2B" : "") + '"></div></div>'; }).join("") + "</div>" +
          '<div style="flex:1;padding:24px 34px"><div style="background:#fff;height:100%;padding:22px 30px;border-radius:4px">' +
            bas("Neden tasarruf?", 30) +
            '<div style="display:flex;gap:16px;margin-top:12px"><ul style="flex:1;font-size:19px;line-height:1.6;color:#1B2440;padding-left:22px;margin:0"><li>Su boşa akmasın.</li><li>Işığı <span style="text-decoration:underline wavy #D94A2B">söndürrüm</span>.</li><li>Doğayı koruruz.</li></ul>' + damla + "</div>" +
          "</div></div>" +
        "</div>" +
        '<div style="display:flex;justify-content:space-between;padding:7px 22px;font-size:17px;color:#4A5570;background:#F4F6F9;border-top:1px solid #DDE2EA"><span>Slayt 2 / 4</span><span>Türkçe</span><span>Slayt gösterisi: F5</span></div>' +
      "</div>" +
      top(5, "left:395px;top:213px") + top(6, "left:-23px;top:150px") +
    "</div>" +
    etiketler([["Giriş", "Yeni slayt, yazı tipi, boyut, renk"], ["Ekle", "Resim, tablo, slayt numarası"], ["Tasarım", "Tema, arka plan"], ["Gözden Geçir", "Yazım denetimi (F7)"], ["Kırmızı dalgalı çizgi", "Yazım hatası olabilir"], ["Slayt bölmesi", "Slaytları sırala"]]) +
  "</div>";

  // Değerlendirme ölçütleri
  var olcut = '<div style="display:flex;gap:50px;align-items:center"><ul style="list-style:none;display:flex;flex-direction:column;gap:14px;flex:1">' +
    [["İçerik", "Konuya uygun, bilgiler doğru."], ["Düzen", "Her slaytın başlığı var, sıra mantıklı."], ["Okunurluk", "Az yazı, büyük harf, renkler okunuyor."], ["Ekler", "Resim ve tablo konuyla ilgili, kaynak slaytı var."], ["Yazım", "Yazım hatası yok, noktalama doğru."], ["Dosya", "Anlaşılır adla kaydedildi, PDF'si var."]].map(function (m, i) {
      return '<li style="background:#fff;border-radius:18px;padding:16px 24px;font-size:26px;display:flex;gap:20px;align-items:center"><span style="width:42px;height:42px;border-radius:10px;border:4px solid ' + REN[i] + ';flex:none"></span><span><b style="font-family:Fredoka;font-weight:600;color:' + REN[i] + '">' + m[0] + ":</b> " + m[1] + "</span></li>";
    }).join("") + '</ul></div>';


  window.DESTE = { id: "5-2-5-kelime-islemci-dosyasi", sinif: 5, hafta: 12, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Kelime İşlemci Dosyası Geliştirme", alt: "Dosyayı planlama · PowerPoint'te geliştirme · Değerlendirme", ill: "ekran" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Sınıfça bir konuyu anlatacağız. İyi bir dosya nasıl hazırlanır?", adimlar: [
      { ill: "plan", b: "Planla", p: "Ne anlatacağım, kaç slayt olacak?", renk: "yellow" },
      { ill: "bicim", b: "Geliştir", p: "Yaz, biçimlendir, resim ve tablo ekle", renk: "purple" },
      { ill: "tamam", b: "Değerlendir", p: "Ölçütlere bak, arkadaşına göster", renk: "green" }
    ], not: "Geçen hafta Word'de ilk belgemizi yaptık. Bugün aynı becerilerle PowerPoint'te düzenli ve okunaklı bir dosya geliştireceğiz." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "plan", b: "Planlama", p: "Dosyanın bölümleri", renk: "yellow" },
      { ill: "bicim", b: "Biçimlendirme", p: "Başlık, yazı, tema", renk: "purple" },
      { ill: "resim", b: "Ekleme", p: "Resim, tablo, slayt numarası", renk: "blue" },
      { ill: "terazi", b: "Değerlendirme", p: "Ölçütler ve akran", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "yellow", baslik: "Dosyamı Planlıyorum", alt: "Başlamadan önce düşünelim", ill: "plan" },
    { tip: "kartlar", ad: "planla", ust: "Planlama", baslik: "Başlamadan önce kendine sor", b: "a", kolon: 4, kartlar: [
      { ill: "hedef", b: "Amaç", p: "Dosya ne için? Anlatım, duyuru, ödev?", renk: "coral" },
      { ill: "cocuklar", b: "İzleyici", p: "Kim görecek? Arkadaşlar, aileler?", renk: "teal" },
      { ill: "liste", b: "Bölümler", p: "Kaç slayt, her slaytta ne var?", renk: "purple" },
      { ill: "kitaplik", b: "Bilgi ve kaynak", p: "Bilgi doğru mu, nereden aldım?", renk: "blue" }
    ] },
    { tip: "serbest", ad: "bolumler", ust: "Örnek dosya", baslik: "Dört slaytlık bir dosyanın bölümleri", b: "a", html: sunum,
      altEk: "Damla Damla Tasarruf adlı dört slaytlık örnek dosya. 1 Kapak slaytı: başlık, sınıf, ad; ortada Damla Damla Tasarruf, altında 5-A sınıfı, Aralık. 2 İçerik slaytı: Neden tasarruf? başlığı, kısa maddeler ve su damlası resmi. 3 Tablolu slayt: Sınıfımızın sözleri başlığı ve bir tablo. 4 Kaynak slaytı: Görseller: kendi çizimimiz; Bilgi: Fen bilimleri ders kitabı." },
    { tip: "bolum", ad: "b2", no: 2, renk: "purple", baslik: "Dosyamı Geliştiriyorum", alt: "PowerPoint'te biçimlendirme ve ekleme", ill: "ekran" },
    { tip: "kartlar", ad: "bicimlendir", ust: "Biçimlendirme", baslik: "Slaytları okunaklı yapalım", b: "a", kolon: 3, kartlar: [
      { ill: "liste", b: "Yeni slayt", p: "Giriş → Yeni Slayt. Her konuya bir slayt", renk: "teal" },
      { ill: "bicim", b: "Yazı tipi ve boyut", p: "Sade yazı tipi; başlık büyük, metin en az 24", renk: "purple" },
      { ill: "palet", b: "Tema ve renk", p: "Tasarım → Temalar. Açık zemine koyu yazı", renk: "coral" },
      { ill: "liste", b: "Az yazı", p: "Bir slaytta en fazla 4 kısa madde", renk: "blue" },
      { ill: "kalem", b: "Başlık", p: "Her slaytın kısa bir başlığı olsun", renk: "green" },
      { ill: "belge", b: "Düzen", p: "Yazı ve resim birbirinin üstüne binmesin", renk: "yellow" }
    ] },
    { tip: "kartlar", ad: "ekle", ust: "Ekleme", baslik: "Slayta resim, tablo ve slayt numarası ekleyelim", b: "a", kolon: 3, kartlar: [
      { ill: "resim", b: "Resim", p: "Ekle → Resimler → Bu Cihaz. Köşesinden tutup boyutlandır.", renk: "blue" },
      { ill: "tablo", b: "Tablo", p: "Ekle → Tablo. Satır ve sütun sayısını seç.", renk: "teal" },
      { ill: "belge", b: "Slayt numarası", p: "Ekle → Slayt Numarası → Tümüne Uygula.", renk: "purple" }
    ], not: "Resim olarak 9. ve 10. haftada kendi çizdiğin resmi ya da afişi kullanabilirsin. Başkasının resmini kullanırsan kaynağını yaz." },
    { tip: "kartlar", ad: "duzen", ust: "Düzen ve yazım", baslik: "Sırayı düzenleyelim, hataları bulalım", b: "a", kolon: 3, kartlar: [
      { ill: "sirala", b: "Slayt sırası", p: "Soldaki bölmede slaytı sürükleyerek taşı", renk: "teal" },
      { ill: "buyutec", b: "Yazım denetimi", p: "Gözden Geçir → Yazım Denetimi (F7)", renk: "coral" },
      { ill: "oynat", b: "Slayt gösterisi", p: "F5 ile baştan izle, eksikleri bul", renk: "yellow" }
    ] },
    { tip: "serbest", ad: "sekmeler", ust: "PowerPoint ekranı", baslik: "Hangi iş hangi sekmede?", b: "a", html: arayuz,
      not: "Pardus'taki LibreOffice Impress'te aynı işler menülerdedir: Slayt → Yeni Slayt, Ekle → Görüntü, Araçlar → Yazım Denetimi (F7).",
      altEk: "PowerPoint'te 5A_Ayse_Tasarruf.pptx açık. Sekmeler: Dosya, Giriş, Ekle, Tasarım, Geçişler, Gözden Geçir. Solda slayt bölmesinde üç küçük slayt var, ikincisi seçili. Ortadaki slaytta Neden tasarruf? başlığı, üç madde ve su damlası resmi var; söndürrüm kelimesinin altında kırmızı dalgalı çizgi var. Etiketler: 1 Giriş: yeni slayt, yazı tipi, boyut, renk. 2 Ekle: resim, tablo, slayt numarası. 3 Tasarım: tema, arka plan. 4 Gözden Geçir: yazım denetimi (F7). 5 Kırmızı dalgalı çizgi: yazım hatası olabilir. 6 Slayt bölmesi: slaytları sırala." },
    { site: { eslestir: { ust: "SEKMEYİ BULALIM", text: "Her işi **PowerPoint'te yapıldığı sekmeyle** eşleştir.", pairs: [["Yeni slayt açmak", "Giriş"], ["Slayta tablo koymak", "Ekle"], ["Tema seçmek", "Tasarım"], ["Yazım hatalarını bulmak", "Gözden Geçir"]] }, h: "Sekmeyi bulalım", b: "a" } },
    { tip: "karsi", ad: "kaydet", ust: "Kaydetme", baslik: "Dosyamı iki biçimde kaydederim", b: "a",
      sol: { renk: "blue", ill: "ekran", b: ".pptx", maddeler: ["Düzenlemeye devam edebilirim", "Dosya → Farklı Kaydet", "Ctrl + S ile sık sık kaydederim"] },
      sag: { renk: "coral", ill: "pdf", b: ".pdf", maddeler: ["Değiştirilemez, her yerde aynı görünür", "Farklı Kaydet → Dosya türü: PDF", "Paylaşmak ve yazdırmak için"] },
      not: "Dosya adı örneği: 5A_Ayse_Tasarruf.pptx. Boşluk yerine alt çizgi kullan." },
    { tip: "bolum", ad: "b3", no: 3, renk: "coral", baslik: "Dosyamı Değerlendiriyorum", alt: "Ölçütler ve akran değerlendirmesi", ill: "terazi" },
    { tip: "serbest", ad: "olcutler", ust: "Değerlendirme ölçütleri", baslik: "Dosyam hazır mı?", b: "b", html: olcut,
      altEk: "Altı ölçüt: İçerik: konuya uygun, bilgiler doğru. Düzen: her slaytın başlığı var, sıra mantıklı. Okunurluk: az yazı, büyük harf, renkler okunuyor. Ekler: resim ve tablo konuyla ilgili, kaynak slaytı var. Yazım: yazım hatası yok, noktalama doğru. Dosya: anlaşılır adla kaydedildi, PDF'si var." },
    { tip: "akis", ad: "akran", ust: "Akran değerlendirmesi", baslik: "Arkadaşımın dosyasına bakıyorum: 2 yıldız, 1 dilek", b: "b", adimlar: [
      { ill: "oynat", b: "İzle", p: "Arkadaşının dosyasını F5 ile izle", renk: "teal" },
      { ill: "kupa", b: "2 yıldız", p: "Beğendiğin iki şeyi yaz", renk: "yellow" },
      { ill: "ampul", b: "1 dilek", p: "Geliştirebileceği bir şey öner", renk: "purple" },
      { ill: "kalem", b: "Düzelt", p: "Önerilere göre dosyanı geliştir", renk: "green" }
    ], not: "Öneriyi nazikçe söyleriz: \"Başlığın daha büyük olursa arkadan da okunur.\"" },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Hemen yazmaya başlamak", "Dosyanın amacını ve izleyicisini düşünmek", "Önce temayı seçmek", "Dosyayı PDF yapmak"], ok: 1, why: "Başlamadan önce dosyanın ne için olduğunu ve kimin göreceğini düşünürüz; slaytları buna göre planlarız." }, h: "Bir dosya hazırlarken ilk ne yaparız?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Giriş", "Tasarım", "Ekle", "Gözden Geçir"], ok: 2, why: "Resim, tablo ve slayt numarası Ekle sekmesinden eklenir." }, h: "PowerPoint'te slayta tablo eklemek için hangi sekmeyi açarız?", b: "a" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Resmi büyütürüm", "Temayı değiştiririm", "Dosyayı kapatırım", "Kelimeyi kontrol eder, yanlışsa düzeltirim"], ok: 3, why: "Kırmızı dalgalı çizgi yazım hatası olabileceğini gösterir; kelimeyi kontrol eder, F7 ile yazım denetimi yaparız." }, h: "Bir kelimenin altında kırmızı dalgalı çizgi var. Ne yaparsın?", b: "b" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Dosyan çok kötü olmuş.", "Başlığın daha büyük olursa arkadan da okunur.", "Hiçbir şey söylemem.", "Benimki daha güzel."], ok: 1, why: "Akran değerlendirmesinde öneriyi nazikçe ve ölçüte bakarak söyleriz." }, h: "Arkadaşının dosyasına bir dilek yazacaksın. Hangisi uygun?", b: "b" } },
    { tip: "oz", ad: "oz", maddeler: ["Bir dosyayı amacına ve izleyicisine göre planlayabilirim.", "PowerPoint'te slayt ekleyip biçimlendirebilir, resim ve tablo koyabilirim.", "Dosyamı .pptx ve PDF olarak kaydedebilirim.", "Dosyamı ölçütlerle değerlendirip arkadaşıma nazikçe öneri verebilirim."] },
    { tip: "karsi", ad: "powerpoint-impress", ust: "Karşılaştıralım", baslik: "Microsoft PowerPoint ve LibreOffice Impress", b: "b",
      sol: { renk: "coral", ill: "ekran", b: "Microsoft PowerPoint", maddeler: ["İnternetsiz çalışır", "Ücretli: lisans gerekir", "Windows ve Mac", "Kaydeder: .pptx"] },
      sag: { renk: "teal", ill: "ekran", b: "LibreOffice Impress", maddeler: ["İnternetsiz çalışır", "Ücretsiz, açık kaynak", "Pardus'ta hazır, Windows'a da kurulur", "Kaydeder: .odp, .pptx da açar"] },
      not: "İki programda da aynı işleri yaparız; yalnızca düğme ve menü yerleri biraz farklıdır." },
    { tip: "bolum", ad: "b4", no: 4, renk: "coral", baslik: "Uygulama: Damla Damla Tasarruf", alt: "PowerPoint'te dört slaytlık bir dosya geliştirelim", ill: "ekran" },
    { tip: "akis", ad: "adimlar", ust: "Uygulama", baslik: "Dosyam: Damla Damla Tasarruf", b: "a", adimlar: [
      { ill: "plan", b: "Planla", p: "Konu, izleyici, 4 slayt", renk: "yellow" },
      { ill: "liste", b: "Slaytlar", p: "Kapak, içerik, tablo, kaynak", renk: "teal" },
      { ill: "bicim", b: "Biçimlendir", p: "Tema, boyut, renk", renk: "purple" },
      { ill: "resim", b: "Ekle", p: "Resim, tablo, slayt no", renk: "blue" },
      { ill: "pdf", b: "Denetle, kaydet", p: "F7, sonra .pptx ve PDF", renk: "green" }
    ], not: "Bitirince F5 ile baştan izle, ölçütlerle kendine bak, sonra arkadaşınla 2 yıldız 1 dilek yapın." },
  ] };
})();
