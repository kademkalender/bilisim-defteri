/* 5. Sınıf · Tema 1 · BTY.5.1.3 Dijital vatandaşlık uygulamalarını sınıflandırabilme
   Süreç bileşenleri: a) dijital kimlik kavramını belirler  b) dijital ayak izinin etkilerini kullanım alanlarıyla ilişkilendirir
   c) dijital vatandaşlık uygulamalarını kullanım alanlarına göre gruplandırır
   Programdaki uygulamalardan: dijital kimlik kartım, ad-soyad arama örneği, ayak izi çalışma kâğıdı, yardım kaynakları, alanlara göre poster
   Yapı 1. haftadaki gibi: görsel slaytlar, eşleştirme ve tıklanabilir sorular, A4 ders notu, üç ortam için etkinlik.
   Laboratuvarda sitede kart gruplama (assets/grupla.js), altında gerçek bilgisayar adımları. Slayt görselleri: content/img/5-1-3-dijital-vatandaslik/ */
BD.lesson({
  id: "5-1-3-dijital-vatandaslik",
  grade: "5", theme: 1, week: 3,
  title: "Dijital Vatandaşlık Uygulamaları",
  outcome: "BTY.5.1.3",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Kumsalda yürüdüğünde arkanda ayak izlerin kalır. Peki internette gezinirken de iz bırakıyor musun? Bugün internetteki kimliğimizi ve izlerimizi tanıyacağız.",

  // Slaytlar 1600×900 görsel; kullanıcı adı sorusu, eşleştirme ve 3 değerlendirme sorusu sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 3. HAFTA. Dijital Vatandaşlık Uygulamaları. Dijital kimlik · Dijital ayak izi · Dijital vatandaşlık." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Kumsalda yürürsen ayak izin kalır. İnternette de iz bırakır mıyız? Kumsalda. Ayak izin kalır. Dalga gelince silinir. İnternette. Paylaşım, yorum, beğeni, arama... Peki bu izleri kim siler? Bugün internetteki kimliğimizi ve izlerimizi tanıyacak, iyi bir dijital vatandaş olmayı öğreneceğiz." },
    { img: "03-konular.png", alt: "BU DERSTE. Neler öğreneceğiz? 1. Dijital kimlik. İnternette kimiz? Güvenli kullanıcı adı. 2. Dijital ayak izi. Hangi izleri bırakıyoruz, nelere yol açar? 3. Dijital vatandaşlık. Alanlara göre doğru davranışlar." },
    { img: "04-b1.png", alt: "1. Dijital kimlik. İnternette kimiz?" },
    { img: "05-kimlik.png", alt: "DİJİTAL KİMLİK. Dijital kimlik nedir? İnternetteki hesaplarımız ve hakkımızdaki bilgilerin tamamıdır. Gerçek kimliğimiz gibi bizi tanıtır. Kullanıcı adı ve profil resmi. Oyun ve eğitim hesapları. Paylaşımlar ve yorumlar. Şifre ve gizlilik ayarları.", b: "a" },
    { img: "06-kullanici-adi.png", alt: "DİJİTAL KİMLİK. Güvenli kullanıcı adı seçelim. Kullanıcı adı kim olduğunu, kaç yaşında olduğunu ve nerede okuduğunu söylememeli. Güvenli. KitapKurdu42. YildizKasif. GokkusagiKalem. Güvensiz. AyseYilmaz2015 (adı ve doğum yılı). Ali_5B_okulum (sınıfı ve okulu). Mert_Izmir (yaşadığı şehir). Şifreni kimseyle paylaşma, en yakın arkadaşınla bile. Şifre dijital kimliğinin anahtarıdır.", b: "a" },
    {soru: {ust: "KISA ETKİNLİK",opts: ["AyseYilmaz2015","KelimeAvcisi42","Ece_5A_okulum","Can_Ankara_2015"],ok: 1,why: "KelimeAvcisi42 kim olduğunu, kaç yaşında olduğunu ve nerede yaşadığını söylemez. Diğerlerinde ad, yaş, okul ya da şehir var."},h: "Yeni bir oyuna üye oluyorsun. Hangi kullanıcı adı güvenli?",b: "a"},
    { img: "07-b2.png", alt: "2. Dijital ayak izi. Hangi izleri bırakıyoruz?" },
    { img: "08-ayak-izi.png", alt: "DİJİTAL AYAK İZİ. Dijital ayak izi nedir? İnternette yaptığımız her şeyin arkada bıraktığı izdir. Paylaştığın fotoğraflar. Yazdığın yorumlar. Beğendiğin videolar. Aradığın kelimeler. Oyundaki mesajların. Silsen bile biri kaydetmiş olabilir. Bu izler dalgayla silinmez, yıllarca kalabilir.", b: "b" },
    { img: "09-alanlar.png", alt: "DİJİTAL AYAK İZİ. Ayak izi her alanda oluşur. Sosyal medya. Bugün paylaşılan bir fotoğraf yıllar sonra da görülebilir. Eğitim. Eğitim platformundaki ödevlerin ve mesajların kayıtlıdır. Oyun. Oyunda yazılan kaba bir mesaj ekran görüntüsüyle yayılabilir. Alışveriş. Aradığın ürünler kaydedilir ve sana reklam olarak geri döner.", b: "b" },
    { img: "10-tahmin.png", alt: "TAHMİN ET. Silinen yorum yok olur mu? Bir öğrenci internete kaba bir yorum yazdı. Sonra pişman olup sildi. Sence yorum gerçekten yok oldu mu?", b: "b" },
    { img: "11-cevap.png", alt: "CEVAP. Belki de hayır! Sen silmeden önce yorumu başkaları da gördü. Yazdı. Kaba bir yorum gönderdi. Kaydedildi. Biri ekran görüntüsü aldı. Yayıldı. Görüntü başkalarına gönderildi. Yazmadan önce düşün: Bunu yüz yüze de söyler miydim?", b: "b" },
    { img: "12-b3.png", alt: "3. Dijital vatandaşlık. Güvenli · Saygılı · Sorumlu." },
    { img: "13-vatandaslik.png", alt: "DİJİTAL VATANDAŞLIK. Dijital vatandaşlık nedir? Teknolojiyi güvenli, saygılı ve sorumlu kullanmaktır. Gerçek hayattaki gibi internette de kurallara uyarız. Kibar ol. Saygılı bir dille yazarım. Bilgini koru. Adresimi, okulumu, şifremi paylaşmam. Emeğe saygı. İzin almadan kimsenin fotoğrafını paylaşmam. Önce kontrol et. Doğru olduğundan emin olmadan paylaşmam.", b: "c" },
    { img: "14-alanlara-gore.png", alt: "DİJİTAL VATANDAŞLIK. Alanlara göre dijital vatandaşlık. Eğitim. Öğretmenine kibar mesaj yazmak, ödevini kopyalamadan yapmak. Sosyal medya. Yaş sınırına uymak, izinsiz fotoğraf paylaşmamak. Oyun. Kaybedince kaba yazmamak, şifreni kimseyle paylaşmamak. Alışveriş ve bankacılık. Kart bilgisi paylaşmamak, alışverişi ailenle yapmak.", b: "c" },
    {eslestir: {ust: "KURALLARI EŞLEŞTİRELİM",text: "Her davranışı **hangi alanda** yapıldığıyla eşleştir.",pairs: [["Ödev mesajı","Eğitim"],["İzinli paylaşım","Sosyal medya"],["Oyun şifresini saklamak","Oyun"],["Ailece alışveriş","Alışveriş ve bankacılık"]]},h: "Davranış ve alan",b: "c"},
    { img: "15-kime-soylerim.png", alt: "DİJİTAL VATANDAŞLIK. Bir sorun olursa ne yaparım? Seni üzen ya da korkutan bir mesaj alırsan: Cevap verme. Kaba mesaja kaba cevap yazma. Kaydet. Ekran görüntüsünü al. Hemen söyle. Ailene, öğretmenine ya da rehberlik servisine.", b: "c" },
    { img: "16-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 3 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 3",opts: ["Bir oyunun kuralları","İnternetteki hesaplarımız ve hakkımızdaki bilgiler","Bilgisayarın parçaları","Okul kimlik kartımız"],ok: 1,why: "Dijital kimlik internetteki hesaplarımız ve hakkımızdaki bilgilerin tamamıdır. Gerçek kimliğimiz gibi bizi tanıtır."},h: "Dijital kimlik nedir?",b: "a"},
    {soru: {ust: "SORU 2 / 3",opts: ["Bilgisayar bozuk olduğu için","Tesadüf olduğu için","Öğretmen istediği için","Dijital ayak izin yüzünden"],ok: 3,why: "Aradığın kelimeler bir iz bırakır. Siteler bu izi kullanıp sana o ürünün reklamını gösterir."},h: "İnternette bir oyuncak aradın. Sonra başka sitelerde hep onun reklamını görüyorsun. Neden?",b: "b"},
    {soru: {ust: "SORU 3 / 3",opts: ["Arkadaşsa şifremi veririm.","Vermem ve bir yetişkine söylerim.","Şifremin yarısını veririm.","Ben de onun şifresini isterim."],ok: 1,why: "Şifre en yakın arkadaşla bile paylaşılmaz. Şüpheli bir mesajı bir büyüğe göstermek seni korur."},h: "Oyunda biri senden şifreni istiyor. Ne yapmalısın?",b: "c"},
    { img: "17-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Dijital kimliğin ne olduğunu söyleyebilirim, güvenli bir kullanıcı adı seçebilirim. Dijital ayak izinin hangi alanlarda oluştuğunu ve neye yol açtığını anlatabilirim. Dijital vatandaşlık davranışlarını alanlara göre gruplandırabilirim. Bir sorun olursa kime söyleyeceğimi biliyorum.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Dijital kimlik</mark>: İnternetteki hesaplarımız ve hakkımızdaki bilgilerin tamamıdır. Kullanıcı adında gerçek adımı, yaşımı ve okulumu kullanmam.", b: "a" },
    { t: "<mark>Dijital ayak izi</mark>: İnternette yaptığımız her şeyin bıraktığı izdir. Silinse bile kalabilir.", b: "b" },
    { t: "Ayak izi her alanda oluşur: <mark>sosyal medya, eğitim, oyun, alışveriş</mark>. Paylaşmadan önce düşünürüm.", b: "b" },
    { t: "<mark>Dijital vatandaşlık</mark>: Teknolojiyi güvenli, saygılı ve sorumlu kullanmaktır.", b: "c" },
    { t: "Sorun yaşarsam cevap vermem, <mark>aileme, öğretmenime ya da rehberlik servisine</mark> söylerim.", b: "c" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Dijital kimlik" },
    { p: "İnternetteki <b>hesaplarımız</b> ve hakkımızdaki <b>bilgilerin tamamıdır.</b> Kullanıcı adı, profil resmi, oyun ve eğitim hesapları, paylaşımlar ve gizlilik ayarları dijital kimliğimizi oluşturur." },
    { cols: [
      ["<b>Güvenli kullanıcı adı</b>", "KitapKurdu42", "YildizKasif", "GokkusagiKalem"],
      ["<b>Güvensiz kullanıcı adı</b>", "AyseYilmaz2015 (ad, doğum yılı)", "Ali_5B_okulum (sınıf, okul)", "Mert_Izmir (şehir)"]
    ] },
    { p: "Şifremi <b>kimseyle paylaşmam</b>, en yakın arkadaşımla bile." },
    { h: "Dijital ayak izi" },
    { p: "İnternette yaptığımız her şeyin arkada bıraktığı izdir: paylaştığımız fotoğraflar, yorumlar, beğeniler, aramalar ve oyundaki mesajlar. Silsek bile biri kaydetmiş olabilir." },
    { tablo: { bas: ["Alan", "Ayak izi örneği ve etkisi"], satir: [
      ["Sosyal medya", "Bugün paylaşılan bir fotoğraf yıllar sonra da görülebilir."],
      ["Eğitim", "Eğitim platformundaki ödevler ve mesajlar kayıtlıdır."],
      ["Oyun", "Kaba bir mesaj ekran görüntüsüyle yayılabilir."],
      ["Alışveriş", "Aranan ürünler kaydedilir, reklam olarak geri döner."]
    ] } },
    { h: "Dijital vatandaşlık" },
    { p: "Teknolojiyi <b>güvenli, saygılı ve sorumlu</b> kullanmaktır." },
    { dl: [
      ["Eğitim", "Öğretmenime kibar mesaj yazarım, ödevimi kopyalamadan yaparım."],
      ["Sosyal medya", "Yaş sınırına uyarım, izin almadan kimsenin fotoğrafını paylaşmam."],
      ["Oyun", "Kaybedince kaba yazmam, şifremi kimseyle paylaşmam."],
      ["Alışveriş ve bankacılık", "Kart bilgisi paylaşmam, alışverişi ailemle yaparım."]
    ] },
    { alt: "Bir sorun olursa" },
    { ul: ["Kaba mesaja cevap vermem.", "Ekran görüntüsünü alırım.", "Hemen aileme, öğretmenime ya da okulumun rehberlik servisine söylerim."] }
  ],

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Dijital kimlik: Bu bilgi kullanıcı adında olur mu?", ipucu: "Seni tanımayan biri bu addan kim olduğunu, kaç yaşında olduğunu ya da nerede olduğunu öğrenebilir mi?",
      gruplar: ["Güvenli", "Güvensiz"],
      kartlar: [
        ["KitapKurdu42", 0, "Bu ad seni anlatıyor ama kim olduğunu söylemiyor."],
        ["YildizKasif", 0, "Bu adda gerçek bilgin yok."],
        ["GokkusagiKalem", 0, "Bu ad seni ele vermez."],
        ["KelimeAvcisi", 0, "Bu ad sadece sevdiğin bir şeyi anlatıyor."],
        ["AyseYilmaz2015", 1, "Adın, soyadın ve doğum yılın herkese görünür."],
        ["Ali_5B_okulum", 1, "Sınıfın ve okulun nerede olduğunu söyler."],
        ["Mert_Izmir", 1, "Yaşadığın şehri söyler."],
        ["Ece_10yas", 1, "Yaşını söyler."]
      ] },
    { baslik: "Dijital ayak izi: Bu iz hangi alanda oluştu?", ipucu: "İzin bırakıldığı yeri düşün: paylaşım mı, ödev mi, oyun mu, alışveriş mi?",
      gruplar: ["Sosyal medya", "Eğitim", "Oyun", "Alışveriş"],
      kartlar: [
        ["Paylaşılan tatil fotoğrafı", 0, "Fotoğraflar en çok sosyal medyada paylaşılır."],
        ["Bir videoya yazılan yorum", 0, "Yorum ve beğeni sosyal medyada iz bırakır."],
        ["Eğitim platformuna gönderilen ödev", 1, "Ödev eğitimle ilgilidir."],
        ["Öğretmene yazılan mesaj", 1, "Öğretmenle yazışmak eğitim alanındadır."],
        ["Oyun sohbetine yazılan mesaj", 2, "Mesaj oyunun içinde yazıldı."],
        ["Kazanılan oyun rozeti", 2, "Rozet oyunda kazanılır."],
        ["Aranan oyuncak", 3, "Ürün aramak alışverişle ilgilidir."],
        ["Sepete eklenen kalem kutusu", 3, "Sepet alışveriş sitesinde olur."]
      ] },
    { baslik: "Dijital vatandaşlık: Bu davranış hangi alanda?", ipucu: "Davranışın nerede yapıldığını düşün: okulda mı, paylaşımda mı, oyunda mı, alışverişte mi?",
      gruplar: ["Eğitim", "Sosyal medya", "Oyun", "Alışveriş ve bankacılık"],
      kartlar: [
        ["Ödevimi kopyalamadan yaparım", 0, "Ödev eğitimle ilgilidir."],
        ["Öğretmenime kibar mesaj yazarım", 0, "Öğretmenle yazışma eğitim alanındadır."],
        ["İzinsiz fotoğraf paylaşmam", 1, "Fotoğraf paylaşımı sosyal medyada olur."],
        ["Yaş sınırına uyarım", 1, "Çoğu sosyal medya uygulamasının yaş sınırı vardır."],
        ["Kaybedince kaba yazmam", 2, "Kaybetmek oyunda olur."],
        ["Oyun şifremi kimseye vermem", 2, "Oyun hesabının şifresi."],
        ["Kart bilgisini paylaşmam", 3, "Kart bilgisi alışveriş ve bankacılıkta istenir."],
        ["İnternetten alışverişi ailemle yaparım", 3, "Alışveriş bu alana girer."]
      ] }
  ] },


  // Oyun: hikâyeli macera. Her sahnede tam bir uygun seçim (ok: true) olur; res seçimin sonucudur.
  story: {
    title: "Ece'nin dijital günü",
    intro: "Ece'nin bir gününde doğru yolu sen seç. Her seçim onun dijital ayak izine eklenir.",
    scenes: [
      { yer: "Dijital kimlik", text: "Ece yeni bir kelime oyununa üye oluyor. Oyun ondan bir kullanıcı adı istiyor. Hangisini yazsın?",
        choices: [
          { t: "EceYildiz2015", res: "Bu adda Ece'nin gerçek adı ve doğum yılı var. Onu tanımayan biri kim olduğunu ve kaç yaşında olduğunu öğrenir." },
          { t: "KelimeAvcisi42", ok: true, res: "Güzel seçim! Bu ad Ece'yi anlatıyor ama kim olduğunu ele vermiyor. Dijital kimliği güvende." },
          { t: "Ece_Cumhuriyet_Ortaokulu", res: "Okulun adı, Ece'nin nerede olduğunu söyler. Kullanıcı adına okul ve adres yazılmaz." }
        ] },
      { yer: "Sosyal medya", text: "Sınıf gezisinde Ece, arkadaşı Mert'in çok komik bir fotoğrafını çekti. Fotoğrafı paylaşmak istiyor.",
        choices: [
          { t: "Önce Mert'e sorarım. İzin verirse paylaşırım.", ok: true, res: "Doğru! Başkasının fotoğrafı ancak onun izniyle paylaşılır." },
          { t: "Hemen paylaşırım, herkes gülsün.", res: "Paylaşılan fotoğraf internette iz bırakır; silinse bile biri kaydetmiş olabilir. Mert bunu istemeyebilir." }
        ] },
      { yer: "Oyun", text: "Ece oyunda bir maçı kaybetti. Rakibi sohbete \"Çok kötü oynuyorsun!\" yazdı.",
        choices: [
          { t: "Ben de ona kaba bir şey yazarım.", res: "Kaba mesaj kavgayı büyütür ve Ece'nin dijital ayak izine eklenir. Silse bile ekran görüntüsü alınmış olabilir." },
          { t: "Oyunu bırakıp bir gün küserim.", res: "Küsmek Ece'yi üzer ama sorunu çözmez. Kaba mesaj sürerse bir büyüğün bilmesi gerekir." },
          { t: "Cevap vermem. Sürerse ekran görüntüsünü alıp bir büyüğüme söylerim.", ok: true, res: "Harika! Kaba mesaja cevap verilmez; sürerse ekran görüntüsü alınır ve güvenilen bir büyüğe hemen söylenir." }
        ] },
      { yer: "Oyun", text: "Tanımadığı biri Ece'ye mesaj attı: \"Şifreni ver, hesabına bedava altın yükleyeyim.\"",
        choices: [
          { t: "Bedava altın! Şifremi veririm.", res: "Şifreyi alan kişi hesaba girip her şeyi alabilir. Şifre kimseyle paylaşılmaz, en yakın arkadaşla bile." },
          { t: "Şifremi vermem, mesajı aileme gösteririm.", ok: true, res: "Doğru! Şifre, dijital kimliğin anahtarıdır. Şüpheli mesajı bir büyüğe göstermek Ece'yi korur." }
        ] },
      { yer: "Alışveriş ve bankacılık", text: "Ece internette çok beğendiği bir kalem kutusu gördü. Site kart bilgisi istiyor.",
        choices: [
          { t: "Ailemle birlikte bakarız, alışverişi onlar yapar.", ok: true, res: "Çok iyi! İnternetten alışveriş ailenle birlikte yapılır, kart bilgisi paylaşılmaz." },
          { t: "Annemin kartını alıp numarayı kendim yazarım.", res: "Kart bilgisi yalnızca aile büyüğü tarafından yazılır. İzinsiz alışveriş aileyi zor durumda bırakabilir." }
        ] },
      { yer: "Eğitim", text: "Ödev teslimine az kaldı. Bir arkadaşı \"Benimkini kopyala, kimse anlamaz\" dedi.",
        choices: [
          { t: "Kopyalarım, nasılsa zaman yok.", res: "Başkasının ödevini kendi adıyla göndermek dürüst değildir. Ece öğrenme fırsatını da kaçırır." },
          { t: "Kendim yaparım. Takıldığım yeri öğretmenime kibar bir mesajla sorarım.", ok: true, res: "Süper! Ödevi kendin yapmak ve öğretmene kibarca yazmak, eğitimde dijital vatandaşlıktır." }
        ] }
    ],
    end: "Ece'nin günü bitti! Kullanıcı adı güvende, paylaşımları izinli, mesajları kibar. Dijital ayak izi tertemiz."
  },

  activities: {
    lab: {
      title: "Grupla ve dijital kimlik kartım",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra hayali bir hesap için güvenli bir dijital kimlik kartı hazırla. Gerçek hesap açmıyoruz.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      b: ["a", "b", "c"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: kullanıcı adları, ayak izleri, dijital vatandaşlık davranışları.",
        { t: "Bir kelime işlemci programı aç.", pardus: "Menü → Ofis → LibreOffice Writer", windows: "Başlat → Word ya da LibreOffice Writer" },
        "Başlığa \"Dijital Kimlik Kartım\" yaz. Altına \"Bu kart hayali bir hesap içindir.\" yaz.",
        "Güvenli bir kullanıcı adı yaz. İçinde gerçek adın, soyadın, okulun ve doğum yılın olmasın.",
        "\"Hakkımda\" bölümüne kişisel bilgi vermeden iki cümle yaz: sevdiğin kitap, hobin.",
        "\"Profilimi kimler görebilir?\" sorusuna cevabını ve nedenini yaz.",
        "En alta \"Bu hesapta uyacağım 3 kural\" başlığıyla üç dijital vatandaşlık kuralı yaz. Kuralların farklı alanlardan olsun.",
        "Kartını Dosya → Farklı Kaydet ile Belgeler klasörüne 5A_Ayse_DijitalKimlik gibi kendi sınıfın ve adınla kaydet.",
        "Arkadaşınla kartlarınızı değiştirin. Kartta kişisel bilgi var mı, birlikte kontrol edin."
      ]
    },
    tahta: {
      title: "Ayak izi yolu",
      goal: "Farklı alanlardaki ayak izlerini sınıfça değerlendir, yerine ne yapılması gerektiğini bul.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Yeşil ve kırmızı tahta kalemi"],
      b: ["a", "b", "c"],
      steps: [
        "Öğretmen tahtaya bir yol ve üstüne 6 ayak izi çizer. Her ize öğretmen notlarındaki bir durumu yazar.",
        "Sınıf her durum için karar verir: Güzel iz mi, dikkat isteyen iz mi? Öğretmen izi yeşile ya da kırmızıya boyar.",
        "Her izin hangi alanda oluştuğu (sosyal medya, eğitim, oyun, alışveriş) izin yanına yazılır.",
        "Kırmızı izler için \"Yerine ne yapmalıydı?\" diye sorulur.",
        "Canlandırma: İki gönüllü \"Oyunda biri senden şifreni istiyor\" durumunu canlandırır. Sınıf doğru davranışı söyler.",
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar. Gönüllüler kartları yerleştirir, sınıf her kararın nedenini söyler."
      ],
      online: "Öğretmen tahtada bir arama motoruna kendi adını ve soyadını yazar, sonuçları sınıfla birlikte inceler: Bu bilgiler ne zamandan beri orada? Kimler görebilir? Öğrencilerin adı aranmaz."
    },
    kagit: {
      title: "Kimlik kartı ve alan posterleri",
      goal: "Hayali dijital kimlik kartını doldur, grubunla bir alan için dijital vatandaşlık posteri hazırla.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Renkli kartlar (grup oluşturmak için)", "A3 kâğıt, boya kalemleri"],
      b: ["a", "b", "c"],
      steps: [
        "Herkes çalışma kâğıdındaki hayali dijital kimlik kartını doldurur.",
        "Yanındaki arkadaşı kartı kontrol eder: Kartta kişisel bilgi var mı?",
        "Renkli kartlarla 4 grup oluşur: eğitim, sosyal medya, oyun, alışveriş ve bankacılık.",
        "Her grup kendi alanı için 3 dijital vatandaşlık kuralı ve 1 ayak izi örneği içeren bir poster hazırlar.",
        "Gruplar posterlerini sunar. Gelen sorulara saygılı bir dille cevap verirler.",
        "Herkes çalışma kâğıdındaki ayak izi tablosunu ve son soruyu doldurur."
      ],
      sheet: [
        { h: "1. Hayali dijital kimlik kartım (gerçek bilgi yazma!)", type: "table", head: ["Bölüm", "Benim kartım"], rows: [["Kullanıcı adı", ""], ["Profil resmi yerine ne çizerim?", ""], ["Hakkımda (kişisel bilgi yok)", ""], ["Profilimi kimler görebilir?", ""]] },
        { h: "2. Bu ayak izi hangi alanda oluşur, ne etkisi olabilir?", type: "table", head: ["Durum", "Alan", "Olası etkisi"], rows: [["Tatil fotoğrafını ev adresiyle paylaşmak", "", ""], ["Oyunda kaba bir mesaj yazmak", "", ""], ["İnternette bir oyuncak aramak", "", ""]] },
        { h: "3. Bir sorun yaşarsam kime söylerim? Üç kişi ya da kurum yaz.", type: "lines", n: 2 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "Sınıflandırma panosu: Sosyal medya, alışveriş, bankacılık ve eğitim kartlarının altına uygun kural kartlarını yapıştır.",
      "Öğretmeninle \"Oyunda tanımadığın biri sana mesaj atıyor\" senaryosunu canlandır, doğru davranışı söyle.",
      "Güvenli ve güvensiz kullanıcı adı kartlarını iki gruba ayır."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Sınıfın için \"Güvenli İnternet Kılavuzu\" hazırla: her alan için bir kural ve nedenini yaz.",
      "Dijital kimlik ve güvenlik konusunda arkadaşlarına sorulacak 5 soruluk bir bilgi yarışması hazırla.",
      "\"Dijital ayak izim\" konulu kısa bir radyo programı metni yaz ve sınıfa oku."
    ] }
  },

  quiz: [
    { q: "Hangisi güvenli bir kullanıcı adıdır?", o: ["AyseYilmaz2015", "KitapKurdu42", "Ali_5B_okulum"], a: 1, b: "a", why: "KitapKurdu42 adını, yaşını ve okulunu söylemez.", hint: "Seni tanımayan biri bu addan neler öğrenebilir?" },
    { q: "İnternete yazdığın bir yorumu sildin. Hangisi doğrudur?", o: ["Kesinlikle yok olmuştur", "Biri ekran görüntüsü almış olabilir", "Sadece öğretmen görebilir"], a: 1, b: "b", hint: "Sen silmeden önce yorumunu başkaları da gördü.", why: "Silmeden önce biri ekran görüntüsü almış olabilir. İnternete yazılan kolay kolay yok olmaz." },
    { q: "İnternette bir oyuncak aradın. Sonra başka sitelerde hep onun reklamını görüyorsun. Neden?", o: ["Dijital ayak izin yüzünden", "Bilgisayar bozuk olduğu için", "Tesadüf olduğu için"], a: 0, b: "b", hint: "İnternette gezdiğin yerler arkanda bir şey bırakır.", why: "Aramaların dijital ayak izi bırakır. Siteler reklamları buna göre gösterir." },
    { q: "Oyunda biri senden şifreni istiyor. Ne yapmalısın?", o: ["Arkadaşsa veririm", "Vermem ve bir yetişkine söylerim", "Yarısını veririm"], a: 1, b: "c", hint: "Şifre kimseyle paylaşılmayan bir bilgidir.", why: "Şifre arkadaşla bile paylaşılmaz. Biri isterse bir yetişkine haber verilir." },
    { q: "\"İzin almadan arkadaşının fotoğrafını paylaşmamak\" hangi alandaki bir kuraldır?", o: ["Sosyal medya", "Alışveriş", "Bankacılık"], a: 0, b: "c", hint: "Fotoğraflar en çok nerede paylaşılır?", why: "Fotoğraflar sosyal medyada paylaşılır, bu da bir sosyal medya kuralıdır." }
  ],

  crossword: [
    { a: "Kimlik", c: "İnternetteki hesaplarımız ve bilgilerimiz: dijital ..." },
    { a: "Kullanıcı", c: "... adı: İnternette kendimizi tanıttığımız isim" },
    { a: "Vatandaş", c: "Teknolojiyi güvenli ve saygılı kullanan kişi: dijital ..." },
    { a: "Şifre", c: "Oyunda biri isterse bile kimseye vermediğimiz gizli kelime" },
    { a: "Gizlilik", c: "Profilimizi kimlerin görebileceğini seçtiğimiz ayarlar" },
    { a: "Saygı", c: "İnternette de başkalarına göstermemiz gereken davranış" },
    { a: "Rehberlik", c: "Sorun yaşarsak okulda başvurabileceğimiz servis" },
    { a: "Reklam", c: "Aradığımız ürün başka sitelerde bize bu şekilde geri döner" }
  ],

  assessment: {
    tool: "Frayer modeli, dereceleme ölçeği (poster) ve akran değerlendirme",
    items: [
      "Frayer modeli: \"Dijital ayak izi\" için tanım, özellikler, örnekler ve örnek olmayanlar yazılır. (b)",
      "Dijital kimliği tanımlar, güvenli bir kullanıcı adı oluşturur. (a)",
      "Bir ayak izinin hangi alanda oluştuğunu ve olası etkisini söyler. (b)",
      "Dijital vatandaşlık uygulamalarını kullanım alanlarına göre doğru gruplandırır. (c)",
      "Poster: Kurallar doğru ve alana uygun, görsel ve yazı anlaşılır. (c)",
      "Akran değerlendirme: Arkadaşının kartında kişisel bilgi olup olmadığını kontrol eder, saygılı geri bildirim verir."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Kumsaldaki ayak izi (2. slayt): \"İnternetteki izleri kim siler?\" Birkaç cevap alınır. Dersin konuları (3. slayt)." },
    { m: 15, h: "Dijital kimlik", d: "Dijital kimlik nedir, güvenli kullanıcı adı (4-6. slayt). Kısa etkinlik: hangi kullanıcı adı güvenli? Öğrenciler parmakla gösterir, sonra şık açılır (7. slayt)." },
    { m: 20, h: "Dijital ayak izi", d: "Ayak izi nedir, her alanda oluşur (8-10. slayt). Silinen yorum tahmini: cevap slaytını açmadan önce birkaç tahmin alın (11-12. slayt)." },
    { part: "2. ders" },
    { m: 12, h: "Dijital vatandaşlık", d: "Dört temel davranış, alanlara göre dijital vatandaşlık (13-15. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler (16. slayt). Bir sorun olursa ne yaparım (17. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 3 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 15, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve dijital kimlik kartı (laboratuvar), ayak izi yolu (tahta) ya da kimlik kartı ve alan posterleri (bilgisayarsız sınıf)." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. \"Yüz yüze söylemeyeceğim şeyi internete de yazmam\" cümlesiyle kapanış." }
  ],

  teacherNotes: [
    "Ayak izi yolu için 6 durum: 1) Tatil fotoğrafını ev adresiyle paylaşmak 2) Eğitim platformunda öğretmene teşekkür mesajı yazmak 3) Oyunda kaybedince kaba mesaj yazmak 4) Arkadaşının komik fotoğrafını izinsiz paylaşmak 5) Okuduğu bir kitap için güzel bir yorum yazmak 6) Ödev konusunu arama motorunda aramak.",
    "Dijital kimlik kartı hayalidir. Öğrencilerden gerçek hesap adlarını, şifrelerini ya da hangi uygulamaları kullandıklarını söylemeleri istenmemelidir.",
    "Ad-soyad arama örneğinde yalnızca öğretmenin kendi adı aranır. Öğrencilerin adları aranmaz, sonuçlarda istenmeyen içerik çıkma ihtimaline karşı aramayı dersten önce bir kez deneyin.",
    "Çoğu sosyal medya uygulamasının 13 yaş sınırı vardır. Bu derste sosyal medya kullanımı özendirilmez, yalnızca kurallar anlatılır.",
    "Bir öğrenci internette yaşadığı rahatsız edici bir durumu anlatırsa sınıfta ayrıntıya girmeyin, okulun rehberlik servisine yönlendirin."
  ]
});
