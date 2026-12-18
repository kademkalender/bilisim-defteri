/* 6. sınıf 7. hafta · BTY.6.2.7 Ses dosyası geliştirebilme (a, b) */
window.DESTE = { id: "6-2-7-ses-dosyasi", hafta: 7, slaytlar: [
  { tip: "kapak", ad: "kapak", baslik: "Ses Dosyamızı Oluşturalım", alt: "Kayıt · Kurgu · Dışa aktarma · Ölçütlerle değerlendirme", ill: "podcast" },
  { tip: "akis", ad: "dusunelim", ust: "Geçen hafta", baslik: "Senaryomuz hazır. Şimdi sese dönüştürelim.", adimlar: [
    { ill: "senaryo", b: "Senaryo", p: "Zaman, ses, söylenecek cümle", renk: "yellow" },
    { ill: "kayit", b: "Kayıt", p: "Konuşmayı kaydet", renk: "coral" },
    { ill: "zamancizelgesi", b: "Kurgu", p: "Sesleri sıraya diz", renk: "purple" },
    { ill: "radyo", b: "Ses dosyası", p: "Okul radyosunda çal", renk: "teal" }
  ], not: "Bugün geçen hafta yazdığımız senaryodan bir ses dosyası oluşturup ölçütlerle değerlendireceğiz." },
  { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler yapacağız?", kolon: 3, kartlar: [
    { ill: "mikrofon", b: "Kaydet ve kurgula", p: "Senaryodaki sesleri birleştir", renk: "coral" },
    { ill: "hoparlor", b: "Dışa aktar", p: "Uygun biçimde dosya oluştur", renk: "blue" },
    { ill: "terazi", b: "Değerlendir", p: "Ölçütlere göre kontrol et", renk: "green" }
  ] },
  { tip: "bolum", ad: "b1", no: 1, renk: "coral", baslik: "Ses Dosyası Oluşturma", alt: "Senaryodan ses dosyasına", ill: "kayit" },
  { tip: "kartlar", ad: "kayit-ipucu", ust: "Kayıt", baslik: "İyi bir kayıt için dört ipucu", b: "a", kolon: 4, kartlar: [
    { ill: "sessiz", b: "Sessiz ortam", p: "Kapı, pencere kapalı; sınıf sessiz", renk: "blue" },
    { ill: "mikrofon", b: "Bir karış uzaklık", p: "Mikrofona çok yakın ya da uzak durma", renk: "coral" },
    { ill: "iletisim", b: "Yavaş ve net", p: "Senaryodaki cümleyi okuyarak konuş", renk: "purple" },
    { ill: "kulaklik", b: "Deneme kaydı", p: "Önce 3 saniye kaydet ve dinle", renk: "teal" }
  ] },
  { tip: "akis", ad: "adimlar", ust: "Kurgu", baslik: "Senaryodaki sesleri birleştirme adımları", b: "a", adimlar: [
    { ill: "kayit", b: "1. Kaydet", p: "Konuşmayı kaydet, hataları kes", renk: "coral" },
    { ill: "nota", b: "2. Ekle", p: "Müzik ve efektleri kendi izine al", renk: "purple" },
    { ill: "zamancizelgesi", b: "3. Sırala", p: "Senaryodaki zamana taşı", renk: "yellow" },
    { ill: "sesseviye", b: "4. Dengele", p: "Müziği kıs, yavaşça aç ve kapat", renk: "blue" },
    { ill: "hoparlor", b: "5. Dışa aktar", p: "Ad ver, biçim seç", renk: "green" }
  ] },
  { tip: "karsi", ad: "denge", ust: "Ses dengesi", baslik: "Müzik konuşmayı bastırmasın", b: "a",
    sol: { renk: "coral", ill: "yanlis", b: "Dengesiz", maddeler: ["Müzik %100, konuşma duyulmuyor", "Müzik birden başlıyor", "Sonda müzik tek başına uzayıp gidiyor"] },
    sag: { renk: "green", ill: "tamam", b: "Dengeli", maddeler: ["Müzik %30-40, konuşma net", "Müzik yavaşça açılıyor", "Müzik konuşmayla birlikte bitiyor"] } },
  { tip: "kartlar", ad: "bicim", ust: "Dışa aktarma", baslik: "Hangi dosya biçimi?", b: "a", kolon: 3, kartlar: [
    { ill: "telefon", b: "MP3", p: "Küçük dosya, her cihazda çalar. Paylaşmak için", renk: "blue" },
    { ill: "kayit", b: "WAV", p: "Büyük dosya, kalite kaybı yok. Sonra düzenlemek için", renk: "purple" },
    { ill: "kilit", b: "OGG", p: "Küçük dosya, özgür biçim. Pardus'ta sorunsuz", renk: "teal" }
  ], not: "Dosyaya ne olduğunu anlatan bir ad verelim: kutuphane-haftasi.mp3" },
  { tip: "kartlar", ad: "telif", ust: "Müzik ve efektler", baslik: "Hangi müziği kullanabiliriz?", b: "a", kolon: 3, kartlar: [
    { ill: "tamam", b: "Kendi sesimiz", p: "Kendi kaydımız, kendi ritmimiz", renk: "green" },
    { ill: "guvenilir", b: "Telifsiz müzik", p: "Kullanım izni olan müzikler; kaynağı yazılır", renk: "teal" },
    { ill: "yanlis", b: "Ünlü şarkılar", p: "İzin almadan kullanılmaz", renk: "coral" }
  ] },
  { site: { eslestir: { ust: "ADIMLARI EŞLEŞTİRELİM", text: "Her sorunu **ses programındaki çözümüyle** eşleştir.", pairs: [["Müzik konuşmayı bastırıyor", "Müziğin seviyesini kıs"], ["Kayıtta bir yanlış cümle var", "O bölümü seçip sil"], ["Alkış duyurudan önce çalıyor", "Alkışı sona taşı"], ["Dosya telefonda çalınacak", "MP3 olarak dışa aktar"]] }, h: "Sorunu çözelim", b: "a" } },
  { tip: "bolum", ad: "b2", no: 2, renk: "green", baslik: "Ölçütlerle Değerlendirme", alt: "Ses dosyamız amacına ulaştı mı?", ill: "terazi" },
  { tip: "kartlar", ad: "olcutler", ust: "Ölçütler", baslik: "Ses dosyasını hangi ölçütlerle değerlendiririz?", b: "b", kolon: 3, kartlar: [
    { ill: "senaryo", b: "Senaryoya uygun", p: "Sesler senaryodaki sırada mı?", renk: "yellow" },
    { ill: "kulaklik", b: "Anlaşılır", p: "Konuşma net duyuluyor mu?", renk: "blue" },
    { ill: "sesseviye", b: "Dengeli", p: "Müzik konuşmayı bastırıyor mu?", renk: "purple" },
    { ill: "saat", b: "Süre", p: "30 saniyeyi geçiyor mu?", renk: "coral" },
    { ill: "guvenilir", b: "Telif", p: "Müziği kullanma iznimiz var mı?", renk: "teal" },
    { ill: "cocuklar", b: "Amaç", p: "Dinleyen ne yapacağını anladı mı?", renk: "green" }
  ] },
  { tip: "serbest", ad: "puanlama", ust: "Akran değerlendirmesi", baslik: "Arkadaşımızın ses dosyasını dinleyelim", b: "b", html: '<div style="background:#fff;border-radius:28px;overflow:hidden;font-size:26px"><table style="width:100%;border-collapse:collapse">' +
      '<tr style="background:#1B2440;color:#fff;font-family:Fredoka;font-size:28px"><th style="text-align:left;padding:16px 24px">Ölçüt</th><th style="padding:16px">Tamam</th><th style="padding:16px">Geliştirilmeli</th></tr>' +
      ["Sesler senaryodaki sırada", "Konuşma anlaşılır", "Müzik konuşmayı bastırmıyor", "30 saniyeyi geçmiyor", "Müziğin kullanım izni var"].map(function (m, i) {
        return '<tr style="background:' + (i % 2 ? "#F1F6F9" : "#fff") + '"><td style="padding:14px 24px;color:#1B2440">' + m + '</td><td style="text-align:center;color:#2F7F45;font-size:34px">☐</td><td style="text-align:center;color:#D94A2B;font-size:34px">☐</td></tr>';
      }).join("") + "</table></div>", not: "Önce güzel olan bir şeyi söyleyelim, sonra bir öneri verelim: \"Müzik güzel, biraz daha kısabilirsin.\"" },
  { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
  { site: { soru: { ust: "SORU 1 / 4", opts: ["Kalabalık koridorda", "Mikrofona yapışarak", "Sessiz bir odada, bir karış uzaktan", "Müzik çalarken"], ok: 2, why: "Sessiz ortam ve mikrofona bir karış uzaklık net bir kayıt sağlar." }, h: "İyi bir konuşma kaydı nasıl yapılır?", b: "a" } },
  { site: { soru: { ust: "SORU 2 / 4", opts: ["Müziği kısmak", "Konuşmayı silmek", "Müziği %100 yapmak", "Dosyayı WAV yapmak"], ok: 0, why: "Müziğin seviyesini kısarsak konuşma net duyulur." }, h: "Fon müziği konuşmayı bastırıyorsa ne yaparız?", b: "a" } },
  { site: { soru: { ust: "SORU 3 / 4", opts: ["WAV", "MP3", "Hiçbiri", "Ses dosyası paylaşılamaz"], ok: 1, why: "MP3 küçük bir dosyadır ve neredeyse her cihazda çalar." }, h: "Ses dosyasını telefonla paylaşmak için hangi biçim uygundur?" } },
  { site: { soru: { ust: "SORU 4 / 4", opts: ["Dosyanın adı uzun mu?", "Bilgisayar yeni mi?", "Mikrofon pahalı mı?", "Sesler senaryodaki sırada mı?"], ok: 3, why: "Ses dosyası senaryoya uygunluk, anlaşılırlık, denge, süre ve telif ölçütleriyle değerlendirilir." }, h: "Hangisi ses dosyasını değerlendirme ölçütüdür?", b: "b" } },
  { tip: "oz", ad: "oz", maddeler: ["Senaryodaki konuşma, müzik ve efektleri birleştirip ses dosyası oluşturabilirim.", "Müziğin seviyesini ayarlayıp yavaşça açıp kapatabilirim.", "Ses dosyamı uygun biçimde dışa aktarabilirim.", "Ses dosyamı ve arkadaşımınkini ölçütlere göre değerlendirebilirim."] }
] };
