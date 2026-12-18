/* 6. sınıf 10. hafta · BTY.6.3.1 İnternet ile amacına uygun olarak çalışabilme (a, b, c) */
(function () {
  // Operatör slaytı: arama kutusu + sonuç sayısı karşılaştırması
  var kutu = function (q, n, renk) {
    return '<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:22px;padding:18px 26px"><div style="flex:1;border:3px solid ' + renk + ';border-radius:40px;padding:12px 24px;font-family:JetBrains Mono,monospace;font-size:28px;color:#1B2440">' + q + '</div><div style="font-family:Fredoka;font-weight:600;font-size:34px;color:' + renk + ';width:190px;text-align:right">' + n + "</div></div>";
  };
  var daralma = '<div style="display:flex;flex-direction:column;gap:18px">' +
    kutu("güneş enerjisi", "13 sonuç", "#9AA6BC") +
    kutu('"güneş enerjisi"', "10 sonuç", "#6448D1") +
    kutu('"güneş enerjisi" -fiyat', "8 sonuç", "#D94A2B") +
    kutu('"güneş enerjisi" site:gov.tr', "4 sonuç", "#0E7C7C") +
    kutu('"güneş enerjisi" filetype:pdf', "2 sonuç", "#2F6FD6") + "</div>";

  window.DESTE = { id: "6-3-1-ileri-arama", hafta: 10, slaytlar: [
    { tip: "kapak", ad: "kapak", baslik: "İleri Düzey İnternet Araması", alt: "Arama motorları · Arama operatörleri · Yeni internet teknolojileri", ill: "arama" },
    { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Güneş enerjisi ödevi için aradık. Ama...", adimlar: [
      { ill: "arama", b: "Binlerce sonuç", p: "Hangisine bakacağız?", renk: "blue" },
      { ill: "yanlis", b: "Karışık sonuçlar", p: "Güneş gözlüğü, panel fiyatları", renk: "coral" },
      { ill: "filtre", b: "İleri düzey arama", p: "Sonuçları daraltırız", renk: "green" }
    ], not: "Arama motoruna nasıl sorduğumuz, bulduğumuz sonuçları değiştirir." },
    { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 3, kartlar: [
      { ill: "dunya", b: "Arama motorları", p: "Hangileri var, nasıl seçeriz?", renk: "blue" },
      { ill: "tirnak", b: "Arama operatörleri", p: "Tırnak, eksi, site:, filetype:, OR", renk: "purple" },
      { ill: "hizli", b: "Yeni teknolojiler", p: "Sesli, görsel ve yapay zekâlı arama", renk: "coral" }
    ] },
    { tip: "bolum", ad: "b1", no: 1, renk: "blue", baslik: "Arama Motorları", alt: "İnternette bilgi nasıl bulunur?", ill: "dunya" },
    { tip: "yan", ad: "tanim", ust: "Arama motoru", baslik: "Arama motoru nedir?", b: "a", ill: "arama", tanimlar: [
      { t: "Arama motoru, internetteki milyonlarca sayfayı tarayıp yazdığımız kelimelere uyan sayfaları listeleyen bir hizmettir.", renk: "blue" },
      { t: "Örnekler: Google, Bing, Yandex, DuckDuckGo. Hepsi tarayıcıdan açılır, üyelik gerektirmez.", renk: "purple" }
    ] },
    { tip: "kartlar", ad: "secim", ust: "Arama motoru seçme", baslik: "Hangi arama motorunu kullanalım?", b: "a", kolon: 4, kartlar: [
      { ill: "filtre", b: "Gelişmiş arama", p: "Operatörleri ve gelişmiş arama sayfası var mı?", renk: "blue" },
      { ill: "kilit", b: "Gizlilik", p: "Aramalarımı kaydediyor mu?", renk: "purple" },
      { ill: "guvenilir", b: "Güvenli arama", p: "Uygunsuz içeriği süzüyor mu?", renk: "green" },
      { ill: "dunya", b: "Dil", p: "Türkçe sonuçlarda başarılı mı?", renk: "yellow" }
    ], not: "Aynı aramayı iki farklı arama motorunda yapıp sonuçları karşılaştırabiliriz." },
    { tip: "bolum", ad: "b2", no: 2, renk: "purple", baslik: "Arama Operatörleri", alt: "Arama motoruna tam olarak ne istediğimizi söyleyelim", ill: "tirnak" },
    { tip: "kartlar", ad: "operatorler", ust: "Operatörler", baslik: "Beş operatör, beş işlem", b: "b", kolon: 5, kartlar: [
      { ill: "tirnak", b: "\"...\"", p: "Tam ifade: \"güneş enerjisi\"", renk: "purple" },
      { ill: "eksi", b: "-", p: "Çıkar: -fiyat", renk: "coral" },
      { ill: "site", b: "site:", p: "Yalnızca o alanda: site:gov.tr", renk: "teal" },
      { ill: "pdf", b: "filetype:", p: "Dosya türü: filetype:pdf", renk: "blue" },
      { ill: "filtre", b: "OR", p: "Ya da: güneş OR rüzgâr", renk: "yellow" }
    ], not: "OR büyük harfle yazılır. Eksi ile site: kelimeye bitişik yazılır, arada boşluk olmaz." },
    { tip: "serbest", ad: "daralma", ust: "Sonuçları daraltma", baslik: "Her operatör sonuçları daraltır", b: "b", html: daralma, altEk: "güneş enerjisi 13 sonuç. Tırnakla 10 sonuç. -fiyat eklenince 8 sonuç. site:gov.tr ile 4 sonuç. filetype:pdf ile 2 sonuç." },
    { tip: "karsi", ad: "ornek", ust: "Örnek", baslik: "Aynı ödev, iki farklı arama", b: "b",
      sol: { renk: "coral", ill: "yanlis", b: "güneş enerjisi", maddeler: ["Güneş gözlüğü modelleri", "Güneş paneli fiyatları", "Güneş sistemi ve gezegenler"] },
      sag: { renk: "green", ill: "tamam", b: "\"güneş enerjisi\" site:gov.tr", maddeler: ["Güneş enerjisi ders notu", "Güneş enerjisi potansiyel atlası", "Güneş enerjisinin avantajları"] } },
    { site: { eslestir: { ust: "OPERATÖRÜ SEÇELİM", text: "Her ihtiyacı **uygun arama operatörüyle** eşleştir.", pairs: [["Yalnızca devlet kurumlarının sayfaları", "site:gov.tr"], ["Ödev için PDF belgesi", "filetype:pdf"], ["Alışveriş sayfaları gelmesin", "-fiyat"], ["Sözcükler yan yana ve bu sırada geçsin", "\"tam ifade\""]] }, h: "Operatörü seçelim", b: "b" } },
    { tip: "bolum", ad: "b3", no: 3, renk: "coral", baslik: "Yeni İnternet Teknolojileri", alt: "Aramanın yeni yolları", ill: "hizli" },
    { tip: "kartlar", ad: "yeni", ust: "Yeni teknolojiler", baslik: "Artık yazmadan da arayabiliyoruz", b: "c", kolon: 3, kartlar: [
      { ill: "mikrofon", b: "Sesli arama", p: "Konuşarak sorarız. Eller serbest, hızlı", renk: "blue" },
      { ill: "kamera", b: "Görsel arama", p: "Fotoğrafla ararız. Bu bitki ne?", renk: "teal" },
      { ill: "yapayzeka", b: "Yapay zekâ ile arama", p: "Soruya özet cevap verir. Kaynağını kontrol ederiz", renk: "purple" }
    ] },
    { tip: "karsi", ad: "verimlilik", ust: "Verimlilik", baslik: "Yeni teknolojiler işimizi kolaylaştırıyor mu?", b: "c",
      sol: { renk: "green", ill: "tamam", b: "Kolaylık", maddeler: ["Daha hızlı sonuç", "Yazmadan, konuşarak ya da fotoğrafla", "Uzun sayfalar yerine kısa özet"] },
      sag: { renk: "coral", ill: "buyutec", b: "Dikkat", maddeler: ["Özet yanlış olabilir: kaynağa bak", "Ses ve fotoğraf kaydedilebilir", "Tek kaynakla yetinme"] } },
    { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
    { site: { soru: { ust: "SORU 1 / 4", opts: ["Hesap tablosu", "Arama motoru", "Ses düzenleyici", "E-posta"], ok: 1, why: "Arama motoru internetteki sayfaları tarayıp aradığımız kelimelere uyan sayfaları listeler." }, h: "İnternetteki sayfalar arasından yazdığımız kelimelere uyanları listeleyen hizmete ne denir?", b: "a" } },
    { site: { soru: { ust: "SORU 2 / 4", opts: ["güneş enerjisi pdf", "\"güneş enerjisi\" -pdf", "\"güneş enerjisi\" filetype:pdf", "pdf OR güneş"], ok: 2, why: "filetype:pdf yalnızca PDF belgelerini getirir; tırnak da sözcükleri birlikte arar.", mono: true }, h: "Güneş enerjisi hakkında yalnızca PDF belgeleri bulmak için hangi sorguyu yazarız?", b: "b" } },
    { site: { soru: { ust: "SORU 3 / 4", opts: ["Eksi (-)", "site:", "OR", "Tırnak"], ok: 0, why: "Eksi işareti, istemediğimiz kelimenin geçtiği sonuçları çıkarır: -fiyat", mono: true }, h: "\"fiyat\" kelimesi geçen sonuçların gelmemesi için hangi operatörü kullanırız?", b: "b" } },
    { site: { soru: { ust: "SORU 4 / 4", opts: ["Hiçbir şeye bakmadan kabul ederiz", "Yalnızca ilk cümlesini okuruz", "Arkadaşımıza göndeririz", "Verdiği bilgiyi güvenilir bir kaynakta kontrol ederiz"], ok: 3, why: "Yapay zekâ ile arama hızlıdır ama yanlış bilgi verebilir. Bilgiyi güvenilir bir kaynakta doğrularız." }, h: "Yapay zekâlı arama bir soruya kısa cevap verdi. Ne yaparız?", b: "c" } },
    { tip: "oz", ad: "oz", maddeler: ["Arama motorlarını sayıp ihtiyacıma göre seçebilirim.", "Tırnak, eksi, site:, filetype: ve OR operatörleriyle arama yapabilirim.", "Sonuçları daraltarak aradığımı hızlı bulabilirim.", "Sesli, görsel ve yapay zekâlı aramayı verimlilik açısından değerlendirebilirim."] }
  ] };
})();
