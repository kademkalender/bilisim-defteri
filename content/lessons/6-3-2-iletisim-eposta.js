/* 6. Sınıf · Tema 3 · BTY.6.3.2 İletişim teknolojilerini sınıflandırabilme (haftada ayrıca BTY.6.3.3)
   Süreç bileşenleri: a) farklı ve eş zamanlı iletişim sürecinde kullanılan bileşenleri belirler
   b) iletişim araçlarını türlerine göre ilişkilendirir  c) iletişim süreci açısından kullanılan araçları gruplandırır
   YARIM DERS (yakinda: true): şimdilik öğrenci için Sunum ve Deftere yaz. Etkinlik, Mini test, bulmaca ve
   öğretmen ders planı sonra eklenecek; eklenince yakinda alanı silinir. Slaytlar 11. hafta sunumunun görselleri. */
BD.lesson({
  id: "6-3-2-iletisim-eposta",
  grade: "6", theme: 3, week: 11,
  title: "İletişim Teknolojileri ve E-posta",
  outcome: "BTY.6.3.2",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  hook: "Başka şehirdeki arkadaşına nasıl ulaşırsın? Telefon, e-posta, mektup, görüntülü görüşme... Peki karşındaki kişi aynı anda mı cevap veriyor, yoksa daha sonra mı?",

  // Slaytlar 11. hafta Claude Slaytlar sunumundan (1. ders) birebir görsel olarak alındı: content/img/6-3-2-iletisim-eposta/
  // Animasyonlu slaytlar son hâliyle; senaryo önce soru, sonra cevaplar yerinde. Bileşen akışından sonra etkileşimli simülasyon.
  slides: [
    { img: "01-cover.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM. İletişim Teknolojileri ve E-Posta. İletişim süreci · İletişim araçlarının türleri Eş zamanlı ve farklı zamanlı iletişim · İletişim yazılımları." },
    { img: "02-dikkat.png", alt: "DÜŞÜNELİM. Başka şehirdeki arkadaşına nasıl ulaşırsın? Telefon. E-posta. Forum. Video görüşme. Anlık mesaj. Mektup. Peki karşındaki kişi aynı anda mı cevap veriyor, yoksa daha sonra mı? Bugün bunu inceleyeceğiz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? İletişim süreci. Gönderen, mesaj, kanal, alıcı, geri bildirim, gürültü. İletişim araçları. Gelişimi ve türleri. Eş zamanlı, farklı zamanlı. Cevap hemen mi, sonra mı? İletişim yazılımları. E-posta, forum, anlık mesajlaşma." },
    { img: "04-b1.png", alt: "1. İletişim Süreci. Bir mesaj göndericiden alıcıya nasıl ulaşır?" },
    { img: "05-bilesen.png", alt: "İLETİŞİM SÜRECİ. İletişimin 6 bileşeni. Gönderen. Mesajı oluşturan ve ileten kişi. Mesaj. İletilen duygu, düşünce ya da bilgi. Kanal. Mesajın taşındığı yol: ses, kâğıt, internet. Alıcı. Mesajı alan ve anlamlandıran kişi. Geri bildirim: alıcının verdiği cevap (dönüt). Gürültü: iletişimi bozan her şey.", b: "a" },
    { iletisim: true, h: "İletişim süreci nasıl işler?", b: "a" },
    { img: "06-senaryo-soru.png", alt: "BİLEŞENLERİ BULALIM. Elif’in mesajı. Elif, Ankara’daki teyzesine “Karne hediyem için çok teşekkür ederim!” diye bir WhatsApp mesajı yazar. İnternet zayıf olduğu için mesaj geç gider. Teyzesi okuyunca “Ne demek canım, seni çok seviyorum” diye cevap verir. Gönderen. Alıcı. Mesaj. Kanal. Geri bildirim. Gürültü. Zayıf internet. Teyzesi. WhatsApp, internet. Elif. Teyzenin cevabı. Teşekkür cümlesi.", b: "a" },
    { img: "06-senaryo.png", alt: "BİLEŞENLERİ BULALIM. Elif’in mesajı. Elif, Ankara’daki teyzesine “Karne hediyem için çok teşekkür ederim!” diye bir WhatsApp mesajı yazar. İnternet zayıf olduğu için mesaj geç gider. Teyzesi okuyunca “Ne demek canım, seni çok seviyorum” diye cevap verir. Gönderen. Alıcı. Mesaj. Kanal. Geri bildirim. Gürültü. Zayıf internet. Teyzesi. WhatsApp, internet. Elif. Teyzenin cevabı. Teşekkür cümlesi.", b: "a" },
    { img: "07-b2.png", alt: "2. İletişim Araçları. Mektuptan görüntülü görüşmeye." },
    { img: "08-gelisim.png", alt: "İLETİŞİM TEKNOLOJİLERİ. İletişim teknolojileri nasıl gelişti? Bilgi, duygu ve düşünceleri başkalarına iletmek için kullandığımız araçlar ve yöntemlerdir. Mektup. Telgraf. Telefon. İnternet. Geleneksel: mektup, basılı gazete, radyo. Dijital: e-posta, anlık mesajlaşma, görüntülü görüşme.", b: "b" },
    { img: "09-turler.png", alt: "İLETİŞİM ARAÇLARININ SINIFLANDIRILMASI. Türler ve örnekler. Yazılı. Mektup, gazete, SMS, e-posta. Sesli. Telefon, radyo, sesli mesaj. Görsel-işitsel. Televizyon, görüntülü görüşme, video. Kişisel ve kitle. Bir kişiye: telefon. Herkese: televizyon, radyo.", b: "b" },
    { img: "10-zaman.png", alt: "KULLANIM ZAMANINA GÖRE. Eş zamanlı mı, farklı zamanlı mı? Eş zamanlı. (senkron). Gönderen ve alıcı aynı anda iletişimde. Mesaj anında ulaşır, hemen cevap verilir. Örnek: telefon görüşmesi, görüntülü görüşme, canlı ders, video konferans, anlık sohbet, telsiz. Farklı zamanlı. (asenkron). Aynı anda olmak gerekmez. Alıcı mesajı uygun olduğu zaman okur, sonra cevap verir. Örnek: e-posta, mektup, SMS, forum, blog yazıları ve yorumları, kaydedilmiş sesli ve görüntülü mesajlar. Bazı araçlar ikisini de destekler. WhatsApp’ta görüntülü arama eş zamanlı, yazılı mesaj farklı zamanlı olabilir.", b: "c" },
    { img: "11-b3.png", alt: "3. İletişim Yazılımları. E-posta, forum ve anlık mesajlaşma." },
    { img: "12-eposta.png", alt: "E-POSTA. E-posta nedir? İnternet üzerinden yazı, belge ve resim gönderdiğimiz dijital mektup tur. Genellikle farklı zamanlıdır. zeynep. yilmaz. kullanıcı adı. @. “et” işareti. ornekposta. alan adı (servis). com. uzantı. Servisler. Gmail, Outlook, Yahoo Mail, Yandex Mail. Hızlı, ücretsiz. Saniyeler içinde dünyanın her yerine. Kalıcı. İletiler tarihleriyle saklanır." },
    { img: "13-kullanici.png", alt: "E-POSTA. Kullanıcı adı seçerken dikkat! Türkçe karakter kullanılmaz: ç ğ ı ö ş ü. Boşluk olmaz. Nokta ya da alt çizgi olabilir. Kısa, akılda kalıcı ve ciddi olmalı. Ad alınmışsa sonuna rakam eklenebilir. Doğum tarihi, okul numarası gibi kişisel bilgi eklenmez. Doğru mu, yanlış mı? zeynep. yilmaz. ✓ Uygun. zeynep yılmaz. ✗ boşluk, “ı”. cilginkiz_2015_06. ✗ ciddi değil, tarih. ahmetkaya. bty. ✓ Uygun. şampiyon_çocuk. ✗ Türkçe karakter." },
    { img: "14-hesap.png", alt: "E-POSTA. E-posta hesabı nasıl açılır? 1. Servisi seç. Siteye gir, “Hesap oluştur”a tıkla. 2. Bilgileri gir. Ad, soyad, doğum tarihi. 3. Kullanıcı adı. Kurallara uygun bir ad seç. 4. Güçlü şifre. Büyük-küçük harf, rakam, sembol. Kimseyle paylaşma. 5. Doğrula. Telefon ya da kurtarma e-postasıyla. 6. Giriş yap. Gelen kutusunu aç, ilk e-postanı yaz. Pek çok servis 13 yaşından küçükler için hesabın veli tarafından açılmasını ister. Hesabını mutlaka ailenle birlikte aç." },
    { img: "15-bolumler.png", alt: "E-POSTA. E-postanın bölümleri. Yeni İleti. Kime. ayse. kaya@ornekposta. com. CC. mert. ak@ornekposta. com. Konu. Doğum günü davetiyesi. Merhaba Ayşe, Cumartesi saat 14. 00’te evimizde doğum günü partim var. Seni de aramızda görmek isterim! Sevgiler, Elif. davetiye. jpg. Kime. Asıl alıcı. CC (Bilgi). Bilgilendirilen kişiler; herkes görür. BCC (Gizli). Gizli alıcılar; diğerleri göremez. Konu. Kısa başlık; boş bırakılmaz. İleti. Mesajın kendisi. Ek. Dosya, resim ya da ödev." },
    { img: "16-forum.png", alt: "İLETİŞİM YAZILIMLARI. Forum siteleri. Kullanıcıların belirli konularda soru sorduğu , bilgi ve deneyim paylaştığı , tartışmalara katıldığı sitelerdir. Farklı zamanlı iletişime örnektir. Cevap saatler, günler sonra gelebilir. Örnek: DonanımHaber Forum, Technopat Sosyal, Reddit.", b: "c" },
    { img: "17-anlik.png", alt: "İLETİŞİM YAZILIMLARI. Anlık mesajlaşma ve görüşme uygulamaları. Yazılı. Mesajlaşma, grup sohbeti. Sesli. Sesli arama, sesli mesaj. Görüntülü. Görüntülü görüşme, toplantı. Dosya paylaşımı. Fotoğraf, belge, ödev. Hem eş zamanlı hem farklı zamanlı kullanılır. Örnek: WhatsApp, Telegram, Signal, BiP, Microsoft Teams, Zoom, Google Meet.", b: "c" },
    { img: "18-kurallar.png", alt: "İLETİŞİM YAZILIMLARI. Nelere dikkat etmeliyiz? Amacımıza uygun yazılımı seçmeliyiz. Kişisel bilgilerimizi korumalıyız. Uygulamaların yaş sınırlarına dikkat etmeliyiz. Güvenilir olmayan bağlantılara tıklamamalıyız. Dijital iletişimde nezaket kurallarına uymalıyız. Başkalarının kişisel haklarına ve gizliliğine saygı göstermeliyiz." },
    { img: "19-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru. Cevabını parmaklarınla göster." },
    { img: "20-s1.png", alt: "SORU 1 / 4. İletişimi bozan zayıf internet bağlantısı hangi bileşendir? A. Kanal. B. Gürültü. C. Geri bildirim. D. Alıcı." },
    { img: "21-c1.png", alt: "SORU 1 · CEVAP. İletişimi bozan zayıf internet bağlantısı hangi bileşendir? A. Kanal. B. Gürültü. C. Geri bildirim. D. Alıcı. Doğru cevap B. Gürültü, iletişimi bozan her şeydir. Zayıf internet mesajın geç ya da bozuk gitmesine neden olur." },
    { img: "22-s2.png", alt: "SORU 2 / 4. Hangisi farklı zamanlı iletişime örnektir? A. Telefon görüşmesi. B. Canlı ders. C. E-posta. D. Video konferans." },
    { img: "23-c2.png", alt: "SORU 2 · CEVAP. Hangisi farklı zamanlı iletişime örnektir? A. Telefon görüşmesi. B. Canlı ders. C. E-posta. D. Video konferans. Doğru cevap C. E-postada alıcının aynı anda bilgisayar başında olması gerekmez; mesajı uygun olduğunda okur." },
    { img: "24-s3.png", alt: "SORU 3 / 4. Hangisi doğru bir kullanıcı adıdır? A. zeynep yılmaz. B. şampiyon_çocuk. C. cilginkiz_2015_06. D. ahmetkaya. bty." },
    { img: "25-c3.png", alt: "SORU 3 · CEVAP. Hangisi doğru bir kullanıcı adıdır? A. zeynep yılmaz. B. şampiyon_çocuk. C. cilginkiz_2015_06. D. ahmetkaya. bty. Doğru cevap D. Türkçe karakter ve boşluk yok, ciddi ve kişisel bilgi içermiyor." },
    { img: "26-s4.png", alt: "SORU 4 / 4. Asıl alıcı dışında birini de bilgilendirmek istiyorsun. Adresi herkes görebilir. Hangi alanı kullanırsın? A. Bilgi (CC). B. Konu. C. Ek. D. Gizli (BCC)." },
    { img: "27-c4.png", alt: "SORU 4 · CEVAP. Asıl alıcı dışında birini de bilgilendirmek istiyorsun. Adresi herkes görebilir. Hangi alanı kullanırsın? A. Bilgi (CC). B. Konu. C. Ek. D. Gizli (BCC). Doğru cevap A. CC’ye yazılan kişi bilgilendirilir ve adresi tüm alıcılara görünür. BCC’de adres gizlenir." },
    { img: "28-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? İletişim sürecinin bileşenlerini sayabilirim. İletişim araçlarını eş zamanlı ve farklı zamanlı diye ayırabilirim. Bir e-posta adresinin ve iletinin bölümlerini açıklayabilirim. İletişim yazılımlarını güvenli ve nazik kullanabilirim.", end: true }
  ],

  notebook: [
    { t: "İletişimin bileşenleri: <mark>gönderen, mesaj, kanal, alıcı, geri bildirim</mark>. İletişimi bozan her şeye <mark>gürültü</mark> denir.", b: "a" },
    { t: "İletişim araçlarının türleri: <mark>yazılı</mark> (e-posta, SMS), <mark>sesli</mark> (telefon, radyo), <mark>görsel-işitsel</mark> (televizyon, görüntülü görüşme).", b: "b" },
    { t: "<mark>Eş zamanlı</mark> iletişimde aynı anda konuşuruz (telefon, görüntülü görüşme). <mark>Farklı zamanlı</mark> iletişimde cevap sonra gelir (e-posta, mektup, forum).", b: "c" },
    { t: "E-posta adresi: <mark>kullanıcı adı @ alan adı .uzantı</mark>. Kullanıcı adında Türkçe karakter, boşluk ve kişisel bilgi olmaz." },
    { t: "E-postanın bölümleri: <mark>Kime, CC, BCC, Konu, İleti, Ek</mark>. Konu boş bırakılmaz." }
  ]
});
