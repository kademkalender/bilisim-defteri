/* 6. sınıf 2. hafta · BTY.6.1.2 Bilişim teknolojinin gelecekteki durumlarına yönelik çıkarım yapabilme (a, b, c, ç, d) */
window.DESTE = { id: "6-1-2-bt-gelecegi", hafta: 2, slaytlar: [
  { tip: "kapak", ad: "kapak", baslik: "Bilişim Teknolojilerinin Geleceği", alt: "Dünden bugüne gelişim · Geleceğin örüntüleri · Bugün ve gelecek · Toplum üzerindeki etkiler", ill: "roket" },
  { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Telefon 40 yılda nasıl değişti? 20 yıl sonra nasıl olacak?", adimlar: [
    { ill: "eskitelefon", b: "Kablolu telefon", p: "Evde, duvara bağlı", renk: "yellow" },
    { ill: "telefon", b: "Akıllı telefon", p: "Cebimizde, internete bağlı", renk: "blue" },
    { ill: "soru", b: "20 yıl sonra?", p: "Sence nasıl olacak?", renk: "purple" }
  ], not: "Geçmişe bakarak geleceği tahmin edebilir miyiz? Bugün bunu deneyeceğiz." },
  { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
    { ill: "kumsaati", b: "Gelişim ve varsayım", p: "Geçmişe bakıp geleceği tahmin etmek", renk: "coral" },
    { ill: "grafik", b: "Örüntüler", p: "Teknoloji hep hangi yöne değişiyor?", renk: "teal" },
    { ill: "terazi", b: "Karşılaştırma", p: "Bugün ve gelecekte olası durumlar", renk: "purple" },
    { ill: "sehir", b: "Toplum", p: "Olası etkiler, önermeler ve değerlendirme", renk: "green" }
  ] },
  { tip: "bolum", ad: "b1", no: 1, renk: "coral", baslik: "Dünden Bugüne", alt: "Gelişime bakıp varsayımda bulunalım", ill: "kumsaati" },
  { tip: "akis", ad: "bilgisayar", ust: "Gelişim", baslik: "Bilgisayarlar nasıl değişti?", b: "a", adimlar: [
    { ill: "sanayi", b: "Oda büyüklüğünde", p: "İlk bilgisayarlar bir odayı doldururdu", renk: "yellow" },
    { ill: "eskipc", b: "Masaüstü", p: "Evlere ve okullara girdi", renk: "coral" },
    { ill: "ekran", b: "Dizüstü ve tablet", p: "Çantada taşınır oldu", renk: "teal" },
    { ill: "saat", b: "Saat ve gözlük", p: "Üzerimizde taşıyoruz", renk: "purple" }
  ], not: "Her adımda daha küçük, daha hızlı ve daha çok kişinin kullanabileceği hâle geldi." },
  { tip: "yan", ad: "varsayim", ust: "Gelişim", baslik: "Varsayım nedir?", b: "a", ill: "dusunce", tanimlar: [
    { t: "<b>Varsayım</b>, geçmişte olan değişimlere bakarak gelecekte ne olabileceğine dair yaptığımız tahmindir. Kesin değildir, doğru da çıkabilir yanlış da." },
    { t: "<b>Kalıp:</b> \"Bilgisayarlar hep küçüldüğüne göre, gelecekte <b>gözlüğe sığan</b> bilgisayarlar yaygınlaşabilir.\"", renk: "teal" },
    { t: "İyi bir varsayım <b>bir kanıta dayanır</b>: \"... olduğuna göre ... olabilir.\"", renk: "purple" }
  ] },
  { tip: "bolum", ad: "b2", no: 2, renk: "teal", baslik: "Geleceğin Örüntüleri", alt: "Teknoloji hep hangi yöne değişiyor?", ill: "grafik" },
  { tip: "kartlar", ad: "oruntuler", ust: "Örüntüler", baslik: "Teknoloji hep bu yönlerde değişiyor", b: "b", kolon: 3, yatay: true, kartlar: [
    { ill: "telefon", b: "Küçülüyor", p: "Odadan cebe, cepten bileğe", renk: "coral" },
    { ill: "hizli", b: "Hızlanıyor", p: "Günler süren iş saniyede biter", renk: "yellow" },
    { ill: "yapayzeka", b: "Akıllanıyor", p: "Cihazlar öğreniyor, tahmin ediyor", renk: "purple" },
    { ill: "nesneler", b: "Bağlanıyor", p: "Her şey internete bağlanıyor", renk: "teal" },
    { ill: "robot", b: "Kendi kendine çalışıyor", p: "Sürücüsüz araç, robot süpürge", renk: "blue" },
    { ill: "cocuklar", b: "Herkese ulaşıyor", p: "Daha ucuz, daha çok kişi kullanıyor", renk: "green" }
  ], not: "Örüntü, tekrar eden bir değişimdir. Örüntüleri bilirsek geleceği daha iyi tahmin ederiz." },
  { site: { eslestir: { ust: "ÖRÜNTÜLERİ EŞLEŞTİRELİM", text: "Her örneği **hangi örüntüye** uyduğuyla eşleştir.", pairs: [["Akıllı saat", "Küçülüyor"], ["Sürücüsüz araç", "Kendi kendine çalışıyor"], ["Akıllı buzdolabı", "Bağlanıyor"], ["Sesli asistan", "Akıllanıyor"], ["Saniyede inen film", "Hızlanıyor"]] }, h: "Örüntüleri eşleştirelim", b: "b" } },
  { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Bugün ve Gelecek", alt: "Olası durumları karşılaştıralım", ill: "terazi" },
  { tip: "karsi", ad: "okul", ust: "Karşılaştırma", baslik: "Okul: bugün ve gelecekte", b: "c",
    sol: { renk: "blue", ill: "sinif", b: "Bugün", maddeler: ["Etkileşimli tahta ve kitap", "Herkes aynı konuyu aynı hızda işler", "Ödev kâğıtta ya da bilgisayarda", "Müze gezisi için yolculuk"] },
    sag: { renk: "purple", ill: "vr", b: "Gelecekte olabilir", maddeler: ["Sanal gerçeklikle ders", "Yapay zekâ herkese kendi hızında konu anlatır", "Ödevini sesli anlatırsın", "Sınıftan çıkmadan dünyayı gezersin"] },
    not: "Gelecek kesin değildir. \"Olabilir\" deriz; çünkü bunlar varsayımdır." },
  { tip: "karsi", ad: "saglik-ulasim", ust: "Karşılaştırma", baslik: "Sağlık ve ulaşım: bugün ve gelecekte", b: "c",
    sol: { renk: "coral", ill: "saglik", b: "Sağlık", maddeler: ["Bugün: Hastaneye gidip sıra bekleriz", "Gelecekte: Akıllı saat hastalığı erkenden fark edebilir", "Bugün: Doktor ameliyatı yapar", "Gelecekte: Robotlar doktora daha çok yardım edebilir"] },
    sag: { renk: "yellow", ill: "otonom", b: "Ulaşım", maddeler: ["Bugün: Arabayı sürücü kullanır", "Gelecekte: Araçlar kendi kendine gidebilir", "Bugün: Kargo günler sonra gelir", "Gelecekte: Uçan araçlar dakikalar içinde getirebilir"] } },
  { tip: "bolum", ad: "b4", no: 4, renk: "green", baslik: "Toplum ve Gelecek", alt: "Olası etkiler, önermeler, değerlendirme", ill: "sehir" },
  { tip: "karsi", ad: "etkiler", ust: "Toplum üzerindeki etkiler", baslik: "Her yenilik toplumu iki yönden etkileyebilir", b: "ç",
    sol: { renk: "green", ill: "tamam", b: "Olası olumlu etkiler", maddeler: ["Hastalıklar erken fark edilir", "Uzaktaki öğrenciler de iyi eğitim alır", "Trafik kazaları azalır", "Engelli bireyler daha kolay yaşar"] },
    sag: { renk: "coral", ill: "yanlis", b: "Olası olumsuz etkiler", maddeler: ["Bazı meslekler kaybolabilir", "Kişisel veriler tehlikeye girebilir", "İnsanlar daha az hareket edebilir", "Teknolojiye ulaşamayanlar geride kalabilir"] } },
  { tip: "kartlar", ad: "onerme", ust: "Önerme", baslik: "Önerme nasıl kurulur?", b: "ç", kolon: 3, kartlar: [
    { ill: "oneri", b: "1. Olası gelişme", p: "\"Gelecekte sürücüsüz araçlar yaygınlaşırsa...\"", renk: "blue" },
    { ill: "sehir", b: "2. Topluma etkisi", p: "\"...şoförlük yapan kişiler işsiz kalabilir.\"", renk: "coral" },
    { ill: "ampul", b: "3. Öneri", p: "\"Bu yüzden onlara yeni meslek kursları açılmalı.\"", renk: "green" }
  ], not: "Önerme: \"Gelecekte ... olursa, toplumda ... olabilir. Bu yüzden ... .\"" },
  { tip: "kartlar", ad: "degerlendir", ust: "Değerlendirme", baslik: "Bir gelişmeyi değerlendirirken sor", b: "d", kolon: 4, kartlar: [
    { ill: "cocuklar", b: "Kime yarar?", p: "Kimin hayatını kolaylaştırır?", renk: "green" },
    { ill: "kilit", b: "Kime zarar verebilir?", p: "Kimin işini ya da verisini tehlikeye atar?", renk: "coral" },
    { ill: "terazi", b: "Adil mi?", p: "Herkes ulaşabilir mi?", renk: "purple" },
    { ill: "cevre", b: "Çevreye etkisi?", p: "Enerji ve atık ne olur?", renk: "teal" }
  ], not: "Yararları ve zararları tartıp karar veririz: Bu gelişme toplum için iyi mi, nelere dikkat edilmeli?" },
  { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
  { site: { soru: { ust: "SORU 1 / 4", opts: ["Bilgisayarlar hiç değişmeyecek", "Bilgisayarlar hep küçüldüğüne göre gelecekte daha da küçülebilir", "Bilgisayarlar kesinlikle yok olacak", "Bilgisayarlar yeniden oda büyüklüğünde olacak"], ok: 1, why: "İyi bir varsayım geçmişteki değişime dayanır: Bilgisayarlar odadan cebe hep küçüldü, öyleyse küçülmeye devam edebilir." }, h: "Hangisi geçmişteki gelişime dayanan bir varsayımdır?", b: "a" } },
  { site: { soru: { ust: "SORU 2 / 4", opts: ["Kendi kendine çalışıyor", "Küçülüyor", "Bağlanıyor", "Ucuzluyor"], ok: 2, why: "Lamba, buzdolabı ve saat internete bağlanıp birbiriyle haberleşiyor. Bu, \"bağlanıyor\" örüntüsüdür." }, h: "Lamba, buzdolabı ve saatin internete bağlanması hangi örüntüye örnektir?", b: "b" } },
  { site: { soru: { ust: "SORU 3 / 4", opts: ["Bugün de gelecekte de ders hep aynı hızda işlenir", "Bugün yapay zekâ ders anlatır, gelecekte öğretmen anlatacak", "Bugün herkes aynı hızda işler, gelecekte herkes kendi hızında öğrenebilir", "Gelecekte okul olmayacak"], ok: 2, why: "Karşılaştırmada bugünkü durumu gelecekteki olası durumla yan yana koyarız. Gelecek için \"olabilir\" deriz." }, h: "Hangisi okul için doğru bir bugün-gelecek karşılaştırmasıdır?", b: "c" } },
  { site: { soru: { ust: "SORU 4 / 4", opts: ["Robotlar güzeldir.", "Gelecekte robotlar fabrikada çalışırsa bazı işçiler işsiz kalabilir; bu yüzden yeni meslekler öğretilmeli.", "Robotları sevmiyorum.", "Robotlar çok pahalıdır."], ok: 1, why: "Önermede olası gelişme, toplum üzerindeki etkisi ve bir öneri birlikte bulunur." }, h: "Hangisi toplum üzerindeki etkiye ilişkin bir önermedir?", b: "ç" } },
  { tip: "oz", ad: "oz", maddeler: ["Teknolojinin gelişimine bakarak bir varsayımda bulunabilirim.", "Küçülme, akıllanma, bağlanma gibi örüntüleri sayabilirim.", "Bir alanda bugünü ve olası geleceği karşılaştırabilirim.", "Bir gelişmenin topluma etkisi için önerme kurup değerlendirebilirim."] }
] };
