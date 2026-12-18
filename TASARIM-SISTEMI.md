# Tasarım sistemi

Omurga İstanbul Senin'in Senin UI sisteminden uyarlandı: token katmanları, ölçüler, yazı tipi ve bileşen biçimleri. Renkler bu projenin. Değerlerin tek kaynağı `assets/style.css` içindeki `:root` bloğudur.

Canlı katalog: `tasarim-sistemi.html` (çift tıklayınca açılır). Renkler, yazı, ölçüler, ikonlar, ses ve yazım ile 32 bileşen sitenin kendi stilleriyle ve gerçek ders verisiyle çizilir. Her bileşenin Önizleme, Çeşitler ve Kod sekmesi, Özellikler paneli ve kullanım kuralları vardır. Üstteki Görünüm düğmesi öğretmen ve öğrenci hâlini değiştirir. Yeni arayüz bu bileşenlerle yapılır; yeni bileşen önce kataloğa eklenir.

## Kurallar

- Renk, köşe, boşluk ve kontrol yüksekliği yazarken doğrudan değer değil token kullan.
- Sadece açık tema. Senin UI'daki koyu tema alınmadı.
- Düz metin ve kontrollerde kontrast en az 4,5:1 olmalı. Soluk projeksiyon için bu sınırın altına inme.
- Ana renk eylem ve seçili durum içindir. Sarı yalnızca vurgu içindir, geniş alanlarda zemin olmaz.

## Renkler

| Token | Değer | Kullanım |
|---|---|---|
| `--action-primary` | `#1E4FA3` | Ana düğme, seçili durum, bağlantı, 5. sınıf |
| `--action-primary-hover` | `#183F82` | Üzerine gelince |
| `--action-primary-pressed` | `#133268` | Basılınca |
| `--action-primary-subtle` | `#E6EEFA` | Açık lacivert zemin |
| `--surface-default` | `#FFFFFF` | Kart |
| `--surface-subtle` | `#F1F2F7` | Sayfa zemini |
| `--surface-hover` | `#F6F7FA` | Nötr kontrol üzerine gelince |
| `--surface-setting` | `#E6E3DC` | Üst bantta rol ve A+ düğmesinin bej zemini |
| `--text-primary` | `#1F2430` | Ana yazı |
| `--text-secondary` | `#5B6270` | Yardımcı yazı |
| `--border-default` | `#E1E4EC` | Kart kenarı |
| `--border-strong` | `#C5CAD3` | Kontrol kenarı |
| `--feedback-success` / `-subtle` | `#157A4C` / `#E3F4EB` | Doğru, tamamlandı, hazır |
| `--feedback-error` / `-subtle` | `#D1242F` / `#FDECEC` | Yanlış, silme onayı |
| `--grade-6` / `-subtle` | `#B8480A` / `#FDEDE3` | 6. sınıf |
| `--highlight` / `-subtle` | `#FFD23F` / `#FFF3C4` | Fosforlu kalem vurgusu |
| `--notebook-line` / `--notebook-margin` | `#D5DBE8` / `#E58A8A` | Defter çizgisi ve kenar çizgisi |
| `--slide-bg` / `--slide-bg-light` | `#12306B` / `#1E4FA3` | Slayt zemini |

Beyaz yazıyla kontrast: lacivert 7,77:1, kiremit 5,29:1.

### Öğrenci görünümü renkleri

| Token | Değer | Kullanım |
|---|---|---|
| `--theme-1` … `--theme-6` | `#0B7169` `#6B3FA0` `#1D5FA8` `#B0263A` `#2E6B30` `#A8460F` | Temanın rengi: "Bu hafta" kartı, Bütün dersler kartları, ders bandı |
| `--accent-light` | `#5BC2F7` | Maskotun açık mavisi (ayraç, yanak, kalem): "Sıradaki" etiketi. Üstünde yazı koyu (7,8:1); beyaz yazıyla 2:1, beyaz yazı ya da tek başına bilgi taşıyan çizgi olarak kullanılmaz |
| `--sec-slayt` | `#1E4FA3` | Sunum bölümü |
| `--sec-defter` | `#FFD23F` | Deftere yaz bölümü, üstünde yazı koyu |
| `--sec-etkinlik` | `#157A4C` | Etkinlik bölümü |
| `--sec-test` | `#5B3FB5` | Mini test bölümü |
| `--sec-bulmaca` | `#B8480A` | Bulmaca bölümü |
| `--sec-oyun` | `#B0263A` | Oyun bölümü, oyundaki sayaç ve maskotun sepeti, beyaz yazıyla 6,6:1 |

