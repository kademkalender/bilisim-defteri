/* 5. sınıf 12. hafta · BTY.5.2.5 Kelime işlemci dosyası geliştirebilme (a, b)
   11. haftanın devamı: Word'de belgeyi planlama, biçimlendirme, resim ve tablo ekleme, sayfa düzeni, yazım denetimi,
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

  // Örnek belge: tasarruf bülteni (bölümleri numaralı)
  var bulten = '<div style="display:flex;gap:56px;align-items:center">' +
    '<div style="position:relative;width:520px;height:600px;flex:none">' +
      '<div style="width:100%;height:100%;background:#fff;border-radius:10px;box-shadow:0 10px 30px rgba(27,36,64,.14);padding:34px 40px;display:flex;flex-direction:column;gap:14px">' +
        '<div style="font-family:Fredoka;font-weight:600;font-size:36px;color:#2F6FD6;text-align:center">Damla Damla Tasarruf</div>' +
        '<div style="font-size:18px;color:#8A94A6;text-align:center;margin-top:-8px">5-A sınıfı bülteni · Aralık</div>' +
        '<div style="font-family:Fredoka;font-weight:600;font-size:23px;color:#1B2440">Neden tasarruf?</div>' +
        '<div style="display:flex;gap:14px"><div style="font-size:17px;line-height:1.5;color:#4A5570;flex:1">Bir musluk bir gün açık kalırsa kovalarca su boşa akar. Suyu ve elektriği dikkatli kullanırsak doğayı koruruz.</div>' +
          '<div style="width:130px;height:110px;border-radius:10px;background:#D7EAFB;flex:none;display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px"><div style="width:40px;height:56px;background:#2F6FD6;border-radius:50% 50% 50% 50%/60% 60% 40% 40%"></div></div></div>' +
        '<div style="font-family:Fredoka;font-weight:600;font-size:23px;color:#1B2440">Sınıfımızın sözleri</div>' +
        '<table style="border-collapse:collapse;font-size:17px;color:#1B2440;width:100%"><tr><th style="border:2px solid #C9D1DC;padding:6px 10px;background:#F1F6F9;text-align:left">Nerede?</th><th style="border:2px solid #C9D1DC;padding:6px 10px;background:#F1F6F9;text-align:left">Ne yaparım?</th></tr>' +
          '<tr><td style="border:2px solid #C9D1DC;padding:6px 10px">Lavabo</td><td style="border:2px solid #C9D1DC;padding:6px 10px">Musluğu kapatırım.</td></tr>' +
          '<tr><td style="border:2px solid #C9D1DC;padding:6px 10px">Sınıf</td><td style="border:2px solid #C9D1DC;padding:6px 10px">Çıkarken ışığı söndürürüm.</td></tr></table>' +
        '<div style="margin-top:auto;font-size:15px;color:#8A94A6;text-align:right">Görsel: kendi çizimimiz · Sayfa 1</div>' +
      "</div>" +
      top(1, "left:-23px;top:36px") + top(2, "right:-23px;top:120px") + top(3, "right:-23px;top:210px") + top(4, "left:-23px;top:410px") + top(5, "right:-23px;bottom:22px") +
    "</div>" +
    etiketler([["Başlık", "Büyük, renkli, ortada"], ["Alt başlık", "Bölümleri ayırır"], ["Resim", "Konuyla ilgili, kaynağı yazılı"], ["Tablo", "Bilgiyi düzenli gösterir"], ["Kaynak ve sayfa numarası", "Belgenin sonunda"]]) +
  "</div>";

  // Word ekranında bülten: hangi sekmede ne var
  var sekme = function (ad, renk) { return '<span style="padding:6px 14px;border-radius:8px;' + (renk ? "background:" + renk + ";color:#fff" : "") + '">' + ad + "</span>"; };
  var arayuz = '<div style="display:flex;gap:40px;align-items:center">' +
    '<div style="position:relative;width:860px;flex:none">' +
      '<div style="border:2px solid #C9D1DC;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 10px 30px rgba(27,36,64,.08)">' +
        '<div style="background:#2B3445;color:#fff;font-weight:700;font-size:20px;padding:9px 22px">5A_Ayse_Bulten.docx - Word</div>' +
        '<div style="display:flex;gap:10px;padding:8px 18px;font-size:20px;font-weight:700;color:#1B2440;background:#F4F6F9">' + sekme("Dosya") + sekme("1 Giriş", REN[0]) + sekme("2 Ekle", REN[1]) + sekme("Tasarım") + sekme("3 Düzen", REN[2]) + sekme("4 Gözden Geçir", REN[3]) + "</div>" +
        '<div style="background:#DDE3EC;padding:20px 150px 0;height:330px"><div style="background:#fff;height:100%;padding:26px 40px">' +
          '<div style="font-family:Fredoka;font-weight:600;font-size:30px;color:#2F6FD6;text-align:center">Damla Damla Tasarruf</div>' +
          '<div style="font-size:18px;line-height:1.6;color:#1B2440;margin-top:12px">Bir musluk bir gün açık kalırsa kovalarca su boşa akar. Suyu ve elektriği <span style="text-decoration:underline wavy #D94A2B">dikatli</span> kullanırsak doğayı koruruz.</div>' +
          '<div style="display:flex;gap:10px;margin-top:14px"><div style="width:110px;height:70px;border-radius:8px;background:#D7EAFB"></div><div style="flex:1;border:2px solid #C9D1DC;border-radius:6px;height:70px;background:repeating-linear-gradient(#fff 0 22px,#C9D1DC 22px 24px)"></div></div>' +
        "</div></div>" +
        '<div style="display:flex;justify-content:space-between;padding:7px 22px;font-size:17px;color:#4A5570;background:#F4F6F9;border-top:1px solid #DDE2EA"><span>Sayfa 1 / 1</span><span>58 kelime</span><span>Türkçe</span></div>' +
      "</div>" +
      top(5, "left:126px;top:212px") +
    "</div>" +
    etiketler([["Giriş", "Yazı tipi, boyut, renk, hizalama, madde işareti"], ["Ekle", "Resim, tablo, sayfa numarası"], ["Düzen", "Kenar boşlukları, sayfa yönü"], ["Gözden Geçir", "Yazım denetimi (F7)"], ["Kırmızı dalgalı çizgi", "Yazım hatası olabilir"]]) +
  "</div>";

  // Değerlendirme ölçütleri
  var olcut = '<div style="display:flex;gap:50px;align-items:center"><ul style="list-style:none;display:flex;flex-direction:column;gap:14px;flex:1">' +
    [["İçerik", "Konuya uygun, bilgiler doğru."], ["Düzen", "Başlık, alt başlık ve paragraflar belirgin."], ["Okunurluk", "Yazı tipi sade, boyut yeterli, renkler okunuyor."], ["Ekler", "Resim ve tablo konuyla ilgili, kaynağı yazılı."], ["Yazım", "Yazım hatası yok, noktalama doğru."], ["Dosya", "Anlaşılır adla kaydedildi, PDF'si var."]].map(function (m, i) {
      return '<li style="background:#fff;border-radius:18px;padding:16px 24px;font-size:26px;display:flex;gap:20px;align-items:center"><span style="width:42px;height:42px;border-radius:10px;border:4px solid ' + REN[i] + ';flex:none"></span><span><b style="font-family:Fredoka;font-weight:600;color:' + REN[i] + '">' + m[0] + ":</b> " + m[1] + "</span></li>";
    }).join("") + '</ul></div>';

  window.DESTE = { id: "5-2-5-kelime-islemci-dosyasi", sinif: 5, hafta: 12, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "Kelime İşlemci Dosyası Geliştirme", alt: "Belgeyi planlama · Biçimlendirme · Resim ve tablo · Değerlendirme", ill: "belge" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Sınıf bültenimiz panoya asılacak. İyi bir belge nasıl olur?", adimlar: [
      { ill: "plan", b: "Planla", p: "Ne anlatacağım, hangi bölümler olacak?", renk: "yellow" },
      { ill: "bicim", b: "Geliştir", p: "Yaz, biçimlendir, resim ve tablo ekle", renk: "purple" },
      { ill: "tamam", b: "Değerlendir", p: "Ölçütlere bak, arkadaşına göster", renk: "green" }
    ], not: "Geçen hafta Word'de ilk belgemizi yaptık. Bugün tek sayfalık, düzenli ve okunaklı bir belge geliştireceğiz." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
      { ill: "plan", b: "Planlama", p: "Belgenin bölümleri", renk: "yellow" },
      { ill: "bicim", b: "Biçimlendirme", p: "Başlık, paragraf, hizalama", renk: "purple" },
      { ill: "resim", b: "Ekleme", p: "Resim, tablo, sayfa numarası", renk: "blue" },
      { ill: "terazi", b: "Değerlendirme", p: "Ölçütler ve akran", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "yellow", baslik: "Belgemi Planlıyorum", alt: "Yazmadan önce düşünelim", ill: "plan" },
    { tip: "kartlar", ad: "planla", ust: "Planlama", baslik: "Yazmaya başlamadan önce kendine sor", b: "a", kolon: 4, kartlar: [
      { ill: "hedef", b: "Amaç", p: "Belge ne için? Bülten, ödev, davetiye?", renk: "coral" },
      { ill: "cocuklar", b: "Okuyucu", p: "Kim okuyacak? Arkadaşlar, aileler?", renk: "teal" },
      { ill: "liste", b: "Bölümler", p: "Başlık, alt başlıklar, resim, tablo", renk: "purple" },
      { ill: "kitaplik", b: "Bilgi ve kaynak", p: "Bilgi doğru mu, nereden aldım?", renk: "blue" }
    ] },
    { tip: "serbest", ad: "bolumler", ust: "Örnek belge", baslik: "Bir belgenin bölümleri", b: "a", html: bulten,
      altEk: "Örnek belge: 5-A sınıfının Damla Damla Tasarruf bülteni. En üstte mavi, ortalanmış başlık; Neden tasarruf? alt başlığı ve yanında su damlası resmi olan bir paragraf; Sınıfımızın sözleri alt başlığı altında Nerede? ve Ne yaparım? sütunlu bir tablo: Lavabo, musluğu kapatırım; Sınıf, çıkarken ışığı söndürürüm. En altta Görsel: kendi çizimimiz ve Sayfa 1. Etiketler: 1 Başlık: büyük, renkli, ortada. 2 Alt başlık: bölümleri ayırır. 3 Resim: konuyla ilgili, kaynağı yazılı. 4 Tablo: bilgiyi düzenli gösterir. 5 Kaynak ve sayfa numarası: belgenin sonunda." },
    { tip: "bolum", ad: "b2", no: 2, renk: "purple", baslik: "Belgemi Geliştiriyorum", alt: "Word'de biçimlendirme ve ekleme", ill: "logo:word" },
    { tip: "kartlar", ad: "bicimlendir", ust: "Biçimlendirme", baslik: "Metni okunaklı yapalım", b: "a", kolon: 3, kartlar: [
      { ill: "bicim", b: "Yazı tipi ve boyut", p: "Sade bir yazı tipi; başlık büyük, metin 12-14", renk: "purple" },
      { ill: "palet", b: "Renk", p: "Az ve uyumlu renk; açık zemine koyu yazı", renk: "coral" },
      { ill: "liste", b: "Hizalama", p: "Başlık ortada, paragraf iki yana ya da sola", renk: "teal" },
      { ill: "liste", b: "Madde işareti", p: "Sıralı bilgiyi madde madde yaz", renk: "blue" },
      { ill: "belge", b: "Satır aralığı", p: "Satırlar sıkışık durmasın", renk: "yellow" },
      { ill: "kalem", b: "Alt başlık", p: "Her bölüme kısa bir başlık", renk: "green" }
    ] },
    { tip: "kartlar", ad: "ekle", ust: "Ekleme", baslik: "Belgeye resim, tablo ve sayfa numarası ekleyelim", b: "a", kolon: 3, kartlar: [
      { ill: "resim", b: "Resim", p: "Ekle → Resimler → Bu Cihaz. Sonra Metni Kaydır ile yerleştir.", renk: "blue" },
      { ill: "tablo", b: "Tablo", p: "Ekle → Tablo. Satır ve sütun sayısını seç.", renk: "teal" },
      { ill: "belge", b: "Sayfa numarası", p: "Ekle → Sayfa Numarası → Sayfanın Altı.", renk: "purple" }
    ], not: "Resim olarak 9. ve 10. haftada kendi çizdiğin resmi ya da afişi kullanabilirsin. Başkasının resmini kullanırsan kaynağını yaz." },
    { tip: "kartlar", ad: "duzen", ust: "Sayfa düzeni ve yazım", baslik: "Sayfayı düzenleyelim, hataları bulalım", b: "a", kolon: 3, kartlar: [
      { ill: "boyut", b: "Kenar boşlukları", p: "Düzen → Kenar Boşlukları → Normal", renk: "teal" },
      { ill: "dondur", b: "Sayfa yönü", p: "Düzen → Yönlendirme: dikey ya da yatay", renk: "yellow" },
      { ill: "buyutec", b: "Yazım denetimi", p: "Gözden Geçir → Yazım (F7). Kırmızı dalgalı çizgiye bak.", renk: "coral" }
    ] },
    { tip: "serbest", ad: "sekmeler", ust: "Word ekranı", baslik: "Hangi iş hangi sekmede?", b: "a", html: arayuz,
      not: "Pardus'taki LibreOffice Writer'da aynı işler menülerdedir: Biçim, Ekle, Tablo, Araçlar → Yazım Denetimi (F7).",
      altEk: "Word'de 5A_Ayse_Bulten.docx açık. Sekmeler: Dosya, Giriş, Ekle, Tasarım, Düzen, Gözden Geçir. Sayfada Damla Damla Tasarruf başlığı, bir paragraf ve altında resim ile tablo var; paragraftaki dikatli kelimesinin altında kırmızı dalgalı çizgi var. Etiketler: 1 Giriş: yazı tipi, boyut, renk, hizalama, madde işareti. 2 Ekle: resim, tablo, sayfa numarası. 3 Düzen: kenar boşlukları, sayfa yönü. 4 Gözden Geçir: yazım denetimi (F7). 5 Kırmızı dalgalı çizgi: yazım hatası olabilir." },
    { site: { eslestir: { ust: "SEKMEYİ BULALIM", text: "Her işi **Word'de yapıldığı sekmeyle** eşleştir.", pairs: [["Başlığı ortalamak", "Giriş"], ["Belgeye tablo koymak", "Ekle"], ["Sayfayı yatay çevirmek", "Düzen"], ["Yazım hatalarını bulmak", "Gözden Geçir"]] }, h: "Sekmeyi bulalım", b: "a" } },
    { tip: "karsi", ad: "kaydet", ust: "Kaydetme", baslik: "Belgemi iki biçimde kaydederim", b: "a",
      sol: { renk: "blue", ill: "logo:word", b: ".docx", maddeler: ["Düzenlemeye devam edebilirim", "Dosya → Farklı Kaydet", "Ctrl + S ile sık sık kaydederim"] },
      sag: { renk: "coral", ill: "pdf", b: ".pdf", maddeler: ["Değiştirilemez, her yerde aynı görünür", "Farklı Kaydet → Kayıt türü: PDF", "Paylaşmak ve yazdırmak için"] },
      not: "Dosya adı örneği: 5A_Ayse_Bulten.docx. Boşluk yerine alt çizgi kullan." },
    { tip: "bolum", ad: "b3", no: 3, renk: "coral", baslik: "Belgemi Değerlendiriyorum", alt: "Ölçütler ve akran değerlendirmesi", ill: "terazi" },
    { tip: "serbest", ad: "olcutler", ust: "Değerlendirme ölçütleri", baslik: "Belgem hazır mı?", b: "b", html: olcut,
      altEk: "Altı ölçüt: İçerik: konuya uygun, bilgiler doğru. Düzen: başlık, alt başlık ve paragraflar belirgin. Okunurluk: yazı tipi sade, boyut yeterli, renkler okunuyor. Ekler: resim ve tablo konuyla ilgili, kaynağı yazılı. Yazım: yazım hatası yok, noktalama doğru. Dosya: anlaşılır adla kaydedildi, PDF'si var." },
    { tip: "akis", ad: "akran", ust: "Akran değerlendirmesi", baslik: "Arkadaşımın belgesine bakıyorum: 2 yıldız, 1 dilek", b: "b", adimlar: [
      { ill: "buyutec", b: "Oku", p: "Arkadaşının belgesini ölçütlerle oku", renk: "teal" },
      { ill: "kupa", b: "2 yıldız", p: "Beğendiğin iki şeyi yaz", renk: "yellow" },
      { ill: "ampul", b: "1 dilek", p: "Geliştirebileceği bir şey öner", renk: "purple" },
      { ill: "kalem", b: "Düzelt", p: "Önerilere göre belgeni geliştir", renk: "green" }
    ], not: "Öneriyi nazikçe söyleriz: \"Başlığın daha büyük olursa uzaktan okunur.\"" },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Hemen yazmaya başlamak", "Belgenin amacını ve okuyucusunu düşünmek", "Önce renkleri seçmek", "Dosyayı PDF yapmak"], ok: 1, why: "Yazmadan önce belgenin ne için olduğunu ve kimin okuyacağını düşünürüz; bölümleri buna göre planlarız." }, h: "Bir belge hazırlarken ilk ne yaparız?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["Giriş", "Düzen", "Ekle", "Gözden Geçir"], ok: 2, why: "Resim, tablo ve sayfa numarası Ekle sekmesinden eklenir." }, h: "Word'de belgeye tablo eklemek için hangi sekmeyi açarız?", b: "a" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Resmi büyütürüm", "Yazı rengini değiştiririm", "Belgeyi kapatırım", "Kelimeyi kontrol eder, yanlışsa düzeltirim"], ok: 3, why: "Kırmızı dalgalı çizgi yazım hatası olabileceğini gösterir; kelimeyi kontrol eder, F7 ile yazım denetimi yaparız." }, h: "Bir kelimenin altında kırmızı dalgalı çizgi var. Ne yaparsın?", b: "b" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Belgen çok kötü olmuş.", "Başlığın daha büyük olursa uzaktan okunur.", "Hiçbir şey söylemem.", "Benimki daha güzel."], ok: 1, why: "Akran değerlendirmesinde öneriyi nazikçe ve ölçüte bakarak söyleriz." }, h: "Arkadaşının belgesine bir dilek yazacaksın. Hangisi uygun?", b: "b" } },
    { tip: "oz", ad: "oz", maddeler: ["Bir belgeyi amacına ve okuyucusuna göre planlayabilirim.", "Word'de metni biçimlendirip resim, tablo ve sayfa numarası ekleyebilirim.", "Belgemi .docx ve PDF olarak kaydedebilirim.", "Belgemi ölçütlerle değerlendirip arkadaşıma nazikçe öneri verebilirim."] },
    { tip: "karsi", ad: "word-writer", ust: "Karşılaştıralım", baslik: "Microsoft Word ve LibreOffice Writer", b: "b",
      sol: { renk: "blue", ill: "logo:word", b: "Microsoft Word", maddeler: ["İnternetsiz çalışır", "Ücretli: lisans gerekir", "Windows ve Mac", "Kaydeder: .docx"] },
      sag: { renk: "teal", ill: "belge", b: "LibreOffice Writer", maddeler: ["İnternetsiz çalışır", "Ücretsiz, açık kaynak", "Pardus'ta hazır, Windows'a da kurulur", "Kaydeder: .odt, .docx da açar"] },
      not: "İki programda da aynı işleri yaparız; yalnızca düğme ve menü yerleri biraz farklıdır." },
    { tip: "bolum", ad: "b4", no: 4, renk: "purple", baslik: "Uygulama: Sınıf Bültenim", alt: "Word'de tek sayfalık bir belge geliştirelim", ill: "logo:word" },
    { tip: "akis", ad: "adimlar", ust: "Uygulama", baslik: "Sınıf bültenim: Damla Damla Tasarruf", b: "a", adimlar: [
      { ill: "plan", b: "Planla", p: "Konu, okuyucu, bölümler", renk: "yellow" },
      { ill: "kalem", b: "Yaz", p: "Başlık, 2 alt başlık, paragraflar", renk: "teal" },
      { ill: "bicim", b: "Biçimlendir", p: "Boyut, renk, hizalama", renk: "purple" },
      { ill: "resim", b: "Ekle", p: "Resim, tablo, sayfa no", renk: "blue" },
      { ill: "pdf", b: "Denetle, kaydet", p: "F7, sonra .docx ve PDF", renk: "green" }
    ], not: "Bitirince ölçütlerle kendine bak, sonra arkadaşınla 2 yıldız 1 dilek yapın ve belgeni geliştir." },
  ] };
})();
