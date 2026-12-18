# Bilişim Defteri

5. ve 6. sınıf **Bilişim Teknolojileri ve Yazılım** dersi için hazırlanan, **Maarif Modeli öğrenme çıktılarına bağlı** ve **Türkiye'nin her okulunda çalışacak şekilde** tasarlanmış ders sitesi.

YTÜ BÖTE stajyerleri tarafından geliştirilmektedir.

---

## Hızlı başlangıç

Kurulum yok. `index.html` dosyasına çift tıklayın, site tarayıcıda açılır. İnternet gerekmez.

Okula götürmek için klasörün tamamını USB belleğe kopyalayın ve okul bilgisayarında `index.html` dosyasını açın.

**Ekibe katılınca bir kez** `tools/kur.sh` (Pardus/Linux/macOS) ya da `tools/kur.bat` (Windows) çalıştırın. Bundan sonra her commit öncesi `node tools/dogrula.js` otomatik çalışır, hata varsa commit durur.

Claude Code ile çalışıyorsanız oturum başı kontrolü otomatiktir. Her oturum açılışında `tools/hooks/oturum-basi.js` GitHub'da başkasının push ettiği commit'leri bildirir (ayar: `.claude/settings.json`). Claude Code ilk açılışta bu proje hook'u için izin isteyebilir. **Bu izni verin**, yoksa kontrol çalışmaz.

---

## Temel ilkeler

### 1. Her şey bir kazanıma bağlı
- Resmi öğrenme çıktıları ve süreç bileşenleri `content/program.js` içindedir ve **sadece MEB programından birebir** alınır.
- Her ders tek bir öğrenme çıktısına (`outcome`) bağlanır ve işlediği süreç bileşenlerini (`covers`) belirtir.
- Her slayt, deftere yaz maddesi, etkinlik ve test sorusu hangi süreç bileşenine hizmet ettiğini (`b`) gösterir.
- **Kazanım haritası** sayfası hangi süreç bileşeninin hangi derste işlendiğini, hangilerinin eksik kaldığını otomatik gösterir.

### 2. Her okul aynı şartlarda değil
Öğretmen, **Sınıf ayarları**'ndan okulunun şartlarını bir kez seçer:

| Ayar | Seçenekler | Ne değişir? |
|---|---|---|
| Sınıf ortamı | 💻 Bilgisayar laboratuvarı · 🖥️ Sadece etkileşimli tahta · ✏️ Bilgisayarsız sınıf | Her derste o ortama özel etkinlik gösterilir |
| İşletim sistemi | Pardus · Windows | Etkinlik yönergeleri o sistemin menülerine göre yazılır |
| İnternet | Var · Yok / çok yavaş | İsteğe bağlı çevrim içi öneriler gizlenir, bilgi kartları kullanılır |

Bu ilkelere göre:
- **İnternet gerekmez.** Tüm içerik sitenin içindedir. Dış font, dış kütüphane, video bağlantısı yoktur. Araştırma etkinlikleri için dersin içinde **bilgi kartları** vardır.
- **Bilgisayar gerekmez.** Her dersin `tahta` ve `kagit` etkinlikleri ve bir **yazdırılabilir çalışma kâğıdı** (`#yazdir-<id>`) vardır. Programdaki "teknolojik altyapı yoksa basılı kaynaklar kullanılabilir" notuna dayanır.
- **Pardus öncelikli.** MEB okullarındaki bilgisayarlar ve etkileşimli tahtalar (ETAP) çoğunlukla Pardus kullanır. Yönergeler LibreOffice gibi Pardus'ta hazır gelen programlara göre yazılır.
- **Eski bilgisayarlarda çalışır.** Toplam boyut birkaç yüz KB'dir. Chrome 84+, Firefox 78+ hedeflenir. Yeni CSS özellikleri (color-mix, :has, container query) kullanılmaz.
- **Etkileşimli tahtaya uygun.** Tam ekran slayt, dokunmayla çalışan eşleştirme ve sorular, büyük yazı (A+) modu vardır.

### 3. Dersteki akışa uygun
Öğretmen sunumu tahtada açar, öğrenciler aynı dersi kendi bilgisayarında açar. Site hep öğrenci görünümünde açılır; rol seçimi ve şifre yoktur.

Ders sayfası sekmelidir, aynı anda tek bölüm görünür:

1. **Sunum:** Çizimli slaytlar (1600×900 PNG, `tools/deste` ile çizilir). Sitede çalışan eşleştirme slaytı ve sonda tıklanabilir sorular vardır. Öğretmenle birlikte takip edilir.
2. **Deftere yaz:** A4 ders notu (`defterSayfa`); öğrenci defterine geçirir. Yoksa 3–5 maddelik liste (`notebook`).
3. **Etkinlik:** Varsa önce sitenin içinde çalışan uygulama (kart gruplama, hesap tablosu, arama motoru, sanal masaüstü, e-posta), site her görevi kontrol eder. Sonra aynı iş gerçek bilgisayarda, işletim sistemine göre adım adım ("Yaptım" düğmesiyle).

