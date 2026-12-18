/* 5. Sınıf · Tema 1 · BTY.5.1.2 Bilişim teknolojilerinin birey ve toplum üzerindeki etkilerini özetleyebilme
   Süreç bileşenleri: a) olumlu ve olumsuz yönleri çözümler  b) fiziksel güvenlik önlemlerini sınıflandırır
   c) beden ve ruh sağlığı üzerindeki etkileri kendi cümleleriyle ifade eder
   Yıllık plana göre bu hafta BTY.5.1.1 c (bilişim teknolojilerini kullanım alanlarına göre gruplandırır) da işlenir:
   1. bölüm, eşleştirme, gruplamanın 1. turu ve ders notunun ilk başlığı. Bunlar BTY.5.1.1'e ait olduğu için b etiketi taşımaz.
   Yapı 1. haftadaki gibi: görsel slaytlar, eşleştirme ve tıklanabilir sorular, A4 ders notu, üç ortam için etkinlik.
   Laboratuvarda sitede kart gruplama (assets/grupla.js), altında gerçek bilgisayar adımları. Slayt görselleri: content/img/5-1-2-etkiler-dijital-saglik/ */
BD.lesson({
  id: "5-1-2-etkiler-dijital-saglik",
  grade: "5", theme: 1, week: 2,
  title: "Bilişim Teknolojilerinin Etkileri ve Dijital Sağlık",
  outcome: "BTY.5.1.2",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Uzun süre tablet ya da bilgisayar kullandıktan sonra hiç gözlerin yandı mı, boynun ağrıdı mı? Teknoloji çok işe yarar ama doğru kullanmazsak bedenimizi yorar. Bugün teknolojiyi nerelerde kullandığımızı ve onunla nasıl sağlıklı arkadaş olacağımızı öğreneceğiz.",

  // Slaytlar 1600×900 görsel; eşleştirme ve 4 soru sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 2. HAFTA. Bilişim Teknolojilerinin Etkileri ve Dijital Sağlık. Kullanım alanları · Olumlu ve olumsuz yönler · Güvenlik · Dijital sağlık." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Can bütün gün tablette oyun oynadı. Akşam ne oldu? Gözleri yandı. Boynu ağrıdı. Gece uyuyamadı. Oyun bitince sinirlendi. Sence neden? Teknoloji mi suçlu, yoksa kullanma biçimi mi? Bugün bunu konuşacağız." },
    { img: "03-konular.png", alt: "BU DERSTE. Neler öğreneceğiz? 1. Kullanım alanları. Bilişim teknolojilerini nerelerde kullanıyoruz? 2. İki yüzü. Olumlu ve olumsuz yönler. 3. Fiziksel güvenlik. Cihazlara göre güvenlik önlemleri. 4. Dijital sağlık. Bedenim, zihnim ve duygularım." },
    { img: "04-b1.png", alt: "1. Kullanım alanları. Eğitim · Sağlık · İletişim · Ulaşım · Eğlence · Alışveriş." },
    { img: "05-alanlar.png", alt: "KULLANIM ALANLARI. Bilişim teknolojilerini nerelerde kullanıyoruz? Eğitim. Örnek: Etkileşimli tahta, eğitim platformu, e-kitap. Sağlık. Örnek: Hastane randevusu, nabız ölçen saat, röntgen. İletişim. Örnek: Mesaj, görüntülü konuşma, e-posta. Ulaşım. Örnek: Yol haritası, otobüs kartı, durak ekranı. Eğlence. Örnek: Müzik, film, oyun. Alışveriş ve bankacılık. Örnek: İnternetten alışveriş, bankamatik." },
    {eslestir: {ust: "ALANLARI EŞLEŞTİRELİM",text: "Her teknolojiyi en çok **kullanıldığı alanla** eşleştir.",pairs: [["Etkileşimli tahta","Eğitim"],["Akıllı saat","Sağlık"],["Yol haritası","Ulaşım"],["Görüntülü konuşma","İletişim"],["Müzik uygulaması","Eğlence"]]},h: "Teknoloji ve kullanım alanı"},
    { img: "06-b2.png", alt: "2. İki yüzü. Olumlu ve olumsuz yönler." },
    { img: "07-madalyon.png", alt: "OLUMLU VE OLUMSUZ YÖNLER. Madalyonun iki yüzü. Olumlu yönler. Hızlı iletişim kurarız. Bilgiye kolayca ulaşırız. Uzaktaki akrabamızla görüntülü konuşuruz. Ödev yapmak ve öğrenmek kolaylaşır. Olumsuz yönler. Ekran başında çok vakit geçiririz. Dijital bağımlılık olabilir. Kişisel bilgilerimiz yayılabilir. Yüz yüze görüşmeler azalabilir. Teknoloji tek başına iyi ya da kötü değildir. Önemli olan nasıl kullandığımızdır.", b: "a" },
    { img: "08-iki-etki.png", alt: "OLUMLU VE OLUMSUZ YÖNLER. Aynı teknoloji, iki farklı etki. Teknoloji. Olumlu. Olumsuz. Telefon. Ailemi hemen ararım. Yolda bakarsam kaza yapabilirim. Tablet. Ders videosu izlerim. Saatlerce oyunda kalabilirim. Sosyal medya. Haberleşmeyi kolaylaştırır. Kişisel bilgiler yayılabilir. Bulut bilişim. Dosyam kaybolmaz. İnternet yoksa açamam.", b: "a" },
    { img: "09-olumlu-mu.png", alt: "KISA ETKİNLİK. Olumlu mu, olumsuz mu? Başparmağını yukarı ya da aşağı göster. Nedenini söyle. A. Babaanneyle görüntülü konuşmak. B. Gece geç saate kadar oyun oynamak. C. İnternette ödev araştırmak. D. Yolda yürürken ekrana bakmak.", b: "a" },
    { img: "10-b3.png", alt: "3. Fiziksel güvenlik. Hangi cihazda nelere dikkat ederiz?" },
    { img: "11-guvenlik.png", alt: "FİZİKSEL GÜVENLİK. Hangi cihazda ne yapmalıyız? Bilgisayar. Yanına içecek koyma. Havalandırma deliklerini kapatma. Telefon ve tablet. Şarj olurken yastık altına koyma. Yolda yürürken ekrana bakma. Kulaklık. Sesi yarıdan fazla açma. Uzun kullandıysan kulaklarını dinlendir. Priz ve kablolar. Islak elle dokunma. Fişi kablosundan çekme. Bir cihaz ısınırsa, kokarsa ya da kablosu hasarlıysa kullanma, bir büyüğüne söyle.", b: "b" },
    { img: "12-hangisi.png", alt: "KISA ETKİNLİK. Hangisi güvenli bir davranış? Elini kaldır, nedenini söyle. İpucu: tek doğru cevap var! A. Şarjdaki telefonu yastık altına koymak. B. Fişi kablosundan çekmek. C. Klavyenin yanına su bardağı koymak. D. Kulaklık sesini yarıda tutmak.", b: "b" },
    { img: "13-b4.png", alt: "4. Dijital sağlık. Bedenim · Zihnim · Duygularım." },
    { img: "14-uc-boyut.png", alt: "DİJİTAL SAĞLIK. Dijital sağlığın üç boyutu. Bedenim. Uzun süre ekrana bakmak gözü yorar. Eğilerek oturmak boynu ve beli ağrıtır. Ne yaparım? Dik otur, mola ver. Zihnim. Bildirimler dikkatimizi dağıtır. Gece ekrana bakmak uykuyu kaçırır. Ne yaparım? Ekransız mola ver. Duygularım. İnternette kırıcı sözler bizi üzebilir. Oyun bitince sinirlenmek bir uyarıdır. Ne yaparım? Nazik ol, üzülürsen bir büyüğüne söyle.", b: "c" },
    { img: "15-ergonomi.png", alt: "DİJİTAL SAĞLIK. Ergonomi: Doğru oturuş. Ergonomi, araçların vücudumuza uygun olması ve onları doğru kullanmamızdır. Sırtın sandalyeye yaslı, ayakların yere bassın. Ekran göz hizanda ya da biraz altında olsun. Ekranla arana bir kol boyu mesafe koy. Klavyede bileklerin düz dursun.", b: "c" },
    { img: "16-tahmin.png", alt: "TAHMİN ET. Ekrana bakarken gözümüz ne yapar? Normalde gözlerimizi dakikada 15-20 kez kırparız. Sence dikkatle ekrana bakarken ne olur? Daha çok mu kırparız, daha az mı?", b: "c" },
    { img: "17-cevap.png", alt: "CEVAP. Daha az kırparız, gözümüz kurur! Gözlerini korumak için bu kuralı hatırla: 20. Her 20 dakikada. 20. 20 saniye. →. Uzağa bak.", b: "c" },
    { img: "18-uyku.png", alt: "DİJİTAL SAĞLIK. Ne zaman ekranı bırakmalıyım? Yatmadan önce. Ekranın ışığı beynine ”Daha gündüz!” der, uykun kaçar. Ne yaparım? Yatmadan 1 saat önce ekranı kapat, kitap oku. Bırakamıyorsam. Bırakmak istediğin hâlde bırakamamak dijital bağımlılık işaretidir. Ne yaparım? Süre koy, ailenle konuş.", b: "c" },
    { img: "19-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Sağlık","Ulaşım","Eğitim","Bankacılık"],ok: 2,why: "Etkileşimli tahta okulda ders işlemek için kullanılır. Bu yüzden eğitim alanındadır."},h: "Etkileşimli tahta en çok hangi alanda kullanılır?"},
    {soru: {ust: "SORU 2 / 4",opts: ["Akrabayla görüntülü konuşmak","Bilgiye hızlı ulaşmak","İnternette ödev araştırmak","Gece geç saate kadar oyun oynamak"],ok: 3,why: "Gece geç saate kadar oyun oynamak uykumuzu kaçırır ve sağlığımıza zarar verir. Diğerleri olumlu yönlerdir."},h: "Hangisi bilişim teknolojilerinin olumsuz bir etkisidir?",b: "a"},
    {soru: {ust: "SORU 3 / 4",opts: ["Yastığın altına","Düz ve açık bir yere","Battaniyenin içine","Cebimize"],ok: 1,why: "Şarj olan telefon ısınır. Üstü kapalı kalırsa çok ısınabilir, bu yüzden açık bir yere koyarız."},h: "Telefon şarj olurken onu nereye koymalıyız?",b: "b"},
    {soru: {ust: "SORU 4 / 4",opts: ["Her 20 dakikada bir, 20 saniye uzağa bakarız.","Ekrana daha çok yaklaşırız.","Ekranın ışığını sonuna kadar açarız.","Gözlerimizi ovuştururuz."],ok: 0,why: "20-20 kuralı gözlerimizi dinlendirir. Ekrana yaklaşmak gözü daha çok yorar."},h: "Ekrana uzun süre baktıysak gözümüzü dinlendirmek için ne yaparız?",b: "c"},
    { img: "20-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Bilişim teknolojilerini kullanım alanlarına göre gruplandırabilirim. Bir teknolojinin olumlu ve olumsuz yönlerini söyleyebilirim. Güvenlik önlemlerini cihazlara göre ayırabilirim. Ekranın bedenime, zihnime ve duygularıma etkisini anlatabilirim.", end: true }
    // DESTE-BITIR
  ],

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Kullanım alanları: Her teknolojiyi en çok kullanıldığı alana yerleştir.", ipucu: "Teknolojiyi kim, nerede kullanıyor? Okulda mı, hastanede mi, yolda mı, yoksa eğlenirken mi?",
      gruplar: ["Eğitim", "Sağlık", "Ulaşım", "Eğlence"],
      kartlar: [
        ["Etkileşimli tahta", 0, "Etkileşimli tahta sınıfta ders işlemek için kullanılır."],
        ["Eğitim platformundaki ödev", 0, "Ödev öğrenmekle ilgili."],
        ["Hastane randevu uygulaması", 1, "Randevu doktora gitmek için alınır."],
        ["Nabız ölçen akıllı saat", 1, "Nabız sağlıkla ilgili bir ölçüm."],
        ["Yol tarifi veren harita", 2, "Harita bir yerden bir yere gitmemize yardım eder."],
        ["Otobüs kartı", 2, "Otobüs kartı yolculukta kullanılır."],
        ["Müzik uygulaması", 3, "Müzik dinlemek eğlenmek içindir."],
        ["Film izlenen televizyon", 3, "Film izlemek eğlence alanına girer."]
      ] },
    { baslik: "İki yüzü: Her durum olumlu mu, olumsuz mu?", ipucu: "Kendine sor: Bu durum bana ya da başkasına iyi mi geliyor, yoksa zarar mı veriyor?",
      gruplar: ["Olumlu", "Olumsuz"],
      kartlar: [
        ["Babaanneyle görüntülü konuşmak", 0, "Uzaktaki biriyle görüşmek bizi mutlu eder."],
        ["İnternette ödev araştırmak", 0, "Bilgiye kolayca ulaşmak teknolojinin olumlu yönüdür."],
        ["Bulutta saklanan dosyanın kaybolmaması", 0, "Bilgisayar bozulsa da dosyan güvende."],
        ["Uzaktaki arkadaşa hemen mesaj atmak", 0, "Hızlı iletişim olumlu bir yöndür."],
        ["Gece geç saate kadar oyun oynamak", 1, "Uykusuz kalmak sağlığa zarar verir."],
        ["Yolda yürürken ekrana bakmak", 1, "Ekrana bakarken önünü göremezsin, kaza olabilir."],
        ["Adresini internette paylaşmak", 1, "Kişisel bilgiler yayılınca güvenliğin tehlikeye girer."],
        ["Arkadaşlarla oyun yerine hep ekran", 1, "Yüz yüze görüşmelerin azalması olumsuz bir yöndür."]
      ] },
    { baslik: "Fiziksel güvenlik: Bu önlem hangi cihaz için?", ipucu: "Önlemde geçen şeye bak: içecek, şarj, ses, ıslak el... Hangi cihazla ilgili?",
      gruplar: ["Bilgisayar", "Telefon ve tablet", "Kulaklık", "Priz ve kablolar"],
      kartlar: [
        ["Klavyenin yanına içecek koyma", 0, "Klavye bilgisayarın parçasıdır."],
        ["Havalandırma deliklerini kapatma", 0, "Kasanın ve dizüstünün ısısını atan delikler."],
        ["Şarj olurken yastık altına koyma", 1, "Şarj olan telefon ısınır."],
        ["Yolda yürürken ekrana bakma", 1, "Yolda bakılan ekran telefonun ya da tabletin ekranıdır."],
        ["Sesi yarıdan fazla açma", 2, "Yüksek ses kulağa zarar verir."],
        ["Uzun kullandıysan kulaklarını dinlendir", 2, "Kulaklarını dinlendirmen gereken cihaz hangisi?"],
        ["Islak elle dokunma", 3, "Su ve elektrik bir araya gelmemeli."],
        ["Fişi kablosundan çekme", 3, "Fiş prizden tutularak çıkarılır."]
      ] }
  ] },

  notebook: [
    { t: "Bilişim teknolojilerini <mark>eğitim, sağlık, iletişim, ulaşım, eğlence, alışveriş ve bankacılık</mark> gibi alanlarda kullanırız." },
    { t: "Bilişim teknolojilerinin <mark>olumlu</mark> (hızlı iletişim, bilgiye ulaşma) ve <mark>olumsuz</mark> (bağımlılık, gizlilik sorunları, aşırı ekran süresi) yönleri vardır.", b: "a" },
    { t: "<mark>Fiziksel güvenlik</mark> cihaza göre değişir: Bilgisayarın yanına içecek koyma, kulaklığın sesini çok açma, prize ıslak elle dokunma.", b: "b" },
    { t: "<mark>Dijital sağlık</mark> üç boyutludur: bedenim, zihnim, duygularım. <mark>Ergonomi</mark>: Dik otur, ekranı göz hizasına ve bir kol boyu uzağa koy.", b: "c" },
    { t: "Gözlerim için <mark>20-20 kuralı</mark>: Her 20 dakikada bir, 20 saniye uzağa bakarım. Yatmadan 1 saat önce ekranı kapatırım.", b: "c" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Bilişim teknolojilerinin kullanım alanları" },
    { tablo: { bas: ["Alan", "Örnekler"], satir: [
      ["Eğitim", "Etkileşimli tahta, eğitim platformu, e-kitap"],
      ["Sağlık", "Hastane randevusu, nabız ölçen saat, röntgen"],
      ["İletişim", "Mesaj, görüntülü konuşma, e-posta"],
      ["Ulaşım", "Yol haritası, otobüs kartı, durak ekranı"],
      ["Eğlence", "Müzik, film, oyun"],
      ["Alışveriş ve bankacılık", "İnternetten alışveriş, bankamatik"]
    ] } },
    { h: "Olumlu ve olumsuz yönler" },
    { cols: [
      ["<b>Olumlu yönler</b>", "Hızlı iletişim kurarız.", "Bilgiye kolayca ulaşırız.", "Uzaktaki akrabamızla görüntülü konuşuruz.", "Ödev yapmak ve öğrenmek kolaylaşır."],
      ["<b>Olumsuz yönler</b>", "Ekran başında çok vakit geçiririz.", "Dijital bağımlılık olabilir.", "Kişisel bilgilerimiz yayılabilir.", "Yüz yüze görüşmeler azalabilir."]
    ] },
    { p: "Teknoloji tek başına iyi ya da kötü değildir. Önemli olan <b>nasıl kullandığımızdır.</b>" },
    { h: "Fiziksel güvenlik önlemleri" },
    { dl: [
      ["Bilgisayar", "Yanına içecek koyma. Havalandırma deliklerini kapatma."],
      ["Telefon ve tablet", "Şarj olurken yastık altına koyma. Yolda yürürken ekrana bakma."],
      ["Kulaklık", "Sesi yarıdan fazla açma. Uzun kullandıysan kulaklarını dinlendir."],
      ["Priz ve kablolar", "Islak elle dokunma. Fişi kablosundan çekme."]
    ] },
    { h: "Dijital sağlık" },
    { dl: [
      ["Bedenim", "Uzun süre ekrana bakmak gözü yorar, eğilerek oturmak boynu ve beli ağrıtır."],
      ["Zihnim", "Bildirimler dikkati dağıtır, gece ekrana bakmak uykuyu kaçırır."],
      ["Duygularım", "İnternette kırıcı sözler üzer. Üzülürsem bir büyüğüme söylerim."],
      ["Ergonomi", "Araçların vücudumuza uygun olması ve doğru kullanılmasıdır."],
      ["Dijital bağımlılık", "Teknolojiyi bırakmak istediğimiz hâlde bırakamamaktır."]
    ] },
    { ul: ["Sırtım yaslı, ayaklarım yerde otururum.", "Ekran göz hizamda ve bir kol boyu uzakta olur.", "Her 20 dakikada bir, 20 saniye uzağa bakarım.", "Yatmadan 1 saat önce ekranı kapatırım."] }
  ],

  // Oyun bölümü şu an kapalı (app.js EK_BOLUM); açılırsa balon oyunu çıkar.
  sort: {
    title: "Bu önlem hangi cihaz için?",
    intro: "Her güvenlik önlemini ait olduğu cihazın altına yerleştir.",
    oyun: "balon",
    b: "b",
    cats: ["Bilgisayar", "Telefon ve tablet", "Kulaklık", "Priz ve kablolar"],
    items: [
      { t: "Klavyenin yanına içecek koyma", c: 0 }, { t: "Kasanın havalandırma deliklerini kapatma", c: 0 },
      { t: "Şarj olurken yastık altına koyma", c: 1 }, { t: "Yolda yürürken ekrana bakma", c: 1 },
      { t: "Sesi yarıdan fazla açma", c: 2 }, { t: "Uzun kullandıysan kulaklarını dinlendir", c: 2 },
      { t: "Islak elle dokunma", c: 3 }, { t: "Fişi kablosundan çekme", c: 3 }, { t: "Geçilen yola kablo bırakma", c: 3 }
    ]
  },

  activities: {
    lab: {
      title: "Grupla ve dijital sağlık afişim",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra bilgisayarda kendi dijital sağlık afişini hazırla.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      b: ["a", "b", "c"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: kullanım alanları, olumlu ve olumsuz yönler, güvenlik önlemleri.",
        "Oturuşunu kontrol et: Sırtın yaslı mı, ayakların yerde mi, ekran bir kol boyu uzakta mı? Yanındaki arkadaşınla birbirinize bakın.",
        { t: "Bir yazı programı aç.", pardus: "Uygulamalar menüsünden Ofis → LibreOffice Writer'ı aç.", windows: "Başlat menüsünden Word'ü ya da LibreOffice Writer'ı aç." },
        "İlk satıra \"Dijital Sağlık Kurallarım\" yaz. Altına üç başlık aç: Bedenim, Zihnim, Duygularım. Her başlığa kendi cümlelerinle bir kural yaz.",
        "Bir cihaz seç ve onun için bir fiziksel güvenlik kuralı ekle.",
        { t: "Dosyanı Belgeler klasörüne 5A_Ayse_DijitalSaglik gibi kendi sınıfın ve adınla kaydet.", pardus: "Dosya → Farklı Kaydet'e bas, Belgeler klasörünü seç, adı yazıp Kaydet'e bas.", windows: "Dosya → Farklı Kaydet'e bas, Belgeler klasörünü seç, adı yazıp Kaydet'e bas." },
        "20 saniye göz molası ver: Pencereden ya da sınıfın öbür ucuna bak. Sonra arkadaşının bir kuralını defterine yaz."
      ]
    },
    tahta: {
      title: "Tahtada grupla, hata dedektifi",
      goal: "Kart gruplamayı tahtada sınıfça yap, sonra hatalı oturuşu bul ve düzelt.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Bir masa ve sandalye (canlandırma için)"],
      b: ["a", "b", "c"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar.",
        "Her kart için sıra grupları 20 saniye konuşur, sonra parmakla grubu gösterir. Çoğunluğun seçtiği grubu bir gönüllü tahtada yerleştirir. Yanlışsa sitenin ipucu sesli okunur.",
        "İkinci turdan sonra sorulur: Olumsuz bir durumu olumluya çevirmek için ne yapabiliriz?",
        "Hata dedektifi: Bir gönüllü masada kambur, ekrana çok yakın ve bacak bacak üstüne oturur. Sınıf en az 3 hata bulur.",
        "Başka bir gönüllü doğru oturuşu gösterir. Sınıf \"Ergonomi: Doğru oturuş\" slaytındaki 4 maddeyle karşılaştırır.",
        "Sınıfça 20-20 kuralı denenir: Herkes 20 saniye boyunca pencereden uzağa bakar."
      ]
    },
    kagit: {
      title: "Grupla ve sağlık sözüm",
      goal: "Çalışma kâğıdında teknolojileri alanlarına, durumları olumlu ve olumsuza, önlemleri cihazlara ayır. Kendine bir dijital sağlık sözü yaz.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem"],
      b: ["a", "b", "c"],
      steps: [
        "Sınıf 4 gruba ayrılır. Her grup bir teknoloji alır: telefon, tablet, sosyal medya, bulut. Gruplar 5 dakikada olumlu ve olumsuz yönleri listeler.",
        "Sözcüler listelerini okur, öğretmen tahtayı ikiye bölüp yazar: Olumlu ve Olumsuz.",
        "Herkes çalışma kâğıdının 1. ve 2. görevini tek başına yapar.",
        "Sıra arkadaşınla kâğıtlarınızı karşılaştırın, farklı yazdıklarınızı konuşun.",
        "3. görevde kendine bir dijital sağlık sözü yaz ve defterinin kapağının içine de geçir."
      ],
      sheet: [
        { h: "1. Her teknolojinin kullanım alanını yaz: eğitim, sağlık, iletişim, ulaşım, eğlence.", type: "table", head: ["Teknoloji", "Kullanım alanı"], rows: [["Etkileşimli tahta", ""], ["Nabız ölçen saat", ""], ["Yol haritası", ""], ["Görüntülü konuşma", ""], ["Müzik uygulaması", ""]] },
        { h: "2. Bu önlem hangi cihaz için?", type: "table", head: ["Önlem", "Cihaz"], rows: [["Sesi yarıdan fazla açma.", ""], ["Şarj olurken yastık altına koyma.", ""], ["Yanına içecek koyma.", ""], ["Islak elle dokunma.", ""]] },
        { h: "3. Kendime dijital sağlık sözüm:", type: "lines", n: 2 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "Olumlu ve olumsuz yön kartlarını gülen yüz ve üzgün yüz çizilmiş iki kutuya ayır.",
      "Ergonomi slaytındaki 4 maddeyi birer küçük resimle çiz.",
      "Sadece telefon için bir olumlu ve bir olumsuz yön yaz."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Bilişim teknolojilerinin beden ve ruh sağlığına etkilerini anlatan kısa bir rapor yaz. Raporda olumlu ve olumsuz yönlere yer ver.",
      "Bir teknoloji seç ve kaç farklı alanda kullanıldığını bul. Örnek: Telefon hem iletişimde hem eğlencede kullanılır.",
      "Sınıf için \"Göz molası zamanı!\" hatırlatma afişi tasarla."
    ] }
  },

  quiz: [
    { q: "Etkileşimli tahta en çok hangi alanda kullanılır?", o: ["Sağlık", "Eğitim", "Ulaşım"], a: 1, hint: "Etkileşimli tahtayı nerede görüyorsun?", why: "Etkileşimli tahta sınıfta ders işlemek için kullanılır." },
    { q: "Aşağıdakilerden hangisi bilişim teknolojilerinin olumsuz yönüdür?", o: ["Akrabayla görüntülü konuşmak", "Bilgiye hızlı ulaşmak", "Saatlerce oyun oynayıp uykusuz kalmak"], a: 2, b: "a", hint: "Sağlığımıza zarar veren seçeneği bul.", why: "Uykusuz kalmak sağlığa zarar verir. Diğer ikisi teknolojinin olumlu yönleridir." },
    { q: "Telefon şarj olurken ne yapmalıyız?", o: ["Yastığın altına koymalıyız", "Düz ve açık bir yere koymalıyız", "Üstünü örtmeliyiz"], a: 1, b: "b", why: "Şarj olan telefon ısınır. Üstü kapalı kalırsa çok ısınabilir.", hint: "Şarj olurken telefonun hava alması gerekir." },
    { q: "Hangisi ergonomik oturuştur?", o: ["Ekrana yaklaşıp eğilmek", "Sırtı yaslı, ayaklar yerde", "Yatakta uzanmak"], a: 1, b: "c", hint: "Boynunu ve belini yormayan oturuşu düşün.", why: "Sırtı yaslayıp ayakları yere basmak boynu ve beli yormaz." },
    { q: "Yatmadan hemen önce ekrana bakmak neye yol açabilir?", o: ["Uykunun kaçmasına", "Gözlerin dinlenmesine", "Boyun ağrısının geçmesine"], a: 0, b: "c", hint: "Ekranın ışığı beyne \"daha gündüz\" der.", why: "Ekranın ışığı uykuyu geciktirir, bu yüzden uykumuz kaçabilir." }
  ],

  crossword: [
    { a: "Ergonomi", c: "Araçların vücudumuza uygun olması ve doğru kullanılması" },
    { a: "Bağımlılık", c: "Teknolojiyi bırakmak isteyip bırakamamak: dijital ..." },
    { a: "Ekran", c: "... süresi: Ekran başında geçirdiğimiz zaman" },
    { a: "Uyku", c: "Yatmadan önce ekrana bakmak bunu kaçırır" },
    { a: "Kulaklık", c: "Sesini yarıdan fazla açmamamız gereken cihaz" },
    { a: "Mola", c: "Gözlerimizi dinlendirmek için 20 dakikada bir verdiğimiz şey" },
    { a: "Eğitim", c: "Etkileşimli tahtanın kullanıldığı alan" },
    { a: "Sağlık", c: "Nabız ölçen saatin kullanıldığı alan" }
  ],

  assessment: {
    tool: "Öz değerlendirme formu (Evet / Kısmen / Henüz değil)",
    items: [
      "Bilişim teknolojilerini kullanım alanlarına göre gruplandırabilirim. (BTY.5.1.1 c)",
      "Bir teknolojinin olumlu ve olumsuz yönlerini söyleyebilirim. (a)",
      "Güvenlik önlemlerini cihazlara göre ayırabilirim. (b)",
      "Uzun ekran kullanımının gözüme, belime ve uykuma etkisini kendi cümlelerimle anlatabilirim. (c)",
      "Ergonomik oturuşu gösterebilirim ve kendime bir dijital sağlık sözü belirledim. (c)",
      "Öğrenci formun sonunda bir güçlü yönünü ve geliştirmek istediği bir yönünü yazar. Sunum sonundaki 4 soru da kullanılabilir."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Can'ın günü (2. slayt): \"Teknoloji mi suçlu, kullanma biçimi mi?\" Birkaç cevap alınır. Dersin konuları (3. slayt)." },
    { m: 10, h: "Kullanım alanları", d: "Altı alan ve örnekleri (4-5. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler, sınıf kontrol eder (6. slayt)." },
    { m: 12, h: "Olumlu ve olumsuz yönler", d: "Madalyonun iki yüzü, aynı teknolojinin iki etkisi (7-9. slayt). \"Olumlu mu, olumsuz mu?\" kısa etkinliği: öğrenciler başparmakla gösterir (10. slayt)." },
    { m: 13, h: "Fiziksel güvenlik", d: "Cihazlara göre önlemler (11-12. slayt). \"Hangisi güvenli?\" kısa etkinliği (13. slayt): doğru cevap D." },
    { part: "2. ders" },
    { m: 12, h: "Dijital sağlık", d: "Üç boyut, ergonomi, göz kırpma tahmini ve 20-20 kuralı, uyku ve bağımlılık (14-19. slayt). Ergonomi slaytında herkes oturuşunu düzeltir." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 15, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve dijital sağlık afişi (laboratuvar), tahtada gruplama ve hata dedektifi (tahta) ya da çalışma kâğıdı (bilgisayarsız sınıf)." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Yıllık plana göre bu hafta BTY.5.1.1'in c bileşeni (kullanım alanlarına göre gruplandırma) da işlenir. 1. bölüm, eşleştirme ve gruplamanın ilk turu buna ayrılmıştır.",
    "Öğrencilere günde kaç saat ekran kullandıkları sorulmamalıdır. Ekran süresiyle ilgili her çalışma isteğe bağlı ve kişiseldir, toplanmaz ve sınıfta okunmaz.",
    "Duygular boyutunda siber zorbalık yalnızca kavram ve başa çıkma yolu (cevap verme, bir yetişkine söyle) düzeyinde ele alınır. Bir öğrenci yaşadığı bir durumu anlatırsa sınıfta ayrıntıya girmeyin, okulun rehberlik servisine yönlendirin.",
    "Hata dedektifi canlandırmasında gönüllü öğrenci seçin. Öğrenciler birbirinin gerçek oturuşu yüzünden eleştirilmemelidir, \"hata\" canlandırılan karaktere aittir.",
    "\"20 dakikada bir, 20 saniye uzağa bak\" kuralını ders boyunca uygulayabilirsiniz: Laboratuvarda 20. dakikada herkes birlikte göz molası verebilir."
  ]
});
