/* 6. Sınıf · Tema 2 · BTY.6.2.10 Video dosyası geliştirebilme
   Süreç bileşenleri: a) tasarlanan hikâye/senaryo unsurlarından uyumlu bir video dosyası oluşturur  b) oluşturulan videoyu belirlenen ölçütler açısından değerlendirir
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik. Etkinlikte benzetim yok: önerilen programlar (OpenShot, Shotcut) ve adımlar.
   Slaytlar tools/deste/desteler/6-2-10-video-dosyasi.js destesinden çekilir: node tools/deste/cek.js 6-2-10-video-dosyasi */
BD.lesson({
  id: "6-2-10-video-dosyasi",
  grade: "6", theme: 2, week: 9,
  title: "Video Dosyamızı Oluşturalım",
  outcome: "BTY.6.2.10",
  covers: ["a", "b"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  activities: {
    lab: {
      title: "Hikâye tahtamızdan video oluşturuyoruz", b: ["a", "b"],
      goal: "Önerilen programlar: OpenShot ya da Shotcut (ücretsiz, üyeliksiz, Pardus ve Windows). Sıra arkadaşınla geçen hafta çizdiğiniz hikâye tahtasından kısa bir video oluşturun: çekimleri ya da öğretmenin paylaştığı görüntüleri sıraya dizin, kesin, yazı, geçiş ve müzik ekleyin, MP4 olarak kaydedin. Sonra ölçütlerle değerlendirin.",
      needs: ["Her iki öğrenciye bir bilgisayar", "OpenShot ya da Shotcut", "Çekim için okulun tableti ya da öğretmenin paylaştığı kısa video ve fotoğraflar", "Telifsiz müzik dosyası"],
      steps: [
        { t: "Video düzenleme programını aç ve yeni bir proje başlat.", pardus: "Uygulamalar menüsünden OpenShot'u (ya da Shotcut'ı) aç.", windows: "Başlat menüsünden OpenShot'u (ya da Shotcut'ı) aç." },
        { t: "Görüntüleri ve müziği içe aktar.", pardus: "OpenShot: Dosya → Dosyaları İçe Aktar. Shotcut: Dosya → Dosya Aç. Ortak klasördeki çekimleri ve müziği seç.", windows: "OpenShot: Dosya → Dosyaları İçe Aktar. Shotcut: Dosya → Dosya Aç. Ortak klasördeki çekimleri ve müziği seç." },
        "Klipleri hikâye tahtanızdaki sırayla zaman çizelgesine dizin.",
        "Her klibi hikâye tahtasındaki süresine göre kesin: oynatma çizgisini getirip klibi bölün, fazla parçayı silin.",
        "Başa kısa bir başlık, sona bitiş yazısı ekleyin (Başlık ya da Metin menüsü). 3-4 kelimeyi geçmesin.",
        "Klipler arasına tek türde, kısa bir geçiş ekleyin.",
        "Müziği ses izine koyun, sesini kısın; başını yavaşça açın, sonunu yavaşça kapatın.",
        { t: "Videoyu MP4 olarak dışa aktar.", pardus: "OpenShot: Dosya → Videoyu Dışa Aktar. Shotcut: Dışa Aktar düğmesi. Biçim MP4, kalite 720p. Belgeler klasörüne Sınıf_Adınız_Video adıyla kaydedin.", windows: "OpenShot: Dosya → Videoyu Dışa Aktar. Shotcut: Dışa Aktar düğmesi. Biçim MP4, kalite 720p. Belgeler klasörüne Sınıf_Adınız_Video adıyla kaydedin." },
        "Yan sıradaki ikiliyle videolarınızı izleyin. Ölçüt tablosunu doldurun: bir güzel yan, bir öneri söyleyin."
      ]
    },
    tahta: {
      title: "Videoyu tahtada birlikte kurguluyoruz", b: ["a", "b"],
      goal: "Sınıfça bir hikâye tahtasından kısa bir video kurgula ve ölçütlerle değerlendir.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Video programı kurulu öğretmen bilgisayarı", "Öğretmenin hazırladığı kısa okul görüntüleri"],
      steps: [
        "Öğretmen tahtada geçen haftanın örnek hikâye tahtasını (Okulumuzu tanıyalım) gösterir ve programı açar.",
        "Her karede bir sıra grubu hangi görüntünün geleceğini ve kaç saniye süreceğini söyler, öğretmen dizer ve keser.",
        "Sınıf başlık ve bitiş yazısını oylar, öğretmen ekler; müzik eklenir ve kısılır.",
        "Video MP4 olarak dışa aktarılıp izlenir; sıra grupları ölçüt tablosunu doldurur."
      ]
    },
    kagit: {
      title: "Video kurgu ve değerlendirme kâğıdı", b: ["a", "b"],
      goal: "Hikâye tahtasını zaman çizelgesine dönüştür ve bir videoyu ölçütlerle değerlendir.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem ve cetvel"],
      steps: [
        "Birinci bölümde video oluşturma adımlarını sıraya koy.",
        "İkinci bölümde hikâye tahtandaki kareleri zaman çizelgesine yerleştir: hangi saniyede hangi görüntü, yazı ve müzik.",
        "Üçüncü bölümde öğretmenin izlettiği videoyu ölçüt tablosuyla değerlendir."
      ],
      sheet: [
        { h: "1. Adımları sırala (1-5): Dışa aktar · İçe aktar · Kes · Yazı, geçiş, müzik ekle · Sıraya diz", type: "lines", n: 2 },
        { h: "2. Zaman çizelgesi (0-30 sn)", type: "table", head: ["İz", "0-6 sn", "6-12 sn", "12-18 sn", "18-24 sn", "24-30 sn"], rows: [["Video", "", "", "", "", ""], ["Yazı", "", "", "", "", ""], ["Müzik", "", "", "", "", ""]] },
        { h: "3. Ölçüt tablosu", type: "table", head: ["Ölçüt", "Tamam", "Geliştirilmeli"], rows: [["Kareler hikâye tahtasındaki sırada", "", ""], ["Görüntü net ve yatay", "", ""], ["Konuşma ve müzik dengeli", "", ""], ["60 saniyeyi geçmiyor", "", ""], ["Görünenlerin ve müziğin izni var", "", ""]] }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "Geçen haftanın hikâye tahtasından videoya (2. slayt). Öğrenciler defterlerindeki hikâye tahtasını açar. Hedefler (3. slayt)." },
    { m: 12, h: "Video dosyası oluşturma", d: "Çekim ipuçları (5. slayt), beş adım (6. slayt), yazı ve geçiş (7. slayt), proje dosyası ve MP4 (8. slayt), sorun ve çözüm eşleştirme (9. slayt)." },
    { m: 23, h: "Etkinlik 1", d: "İkililer programı açar, görüntüleri içe aktarıp hikâye tahtasındaki sırayla dizer ve keser. Çekim yapılacaksa okul bahçesinde 4-5 saniyelik kısa çekimler. Tahtalı sınıfta öğretmen tahtada sınıfla birlikte kurgular." },
    { part: "2. ders" },
    { m: 22, h: "Etkinlik 2", d: "İkililer yazı, geçiş ve müzik ekler, videoyu MP4 olarak dışa aktarır. Bilgisayarsız sınıfta çalışma kâğıdıyla zaman çizelgesi." },
    { m: 8, h: "Ölçütlerle değerlendirme", d: "Ölçütler (11. slayt) ve akran değerlendirme tablosu (12. slayt). İkililer videolarını yan sıradaki ikiliyle izleyip değerlendirir." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 5, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir." }
  ],
  assessment: {
    tool: "Akran değerlendirme tablosu ve öz değerlendirme",
    items: [
      "Hikâye tahtasındaki kareleri doğru sırayla dizip planlanan sürelere göre keser. (a)",
      "Videoya kısa yazılar, tek türde geçiş ve kısık müzik ekler. (a)",
      "Videoyu MP4 olarak ve anlamlı bir adla dışa aktarır. (a)",
      "Kendi videosunu ve arkadaşınınkini hikâye tahtasına uygunluk, görüntü, ses, süre, izin ve telif ölçütleriyle değerlendirir. (b)"
    ]
  },
  teacherNotes: [
    "Çekim için zaman ya da cihaz yoksa ortak klasöre okulun 6-8 kısa görüntüsünü ve fotoğrafını koyun; öğrenciler kendi hikâye tahtalarına uyanları seçer.",
    "Görüntülerde öğrencilerin yüzleri izinsiz yer almamalı. Okul bahçesi, koridor, kütüphane rafları gibi mekân çekimleri tercih edin.",
    "Eski bilgisayarlarda dışa aktarma uzun sürebilir: 720p ve 30 saniyelik video yeterlidir. Dışa aktarma sırasında ikililer ölçüt tablosuna başlayabilir.",
    "Bu derste Mini test yok. Ölçme akran değerlendirme tablosu, sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Geçen hafta hikâye tahtamızı çizdik. Bugün o kareler okulumuzu tanıtan gerçek bir videoya dönüşüyor.",

  // Slaytlar tools/deste ile çizildi (1600×900). Sorun ve çözüm eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 9. HAFTA. Video Dosyamızı Oluşturalım. Çekim · Kurgu · Dışa aktarma · Ölçütlerle değerlendirme." },
    { img: "02-dusunelim.png", alt: "GEÇEN HAFTA. Hikâye tahtamız hazır. Şimdi videoya dönüştürelim. Hikâye tahtası. Kareler, süreler, yazılar. Çekim. Her kareyi çek. Kurgu. Klipleri sıraya diz. Video dosyası. İzlet ve değerlendir. Bugün geçen hafta çizdiğimiz hikâye tahtasından bir video dosyası oluşturup ölçütlerle değerlendireceğiz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler yapacağız? Çek ve kurgula. Hikâye tahtasındaki kareleri birleştir. Dışa aktar. MP4 dosyası oluştur. Değerlendir. Ölçütlere göre kontrol et." },
    { img: "04-b1.png", alt: "1. Video Dosyası Oluşturma. Hikâye tahtasından videoya." },
    { img: "05-cekim-ipucu.png", alt: "ÇEKİM. İyi bir çekim için dört ipucu. Yatay tut. Telefonu ya da tableti yan çevir. Işığı arkana al. Pencereye karşı çekme. Sabit dur. Her çekim 4-5 saniye, kıpırdamadan. İzin al. Kimsenin yüzünü izinsiz çekme.", b: "a" },
    { img: "06-adimlar.png", alt: "KURGU. Hikâye tahtasından videoya beş adım. 1. İçe aktar. Çekimleri programa al. 2. Diz. Hikâye tahtasındaki sırayla. 3. Kes. Her kare kendi süresinde. 4. Ekle. Yazı, geçiş, müzik. 5. Dışa aktar. MP4 olarak kaydet.", b: "a" },
    { img: "07-yazi-gecis.png", alt: "YAZI VE GEÇİŞ. Az ama yerinde. Fazla. Her klip arasında farklı geçiş. Ekranda uzun cümleler. Müzik konuşmayı bastırıyor. Yerinde. Tek tür, kısa geçiş. Kısa başlık: 3-4 kelime. Müzik kısık, konuşma net.", b: "a" },
    { img: "08-bicim.png", alt: "DIŞA AKTARMA. Videoyu nasıl kaydederiz? Proje dosyası. Programın kendi dosyası. Sonra düzenlemeye devam etmek için. MP4. Her cihazda oynayan video. İzletmek ve paylaşmak için. Çözünürlük. 720p okul için yeterli; dosya küçük, dışa aktarma hızlı. Proje dosyası tek başına izlenmez. İzletmek için mutlaka MP4 olarak dışa aktarırız.", b: "a" },
    {eslestir: {ust: "SORUNU ÇÖZELİM",text: "Her sorunu **video programındaki çözümüyle** eşleştir.",pairs: [["Bir sahne çok uzun sürüyor","Klibi kes"],["Sahneler karışık sırada","Zaman çizelgesinde yeniden diz"],["İzleyen okulun adını bilmiyor","Başa yazı ekle"],["Arkadaşım videoyu açamıyor","MP4 olarak dışa aktar"]]},h: "Sorunu çözelim",b: "a"},
    { img: "10-b2.png", alt: "2. Ölçütlerle Değerlendirme. Videomuz amacına ulaştı mı?" },
    { img: "11-olcutler.png", alt: "ÖLÇÜTLER. Videoyu hangi ölçütlerle değerlendiririz? Hikâye tahtasına uygun. Kareler planlanan sırada mı? Görüntü. Net, yatay ve aydınlık mı? Ses. Konuşma ve müzik dengeli mi? Süre. 60 saniyeyi geçiyor mu? İzin ve telif. Görünenlerin izni, müziğin izni var mı? Amaç. İzleyen mesajı anladı mı?", b: "b" },
    { img: "12-puanlama.png", alt: "AKRAN DEĞERLENDİRMESİ. Arkadaşımızın videosunu izleyelim. Önce güzel olan bir şeyi söyleyelim, sonra bir öneri verelim: “Geçişler güzel, bahçe sahnesi biraz kısalabilir.”", b: "b" },
    { img: "13-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Telefonu dik tutup pencereye karşı","Telefonu yatay tutup ışığı arkaya alarak","Koşarken","Arkadaşlarımızın yüzünü izinsiz çekerek"],ok: 1,why: "Yatay, sabit ve ışığı arkaya alarak çekilen görüntü net ve aydınlık olur."},h: "İyi bir video çekimi nasıl yapılır?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Klibi kesmek","Yeni geçiş eklemek","Müziği açmak","Videoyu silmek"],ok: 0,why: "Uzun süren bir sahneyi kesme aracıyla kısaltırız."},h: "Bir sahne hikâye tahtasındakinden uzun sürüyorsa ne yaparız?",b: "a"},
    {soru: {ust: "SORU 3 / 4",opts: ["Proje dosyası olarak göndermek","Ekran fotoğrafı çekmek","MP4 olarak dışa aktarmak","Hiçbiri"],ok: 2,why: "MP4 her cihazda oynar; proje dosyası yalnızca düzenleme programında açılır."},h: "Videoyu arkadaşının izleyebilmesi için ne yaparız?"},
    {soru: {ust: "SORU 4 / 4",opts: ["Programın adı","Bilgisayarın rengi","Dosyanın boyutu","Görünenlerin izni alınmış mı?"],ok: 3,why: "Video hikâye tahtasına uygunluk, görüntü, ses, süre, izin ve telif, amaç ölçütleriyle değerlendirilir."},h: "Hangisi videoyu değerlendirme ölçütüdür?",b: "b"},
    { img: "18-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Hikâye tahtasındaki kareleri çekip sıraya dizebilirim. Videoya yazı, geçiş ve müzik ekleyebilirim. Videomu MP4 olarak dışa aktarabilirim. Videomu ve arkadaşımınkini ölçütlere göre değerlendirebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "Video dosyası oluşturma: <mark>içe aktar</mark> → hikâye tahtasındaki sırayla <mark>diz</mark> → <mark>kes</mark> → yazı, geçiş, müzik <mark>ekle</mark> → <mark>MP4</mark> olarak dışa aktar.", b: "a" },
    { t: "İyi çekim: telefonu <mark>yatay</mark> tut, ışığı <mark>arkana</mark> al, <mark>sabit</mark> dur, kimseyi <mark>izinsiz</mark> çekme.", b: "a" },
    { t: "<mark>Proje dosyası</mark> düzenlemeye devam etmek için, <mark>MP4</mark> izletmek ve paylaşmak içindir. Yazı ve geçiş <mark>az ama yerinde</mark> kullanılır.", b: "a" },
    { t: "Değerlendirme ölçütleri: <mark>hikâye tahtasına uygun</mark>, <mark>görüntü</mark>, <mark>ses</mark>, <mark>süre</mark>, <mark>izin ve telif</mark>, <mark>amaç</mark>.", b: "b" }
  ],
  defterSayfa: [
    { h: "Video dosyası oluşturma" },
    { alt: "Adımlar" },
    { ul: ["1. İçe aktar: çekimleri programa al.", "2. Diz: hikâye tahtasındaki sırayla zaman çizelgesine yerleştir.", "3. Kes: her kare kendi süresinde kalsın.", "4. Ekle: kısa yazı, tek türde geçiş, kısık müzik.", "5. Dışa aktar: MP4, anlamlı bir adla."] },
    { cols: [
      [{ alt: "İyi bir çekim için" }, { ul: ["Telefonu yatay tut", "Işığı arkana al", "4-5 saniye sabit dur", "Kimseyi izinsiz çekme"] }],
      [{ alt: "Kaydetme" }, { ul: ["Proje dosyası: düzenlemeye devam etmek için", "MP4: izletmek ve paylaşmak için", "720p okul için yeterli"] }]
    ] },
    { h: "Ölçütlerle değerlendirme" },
    { tablo: { bas: ["Ölçüt", "Soru"], satir: [
      ["Hikâye tahtasına uygun", "Kareler planlanan sırada mı?"],
      ["Görüntü", "Net, yatay ve aydınlık mı?"],
      ["Ses", "Konuşma ve müzik dengeli mi?"],
      ["Süre", "60 saniyeyi geçiyor mu?"],
      ["İzin ve telif", "Görünenlerin ve müziğin izni var mı?"],
      ["Amaç", "İzleyen mesajı anladı mı?"]
    ] } },
    { p: "Arkadaşımızı değerlendirirken önce güzel bir yanını, sonra bir öneri söyleriz: <b>\"Geçişler güzel, bahçe sahnesi biraz kısalabilir.\"</b>" }
  ]
});
