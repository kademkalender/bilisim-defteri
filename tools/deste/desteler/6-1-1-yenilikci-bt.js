/* 6. sınıf 1. hafta · BTY.6.1.1 Yenilikçi bilişim teknolojilerini sınıflandırabilme (a, b, c) */
window.DESTE = { id: "6-1-1-yenilikci-bt", hafta: 1, slaytlar: [
  { tip: "kapak", ad: "kapak", baslik: "Yenilikçi Bilişim Teknolojileri", alt: "Yenilikçi teknoloji nedir · Örnekler · Hayatımızı nasıl kolaylaştırır · Kullanım alanları", ill: "vr" },
  { tip: "kartlar", ad: "dusunelim", ust: "Düşünelim", baslik: "Bunlardan hangilerini gördün ya da duydun?", kolon: 3, yatay: true, kartlar: [
    { ill: "saat", b: "Akıllı saat", renk: "coral" }, { ill: "vr", b: "Sanal gerçeklik gözlüğü", renk: "purple" }, { ill: "robot", b: "Robot", renk: "blue" },
    { ill: "drone", b: "İnsansız hava aracı", renk: "teal" }, { ill: "otonom", b: "Sürücüsüz araç", renk: "green" }, { ill: "yazici3d", b: "3B yazıcı", renk: "yellow" }
  ], not: "Hangileri senin doğduğun yıllarda yoktu? Bugün bu yeni teknolojileri tanıyacağız." },
  { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
    { ill: "ampul", b: "Yenilikçi teknoloji", p: "Ne demek, nasıl anlaşılır?", renk: "coral" },
    { ill: "ar", b: "Örnekler", p: "AR, VR, yapay zekâ, nesnelerin interneti ve dahası", renk: "teal" },
    { ill: "akilliev", b: "Hayatı kolaylaştırma", p: "Bu teknolojiler işimizi nasıl kolaylaştırıyor?", renk: "purple" },
    { ill: "saglik", b: "Kullanım alanları", p: "Sağlık, eğitim, ulaşım ve daha fazlası", renk: "green" }
  ] },
  { tip: "bolum", ad: "b1", no: 1, renk: "coral", baslik: "Yenilikçi Bilişim Teknolojileri", alt: "Yeni teknolojiler nedir, hangileri var?", ill: "ampul" },
  { tip: "yan", ad: "tanim", ust: "Yenilikçi teknoloji", baslik: "Yenilikçi bilişim teknolojisi nedir?", b: "a", ill: "telefon", tanimlar: [
    { t: "<b>Yenilikçi bilişim teknolojileri</b>, bir işi eskisinden daha hızlı, daha kolay ya da farklı bir yolla yapmamızı sağlayan yeni teknolojilerdir." },
    { t: "<b>Örnek:</b> Eskiden yol bulmak için kâğıt harita kullanılırdı. Bugün telefondaki harita uygulaması en kısa yolu anında bulur.", renk: "teal" },
    { t: "Yenilikçi teknolojiler <b>sürekli değişir</b>: Bugün yeni olan, birkaç yıl sonra sıradan olur.", renk: "purple" }
  ] },
  { tip: "karsi", ad: "ar-vr", ust: "Yenilikçi teknoloji", baslik: "Artırılmış gerçeklik ve sanal gerçeklik", b: "a",
    sol: { renk: "teal", ill: "ar", b: "Artırılmış gerçeklik (AR)", p: "Gerçek dünyanın üstüne dijital görüntü ekler.", maddeler: ["Gerçek dünyayı görmeye devam ederiz", "Telefon ya da tabletle kullanılır", "Örnek: Odaya sanal koltuk yerleştirmek"] },
    sag: { renk: "purple", ill: "vr", b: "Sanal gerçeklik (VR)", p: "Bizi tamamen dijital bir dünyaya götürür.", maddeler: ["Gerçek dünyayı görmeyiz", "Özel bir gözlükle kullanılır", "Örnek: Sınıftan çıkmadan müze gezmek"] } },
  { tip: "kartlar", ad: "yz-iot", ust: "Yenilikçi teknoloji", baslik: "Akıllı ve bağlantılı teknolojiler", b: "a", kolon: 3, kartlar: [
    { ill: "yapayzeka", b: "Yapay zekâ", p: "Örneklerden öğrenip tahmin yapan bilgisayar sistemleridir. Örnek: anlık çeviri, sesli asistan.", renk: "blue" },
    { ill: "nesneler", b: "Nesnelerin interneti", p: "İnternete bağlanıp birbirleriyle haberleşen eşyalardır. Örnek: telefondan açılan akıllı lamba.", renk: "yellow" },
    { ill: "bulut", b: "Bulut bilişim", p: "Dosyaları internetteki bilgisayarlarda saklamaktır. İnternet olan her yerden ulaşılır.", renk: "teal" }
  ] },
  { tip: "kartlar", ad: "cihazlar", ust: "Yenilikçi teknoloji", baslik: "Giyilebilir, üretilebilir, uçabilir", b: "a", kolon: 4, kartlar: [
    { ill: "saat", b: "Giyilebilir teknoloji", p: "Üzerimizde taşıdığımız akıllı cihazlar: akıllı saat, bileklik.", renk: "coral" },
    { ill: "robot", b: "Robotlar", p: "Tekrar eden ya da tehlikeli işleri yapan makineler.", renk: "blue" },
    { ill: "yazici3d", b: "3B yazıcı", p: "Bilgisayarda çizilen nesneyi katman katman üretir.", renk: "purple" },
    { ill: "drone", b: "İnsansız hava aracı", p: "Uzaktan yönetilen uçan araç: haritalama, kargo, kurtarma.", renk: "green" }
  ] },
  { site: { eslestir: { ust: "KAVRAMLARI EŞLEŞTİRELİM", text: "Her teknolojiyi **ne yaptığıyla** eşleştir.", pairs: [["AR", "Gerçeğe dijital ekler"], ["VR", "Tamamen dijital dünya"], ["Yapay zekâ", "Örneklerden öğrenir"], ["Nesnelerin interneti", "Eşyalar haberleşir"], ["Bulut bilişim", "İnternette saklar"], ["3B yazıcı", "Katman katman üretir"]] }, h: "Kavramları eşleştirelim", b: "a" } },
  { tip: "bolum", ad: "b2", no: 2, renk: "teal", baslik: "Hayatımızı Nasıl Kolaylaştırıyor?", alt: "Eskiden ve bugün", ill: "akilliev" },
  { tip: "karsi", ad: "eskiden-bugun", ust: "Günlük hayat", baslik: "Eskiden nasıldı, bugün nasıl?", b: "b",
    sol: { renk: "yellow", ill: "eskitelefon", b: "Eskiden", maddeler: ["Yolu kâğıt haritadan bulurduk", "Bilmediğimiz dili sözlükten çevirirdik", "Nabzımızı doktorda ölçtürürdük", "Fotoğraflar albümde saklanırdı"] },
    sag: { renk: "green", ill: "telefon", b: "Bugün", maddeler: ["Harita uygulaması en kısa yolu bulur", "Çeviri uygulaması anında çevirir", "Akıllı saat nabzı her an ölçer", "Fotoğraflar bulutta saklanır"] },
    not: "Yenilikçi teknolojiler bize zaman kazandırır, işimizi kolaylaştırır ve yeni şeyler yapmamızı sağlar." },
  { tip: "kartlar", ad: "kolaylik", ust: "Günlük hayat", baslik: "Hangi işi kolaylaştırıyor?", b: "b", kolon: 2, yatay: true, kartlar: [
    { ill: "akilliev", b: "Akıllı ev", p: "Evden çıkarken açık kalan ışıkları telefondan kapatırız. Enerji tasarrufu sağlar.", renk: "coral" },
    { ill: "saat", b: "Akıllı saat", p: "Adımlarımızı ve nabzımızı ölçer. Sağlığımızı takip etmemize yardım eder.", renk: "teal" },
    { ill: "ar", b: "AR ders kitabı", p: "Kitaptaki kalp ekranda üç boyutlu canlanır. Konuyu daha kolay anlarız.", renk: "purple" },
    { ill: "drone", b: "İnsansız hava aracı", p: "Ulaşılması zor yere ilaç taşır. Kurtarma çalışmalarında zaman kazandırır.", renk: "green" }
  ] },
  { tip: "karsi", ad: "iki-yuz", ust: "Günlük hayat", baslik: "Her teknolojinin iki yüzü var", b: "b",
    sol: { renk: "green", ill: "tamam", b: "Kolaylıklar", maddeler: ["Zaman kazandırır", "Sağlığımızı takip eder", "Öğrenmeyi eğlenceli yapar", "Uzaktakilere ulaştırır"] },
    sag: { renk: "coral", ill: "kilit", b: "Dikkat edilmesi gerekenler", maddeler: ["Kişisel verilerimizi korumalıyız", "Ekran süremizi sınırlamalıyız", "Her bilgiye hemen inanmamalıyız", "Cihazları amacına uygun kullanmalıyız"] } },
  { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Kullanım Alanları", alt: "Yenilikçi teknolojileri gruplandıralım", ill: "sanayi" },
  { tip: "kartlar", ad: "alanlar", ust: "Kullanım alanları", baslik: "Nerelerde kullanılıyor?", b: "c", kolon: 3, yatay: true, kartlar: [
    { ill: "saglik", b: "Sağlık", p: "Akıllı saat, ameliyat robotu", renk: "coral" },
    { ill: "egitim", b: "Eğitim", p: "AR kitap, sanal müze gezisi", renk: "purple" },
    { ill: "ulasim", b: "Ulaşım", p: "Sürücüsüz araç, harita uygulaması", renk: "yellow" },
    { ill: "sanayi", b: "Sanayi", p: "Robot kol, 3B yazıcı", renk: "blue" },
    { ill: "eglence", b: "Eğlence", p: "VR oyun, AR oyun", renk: "teal" },
    { ill: "iletisim", b: "İletişim", p: "Anlık çeviri, görüntülü görüşme", renk: "green" }
  ], not: "Bir teknoloji birden çok alanda kullanılabilir. VR hem oyunda hem eğitimde kullanılır." },
  { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "3 soru: her bölümden bir soru.", ill: "soru" },
  { site: { soru: { ust: "SORU 1 / 3", opts: ["Sanal gerçeklik", "Artırılmış gerçeklik", "3B yazıcı", "Bulut bilişim"], ok: 1, why: "Artırılmış gerçeklik gerçek dünyanın üstüne dijital görüntü ekler. Oda gerçek, koltuk dijitaldir." }, h: "Telefon kamerasıyla odaya sanal bir koltuk yerleştiren uygulama hangi teknolojiyi kullanır?", b: "a" } },
  { site: { soru: { ust: "SORU 2 / 3", opts: ["Oyunları daha hızlı açar", "Dosyaları internette saklar", "Evi uzaktan temizler", "Sağlığımızı takip etmemize yardım eder"], ok: 3, why: "Akıllı saat nabzı ve adımları ölçer. Bir sorun olursa bizi uyarır." }, h: "Nabzı ölçen akıllı saat hayatımızı nasıl kolaylaştırır?", b: "b" } },
  { site: { soru: { ust: "SORU 3 / 3", opts: ["Robot kolla araba üretmek", "Sürücüsüz otobüs", "Sanal müze gezisi", "Ameliyat robotu"], ok: 2, why: "Sanal müze gezisi öğrenmeye yardım eder, eğitim alanındadır. Ötekiler sanayi, ulaşım ve sağlık alanındadır." }, h: "Hangisi eğitim alanında kullanılan yenilikçi bir teknolojidir?", b: "c" } },
  { tip: "oz", ad: "oz", maddeler: ["Yenilikçi bilişim teknolojisinin ne demek olduğunu açıklayabilirim.", "AR, VR, yapay zekâ gibi örnekleri birbirinden ayırabilirim.", "Bir teknolojinin hayatımı nasıl kolaylaştırdığını örnekle anlatabilirim.", "Yenilikçi teknolojileri kullanım alanlarına göre gruplandırabilirim."] }
] };