Beyaz yazıyla en düşük kontrast 5,29:1 (bulmaca), defter sarısında koyu yazı 10,75:1. Renk tek başına bilgi taşımaz: bölümün adı, ikonu ve "Bitti ✓" ya da "Sıradaki" rozeti hep yazılı.

## Yazı

- **Mulish**, siteye gömülü: `assets/mulish.css`. Firefox `file://` altında ayrı font dosyası yüklemediği için dosya base64 olarak CSS'in içindedir. Lisans: `assets/mulish-OFL.txt`.
- Kod ve kazanım kodları sistemin eş aralıklı yazı tipiyle yazılır (`--font-mono`).
- Taban boyut `--base` (17 px, A+ modunda 20 px).
- Yazı ölçeği 8 basamak, yeni boyut yazılmaz:

| Token | Değer | Kullanım |
|---|---|---|
| `--fs-xs` | .8rem | Küçük etiket, kod, şerit alt yazısı |
| `--fs-sm` | .9rem | Yardımcı yazı, düğme, geri bildirim, kart alt yazısı |
| `--fs-md` | 1rem | Gövde |
| `--fs-lg` | 1.2rem | Kart ve alan başlığı, büyük düğme |
| `--fs-xl` | 1.5rem | Bölüm ve sayfa başlığı |
| `--fs-2xl` | 1.9rem | Ders adı, hafta kartı başlığı |
| `--fs-3xl` | 2.5rem | Büyük hafta kartı başlığı, rakam kutusu |
| `--fs-4xl` | 3.6rem | Hafta ve sınıf rakamı |

- Kalınlık yalnızca üç: 400 gövde ve açıklama, 700 vurgu, düğme ve başlık, 900 büyük rakam. 600 ve 800 kullanılmaz.
- Slayt içi (`em`), sanal masaüstü (`.sim-*`), yazdırma sayfası (`.sheet`), bulmaca hücresi ve ikon kareleri kendi ölçülerini kullanır.

## Ölçüler

| Grup | Tokenlar |
|---|---|
| Boşluk | `--space-1` 4, `-2` 8, `-3` 12, `-4` 16, `-5` 20, `-6` 24, `-8` 32, `-10` 40 px |
| Köşe | `--radius-sm` 8 (küçük iç öğe), `-md` 12 (düğme, kontrol, ikon karesi), `-xl` 18 px (kart), `-pill` 999 px (rozet). 14 px (`-lg`) 12 ile ayırt edilmediği için kaldırıldı |
| Kontrol | `--size-control-sm` 40, `-md` 50 px |
| Gölge | `--shadow-sm`, `--shadow-md` |

## Bileşenler

> **Kapalı bölümler.** Site hep öğrenci görünümünde açılır; öğretmen modülü (ana sayfa, ders planı, Kazanım haritası, Çalışma kâğıtları, Sınıf ayarları, A+) ile Oyun, Mini test, Bulmaca ve Sınav çalışma soruları kapalı (`assets/app.js` başında `S.role` ve `EK_BOLUM`). Aşağıda bu bölümlerin kuralları yeniden açılırsa diye duruyor; sitede görünen ders sekmeleri Sunum, Deftere yaz ve Etkinlik'tir. Hakkımızda sayfası (`#hakkimizda`) Yol, başlık (`.hello`) ve düz paragraflarla yapılır.