Biten bölümün sekmesinde numara yerine ✓ görünür. Tarayıcının geri tuşu önceki sekmeye döner.

**Kapalı bölümler.** Sınıfta işlevsiz bulunduğu için şunlar siteden kaldırıldı ama kodda duruyor: Oyun, Mini test ve Bulmaca sekmeleri (`assets/app.js` başında `EK_BOLUM = false`), Sınav çalışma soruları (`#sinav`), öğretmen görünümü (ders planı sekmesi, Kazanım haritası, Çalışma kâğıtları, Sınıf ayarları; `S.role = "ogrenci"`). Ders dosyalarındaki `quiz`, `crossword` ve `sort` alanları ile bunların `dogrula.js` kontrolleri yerinde kalır; geri açmak için `app.js` başındaki iki satırı değiştirmek yeter.

Ana sayfada sınıf seçilir. Haftalar şeritte dönem dönem görünür; şeridin sonundaki "2. dönem" düğmesiyle öteki döneme geçilir (5. sınıfta 37, 6. sınıfta 36 hafta); hazır haftaya basınca "Başla" düğmesi açılır, henüz hazır olmayan haftada en yakın hazır ders önerilir. Arama kutusu hafta numarasını da anlar (`7`, `7. hafta`); aramadan seçilen hafta açılır ve ekrana gelir.

---

## Klasör yapısı

```
bilisim-defteri/
├─ index.html                  Sitenin giriş dosyası
├─ tasarim-sistemi.html        Bileşen kataloğu (sitenin stilleriyle, internetsiz açılır)
├─ assets/
│  ├─ style.css                Tasarım (sadece açık tema)
│  ├─ mulish.css               Gömülü yazı tipi (lisans: mulish-OFL.txt)
│  ├─ app.js                   Sayfalar, ders sekmeleri, yazdırma
│  ├─ ikonlar.js               Arayüzün SVG ikonları (BD.icons)
│  ├─ crossword.js             Bulmaca oluşturucu ve harf temizleme (cwClean; bölüm kapalı)
│  ├─ oyun-core.js             Oyunun türü, turları ve sıradaki kart (bölüm kapalı)
│  ├─ iletisim.js              İletişim süreci simülasyonu (slayt: iletisim: true)
│  ├─ eslestir.js              Sürükle-bırak eşleştirme slaytı (slayt: eslestir)
│  ├─ soru.js                  Tıklanabilir dört şıklı soru slaytı (slayt: soru)
│  ├─ yaris.js                 İki kişilik "Yapmalı mıyım?" yarışması (slayt: yaris)
│  ├─ defter-sayfa.js          Deftere yaz bölümündeki A4 ders notu (defterSayfa)
│  ├─ uyg.js                   Etkinlik uygulamaları ve ortak görev paneli (uygulama: { tur })
│  ├─ grupla.js                Uygulama: kart gruplama
│  ├─ tablo.js                 Uygulama: hesap tablosu (formül, sıralama, grafik)
│  ├─ arama.js                 Uygulama: internetsiz arama motoru (operatörler)
│  ├─ gmail.js                 Rehberli e-posta benzetimi
│  ├─ sim-core.js, sim-ui.js   Sanal masaüstü (mantık ve görünüm)
│  └─ hafta.js, shuffle.js …   Yardımcılar
├─ content/
│  ├─ program.js               Resmi öğrenme çıktıları (MEB'den birebir)
│  ├─ plan.js                  Haftalık plan, okul takvimi, varsayılan ayarlar
│  ├─ img/<ders-id>/           Sunum slaytlarının PNG'leri
│  └─ lessons/
│     ├─ _SABLON.js            Yeni ders şablonu
│     └─ <ders-id>.js          Her ders bir dosya (ör. 6-3-1-ileri-arama.js)
├─ tools/
│  ├─ dogrula.js               İçerik doğrulama (commit öncesi çalışır)
│  ├─ deste/                   Sunum çizici: desteler/<ders-id>.js → cek.js ile PNG
│  ├─ *.test.js                node:test testleri
│  └─ ux-test/                 Sentetik kullanılabilirlik testi
├─ README.md
├─ NOTLAR.md                   Çalışma günlüğü (en yeni kayıt üstte)
├─ TASARIM-SISTEMI.md          Renk, yazı, ölçü ve bileşen kuralları
├─ ICERIK-REHBERI.md           Ders yazarken uyulacak kurallar
└─ YAZIM-REHBERI.md            Ses tonu ve arayüz metni kuralları
```

İçerikler `.json` değil `.js` dosyasıdır. Böylece site sunucu olmadan, çift tıklayarak ve internetsiz açılabilir.

