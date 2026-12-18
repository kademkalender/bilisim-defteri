/* 6. Sınıf · Tema 3 · BTY.6.3.2 İletişim teknolojilerini sınıflandırabilme (haftada ayrıca BTY.6.3.3)
   Süreç bileşenleri: a) farklı ve eş zamanlı iletişim sürecinde kullanılan bileşenleri belirler
   b) iletişim araçlarını türlerine göre ilişkilendirir  c) iletişim süreci açısından kullanılan araçları gruplandırır
   YARIM DERS (yakinda: true): şimdilik öğrenci için Sunum, Deftere yaz ve Etkinlik (Gmail simülasyonu). Mini test,
   bulmaca ve öğretmen ders planı sonra eklenecek; eklenince yakinda alanı silinir. Slaytlar 11. hafta sunumunun görselleri. */
BD.lesson({
  id: "6-3-2-iletisim-eposta",
  grade: "6", theme: 3, week: 11,
  title: "İletişim Teknolojileri ve E-posta",
  outcome: "BTY.6.3.2",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true, // oyun, bulmaca ve çalışma kâğıdı yok; Ders planı var (flow)
  testYok: true, // bilinçli: Mini test olmayacak, "Yakında" kartı da çıkmaz
  // Etkinlik (BTY.6.3.3 b): Gmail simülasyonu, assets/gmail.js. Rehber adım adım yol gösterir: öğretmene Cc'li ve ekli ilk e-posta.
  // Adresler uydurmadır; simülasyon hiçbir yere bağlanmaz. Mini test yok (testYok).
  gmail: { ben: "bilisim.ogrencisi@gmail.com", ogretmen: "bilisim.ogretmenim@ornekposta.com", arkadas: "sinif.arkadasim@ornekposta.com", dosyalar: ["iletisim-odevi.pdf", "sinif-fotografi.jpg", "notlarim.txt"] },
  activities: {
    lab: {
      title: "İlk e-postamı gönderiyorum", kod: "BTY.6.3.3", b: ["b"],
      goal: "Simülasyonda ilk e-postanı gönderdin. Şimdi gerçek Gmail sayfasına bak; giriş yapma.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar", "İnternet bağlantısı (yalnızca gerçek sayfaya bakmak için)"],
      steps: [
        { t: "Gerçek Gmail sayfasını aç.", pardus: "Uygulamalar menüsünden Firefox'u aç, adres çubuğuna gmail.com yaz ve Enter'a bas.", windows: "Başlat menüsünden Chrome ya da Edge'i aç, adres çubuğuna gmail.com yaz ve Enter'a bas." },
        "Oturum açma sayfasını incele: E-posta adresi nereye yazılıyor? Şifre hangi ekranda soruluyor?",
        "Okulda giriş yapma, şifre yazma. Gerçek hesabını evde velinle birlikte kullanırsın.",
        "Simülasyondaki sayfayla karşılaştır: Gmail logosu ve adres çubuğundaki adres aynı mı?"
      ]
    },
    tahta: {
      title: "İlk e-postayı tahtada birlikte gönderiyoruz", kod: "BTY.6.3.3", b: ["b"],
      goal: "Gmail simülasyonunu tahtada sınıfça yap: rehberin her adımını bir gönüllü yapar.",
      needs: ["Etkileşimli tahta ya da projeksiyon"],
      steps: [
        "Öğretmen Etkinlik bölümündeki Gmail simülasyonunu tahtada açar.",
        "Her adımda sınıf balondaki yönergeyi yüksek sesle okur, bir gönüllü tahtada yapar.",
        "Cc adımında sorulur: Cc'deki kişi e-postayı görür mü? Cevap verebilir mi?",
        "Konu ve ileti sınıfça önerilir, gönüllü yazar.",
        "Cevap gelince sınıfça okunur. Serbest dene'de konusuz bir e-posta gönderilir: Gmail ne sordu?"
      ]
    },
    kagit: {
      title: "E-posta formunu dolduruyorum", kod: "BTY.6.3.3", b: ["b"],
      goal: "Kâğıttaki boş e-posta formunu eksiksiz doldur.",
      needs: ["Yazdırılmış çalışma kâğıdı"],
      steps: [
        "Kime kutusuna öğretmeninin adresini yaz.",
        "Cc kutusuna arkadaşının adresini yaz.",
        "Konu kutusuna kısa bir başlık, ileti kısmına iki üç cümle yaz.",
        "Ek kısmına göndereceğin dosyanın adını yaz.",
        "Formunu sıra arkadaşınla değiştirin, eksik bölüm var mı birbirinize bakın."
      ]
    }
  },
  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Başka şehirdeki arkadaşına nasıl ulaşırsın?\" sorusu (2. slayt). Cevaplar eş zamanlı ve farklı zamanlı diye ayrılmadan tahtaya yazılır. Hedefler (3. slayt)." },
    { m: 15, h: "İletişim süreci", d: "Altı bileşen: gönderen, mesaj, kanal, alıcı, geri bildirim, gürültü (4-5. slayt). Elif'in mesajı: sıra grupları bileşenleri eşleştirir, bir gönüllü tahtada sürükler (6. slayt)." },
    { m: 20, h: "İletişim araçları", d: "Gelişimi, türleri (yazılı, sesli, görsel, sesli ve görüntülü; bireysel ve kitlesel) ve kullanım zamanı: eş zamanlı, farklı zamanlı (7-10. slayt). Derse başta yazılan araçlar sınıfça gruplandırılır." },
    { part: "2. ders" },
    { m: 12, h: "İletişim yazılımları", d: "E-posta adresinin bölümleri, kullanıcı adı seçme, hesap açma adımları, e-postanın bölümleri, forum, anlık mesajlaşma ve dikkat edilecekler (11-18. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 3 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 15, h: "Etkinlik", d: "Gmail simülasyonu: rehber adım adım yol gösterir, öğrenci öğretmene Cc'li ve ekli ilk e-postasını gönderir, cevabı okur. Tahtalı sınıfta gönüllülerle sınıfça, bilgisayarsız sınıfta boş e-posta formuyla." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],
  assessment: {
    tool: "Kontrol listesi ve öz değerlendirme",
    items: [
      "Bir iletişim örneğinde gönderen, mesaj, kanal, alıcı, geri bildirim ve gürültüyü gösterir. (a)",
      "İletişim araçlarını yazılı, sesli, görsel, sesli ve görüntülü diye türlerine ayırır. (b)",
      "İletişim araçlarını eş zamanlı ve farklı zamanlı diye gruplandırır. (c)",
      "Kime, Cc, Konu, ileti ve ek bölümlerini doğru kullanarak e-posta gönderir. (BTY.6.3.3 b)"
    ]
  },
  teacherNotes: [
    "Etkinlik bir simülasyondur: öğrenci gerçek hesap açmaz, yazdıkları hiçbir yere gönderilmez. Okulda öğrencilerden gerçek e-posta şifresi istenmemelidir.",
    "Pek çok e-posta servisi 13 yaşından küçükler için hesabın veli tarafından açılmasını ister. Gerçek hesabın evde veliyle birlikte açılması önerilir.",
    "Simülasyonda öğretmenin ve arkadaşın adresleri uydurmadır. Rehber bitince öğrenci Serbest dene ile konusuz e-posta göndermeyi ve Bcc'yi deneyebilir.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 3 soru ve öz değerlendirme slaytıyla yapılır.",
    "Kişisel iletişim alışkanlıkları sorulurken öğrenciler kullandıkları uygulamaları ya da kişisel bilgilerini paylaşmaya zorlanmamalıdır."
  ],

  hook: "Başka şehirdeki arkadaşına nasıl ulaşırsın? Telefon, e-posta, mektup, görüntülü görüşme... Peki karşındaki kişi aynı anda mı cevap veriyor, yoksa daha sonra mı?",

  // Slaytlar 11. hafta Claude Slaytlar sunumundan (1. ders) birebir görsel olarak alındı: content/img/6-3-2-iletisim-eposta/
  // Animasyonlu slaytlar son hâliyle. Elif’in mesajı görsel değil, sürükle-bırak eşleştirme (assets/eslestir.js). Değerlendirmenin 4 sorusu tıklanabilir soru slaytı (assets/soru.js), cevap slaytları yok.
  slides: [
    { img: "01-cover.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM. İletişim Teknolojileri ve E-Posta. İletişim süreci · İletişim araçlarının türleri Eş zamanlı ve farklı zamanlı iletişim · İletişim yazılımları." },
    { img: "02-dikkat.png", alt: "DÜŞÜNELİM. Başka şehirdeki arkadaşına nasıl ulaşırsın? Telefon. E-posta. Forum. Video görüşme. Anlık mesaj. Mektup. Peki karşındaki kişi aynı anda mı cevap veriyor, yoksa daha sonra mı? Bugün bunu inceleyeceğiz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? İletişim süreci. Gönderen, mesaj, kanal, alıcı, geri bildirim, gürültü. İletişim araçları. Gelişimi ve türleri. Eş zamanlı, farklı zamanlı. Cevap hemen mi, sonra mı? İletişim yazılımları. E-posta, forum, anlık mesajlaşma." },
    { img: "04-b1.png", alt: "1. İletişim Süreci. Bir mesaj göndericiden alıcıya nasıl ulaşır?" },
    { img: "05-bilesen.png", alt: "İLETİŞİM SÜRECİ. İletişimin 6 bileşeni. Gönderen. Mesajı oluşturan ve ileten kişi. Mesaj. İletilen duygu, düşünce ya da bilgi. Kanal. Mesajın taşındığı yol: ses, kâğıt, internet. Alıcı. Mesajı alan ve anlamlandıran kişi. Geri bildirim: alıcının verdiği cevap (dönüt). Gürültü: iletişimi bozan her şey.", b: "a" },
    { eslestir: {
      ust: "BİLEŞENLERİ BULALIM",
      text: "Elif, annesinin telefonundan Ankara’daki teyzesine **“Karne hediyem için çok teşekkür ederim!”** diye bir mesaj yazar. İnternet zayıf olduğu için mesaj geç gider. Teyzesi okuyunca **“Ne demek canım, seni çok seviyorum”** diye cevap verir.",
      img: "elif-mesaj.svg", alt: "Elif telefondan mesaj gönderiyor, teyzesi cevap yazıyor",
      pairs: [["Gönderen", "Elif"], ["Alıcı", "Teyzesi"], ["Mesaj", "Teşekkür cümlesi"], ["Kanal", "Telefon mesajı, internet"], ["Geri bildirim", "Teyzenin cevabı"], ["Gürültü", "Zayıf internet"]]
    }, h: "Elif’in mesajı", b: "a" },
    { img: "07-b2.png", alt: "2. İletişim Araçları. Gelişim, türler ve kullanım zamanı." },
    { img: "08-gelisim.jpg", alt: "İLETİŞİM TEKNOLOJİLERİ. İletişim teknolojileri nasıl gelişti?. İletişim teknolojisi; bilgi, duygu ve düşünceleri paylaşmamızı sağlayan araç, yazılım ve sistemlerin tamamıdır. Mağara resimleri. Taş Devri. Posta güvercini. Eski çağlar. Mektup. Yüzyıllardır. Telgraf. 1844. Telefon. 1876. Radyo. 1895. Televizyon. 1926. Bilgisayar ve internet. 1991. Akıllı telefon. 2007. Araçlar geliştikçe mesaj daha hızlı ve daha çok kişiye ulaştı: günlerden saniyelere." },
    { img: "09-turler.jpg", alt: "İLETİŞİM ARAÇLARININ SINIFLANDIRILMASI. Türler ve örnekler. Mektup. E-posta. Yazılı. Bilgi yazıyla aktarılır. Örnek: mektup, e-posta, SMS, gazete. Telefon. Radyo. Sesli. Bilgi sesle aktarılır. Örnek: telefon, radyo, sesli mesaj. Resim. Görsel. Bilgi resim, fotoğraf ya da videoyla aktarılır. Örnek: fotoğraf, video, poster, sunum. Televizyon. Görüntülü görüşme. Sesli ve görüntülü. Ses ve görüntü birlikte aktarılır. Örnek: görüntülü görüşme, video konferans, televizyon. Bireysel ve kitlesel. Bireysel. Bir ya da birkaç kişi arasında iletişim sağlar. Örnek: telefon, mesaj, e-posta. Kitlesel. Aynı anda çok sayıda kişiye ulaşır. Örnek: televizyon, radyo, gazete.", b: "b" },
    { img: "10-zaman.jpg", alt: "KULLANIM ZAMANINA GÖRE. Eş zamanlı mı, farklı zamanlı mı?. Eş zamanlı. (senkron). Telefon görüşmesi. Görüntülü görüşme. Gönderen ve alıcı aynı anda iletişimde. Mesaj anında ulaşır, hemen cevap verilir. Örnek: telefon görüşmesi, görüntülü görüşme, canlı ders, video konferans, anlık sohbet, telsiz. Farklı zamanlı. (asenkron). E-posta. Mektup. Aynı anda olmak gerekmez. Alıcı mesajı uygun olduğu zaman okur, sonra cevap verir. Örnek: e-posta, mektup, SMS, forum, blog yazıları ve yorumları, kaydedilmiş sesli ve görüntülü mesajlar. Ölçüt: Cevap hemen mi geliyor, sonra mı? WhatsApp’ta görüntülü arama eş zamanlı, yazılı mesaj farklı zamanlı olabilir." },
    { img: "11-b3.jpg", alt: "3. İletişim Yazılımları. E-posta, forum ve anlık mesajlaşma." },
    { img: "12-eposta.jpg", alt: "E-POSTA. E-posta nedir?. İnternet üzerinden yazı, belge ve resim gönderdiğimiz dijital mektup tur. Genellikle farklı zamanlıdır. zeynep. yilmaz. kullanıcı adı. @. “et” işareti. gmail. alan adı (servis). com. uzantı. Servisler. Gmail, Outlook, Yahoo Mail, Yandex Mail. Hızlı, ücretsiz. Saniyeler içinde dünyanın her yerine. Kalıcı. İletiler tarihleriyle saklanır." },
    { img: "13-kullanici.jpg", alt: "E-POSTA. Kullanıcı adı seçerken dikkat!. Türkçe karakter kullanılmaz: ç ğ ı ö ş ü. Boşluk olmaz. Nokta ya da alt çizgi olabilir. Kısa, akılda kalıcı ve ciddi olmalı. Ad alınmışsa sonuna rakam eklenebilir. Doğum tarihi, okul numarası gibi kişisel bilgi eklenmez. Doğru mu, yanlış mı?. zeynep. yilmaz. ✓ Uygun. zeynep yılmaz. ✗ boşluk, “ı”. ali. kaya. 12. 05. 2014. ✗ doğum tarihi. ahmetkaya. bty. ✓ Uygun. şampiyon_çocuk. ✗ Türkçe karakter." },
    { img: "14-hesap.jpg", alt: "E-POSTA. E-posta hesabı nasıl açılır? 1. Servisi seç. Siteye gir, “Hesap oluştur”a tıkla. 2. Bilgileri gir. Ad, soyad, doğum tarihi. 3. Kullanıcı adı. Kurallara uygun bir ad seç. 4. Güçlü şifre. Büyük-küçük harf, rakam, sembol. Kimseyle paylaşma. 5. Doğrula. Telefon ya da kurtarma e-postasıyla. 6. Giriş yap. Gelen kutusunu aç, ilk e-postanı yaz. Pek çok servis 13 yaşından küçükler için hesabın veli tarafından açılmasını ister. Hesabını mutlaka ailenle birlikte aç." },
    { img: "15-bolumler.png", alt: "E-POSTA. E-postanın bölümleri. Yeni İleti. Kime. ayse. kaya@ornekposta. com. CC. mert. ak@ornekposta. com. Konu. Doğum günü davetiyesi. Merhaba Ayşe, Cumartesi saat 14. 00’te evimizde doğum günü partim var. Seni de aramızda görmek isterim! Sevgiler, Elif. davetiye. jpg. Kime. Asıl alıcı. CC (Bilgi). Bilgilendirilen kişiler; herkes görür. BCC (Gizli). Gizli alıcılar; diğerleri göremez. Konu. Kısa başlık; boş bırakılmaz. İleti. Mesajın kendisi. Ek. Dosya, resim ya da ödev." },
    { img: "16-forum.jpg", alt: "İLETİŞİM YAZILIMLARI. Forum siteleri. Kullanıcıların belirli konularda soru sorduğu, bilgi ve deneyim paylaştığı, tartışmalara katıldığı sitelerdir. Konu açılır. Biri soru sorar ya da yeni bir konu başlığı açar. Cevaplar gelir. Başkaları farklı zamanlarda cevap yazar. Cevap saatler, günler sonra gelebilir. Kategoriler. Konular bölümlere ayrılır. Eski konular saklanır, sonradan gelen de okur. Moderatör. Kurallara uyulup uyulmadığını denetleyen görevli. Örnek forumlar: DonanımHaber Forum, Technopat Sosyal, Reddit.", b: "c" },
    { img: "17-anlik.jpg", alt: "İLETİŞİM YAZILIMLARI. Anlık mesajlaşma ve görüşme uygulamaları. Mesajlaşma, dosya paylaşımı, grup sohbeti, sesli ve görüntülü görüşme gibi özellikler sunar. Hem eş zamanlı hem farklı zamanlı kullanılır. Yazılı. Mesajlaşma, grup sohbeti, dosya paylaşımı. Sesli. Sesli arama, sesli mesaj. Görüntülü. Görüntülü görüşme, toplantı. WhatsApp. Telegram. Signal. BiP. Microsoft Teams. Zoom. Google Meet.", b: "c" },
    { img: "18-kurallar.png", alt: "İLETİŞİM YAZILIMLARI. Nelere dikkat etmeliyiz? Amacımıza uygun yazılımı seçmeliyiz. Kişisel bilgilerimizi korumalıyız. Uygulamaların yaş sınırlarına dikkat etmeliyiz. Güvenilir olmayan bağlantılara tıklamamalıyız. Dijital iletişimde nezaket kurallarına uymalıyız. Başkalarının kişisel haklarına ve gizliliğine saygı göstermeliyiz." },
    { img: "19-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 3 soru: her bölümden bir soru." },
    { soru: { ust: "SORU 1 / 3", opts: ["Kanal", "Gürültü", "Geri bildirim", "Alıcı"], ok: 1, why: "Gürültü, iletişimi bozan her şeydir. Zayıf internet mesajın geç ya da bozuk gitmesine neden olur." }, h: "İletişimi bozan zayıf internet bağlantısı hangi bileşendir?" },
    { soru: { ust: "SORU 2 / 3", opts: ["Telefon görüşmesi", "Canlı ders", "E-posta", "Video konferans"], ok: 2, why: "E-postada alıcının aynı anda bilgisayar başında olması gerekmez; mesajı uygun olduğunda okur." }, h: "Hangisi farklı zamanlı iletişime örnektir?" },
    { soru: { ust: "SORU 3 / 3", opts: ["zeynep yılmaz", "şampiyon_çocuk", "ali.kaya.12.05.2014", "ahmetkaya.bty"], ok: 3, why: "Türkçe karakter ve boşluk yok, ciddi ve kişisel bilgi içermiyor.", mono: true }, h: "Hangisi doğru bir kullanıcı adıdır?" },
    { img: "28-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? İletişim sürecinin bileşenlerini sayabilirim. İletişim araçlarını eş zamanlı ve farklı zamanlı diye ayırabilirim. Bir e-posta adresinin ve iletinin bölümlerini açıklayabilirim. İletişim yazılımlarını güvenli ve nazik kullanabilirim.", end: true }
  ],

  notebook: [
    { t: "İletişimin bileşenleri: <mark>gönderen, mesaj, kanal, alıcı, geri bildirim</mark>. İletişimi bozan her şeye <mark>gürültü</mark> denir.", b: "a" },
    { t: "İletişim araçlarının türleri: <mark>yazılı</mark> (e-posta, SMS), <mark>sesli</mark> (telefon, radyo), <mark>görsel</mark> (fotoğraf, poster), <mark>sesli ve görüntülü</mark> (televizyon, görüntülü görüşme). Kaç kişiye ulaştığına göre: <mark>bireysel</mark> ya da <mark>kitlesel</mark>.", b: "b" },
    { t: "<mark>Eş zamanlı</mark> iletişimde aynı anda konuşuruz (telefon, görüntülü görüşme). <mark>Farklı zamanlı</mark> iletişimde cevap sonra gelir (e-posta, mektup, forum).", b: "c" },
    { t: "E-posta adresi: <mark>kullanıcı adı @ alan adı .uzantı</mark>. Kullanıcı adında Türkçe karakter, boşluk ve kişisel bilgi olmaz." },
    { t: "E-postanın bölümleri: <mark>Kime, CC, BCC, Konu, İleti, Ek</mark>. Konu boş bırakılmaz." }
  ],
  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js). Madde listesi (notebook) sınav çalışma sorularında kullanılır.
  defterSayfa: [
    { h: "İletişim sürecinin bileşenleri" },
    { dl: [
      ["Gönderen", "Mesajı oluşturan ve ileten kişidir."],
      ["Mesaj", "İletilmek istenen bilgi, duygu ya da düşüncedir."],
      ["Kanal", "Mesajın iletildiği yol ya da araçtır (telefon, e-posta, yüz yüze)."],
      ["Alıcı", "Mesajı alan ve anlamlandıran kişidir."],
      ["Geri bildirim", "Alıcının mesaja verdiği cevaptır."],
      ["Gürültü", "İletişimi bozan her şeydir (ortam sesi, kötü bağlantı, yazım hatası)."]
    ] },
    { h: "İletişim araçlarının türleri" },
    { dl: [
      ["Yazılı iletişim araçları", "mektup, e-posta, mesaj, yazılı not"],
      ["Sesli iletişim araçları", "telefon, radyo, sesli mesaj"],
      ["Görsel iletişim araçları", "fotoğraf, video, resim, sunum"],
      ["Sesli ve görüntülü iletişim araçları", "görüntülü görüşme (Teams, Zoom, Google Meet), video konferans"]
    ] },
    { h: "Kullanım zamanına göre iletişim teknolojileri" },
    { p: "İletişim teknolojileri, gönderen ve alıcının iletişime katılma zamanına göre <b>eş zamanlı (senkron)</b> ve <b>farklı zamanlı (asenkron)</b> olmak üzere ikiye ayrılır." },
    { cols: [
      [
        { alt: "Eş zamanlı (senkron) iletişim" },
        { p: "Gönderen ve alıcı iletişime aynı anda katılır. Mesajlar anında iletilir, geri bildirim hemen alınır. Kişilerin aynı anda hazır bulunması gerekir." },
        { p: "<b>Örnekler:</b>" },
        { ul: ["Telefon görüşmeleri", "Görüntülü görüşmeler", "Canlı dersler", "Video konferanslar", "Anlık çevrim içi sohbetler", "Telsiz görüşmeleri"] }
      ],
      [
        { alt: "Farklı zamanlı (asenkron) iletişim" },
        { p: "Gönderen ve alıcının aynı anda katılması gerekmez. Alıcı mesajı daha sonra okur, uygun olduğu bir zamanda cevap verir." },
        { p: "<b>Örnekler:</b>" },
        { ul: ["E-posta", "Mektup", "SMS", "İnternet forumları", "Blog yazıları ve yorumları", "Kaydedilmiş sesli ve görüntülü mesajlar"] }
      ]
    ] },
    { h: "E-posta" },
    { p: "İnternet üzerinden yazı, belge ve resim gönderdiğimiz dijital mektuptur. Hızlı, ücretsiz ve kalıcıdır." },
    { p: "<b>E-posta servisleri:</b> Gmail, Outlook, Yandex Mail" },
    { alt: "E-posta adresinin bölümleri" },
    { adres: [["zeynep.yilmaz", "kullanıcı adı"], ["@", ""], ["gmail", "servis sağlayıcı"], [".com", "uzantı"]] },
    { ul: [
      "Kullanıcı adında Türkçe karakter ve boşluk kullanılmaz; doğum tarihi gibi kişisel bilgi eklenmez.",
      "Hesap açarken güçlü bir şifre seçilir ve şifre kimseyle paylaşılmaz.",
      "13 yaşından küçüklerin hesabı veliyle birlikte açılır."
    ] },
    { alt: "E-postanın bölümleri" },
    { tablo: { bas: ["Bölüm", "Görevi"], satir: [
      ["Kime", "Mesajın asıl alıcısı"],
      ["CC (Bilgi)", "Bilgilendirilen kişiler, bütün alıcılar görür"],
      ["BCC (Gizli)", "Gizli alıcılar, diğer alıcılar göremez"],
      ["Konu", "Mesajın kısa başlığı"],
      ["Ek", "Mesajla gönderilen dosya"]
    ] } },
    { h: "İletişim yazılımlarını kullanırken nelere dikkat etmeliyiz?" },
    { ul: [
      "İletişim amacımıza uygun yazılımı seçmeliyiz.",
      "Kişisel bilgilerimizi korumalıyız.",
      "Uygulamaların yaş sınırlarına dikkat etmeliyiz.",
      "Güvenilir olmayan bağlantılara tıklamamalıyız.",
      "Dijital iletişimde nezaket kurallarına uymalıyız.",
      "Başkalarının kişisel haklarına ve gizliliğine saygı göstermeliyiz."
    ] }
  ]
});