- **Düğme (`.btn`):** 50 px, `--radius-md`. Varsayılanı beyaz zemin ve lacivert kenarlıktır, `.primary` dolu laciverttir. Bir görünümde tek birincil düğme hedeflenir.
- **Üst bant (`.top`):** İki rolde de beyaz zeminde (`--surface-default`), altta ince çizgi ve hafif gölge (`--shadow-sm`); gri sayfa zemininden ayrılır. Logo maskot.
- **Seçim düğmesi (`.chip-btn`):** 40 px, `--radius-md`. Seçilince dolu lacivert olur. Üst bantta 48 px, beyaz zemin ve ince kenarlık; açık olan sayfa dolu lacivert. Rol ve A+ ayar olduğu için ince ayraçla ayrılır, bej zeminli ve kenarlıksızdır. A+ yalnızca öğretmende görünür, basılıyken lacivert. A+ açıkken sayfa genişliği 1320 px olur. 1180 px'in altında bant düğmelerinin iç boşluğu 8 px, arama kutusu en az 160 px: öğretmen bandı 1024 px'te de tek satırdır.
- **Kart (`.card`):** Beyaz zemin, 1 px `--border-default`, `--radius-xl`.
- **Etiket (`.tag`):** Açık zemin ve aynı ailenin koyu yazısı.
- **Hafta satırı (`.week`):** Hafta numarası ve ders adı aynı satırda (`7. hafta · Dosya ve Klasör Yönetimi`). Durum etiketi sabit genişliktedir, kodlar aynı sütunda durur. Öğrencide hazır olmayan satır soluktur ve açılmaz. Öğretmende her satır açılır, bu yüzden yazı soluk değildir; durumu etiket söyler. Çalışma kâğıtları sayfasında satır bağlantıdır, doğrudan kâğıdı açar. Özel hafta (Code Week, dönem sonu) iki rolde de açılmayan soluk satırdır, kodu yoktur, etiketi "Özel hafta"; bir önceki haftanın temasında durur. "Etkinlik" kelimesi ders bölümüne ayrılmıştır, haftalar için kullanılmaz.
- **Ders sekmesi (`.tab`, öğretmen):** Ortak alt çizgide durur, etkin olanın çizgisi kalın ve koyu. Numara karesi bölümün renginde (`--sec-*`, ders planı gri), biten bölümde yeşil ✓ olur. Öğretmen bölüm kartlarını kullanmaz: derste sık bölüm değiştirdiği için her bölüm tek tıkla açılır. Öğretmende bölümün içinde renkli başlık yoktur, sekme adı ve rengi zaten gösterir; yerinde tek satır açıklama durur (`.block-hint`). Sunum sekmesi açılınca sekmeler üste kayar, slayt ekrana sığacak kadar büyür.
- **Renkli kartlar (iki rol):** Tasarım seçimi `mockups/` içindeki B yönü. Düz renkli büyük kartlar, gölge ve gradyan yok, ikonlar satır içi SVG, emoji değil. Liste `assets/ikonlar.js` içinde (`BD.icons`), `app.js` onları `icon()` ile çizer. Düğme ve ortam ikonları da bu listeden gelir. Arayüzde emoji yok: doğru cevapta ✓, kutlamayı bitişte maskot ve konfeti taşır (slayt içeriğindeki emojiler hariç).
  - Üst bant beyaz zeminde: logo ve kilit ikonlu "Öğretmen" düğmesi. Arama öğrencide yok.
  - Okul monitörü: 1500 px'ten geniş ve 880 px'ten yüksek ekranda (ör. 1920×1080) içerik 1440 px, temel yazı 22 px, boşluk tokenları ve px ile verilen bileşen ölçüleri (`calc(Npx * var(--k))`) %30 büyür. Dizüstü (1366×768) ve 5:4 monitör (1280×1024) değişmez. Yeni bileşende sabit px ölçü varsa `var(--k)` ile çarpılır.
  - Telefon (560 px ve altı, 375 px denendi): üst çubukta logo ve arama yan yana, menü altında tek satır kaydırılır; ders sekmeleri tek satır kaydırılır; bölüm başlığındaki "Bölümler" düğmesi sığmazsa alt satıra iner; bölüm kartları 140 px; defter başlığı satıra sığmazsa alta uzar; sayfa yatay kaymaz.
  - Maskot: logodaki defter karakteri (`assets/maskot.webp`, sekme simgesi `assets/maskot-64.png`). Logoda 46 px, Bu hafta kartının sağında 150 px (760 px ve altında gizli), ders bitti mesajında ve boş durumlarda 110 px, bitiş mesajlarında 64 px (`.end-msg`: etkinlik bitti, test sonucu, oyun ve bulmaca tamam, sanal masaüstü tebrik). Süstür (`alt=""`); ders içinde yalnızca sonda çıkar, logo dışında ekranda en fazla bir tane. Tek poz var; yeni poz çizerden gelir.
  - Ana sayfa başlığı (`.hello h1`) 1.5rem: öğrencide "Merhaba!" selamı, öğretmende "Hangi dersi işleyeceksiniz?". Sayfanın en büyük yazısı hafta kartındaki ders adı (1.9rem). Öğrencide sınıf kartlarının üstünde "Sınıfın" etiketi (`.label-h`). Sınıf bir kez seçilince (`S.gradeSet`) kartlar küçülür (`.grade-cards.compact`, 52 px) ve başlıkla aynı satırda sağa geçer (`.hello-row`, `.grade-pick`); telefonda başlığın altında. Öğrencide açılan yeri Bu hafta kartı alır (761 px ve üstünde 310 px, ders adı 2.5rem, maskot 250 px), altta boşluk kalmaz.
  - Ana sayfa: iki sınıf kartı (`.grade-card`; seçili olan iki sınıfta da dolu mavi, sınıfın rengi yalnızca seçili olmayan kartın numarasında), selam ve sınıf seçici tek beyaz şerit (`.hello-row`, sınıf seçildikten sonra), "Bu hafta" paneli (`.wk-panel`: üstte temanın renginde kart `.wk-hero`, büyük hafta numarası, kartın ne olduğu ders adının üstünde `.wk-label` ile yazar, ayrı başlık yok; altta beyaz zeminde `.wk-nav`), panelin içinde 11 haftalık (560 px ve altında 5 haftalık) hafta şeridi (`.wk-strip`, ‹ › ile sayfa geçer, sayfa dönem sınırını geçmez ve üstünde dönem yazar, dönemin ucundaki ‹ › mavi dolu ve öbür dönemin adını taşır; takvim haftasında kesikli mavi çerçeve ve "takvim", seçili haftanın üstünde karta bakan küçük mavi üçgen, özel haftada (5. Code Week, 18. dönem sonu) "özel" yazar; özel haftanın kartı koyu zeminde not gösterir). Haftanın dersi hazır değilse kart en yakın hazır derse götüren düğmeyi gösterir ("Son hazır ders: 7. hafta").
  - Bölümün içinde başlık bölümün renginde dolu şerit (`section.block[data-sec]`, `--c`; defterde yazı koyu). Test şıkları beyaz, 2 px `--border-strong`, normal kalınlık; soru `--fs-lg`. Ders girişinde kartların altında dersin `hook` sorusu "Düşün" kutusunda (`.hook`, `--fs-lg`).
  - Ders: temanın renginde bant (`.lesson-band`) ve ilerleme. Girişte bölüm kartları (`.sec-card`): 1000 px üstünde tek sıra, ortada 3'lü, dar ekranda 2'li. Kartların üstünde görünür "Bölümler" başlığı bandı kartlardan ayırır (bant rengi her temada bir bölüm rengine yakın). Sıradaki bölümü açan Başla düğmesi bantta, ilerlemenin yanında (`.band-cta`, beyaz `.btn.on-color`), içinde o bölümün renkli ikon karesi (`.cta-sq`); yalnız Bölümler açıkken görünür, telefonda bandın altında tam genişlik. Okul monitöründe de tek sıra (kart 254 px); altlarında dersin "Düşün" sorusu. Kartın ekran okuyucu adı bölüm, miktar ve durum; numara okunmaz. Kart numarası küçük ve tam opak, en az 4,5:1; "Sıradaki" etiketinden sönük. Kart dizüstünde 210 px, monitörde 195 px × `--k`; monitörde ders adı 1.7rem, ilerleme çubuğu 140 px. Durumlar: Bekliyor (renkli), Sıradaki (3 px lacivert dış çizgi, gölge, "Sıradaki" etiketi), Bitti (beyaz zemin, kenarı ve ikon karesi bölüm renginde, "Bitti ✓"). Kilit yok; biten bölüm yeniden açılınca yapılan iş korunur, sıfırlama bölümün kendi düğmesiyle. İkon karesi geniş monitörde `--k` ile büyür. Bölümün içinde renkli kare başlık ve "Bölümler" düğmesi; bölüm açıkken ders bandı görünmez (`.lesson-band.in-sec`, h1 ekran okuyucuya kalır); şeridin üstünde küçük ders satırı (`.bh-ctx`), sağda ilerleme ve "Bölümler", tek geri yolu bu (ana sayfa logoda). Sunumda son slaytta "Sonraki" düğmesi "Sonraki bölüm: …" olur (`.go-sec`). Sekme çubuğu öğrencide gizli.
  - Öğretmen: ana sayfada aynı sınıf kartları (öğretmende 64 px, kısa) ve "Bu hafta" kartı (kazanım kodu, "Derse git" ve "Çalışma kâğıdı"), altında temalara bölünmüş hafta listesi. Tema başlıklarında temanın renginde numara karesi (`.tn-sq`). Ders bandında tema, süre ve kazanım kodu.
  - Sınıf ayarları: her ayar ayrı kart, başlıkta renkli ikon karesi (`.sq-sm`), seçili seçenekte ✓. "Mini test süresi" kartı sayacı kapatır (`S.quizTimer`).
  - Mini test (ders sayfası, iki rol): sorular tek tek gelir. Üstte "Soru 2 / 5" ve sayaç (`.q-head`, `.q-timer`), altında kalan süre çubuğu (`.q-time`, Mini test moru, son 10 saniyede kırmızı). Her soruda 45 saniye; dolunca doğru cevap ve neden görünür. Süre saatle işler; bölümden çıkmak ya da yenilemek durdurmaz (`bd:quiz:<id>:t`). Soru bitince "Sonraki soru →" (`.q-next`, birincil), gerekirse görünür alana kayar. Test bitene dek "Sonraki bölüm" gizli. Bitince bütün sorular alt alta, sonuç ve "Testi yeniden çöz". Sınav çalışma soruları liste ve süresiz kalır.
  - Slayt kaydırmadan ekrana sığacak kadar büyür (`.deck` genişliği ekran yüksekliğinden hesaplanır, en az 520 px).
  - Sanal masaüstünün yüksekliği `100vh - 320px` (420–620 px): 768 px yükseklikte görev çubuğu ekranda kalır.
  - Bütün dokunma alanları en az 48 px.
