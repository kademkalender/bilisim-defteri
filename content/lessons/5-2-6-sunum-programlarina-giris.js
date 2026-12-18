/* 5. Sınıf · Tema 2 · BTY.5.2.6 Sunum programlarından yararlanabilme
   Süreç bileşenleri: a) sunum programlarının temel özelliklerini tanır  b) uygun sunum programını belirler
   c) belirlenen sunum programının arayüz özelliklerini kullanır  ç) kullanılan sunum programını kullanım alanları/verimliliği açısından değerlendirir
   SADECE SUNUM (sadeceSunum: true): 13. haftaya tıklayan doğrudan sunumu görür.
   Slaytlar öğretmenin "Sunum_Programlarina_Giris_5_Sinif_gorselli.pdf" sunumundan (kapakta 13. hafta yazıyor; 2026-2027 yıllık planına göre 13. haftada) birebir görsel olarak alındı: content/img/5-2-6-sunum-programlarina-giris/ */
BD.lesson({
  id: "5-2-6-sunum-programlarina-giris",
  grade: "5", theme: 2, week: 11,
  title: "Sunum Programlarına Giriş",
  outcome: "BTY.5.2.6",
  covers: ["a", "b", "ç"],
  duration: "2 ders saati (40+40 dk)",
  yakinda: true,
  testYok: true,
  sadeceSunum: true, // yalnızca Sunum sekmesi; hafta satırı doğrudan sunumu açar

  slides: [
    { img: "01-kapak.png", alt: "5. SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · 13. HAFTA. Sunum Programlarına Giriş. Sunum nedir · Sunum programları · Yapay zekâ araçları · PowerPoint." },
    { img: "02-dusunelim.png", alt: "DÜŞÜNELİM. Çok kalabalık bir gruba aynı anda bir mesaj iletmen gerekse neler kullanırdın? Telefon, afiş, megafon, kamera, e-posta ve sunum çizimleri; yanında kalabalık bir öğrenci grubu." },
    { img: "03-konular.png", alt: "SUNUM PROGRAMLARI. Bugün neleri konuşacağız? 1. Sunum nedir? 2. Sunum programları nelerdir? 3. Yapay zekâ destekli sunum araçları. 4. Etik, lisanslama ve telif." },
    { img: "04-b1.png", alt: "1. Sunum nedir? Sunum · Slayt · Dikkat edilecekler." },
    { img: "05-sunum-nedir.png", alt: "SUNUM NEDİR? Şu an izlediğiniz de bir sunum! Sunum: Bir bilgiyi, fikri veya mesajı slaytlar kullanarak anlatmaya sunum denir. Slayt: Bir sunumda kullanılan her bir sayfaya verilen addır. İçinde yazı, resim, şekil, video gibi bilgiler bulunabilir. 1. slayt, 2. slayt, 3. slayt, 4. slayt: şu an buradayız! Her sayfa bir slayt, hepsi birlikte bir sunum." },
    { img: "06-ogeler.png", alt: "KISA ETKİNLİK. Bu sunumun slaytlarında neler gördün? Bir slaytın içinde hangi öğeler olabilir? Say bakalım. 1. Yazı. 2. Resim. 3. Şekil. 4. Video." },
    { img: "07-neden.png", alt: "SUNUM NEDİR? Neden sunum kullanırız? Daha fazla kişiye hitap eder. Görseller ile anlatımı güçlendirir. Daha dikkat çekicidir. Akılda kalıcıdır. Bilgiyi düzenli aktarır." },
    { img: "08-dikkat.png", alt: "SUNUM HAZIRLARKEN. Dikkat edilecekler. Yazılar okunaklı olmalı: Büyük, sade bir yazı tipi seç. Gereksiz süslemelerden kaçınılmalı: Çok renk ve süs dikkati dağıtır. Görseller konuya uygun olmalı: Konuyu anlatmayan görsel koyma. Her slaytta çok fazla yazı olmamalı: Kısa cümleler, madde madde. Her kuralda yanlış ve doğru örnek slayt gösteriliyor." },
    { img: "09-hangisi.png", alt: "KISA ETKİNLİK. Hangi slayt daha iyi: A mı, B mi? Elini kaldır, nedenini söyle. A: Güneş Sistemi hakkında, çok renkli, süslü ve çok yazılı bir slayt. B: Güneş Sistemi başlıklı, iki kısa maddeli (8 gezegen vardır, merkezde Güneş bulunur) sade bir slayt." },
    { img: "10-b2.png", alt: "2. Sunum programları nelerdir? Temel özellikler · En çok kullanılan programlar." },
    { img: "11-ozellikler.png", alt: "SUNUM PROGRAMLARI. Sunum programlarının temel özellikleri. Slayt ekleme. Metin kutusu ekleme. Görsel / şekil / tablo ekleme. Geçiş efektleri. Animasyonlar. Tema seçme. Arka plan ekleme. Ses / video ekleme.", b: "a" },
    { img: "12-programlar.png", alt: "SUNUM PROGRAMLARI. En çok kullanılan sunum programları. Microsoft PowerPoint: Windows ve Mac için en yaygın program. LibreOffice Impress: Ücretsiz ve açık kaynaklı. Google Slides: Tarayıcıda çalışır, birlikte düzenlenir. Keynote: Apple cihazlarında kullanılır." },
    { img: "13-oy.png", alt: "KISA ETKİNLİK. Bu programlardan hangisini duydun veya kullandın? El kaldırarak oy verelim. A: PowerPoint. B: LibreOffice Impress. C: Google Slides. D: Keynote." },
    { img: "14-b3.png", alt: "3. Yapay zekâ destekli sunum araçları. Araçlar · Olanaklar." },
    { img: "15-yz-araclar.png", alt: "YAPAY ZEKÂ. Yapay zekâ destekli sunum araçları. Canva: Hazır şablonlarla tasarım. Gamma: Konudan slayt taslağı. Tome: Hikâye anlatır gibi sunum. Beautiful.ai: Otomatik slayt düzeni. Microsoft Copilot Tasarımcı: Tariften görsel üretme. Yapay zekâ bir yardımcıdır; sunumu hazırlayan yine sensin." },
    { img: "16-yz-olanaklar.png", alt: "YAPAY ZEKÂ. Yapay zekâ araçlarının sunduğu olanaklar. Otomatik tasarım: Slaytları kendisi düzenler. İçerik önerisi: Başlık ve metin fikri verir. Tema önerisi: Konuya uygun renk ve tema bulur. Görsel üretme: Yazdığın tarife göre resim çizer." },
    { img: "17-b4.png", alt: "4. Etik, lisanslama ve telif. Yapay zekâ içeriklerinde dikkat · Dosya uzantıları · Karşılaştırma." },
    { img: "18-yz-dikkat.png", alt: "YAPAY ZEKÂ. Yapay zekâ içeriklerinde dikkat. Doğru olmayabilir: Üretilen görsel veya metin yanlış olabilir. Telif hakları olabilir: Her içerik serbestçe kullanılamaz. Gerçeklik kontrol edilmeli: Bilgiyi başka bir kaynaktan doğrula. Etik sorumluluklar: Başkasının emeğine saygı göster." },
    { img: "19-yz-soru.png", alt: "KISA ETKİNLİK. Yapay zekâ sana bir bilgi verdi (Penguenler uçabilir!). Sence ne yapmalısın? Doğru olanı seç. A: Hemen sunuma koyarım. B: Başka bir kaynaktan doğrularım. C: Hiç kullanmam. D: Başkasına sorarım ama kontrol etmem." },
    { img: "20-uzantilar.png", alt: "DOSYA UZANTILARI. Sunum dosya uzantıları. .pptx: Düzenlenebilir sunum. .pdf: Değiştirilemez, kolay paylaşım." },
    { img: "21-karsilastir.png", alt: "KARŞILAŞTIRALIM. PowerPoint ve Google Slides. PowerPoint: Ücretli. İnternetsiz çalışır. Bilgisayara kurulur. Google Slides: Ücretsiz. İnternet üzerinden çalışır. Her yerden erişilir, birlikte düzenlenir.", b: "ç" },
    { img: "22-internet.png", alt: "KISA ETKİNLİK. Okulda internet yok. Sunumu hangisiyle yaparız? PowerPoint mi, Google Slides mi? Neden? A: PowerPoint. B: Google Slides.", b: "b", end: true }
  ],
  notebook: []
});
