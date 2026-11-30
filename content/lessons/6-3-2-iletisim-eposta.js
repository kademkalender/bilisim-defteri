/* 6. Sınıf · Tema 3 · BTY.6.3.2 İletişim teknolojilerini sınıflandırabilme (haftada ayrıca BTY.6.3.3)
   Süreç bileşenleri: a) farklı ve eş zamanlı iletişim sürecinde kullanılan bileşenleri belirler
   b) iletişim araçlarını türlerine göre ilişkilendirir  c) iletişim süreci açısından kullanılan araçları gruplandırır
   YARIM DERS (yakinda: true): şimdilik öğrenci için Sunum ve Deftere yaz. Etkinlik, Mini test, bulmaca ve
   öğretmen ders planı sonra eklenecek; eklenince yakinda alanı silinir. İçerik 11. hafta sunumundan (1. ders). */
BD.lesson({
  id: "6-3-2-iletisim-eposta",
  grade: "6", theme: 3, week: 11,
  title: "İletişim Teknolojileri ve E-posta",
  outcome: "BTY.6.3.2",
  covers: ["a", "b", "c"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  hook: "Başka şehirdeki arkadaşına nasıl ulaşırsın? Telefon, e-posta, mektup, görüntülü görüşme... Peki karşındaki kişi aynı anda mı cevap veriyor, yoksa daha sonra mı?",

  slides: [
    { type: "title", pill: "6. sınıf · 11. hafta", h: "İletişim Teknolojileri ve E-posta", p: "Bir mesaj göndericiden alıcıya nasıl ulaşır? Hangi araçla, ne zaman?" },
    { emoji: "❓", h: "Tahmin et!", p: "Başka şehirdeki arkadaşına bir mesaj gönderdin. Arkadaşın hemen mi cevap verir, yoksa daha sonra mı?", reveal: "İkisi de olabilir! Telefonda aynı anda konuşursunuz. E-postayı ise arkadaşın uygun olduğunda okur ve sonra cevap verir.", b: "c" },
    { emoji: "💬", h: "İletişimin 6 bileşeni", list: [
      "Gönderen: Mesajı oluşturan ve ileten kişi.",
      "Mesaj: İletilen duygu, düşünce ya da bilgi.",
      "Kanal: Mesajın taşındığı yol (ses, kâğıt, internet).",
      "Alıcı: Mesajı alan ve anlamlandıran kişi.",
      "Geri bildirim: Alıcının verdiği cevap (dönüt).",
      "Gürültü: İletişimi bozan her şey."
    ], b: "a" },
    { iletisim: true, h: "İletişim süreci nasıl işler?", b: "a" },
    { emoji: "📞", h: "İletişim teknolojileri nasıl gelişti?", p: "İletişim teknolojileri; bilgi, duygu ve düşünceleri başkalarına iletmek için kullandığımız araçlar ve yöntemlerdir. Mektuptan telgrafa, telefondan internete uzanır.", list: [
      "Geleneksel: mektup, basılı gazete, radyo",
      "Dijital: e-posta, anlık mesajlaşma, görüntülü görüşme"
    ], b: "b" },
    { h: "İletişim araçlarının türleri", cols: [
      { h: "Yazılı", p: "Mektup, gazete, SMS, e-posta" },
      { h: "Sesli", p: "Telefon, radyo, sesli mesaj" },
      { h: "Görsel-işitsel", p: "Televizyon, görüntülü görüşme, video" },
      { h: "Kişisel ve kitle", p: "Bir kişiye: telefon. Herkese: televizyon, radyo" }
    ], b: "b" },
    { h: "Eş zamanlı mı, farklı zamanlı mı?", cols: [
      { h: "Eş zamanlı", p: "Gönderen ve alıcı aynı anda iletişimde, hemen cevap verilir. Örnek: telefon görüşmesi, görüntülü görüşme, canlı ders, anlık sohbet, telsiz." },
      { h: "Farklı zamanlı", p: "Aynı anda olmak gerekmez, alıcı uygun olunca okur. Örnek: e-posta, mektup, SMS, forum, blog yazıları ve yorumları, kaydedilmiş sesli ve görüntülü mesajlar." }
    ], b: "c" },
    // E-posta slaytları BTY.6.3.3 (b) ile ilgili; bu dersin kazanımı BTY.6.3.2 olduğu için b alanı yok.
    { emoji: "✉️", h: "E-posta nedir?", p: "İnternet üzerinden yazı, belge ve resim gönderdiğimiz dijital mektuptur. Genellikle farklı zamanlıdır. Servis örnekleri: Gmail, Outlook, Yahoo Mail, Yandex Mail.",
      tree: "zeynep.yilmaz@ornekposta.com\n\nzeynep.yilmaz   kullanıcı adı\n@               et işareti\nornekposta      alan adı (servis)\n.com            uzantı" },
    { h: "Kullanıcı adı seçerken dikkat!", list: [
      "Türkçe karakter kullanılmaz: ç, ğ, ı, ö, ş, ü",
      "Boşluk olmaz. Nokta ya da alt çizgi olabilir.",
      "Kısa, akılda kalıcı ve ciddi olmalı.",
      "Ad alınmışsa sonuna rakam eklenebilir.",
      "Doğum tarihi, okul numarası gibi kişisel bilgi eklenmez."
    ] },
    { h: "E-postanın bölümleri", list: [
      "Kime: Asıl alıcı.",
      "CC (bilgi): Bilgilendirilen kişiler, herkes görür.",
      "BCC (gizli): Gizli alıcılar, diğerleri göremez.",
      "Konu: Kısa başlık, boş bırakılmaz.",
      "İleti: Mesajın kendisi.",
      "Ek: Dosya, resim ya da ödev."
    ] },
    { h: "Forum ve anlık mesajlaşma", cols: [
      { h: "Forum siteleri", p: "Belirli konularda soru sorulan, bilgi ve deneyim paylaşılan sitelerdir. Farklı zamanlıdır, cevap saatler ya da günler sonra gelebilir." },
      { h: "Anlık mesajlaşma", p: "Yazılı, sesli ve görüntülü görüşme, dosya paylaşımı. Hem eş zamanlı hem farklı zamanlı kullanılır. Örnek: WhatsApp, BiP, Teams, Zoom." }
    ], b: "c" },
    { emoji: "⚠️", h: "Nelere dikkat etmeliyiz?", list: [
      "Amacımıza uygun yazılımı seçmeliyiz.",
      "Kişisel bilgilerimizi korumalıyız.",
      "Uygulamaların yaş sınırlarına dikkat etmeliyiz.",
      "Güvenilir olmayan bağlantılara tıklamamalıyız.",
      "Dijital iletişimde nezaket kurallarına uymalıyız.",
      "Başkalarının kişisel haklarına ve gizliliğine saygı göstermeliyiz."
    ] },
    { emoji: "✏️", h: "Sıra sende!", p: "Deftere yaz bölümündeki maddeleri defterine geçir.", end: true }
  ],

  notebook: [
    { t: "İletişimin bileşenleri: <mark>gönderen, mesaj, kanal, alıcı, geri bildirim</mark>. İletişimi bozan her şeye <mark>gürültü</mark> denir.", b: "a" },
    { t: "İletişim araçlarının türleri: <mark>yazılı</mark> (e-posta, SMS), <mark>sesli</mark> (telefon, radyo), <mark>görsel-işitsel</mark> (televizyon, görüntülü görüşme).", b: "b" },
    { t: "<mark>Eş zamanlı</mark> iletişimde aynı anda konuşuruz (telefon, görüntülü görüşme). <mark>Farklı zamanlı</mark> iletişimde cevap sonra gelir (e-posta, mektup, forum).", b: "c" },
    { t: "E-posta adresi: <mark>kullanıcı adı @ alan adı .uzantı</mark>. Kullanıcı adında Türkçe karakter, boşluk ve kişisel bilgi olmaz." },
    { t: "E-postanın bölümleri: <mark>Kime, CC, BCC, Konu, İleti, Ek</mark>. Konu boş bırakılmaz." }
  ]
});
