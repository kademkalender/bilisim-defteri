/* 5. Sınıf · Tema 2 · BTY.5.2.2 Görsel için kurgu oluşturabilme (uygulama bölümü BTY.5.2.3 görsel dosyası geliştirebilme)
   Süreç bileşenleri: a) gerçek hayat problemini belirler  b) hikâye/senaryo unsurlarını belirler
   c) unsurları kapsayan hikâye/senaryo oluşturur  ç) hikâyeyi bütünlük/kullanışlılık açısından değerlendirir
   SADECE SUNUM (sadeceSunum: true): 10. haftaya tıklayan doğrudan sunumu görür.
   Slaytlar tools/deste/desteler/5-2-2-gorsel-kurgu.js destesinden çizildi (içerik öğretmenin "TYMM-5.SINIF-8.HAFTA" sunumundan). */
BD.lesson({
  id: "5-2-2-gorsel-kurgu",
  grade: "5", theme: 2, week: 10,
  title: "Görsel Tasarıma Yönelik Kurgu ve Görsel Ürün Geliştirme",
  outcome: "BTY.5.2.2",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,
  sadeceSunum: true, // yalnızca Sunum sekmesi; hafta satırı doğrudan sunumu açar

  // Slaytlar 1600×900 görsel; eşleştirme ve 4 soru sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 10. HAFTA. Görsel Tasarıma Yönelik Kurgu ve Görsel Ürün Geliştirme. Gerçek hayat problemi · Hikâye · Kurgu · Afiş." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Okul bahçesine çöp atılıyor. Bir afiş bunu değiştirebilir mi? Sorun. Bahçe kirleniyor. Hikâye. Kim, nerede, ne oldu? Afiş. Herkes görsün, fark etsin. Bir görsel hazırlamadan önce plan yaparız: Sorun ne, hangi hikâyeyi anlatacağız, mesajımız ne?" },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Problem. Gerçek hayattan bir sorun seç. Hikâye. Unsurları belirle, hikâyeyi yaz. Görsel. Hikâyeyi afişe dönüştür. Değerlendirme. Kontrol listesiyle bak." },
    { img: "04-b1.png", alt: "1. Gerçek Hayat Problemi. Günlük yaşamda çözülmesi ya da fark edilmesi gereken bir durum." },
    { img: "05-problem.png", alt: "GERÇEK HAYAT PROBLEMİ. Hangi konuda farkındalık oluşturabiliriz? Çevre bilinci. Çöp, su ve enerji tasarrufu. Ekran süresi. Ekran başında çok kalmak. Siber zorbalık. İnternette kırıcı mesajlar. Kültürel miras. Eski eserleri korumak. Dijital güvenlik. Şifreni kimseyle paylaşma. Sağlıklı yaşam. Spor, uyku, beslenme.", b: "a" },
    { img: "06-sen.png", alt: "KISA ETKİNLİK. Sen hangi konuda farkındalık oluşturmak istersin? Okulumuzda / çevremizde … sorunu var. Sorunu bir cümleyle yaz. Görselim … kişilere … yapmayı hatırlatacak. Kimin göreceğini ve ne yapmasını istediğini yaz.", b: "a" },
    { img: "07-b2.png", alt: "2. Hikâye ve Senaryo. Görselimizin hikâyesini kuralım." },
    { img: "08-unsurlar.png", alt: "HİKÂYE UNSURLARI. Bir hikâyede neler olur? Kahramanlar. Kim var? Mekân. Nerede geçiyor? Olay. Ne oluyor? Mesaj. Ne anlatmak istiyoruz? Unutma: Başkasının resmini ya da yazısını kullanırsan kaynağını belirt.", b: "b" },
    { img: "09-ornek.png", alt: "ÖRNEK HİKÂYE. Bahçemiz temiz kalsın.", b: "c" },
    {eslestir: {ust: "UNSURLARI BULALIM",text: "Can, oyun sohbetinde arkadaşı Mert'e kırıcı mesajlar yazıldığını görür ve öğretmenine söyler. Bu hikâyenin **unsurlarını** eşleştir.",pairs: [["Kahramanlar","Can ve Mert"],["Mekân","Oyun sohbeti"],["Olay","Kırıcı mesajlar yazılıyor"],["Mesaj","Gördüğünü büyüğüne söyle"]]},h: "Hikâyenin unsurları",b: "b"},
    { img: "11-hikaye-degerlendir.png", alt: "HİKÂYEYİ DEĞERLENDİRME. Hikâyemiz hazır mı? Bütünlük. Dört unsur da var. Olaylar mantıklı sırada. Mesaj tek ve açık. Kullanışlılık. Tek bir görselle anlatılabilir. Okuyan hemen anlar. Sorunun çözümüne yardım eder.", b: "ç" },
    { img: "12-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["En sevdiğim çizgi film","Okul bahçesine çöp atılması","Yarın hava güneşli olacak","Bilgisayarın rengi"],ok: 1,why: "Gerçek hayat problemi, çözülmesi ya da fark edilmesi gereken bir durumdur; bahçeye çöp atılması böyle bir sorundur."},h: "Hangisi afiş hazırlanabilecek bir gerçek hayat problemidir?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Kahramanlar","Mekân","Dosya uzantısı","Mesaj"],ok: 2,why: "Hikâye unsurları kahramanlar, mekân, olay ve mesajdır; dosya uzantısı hikâyenin parçası değildir."},h: "Hangisi bir hikâyenin unsurlarından biri değildir?",b: "b"},
    {soru: {ust: "SORU 3 / 4",opts: ["Mesajı tek ve açık olması","Çok fazla yazı olması","Her rengin kullanılması","Başlığın olmaması"],ok: 0,why: "İyi bir hikâye ve afişte mesaj tek ve açıktır; okuyan hemen anlar."},h: "Bir hikâyenin ve afişin bütünlüğü için hangisi gerekir?",b: "ç"},
    {soru: {ust: "SORU 4 / 4",opts: ["Kahramanlar","Olay","Mekân","Mesaj"],ok: 2,why: "Hikâyenin nerede geçtiği mekândır: okul bahçesi, teneffüs."},h: "\"Okul bahçesi, teneffüs\" hikâyenin hangi unsurudur?",b: "c"},
    { img: "17-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Görsel için bir gerçek hayat problemi seçebilirim. Hikâyenin unsurlarını sayabilirim. Bu unsurlarla kısa bir hikâye yazabilirim. Hikâyemi bütünlük ve kullanışlılık açısından değerlendirebilirim." },
    { img: "18-paint-canva.png", alt: "KARŞILAŞTIRALIM. Afişimi hangisiyle yaparım: Paint mi, Canva mı? Paint. İnternetsiz çalışır. Ücretsiz, Windows'ta hazır gelir. Her şeyi kendin çizersin. Dosya bilgisayarda kalır. Canva. İnternet gerekir. Ücretsiz sürümü var, hesap ister. Hazır afiş şablonları ve görseller. Bazı görseller ücretlidir. Canva 13 yaşından küçükler için yalnızca öğretmen hesabıyla kullanılır. Pardus'ta Paint yerine Pinta ya da LibreOffice Draw kullanılır." },
    { img: "19-b3.png", alt: "3. Uygulama: Afişimi Tasarlıyorum. Hikâyeden görsele." },
    { img: "20-kurgu.png", alt: "KURGU OLUŞTURMA. Hikâyeni görsele dönüştür. Başlık. Kısa ve dikkat çekici. Ana mesaj. Tek bir cümle. Görsel öğeler. Resim, simge, yazı. Uyum. Metin, renk ve resim birlikte. Programlar: Paint, Pinta ya da LibreOffice Draw (internetsiz). İnternet varsa öğretmeninle Canva da kullanılabilir." },
    { img: "21-afis.png", alt: "ÖRNEK AFİŞ. Afişin parçaları. Örnek afiş: Yeşil zeminde Bahçemiz temiz kalsın başlığı, ortada mavi bir çöp kutusu ve ona doğru kırmızı bir ok, altta Çöpünü kutuya at, bahçen gülsün mesajı, en altta 5-A sınıfı, görsel kendi çizimimiz yazısı. Etiketler: 1 Başlık: kısa, büyük, uzaktan okunur. 2 Görsel: mesajı anlatan çizim ya da simge. 3 Ana mesaj: izleyene ne yapmasını söylüyor. 4 Kaynak: görsel kimin." },
    { img: "22-islemler.png", alt: "GÖRSEL DÜZENLEME İŞLEMLERİ. Görselimizi düzenleyelim. Döndürme. Yan duran resmi düzelt. Kırpma. Fazla kenarları kes. Boyutlandırma. Büyüt ya da küçült. Kaydetme. .png, .jpg, .gif. Tartışalım: Aynı afişi .png ve .jpg olarak kaydedelim. Hangisi daha net, hangisinin dosya boyutu daha küçük?" },
    { img: "23-yapayzeka.png", alt: "YAPAY ZEKÂ İLE GÖRSEL. Yapay zekâ resim üretebilir ama…. Neler yapar? Tarif yazınca resim çizer. Fikir bulmamıza yardım eder. Hızlıca örnek gösterir. Nelere dikkat? Gerçek kişileri taklit etme. Yapay zekâyla yapıldığını yaz. Başkasının eserine saygı göster. Yapay zekâ araçlarının çoğu 13 yaşından küçüklere uygun değildir. Okulda yalnızca öğretmeninle kullan." },
    { img: "24-dosya.png", alt: "DOSYA YÖNETİMİ. Afişimi nasıl adlandırırım? ad_soyad_konu.png. Örnek: ece_yilmaz_cevre.png. Adı okuyan ne olduğunu anlar. Boşluk yerine alt çizgi ( _ ) kullan, sonunda uzantı olsun." },
    { img: "25-kontrol.png", alt: "GÖRSELİ DEĞERLENDİRME. Kontrol listesi. Görev: Seçtiğin problem için bir afiş tasarla ve kontrol listesiyle kendin değerlendir.", end: true }
    // DESTE-BITIR
  ],
  notebook: []
});