- **İletişim simülasyonu (`.isim`):** Slayt içinde (`.slide.slide-sim`). Sahne, oynat ve gürültü düğmeleri (`.is-btn`), altı bileşen düğmesi (`.is-part`, `aria-pressed`) ve `aria-live` bilgi satırı (`.is-info`). Konum ve vurgu yalnızca `data-step`, `data-noise`, `data-sel` özniteliklerinden CSS ile gelir; ölçüler `em`. Ayrıntı katalogda.
- **Soru slaytı (`.soru`):** Slayt içinde (`.slide.slide-em.slide-soru`), deste görünümü. Dört şık düğmesi (`.sr-opt`, renkli harf `.sr-let`); yanlış `.no` (kırmızı, kapalı), doğru `.ok` (yeşil, ✓), ötekiler `.dim`; gerekçe `.sr-why` (`aria-live`). Ayrıntı katalogda.
- **Eşleştirme slaytı (`.eslestir`):** Slayt içinde (`.slide.slide-em`). Görünümü Claude Slaytlar destesinden: açık zemin ve `--deck-*` paleti, sitenin mavi slayt zemini değil. Etiketli kutular (`.em-row`, `.em-slot`), karışık kartlar (`.em-chip`, `aria-pressed`), `aria-live` bilgi satırı (`.em-info`), "Baştan başla" (`.em-reset`). Kart sürüklenir ya da önce karta sonra kutuya basılır; doğru kutu yeşil ve ✓, yanlış kutu kısa süre kırmızı. Ölçüler `em`. Ayrıntı katalogda.
- **Oyun (`.game`):** Dört tür: balon (`.g-balloon`), yakala (`.g-drop`, `.g-catcher`), kargo bandı (`.g-pack`, `.g-bins`), macera (`.g-macera`). Hareketli üçü kapakla başlar (`.g-cover`: "Başla", "Sonraki tur", "Devam et"), bölümden çıkınca durur. Kartların dört süs rengi (`.c0`–`.c3`) açık zemin ve koyu yazıdır. Oyun JS ile `top`/`left` değiştirerek akar; bu, Hareket bloğu dışındaki tek hareket ve oyunun kendisidir; hareket azaltılınca yavaşlar. Maskot yakala oyununda sepettir (çalışırken maskot görünmez kuralının tek istisnası). Ayrıntı katalogda.
- **Defter (`.notebook`):** Çizgili kâğıt ve kırmızı kenar çizgisi kalır, yazı Mulish'tir. Bölümün kimliği budur, sade karta çevrilmez. Öğrencide işaretlenen maddede yalnızca kutu dolar, metin çizilmez. Öğretmende kutu ve sayaç yoktur, numaralı liste (`ol.nb-plain`) görünür.
- **Defter sayfası (`.a4`):** Deftere yaz bölümünde düz beyaz A4 ders notu (`defterSayfa`). Ayrıntı katalogda (Defter sayfası).
- **Etkinlik uygulaması (`.uy`, görev paneli `.uy-panel`):** Etkinlik bölümünde sitenin içinde çalışan uygulama ve sağda görev paneli (görev sayısı, ipucu, Baştan başla). Türler: kart gruplama (`.gr-*`), tablolama benzetimi (`.tb-*`), arama benzetimi (`.ar-*`). Ses ve video haftalarında uygulama yok, program önerilir. Ayrıntı katalogda.
