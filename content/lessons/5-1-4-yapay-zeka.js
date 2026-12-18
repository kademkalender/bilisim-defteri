/* 5. Sınıf · Tema 1 · BTY.5.1.4 Yapay zekâ ile ilgili temel kavramları ve özellikleri sorgulayabilme
   Süreç bileşenleri: a) merak ettiği konuları tanımlar  b) sorular sorar  c) bilgi toplar
   ç) toplanan bilgilerin doğruluğunu değerlendirir  d) olası etkilerine ilişkin çıkarım yapar
   Programdaki uygulamalardan: "Makineler düşünebilir mi?", doğal ve yapay zekâ karşılaştırması, Neden-Nasıl-Ne zaman soruları,
   zaman çizelgesi (Turing, Cahit Arf, satranç, Go), karakter canlandırma, doğru-yanlış bilgi kartları, alanlara göre etkiler
   Yapı 1. haftadaki gibi: görsel slaytlar, eşleştirme ve tıklanabilir sorular, A4 ders notu, üç ortam için etkinlik.
   Laboratuvarda sitede kart gruplama (assets/grupla.js), altında gerçek bilgisayar adımları. Slayt görselleri: content/img/5-1-4-yapay-zeka/ */
BD.lesson({
  id: "5-1-4-yapay-zeka",
  grade: "5", theme: 1, week: 4,
  title: "Yapay Zekâda Temel Kavram ve Özellikler",
  outcome: "BTY.5.1.4",
  covers: ["a", "b", "c", "ç", "d"],
  duration: "2 ders saati (40+40 dk)",
  hook: "Telefon yüzünü tanıyıp kilidi açıyor, robot süpürge evin haritasını çıkarıyor. Sence bu makineler düşünüyor mu? Bugün bir araştırmacı gibi merak edecek, soru soracak ve cevapları kontrol edeceğiz.",

  // Slaytlar 1600×900 görsel; eşleştirme ve 3 değerlendirme sorusu sitenin kendi slaytı.
  slides: [
    // DESTE-BASLA
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 4. HAFTA. Yapay Zekâda Temel Kavram ve Özellikler. Merak et · Soru sor · Bilgi topla · Doğrula · Düşün." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Makineler düşünebilir mi? Telefon yüzünü tanıyor. Robot süpürge evin haritasını çıkarıyor. Sesli asistan soruna cevap veriyor. Uygulama cümleni çeviriyor. Sence bunlar bizim gibi düşünüyor mu? Bilim insanları bunu 70 yılı aşkın süredir tartışıyor!", b: "a" },
    { img: "03-konular.png", alt: "BU DERSTE. Neler öğreneceğiz? 1. Yapay zekâ nedir? Doğal zekâ ve yapay zekâ, nasıl öğrenir? 2. Sor ve araştır. Merak ettiğini sor, bilgi topla. 3. Doğrula ve düşün. Bilgi doğru mu? Neleri değiştirebilir?" },
    { img: "04-b1.png", alt: "1. Yapay zekâ nedir? Doğal zekâ · Yapay zekâ · Nasıl öğrenir?" },
    { img: "05-nedir.png", alt: "YAPAY ZEKÂ. Yapay zekâ nedir? Bilgisayarların örneklerden öğrenerek tanıma, tahmin ve karar verme yapmasını sağlayan teknolojidir. Sesli asistan. Yüz tanıma. Sürücüsüz araç. Robot süpürge.", b: "a" },
    { img: "06-dogal-yapay.png", alt: "YAPAY ZEKÂ. Doğal zekâ ve yapay zekâ. Doğal zekâ. İnsanların ve hayvanların zekâsı. Merak eder, hisseder, hayal kurar. Birkaç örnekle öğrenebilir. Yeni durumlara kolayca uyum sağlar. Yapay zekâ. İnsanların yaptığı makinelerin zekâsı. Çok hızlı hesaplar. Binlerce örneğe ihtiyaç duyar. Duyguları yoktur, hata yapabilir.", b: "a" },
    { img: "07-nasil-ogrenir.png", alt: "YAPAY ZEKÂ. Yapay zekâ nasıl öğrenir? Örnekler. Binlerce kedi fotoğrafı görür. Öğrenme. Kedilerin ortak özelliklerini bulur: kulak, bıyık, kuyruk. Tahmin. Yeni bir fotoğrafta kedi olup olmadığını tahmin eder. Örnekler eksik ya da yanlışsa yapay zekâ da yanlış öğrenir.", b: "a" },
    { img: "08-b2.png", alt: "2. Sor ve araştır. Merak et · Soru sor · Bilgi topla." },
    { img: "09-soru-sor.png", alt: "SOR VE ARAŞTIR. Merak et, soru sor. İyi bir araştırmacı soru sorarak başlar. Neden? Yapay zekâ neden bazen hata yapar? Nasıl? Telefon yüzümü nasıl tanıyor? Ne zaman? İlk yapay zekâ ne zaman yapıldı? Kim? Makinelerin düşünüp düşünemeyeceğini ilk kim sordu? Şimdi sıra sende: Yapay zekâ hakkında en çok neyi merak ediyorsun? Bir soru yaz.", b: "b" },
    { img: "10-tarih.png", alt: "SOR VE ARAŞTIR. Yapay zekânın kısa tarihi. 1950. Alan Turing “Makineler düşünebilir mi?” diye sordu. 1956. Bu alana “yapay zekâ” adı verildi. 1959. Cahit Arf “Makine düşünebilir mi?” konferansını verdi. 1997. Bir bilgisayar satrançta dünya şampiyonunu yendi. 2016. Yapay zekâ Go oyununda dünya şampiyonunu yendi.", b: "c" },
    {eslestir: {ust: "ZAMAN ÇİZELGESİ",text: "Her yılı o yıl olan **olayla** eşleştir.",pairs: [["1950","Turing'in sorusu"],["1959","Cahit Arf'in konferansı"],["1997","Satranç şampiyonu yenildi"],["2016","Go şampiyonu yenildi"]]},h: "Yıl ve olay",b: "c"},
    { img: "11-tahmin.png", alt: "TAHMİN ET. Paradaki bilim insanı kim? 10 Türk lirasının arka yüzünde bir matematikçinin resmi var. 1959'da makinelerin düşünüp düşünemeyeceğini soran bu Türk bilim insanı kim?", b: "c" },
    { img: "12-cevap.png", alt: "CEVAP. Cahit Arf! Ünlü bir Türk matematikçidir (1910-1997). 1959'da “Makine düşünebilir mi ve nasıl düşünebilir?” konulu bir konferans verdi. Yapay zekâyı Türkiye'de ilk tartışanlardandır. Resmi 10 Türk lirasının arka yüzündedir.", b: "c" },
    { img: "13-b3.png", alt: "3. Doğrula ve düşün. Bu bilgi doğru mu? · Neleri değiştirebilir?" },
    { img: "14-dedektif.png", alt: "DOĞRULA VE DÜŞÜN. Bilgi dedektifi: Bu bilgi doğru mu? Bir bilgiyi paylaşmadan önce dört soru sor: Kim yazmış? Kaynak güvenilir mi? Bir uzman mı, bir kurum mu? Başka kaynak ne diyor? Başka bir kaynak da aynısını söylüyor mu? Ne zaman yazılmış? Bilgi güncel mi, eskimiş mi? Abartılı mı? Gerçek mi, yoksa “Her şeyi bilir!” gibi abartılı bir iddia mı?", b: "ç" },
    { img: "15-dogru-mu.png", alt: "KISA ETKİNLİK. Doğru mu, yanlış mı? Doğruysa başparmağını yukarı, yanlışsa aşağı göster. Nedenini söyle. A. Yapay zekâ her zaman doğruyu söyler. B. Yapay zekâ örneklerden öğrenir. C. Yapay zekânın duyguları vardır. D. Yapay zekâ bir oyunda dünya şampiyonunu yenebilir.", b: "ç" },
    { img: "16-cevaplar.png", alt: "CEVAPLAR. Dedektif ne buldu? A) Yapay zekâ her zaman doğruyu söyler. Yanlış. Öğrendiği örneklerdeki hataları da öğrenir, bazen yanlış cevap verir. B) Yapay zekâ örneklerden öğrenir. Doğru. Binlerce örnekten öğrenir. C) Yapay zekânın duyguları vardır. Yanlış. Hesaplar ve tahmin eder ama hissetmez. D) Yapay zekâ bir oyunda dünya şampiyonunu yenebilir. Doğru. 1997'de satrançta, 2016'da Go'da yendi.", b: "ç" },
    { img: "17-etkiler.png", alt: "DOĞRULA VE DÜŞÜN. Yapay zekâ neleri değiştirebilir? Sağlık. Doktorlara röntgendeki hastalığı bulmada yardım eder. Tarım. Bitki hastalıklarını erken fark eder, sulamayı ayarlar. Turizm. Dijital rehber olur, gezilecek yerler önerir. İş ve eğitim. Bazı işleri hızlandırır. Bazı meslekler değişebilir. Sence yapay zekâ senin hayatında neyi değiştirebilir? İyi mi olur, kötü mü?", b: "d" },
    { img: "18-degerlendirme.png", alt: "DERSİN SONU. Değerlendirme. 3 soru: her bölümden bir soru." },
    {soru: {ust: "SORU 1 / 3",opts: ["İnsanların hayal kurması","Bilgisayarların örneklerden öğrenerek tahmin yapması","Bir oyunun kuralları","Bilgisayarın kasası"],ok: 1,why: "Yapay zekâ, bilgisayarların örneklerden öğrenerek tanıma, tahmin ve karar verme yapmasını sağlar."},h: "Yapay zekâ nedir?",b: "a"},
    {soru: {ust: "SORU 2 / 3",opts: ["Alan Turing","Cahit Arf","Ali Kuşçu","Uluğ Bey"],ok: 1,why: "Cahit Arf 1959'da \"Makine düşünebilir mi ve nasıl düşünebilir?\" konulu bir konferans verdi."},h: "1959'da makinelerin düşünüp düşünemeyeceğini soran Türk matematikçi kimdir?",b: "c"},
    {soru: {ust: "SORU 3 / 3",opts: ["Hemen arkadaşlarıma gönderirim.","Yapay zekâ söylediyse doğrudur.","Başka bir kaynaktan da kontrol ederim.","Bilgiyi ezberlerim."],ok: 2,why: "Yapay zekâ hata yapabilir. Bilgiyi başka güvenilir kaynaklardan da kontrol ederiz."},h: "Bir yapay zekâ uygulaması sana bir bilgi verdi. Ne yaparsın?",b: "ç"},
    { img: "19-oz.png", alt: "ÖZ DEĞERLENDİRME. Bugün neler öğrendim? Yapay zekânın ne olduğunu ve doğal zekâdan farkını söyleyebilirim. Merak ettiğim bir konuda Neden? Nasıl? Ne zaman? soruları sorabilirim. Yapay zekânın tarihinden önemli olayları sayabilirim. Bir bilginin doğruluğunu kontrol edebilirim. Yapay zekânın hayatımızı nasıl değiştirebileceğini tahmin edebilirim.", end: true }
    // DESTE-BITIR
  ],

  // Bilgi toplama (c) ve doğrulama (ç) internet olmadan bu kartlarla yapılır.
  infoCards: [
    { h: "Alan Turing", p: "İngiliz matematikçi. 1950'de \"Makineler düşünebilir mi?\" diye sordu ve Turing testi denen bir test önerdi." },
    { h: "John McCarthy", p: "Amerikalı bilim insanı. 1956'daki bir toplantıda bu alana \"yapay zekâ\" adını verenlerdendir." },
    { h: "Cahit Arf", p: "Türk matematikçi (1910-1997). 1959'da \"Makine düşünebilir mi ve nasıl düşünebilir?\" konferansını verdi. Resmi 10 TL'nin arka yüzündedir." },
    { h: "Satranç (1997)", p: "Her hamlede milyonlarca olasılığı hesaplayan bir bilgisayar, satrançta dünya şampiyonunu yendi." },
    { h: "Go oyunu (2016)", p: "Satrançtan çok daha fazla olasılığı olan Go oyununda bir yapay zekâ dünya şampiyonunu yendi." },
    { h: "Nasıl öğrenir?", p: "Çok sayıda örnekten öğrenir. Binlerce kedi fotoğrafı görünce yeni bir fotoğrafta kedi olup olmadığını tahmin eder." },
    { h: "Hata yapar mı?", p: "Evet. Örnekler eksik ya da yanlışsa yanılır, bu yüzden başka kaynaklardan kontrol edilir. Duyguları yoktur." }
  ],

  notebook: [
    { t: "<mark>Yapay zekâ</mark>: Bilgisayarların örneklerden öğrenerek tanıma, tahmin ve karar verme yapmasıdır. <mark>Doğal zekâ</mark> insanların ve hayvanların zekâsıdır.", b: "a" },
    { t: "Merak ettiğimi <mark>Neden? Nasıl? Ne zaman?</mark> sorularıyla sorarım.", b: "b" },
    { t: "Yapay zekânın tarihi: <mark>Alan Turing (1950)</mark> ve <mark>Cahit Arf (1959)</mark> makinelerin düşünüp düşünemeyeceğini sordu.", b: "c" },
    { t: "Bilginin <mark>doğruluğunu</mark> kontrol ederim: Kim yazmış? Başka bir kaynak da aynısını söylüyor mu?", b: "ç" },
    { t: "Yapay zekâ sağlık, tarım ve turizmde işleri kolaylaştırır ama <mark>hata yapabilir</mark> ve bazı meslekleri değiştirebilir.", b: "d" }
  ],

  // Deftere yaz: öğretmenin verdiği ders notu, düz beyaz A4 sayfa (assets/defter-sayfa.js).
  defterSayfa: [
    { h: "Yapay zekâ nedir?" },
    { p: "Bilgisayarların <b>örneklerden öğrenerek</b> tanıma, tahmin ve karar verme yapmasını sağlayan teknolojidir. Örnekler: sesli asistan, yüz tanıma, sürücüsüz araç, robot süpürge." },
    { cols: [
      ["<b>Doğal zekâ</b>", "İnsanların ve hayvanların zekâsıdır.", "Merak eder, hisseder, hayal kurar.", "Birkaç örnekle öğrenebilir."],
      ["<b>Yapay zekâ</b>", "Makinelerin zekâsıdır.", "Çok hızlı hesaplar, duyguları yoktur.", "Binlerce örnekle öğrenir, hata yapabilir."]
    ] },
    { p: "<b>Nasıl öğrenir?</b> Örnekler → Öğrenme → Tahmin. Örnekler yanlışsa yapay zekâ da yanlış öğrenir." },
    { h: "Sor ve araştır" },
    { p: "Merak ettiğimi <b>Neden? Nasıl? Ne zaman? Kim?</b> sorularıyla sorarım." },
    { tablo: { bas: ["Yıl", "Olay"], satir: [
      ["1950", "Alan Turing \"Makineler düşünebilir mi?\" diye sordu."],
      ["1956", "Bu alana \"yapay zekâ\" adı verildi."],
      ["1959", "Cahit Arf \"Makine düşünebilir mi ve nasıl düşünebilir?\" konferansını verdi."],
      ["1997", "Bir bilgisayar satrançta dünya şampiyonunu yendi."],
      ["2016", "Yapay zekâ Go oyununda dünya şampiyonunu yendi."]
    ] } },
    { h: "Doğrula ve düşün" },
    { alt: "Bilgi dedektifinin dört sorusu" },
    { ul: ["Kim yazmış? Kaynak güvenilir mi?", "Başka bir kaynak da aynısını söylüyor mu?", "Ne zaman yazılmış? Güncel mi?", "Gerçek mi, abartılı bir iddia mı?"] },
    { dl: [
      ["Sağlık", "Doktorlara röntgendeki hastalığı bulmada yardım eder."],
      ["Tarım", "Bitki hastalıklarını erken fark eder, sulamayı ayarlar."],
      ["Turizm", "Dijital rehber olur, gezilecek yerler önerir."],
      ["İş ve eğitim", "Bazı işleri hızlandırır, bazı meslekler değişebilir."]
    ] }
  ],

  // Etkinlik (laboratuvar): sitede kart gruplama, 3 tur. Altında gerçek bilgisayar adımları.
  uygulama: { tur: "grupla", aciklama: "Kartları doğru gruba yerleştir. Üç tur var, her turda site cevabını kontrol eder.", turlar: [
    { baslik: "Doğal zekâ mı, yapay zekâ mı?", ipucu: "Bunu yapan bir insan ya da hayvan mı, yoksa bir makine mi?",
      gruplar: ["Doğal zekâ", "Yapay zekâ"],
      kartlar: [
        ["Köpeğin sahibini sesinden tanıması", 0, "Köpek bir canlıdır."],
        ["Bebeğin yürümeyi öğrenmesi", 0, "Bebek kendi kendine, birkaç denemeyle öğrenir."],
        ["Arının çiçeği bulması", 0, "Arı bir canlıdır."],
        ["Bir öğrencinin şiir yazması", 0, "Hayal kurmak ve hissetmek doğal zekânın özelliğidir."],
        ["Telefonun yüzü tanıyıp kilidi açması", 1, "Yüzü tanıyan bir makine."],
        ["Robot süpürgenin evin haritasını çıkarması", 1, "Robot süpürge bir makine."],
        ["Çeviri uygulamasının cümleyi çevirmesi", 1, "Uygulama binlerce örnekten öğrenmiş."],
        ["Haritanın trafiğe göre yol bulması", 1, "Harita uygulaması veriden tahmin yapar."]
      ] },
    { baslik: "Bilgi dedektifi: Bu iddia doğru mu, yanlış mı?", ipucu: "Derste öğrendiklerini hatırla. Yapay zekâ nasıl öğrenir, hisseder mi, hata yapar mı?",
      gruplar: ["Doğru", "Yanlış"],
      kartlar: [
        ["Yapay zekâ örneklerden öğrenir.", 0, "Yapay zekâ binlerce örnek görerek öğrenir."],
        ["Cahit Arf 1959'da bir konferans verdi.", 0, "Konferansın konusu: Makine düşünebilir mi?"],
        ["Bilgisayar satranç şampiyonunu yendi.", 0, "1997'de oldu."],
        ["Yapay zekâ bazen hata yapar.", 0, "Örnekler yanlışsa yapay zekâ da yanlış öğrenir."],
        ["Yapay zekâ her zaman doğruyu söyler.", 1, "Yapay zekâ hata yapabilir, bilgiyi kontrol ederiz."],
        ["Yapay zekânın duyguları vardır.", 1, "Yapay zekâ hesaplar ama hissetmez."],
        ["Yapay zekâ tek bir örnekle öğrenir.", 1, "Yapay zekâ çok sayıda örneğe ihtiyaç duyar."],
        ["Yapay zekâ adını 2016'da aldı.", 1, "Bu alana yapay zekâ adı 1956'da verildi."]
      ] },
    { baslik: "Etkiler: Yapay zekâ hangi alanda yardım ediyor?", ipucu: "Yapılan iş kimin işi? Doktorun mu, çiftçinin mi, gezginin mi, öğretmenin mi?",
      gruplar: ["Sağlık", "Tarım", "Turizm", "Eğitim"],
      kartlar: [
        ["Röntgendeki hastalığı bulmak", 0, "Röntgen hastanede çekilir."],
        ["İlaç saatini hatırlatmak", 0, "İlaç sağlıkla ilgili."],
        ["Bitki hastalığını erken fark etmek", 1, "Bitkiler tarlada yetişir."],
        ["Tarlanın sulamasını ayarlamak", 1, "Sulama tarımın işidir."],
        ["Müzede dijital rehber olmak", 2, "Müze gezmek turizmdir."],
        ["Gezilecek yerler önermek", 2, "Gezi turizmle ilgili."],
        ["Öğrenciye konuyu kendi hızında anlatmak", 3, "Konu anlatmak eğitimdir."],
        ["Ödevdeki yazım hatalarını göstermek", 3, "Ödev eğitimle ilgili."]
      ] }
  ] },


  sort: {
    title: "Doğal zekâ mı, yapay zekâ mı?",
    intro: "Her örneği doğru zekâ türüne yerleştir.",
    oyun: "yakala",
    b: "a",
    cats: ["Doğal zekâ", "Yapay zekâ"],
    items: [
      { t: "Köpeğin sahibini sesinden tanıması", c: 0 }, { t: "Bebeğin yürümeyi öğrenmesi", c: 0 },
      { t: "Arının çiçeği bulması", c: 0 }, { t: "Bir öğrencinin şiir yazması", c: 0 },
      { t: "Telefonun yüzü tanıyıp kilidi açması", c: 1 }, { t: "Robot süpürgenin evin haritasını çıkarması", c: 1 },
      { t: "Çeviri uygulamasının cümleyi çevirmesi", c: 1 }, { t: "Navigasyonun trafiğe göre yol bulması", c: 1 }
    ]
  },

  activities: {
    lab: {
      title: "Grupla ve yapay zekâ araştırma kartım",
      goal: "Önce sitede kartları gruplara yerleştir. Sonra merak ettiğin bir konuyu seç, sorular sor, bilgi kartlarından cevap topla, doğruluğunu kontrol et ve bir çıkarım yap.",
      needs: ["Her öğrenciye ya da her iki öğrenciye bir bilgisayar", "Bilgi kartları (ekranda ya da yazdırılmış)"],
      b: ["a", "b", "c", "ç", "d"],
      steps: [
        "Etkinlik bölümündeki üç turu bitir: doğal ve yapay zekâ, doğru ve yanlış iddialar, kullanım alanları.",
        { t: "Bir kelime işlemci programı aç.", pardus: "Menü → Ofis → LibreOffice Writer", windows: "Başlat → Word ya da LibreOffice Writer" },
        "Başlığa yapay zekâ hakkında merak ettiğin konuyu yaz. Örnek: \"Yapay zekâ nasıl öğrenir?\"",
        "Bu konu hakkında \"Neden?\", \"Nasıl?\" ve \"Ne zaman?\" ile başlayan üç soru yaz.",
        "Bilgi kartlarını oku. Sorularının cevaplarını kendi cümlelerinle yaz.",
        "Her cevabın yanına hangi karttan aldığını yaz. Aynı bilgiyi iki kaynakta da bulduysan yanına (doğrulandı) yaz.",
        "\"Bence yapay zekâ gelecekte ... alanında ... değiştirecek, çünkü ...\" cümlesini tamamla.",
        "Belgeni Dosya → Farklı Kaydet ile Belgeler klasörüne 5A_Ayse_YapayZeka gibi kendi sınıfın ve adınla kaydet.",
        "Yanındaki arkadaşının sorularından birini oku ve cevaplamaya çalış."
      ],
      online: "Öğretmeninin izin verdiği, çocuklar için güvenli bir kaynakta sorularından birinin cevabını ara. Bulduğun bilgiyi bilgi kartlarıyla karşılaştır: Aynı mı, farklı mı?"
    },
    tahta: {
      title: "Zekâ haritası ve zaman çizelgesi",
      goal: "Doğal ve yapay zekâyı karşılaştır, sorular sor, zaman çizelgesi kur, bilgileri doğrula ve geleceğe dair çıkarım yap.",
      needs: ["Etkileşimli tahta ya da projeksiyon", "Bilgi kartları (çalışma kâğıdıyla yazdırılır)"],
      b: ["a", "b", "c", "ç", "d"],
      steps: [
        "\"Makineler düşünebilir mi?\" Evet diyenler ve hayır diyenler birer gerekçe söyler.",
        "Tahtaya \"Zekâ\" yazılır, altına \"Doğal zekâ\" ve \"Yapay zekâ\" dalları açılır. Öğretmen Etkinlik bölümündeki kart gruplamanın ilk turunu tahtada açar, gönüllüler kartları yerleştirir.",
        "Gruplar birer örnek alır (robot süpürge, yüz tanıma, çeviri, sürücüsüz araba) ve Neden, Nasıl, Ne zaman soruları hazırlar.",
        "Tahtaya bir zaman çizelgesi çizilir. Gönüllüler bilgi kartlarından 1950, 1956, 1959, 1997 ve 2016 olaylarını yazar.",
        "Karakter canlandırma: Bir öğrenci Alan Turing, bir öğrenci Cahit Arf olur ve bilgi kartına dayanarak kendini 30 saniyede tanıtır.",
        "Öğretmen öğretmen notlarındaki 4 iddiayı okur. Sınıf doğru ya da yanlış der ve hangi karttan kontrol ettiğini söyler.",
        "Her grup bir çıkarım cümlesi yazar: \"Yapay zekâ 10 yıl sonra ... alanını değiştirebilir, çünkü ...\""
      ]
    },
    kagit: {
      title: "Bilgi dedektifleri",
      goal: "Merak ettiğin soruları yaz, iddiaları bilgi kartlarıyla kontrol et ve yapay zekânın etkileri hakkında bir çıkarım yap.",
      needs: ["Yazdırılmış çalışma kâğıdı (bilgi kartları dahil)", "Bir soru kutusu"],
      b: ["a", "b", "c", "ç", "d"],
      steps: [
        "Herkes yapay zekâ hakkında merak ettiği bir soruyu küçük bir kâğıda yazıp soru kutusuna atar.",
        "Sınıf 4'er kişilik gruplara ayrılır. Her gruba bilgi kartları verilir.",
        "Gruplar çalışma kâğıdındaki iddiaları bilgi kartlarıyla karşılaştırır, doğru ya da yanlış diye işaretler ve hangi kartta bulduklarını yazar.",
        "Gruplar kararlarını karşılaştırır. Farklı karar varsa kart birlikte okunur.",
        "Öğretmen soru kutusundan sorular çeker, gruplar kartlara bakarak cevaplar.",
        "Herkes çalışma kâğıdındaki soru tablosunu ve son çıkarım sorusunu tek başına doldurur."
      ],
      sheet: [
        { h: "1. Merak ettiğim konu: ................................................ Sorularım:", type: "table", head: ["Soru türü", "Sorum"], rows: [["Neden?", ""], ["Nasıl?", ""], ["Ne zaman?", ""]] },
        { h: "2. Doğru mu, yanlış mı? Bilgi kartlarıyla kontrol et.", type: "table", head: ["İddia", "D / Y", "Hangi kartta buldum?"], rows: [["Yapay zekâ her zaman doğruyu söyler.", "", ""], ["Cahit Arf 1959'da makinelerin düşünüp düşünemeyeceğini sordu.", "", ""], ["Yapay zekâ ilk kez 2020'de ortaya çıktı.", "", ""], ["Bir bilgisayar 1997'de satranç dünya şampiyonunu yendi.", "", ""], ["Yapay zekânın duyguları vardır.", "", ""]] },
        { h: "3. Bence yapay zekâ gelecekte hangi alanı nasıl değiştirecek? Nedenini de yaz.", type: "lines", n: 2 }
      ]
    }
  },

  diff: {
    destek: { who: "Etkinlikte zorlanan öğrenciler için", items: [
      "Bulmaca bölümünü çöz. Her kelime için \"Bu ne demek?\" sorusuna bir cümleyle cevap ver.",
      "Doğal zekâ ve yapay zekâ örnek kartlarını iki gruba ayır.",
      "Sadece bir soru türüyle (Nasıl?) bir soru yaz ve bilgi kartlarından cevabını bul."
    ] },
    zengin: { who: "Etkinliği erken bitiren öğrenciler için", items: [
      "Yapay zekânın tarımda (bitki hastalığı, sulama) ve turizmde (dijital müze gezisi, gezi önerisi) nasıl kullanılabileceğine örnekler yaz.",
      "Alan Turing ya da Cahit Arf'ın gözünden \"Bugünün yapay zekâsını görseydim...\" diye başlayan kısa bir mektup yaz.",
      "Yapay zekânın olumlu ve olumsuz etkilerini bir tabloda karşılaştır ve kendi görüşünü yaz."
    ] }
  },

  quiz: [
    { q: "Hangisi doğal zekâya örnektir?", o: ["Telefonun yüz tanıması", "Bebeğin yürümeyi öğrenmesi", "Robot süpürgenin çalışması"], a: 1, b: "a", hint: "Doğal zekâ makinelerde değil, canlılarda olur.", why: "Bebeğin yürümeyi öğrenmesi doğal zekâdır. Diğer ikisi makinedir." },
    { q: "Hangisi araştırmaya başlamak için iyi bir sorudur?", o: ["Yapay zekâ yüzümü nasıl tanır?", "Robot süpürge mavi mi?", "Yapay zekâ güzel mi?"], a: 0, b: "b", why: "İyi bir soru, cevabını araştırarak öğrenebileceğimiz bir şeyi sorar.", hint: "Kişiden kişiye değişen bir cevabı araştıramazsın." },
    { q: "1959'da makinelerin düşünüp düşünemeyeceğini soran Türk matematikçi kimdir?", o: ["Cahit Arf", "Alan Turing", "John McCarthy"], a: 0, b: "c", hint: "Seçeneklerden yalnızca biri Türk.", why: "Cahit Arf, makinelerin düşünüp düşünemeyeceğini soran Türk matematikçidir." },
    { q: "Bir bilginin doğru olup olmadığını anlamak için ne yapmalıyız?", o: ["İlk okuduğumuza inanırız", "Başka kaynakla karşılaştırırız", "En uzun yazıyı seçeriz"], a: 1, b: "ç", hint: "Bir bilgiyi tek bir yerden okumak yeter mi?", why: "Bir bilgiyi başka kaynaklarla karşılaştırınca doğru olup olmadığını anlarız." },
    { q: "Yapay zekânın tarımdaki olası etkisi hangisidir?", o: ["Bitki hastalıklarını erken fark etmek", "Yağmur yağdırmak", "Toprağın rengini değiştirmek"], a: 0, b: "d", hint: "Yapay zekâ fotoğraflara bakıp bir şeyleri fark edebilir.", why: "Yapay zekâ bitki fotoğraflarına bakıp hastalığı erkenden fark edebilir." }
  ],

  crossword: [
    { a: "Turing", c: "1950'de makinelerin düşünüp düşünemeyeceğini sordu" },
    { a: "Arf", c: "10 TL'deki matematikçi: Cahit ..." },
    { a: "Doğal", c: "İnsan ve hayvanların zekâsı: ... zekâ" },
    { a: "Satranç", c: "1997'de bilgisayarın şampiyonu yendiği oyun" },
    { a: "Örnek", c: "Yapay zekâ binlerce ... görerek öğrenir" },
    { a: "Kaynak", c: "Bilgiyi başka bir ... ile karşılaştırırız" },
    { a: "Tahmin", c: "Yapay zekâ öğrendiklerine bakarak bunu yapar" },
    { a: "Tarım", c: "Yapay zekâ bu alanda bitki hastalığı bulur" }
  ],

  assessment: {
    tool: "Frayer modeli, çalışma sayfası ve gözlem formu",
    items: [
      "Frayer modeli: \"Yapay zekâ\" için tanım, özellikler, örnekler ve örnek olmayanlar yazılır. (a)",
      "Merak ettiği bir konuyu belirler. (a)",
      "Neden, Nasıl ve Ne zaman ile başlayan anlamlı sorular sorar. (b)",
      "Bilgi kartlarından sorularına uygun bilgi toplar. (c)",
      "İddiaları kaynakla karşılaştırarak doğru ya da yanlış olduğuna karar verir. (ç)",
      "Topladığı bilgilere dayanarak yapay zekânın bir alandaki olası etkisi hakkında gerekçeli çıkarım yapar. (d)"
    ]
  },

  // Ders planı (öğretmende): sıra Sunum → Etkinlik → Deftere yaz. Değerlendirme soruları sunumun sonunda.
  flow: [
    { part: "1. ders" },
    { m: 5, h: "Dikkat çekme", d: "\"Makineler düşünebilir mi?\" (2. slayt). Evet ve hayır diyenler birer gerekçe söyler. Dersin konuları (3. slayt)." },
    { m: 15, h: "Yapay zekâ nedir?", d: "Tanım ve örnekler, doğal zekâ ile yapay zekâ, yapay zekâ nasıl öğrenir (4-7. slayt)." },
    { m: 20, h: "Sor ve araştır", d: "Neden, Nasıl, Ne zaman, Kim soruları: herkes merak ettiği bir soruyu söyler (9. slayt). Kısa tarih ve eşleştirme: bir gönüllü tahtada sürükler (10-11. slayt). Paradaki bilim insanı tahmini (12-13. slayt)." },
    { part: "2. ders" },
    { m: 12, h: "Doğrula ve düşün", d: "Bilgi dedektifinin dört sorusu (15. slayt). Doğru mu, yanlış mı: öğrenciler başparmakla gösterir, sonra cevaplar açılır (16-17. slayt). Alanlara göre etkiler (18. slayt)." },
    { m: 5, h: "Değerlendirme", d: "Sunum sonundaki 3 soru: öğrenciler cevabı parmakla (1-2-3-4) gösterir, sonra doğru şık açılır. Öz değerlendirme slaytıyla kapanış." },
    { m: 15, h: "Etkinlik", d: "Sınıf ortamına göre kart gruplama ve araştırma kartı (laboratuvar), zekâ haritası ve zaman çizelgesi (tahta) ya da bilgi dedektifleri (bilgisayarsız sınıf)." },
    { m: 8, h: "Deftere yaz", d: "Öğrenciler A4 ders notunu defterine geçirir. Her grup çıkarım cümlesini okuyarak kapanış." }
  ],

  teacherNotes: [
    "Tahtada okunacak 4 iddia: 1) \"Yapay zekâ her zaman doğruyu söyler.\" (Yanlış) 2) \"Cahit Arf 1959'da makinelerin düşünüp düşünemeyeceğini sordu.\" (Doğru) 3) \"Yapay zekânın duyguları vardır.\" (Yanlış) 4) \"Bir bilgisayar 1997'de satranç dünya şampiyonunu yendi.\" (Doğru)",
    "Bilgi kartları, internet olmadan bilgi toplama (c) ve doğrulama (ç) yapılabilsin diye hazırlandı. Kartlar çalışma kâğıdıyla birlikte yazdırılır.",
    "Programda öğretmen rehberliğinde güvenli, filtreli yapay zekâ destekli eğitim araçlarının sınırlı kullanımı önerilir. Bu isteğe bağlıdır. Öğrencilerden kişisel hesap açmaları istenmemelidir.",
    "Karakter canlandırmasında öğrenciler bilgi kartındaki bilgiye bağlı kalır. Bilinmeyen ayrıntılar uydurulmamalıdır, bu da doğru bilgi alışkanlığının bir parçasıdır.",
    "Bu ders 5. temadaki yapay zekâ derslerine (BTY.5.5.1, BTY.5.5.2) hazırlıktır. Etik ve güvenlik konuları orada ayrıntılı işlenir."
  ]
});
