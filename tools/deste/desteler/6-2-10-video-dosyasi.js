/* 6. sınıf 9. hafta · BTY.6.2.10 Video dosyası geliştirebilme (a, b) */
window.DESTE = { id: "6-2-10-video-dosyasi", hafta: 9, slaytlar: [
  { tip: "kapak", ad: "kapak", baslik: "Video Dosyamızı Oluşturalım", alt: "Çekim · Kurgu · Dışa aktarma · Ölçütlerle değerlendirme", ill: "kamera" },
  { tip: "akis", ad: "dusunelim", ust: "Geçen hafta", baslik: "Hikâye tahtamız hazır. Şimdi videoya dönüştürelim.", adimlar: [
    { ill: "hikayetahtasi", b: "Hikâye tahtası", p: "Kareler, süreler, yazılar", renk: "yellow" },
    { ill: "kamera", b: "Çekim", p: "Her kareyi çek", renk: "teal" },
    { ill: "zamancizelgesi", b: "Kurgu", p: "Klipleri sıraya diz", renk: "purple" },
    { ill: "film", b: "Video dosyası", p: "İzlet ve değerlendir", renk: "coral" }
  ], not: "Bugün geçen hafta çizdiğimiz hikâye tahtasından bir video dosyası oluşturup ölçütlerle değerlendireceğiz." },
  { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler yapacağız?", kolon: 3, kartlar: [
    { ill: "kamera", b: "Çek ve kurgula", p: "Hikâye tahtasındaki kareleri birleştir", renk: "teal" },
    { ill: "oynat", b: "Dışa aktar", p: "MP4 dosyası oluştur", renk: "blue" },
    { ill: "terazi", b: "Değerlendir", p: "Ölçütlere göre kontrol et", renk: "green" }
  ] },
  { tip: "bolum", ad: "b1", no: 1, renk: "teal", baslik: "Video Dosyası Oluşturma", alt: "Hikâye tahtasından videoya", ill: "klaket" },
  { tip: "kartlar", ad: "cekim-ipucu", ust: "Çekim", baslik: "İyi bir çekim için dört ipucu", b: "a", kolon: 4, kartlar: [
    { ill: "telefon", b: "Yatay tut", p: "Telefonu ya da tableti yan çevir", renk: "blue" },
    { ill: "ampul", b: "Işığı arkana al", p: "Pencereye karşı çekme", renk: "yellow" },
    { ill: "kumsaati", b: "Sabit dur", p: "Her çekim 4-5 saniye, kıpırdamadan", renk: "purple" },
    { ill: "kilit", b: "İzin al", p: "Kimsenin yüzünü izinsiz çekme", renk: "coral" }
  ] },
  { tip: "akis", ad: "adimlar", ust: "Kurgu", baslik: "Hikâye tahtasından videoya beş adım", b: "a", adimlar: [
    { ill: "kitaplik", b: "1. İçe aktar", p: "Çekimleri programa al", renk: "yellow" },
    { ill: "zamancizelgesi", b: "2. Diz", p: "Hikâye tahtasındaki sırayla", renk: "blue" },
    { ill: "makas", b: "3. Kes", p: "Her kare kendi süresinde", renk: "coral" },
    { ill: "yazi", b: "4. Ekle", p: "Yazı, geçiş, müzik", renk: "purple" },
    { ill: "oynat", b: "5. Dışa aktar", p: "MP4 olarak kaydet", renk: "green" }
  ] },
  { tip: "karsi", ad: "yazi-gecis", ust: "Yazı ve geçiş", baslik: "Az ama yerinde", b: "a",
    sol: { renk: "coral", ill: "yanlis", b: "Fazla", maddeler: ["Her klip arasında farklı geçiş", "Ekranda uzun cümleler", "Müzik konuşmayı bastırıyor"] },
    sag: { renk: "green", ill: "tamam", b: "Yerinde", maddeler: ["Tek tür, kısa geçiş", "Kısa başlık: 3-4 kelime", "Müzik kısık, konuşma net"] } },
  { tip: "kartlar", ad: "bicim", ust: "Dışa aktarma", baslik: "Videoyu nasıl kaydederiz?", b: "a", kolon: 3, kartlar: [
    { ill: "film", b: "Proje dosyası", p: "Programın kendi dosyası. Sonra düzenlemeye devam etmek için", renk: "purple" },
    { ill: "oynat", b: "MP4", p: "Her cihazda oynayan video. İzletmek ve paylaşmak için", renk: "blue" },
    { ill: "ekran", b: "Çözünürlük", p: "720p okul için yeterli; dosya küçük, dışa aktarma hızlı", renk: "teal" }
  ], not: "Proje dosyası tek başına izlenmez. İzletmek için mutlaka MP4 olarak dışa aktarırız." },
  { site: { eslestir: { ust: "SORUNU ÇÖZELİM", text: "Her sorunu **video programındaki çözümüyle** eşleştir.", pairs: [["Bir sahne çok uzun sürüyor", "Klibi kes"], ["Sahneler karışık sırada", "Zaman çizelgesinde yeniden diz"], ["İzleyen okulun adını bilmiyor", "Başa yazı ekle"], ["Arkadaşım videoyu açamıyor", "MP4 olarak dışa aktar"]] }, h: "Sorunu çözelim", b: "a" } },
  { tip: "bolum", ad: "b2", no: 2, renk: "green", baslik: "Ölçütlerle Değerlendirme", alt: "Videomuz amacına ulaştı mı?", ill: "terazi" },
  { tip: "kartlar", ad: "olcutler", ust: "Ölçütler", baslik: "Videoyu hangi ölçütlerle değerlendiririz?", b: "b", kolon: 3, kartlar: [
    { ill: "hikayetahtasi", b: "Hikâye tahtasına uygun", p: "Kareler planlanan sırada mı?", renk: "yellow" },
    { ill: "kamera", b: "Görüntü", p: "Net, yatay ve aydınlık mı?", renk: "teal" },
    { ill: "kulaklik", b: "Ses", p: "Konuşma ve müzik dengeli mi?", renk: "purple" },
    { ill: "saat", b: "Süre", p: "60 saniyeyi geçiyor mu?", renk: "coral" },
    { ill: "kilit", b: "İzin ve telif", p: "Görünenlerin izni, müziğin izni var mı?", renk: "blue" },
    { ill: "cocuklar", b: "Amaç", p: "İzleyen mesajı anladı mı?", renk: "green" }
  ] },
  { tip: "serbest", ad: "puanlama", ust: "Akran değerlendirmesi", baslik: "Arkadaşımızın videosunu izleyelim", b: "b", html: '<div style="background:#fff;border-radius:28px;overflow:hidden;font-size:26px"><table style="width:100%;border-collapse:collapse">' +
      '<tr style="background:#1B2440;color:#fff;font-family:Fredoka;font-size:28px"><th style="text-align:left;padding:16px 24px">Ölçüt</th><th style="padding:16px">Tamam</th><th style="padding:16px">Geliştirilmeli</th></tr>' +
      ["Kareler hikâye tahtasındaki sırada", "Görüntü net ve yatay", "Konuşma ve müzik dengeli", "60 saniyeyi geçmiyor", "Görünenlerin ve müziğin izni var"].map(function (m, i) {
        return '<tr style="background:' + (i % 2 ? "#F1F6F9" : "#fff") + '"><td style="padding:14px 24px;color:#1B2440">' + m + '</td><td style="text-align:center;color:#2F7F45;font-size:34px">☐</td><td style="text-align:center;color:#D94A2B;font-size:34px">☐</td></tr>';
      }).join("") + "</table></div>", not: "Önce güzel olan bir şeyi söyleyelim, sonra bir öneri verelim: \"Geçişler güzel, bahçe sahnesi biraz kısalabilir.\"" },
  { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
  { site: { soru: { ust: "SORU 1 / 4", opts: ["Telefonu dik tutup pencereye karşı", "Telefonu yatay tutup ışığı arkaya alarak", "Koşarken", "Arkadaşlarımızın yüzünü izinsiz çekerek"], ok: 1, why: "Yatay, sabit ve ışığı arkaya alarak çekilen görüntü net ve aydınlık olur." }, h: "İyi bir video çekimi nasıl yapılır?", b: "a" } },
  { site: { soru: { ust: "SORU 2 / 4", opts: ["Klibi kesmek", "Yeni geçiş eklemek", "Müziği açmak", "Videoyu silmek"], ok: 0, why: "Uzun süren bir sahneyi kesme aracıyla kısaltırız." }, h: "Bir sahne hikâye tahtasındakinden uzun sürüyorsa ne yaparız?", b: "a" } },
  { site: { soru: { ust: "SORU 3 / 4", opts: ["Proje dosyası olarak göndermek", "Ekran fotoğrafı çekmek", "MP4 olarak dışa aktarmak", "Hiçbiri"], ok: 2, why: "MP4 her cihazda oynar; proje dosyası yalnızca düzenleme programında açılır." }, h: "Videoyu arkadaşının izleyebilmesi için ne yaparız?" } },
  { site: { soru: { ust: "SORU 4 / 4", opts: ["Programın adı", "Bilgisayarın rengi", "Dosyanın boyutu", "Görünenlerin izni alınmış mı?"], ok: 3, why: "Video hikâye tahtasına uygunluk, görüntü, ses, süre, izin ve telif, amaç ölçütleriyle değerlendirilir." }, h: "Hangisi videoyu değerlendirme ölçütüdür?", b: "b" } },
  { tip: "oz", ad: "oz", maddeler: ["Hikâye tahtasındaki kareleri çekip sıraya dizebilirim.", "Videoya yazı, geçiş ve müzik ekleyebilirim.", "Videomu MP4 olarak dışa aktarabilirim.", "Videomu ve arkadaşımınkini ölçütlere göre değerlendirebilirim."] }
] };
