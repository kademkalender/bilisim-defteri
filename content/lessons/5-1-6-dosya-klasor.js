/* 5. Sınıf · Tema 1 · BTY.5.1.6 Dosya ve klasör yönetimi ile ilgili temel işlemlerle çalışabilme
   Süreç bileşenleri: a) temel işlemleri belirler  b) bu işlemleri kullanır  c) sıkıştırmayı verimlilik kapsamında değerlendirir */
BD.lesson({
  id: "5-1-6-dosya-klasor",
  grade: "5", theme: 1, week: 8,
  title: "Dosya ve Klasör Yönetimi",
  outcome: "BTY.5.1.6",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Bir kütüphanede bütün kitaplar yere karışık atılmış olsaydı aradığın kitabı nasıl bulurdun? Raflar ve etiketler olmasaydı ne olurdu? Bilgisayarda da dosyaları düzenli tutmazsak aynı şey olur.",

  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 8. HAFTA. Dosya ve Klasör Yönetimi. Dosya · Klasör · Temel işlemler · Sıkıştırma." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Masaüstü dosyalarla doldu. Aradığın belgeyi nasıl bulursun? Karışık masaüstü. Yüzlerce dosya üst üste. Klasörlere ayır. Resimler, yazılar, sesler. Hemen bul. Aradığın yerde durur. Kütüphanede raflar olmasaydı aradığın kitabı bulamazdın. Bilgisayarda raflarımız klasörlerdir." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Dosya. Dosya adı ve uzantısı. Klasör. Ana klasör, alt klasör. Temel işlemler. Oluştur, taşı, kopyala, sil, ara. Sıkıştırma. Daha az yer, hızlı gönderme." },
    { img: "04-b1.png", alt: "1. Dosya ve Klasör. Bilgilerimizi nasıl saklarız?" },
    { img: "05-dosya.png", alt: "DOSYA. Dosya nedir? Dosya: Bilgisayara kaydettiğimiz her bilgidir. Bir dosyanın içinde yazı, resim, ses ya da video olabilir. Her dosyanın bir adı ve bir uzantısı vardır.", b: "a" },
    { img: "06-yapi.png", alt: "DOSYA YAPISI. Bir dosya adının parçaları. Örnek dosya adı: tatil_resmi.jpg. 1 dosya adı: tatil_resmi. 2 nokta. 3 uzantı: jpg. Dosya ve klasör adlarında şu işaretler kullanılamaz: ? * / \ | ” :", b: "a" },
    { img: "07-uzantilar.png", alt: "DOSYA UZANTILARI. Uzantı dosyanın türünü söyler. Ses. .mp3 .wav. Resim. .jpg .png .gif. Video. .mp4 .avi .mov. Yazı ve belge. .docx .odt .pdf .txt. Sunum ve tablo. .pptx .xlsx. Diğer. .zip, .rar (sıkıştırılmış) .exe (program).", b: "a" },
    { img: "08-klasor.png", alt: "KLASÖR. Klasör nedir? Örnek klasör ağacı: 5A_Ayse ana klasörünün içinde Resimler ve Yazilar alt klasörleri var. Resimler'de tatil.jpg, Yazilar'da odev.docx ve siir.txt dosyaları duruyor.", b: "a" },
    {eslestir: {ust: "UZANTIYI TANI",text: "Her uzantıyı **dosya türüyle** eşleştir.",pairs: [[".mp3","Ses dosyası"],[".jpg","Resim dosyası"],[".mp4","Video dosyası"],[".docx","Word belgesi"],[".zip","Sıkıştırılmış dosya"]]},h: "Uzantıyı tanı",b: "a"},
    { img: "10-b2.png", alt: "2. Temel İşlemler. Oluştur, taşı, kopyala, sil, ara." },
    { img: "11-islemler.png", alt: "TEMEL İŞLEMLER. Dosya ve klasörlerle neler yaparız? Oluştur. Sağ tık → Yeni → Klasör. Yeniden adlandır. Seç ve F2'ye bas. Kopyala. Ctrl + C. Kes (taşı). Ctrl + X. Yapıştır. Ctrl + V. Sil. Seç ve Delete'e bas.", b: "a" },
    { img: "12-tasi-kopyala.png", alt: "TAŞIMA VE KOPYALAMA. Taşımak mı, kopyalamak mı? Taşıma. Kes → Yapıştır (Ctrl + X → Ctrl + V). Dosya eski yerinden gider. Yeni yerinde tek bir tane olur. Kopyalama. Kopyala → Yapıştır (Ctrl + C → Ctrl + V). Aslı yerinde kalır. Yeni yerde bir eşi daha olur.", b: "b" },
    { img: "13-silme.png", alt: "SİLME. Bir dosyayı silmenin üç yolu. Sürükle. Geri Dönüşüm Kutusu'nun üstüne bırak. Sağ tık. Açılan menüden Sil'i seç. Delete. Dosyayı seç, Delete tuşuna bas. Yanlışlıkla mı sildin? Hemen Ctrl + Z ile geri al ya da Geri Dönüşüm Kutusu'ndan geri yükle.", b: "b" },
    { img: "14-duzen.png", alt: "DÜZENLİ OLMAK. Dosyalarımızı nasıl düzenli tutarız? Gruplandır. Benzer dosyalar aynı klasöre. İyi adlandır. Adında konu ya da tarih olsun. Sırala. Ada, türe ya da tarihe göre.", b: "b" },
    { img: "15-arama.png", alt: "ARAMA. Kaybolan dosyayı arayarak bul. Arama kutusu klasör penceresinin üstünde, büyüteç simgesinin yanındadır. * birçok harfin, ? tek bir harfin yerini tutar.", b: "b" },
    { img: "16-b3.png", alt: "3. Sıkıştırma. Daha az yer, daha hızlı gönderme." },
    { img: "17-cop.png", alt: "DÜŞÜNELİM. Çöp poşetine daha çok kâğıt nasıl sığdırırız? Kâğıtlar. Dosyalar gibi. Bastır, küçült. Sıkıştırma gibi. Daha çok sığar. Depolama alanı gibi. Diskler, flaş bellekler ve bulut gibi depolama alanlarının da bir sınırı vardır. Sıkıştırma dosyaları küçültür.", b: "c" },
    { img: "18-sikistirma.png", alt: "SIKIŞTIRMA. Dosyaları neden sıkıştırırız? Yer kazanırız. Dosyalar daha az yer kaplar. Hızlı göndeririz. Tek paket, daha küçük boyut. Çok dosya saklarız. Eski dosyaları arşivleriz. Sıkıştırılmış dosyaların uzantısı .zip ya da .rar olur. Açmak için: sağ tık → Buraya Çıkart (Windows'ta: Tümünü ayıkla).", b: "c" },
    { img: "19-ne-zaman.png", alt: "VERİMLİLİK. Ne zaman sıkıştırmalıyız? Sıkıştır. Çok dosyayı birlikte göndereceksen. Bilgisayarda yer azaldıysa. Eski dosyaları saklayacaksan. Gerek yok. Her gün kullandığın dosyada. .jpg, .mp4 gibi zaten sıkışık dosyalarda. Tek, küçük bir dosyada. Yazı dosyaları (.txt) çok küçülür; fotoğraf ve videolar pek küçülmez.", b: "c" },
    { img: "20-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["odev","Nokta","docx","Klasör"],ok: 2,why: "Noktadan sonra gelen kısım uzantıdır; dosyanın türünü gösterir."},h: "odev.docx dosyasında uzantı hangisidir?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Ctrl + C, sonra Ctrl + V","Ctrl + X, sonra Ctrl + V","Delete","F2"],ok: 1,why: "Taşımak için önce keseriz (Ctrl + X), sonra yeni yere yapıştırırız (Ctrl + V)."},h: "Bir dosyayı başka bir klasöre taşımak için hangisini kullanırız?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Geri Dönüşüm Kutusu'ndan geri yüklerim","Bilgisayarı kapatırım","Yeni bir klasör açarım","Hiçbir şey yapamam"],ok: 0,why: "Silinen dosyalar önce Geri Dönüşüm Kutusu'na gider; oradan geri yüklenebilir."},h: "Yanlışlıkla bir dosya sildin. Ne yaparsın?",b: "b"},
    {soru: {ust: "SORU 4 / 4",opts: ["Her gün açtığın tek bir dosyayı","Öğretmenine göndereceğin 20 fotoğraflık klasörü","Masaüstündeki bir kısayolu","Hiçbir dosyayı"],ok: 1,why: "Çok sayıda dosyayı tek pakette ve daha küçük göndermek için sıkıştırmak verimlidir."},h: "Hangisini sıkıştırmak daha verimli olur?",b: "c"},
    { img: "25-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Dosya adı ile uzantıyı ayırt edebilirim. Klasör oluşturup dosyaları taşıyabilir, kopyalayabilirim. Sildiğim dosyayı geri getirebilirim. Ne zaman sıkıştırmanın işe yarayacağını açıklayabilirim." },
    { img: "26-windows-pardus.png", alt: "KARŞILAŞTIRALIM. Windows ve Pardus'ta aynı işler. İki işletim sisteminde de işler aynıdır; yalnızca menülerin adları biraz farklıdır." },
    { img: "27-b4.png", alt: "4. Uygulama: Bilgisayarımı Düzenliyorum. Etkinlik bölümündeki sanal masaüstünde dene." },
    { img: "28-uygulama.png", alt: "UYGULAMA. Görevlerin. Klasörünü aç. Adı: 5A_Adın. Alt klasörler. Resimler, Yazilar. Taşı. Dosyaları yerine koy. Adlandır. F2 ile düzelt. Sıkıştır. .zip yap. Önce sitedeki sanal masaüstünde dene, sonra aynı adımları gerçek bilgisayarda yap.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Dosya</mark>: Bilgisayarda kaydettiğimiz her bilgidir (resim, ses, yazı). <mark>Klasör</mark>: Dosyaları düzenli saklamak için kullandığımız raftır.", b: "a" },
    { t: "<mark>Uzantı</mark>: Dosya adında noktadan sonra gelen kısımdır. Dosyanın türünü gösterir. Örnek: .odt yazı, .png resim, .mp3 ses.", b: "a" },
    { t: "Temel işlemler: <mark>oluştur, yeniden adlandır, kopyala, taşı, sil, ara</mark>. Kopyalayınca dosya iki tane olur, taşıyınca yeri değişir.", b: "a" },
    { t: "Dosyalara <mark>kısa ve anlaşılır</mark> isimler veririz. Örnek: 5A_Ayse_Odev1.odt", b: "b" },
    { t: "<mark>Sıkıştırma</mark> dosyaların kapladığı alanı küçültür (.zip). Göndermek ve saklamak için kullanılır. Her gün kullandığımız dosyalar için gerekmez.", b: "c" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Dosya ve klasör" },
    { dl: [
      ["Dosya", "Bilgisayara kaydettiğimiz her bilgidir. İçinde yazı, resim, ses ya da video olabilir."],
      ["Klasör", "Dosyaları düzenli saklamak için kullandığımız raftır. Klasörün içinde alt klasörler olabilir."]
    ] },
    { p: "Bir dosya adının parçaları: <b>tatil_resmi</b> (dosya adı) <b>.</b> (nokta) <b>jpg</b> (uzantı). Dosya ve klasör adlarında şu işaretler kullanılamaz: ? * / \\ | \" :" },
    { tablo: { bas: ["Tür", "Uzantılar"], satir: [
      ["Ses", ".mp3 .wav"],
      ["Resim", ".jpg .png .gif"],
      ["Video", ".mp4 .avi .mov"],
      ["Yazı ve belge", ".docx .odt .pdf .txt"],
      ["Sunum ve tablo", ".pptx .xlsx"],
      ["Diğer", ".zip .rar (sıkıştırılmış), .exe (program)"]
    ] } },
    { p: "Örnek klasör ağacı: <b>5A_Ayse</b> ana klasörünün içinde <b>Resimler</b> (tatil.jpg) ve <b>Yazilar</b> (odev.docx, siir.txt) alt klasörleri." },
    { h: "Temel işlemler" },
    { tablo: { bas: ["İşlem", "Nasıl?"], satir: [
      ["Oluştur", "Sağ tık → Yeni → Klasör"],
      ["Yeniden adlandır", "Seç ve F2'ye bas"],
      ["Kopyala", "Ctrl + C, sonra Ctrl + V"],
      ["Kes (taşı)", "Ctrl + X, sonra Ctrl + V"],
      ["Sil", "Seç ve Delete'e bas"],
      ["Geri al", "Ctrl + Z"]
    ] } },
    { cols: [
      ["<b>Taşıma</b>", "Kes → Yapıştır.", "Dosya eski yerinden gider.", "Yeni yerinde tek bir tane olur."],
      ["<b>Kopyalama</b>", "Kopyala → Yapıştır.", "Aslı yerinde kalır.", "Yeni yerde bir eşi daha olur."]
    ] },
    { p: "Silinen dosya önce <b>Geri Dönüşüm Kutusu</b>'na (Pardus'ta Çöp) gider. Yanlışlıkla sildiysem oradan geri yüklerim." },
    { ul: ["Gruplandırırım: Benzer dosyalar aynı klasöre.", "İyi adlandırırım: Adında konu ya da tarih olsun. Örnek: 5A_Ayse_Odev1", "Sıralarım: Ada, türe ya da tarihe göre.", "Ararım: Klasör penceresindeki büyüteçli kutuya adını yazarım."] },
    { h: "Sıkıştırma" },
    { p: "Sıkıştırma dosyaların kapladığı alanı küçültür. Sıkıştırılmış dosyanın uzantısı <b>.zip</b> ya da <b>.rar</b> olur. Yer kazanırız, çok dosyayı tek pakette hızlı göndeririz, eski dosyaları arşivleriz." },
    { cols: [
      ["<b>Sıkıştır</b>", "Çok dosyayı birlikte göndereceksen.", "Bilgisayarda yer azaldıysa.", "Eski dosyaları saklayacaksan."],
      ["<b>Gerek yok</b>", "Her gün kullandığın dosyada.", ".jpg, .mp4 gibi zaten sıkışık dosyalarda.", "Tek, küçük bir dosyada."]
    ] }
  ],

  sort: {
    title: "Masaüstünü toparla!",
    intro: "Dosyaları uzantılarına bakarak doğru klasöre yerleştir.",
    oyun: "bant",
    b: "b",
    cats: ["📁 Yazilar", "📁 Resimler", "📁 Sesler"],
    items: [
      { t: "odev1.odt", c: 0 }, { t: "siir.txt", c: 0 }, { t: "rapor.docx", c: 0 },
      { t: "kedim.png", c: 1 }, { t: "tatil.jpg", c: 1 }, { t: "logo.png", c: 1 },
      { t: "sarki.mp3", c: 2 }, { t: "kayit.ogg", c: 2 }, { t: "zil.mp3", c: 2 }
    ]
  },

  // Sanal masaüstü: laboratuvar ve tahtada etkinliğin başında açılır. Yazım kuralları: ICERIK-REHBERI.md
  sim: {
    start: {
      "odev1.odt": 18432, "siir.txt": 6144, "notlar.txt": 9216, "taslak_eski.txt": 5120,
      "kedim.png": 839680, "tatil.jpg": 1468006, "sarki.mp3": 3355443, "kayit.ogg": 1153433
    },
    tasks: [
      { id: "ana", b: "a", op: ["mkdir", "rename"],
        text: "Masaüstünde yeni bir klasör oluştur. Adı sınıfın, şuben ve adın olsun. Örnek: 5A_Ayse",
        check: { type: "exists", path: "Masaüstü/*", kind: "folder", format: "ogrenci", as: "ana" },
        hint: { windows: "Masaüstünde boş bir yere sağ tıkla → Yeni → Klasör. Adını yaz ve Enter'a bas. Klavyeyle: Shift + F10 → Yeni → Klasör.", pardus: "Masaüstünde boş bir yere sağ tıkla → Klasör Oluştur…. Adını yaz ve Enter'a bas. Klavyeyle: Shift + F10 → Klasör Oluştur…." },
        show: "Masaüstü",
        success: "Klasörün hazır! Dosyalarını burada toplayacaksın." },
      { id: "alt", b: "b",
        text: "{ana} klasörünün içine Yazilar, Resimler ve Sesler adında 3 klasör oluştur.",
        check: { type: "all", of: [
          { type: "exists", path: "Masaüstü/{ana}/Yazilar", kind: "folder" },
          { type: "exists", path: "Masaüstü/{ana}/Resimler", kind: "folder" },
          { type: "exists", path: "Masaüstü/{ana}/Sesler", kind: "folder" }] },
        hint: "{ana} klasörünü çift tıklayarak aç. İçinde boş bir yere sağ tıkla ve yeni klasör oluştur (klavyeyle Shift + F10). Bunu üç kez yap.",
        show: "Masaüstü/{ana}",
        success: "Klasör içinde klasör: tıpkı bir raftaki bölmeler gibi!" },
      { id: "tasi", b: "b",
        text: "Dosyaları uzantılarına göre taşı: yazılar (.txt .odt) Yazilar'a, resimler (.png .jpg) Resimler'e, sesler (.mp3 .ogg) Sesler'e.",
        check: { type: "all", of: [
          { type: "allIn", ext: ["txt", "odt", "docx"], to: "Masaüstü/{ana}/Yazilar" },
          { type: "allIn", ext: ["png", "jpg"], to: "Masaüstü/{ana}/Resimler" },
          { type: "allIn", ext: ["mp3", "ogg"], to: "Masaüstü/{ana}/Sesler" }] },
        hint: "Dosyayı sürükleyip doğru klasörün üstüne bırak. Ya da dosyaya sağ tıkla → Kes, sonra klasörü açıp boş bir yere sağ tıkla → Yapıştır.",
        show: "Masaüstü/{ana}",
        success: "Masaüstün toparlandı! Her dosya türüne göre kendi klasöründe." },
      { id: "ad", b: "b",
        text: "Resimler klasöründeki kedim.png dosyasının adını {ana}_Resim1 yap.",
        check: { type: "exists", path: "Masaüstü/{ana}/Resimler/{ana}_Resim1.png", kind: "file" },
        hint: { windows: "Dosyayı seç ve F2'ye bas ya da sağ tıkla → Yeniden adlandır. Uzantıya (.png) dokunma.", pardus: "Dosyayı seç ve F2'ye bas ya da sağ tıkla → Yeniden Adlandır…. Uzantıya (.png) dokunma." },
        show: "Masaüstü/{ana}/Resimler/kedim.png",
        success: "Artık dosyanın adı ne olduğunu ve kimin olduğunu söylüyor." },
      { id: "kopya", b: "a", op: "copy",
        text: "Yazilar klasöründeki siir.txt dosyasını masaüstüne kopyala.",
        check: { type: "all", of: [
          { type: "exists", path: "Masaüstü/siir.txt", kind: "file" },
          { type: "exists", path: "Masaüstü/{ana}/Yazilar/siir.txt", kind: "file" }] },
        hint: "siir.txt dosyasına sağ tıkla → Kopyala. Sonra masaüstünde boş bir yere sağ tıkla → Yapıştır.",
        show: "Masaüstü/{ana}/Yazilar/siir.txt",
        success: "Şimdi siir.txt iki yerde var: Yazilar'da ve masaüstünde. Taşısaydın tek yerde kalırdı. Kopyalamakla taşımanın farkı bu." },
      { id: "sil", b: "a", op: ["delete", "open"],
        text: "Yazilar klasöründeki taslak_eski.txt dosyasını sil. Sonra {cop}'nu açıp içine bak.",
        check: { type: "all", of: [
          { type: "inTrash", name: "taslak_eski.txt" },
          { type: "ui", key: "opened", value: "@trash" }] },
        hint: "Dosyayı seç ve Delete tuşuna bas ya da sağ tıkla → Sil. Sonra masaüstündeki {cop} simgesini çift tıkla.",
        show: "Masaüstü/{ana}/Yazilar/taslak_eski.txt",
        success: "Silinen dosya hemen yok olmaz, {cop}'nda bekler. Yanlışlıkla silersen geri yükleyebilirsin." },
      { id: "zip", b: "c",
        text: "{ana} klasörünü sıkıştır.",
        check: { type: "exists", path: "Masaüstü/{ana}.zip", kind: "zip" },
        hint: { windows: "{ana} klasörüne sağ tıkla → ZIP dosyasına sıkıştır.", pardus: "{ana} klasörüne sağ tıkla → Sıkıştır…." },
        show: "Masaüstü/{ana}",
        success: "Sıkıştırdın! Şimdi {ana}.zip dosyasını çift tıklayıp aç ve boyutlara bak." },
      { id: "kiyas", b: "c",
        text: "{ana}.zip dosyasını aç ve boyutları karşılaştır. En çok hangi dosyalar küçüldü?",
        check: { type: "answer", options: ["Resimler (.png .jpg)", "Düz yazı dosyaları (.txt)", "Ses dosyaları (.mp3 .ogg)"], correct: 1 },
        hint: "Zip dosyasını çift tıkla. Tablonun son sütunundaki \"% küçüldü\" yazısına bak.",
        show: "Masaüstü/{ana}.zip",
        success: "Doğru! Düz yazı çok küçülür. Resim ve ses dosyaları zaten sıkıştırılmış biçimlerdir, pek küçülmez. Sıkıştırma en çok, birçok dosyayı birlikte gönderirken işe yarar." }
    ],
    // Testler ve doğrulayıcı bu adımları oynatıp bütün görevlerin bittiğini kontrol eder.
    solution: [
      ["mkdir", "Masaüstü", "5A_Ayse"],
      ["mkdir", "Masaüstü/5A_Ayse", "Yazilar"], ["mkdir", "Masaüstü/5A_Ayse", "Resimler"], ["mkdir", "Masaüstü/5A_Ayse", "Sesler"],
      ["move", "Masaüstü/odev1.odt", "Masaüstü/5A_Ayse/Yazilar"], ["move", "Masaüstü/siir.txt", "Masaüstü/5A_Ayse/Yazilar"],
      ["move", "Masaüstü/notlar.txt", "Masaüstü/5A_Ayse/Yazilar"], ["move", "Masaüstü/taslak_eski.txt", "Masaüstü/5A_Ayse/Yazilar"],
      ["move", "Masaüstü/kedim.png", "Masaüstü/5A_Ayse/Resimler"], ["move", "Masaüstü/tatil.jpg", "Masaüstü/5A_Ayse/Resimler"],
      ["move", "Masaüstü/sarki.mp3", "Masaüstü/5A_Ayse/Sesler"], ["move", "Masaüstü/kayit.ogg", "Masaüstü/5A_Ayse/Sesler"],
      ["rename", "Masaüstü/5A_Ayse/Resimler/kedim.png", "5A_Ayse_Resim1.png"],
      ["copy", "Masaüstü/5A_Ayse/Yazilar/siir.txt", "Masaüstü"],
      ["delete", "Masaüstü/5A_Ayse/Yazilar/taslak_eski.txt"], ["open", "@trash"],
      ["zip", "Masaüstü/5A_Ayse"], ["open", "Masaüstü/5A_Ayse.zip"], ["answer", "kiyas", 1]
    ]
  },

  activities: {
    lab: {
      title: "Kendi klasör düzenimi kuruyorum",
      goal: "Kendi klasörünü oluştur, içine dosya kaydet, dosyaları düzenle ve klasörünü sıkıştır.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      b: ["a", "b", "c"],
      steps: [
        { t: "Masaüstünde yeni bir klasör oluştur ve adını SınıfınŞuben_Adın yap. Örnek: 5A_Ayse", pardus: "Masaüstünde boş bir yere sağ tıkla → Klasör Oluştur", windows: "Masaüstünde boş bir yere sağ tıkla → Yeni → Klasör" },
        "Bu klasörün içine Resimler, Yazilar ve Sesler adında 3 klasör daha oluştur.",
        { t: "Bir yazı programında \"Bugün dosya ve klasör yönetimini öğrendim.\" yaz ve Yazilar klasörüne kaydet.", pardus: "LibreOffice Writer kullan. Dosyan .odt uzantılı olacak.", windows: "Not Defteri kullan. Dosyan .txt uzantılı olacak." },
        { t: "Bir resim programında basit bir çizim yap ve Resimler klasörüne kaydet.", pardus: "LibreOffice Draw kullan, PNG olarak dışa aktar.", windows: "Paint kullan, PNG olarak kaydet." },
        "Resminin adını kendi adınla değiştir. Örnek: 5A_Ayse_Resim1. Kısayol: dosyayı seç ve F2'ye bas.",
        "Yazı dosyanın bir kopyasını oluştur: Dosyayı seç, Ctrl + C, sonra Ctrl + V. Kaç dosya oldu?",
        "Kopyayı Sesler klasörüne taşı. Sonra kopyayı Çöp Kutusu'na gönder.",
        { t: "Ana klasörünü sıkıştır. Sonra iki dosyanın boyutunu karşılaştır: hangisi daha küçük?", pardus: "Klasöre sağ tıkla → Sıkıştır (ya da Arşiv Oluştur) → .zip seç. Boyut için: sağ tık → Özellikler", windows: "Klasöre sağ tıkla → Gönder → Sıkıştırılmış (zip) klasör (Windows 11: ZIP dosyasına sıkıştır). Boyut için: sağ tık → Özellikler" },
        "Öğretmenine klasörünü göster."
      ]
    },
    tahta: {
      title: "Masaüstünü birlikte toparlıyoruz",
      goal: "Dosya ve klasör işlemlerini tahtada sınıfça uygula, sıkıştırmanın ne zaman işe yaradığını tartış.",
      needs: ["Etkileşimli tahta ya da projeksiyon"],
      b: ["a", "b", "c"],
      steps: [
        "Öğretmen tahtada karışık bir masaüstü açar ya da 2. slaytı gösterir.",
        "Öğrenciler sırayla yönerge verir, öğretmen ya da gönüllü öğrenci uygular: \"Sağ tıkla, yeni klasör oluştur, adını Resimler yap.\"",
        "Yeniden adlandırma, kopyalama, taşıma ve silme işlemleri tahtada birer kez gösterilir.",
        "Öğretmen Etkinlik bölümündeki sanal masaüstünü tahtada tam ekran açar. Gönüllüler görevleri sırayla yapar, sınıf her adımı yüksek sesle söyler.",
        "Öğretmen bir klasörü sıkıştırır ve önceki ile sonraki boyutu tahtada gösterir.",
        "Sınıfça tartışın: Hangi durumlarda sıkıştırmak işe yarar, hangi durumlarda zaman kaybettirir?"
      ]
    },
    kagit: {
      title: "Zarf klasörler",
      goal: "Kâğıt kartlar ve zarflarla dosya ve klasör düzenini canlandır.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Grup başına 4 zarf ya da katlanmış A4", "Üzerine dosya adları yazılmış 9 küçük kart"],
      b: ["a", "b", "c"],
      steps: [
        "Gruplar 9 dosya kartını (odev1.odt, kedim.png, sarki.mp3 ...) karışık halde alır.",
        "Zarfların üstüne klasör adlarını yazın: Yazilar, Resimler, Sesler. Dördüncü zarfa grubunuzun adını yazın.",
        "Kartları uzantılarına bakarak doğru zarfa yerleştirin. Sonra üç zarfı grup zarfının içine koyun: işte klasör içinde klasör!",
        "Kopyalama ve taşımayı canlandırın: Bir kartın aynısını yazın (kopyala), bir kartı başka zarfa koyun (taşı).",
        "Sıkıştırmayı canlandırın: Bir A4 kâğıdını katlayarak küçültün. Ne kazandık, ne kaybettik? (Daha az yer kaplar ama açmak zaman alır.)",
        "Çalışma kâğıdındaki klasör ağacını doldurun."
      ],
      sheet: [
        { h: "1. Dosyaları uzantılarına göre doğru klasöre yaz", type: "table", head: ["Dosya", "Hangi klasör?"], rows: [["odev1.odt", ""], ["kedim.png", ""], ["sarki.mp3", ""], ["tatil.jpg", ""], ["kayit.ogg", ""], ["siir.txt", ""]] },
        { h: "2. Kendi klasör ağacını çiz: Ana klasör ve içinde 3 klasör", type: "box", height: 160 },
        { h: "3. Kopyalamak ile taşımak arasındaki fark nedir?", type: "lines", n: 2 },
        { h: "4. Sınıfın tüm resimlerini öğretmenine tek seferde göndereceksin. Sıkıştırmak işe yarar mı? Neden?", type: "lines", n: 2 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: ["Önce sadece ana klasörünü ve Resimler klasörünü oluştur.", "Uzantı eşleştirmesini sadece 3 türle yap: .odt, .png, .mp3", "Öğretmeninle birlikte bir dosyayı sürükleyerek klasöre taşı."] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: ["Bir yazı dosyasını ve bir resim dosyasını ayrı ayrı sıkıştır. Hangisi daha çok küçüldü? Nedenini tahmin et.", "Yazilar klasörünün içine Tema1 ve Tema2 alt klasörleri aç.", "Arama özelliğini kullanarak bir dosyayı adının sadece bir kısmını yazıp bul."] }
  },

  quiz: [
    { q: "Aşağıdakilerden hangisi bir ses dosyasıdır?", o: ["tatil.png", "kayit.ogg", "odev.odt"], a: 1, b: "a", hint: "Uzantıya bak: noktadan sonra gelen kısım dosyanın türünü söyler.", why: ".ogg bir ses dosyasıdır. .png resim, .odt yazı dosyasıdır." },
    { q: "Bir dosyayı kopyalayınca ne olur?", o: ["Dosya silinir", "Dosyanın aynısından bir tane daha oluşur", "Dosyanın yeri değişir"], a: 1, b: "a", hint: "Kopyalamak ile kesmek arasındaki farkı düşün.", why: "Kopyalayınca dosya yerinde kalır ve aynısından bir tane daha oluşur." },
    { q: "Hangisi daha iyi bir dosya adıdır?", o: ["asdfgh.png", "yeni yeni son1.png", "5A_Ali_Resim1.png"], a: 2, b: "b", hint: "Dosyanın içinde ne olduğu adından anlaşılmalı.", why: "5A_Ali_Resim1.png kimin ve ne olduğunu söyler. Diğer adlar bir şey anlatmaz." },
    { q: "Odev1.odt dosyası Masaüstünde duruyor. Onu Yazilar klasörüne koymak istiyorsun. Masaüstünde kalmamalı. Hangi işlemi yaparsın?", o: ["Taşı", "Kopyala", "Yeniden adlandır"], a: 0, b: "b", hint: "Dosya iki tane mi olmalı, yoksa sadece yeri mi değişmeli? Deftere yaz bölümünün 3. maddesine bak.", why: "Taşıyınca dosyanın yeri değişir ve Masaüstünde kalmaz. Kopyalasaydın iki tane olurdu." },
    { q: "Hangi durumda dosyaları sıkıştırmak en çok işe yarar?", o: ["Her gün açtığımız bir dosyada", "Çok sayıda dosyayı tek seferde gönderirken", "Dosyanın adını değiştirirken"], a: 1, b: "c", why: "Sıkıştırma göndermeyi ve saklamayı kolaylaştırır. Sık kullanılan dosyada ise her seferinde açmak zaman kaybettirir.", hint: "Sıkıştırınca birçok dosya tek bir dosyaya dönüşür." }
  ],

  crossword: [
    { a: "Dosya", c: "Bilgisayarda kaydettiğimiz resim, ses ya da yazı" },
    { a: "Klasör", c: "Dosyaları içinde düzenli sakladığımız raf" },
    { a: "Uzantı", c: "Dosya adında noktadan sonra gelen, türünü gösteren kısım" },
    { a: "Kaydet", c: "Çalışmamızın kaybolmaması için yaptığımız işlem" },
    { a: "Kopyala", c: "Bir dosyanın aynısından bir tane daha oluşturmak" },
    { a: "Masaüstü", c: "Bilgisayar açılınca karşımıza çıkan ilk ekran" },
    { a: "Taşı", c: "Dosyayı bir klasörden alıp başka bir klasöre götürmek" },
    { a: "Sıkıştırma", c: "Dosyaların kapladığı alanı küçültme işlemi" }
  ],

  assessment: {
    tool: "Kontrol listesi",
    items: [
      "Dosya ve klasör kavramlarını ayırt eder. (a)",
      "Verilen uzantıların dosya türünü doğru söyler. (a)",
      "Klasör oluşturur, yeniden adlandırır, kopyalar, taşır ve siler. (b)",
      "Dosyalarına anlaşılır isimler verir ve doğru klasöre kaydeder. (b)",
      "Sıkıştırmanın hangi durumda işe yaradığını gerekçesiyle açıklar. (c)"
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Dosyalarla dolu masaüstü (2. slayt): aradığın belgeyi nasıl bulursun? Dersin konuları (3. slayt)." },
    { m: 15, h: "Dosya ve klasör", d: "Dosya, dosya adının parçaları, uzantılar, klasör ağacı (4-8. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler (9. slayt)." },
    { m: 20, h: "Temel işlemler", d: "Oluştur, yeniden adlandır, kopyala, taşı, sil; düzenli olmak ve arama (10-15. slayt). İşlemler tahtada canlı gösterilir." },
    { part: "2. ders" },
    { m: 8, h: "Sıkıştırma", d: "Çöp poşeti benzetmesi, neden ve ne zaman sıkıştırırız (16-19. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru ve öz değerlendirme (20-25. slayt). Windows ve Pardus'ta menü adları (26. slayt)." },
    { m: 19, h: "Etkinlik", d: "Sınıf ortamına göre sanal masaüstü ve kendi klasör düzenim (laboratuvar), masaüstünü birlikte toparlama (tahta) ya da zarf klasörler (bilgisayarsız sınıf). Görevler 27-28. slaytta." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Okul bilgisayarlarında Derin Dondurucu ya da benzeri bir program varsa öğrenci dosyaları yeniden başlatınca silinir. Etkinliği aynı derste bitirin.",
    "Pardus'ta varsayılan yazı biçimi .odt, Windows'ta Not Defteri ile .txt olur. Uzantı farkını öğrencilere fırsat olarak gösterin.",
    "Sıkıştırmada düz metin (.txt) dosyaları çok küçülür. .odt, .docx, .png, .jpg ve ses dosyaları pek küçülmez, çünkü bu biçimler zaten sıkıştırılmıştır. Sanal masaüstündeki zip tablosu bu farkı gösterir, zenginleştirme etkinliğinde tartışılabilir.",
    "Öğrencilerin klasör adlarında Türkçe karakter ve boşluk kullanmamaları ileride sorun yaşamamaları için önerilir."
  ]
});
