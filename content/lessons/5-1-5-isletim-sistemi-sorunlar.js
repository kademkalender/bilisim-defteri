/* 5. Sınıf · Tema 1 · BTY.5.1.5 Bilgisayar sistemlerini çözümleyebilme (2. ders, 7. hafta)
   Süreç bileşenleri: a) temel bileşenleri belirler  b) bileşenler arasındaki ilişkileri belirler
   Programdaki uygulamalardan: işletim sisteminin görevleri ve bileşenleri, farklı işletim sistemleri,
   D/Y eğitsel oyunu ("Günün BT Uzmanı"), donanım ve yazılım sorunları, sorun çözme algoritması afişi */
BD.lesson({
  id: "5-1-5-isletim-sistemi-sorunlar",
  grade: "5", theme: 1, week: 7,
  title: "İşletim Sistemi ve Bilgisayar Sorunları",
  outcome: "BTY.5.1.5",
  covers: ["a", "b"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Okulumuzda müdür, zil ve ders programı olmasaydı ne olurdu? Herkes nereye gideceğini şaşırırdı! Bilgisayarın da bir yöneticisi var. Bugün onu tanıyacak ve bilgisayar bozulduğunda bir uzman gibi düşünmeyi öğreneceğiz.",

  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 7. HAFTA. Bilgisayar Sistemlerinin Kullanımı: Yazılım. Yazılım türleri · İşletim sistemleri · Depolama · Sorunlar ve çözümler." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Okulda müdür, zil ve ders programı olmasaydı ne olurdu? Öğrenciler. Hangi derse gireceğini bilmez. Ders programı yok. Herkes aynı sınıfa gider. Karışıklık. Hiçbir iş yolunda gitmez. Bilgisayarda bu düzeni bir yazılım sağlar: işletim sistemi. Bugün onu ve diğer yazılımları tanıyacağız." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Yazılım. İşletim sistemi ve uygulamalar. İşletim sistemleri. Pardus, Windows, Android…. Depolama. Kapasite birimleri, depolama yerleri. Sorunlar. Sorun çıkınca ne yaparım?" },
    { img: "04-b1.png", alt: "1. Yazılım. İşletim sistemi ve uygulama yazılımları." },
    { img: "05-yazilim.png", alt: "YAZILIM. Yazılım nedir? Yazılım: Bilgisayarın parçalarını yöneten ve işlerimizi yapmamızı sağlayan komutların bütünüdür. Günlük hayatta program ya da uygulama da deriz. İki gruba ayrılır: işletim sistemi ve uygulama yazılımları.", b: "a" },
    { img: "06-turler.png", alt: "YAZILIM TÜRLERİ. İşletim sistemi ve uygulama yazılımları. İşletim sistemi. En temel yazılımdır. Donanımı ve programları yönetir. O olmadan bilgisayar çalışmaz. Uygulama yazılımı. İşletim sisteminden sonra kurulur. Belli bir işi yapar: yazı, resim, oyun. İşletim sistemi olmadan çalışmaz. Telefon ve tabletlerin de işletim sistemi ve uygulamaları vardır.", b: "a" },
    { img: "07-kopru.png", alt: "BİRLİKTE ÇALIŞMA. İşletim sistemi bir köprüdür. Kullanıcı. Şarkıya çift tıklar. Uygulama. Müzik çalar şarkıyı açar. İşletim sistemi. İsteği donanıma iletir. Donanım. Hoparlörden ses gelir.", b: "b" },
    { img: "08-gorevler.png", alt: "İŞLETİM SİSTEMİNİN GÖREVLERİ. İşletim sistemi neleri yönetir? Dosyalar. Dosyaları klasörlerde saklar ve bulur. Bellek. Açık programlara yer ayırır. İşlemler. Programları sıraya koyar. Donanım. Ekranı, yazıcıyı, sesi çalıştırır.", b: "b" },
    {eslestir: {ust: "GÖREVİ BULALIM",text: "Her yazılımı ya da görevi **ne yaptığıyla** eşleştir.",pairs: [["Dosya yönetimi","Dosyaları düzenler"],["Bellek yönetimi","Programlara yer ayırır"],["İşlem yönetimi","Programları sıralar"],["Uygulama yazılımı","Belli bir işi yapar"]]},h: "Görevi bulalım",b: "b"},
    { img: "10-b2.png", alt: "2. İşletim Sistemleri. Bilgisayarda ve telefonda." },
    { img: "11-isletim.png", alt: "İŞLETİM SİSTEMLERİ. Hangi işletim sistemleri var? Pardus. TÜBİTAK'ın yaptığı yerli ve millî işletim sistemi. Windows. Bilgisayarlarda en çok kullanılan. macOS. Apple bilgisayarlarda. Linux. Açık kaynaklı; Pardus Linux tabanlıdır. Android. Telefon ve tabletlerde en yaygın. iOS. Apple telefonlarda.", b: "a" },
    { img: "12-acik-kaynak.png", alt: "AÇIK KAYNAK. Açık kaynak kodlu yazılım nedir? Açık kaynak. Kodunu herkes görebilir ve geliştirebilir. Genellikle ücretsizdir. Pardus, Linux, Android. Kapalı kaynak. Kodunu yalnızca yapan şirket görür. Çoğu lisans ücreti ister. Windows, macOS, iOS." },
    { img: "13-b3.png", alt: "3. Veri ve Depolama. Kapasite birimleri ve depolama yerleri." },
    { img: "14-kapasite.png", alt: "KAPASİTE BİRİMLERİ. Veriler ne kadar yer kaplar? Soldan sağa büyüyen basamaklar: bit, 0 ya da 1. Bayt, 1 harf, 8 bit. Kilobayt KB, kısa bir yazı. Megabayt MB, bir şarkı, bir fotoğraf. Gigabayt GB, bir film. Terabayt TB, binlerce film. En küçük birim bit'tir. 8 bit 1 bayt eder; sonraki her birim bir öncekinin yaklaşık 1000 katıdır (tam olarak 1024).", b: "a" },
    { img: "15-depolama.png", alt: "DEPOLAMA BİRİMLERİ. Verilerimizi nerede saklarız? Dahili depolama. Kasanın içindeki disk. İşletim sistemi ve programlar burada. Harici depolama. Flaş bellek, taşınabilir disk. Yedekleme ve taşıma için. Bulut depolama. İnternetteki sunucular. İnternet gerekir; ücretli ya da ücretsiz.", b: "a" },
    { img: "16-b4.png", alt: "4. Sorunlar ve Çözümler. Bilgisayar bozulunca bir uzman gibi düşünelim." },
    { img: "17-sorunlar.png", alt: "TEMEL SORUNLAR. Sık karşılaşılan sorunlar ve çözümleri.", b: "b" },
    { img: "18-donanim-yazilim.png", alt: "SORUNUN KAYNAĞI. Donanım sorunu mu, yazılım sorunu mu? Donanım sorunu. Parçada ya da kabloda sorun var. Kablo çıkmış. Farenin pili bitmiş. Yazıcıda kâğıt yok. Yazılım sorunu. Programda ya da ayarda sorun var. Ses kısılmış. Program donmuş. Yanlış yazıcı seçilmiş.", b: "b" },
    { img: "19-adimlar.png", alt: "SORUN ÇÖZME. Sorun çıkınca adım adım. Tanımla. Ne çalışmıyor? Kontrol et. Kablo takılı mı, açık mı? Yeniden başlat. Programı ya da bilgisayarı. Yardım iste. Öğretmenine söyle. Güvenlik: Kasayı asla kendin açma, fişe ıslak elle dokunma. Bilmediğin dosyayı açma, korsan oyun ve program indirme.", b: "b" },
    { img: "20-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Hesap makinesi","Resim programı","Pardus","Oyun"],ok: 2,why: "Pardus bir işletim sistemidir; diğerleri işletim sisteminin üzerine kurulan uygulama yazılımlarıdır."},h: "Hangisi bir işletim sistemidir?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Uygulama yazılımları","İşletim sistemi","Hoparlör","Bulut depolama"],ok: 1,why: "İşletim sistemi kullanıcıyla donanım arasında köprü kurar; uygulamalar onun üzerinde çalışır."},h: "Kullanıcı ile donanım arasında köprü kuran yazılım hangisidir?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Kilobayt","Bit","Gigabayt","Megabayt"],ok: 2,why: "Bir film genellikle gigabayt (GB) büyüklüğündedir."},h: "Bir filmin boyutu genellikle hangi birimle ölçülür?",b: "a"},
    {soru: {ust: "SORU 4 / 4",opts: ["Kasayı açıp kabloları değiştiririm","Ses ayarına ve hoparlörün kablosuna bakarım","Hemen yeni bilgisayar isterim","Bilgisayarı fişten çekerim"],ok: 1,why: "Önce en kolay olanları kontrol ederiz: ses ayarı ve kablo."},h: "Bilgisayardan ses gelmiyor. Önce ne yaparsın?",b: "b"},
    { img: "25-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? İşletim sistemi ile uygulama yazılımını ayırt edebilirim. Farklı işletim sistemlerine örnek verebilirim. Kapasite birimlerini ve depolama yerlerini sayabilirim. Bir sorun çıkınca adım adım çözüm arayabilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>İşletim sistemi</mark>: Bilgisayarı ve programları yöneten yazılımdır. Örnek: Pardus, Windows. Ekranda gördüğümüz bölümüne <mark>kullanıcı arayüzü</mark> denir.", b: "a" },
    { t: "Görevleri: <mark>dosya yönetimi, bellek yönetimi, işlem yönetimi</mark>. İşletim sisteminin kalbine <mark>çekirdek</mark> denir.", b: "a" },
    { t: "İşletim sistemi kullanıcı, programlar ve donanım arasında <mark>köprü</mark> kurar.", b: "b" },
    { t: "<mark>Donanım sorunu</mark> parçada ya da kabloda, <mark>yazılım sorunu</mark> programda ya da ayardadır.", b: "b" },
    { t: "Sorun çözme adımları: <mark>Tanımla → Kontrol et → Ayara bak → Yeniden başlat → Yardım iste</mark>.", b: "b" }
  ],

  sort: {
    title: "Donanım sorunu mu, yazılım sorunu mu?",
    intro: "Her sorunu doğru gruba yerleştir.",
    oyun: "yakala",
    b: "b",
    cats: ["Donanım sorunu", "Yazılım sorunu"],
    items: [
      { t: "Farenin pili bitti", c: 0 }, { t: "Yazıcıda kâğıt kalmadı", c: 0 },
      { t: "Hoparlörün kablosu çıkmış", c: 0 }, { t: "Klavyenin bir tuşu kırık", c: 0 },
      { t: "Bilgisayarın sesi kısık", c: 1 }, { t: "Program dondu, tıklamaya cevap vermiyor", c: 1 },
      { t: "Belge yanlış yazıcıya gönderildi", c: 1 }, { t: "Ekran dili yanlış seçilmiş", c: 1 }
    ]
  },

  activities: {
    lab: {
      title: "İşletim sistemimi tanıyorum",
      goal: "Bilgisayarındaki işletim sistemini bul, işlem ve bellek yönetimini gözünle gör, bir yazılım ayarını kontrol et.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar", "Sorun kartları (öğretmen notlarında)"],
      b: ["a", "b"],
      steps: [
        "Bilgisayar açılırken ekranı izle. İşletim sisteminin adı ya da simgesi göründü mü? Defterine yaz.",
        { t: "İşletim sisteminin adını ve sürümünü bul.", pardus: "Uygulamalar menüsünde \"Hakkında\" ya da \"Sistem Bilgisi\" diye ara.", windows: "Başlat → Ayarlar → Sistem → Hakkında" },
        { t: "Görev Yöneticisi'ni aç. Açık programları ve kullandıkları belleği gör.", pardus: "Uygulamalar menüsünde \"Görev Yöneticisi\" ya da \"Sistem Gözlemcisi\" diye ara.", windows: "Ctrl + Shift + Esc tuşlarına aynı anda bas." },
        { t: "Bir yazı programı aç ve Görev Yöneticisi'ne geri dön. Listeye yeni bir işlem eklendi mi?", pardus: "Menü → Ofis → LibreOffice Writer", windows: "Başlat → Not Defteri" },
        { t: "Yazı programını kapat. Görev Yöneticisi'nde listeden çıktığını gör. Bu, işletim sisteminin işlem ve bellek yönetimidir.", pardus: "Pencerenin sağ üstündeki × düğmesine tıkla.", windows: "Pencerenin sağ üstündeki X düğmesine tıkla." },
        { t: "Ses ayarını bul. Sesi kapat, sonra yeniden aç.", pardus: "Alt paneldeki hoparlör simgesine tıkla.", windows: "Görev çubuğunun sağındaki hoparlör simgesine tıkla." },
        "Arkadaşına bir sorun kartı oku. O da sorun çözme adımlarıyla çözümü anlatsın. Sonra yer değiştirin.",
        { t: "Bütün programları kapat. Görev Yöneticisi'nde hiçbir işlemi kendin sonlandırma.", pardus: "Her pencerenin sağ üstündeki × düğmesine tıkla.", windows: "Her pencerenin sağ üstündeki X düğmesine tıkla." }
      ]
    },
    tahta: {
      title: "Günün BT Uzmanı",
      goal: "Doğru-yanlış oyunuyla işletim sistemini pekiştir, sorun çözme algoritmasını sınıfça kur ve sorun kartlarını çöz.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Her öğrenciye bir kâğıt (bir yüzünde D, öbür yüzünde Y)", "Sorun kartları"],
      b: ["a", "b"],
      steps: [
        "Herkes kâğıdının bir yüzüne büyük bir D, öbür yüzüne Y yazar.",
        "Öğretmen, öğretmen notlarındaki 8 önermeyi sırayla okur. Öğrenciler doğru bildikleri yüzü kaldırır.",
        "Yanlış cevap veren oturur, öğretmen doğrusunu hemen açıklar. Ayakta kalanlar \"Günün BT Uzmanı\" olur.",
        "Tahtaya sorun çözme algoritması 5 adım olarak, oklarla çizilir.",
        "Gruplar birer sorun kartı alır. Algoritmayı kullanarak çözümü anlatır, sorunun donanım mı yazılım mı olduğunu söyler.",
        "Gönüllüler \"Donanım sorunu mu, yazılım sorunu mu?\" oyununu oynar."
      ]
    },
    kagit: {
      title: "Sorun çözme afişi",
      goal: "Grubunla bir bilgisayar sorununu çözen bir algoritma afişi hazırla, çalışma kâğıdını doldur.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Sorun kartları", "A3 kâğıt, boya kalemleri"],
      b: ["a", "b"],
      steps: [
        "Sınıf 4 gruba ayrılır. Her grup bir sorun kartı alır: yazıcı çalışmıyor, bilgisayar açılmıyor, hoparlörden ses gelmiyor, fare hareket etmiyor.",
        "Gruplar sorunun olası nedenlerini listeler ve her nedenin yanına donanım mı yazılım mı olduğunu yazar.",
        "Gruplar 5 adımlı sorun çözme algoritmasını kendi sorunlarına göre oklarla bir afişe çizer.",
        "Afişler sınıfa asılır. Her grup afişini anlatır, diğer gruplar başka bir çözüm önerebilir.",
        "Herkes çalışma kâğıdını tek başına doldurur."
      ],
      sheet: [
        { h: "1. İşletim sisteminin görevleri ne yapar? Yaz.", type: "table", head: ["Görev", "Ne yapar?"], rows: [["Dosya yönetimi", ""], ["Bellek yönetimi", ""], ["İşlem yönetimi", ""], ["Kullanıcı arayüzü", ""]] },
        { h: "2. Donanım mı, yazılım mı? Ne yaparsın?", type: "table", head: ["Sorun", "Donanım / Yazılım", "Çözüm"], rows: [["Farenin pili bitti.", "", ""], ["Bilgisayarın sesi kısık.", "", ""], ["Yazıcıda kâğıt kalmadı.", "", ""], ["Program dondu.", "", ""]] },
        { h: "3. Bilgisayar açılmıyor. Sorun çözme adımlarına göre ilk iki adımda ne yaparsın?", type: "lines", n: 2 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "Sorun kartlarını \"Donanım\" ve \"Yazılım\" yazan iki kutuya ayır.",
      "Sorun çözme adımlarının 5 kartını doğru sıraya diz.",
      "İşletim sisteminin görevlerini resimlerle eşleştir: klasör resmi dosya yönetimi, sıra bekleyen öğrenciler işlem yönetimi."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Bir grup arkadaşınla bilgisayarın bir parçasını seç. Görevini ve işletim sistemiyle nasıl çalıştığını sınıfa anlat.",
      "Telefon, bilgisayar ve etkileşimli tahtanın işletim sistemlerini karşılaştıran bir tablo hazırla: Ne işe yarar? Hangi cihazda çalışır?",
      "\"Bilgisayarım açılmıyor\" sorunu için evde ailene anlatabileceğin bir sorun çözme kartı hazırla."
    ] }
  },

  quiz: [
    { q: "Bilgisayarı ve programları yöneten yazılım hangisidir?", o: ["Kelime işlemci", "İşletim sistemi", "Oyun programı"], a: 1, b: "a", hint: "Pardus ve Windows bu yazılım türüne örnektir.", why: "İşletim sistemi bilgisayarı ve programları yönetir. Pardus ve Windows birer işletim sistemidir." },
    { q: "Açık programlara bellekte yer ayırmak hangi görevdir?", o: ["Bellek yönetimi", "Dosya yönetimi", "Kullanıcı arayüzü"], a: 0, b: "a", hint: "Programlar çalışırken bilgileri nerede tutar?", why: "Açık programlara bellekte yer ayırmak, işletim sisteminin bellek yönetimi görevidir." },
    { q: "Şarkıya çift tıkladın, hoparlörden müzik geldi. Aradaki köprü hangisidir?", o: ["Yazıcı", "İşletim sistemi", "Klavye"], a: 1, b: "b", hint: "Komutunu alıp hoparlöre ileten yazılımı düşün.", why: "İşletim sistemi komutunu alır ve hoparlöre iletir. Aradaki köprü odur." },
    { q: "Hangisi yazılım sorunudur?", o: ["Farenin pili bitti", "Program dondu", "Yazıcıda kâğıt yok"], a: 1, b: "b", hint: "Yazılım sorunu dokunabildiğin parçalarda değil, programlarda olur.", why: "Donan program bir yazılım sorunudur. Pil ve kâğıt donanım sorunudur." },
    { q: "Hoparlörden ses gelmiyor. İlk ne yapmalısın?", o: ["Kasayı açarım", "Ses ayarına ve kabloya bakarım", "Yeni hoparlör alırım"], a: 1, b: "b", why: "Sorun çözerken önce kolay ve güvenli adımlara bakılır.", hint: "Önce kendi başına güvenle bakabileceğin şeyleri düşün." }
  ],

  crossword: [
    { a: "Pardus", c: "Türkiye'de geliştirilen işletim sistemi" },
    { a: "Çekirdek", c: "İşletim sisteminin kalbi" },
    { a: "Arayüz", c: "Ekranda gördüğümüz simge ve menüler: kullanıcı ..." },
    { a: "Bellek", c: "Açık programlara burada yer ayrılır" },
    { a: "Donanım", c: "Kablo çıkması bu tür bir sorundur" },
    { a: "Yazılım", c: "Programın donması bu tür bir sorundur" },
    { a: "Kablo", c: "Ses gelmezse takılı olup olmadığına bakarız" },
    { a: "Yardım", c: "Çözemezsek son adımda öğretmenden bunu isteriz" }
  ],

  assessment: {
    tool: "Dereceli puanlama anahtarı (afiş ya da sorun kartı çözümü) ve gözlem",
    items: [
      "İşletim sistemini tanımlar ve iki örnek verir. (a)",
      "İşletim sisteminin dosya, bellek ve işlem yönetimi görevlerini açıklar. (a)",
      "İşletim sisteminin kullanıcı, program ve donanım arasındaki köprü rolünü bir örnekle anlatır. (b)",
      "Bir sorunun donanım mı yazılım mı olduğunu doğru belirler. (b)",
      "Sorun çözme adımlarını sırasıyla ve güvenli biçimde uygular. (b)",
      "Her ölçüt 3 düzeyde puanlanır: 3 tam, 2 kısmen, 1 geliştirilmeli. Sebat eden, pes etmeden yeni yol deneyen öğrenci gözlem notuyla desteklenir."
    ]
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Giriş", d: "\"Okulun müdürü olmasaydı?\" sorusu ve ilk \"Tahmin et\" slaytı." },
    { m: 20, h: "Slayt", d: "İşletim sistemi, görevleri, köprü akışı, neden farklı işletim sistemleri, donanım ve yazılım sorunları, sorun çözme adımları, ses tahmini, güvenlik." },
    { m: 10, h: "Deftere Yaz", d: "Öğrenciler 5 maddeyi defterlerine geçirir." },
    { m: 5, h: "Donanım mı, yazılım mı? oyunu", d: "Sınıflandırma oyunu." },
    { part: "2. ders" },
    { m: 25, h: "Etkinlik", d: "Sınıf ortamına göre işletim sistemini keşif, Günün BT Uzmanı ya da sorun çözme afişi." },
    { m: 5, h: "Farklılaştırma", d: "Destekleme ve zenginleştirme kartları." },
    { m: 10, h: "Mini test ve bulmaca", d: "\"Sorun çıkınca pes etmem, adım adım denerim\" cümlesiyle kapanış." }
  ],

  teacherNotes: [
    "Günün BT Uzmanı önermeleri: 1) İşletim sistemi bilgisayar açılınca ilk çalışan yazılımdır. (D) 2) Pardus bir donanımdır. (Y) 3) Farenin pilinin bitmesi yazılım sorunudur. (Y) 4) Bellek yönetimi açık programlara yer ayırır. (D) 5) Telefonların işletim sistemi yoktur. (Y) 6) Bir sorun çıkınca ilk iş kasayı açmaktır. (Y) 7) Kullanıcı arayüzü ekranda gördüğümüz menü ve simgelerdir. (D) 8) Pardus Türkiye'de geliştirilmiştir. (D)",
    "Sorun kartları: Yazıcı çalışmıyor. Bilgisayar açılmıyor. Hoparlörden ses gelmiyor. Fare hareket etmiyor. Ekranda hiçbir şey görünmüyor. Program dondu.",
    "Laboratuvarda Pardus menü adları sürüme göre değişebilir (XFCE'de Görev Yöneticisi, GNOME'da Sistem Gözlemcisi). Dersten önce bir bilgisayarda adımları deneyin.",
    "Görev Yöneticisi'nde öğrencilerin işlem sonlandırmasına izin vermeyin. Bu derste yalnızca bakılır.",
    "Programın vurguladığı gibi sorun çözmede sebat önemlidir. İlk denemede çözemeyen öğrenciye \"Hangi adımı denedin, sıradaki adım ne?\" diye sorun."
  ]
});
