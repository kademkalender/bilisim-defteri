/* 6. sınıf 4. hafta · BTY.6.2.3 verileri toplayabilme ve düzenleyebilme (a, b, c) · BTY.6.2.4 bulgulara ulaşabilme (a, b, c, ç) */
window.DESTE = { id: "6-2-3-veri-analiz", hafta: 4, slaytlar: [
  { tip: "kapak", ad: "kapak", baslik: "Veri Toplama ve Tablolarla Analiz", alt: "Veri toplama planı · Veriyi elde etme · Veriyi hazırlama · Analiz ve grafik", ill: "grafik" },
  { tip: "akis", ad: "dusunelim", ust: "Düşünelim", baslik: "Sınıfımızda en sevilen spor hangisi? Nasıl öğreniriz?", adimlar: [
    { ill: "soru", b: "Soru", p: "Ne öğrenmek istiyoruz?", renk: "purple" },
    { ill: "anket", b: "Veri", p: "Herkese soralım", renk: "teal" },
    { ill: "tablo", b: "Tablo", p: "Cevapları sayıp yazalım", renk: "green" },
    { ill: "grafik", b: "Bulgu", p: "Grafikte görelim", renk: "coral" }
  ], not: "Tahmin etmek yerine veri toplarsak cevabı kanıtla söyleyebiliriz." },
  { tip: "kartlar", ad: "hedef", ust: "Bu derste", baslik: "Neler öğreneceğiz?", kolon: 4, kartlar: [
    { ill: "plan", b: "Plan", p: "Veriyi nasıl toplayacağız?", renk: "yellow" },
    { ill: "anket", b: "Veriyi elde etme", p: "Anket, gözlem, ölçüm", renk: "teal" },
    { ill: "temizle", b: "Veriyi hazırlama", p: "Hataları ve eksikleri düzeltme", renk: "coral" },
    { ill: "pasta", b: "Analiz ve grafik", p: "Hesapla, sırala, göster", renk: "purple" }
  ] },
  { tip: "bolum", ad: "b1", no: 1, renk: "yellow", baslik: "Veri Toplama Planı", alt: "Toplamaya başlamadan önce plan yapalım", ill: "plan" },
  { tip: "kartlar", ad: "plan", ust: "Plan", baslik: "Veri toplama planında dört soru", b: "a", kolon: 4, kartlar: [
    { ill: "soru", b: "Ne?", p: "Araştırma sorumuz ne? \"En sevilen spor hangisi?\"", renk: "purple" },
    { ill: "cocuklar", b: "Kimden?", p: "Kime soracağız? \"Sınıftaki 40 öğrenci\"", renk: "teal" },
    { ill: "anket", b: "Nasıl?", p: "Anket mi, gözlem mi, ölçüm mü?", renk: "yellow" },
    { ill: "takvim", b: "Ne zaman, nereye?", p: "Hangi gün toplayıp nereye yazacağız?", renk: "coral" }
  ], not: "Plan yapınca veri eksiksiz toplanır, herkes aynı soruyu aynı şekilde cevaplar." },
  { tip: "kartlar", ad: "yontem", ust: "Veriyi elde etme", baslik: "Veriyi nasıl toplarız?", b: "b", kolon: 4, kartlar: [
    { ill: "anket", b: "Anket", p: "Herkese aynı soruyu sorarız. En sevilen spor?", renk: "teal" },
    { ill: "buyutec", b: "Gözlem", p: "Bakıp sayarız. Teneffüste kaç kişi top oynuyor?", renk: "blue" },
    { ill: "termometre", b: "Ölçüm", p: "Araçla ölçeriz. Bahçenin sıcaklığı kaç derece?", renk: "coral" },
    { ill: "kitaplik", b: "Hazır kaynak", p: "Güvenilir kaynaktan alırız. Okulun öğrenci sayısı.", renk: "green" }
  ] },
  { tip: "bolum", ad: "b2", no: 2, renk: "coral", baslik: "Veriyi Hazırlamak", alt: "Kullanıma hazır hâle getirelim", ill: "temizle" },
  { tip: "kartlar", ad: "temizlik", ust: "Veriyi hazırlama", baslik: "Toplanan veride sık görülen sorunlar", b: "c", kolon: 4, kartlar: [
    { ill: "yanlis", b: "Yazım hatası", p: "\"Voleybool\" yazılmış. Düzeltilir: Voleybol.", renk: "coral" },
    { ill: "soru", b: "Eksik veri", p: "Bir hücre boş kalmış. Not defterinden tamamlanır.", renk: "yellow" },
    { ill: "liste", b: "Tekrar", p: "Aynı kişi iki kez sayılmış. Biri silinir.", renk: "purple" },
    { ill: "formul", b: "Yazıyla sayı", p: "\"dokuz\" yazılmış. Formül hesaplayamaz: 9 yazılır.", renk: "blue" }
  ], not: "Temizlenmemiş veri yanlış sonuç verir. Hesaplamadan önce veriyi kontrol ederiz." },
  { tip: "karsi", ad: "once-sonra", ust: "Veriyi hazırlama", baslik: "Önce ve sonra", b: "c",
    sol: { renk: "coral", ill: "yanlis", b: "Hazır değil", maddeler: ["Futbol: 12", "Voleybool: 7", "Yüzme: (boş)", "Basketbol: dokuz"] },
    sag: { renk: "green", ill: "tamam", b: "Kullanıma hazır", maddeler: ["Futbol: 12", "Voleybol: 7", "Yüzme: 5", "Basketbol: 9"] } },
  { tip: "bolum", ad: "b3", no: 3, renk: "purple", baslik: "Analiz", alt: "Veriyi işleyip bulgulara ulaşalım", ill: "toplam" },
  { tip: "kartlar", ad: "analiz", ust: "Analiz yöntemi", baslik: "Hangi soruya hangi yöntem?", kolon: 4, kartlar: [
    { ill: "toplam", b: "Toplam", p: "\"Kaç kişi cevap verdi?\" =TOPLA", renk: "green" },
    { ill: "terazi", b: "Ortalama", p: "\"Günde ortalama kaç saat?\" =ORTALAMA", renk: "blue" },
    { ill: "grafik", b: "En büyük, en küçük", p: "\"En çok hangisi?\" =MAK, =MİN", renk: "coral" },
    { ill: "sirala", b: "Sıralama", p: "\"Hangisi kaçıncı?\" Azalan sırala", renk: "purple" }
  ], not: "Önce soruya bakarız, sonra yöntemi seçeriz. Hesap tablosu veriyi işler, biz sonucu yorumlarız." },
  { site: { eslestir: { ust: "YÖNTEMİ SEÇELİM", text: "Her soruyu **uygun analiz yöntemiyle** eşleştir.", pairs: [["Ankete toplam kaç kişi katıldı?", "Toplam"], ["Sınıfın boy ortalaması kaç?", "Ortalama"], ["En çok oy alan spor hangisi?", "En büyük değer"], ["Sporları en sevilenden başlayarak diz", "Sıralama"]] }, h: "Yöntemi seçelim" } },
  { tip: "bolum", ad: "b4", no: 4, renk: "teal", baslik: "Görselleştirme", alt: "Veriyi grafikle gösterelim", ill: "pasta" },
  { tip: "kartlar", ad: "grafikler", ust: "Görselleştirme", baslik: "Hangi grafik ne zaman?", kolon: 3, kartlar: [
    { ill: "grafik", b: "Sütun grafiği", p: "Karşılaştırmak için. Hangi spor kaç kişi?", renk: "blue" },
    { ill: "pasta", b: "Pasta grafiği", p: "Bütünün parçalarını göstermek için. Sınıfın yüzde kaçı?", renk: "coral" },
    { ill: "cizgi", b: "Çizgi grafiği", p: "Zamanla değişimi göstermek için. Hafta boyunca sıcaklık.", renk: "teal" }
  ], not: "Grafiğin başlığı ve etiketleri olmalı. Okuyan kişi neyi gösterdiğini hemen anlamalı." },
  { tip: "bolum", ad: "degerlendirme", ust: "Dersin sonu", renk: "navy", baslik: "Değerlendirme", alt: "4 soru: her bölümden bir soru.", ill: "soru" },
  { site: { soru: { ust: "SORU 1 / 4", opts: ["Grafiğin rengi", "Kime soracağımız", "Dosyanın adı", "Bilgisayarın markası"], ok: 1, why: "Veri toplama planında ne soracağımız, kime soracağımız, nasıl ve ne zaman toplayacağımız belirlenir." }, h: "Hangisi veri toplama planında kararlaştırılır?", b: "a" } },
  { site: { soru: { ust: "SORU 2 / 4", opts: ["Hücre boş bırakılır", "Sayı yazıyla kalır", "Yazıyla yazılan \"dokuz\" 9 olarak düzeltilir", "Satır silinir"], ok: 2, why: "Formüller yazıyla yazılmış sayıyı hesaplayamaz. Veriyi kullanıma hazır hâle getirmek için sayıyla yazarız." }, h: "Bir hücrede \"dokuz\" yazıyor. Veriyi hazırlamak için ne yapılır?", b: "c" } },
  { site: { soru: { ust: "SORU 3 / 4", opts: ["=TOPLA", "=ORTALAMA", "=MAK", "=MİN"], ok: 2, why: "En çok oyu bulmak için en büyük değere bakarız: =MAK.", mono: true }, h: "\"En çok oyu alan spor kaç oy aldı?\" sorusu için hangi fonksiyon kullanılır?" } },
  { site: { soru: { ust: "SORU 4 / 4", opts: ["Pasta grafiği", "Çizgi grafiği", "Sütun grafiği", "Hiçbiri"], ok: 1, why: "Zamanla değişimi göstermek için çizgi grafiği kullanılır." }, h: "Bir hafta boyunca okul bahçesinin sıcaklığının nasıl değiştiğini göstermek için hangi grafik uygundur?" } },
  { tip: "oz", ad: "oz", maddeler: ["Bir araştırma sorusu için veri toplama planı yapabilirim.", "Anket, gözlem ya da ölçümle veri toplayabilirim.", "Verideki hata, eksik ve tekrarları düzeltebilirim.", "Uygun yöntemle veriyi analiz edip grafikle gösterebilirim."] }
] };
