/* 5. Sınıf · Tema 1 · BTY.5.1.5 Bilgisayar sistemlerini çözümleyebilme
   Süreç bileşenleri: a) temel bileşenleri belirler  b) bileşenler arasındaki ilişkileri belirler
   Yıllık plana göre 6. hafta Donanım: bilgisayar sistemi, giriş, çıkış, işlem ve depolama birimleri, Giriş → İşlem → Çıkış, bit ve bayt.
   Yazılım ve işletim sistemi 7. haftada (5-1-5-isletim-sistemi-sorunlar).
   Yapı 1. haftadaki gibi: görsel slaytlar, eşleştirme ve tıklanabilir sorular, A4 ders notu, üç ortam için etkinlik.
   Slayt görselleri: content/img/5-1-5-bilgisayar-sistemleri/ */
BD.lesson({
  id: "5-1-5-bilgisayar-sistemleri",
  grade: "5", theme: 1, week: 6,
  title: "Bilgisayar Sistemlerinin Kullanımı: Donanım",
  outcome: "BTY.5.1.5",
  covers: ["a", "b"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Bankamatikten para çekerken neler oluyor? Kartı takıyoruz, şifreyi giriyoruz, makine bir şeyler yapıyor, sonra para ve fiş çıkıyor. Bilgisayar da tam olarak böyle çalışır!",

  // Slaytlar 1600×900 görsel; eşleştirme ve 3 değerlendirme sorusu sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 6. HAFTA. Bilgisayar Sistemlerinin Kullanımı: Donanım. Bilgisayar sistemi · Donanım birimleri · Birlikte nasıl çalışır?" },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Bankamatikten para çekerken neler oluyor? Kartı takarsın. Şifreni girersin. Makine bir şey yapar. Para ve fiş çıkar. Hangileri makineye bilgi veriyor, hangileri bize sonuç veriyor? Bilgisayar da tam böyle çalışır!", b: "b" },
    { img: "03-konular.png", alt: "BU DERSTE. Neler öğreneceğiz? 1. Bilgisayar sistemi. Donanım, yazılım ve kullanıcı. 2. Donanım birimleri. Giriş, çıkış, işlem ve depolama. 3. Birlikte çalışma. Giriş → İşlem → Çıkış, bit ve bayt." },
    { img: "04-b1.png", alt: "1. Bilgisayar sistemi. Donanım · Yazılım · Kullanıcı." },
    { img: "05-sistem.png", alt: "BİLGİSAYAR SİSTEMİ. Bilgisayar sistemi nedir? Üç parça birlikte çalışınca bir bilgisayar sistemi oluşur. Biri eksik olursa sistem çalışmaz. Donanım. Dokunabildiğimiz parçalar. +. Yazılım. Ne yapacağını söyleyen programlar. +. Kullanıcı. Bilgisayarı kullanan kişi.", b: "a" },
    { img: "06-donanim-yazilim.png", alt: "BİLGİSAYAR SİSTEMİ. Donanım ve yazılım. Donanım. Bilgisayarın elle dokunabildiğimiz fiziksel parçaları. Klavye, fare. Ekran, kasa. Yazıcı, hoparlör. Yazılım. Bilgisayara ne yapacağını söyleyen programlar. Dokunamayız, ekranda görürüz. İşletim sistemi (Pardus). Yazı programı. Oyun, tarayıcı. Bu hafta donanımı tanıyoruz. Yazılımı ve işletim sistemini gelecek hafta işleyeceğiz.", b: "a" },
    { img: "07-b2.png", alt: "2. Donanım birimleri. Giriş · Çıkış · İşlem · Depolama." },
    { img: "08-giris.png", alt: "DONANIM BİRİMLERİ. Giriş birimleri. Bilgisayara bilgi göndermemizi sağlar. Klavye. Fare. Mikrofon. Kamera. Tarayıcı. Dokunmatik ekran. İpucu: Bilgi bizden bilgisayara gidiyorsa giriş birimidir.", b: "a" },
    { img: "09-cikis.png", alt: "DONANIM BİRİMLERİ. Çıkış birimleri. Bilgisayarın işlediği bilgiyi bize gösterir ya da duyurur. Ekran. Hoparlör. Kulaklık. Yazıcı. Projeksiyon. İpucu: Bilgi bilgisayardan bize geliyorsa çıkış birimidir.", b: "a" },
    { img: "10-islem-depolama.png", alt: "DONANIM BİRİMLERİ. İşlem ve depolama birimleri. İşlemci. Bilgisayarın beyni. Gelen bilgileri işler ve hesap yapar. Tüm parçaları o yönetir. Depolama. Bilgileri saklar. Bilgisayar kapansa da bilgiler kaybolmaz. Sabit disk. USB bellek. Hafıza kartı.", b: "a" },
    {eslestir: {ust: "BİRİMLERİ EŞLEŞTİRELİM",text: "Her parçayı **hangi birim** olduğuyla eşleştir.",pairs: [["Klavye","Giriş birimi"],["Hoparlör","Çıkış birimi"],["İşlemci","İşlem birimi"],["USB bellek","Depolama birimi"]]},h: "Parça ve birim",b: "a"},
    { img: "11-b3.png", alt: "3. Birlikte çalışma. Giriş → İşlem → Çıkış · Bit ve bayt." },
    { img: "12-akis.png", alt: "BİRLİKTE ÇALIŞMA. Parçalar birlikte nasıl çalışır? Klavyede A tuşuna bastığında neler olur? Giriş. Klavyede A tuşuna bastım. İşlem. İşlemci bu tuşu tanıdı. Çıkış. Ekranda A harfi göründü. Depolama. Kaydedince dosya saklandı.", b: "b" },
    { img: "13-bankamatik.png", alt: "BİRLİKTE ÇALIŞMA. Bankamatik de bir bilgisayardır! Derse başlarken sorduğumuz sorunun cevabı: Giriş. Kart ve şifre tuşları makineye bilgi verir. İşlem. İçindeki işlemci hesabı kontrol eder, hesap yapar. Çıkış. Para, fiş ve ekrandaki yazı bize sonucu verir. Depolama. Bankanın bilgisayarı yaptığın işlemi saklar.", b: "b" },
    { img: "14-bit-bayt.png", alt: "BİRLİKTE ÇALIŞMA. Bilgisayarın dili: bit ve bayt. Bilgisayar her şeyi 0 ve 1 ile saklar. Her birine bit denir. 8 bit bir araya gelince 1 bayt olur. Bir harf yaklaşık 1 bayt yer kaplar. Tahmin et: “Can” yazısı kaç bayt yer kaplar?", b: "a" },
    { img: "15-cevap.png", alt: "CEVAP. 3 bayt! Her harf yaklaşık 1 bayt tutar. 3 harf, 3 bayt. Yani 24 bit: tam 24 tane 0 ve 1. C. 01000011. 1 bayt = 8 bit. a. 01100001. 1 bayt = 8 bit. n. 01101110. 1 bayt = 8 bit.", b: "a" },
    { img: "16-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 3 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 3",opts: ["Hoparlör","Yazıcı","Mikrofon","Ekran"],ok: 2,why: "Mikrofon sesimizi bilgisayara gönderir, bu yüzden giriş birimidir. Diğerleri çıkış birimidir."},h: "Hangisi bir giriş birimidir?",b: "a"},
    {soru: {ust: "SORU 2 / 3",opts: ["İşlemci","Fare","Kulaklık","Projeksiyon"],ok: 0,why: "İşlemci bilgisayarın beynidir. Gelen bilgileri işler ve hesap yapar."},h: "Bilgisayarın beyni olan, bilgileri işleyen parça hangisidir?",b: "a"},
    {soru: {ust: "SORU 3 / 3",opts: ["Çıkış → Giriş → İşlem","İşlem → Çıkış → Giriş","Giriş → İşlem → Çıkış","Giriş → Çıkış → İşlem"],ok: 2,why: "Önce bilgi girilir (klavye), sonra işlenir (işlemci), en son sonuç gösterilir (ekran)."},h: "Klavyede bir tuşa bastın, harf ekranda göründü. Doğru sıra hangisi?",b: "b"},
    { img: "17-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Bilgisayar sisteminin donanım, yazılım ve kullanıcıdan oluştuğunu söyleyebilirim. Giriş, çıkış, işlem ve depolama birimlerine örnek verebilirim. Giriş → İşlem → Çıkış sırasını bir örnekle anlatabilirim. Bit ve baytın ne olduğunu açıklayabilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Bilgisayar sistemi</mark>: Donanım, yazılım ve kullanıcının birlikte çalışmasıdır.", b: "a" },
    { t: "<mark>Donanım</mark> bilgisayarın fiziksel parçalarıdır. <mark>Yazılım</mark> bilgisayara ne yapacağını söyleyen programlardır.", b: "a" },
    { t: "<mark>İşlemci</mark> bilgisayarın beynidir, bilgiyi işler. <mark>Depolama birimi</mark> bilgileri saklar: sabit disk, USB bellek.", b: "a" },
    { t: "<mark>Giriş birimi</mark> bilgisayara bilgi verir (klavye, fare, mikrofon). <mark>Çıkış birimi</mark> sonucu gösterir (ekran, hoparlör, yazıcı).", b: "a" },
    { t: "Bilgisayar sırayla çalışır: <mark>Giriş → İşlem → Çıkış</mark>. Bilgiler depolama birimlerinde saklanır.", b: "b" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Bilgisayar sistemi" },
    { p: "<b>Donanım</b>, <b>yazılım</b> ve <b>kullanıcı</b> birlikte çalışınca bir bilgisayar sistemi oluşur. Biri eksik olursa sistem çalışmaz." },
    { dl: [
      ["Donanım", "Bilgisayarın elle dokunabildiğimiz fiziksel parçalarıdır: klavye, fare, ekran, kasa."],
      ["Yazılım", "Bilgisayara ne yapacağını söyleyen programlardır. Dokunamayız, ekranda görürüz."]
    ] },
    { h: "Donanım birimleri" },
    { tablo: { bas: ["Birim", "Görevi", "Örnekler"], satir: [
      ["Giriş birimi", "Bilgisayara bilgi gönderir.", "Klavye, fare, mikrofon, kamera, tarayıcı"],
      ["Çıkış birimi", "Sonucu gösterir ya da duyurur.", "Ekran, hoparlör, kulaklık, yazıcı, projeksiyon"],
      ["İşlem birimi", "Bilgiyi işler, hesap yapar.", "İşlemci (bilgisayarın beyni)"],
      ["Depolama birimi", "Bilgileri saklar, kapansa da silinmez.", "Sabit disk, USB bellek, hafıza kartı"]
    ] } },
    { p: "Dokunmatik ekran hem giriş hem çıkış birimidir." },
    { h: "Parçalar birlikte nasıl çalışır?" },
    { p: "<b>Giriş → İşlem → Çıkış</b>, sonra <b>Depolama</b>. Örnek: Klavyede A tuşuna bastım (giriş), işlemci tanıdı (işlem), ekranda A harfi göründü (çıkış), kaydedince dosya saklandı (depolama)." },
    { dl: [
      ["Bit", "Bilgisayar her şeyi 0 ve 1 ile saklar. Her birine bit denir."],
      ["Bayt", "8 bit bir araya gelince 1 bayt olur. Bir harf yaklaşık 1 bayt yer kaplar."]
    ] }
  ],


  sort: {
    title: "Giriş mi, çıkış mı, depolama mı?",
    intro: "Her parçayı doğru gruba yerleştir.",
    oyun: "bant",
    b: "a",
    cats: ["Giriş birimi", "Çıkış birimi", "Depolama birimi"],
    items: [
      { t: "Klavye", c: 0 }, { t: "Fare", c: 0 }, { t: "Mikrofon", c: 0 }, { t: "Kamera", c: 0 }, { t: "Tarayıcı", c: 0 },
      { t: "Ekran", c: 1 }, { t: "Hoparlör", c: 1 }, { t: "Yazıcı", c: 1 }, { t: "Projeksiyon", c: 1 },
      { t: "USB bellek", c: 2 }, { t: "Sabit disk", c: 2 }, { t: "Hafıza kartı", c: 2 }
    ]
  },

  // Sanal masaüstü: laboratuvar ve tahtada etkinliğin başında açılır. Yazım kuralları: ICERIK-REHBERI.md
  sim: {
    start: { "odev1.odt": 18432, "kedim.png": 839680, "sarki.mp3": 3355443 },
    tasks: [
      { id: "menu", b: "a",
        text: { windows: "Ekranın altındaki Başlat düğmesine bas ve menüyü aç.", pardus: "Ekranın sol altındaki Uygulamalar düğmesine bas ve menüyü aç." },
        check: { type: "ui", key: "menu", value: true },
        hint: { windows: "Görev çubuğundaki Başlat düğmesine bir kez tıkla.", pardus: "Alt paneldeki Uygulamalar düğmesine bir kez tıkla." },
        show: "ui:start",
        success: "Bu menüyü işletim sistemi gösterir. İşletim sistemi, bilgisayarı yöneten yazılımdır." },
      { id: "program", b: "a",
        text: { windows: "Menüden Not Defteri'ni bul ve aç.", pardus: "Menüden Ofis → LibreOffice Writer'ı bul ve aç." },
        check: { type: "ui", key: "app", value: "yazi" },
        hint: { windows: "Başlat menüsünde Not Defteri yazısına tıkla.", pardus: "Uygulamalar menüsünde Ofis'e, sonra LibreOffice Writer'a tıkla." },
        show: "ui:start",
        success: "Yazı programı da bir yazılımdır. Donanım ve yazılım birlikte çalışır." },
      { id: "yaz", b: "b",
        text: "Klavyeyle adını yaz.",
        check: { type: "typed", min: 2 },
        hint: "Yazı alanının içine tıkla ve klavyeden adını yaz.",
        show: "ui:text",
        success: "Ekranda harflerin göründü!" },
      { id: "gic", b: "b",
        text: "Adını yazarken ne oldu? Doğru sırayı seç.",
        check: { type: "answer", options: ["Ekrana dokundum → hoparlör işledi → klavyede gördüm", "Klavyeye bastım → işlemci işledi → ekranda gördüm", "İşlemciye bastım → klavye işledi → yazıcıda gördüm"], correct: 1 },
        hint: "Giriş birimi bilgiyi bilgisayara verir, çıkış birimi sonucu gösterir. Hangi tuşlara bastın, harfleri nerede gördün?",
        success: "Doğru! Klavye giriş, işlemci işlem, ekran çıkış birimidir: Giriş → İşlem → Çıkış." },
      { id: "kaydet", b: "a",
        text: "Dosyayı masaüstüne SınıfınŞuben_Adın_Bilgisayar adıyla kaydet. Örnek: 5A_Ayse_Bilgisayar",
        check: { type: "exists", path: "Masaüstü/*_Bilgisayar.*", kind: "file", format: "ogrenci", as: "dosya" },
        hint: { windows: "Dosya → Farklı kaydet'e bas (Ctrl + Shift + S). Kaydedilecek yer: Masaüstü. Adını yaz ve Kaydet'e bas.", pardus: "Dosya → Farklı Kaydet…'e bas (Ctrl + Shift + S). Klasörde kaydet: Masaüstü. Adını yaz ve Kaydet'e bas." },
        show: "ui:save",
        success: "Kaydettin! Dosyan artık depolama biriminde duruyor. Bilgisayarı kapatsan da silinmez." },
      { id: "bul", b: "a",
        text: "Programı kapat. Kaydettiğin dosyayı masaüstünde bul ve aç.",
        check: { type: "ui", key: "opened", value: "Masaüstü/{dosya}.*" },
        hint: "Pencerenin sağ üstündeki X ile programı kapat. Sonra masaüstünde dosyanı bul ve çift tıkla.",
        show: "Masaüstü/{dosya}.",
        success: "Buldun! Dosyan depolama biriminden yeniden açıldı." }
    ],
    // Testler ve doğrulayıcı bu adımları oynatır. {ext}: Pardus'ta odt, Windows'ta txt.
    solution: [
      ["menu", true], ["app", "yazi"], ["type", "Ayşe"], ["answer", "gic", 1],
      ["save", "Masaüstü", "5A_Ayse_Bilgisayar"], ["close"], ["open", "Masaüstü/5A_Ayse_Bilgisayar.{ext}"]
    ]
  },

  activities: {
    lab: {
      title: "Bilgisayarımı tanıyorum",
      goal: "Kendi bilgisayarının parçalarını bul ve Giriş → İşlem → Çıkış sırasını kendin dene.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      b: ["a", "b"],
      steps: [
        "Masandaki bilgisayarın giriş birimlerini say ve defterine yaz.",
        "Çıkış birimlerini say ve defterine yaz. Hoparlör ya da kulaklık var mı?",
        "Kasada ya da dizüstü bilgisayarında USB girişlerini bul. USB bellek hangi birimdir? Defterine yaz.",
        { t: "Bir yazı programı aç.", pardus: "Menü → Ofis → LibreOffice Writer", windows: "Başlat → Not Defteri" },
        "Klavyeden adını yaz. Hangi tuşa bastığını, işlemcinin ne yaptığını ve ekranda ne gördüğünü düşün: Giriş → İşlem → Çıkış.",
        "Altına bir cümle yaz: \"Klavyeye bastım, işlemci işledi, ekranda gördüm.\"",
        { t: "Dosyayı masaüstüne SınıfınŞuben_Adın_Bilgisayar adıyla kaydet. Böylece depolama birimini de kullanmış olursun.", pardus: "Dosya → Farklı Kaydet (Ctrl + Shift + S)", windows: "Dosya → Farklı Kaydet (Ctrl + Shift + S)" }
      ]
    },
    tahta: {
      title: "Ayağa kalk, otur! Sınıf oyunu",
      goal: "Parçaların giriş, çıkış ya da depolama birimi olduğunu sınıfça birlikte bul.",
      needs: ["Etkileşimli tahta ya da projeksiyon"],
      b: ["a", "b"],
      steps: [
        "Öğretmen tahtada bir parçanın adını söyler.",
        "Giriş birimiyse öğrenciler ayağa kalkar, çıkış birimiyse oturur, depolama birimiyse elini kaldırır.",
        "Tartışmalı bir örnek: Dokunmatik ekran hem giriş hem çıkış birimidir. Neden?",
        "Gönüllü öğrenciler tahtaya gelip aşağıdaki sınıflandırma oyununu sırayla oynar.",
        "Sınıfça bankamatik örneğini konuşun: Kart ve tuşlar giriş, ekran ve para çıkışı çıkış. Arada işlem yapan ne?",
        "Herkes defterine bir Giriş → İşlem → Çıkış örneği yazar: \"Yazıcıdan ödev çıktısı almak\"."
      ]
    },
    kagit: {
      title: "Bilgisayarı çiz, parçalarını bul",
      goal: "Bilgisayar olmadan parçaları ve aralarındaki ilişkiyi kâğıt üzerinde göster.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem, boya kalemi"],
      b: ["a", "b"],
      steps: [
        "Öğretmen ya da gönüllü bir öğrenci konu özetini sınıfa yüksek sesle okur.",
        "Çalışma kâğıdındaki tabloda her parçanın türünü yaz: G (giriş), Ç (çıkış), D (depolama).",
        "Boş kutuya bir masaüstü bilgisayar çiz ve en az 4 parçasını oklarla etiketle.",
        "\"Yazıcıdan ödev çıktısı almak\" için Giriş → İşlem → Çıkış zincirini yaz.",
        "Sıra arkadaşınla kâğıtlarınızı değiştirip birbirinizi kontrol edin."
      ],
      sheet: [
        { h: "1. Parçaların türünü yaz (G / Ç / D)", type: "table", head: ["Parça", "Tür", "Parça", "Tür"], rows: [["Klavye", "", "Hoparlör", ""], ["USB bellek", "", "Mikrofon", ""], ["Ekran", "", "Yazıcı", ""], ["Fare", "", "Sabit disk", ""], ["Kamera", "", "Projeksiyon", ""]] },
        { h: "2. Bir bilgisayar çiz ve en az 4 parçasını etiketle", type: "box", height: 170 },
        { h: "3. \"Yazıcıdan ödev çıktısı almak\" için Giriş → İşlem → Çıkış zincirini yaz", type: "table", head: ["GİRİŞ", "İŞLEM", "ÇIKIŞ"], rows: [["", "", ""], ["", "", ""]] }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: ["Sadece 6 parçayla çalış: klavye, fare, mikrofon, ekran, hoparlör, yazıcı.", "Önce \"bana bilgi veriyor mu, benden bilgi alıyor mu?\" diye sor.", "Parça kartlarını resimli bir bilgisayar görseli üzerinde eşleştir."] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: ["Okuldaki bilgisayar dışı cihazlarda (bankamatik, POS cihazı, etkileşimli tahta) giriş ve çıkış birimlerini bul.", "Hem giriş hem çıkış birimi olan 3 cihaz bul ve nedenini yaz.", "Donanım ve yazılım eşleştirme listesi hazırla: Hangi program hangi donanımı kullanır?"] }
  },

  quiz: [
    { q: "Aşağıdakilerden hangisi giriş birimidir?", o: ["Hoparlör", "Klavye", "Yazıcı"], a: 1, b: "a", hint: "Giriş birimi bilgisayara bilgi gönderir.", why: "Klavyeyle bilgisayara bilgi göndeririz. Hoparlör ve yazıcı çıkış birimidir." },
    { q: "Aşağıdakilerden hangisi bir yazılımdır?", o: ["Fare", "Pardus", "Ekran"], a: 1, b: "a", hint: "Yazılıma elle dokunamazsın.", why: "Pardus bir işletim sistemidir, yani yazılımdır. Fare ve ekran donanımdır." },
    { q: "Bilgisayar kapansa bile bilgileri saklayan birim hangisidir?", o: ["İşlemci", "USB bellek", "Hoparlör"], a: 1, b: "a", hint: "Bilgisayardan çıkarıp cebinde taşıyabildiğin birimi düşün.", why: "USB bellek, bilgisayar kapansa da bilgileri saklar." },
    { q: "Yazıcıdan çıktı alırken doğru sıra hangisidir?", o: ["Çıkış → Giriş → İşlem", "Giriş → İşlem → Çıkış", "İşlem → Çıkış → Giriş"], a: 1, b: "b", why: "Önce komutu veririz (giriş), bilgisayar işler (işlem), yazıcı yazdırır (çıkış).", hint: "Yazıcı işin en sonunda çalışır." }
  ],

  crossword: [
    { a: "Klavye", c: "Yazı yazmak için kullandığımız giriş birimi" },
    { a: "Ekran", c: "Görüntüyü gösteren çıkış birimi" },
    { a: "İşlemci", c: "Bilgisayarın beyni" },
    { a: "Donanım", c: "Bilgisayarın elle dokunabildiğimiz parçaları" },
    { a: "Yazılım", c: "Bilgisayara ne yapacağını söyleyen programlar" },
    { a: "Pardus", c: "Türkiye'de geliştirilen işletim sistemi" },
    { a: "Fare", c: "İmleci hareket ettirdiğimiz giriş birimi" },
    { a: "Bayt", c: "8 bitin bir araya gelmesiyle oluşan birim" }
  ],

  assessment: {
    tool: "Kontrol listesi",
    items: [
      "Donanım ve yazılıma birer örnek verir. (a)",
      "Giriş, çıkış ve depolama birimlerini doğru gruplandırır. (a)",
      "Bit ve baytın ne olduğunu kendi cümleleriyle açıklar. (a)",
      "Bir işlem için Giriş → İşlem → Çıkış sırasını doğru kurar. (b)"
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Bankamatik sorusu (2. slayt): hangileri bilgi veriyor, hangileri sonuç veriyor? Cevap sonra 14. slaytta açılır. Dersin konuları (3. slayt)." },
    { m: 10, h: "Bilgisayar sistemi", d: "Donanım + yazılım + kullanıcı, donanım ve yazılım farkı (4-6. slayt). Yazılım ve işletim sistemi gelecek hafta işlenir." },
    { m: 25, h: "Donanım birimleri", d: "Giriş, çıkış, işlem ve depolama birimleri (7-10. slayt). Öğrenciler sınıftaki birimleri gösterir. Eşleştirme: bir gönüllü tahtada sürükler (11. slayt)." },
    { part: "2. ders" },
    { m: 10, h: "Birlikte çalışma", d: "Giriş → İşlem → Çıkış → Depolama, bankamatiğin cevabı (12-14. slayt). Bit ve bayt, \"Can\" kaç bayt? tahmini (15-16. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 3 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 17, h: "Etkinlik", d: "Sınıf ortamına göre sanal masaüstü ve bilgisayarımı tanıyorum (laboratuvar), ayağa kalk-otur oyunu (tahta) ya da bilgisayarı çiz (bilgisayarsız sınıf)." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Okulda bilgisayar yoksa Sınıf ayarları'ndan Bilgisayarsız ortamı seçin ve çalışma kâğıdını önceden yazdırın.",
    "Yazılım ve işletim sistemi 7. haftada işlenir. Bu derste yazılım yalnızca donanımdan farkıyla tanıtılır.",
    "Bit ve bayt konusu bu derste sadece tanıtılır. Piksel ve sıkıştırma örnekleri Dosya ve Klasör Yönetimi dersinde tekrar edilir.",
    "Kasa açılarak iç parçalar gösterilecekse öğretmen gözetiminde ve elektrik bağlantısı kesik olarak yapılmalıdır."
  ]
});
