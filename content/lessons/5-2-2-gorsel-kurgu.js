/* 5. Sınıf · Tema 2 · BTY.5.2.2 Görsel için kurgu oluşturabilme (uygulama bölümü BTY.5.2.3 görsel dosyası geliştirebilme)
   Süreç bileşenleri: a) gerçek hayat problemini belirler  b) hikâye/senaryo unsurlarını belirler
   c) unsurları kapsayan hikâye/senaryo oluşturur  ç) hikâyeyi bütünlük/kullanışlılık açısından değerlendirir
   Slaytlar tools/deste/desteler/5-2-2-gorsel-kurgu.js destesinden çizildi (içerik öğretmenin "TYMM-5.SINIF-8.HAFTA" sunumundan). */
BD.lesson({
  id: "5-2-2-gorsel-kurgu",
  grade: "5", theme: 2, week: 10,
  title: "Görsel Tasarıma Yönelik Kurgu ve Görsel Ürün Geliştirme",
  outcome: "BTY.5.2.2",
  covers: ["a", "b", "c", "ç"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Okul bahçesi her teneffüsten sonra çöp dolu! Bir afiş bunu değiştirebilir mi? Bugün bir sorun seçecek, onun hikâyesini kuracak ve hikâyemizi bir afişe dönüştüreceğiz.",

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

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Problem: Hangisi afiş hazırlanabilecek bir gerçek hayat problemi?", ipucu: "Çözülmesi ya da fark edilmesi gereken bir durum mu, yoksa yalnızca bir bilgi ya da zevk mi?",
      gruplar: ["Gerçek hayat problemi", "Problem değil"],
      kartlar: [
        ["Bahçeye çöp atılıyor", 0, "Bahçenin kirlenmesi çözülmesi gereken bir sorundur."],
        ["Musluklar açık unutuluyor", 0, "Su boşa akıyor, bu bir sorundur."],
        ["Oyunda kırıcı mesajlar yazılıyor", 0, "Siber zorbalık fark edilmesi gereken bir sorundur."],
        ["Gece geç saate kadar ekrana bakılıyor", 0, "Uzun ekran süresi sağlığa zarar verir."],
        ["En sevdiğim çizgi film", 1, "Sevdiğimiz şey bir sorun değildir."],
        ["Yarın hava güneşli olacak", 1, "Bu bir bilgidir, çözülecek bir sorun yok."],
        ["Bilgisayarın kasası siyah", 1, "Kasanın rengi bir sorun değildir."],
        ["En sevdiğim renk mavi", 1, "Sevdiğimiz renk bir sorun değildir."]
      ] },
    { baslik: "Hikâye: Elif ile Kerem teneffüste lavaboda açık kalmış bir musluk görür ve kapatır. Her parçayı doğru unsura yerleştir.", ipucu: "Kim? Nerede? Ne oluyor? Ne anlatmak istiyor?",
      gruplar: ["Kahramanlar", "Mekân", "Olay", "Mesaj"],
      kartlar: [
        ["Elif", 0, "Elif hikâyedeki kişilerden biri."],
        ["Kerem", 0, "Kerem hikâyedeki kişilerden biri."],
        ["Okulun lavabosu", 1, "Hikâyenin geçtiği yer."],
        ["Okul, teneffüs saati", 1, "Hikâye nerede ve ne zaman geçiyor?"],
        ["Musluk açık unutulmuş", 2, "Hikâyede olan şey."],
        ["Musluğu kapatıyorlar", 2, "Kahramanların yaptığı iş bir olaydır."],
        ["Su boşa akmasın", 3, "Hikâyenin bize söylemek istediği şey."],
        ["Her damla değerli", 3, "Hikâyenin mesajı."]
      ] },
    { baslik: "Kontrol listesi: Bu özellik iyi bir afişte olur mu?", ipucu: "İyi bir afişte mesaj tek ve açıktır, okuyan hemen anlar.",
      gruplar: ["Afişe uygun", "Afişe uygun değil"],
      kartlar: [
        ["Kısa ve dikkat çekici başlık", 0, "Başlık kısa olursa uzaktan okunur."],
        ["Tek ve açık bir mesaj", 0, "Okuyan mesajı hemen anlar."],
        ["Konuya uygun bir resim", 0, "Resim mesajı anlatır."],
        ["Kaynağı yazılmış görsel", 0, "Başkasının görselini kullanırsak kaynağını yazarız."],
        ["Sayfayı dolduran uzun yazı", 1, "Uzun yazı afişte okunmaz."],
        ["Konuyla ilgisi olmayan resim", 1, "İlgisiz resim mesajı karıştırır."],
        ["Her köşede başka bir mesaj", 1, "Çok mesaj olunca hiçbiri akılda kalmaz."],
        ["İzinsiz alınan bir fotoğraf", 1, "Başkasının eserini izinsiz kullanmayız."]
      ] }
  ] },

  notebook: [
    { t: "<mark>Gerçek hayat problemi</mark>: Günlük yaşamda çözülmesi ya da fark edilmesi gereken bir durumdur. Örnek: bahçeye çöp atılması.", b: "a" },
    { t: "Hikâyenin dört unsuru: <mark>kahramanlar</mark> (kim?), <mark>mekân</mark> (nerede?), <mark>olay</mark> (ne oluyor?), <mark>mesaj</mark> (ne anlatıyor?).", b: "b" },
    { t: "Dört unsuru birleştirip kısa bir <mark>hikâye</mark> yazarız. Sonra hikâyeyi başlık, görsel ve ana mesajla bir <mark>afişe</mark> dönüştürürüz.", b: "c" },
    { t: "Hikâyeyi değerlendiririz: <mark>Bütünlük</mark> (dört unsur var, mesaj açık) ve <mark>kullanışlılık</mark> (tek görselle anlatılır, okuyan hemen anlar).", b: "ç" },
    { t: "Afişimi <mark>ad_soyad_konu.png</mark> diye adlandırırım. Başkasının görselini kullanırsam <mark>kaynağını</mark> yazarım.", b: "c" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Gerçek hayat problemi" },
    { p: "Günlük yaşamda çözülmesi ya da fark edilmesi gereken duruma <b>gerçek hayat problemi</b> denir. Bir görsel hazırlamadan önce plan yaparız: Sorun ne, hangi hikâyeyi anlatacağız, mesajımız ne?" },
    { ul: ["Çevre bilinci: çöp, su ve enerji tasarrufu", "Ekran süresi: ekran başında çok kalmak", "Siber zorbalık: internette kırıcı mesajlar", "Kültürel miras: eski eserleri korumak", "Dijital güvenlik: şifreni kimseyle paylaşmamak"] },
    { h: "Hikâye unsurları" },
    { tablo: { bas: ["Unsur", "Soru", "Örnek: Bahçemiz temiz kalsın"], satir: [
      ["Kahramanlar", "Kim var?", "Ece ve sınıf arkadaşları"],
      ["Mekân", "Nerede geçiyor?", "Okul bahçesi, teneffüs"],
      ["Olay", "Ne oluyor?", "Çöpler yere atılıyor. Ece çöp kutusunun yanına renkli bir ok çiziyor."],
      ["Mesaj", "Ne anlatıyor?", "Çöpünü kutuya at, bahçen gülsün!"]
    ] } },
    { h: "Hikâyemi değerlendiririm" },
    { cols: [
      ["<b>Bütünlük</b>", "Dört unsur da var.", "Olaylar mantıklı sırada.", "Mesaj tek ve açık."],
      ["<b>Kullanışlılık</b>", "Tek bir görselle anlatılabilir.", "Okuyan hemen anlar.", "Sorunun çözümüne yardım eder."]
    ] },
    { h: "Hikâyeden afişe" },
    { dl: [
      ["Başlık", "Kısa, büyük, uzaktan okunur."],
      ["Görsel", "Mesajı anlatan çizim ya da simge."],
      ["Ana mesaj", "Tek bir cümle: İzleyene ne yapmasını söylüyor?"],
      ["Kaynak", "Görsel kimin? Kendi çizimimiz mi?"]
    ] },
    { p: "Görseli düzenlerken <b>döndürür</b>, fazla kenarları <b>kırpar</b>, <b>boyutlandırır</b> ve .png, .jpg ya da .gif olarak <b>kaydederiz</b>. Dosya adı örneği: <b>ece_yilmaz_cevre.png</b>" },
    { p: "Yapay zekâ resim üretebilir ama gerçek kişileri taklit etmeyiz, yapay zekâyla yapıldığını yazarız. Okulda yalnızca öğretmenimizle kullanırız." },
    { h: "Kontrol listesi" },
    { ul: ["Görsel, seçtiğim gerçek hayat problemine uygun mu?", "Başlık, görsel ve mesaj birbiriyle uyumlu mu?", "Renkler ve yazılar kolay okunuyor mu?", "Mesaj kısa ve açık mı?", "Başkasının görselini kullandıysam kaynağını yazdım mı?"] }
  ],

  // Oyun bölümü şu an kapalı (app.js EK_BOLUM); açılırsa balon oyunu çıkar.
  sort: {
    title: "Hangi unsur?",
    intro: "Ece'nin hikâyesindeki her parçayı doğru unsura yerleştir.",
    oyun: "balon",
    b: "b",
    cats: ["Kahramanlar", "Mekân", "Olay", "Mesaj"],
    items: [
      { t: "Ece", c: 0 }, { t: "Sınıf arkadaşları", c: 0 },
      { t: "Okul bahçesi", c: 1 }, { t: "Teneffüs arası", c: 1 },
      { t: "Çöpler yere atılıyor", c: 2 }, { t: "Ece ok çiziyor", c: 2 },
      { t: "Çöpünü kutuya at", c: 3 }, { t: "Bahçen gülsün", c: 3 }
    ]
  },

  activities: {
    lab: {
      title: "Afişimi tasarlıyorum",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra bir gerçek hayat problemi seç, hikâyesini kur ve resim programında afişini yap.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar", "Defter ya da taslak kâğıdı"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: problem, hikâye unsurları, kontrol listesi.",
        "Defterine bir gerçek hayat problemi yaz. Kim görecek, ne yapmasını istiyorsun?",
        "Hikâyenin dört unsurunu yaz: kahramanlar, mekân, olay, mesaj. Sonra bunlarla 2-3 cümlelik bir hikâye yaz.",
        { t: "Resim programını aç.", pardus: "Uygulamalar menüsünde Pinta'yı ya da Grafik → LibreOffice Draw'ı aç.", windows: "Başlat menüsüne Paint yaz ve aç." },
        "Afişini yap: üstte kısa bir başlık, ortada mesajı anlatan bir çizim, altta tek cümlelik ana mesaj.",
        { t: "Afişini ad_soyad_konu.png adıyla Masaüstüne kaydet. Örnek: ece_yilmaz_cevre.png", pardus: "Dosya → Farklı Kaydet'e bas, dosya türünden PNG'yi seç, Kaydet'e bas. Draw'da Dosya → Dışa Aktar → PNG.", windows: "Dosya → Farklı kaydet → PNG resmi'ne bas, Masaüstünü seçip Kaydet'e bas." },
        "Kontrol listesiyle afişine kendin bak. Eksik bir madde varsa düzelt ve yeniden kaydet.",
        "Sıra arkadaşınla afişlerinizi değiştirin. Arkadaşının mesajını bir cümleyle söyle: Hemen anladın mı?"
      ]
    },
    tahta: {
      title: "Sınıfça hikâye, sınıfça afiş",
      goal: "Kart gruplamayı tahtada yap, sonra sınıfça bir problem seçip hikâyesini kur ve afiş taslağını tahtada çiz.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Tahtadaki bilgisayarda Paint, Pinta ya da LibreOffice Draw"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Öğretmen Etkinlik bölümündeki kart gruplamayı tahtada açar. Sıra grupları her kart için 20 saniye konuşur, bir gönüllü yerleştirir.",
        "Sınıf okulda gördüğü sorunları söyler, öğretmen tahtaya yazar. Oylamayla bir problem seçilir.",
        "Tahta dörde bölünür: Kahramanlar, Mekân, Olay, Mesaj. Öğrenciler her kutu için fikir verir.",
        "Sınıf dört unsurla 2-3 cümlelik bir hikâye kurar. Bütünlük ve kullanışlılık soruları sesli sorulur.",
        "Gönüllüler tahtadaki resim programında afişi sırayla çizer: biri başlığı, biri resmi, biri ana mesajı yazar.",
        "Sınıf kontrol listesini maddeler hâlinde okur ve afişe bakar. Eksik madde varsa birlikte düzeltilir."
      ]
    },
    kagit: {
      title: "Hikâye kartları ve kâğıt afiş",
      goal: "Grubunla bir problem seç, hikâye unsurlarını belirle ve kâğıda afişini çiz.",
      needs: ["Yazdırılmış çalışma kâğıdı", "A4 ya da A3 kâğıt", "Boya kalemleri"],
      b: ["a", "b", "c", "ç"],
      steps: [
        "Sınıf 4-5 kişilik gruplara ayrılır. Her grup bir gerçek hayat problemi seçer.",
        "Herkes çalışma kâğıdının 1. ve 2. görevini doldurur: problem ve dört unsur.",
        "Grup unsurları birleştirip kısa hikâyesini yazar (3. görev).",
        "Grup hikâyeyi A3 kâğıda afiş olarak çizer: başlık, resim, ana mesaj ve \"görsel: kendi çizimimiz\".",
        "Afişler sınıfa asılır. Her grup başka bir grubun afişine kontrol listesiyle bakar (4. görev).",
        "Gruplar aldıkları önerilere göre afişlerinde bir şeyi düzeltir."
      ],
      sheet: [
        { h: "1. Seçtiğimiz gerçek hayat problemi nedir? Afişi kim görecek, ne yapmasını istiyoruz?", type: "lines", n: 2 },
        { h: "2. Hikâyemizin unsurları", type: "table", head: ["Unsur", "Bizim hikâyemizde"], rows: [["Kahramanlar (Kim?)", ""], ["Mekân (Nerede?)", ""], ["Olay (Ne oluyor?)", ""], ["Mesaj (Ne anlatıyor?)", ""]] },
        { h: "3. Dört unsuru kullanarak hikâyemizi 2-3 cümleyle yazalım.", type: "lines", n: 3 },
        { h: "4. Arkadaşlarının afişine kontrol listesiyle bak. Evet ya da Hayır yaz.", type: "table", head: ["Ölçüt", "Evet / Hayır"], rows: [["Afiş problemle ilgili mi?", ""], ["Başlık, resim ve mesaj uyumlu mu?", ""], ["Yazılar kolay okunuyor mu?", ""], ["Mesaj kısa ve açık mı?", ""]] }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "Hikâyeni yazmak yerine dört kutuya birer resim çiz: kim, nerede, ne oldu, mesaj.",
      "Örnek hikâyedeki (Bahçemiz temiz kalsın) unsurları kendi probleminle değiştirerek yaz.",
      "Afişinde yalnızca başlık ve bir resim olsun. Mesajı öğretmeninle birlikte seç."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Afişini bir de .jpg olarak kaydet. İki dosyayı karşılaştır: Hangisi daha net, hangisinin boyutu daha küçük?",
      "Aynı problem için ikinci bir afiş yap, bu kez başka bir kahramanla. Hangi afiş daha kullanışlı?",
      "Afişindeki resmi döndür, kırp ya da boyutlandır. Hangi menüde bulduğunu defterine yaz."
    ] }
  },

  quiz: [
    { q: "Hangisi afiş hazırlanabilecek bir gerçek hayat problemidir?", o: ["En sevdiğim çizgi film", "Okul bahçesine çöp atılması", "Bilgisayarın rengi"], a: 1, b: "a", hint: "Çözülmesi ya da fark edilmesi gereken durumu bul.", why: "Bahçeye çöp atılması çözülmesi gereken bir sorundur." },
    { q: "\"Okul bahçesi, teneffüs\" hikâyenin hangi unsurudur?", o: ["Kahramanlar", "Mekân", "Mesaj"], a: 1, b: "b", hint: "Hikâye nerede geçiyor?", why: "Hikâyenin geçtiği yere mekân denir." },
    { q: "Hangisi bir hikâyenin unsurlarından biri değildir?", o: ["Olay", "Dosya uzantısı", "Kahramanlar"], a: 1, b: "b", hint: "Dört unsuru hatırla: kim, nerede, ne oluyor, ne anlatıyor?", why: "Hikâye unsurları kahramanlar, mekân, olay ve mesajdır; dosya uzantısı değildir." },
    { q: "Hikâyeni afişe dönüştürürken en üste ne koyarsın?", o: ["Kısa ve dikkat çekici bir başlık", "Uzun bir paragraf", "Dosyanın adı"], a: 0, b: "c", hint: "Afişe uzaktan bakan ilk neyi görür?", why: "Kısa bir başlık uzaktan okunur ve dikkat çeker." },
    { q: "Bir hikâyenin bütünlüğü için hangisi gerekir?", o: ["Her rengin kullanılması", "Mesajın tek ve açık olması", "Çok fazla yazı olması"], a: 1, b: "ç", hint: "Okuyan mesajı hemen anlayabilmeli.", why: "Bütünlükte dört unsur da vardır ve mesaj tek ve açıktır." }
  ],

  crossword: [
    { a: "Problem", c: "Afişle çözmeye çalıştığımız gerçek hayat ..." },
    { a: "Kahraman", c: "Hikâyede \"Kim var?\" sorusunun cevabı" },
    { a: "Mekân", c: "Hikâyede \"Nerede geçiyor?\" sorusunun cevabı" },
    { a: "Olay", c: "Hikâyede \"Ne oluyor?\" sorusunun cevabı" },
    { a: "Mesaj", c: "Afişin izleyene söylemek istediği tek cümle" },
    { a: "Afiş", c: "Hikâyemizi görsele dönüştürdüğümüz ürün" },
    { a: "Başlık", c: "Afişin en üstündeki kısa, büyük yazı" },
    { a: "Kaynak", c: "Başkasının görselini kullanırsak yazdığımız bilgi" }
  ],

  assessment: {
    tool: "Kontrol listesi (afiş) ve akran değerlendirme",
    items: [
      "Afiş hazırlanabilecek bir gerçek hayat problemi seçer ve bir cümleyle anlatır. (a)",
      "Hikâyenin dört unsurunu belirler: kahramanlar, mekân, olay, mesaj. (b)",
      "Unsurları kapsayan kısa bir hikâye yazar ve onu başlık, görsel ve mesajla afişe dönüştürür. (c)",
      "Hikâyesini ve afişini bütünlük ve kullanışlılık açısından kontrol listesiyle değerlendirir. (ç)",
      "Afişini anlaşılır bir adla kaydeder, başkasının görselini kullandıysa kaynağını yazar. (BTY.5.2.3)",
      "Her ölçüt Evet / Kısmen / Henüz değil diye işaretlenir. Akran, arkadaşının afişindeki mesajı bir cümleyle söyler."
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Bahçeye atılan çöpler (2. slayt): bir afiş bunu değiştirebilir mi? Dersin konuları (3. slayt)." },
    { m: 10, h: "Gerçek hayat problemi", d: "Farkındalık konuları (4-5. slayt). Kısa etkinlik: herkes problemini bir cümleyle yazar (6. slayt)." },
    { m: 15, h: "Hikâye ve senaryo", d: "Dört unsur, örnek hikâye (7-9. slayt). Eşleştirme: bir gönüllü tahtada kartları sürükler (10. slayt)." },
    { m: 10, h: "Hikâyeyi değerlendirme", d: "Bütünlük ve kullanışlılık (11. slayt). Sunum sonundaki 4 soru ve öz değerlendirme (12-17. slayt)." },
    { part: "2. ders" },
    { m: 7, h: "Hikâyeden afişe", d: "Paint mi, Canva mı (18. slayt). Kurgu, örnek afiş, düzenleme işlemleri, yapay zekâ, dosya adı (19-24. slayt)." },
    { m: 25, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve afiş (laboratuvar), sınıfça afiş (tahta) ya da kâğıt afiş (bilgisayarsız sınıf). Kontrol listesi 25. slaytta." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],

  teacherNotes: [
    "Yıllık plana göre bu hafta BTY.5.2.3 (görsel dosyası geliştirebilme) de işlenir. Uygulama bölümündeki afiş çalışması ve kontrol listesi buna ayrılmıştır.",
    "Problem seçerken öğrencileri okul ve çevre gibi herkesin bildiği konulara yönlendirin. Siber zorbalık gibi konularda öğrencinin kendi yaşadığını anlatması beklenmez; bir öğrenci yaşadığı bir durumu anlatırsa rehberlik servisine yönlendirin.",
    "Canva ve yapay zekâ araçları internet ve hesap ister, 13 yaşından küçükler yalnızca öğretmen hesabıyla kullanabilir. Bu derste internetsiz programlar (Paint, Pinta, LibreOffice Draw) yeterlidir.",
    "Öğrenciler 9. haftada kaydettikleri resmi afişlerinde kullanabilir.",
    "Afişler sınıf panosunda sergilenebilir. Sergiden önce her öğrencinin adının dosya adında doğru yazıldığına bakın."
  ]
});