---

## Yeni ders ekleme

1. `content/lessons/_SABLON.js` dosyasını kopyalayın, adını ders id'siyle aynı yapın.
2. Alanları `ICERIK-REHBERI.md` kurallarına göre doldurun.
3. `index.html` içindeki "Dersler" bölümüne `<script src="content/lessons/DOSYA.js"></script>` satırını ekleyin.
4. `content/plan.js` içinde ilgili haftanın `lesson` alanına ders id'sini yazın.
5. Siteyi açıp üç sınıf ortamını da deneyin ve çalışma kâğıdını yazdırma önizlemesinde kontrol edin.
6. `node tools/dogrula.js` komutunu çalıştırıp hata çıkmadığından emin olun.

---

## İçeriği doğrulama

```
node tools/dogrula.js
```

`content/program.js`, `content/plan.js` ve `content/lessons/` içindeki ders dosyalarını tarayıcıdaki gibi sırayla yükler (npm paketi kullanmaz, sitenin parçası değildir) ve `ICERIK-REHBERI.md` kurallarına göre kontrol eder.

**HATA (kırmızı, çıkış kodu 1):** outcome kodu `program.js`'te yok, bir süreç bileşeni için slayt/defter/test eksik, `lab`/`tahta`/`kagit` etkinliklerinden biri boş ya da covers'ı kapsamıyor, `kagit` etkinliğinde `sheet` yok, test cevap indeksi geçersiz, sınıflandırma kartları karıştırılınca orijinal sırada kalıyor, bulmaca kelimesi temizlenince harf kaybediyor (boşluk, tire, tanınmayan harf), bulmacaya yerleşmeyen kelime var, ızgarada ipucusuz bir harf dizisi oluşmuş, `plan.js`'teki bir ders id'si yok ya da `index.html`'e eklenmemiş, dosya adı ders id'siyle uyuşmuyor.

**UYARI (sarı):** `lab` etkinliğinde program/menü açma geçen bir adımda Pardus/Windows yönergesi yok, ders akışı toplamı 80 dk değil, slayt/defter/adım/test/bulmaca sayıları `ICERIK-REHBERI.md` §4'teki önerilen aralığın dışında.

`_SABLON.js` taranmaz.

---

## Durum

| Sınıf | Hazır dersler (hafta) | Öğrenme çıktıları |
|---|---|---|
| 5 | 1, 2, 3, 4, 6, 7, 8, 13 | `program.js`'te bütün temalar (BTY.5.1.1 – 5.6.4) |
| 6 | 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13 (5. hafta Code Week) | `program.js`'te bütün temalar (BTY.6.1.1 – 6.6.3) |

Hafta düzeni okulun 2026-2027 yıllık planına göredir (`content/plan.js`). Hazır derslerin bir kısmı `yakinda: true` ile işaretlidir.

---

## Yol haritası

- [ ] Kalan haftaların dersleri (plan.js'te `lesson: null` olanlar)
- [ ] Yönetim paneli (Supabase): ders formu, slayt yükleme, bulmaca önizleme. Panel içeriği yine bu `.js` biçiminde dışa aktarabilmeli, böylece internetsiz kullanım bozulmaz.
- [ ] Kayıtlı "Yaptım" ve defter işaretleri adım sırasına göre tutuluyor. Ders içeriğinde adım ya da madde eklenip silinince işaretler kayabilir. Adımlara sabit kimlik vermek ya da içerik değişince kayıtları sıfırlamak gerekebilir.
- [ ] Gerçek sınıfta kullanılabilirlik testi (öğrenci gözlemi + öğretmen görüşmesi)

---

## Kaynaklar

- MEB TYMM Bilişim Teknolojileri ve Yazılım, 5. sınıf 1. tema: https://tymm.meb.gov.tr/bilisim-teknolojileri-ve-yazilim-dersi/unite/674
- MEB TYMM Bilişim Teknolojileri ve Yazılım, 6. sınıf 1. tema: https://tymm.meb.gov.tr/bilisim-teknolojileri-ve-yazilim-dersi/unite/681

## Sentetik kullanılabilirlik testi

```
node tools/ux-test/runner.mjs
node tools/ux-test/report.mjs
```

Betiklenmiş bir persona aynı görevleri iki versiyonda (bir git commit'i ve şimdiki hâl) yapar: tıklama, tuş, kaydırma ve dolayım sayılır, süre sabit bir tempo modeliyle hesaplanır, ekran kaydı alınır. Sonuç `tools/ux-test/results/report.html` dosyasıdır (videolar içinde, git'e girmez). Görevler, versiyonlar ve rapor metni `tools/ux-test/ux-test.config.mjs` içindedir. Yüklü Chrome ve Node 22+ ister, npm paketi kullanmaz. Bu kullanıcı araştırması değildir; gerçek öğrencilerle yapılan testin yerini tutmaz.
