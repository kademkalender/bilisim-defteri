/* 6. Sınıf · Tema 2 · BTY.6.2.3 Tablolama dosyasında kullanılacak verileri toplayabilme ve düzenleyebilme (haftada ayrıca BTY.6.2.4)
   Süreç bileşenleri: a) toplama süreci için plan yapar  b) verileri elde eder  c) kullanıma hazır hâle getirir
   BTY.6.2.4: a) uygun analiz yöntemlerini seçer  b) verileri işler  c) analiz eder  ç) görselleştirir
   11. hafta düzeninde (yakinda: true): Sunum, Deftere yaz ve Etkinlik (tablolama benzetimi, assets/tablo.js).
   Slaytlar tools/deste/desteler/6-2-3-veri-analiz.js destesinden çekilir: node tools/deste/cek.js 6-2-3-veri-analiz */
BD.lesson({
  id: "6-2-3-veri-analiz",
  grade: "6", theme: 2, week: 4,
  title: "Veri Toplama ve Tablolarla Analiz",
  outcome: "BTY.6.2.3",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,

  // cozum alanı yalnızca tools/tablo.test.js için cevap anahtarıdır, ekranda görünmez.
  uygulama: { tur: "tablo", dosya: "spor-anketi.ods", sutun: 4, satir: 9,
    aciklama: "Sınıf anketinin verisini hazırla, analiz et ve grafiğe dök. Site her adımı kontrol eder. Sonra gerçek tablolama programında dene.",
    not: "Araştırma sorusu: Sınıfımızda en sevilen spor hangisi? · Anket kâğıdından: Yüzme 5 kişi.",
    veri: { A1: "Spor", B1: "Kişi", A2: "Futbol", B2: "12", A3: "Voleybool", B3: "7", A4: "Yüzme", A5: "Basketbol", B5: "dokuz", A6: "Masa tenisi", B6: "7", A7: "Toplam", A8: "En çok", D1: "Cevap" },
    kalin: ["A1", "B1", "D1"],
    bitis: "Görev tamam! Veriyi hazırladın, analiz ettin ve grafiğe döktün.",
    gorevler: [
      { metin: "Veriyi hazırla: A3'teki yazım hatasını düzelt.", ipucu: "A3'te \"Voleybool\" yazıyor. A3'e tıkla, Voleybol yaz, Enter'a bas.", sart: { tip: "deger", hucre: "A3", esit: "Voleybol" }, cozum: [{ yaz: { A3: "Voleybol" } }] },
      { metin: "Eksik veriyi tamamla: Yüzme kaç kişi? B4'e yaz.", ipucu: "Tablonun üstündeki notta anket kâğıdından Yüzme'nin 5 kişi olduğu yazıyor. B4'e 5 yaz.", sart: { tip: "deger", hucre: "B4", esit: "5" }, cozum: [{ yaz: { B4: "5" } }] },
      { metin: "B5'te sayı yazıyla yazılmış. Rakamla yaz.", ipucu: "Formüller \"dokuz\" kelimesini hesaplayamaz. B5'e 9 yaz.", sart: { tip: "deger", hucre: "B5", esit: "9" }, cozum: [{ yaz: { B5: "9" } }] },
      { metin: "Ankete kaç kişi katıldı? B7'de formülle bul.", ipucu: "Toplam için TOPLA kullanılır: B7'ye =TOPLA(B2:B6) yaz. Sonuç 40 olmalı.", sart: { tip: "formul", hucre: "B7", fonk: "TOPLA", deger: 40 }, cozum: [{ yaz: { B7: "=TOPLA(B2:B6)" } }] },
      { metin: "En çok oy kaç? B8'de formülle bul.", ipucu: "En büyük sayı için MAK kullanılır: B8'e =MAK(B2:B6) yaz.", sart: { tip: "formul", hucre: "B8", fonk: "MAK", deger: 12 }, cozum: [{ yaz: { B8: "=MAK(B2:B6)" } }] },
      { metin: "Sporları en sevilenden başlayarak sırala.", ipucu: "B sütununda bir sayıya tıkla (örneğin B3), sonra araç çubuğunda Azalan sırala'ya tıkla.", sart: { tip: "sirali", sutun: "B", azalan: true }, cozum: [{ sec: "B3", sirala: "B", azalan: true }] },
      { metin: "Sporları karşılaştırmak için sütun grafiği ekle.", ipucu: "Araç çubuğundaki Grafik ekle: Sütun düğmesine tıkla. Grafik tablonun altına gelir.", sart: { tip: "grafik", grafik: "sutun" }, cozum: [{ grafik: "sutun" }] },
      { metin: "Araştırma sorusunu cevapla: En sevilen spor hangisi? D2'ye yaz.", ipucu: "Sıralanmış tabloda ve grafikte en yüksek olan spor hangisi? Adını D2'ye yaz.", sart: { tip: "deger", hucre: "D2", esit: "Futbol" }, cozum: [{ yaz: { D2: "Futbol" } }] },
      { metin: "Her sporun sınıftaki payını görmek için pasta grafiği ekle.", ipucu: "Pasta grafiği bütünün parçalarını gösterir. Grafik ekle: Pasta düğmesine tıkla.", sart: { tip: "grafik", grafik: "pasta" }, cozum: [{ grafik: "pasta" }] }
    ] },

  activities: {
    lab: {
      title: "Sınıf anketi: topla, hazırla, analiz et", b: ["a", "b", "c"],
      goal: "Önce sitede anket tablosunu hazırla ve analiz et. Sonra sıra arkadaşınla kendi küçük anketinizi yapıp gerçek programda grafiğe dökün.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar"],
      steps: [
        "Etkinlik bölümündeki görevleri bitir.",
        "Sıra arkadaşınla bir araştırma sorusu seçin (örnek: En sevilen meyve hangisi?). Planınızı söyleyin: Kime soracaksınız, nasıl toplayacaksınız?",
        "Çevrenizdeki 8-10 arkadaşa sorup cevapları sayın.",
        { t: "Tablolama programını aç.", pardus: "Uygulamalar menüsünden Ofis → LibreOffice Calc'ı aç.", windows: "Başlat menüsünden Excel'i ya da LibreOffice Calc'ı aç." },
        "A sütununa seçenekleri, B sütununa sayıları yaz. Başlıkları kalın yap. Yazım hatası ya da boş hücre kalmasın.",
        "Altına =TOPLA ve =MAK formüllerini yaz.",
        { t: "Verileri seçip sütun grafiği ekle.", pardus: "A1'den son sayıya kadar seç, Ekle → Grafik, Sütun'u seçip Bitir'e tıkla.", windows: "A1'den son sayıya kadar seç, Ekle sekmesi → Önerilen Grafikler ya da Sütun grafiği." },
        { t: "Dosyayı Belgeler klasörüne Sınıf_Adın_Anket adıyla kaydet.", pardus: "Dosya → Farklı Kaydet, Belgeler klasörünü seç, adı yaz ve Kaydet'e tıkla.", windows: "Dosya → Farklı Kaydet → Bu bilgisayar → Belgeler, adı yaz ve Kaydet'e tıkla." },
        "Araştırma sorunuzun cevabını bir cümleyle yazın: \"Grafiğe göre en sevilen ... .\""
      ]
    },
    tahta: {
      title: "Sınıf anketini tahtada birlikte yapıyoruz", b: ["a", "b", "c"],
      goal: "Sınıfça bir anket yap, veriyi tahtadaki tabloya yaz ve analiz et.",
      needs: ["Etkileşimli tahta ya da projeksiyon"],
      steps: [
        "Sınıf bir araştırma sorusu seçer ve planı tahtaya yazar: Ne? Kimden? Nasıl? Ne zaman?",
        "Öğretmen seçenekleri okur, öğrenciler el kaldırır, bir gönüllü sayar.",
        "Öğretmen Etkinlik bölümündeki benzetimi açar; önce örnek görevler sınıfça yapılır.",
        "Sonra sınıfın kendi verisi tabloya yazılır, toplam ve en büyük değer formülle bulunur.",
        "Sıra grupları hangi grafiğin uygun olduğunu tartışır, grafik eklenir ve araştırma sorusu cevaplanır."
      ]
    },
    kagit: {
      title: "Anket verisini kâğıtta analiz ediyorum", b: ["a", "b", "c"],
      goal: "Çalışma kâğıdında bir veri toplama planı yap, veriyi düzelt ve elle sütun grafiği çiz.",
      needs: ["Yazdırılmış çalışma kâğıdı", "Kalem ve cetvel"],
      steps: [
        "Birinci bölümde veri toplama planını doldur.",
        "İkinci tablodaki hatalı ve eksik verileri düzeltip yanına yaz.",
        "Toplamı ve en büyük değeri hesapla.",
        "Kareli alana sütun grafiği çiz ve araştırma sorusunu cevapla."
      ],
      sheet: [
        { h: "1. Veri toplama planı", type: "table", head: ["Soru", "Cevap"], rows: [["Ne soracağız?", ""], ["Kime soracağız?", ""], ["Nasıl toplayacağız?", ""], ["Ne zaman, nereye yazacağız?", ""]] },
        { h: "2. Veriyi düzelt (Yüzme: anket kâğıdında 5 kişi)", type: "table", head: ["Toplanan veri", "Düzeltilmiş hâli"], rows: [["Futbol: 12", ""], ["Voleybool: 7", ""], ["Yüzme: (boş)", ""], ["Basketbol: dokuz", ""]] },
        { h: "3. Toplam, en büyük değer ve sütun grafiği. En sevilen spor hangisi?", type: "lines", n: 4 }
      ]
    }
  },

  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Sınıfımızda en sevilen spor hangisi?\" Önce tahminler alınır, sonra soru → veri → tablo → bulgu akışı gösterilir (2. slayt). Hedefler (3. slayt)." },
    { m: 12, h: "Veri toplama planı ve yöntemler", d: "Planın dört sorusu (5. slayt), anket, gözlem, ölçüm, hazır kaynak (6. slayt). Sınıfça bir anket planı tahtaya yazılır ve el kaldırarak veri toplanır." },
    { m: 10, h: "Veriyi hazırlamak", d: "Yazım hatası, eksik veri, tekrar, yazıyla sayı (8. slayt), önce ve sonra (9. slayt)." },
    { m: 13, h: "Analiz", d: "Soruya göre yöntem seçme (11. slayt), eşleştirme (12. slayt). Toplanan sınıf verisiyle toplam ve en büyük değer sözlü hesaplanır." },
    { part: "2. ders" },
    { m: 5, h: "Görselleştirme", d: "Sütun, pasta, çizgi grafiği ve ne zaman kullanıldıkları (14. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 4 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 23, h: "Etkinlik", d: "Tablolama benzetimi (9 görev), ardından ikililer kendi küçük anketini LibreOffice Calc'ta tabloya ve grafiğe döker. Tahtalı sınıfta sınıfça, bilgisayarsız sınıfta çalışma kâğıdıyla." },
    { m: 7, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Bitiremeyenler evde tamamlar." }
  ],
  assessment: {
    tool: "Gözlem ve öz değerlendirme",
    items: [
      "Bir araştırma sorusu için ne, kimden, nasıl, ne zaman sorularıyla veri toplama planı yapar. (a)",
      "Anket, gözlem ya da ölçümle veri toplar. (b)",
      "Verideki yazım hatası, eksik veri, tekrar ve yazıyla sayıyı düzeltir. (c)",
      "Soruya uygun analiz yöntemini seçer; TOPLA, MAK gibi formüllerle veriyi işler ve sıralar. (BTY.6.2.4 a, b, c)",
      "Veriye uygun grafiği seçip oluşturur ve grafiğe bakarak araştırma sorusunu cevaplar. (BTY.6.2.4 ç)"
    ]
  },
  teacherNotes: [
    "Benzetimdeki veri bilerek hatalı verildi (yazım hatası, boş hücre, yazıyla sayı). Öğrenciler hesaplamadan önce veriyi hazırlamanın neden gerektiğini burada görür.",
    "Sınıf anketinde kişisel ya da hassas sorular (aile, gelir, sağlık) sorulmaz. Sevilen spor, meyve, renk, kitap türü gibi sorular seçilir.",
    "LibreOffice Calc'ta grafik sihirbazı Ekle → Grafik ile açılır; Excel'de Ekle sekmesindedir.",
    "Bu derste Mini test yok. Ölçme sunum sonundaki 4 soru ve öz değerlendirme slaytıyla yapılır."
  ],

  hook: "Sınıfımızda en sevilen spor hangisi? Tahmin etmek kolay. Ama veri toplayıp tabloya yazarsak cevabı kanıtıyla söyleyebiliriz.",

  // Slaytlar tools/deste ile çizildi (1600×900). Yöntem eşleştirme sürükle-bırak (assets/eslestir.js), 4 soru tıklanabilir (assets/soru.js).
  slides: [
    // DESTE-BASLA (bu satırla DESTE-BITIR arası node tools/deste/cek.js ile yazılır, elle düzenleme)
    { img: "01-kapak.png", alt: "6. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 4. HAFTA. Veri Toplama ve Tablolarla Analiz. Veri toplama planı · Veriyi elde etme · Veriyi hazırlama · Analiz ve grafik." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Sınıfımızda en sevilen spor hangisi? Nasıl öğreniriz? Soru. Ne öğrenmek istiyoruz? Veri. Herkese soralım. Tablo. Cevapları sayıp yazalım. Bulgu. Grafikte görelim. Tahmin etmek yerine veri toplarsak cevabı kanıtla söyleyebiliriz." },
    { img: "03-hedef.png", alt: "BU DERSTE. Neler öğreneceğiz? Plan. Veriyi nasıl toplayacağız? Veriyi elde etme. Anket, gözlem, ölçüm. Veriyi hazırlama. Hataları ve eksikleri düzeltme. Analiz ve grafik. Hesapla, sırala, göster." },
    { img: "04-b1.png", alt: "1. Veri Toplama Planı. Toplamaya başlamadan önce plan yapalım." },
    { img: "05-plan.png", alt: "PLAN. Veri toplama planında dört soru. Ne? Araştırma sorumuz ne? ”En sevilen spor hangisi?”. Kimden? Kime soracağız? ”Sınıftaki 40 öğrenci”. Nasıl? Anket mi, gözlem mi, ölçüm mü? Ne zaman, nereye? Hangi gün toplayıp nereye yazacağız? Plan yapınca veri eksiksiz toplanır, herkes aynı soruyu aynı şekilde cevaplar.", b: "a" },
    { img: "06-yontem.png", alt: "VERİYİ ELDE ETME. Veriyi nasıl toplarız? Anket. Herkese aynı soruyu sorarız. En sevilen spor? Gözlem. Bakıp sayarız. Teneffüste kaç kişi top oynuyor? Ölçüm. Araçla ölçeriz. Bahçenin sıcaklığı kaç derece? Hazır kaynak. Güvenilir kaynaktan alırız. Okulun öğrenci sayısı.", b: "b" },
    { img: "07-b2.png", alt: "2. Veriyi Hazırlamak. Kullanıma hazır hâle getirelim." },
    { img: "08-temizlik.png", alt: "VERİYİ HAZIRLAMA. Toplanan veride sık görülen sorunlar. Yazım hatası. ”Voleybool” yazılmış. Düzeltilir: Voleybol. Eksik veri. Bir hücre boş kalmış. Not defterinden tamamlanır. Tekrar. Aynı kişi iki kez sayılmış. Biri silinir. Yazıyla sayı. ”dokuz” yazılmış. Formül hesaplayamaz: 9 yazılır. Temizlenmemiş veri yanlış sonuç verir. Hesaplamadan önce veriyi kontrol ederiz.", b: "c" },
    { img: "09-once-sonra.png", alt: "VERİYİ HAZIRLAMA. Önce ve sonra. Hazır değil. Futbol: 12. Voleybool: 7. Yüzme: (boş). Basketbol: dokuz. Kullanıma hazır. Futbol: 12. Voleybol: 7. Yüzme: 5. Basketbol: 9.", b: "c" },
    { img: "10-b3.png", alt: "3. Analiz. Veriyi işleyip bulgulara ulaşalım." },
    { img: "11-analiz.png", alt: "ANALİZ YÖNTEMİ. Hangi soruya hangi yöntem? Toplam. ”Kaç kişi cevap verdi?” =TOPLA. Ortalama. ”Günde ortalama kaç saat?” =ORTALAMA. En büyük, en küçük. ”En çok hangisi?” =MAK, =MİN. Sıralama. ”Hangisi kaçıncı?” Azalan sırala. Önce soruya bakarız, sonra yöntemi seçeriz. Hesap tablosu veriyi işler, biz sonucu yorumlarız." },
    {eslestir: {ust: "YÖNTEMİ SEÇELİM",text: "Her soruyu **uygun analiz yöntemiyle** eşleştir.",pairs: [["Ankete toplam kaç kişi katıldı?","Toplam"],["Sınıfın boy ortalaması kaç?","Ortalama"],["En çok oy alan spor hangisi?","En büyük değer"],["Sporları en sevilenden başlayarak diz","Sıralama"]]},h: "Yöntemi seçelim"},
    { img: "13-b4.png", alt: "4. Görselleştirme. Veriyi grafikle gösterelim." },
    { img: "14-grafikler.png", alt: "GÖRSELLEŞTİRME. Hangi grafik ne zaman? Sütun grafiği. Karşılaştırmak için. Hangi spor kaç kişi? Pasta grafiği. Bütünün parçalarını göstermek için. Sınıfın yüzde kaçı? Çizgi grafiği. Zamanla değişimi göstermek için. Hafta boyunca sıcaklık. Grafiğin başlığı ve etiketleri olmalı. Okuyan kişi neyi gösterdiğini hemen anlamalı." },
    { img: "15-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 4 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 4",opts: ["Grafiğin rengi","Kime soracağımız","Dosyanın adı","Bilgisayarın markası"],ok: 1,why: "Veri toplama planında ne soracağımız, kime soracağımız, nasıl ve ne zaman toplayacağımız belirlenir."},h: "Hangisi veri toplama planında kararlaştırılır?",b: "a"},
    {soru: {ust: "SORU 2 / 4",opts: ["Hücre boş bırakılır","Sayı yazıyla kalır","Yazıyla yazılan \"dokuz\" 9 olarak düzeltilir","Satır silinir"],ok: 2,why: "Formüller yazıyla yazılmış sayıyı hesaplayamaz. Veriyi kullanıma hazır hâle getirmek için sayıyla yazarız."},h: "Bir hücrede \"dokuz\" yazıyor. Veriyi hazırlamak için ne yapılır?",b: "c"},
    {soru: {ust: "SORU 3 / 4",opts: ["=TOPLA","=ORTALAMA","=MAK","=MİN"],ok: 2,why: "En çok oyu bulmak için en büyük değere bakarız: =MAK.",mono: true},h: "\"En çok oyu alan spor kaç oy aldı?\" sorusu için hangi fonksiyon kullanılır?"},
    {soru: {ust: "SORU 4 / 4",opts: ["Pasta grafiği","Çizgi grafiği","Sütun grafiği","Hiçbiri"],ok: 1,why: "Zamanla değişimi göstermek için çizgi grafiği kullanılır."},h: "Bir hafta boyunca okul bahçesinin sıcaklığının nasıl değiştiğini göstermek için hangi grafik uygundur?"},
    { img: "20-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Bir araştırma sorusu için veri toplama planı yapabilirim. Anket, gözlem ya da ölçümle veri toplayabilirim. Verideki hata, eksik ve tekrarları düzeltebilirim. Uygun yöntemle veriyi analiz edip grafikle gösterebilirim.", end: true }
    // DESTE-BITIR
  ],

  notebook: [
    { t: "<mark>Veri toplama planı</mark>: Ne soracağız? Kime soracağız? Nasıl toplayacağız? Ne zaman, nereye yazacağız?", b: "a" },
    { t: "Veri toplama yolları: <mark>anket</mark>, <mark>gözlem</mark>, <mark>ölçüm</mark> ve güvenilir <mark>hazır kaynak</mark>.", b: "b" },
    { t: "Veriyi kullanıma hazır hâle getirmek: <mark>yazım hatalarını</mark> düzelt, <mark>eksikleri</mark> tamamla, <mark>tekrarları</mark> sil, sayıları <mark>rakamla</mark> yaz.", b: "c" },
    { t: "Analiz: toplam için <mark>=TOPLA</mark>, ortalama için <mark>=ORTALAMA</mark>, en çok ve en az için <mark>=MAK</mark>, <mark>=MİN</mark>, sıra için <mark>sıralama</mark>." },
    { t: "Grafikler: karşılaştırmak için <mark>sütun</mark>, bütünün parçaları için <mark>pasta</mark>, zamanla değişim için <mark>çizgi</mark> grafiği." }
  ],
  defterSayfa: [
    { h: "Veri toplama" },
    { alt: "Veri toplama planı" },
    { ul: ["Ne? Araştırma sorusu: \"Sınıfımızda en sevilen spor hangisi?\"", "Kimden? Sınıftaki öğrencilerden", "Nasıl? Anketle", "Ne zaman, nereye? Pazartesi, tablolama dosyasına"] },
    { alt: "Veriyi elde etme yolları" },
    { dl: [
      ["Anket", "Herkese aynı soruyu sorarız."],
      ["Gözlem", "Bakıp sayarız (teneffüste top oynayanlar)."],
      ["Ölçüm", "Araçla ölçeriz (sıcaklık, boy)."],
      ["Hazır kaynak", "Güvenilir bir kaynaktan alırız."]
    ] },
    { h: "Veriyi kullanıma hazır hâle getirme" },
    { tablo: { bas: ["Sorun", "Örnek", "Düzeltme"], satir: [
      ["Yazım hatası", "Voleybool", "Voleybol"],
      ["Eksik veri", "Yüzme: (boş)", "Yüzme: 5"],
      ["Tekrar", "Aynı kişi iki kez", "Biri silinir"],
      ["Yazıyla sayı", "dokuz", "9"]
    ] } },
    { h: "Analiz ve görselleştirme" },
    { cols: [
      [{ alt: "Analiz yöntemleri" }, { ul: ["Toplam: =TOPLA(B2:B6)", "Ortalama: =ORTALAMA(B2:B6)", "En büyük / en küçük: =MAK, =MİN", "Sıralama: azalan ya da artan"] }],
      [{ alt: "Grafik türleri" }, { ul: ["Sütun: karşılaştırma", "Pasta: bütünün parçaları", "Çizgi: zamanla değişim"] }]
    ] },
    { p: "Önce soruya bakılır, sonra yöntem seçilir. Grafiğin başlığı ve etiketleri olmalıdır. Sonunda araştırma sorusu bir cümleyle cevaplanır: <b>\"Grafiğe göre sınıfımızda en sevilen spor futboldur.\"</b>" }
  ]
});
