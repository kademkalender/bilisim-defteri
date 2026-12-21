# Bilişim Defterim: Claude Code için proje notları

5. ve 6. sınıf Bilişim Teknolojileri ve Yazılım dersi için, MEB Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına bağlı ders sitesi. YTÜ BÖTE stajyerleri geliştiriyor. Kullanıcılar 10–12 yaş öğrenciler ve BT öğretmenleri.

Ayrıntılar: `README.md` (yapı), `ICERIK-REHBERI.md` (ders yazma kuralları), `YAZIM-REHBERI.md` (ses tonu ve arayüz metni). Ders içeriğiyle ilgili her işte önce `ICERIK-REHBERI.md` dosyasını, ekranda görünen bir metin yazarken ya da değiştirirken `YAZIM-REHBERI.md` dosyasını oku.

## Oturum başı

`tools/hooks/oturum-basi.js` her oturum başında otomatik çalışır (`.claude/settings.json` içindeki SessionStart hook'u). GitHub'dan gelen commit'leri, push edilmemiş commit'leri ve commit edilmemiş değişiklikleri bildirir. Betik sadece bilgi verir. Çekme işini aşağıdaki adımlarla sen yaparsın.

Hook gelen commit bildirirse:

1. Önce kullanıcıya kim, ne zaman, ne değiştirmiş, kısaca özetle (`git diff --stat HEAD...@{u}`).
2. Commit edilmemiş değişiklik varsa DUR ve kullanıcıya ne yapılacağını sor. Kendiliğinden stash, reset ya da checkout yapma. Yoksa `git pull --no-rebase` ile çek.
3. Çakışma çıkarsa DUR. Çakışan dosyaları ve iki tarafın değişikliğini göster, kendin çözme.
4. Çektikten sonra `node tools/dogrula.js` çalıştır.
5. `NOTLAR.md`'ye kayıt ekle (dosya yoksa oluştur, en yeni kayıt en üstte). Kayıtta tarih, "GitHub'dan güncelleme alındı", gelen commit'ler (yazar ve mesajla), değişen dosyalar ve `dogrula.js` sonucu olsun. Bu kaydı commit et.

## Çalışma günlüğü

- Her oturumun sonunda `NOTLAR.md`'ye o oturumda yapılanları yaz ve commit at. Push etmeden önce kullanıcıya sor.
- Yeni oturumun başında `NOTLAR.md`'deki son kayıtları oku.
- En yeni kayıt en üstte olur. Her kayıtta tarih, kim çalıştı, ne yapıldı (commit'lerle), alınan kararlar ve yarım kalan işler yazılır. Şablon dosyanın başında.

## Değişmez kurallar

1. **İnternetsiz çalışmalı.** Site `index.html` dosyasına çift tıklanarak (`file://`) açılır. Bu yüzden:
   - `fetch`, ES modülleri (`import`/`export`), dış CDN, dış font, dış görsel yok.
   - İçerik `.json` değil, `BD.lesson({...})` çağıran `.js` dosyalarıdır ve `index.html`'e `<script>` ile eklenir.
2. **Eski tarayıcı.** Hedef Chrome 84+ ve Firefox 78+ (Pardus ve eski laboratuvar bilgisayarları).
   - Not: Okul bilgisayarlarındaki tarayıcı sürümü henüz doğrulanmadı. 84'ün altında çıkarsa flex `gap` yerine `margin` kullanılacak.
   - CSS'te `color-mix`, `:has`, container query, `@layer` ve iç içe CSS kullanma.
   - JS'te ES2019 üstü sözdizimi kullanma: `?.`, `??`, `replaceAll`, `at()`, top-level await yok. Mevcut kod `var` ve `function` kullanıyor, bu üsluba uy.
3. **Kazanıma bağlılık.** `content/program.js` dosyasına sadece MEB programından birebir metin yazılır, uydurma kod ya da ifade eklenmez. Emin değilsen alanı `outcomes: null` bırak ve kullanıcıya sor.
4. **Üç sınıf ortamı.** Her dersin `activities` alanında `lab`, `tahta` ve `kagit` etkinliklerinin üçü de dolu olmalı. Bilgisayar adımlarında `pardus` ve `windows` yönergeleri ayrı yazılır.
5. **Sadece açık tema.** Koyu tema ekleme.
6. **Bağımlılık yok.** Kullanıcı istemedikçe npm paketi, framework ya da build adımı ekleme. Site düz HTML, CSS ve JS olarak kalmalı. Geliştirme araçları (test, doğrulama) `tools/` altında olabilir ve siteye dahil edilmez.
7. **Arayüz katalogdan yapılır.** Yeni arayüz `tasarim-sistemi.html` kataloğundaki bileşenlerle yapılır. Katalogda olmayan bir bileşen gerekiyorsa önce kataloğa eklenir (önizleme, çeşitler, kullanım kuralları), sonra sitede aynı işaretlemeyle kullanılır. Bir bileşenin işaretlemesi ya da sınıfı sitede değişirse katalog da aynı commit'te güncellenir.

## Yapı

- `index.html`: Giriş dosyası, tüm script sıralaması burada.
- `assets/app.js`: Tek bir IIFE. Hash tabanlı yönlendirme: `#home`, `#sinif-5`, `#ders-<id>`, `#yazdir-<id>`, `#sinif-5-<hafta>`, `#dersler` (öğrencinin hazır dersleri), `#hakkimizda` (hazırlayanlar, üst menüde), `#sinav`, `#kazanimlar`, `#kagitlar`, `#ogretmen`. Görünümler `viewX()` ile HTML döndürür, olaylar `bindX()` ile bağlanır.
  - **Kapalı bölümler:** Site hep öğrenci olarak açılır (`S.role = "ogrenci"`). Rol seçimi ve Öğretmen düğmesi yok; `#sinav`, `#kazanimlar`, `#kagitlar`, `#ogretmen` ve ders planı sekmesi kodda duruyor ama hiçbir düğme açmıyor. Derste yalnızca Sunum, Deftere yaz ve Etkinlik var; Oyun, Mini test ve Bulmaca `EK_BOLUM = false` ile gizli. İkisi de `app.js` başında, geri açmak için orayı değiştirin. Ders dosyalarındaki `quiz`, `crossword`, `sort` alanları ve `dogrula.js` kontrolleri yerinde kalır.
- `assets/ikonlar.js`: `BD.icons`, arayüzün SVG ikonları. `app.js` içindeki `icon(ad)` bunları çizer. Yeni ikon önce buraya eklenir.
- `assets/crossword.js`: `buildCrossword(entries)` fonksiyonu. Kelime + ipucu listesinden ızgara kurar. Harf temizleme tek yerde: `cwClean(s)`. Bulmaca bölümü şu an kapalı (`EK_BOLUM`).
- `assets/shuffle.js`: `shuffleOrder(n, dersId)`. 0..n-1'i ders id'sine göre hep aynı, karışık sırada verir.
- `assets/oyun-core.js`: Oyun bölümünün mantığı (bölüm şu an kapalı, `EK_BOLUM`). `gameKind(ders)` dersin oyununu verir (`story` varsa macera, yoksa `sort.oyun`: balon, yakala ya da bant), `gameRounds` turları, `gamePick` ekrana gelecek sıradaki kartı. DOM'a dokunmaz; oyunların görünümü `app.js` içinde (`gameHtml`, `bindGame`, `bindStory`). Test: `node --test tools/oyun-core.test.js`.
- `assets/hafta.js`: `schoolWeek(tarih, BD.calendar)`. Öğrenci ana sayfasındaki "Bu hafta" kartı için bugünün kaçıncı öğretim haftası olduğunu bulur. Takvim `content/plan.js` içinde, MEB çalışma takviminden alınır ve her yıl güncellenir. Test: `node --test tools/hafta.test.js`.
- `assets/iletisim.js`: `BD.iletisim`. Slaytta oynayan iletişim süreci simülasyonu (gönderen, mesaj, kanal, alıcı, geri bildirim, gürültü). Ders slaytında `{ iletisim: true, h }`. `html(state)` DOM'a dokunmaz, `mount(el)` düğmeleri bağlar. Test: `node --test tools/iletisim.test.js`.
- `assets/eslestir.js`: `BD.eslestir`. Slaytta sürükle-bırak eşleştirme (fare, dokunma, önce kart sonra kutu, klavye). Ders slaytında `{ eslestir: { text, pairs }, h }`. Test: `node --test tools/eslestir.test.js`.
- `assets/soru.js`: `BD.soru`. Sunum sonundaki dört şıklı, tıklanabilir soru; soru ve cevap tek slaytta. Ders slaytında `{ soru: { ust, opts, ok, why }, h }`. Test: `node --test tools/soru.test.js`.
- `assets/yaris.js`: `BD.yaris`. Slaytta iki kişilik "Yapmalı mıyım?" yarışması (adlar, sırayla durumlar, 60 sn, yarış pisti, sonuç). Ders slaytında `{ yaris: { ust, baslik, sorular }, h }`. Durum fonksiyonları DOM'a dokunmaz, `mount(el, d, { onDon })` bağlar. Test: `node --test tools/yaris.test.js`.
- `assets/defter-sayfa.js`: "Deftere yaz" bölümündeki A4 ders notu. Ders dosyasında `defterSayfa: [blok]`; bloklar `h`, `alt`, `p`, `ul`, `dl`, `cols`, `tablo` (`ol` yok, numaralı liste için `ul` içine "1. ..." yaz). Yoksa `notebook` listesi gösterilir. Test: `tools/defter-sayfa.test.js`.
- `assets/uyg.js`: `BD.uyg`. Etkinlik bölümünde sitenin içinde çalışan uygulamalar ve ortak görev paneli. Ders dosyasında `uygulama: { tur, aciklama, ... }`; her tür `BD.uyg.kayit(tur, { mount, sayi })` ile kaydolur, ilerleme `bd:uyg:<id>`. `uygulama` bir dizi de olabilir (`[{ tur: "arama", baslik }, { tur: "puanli", baslik }]`): parçalar aşama aşama, ayrı sayfalarda gelir (üstte aşama sekmeleri), sıradaki öncekisi bitince açılır (`bd:uyg:<id>:<parça>`). Uygulama bitince gerçek bilgisayarda deneme adımları gelir. Türler:
  - `assets/grupla.js` (`grupla`): kartları gruplara yerleştirme, tur tur. Test: `tools/grupla.test.js`.
  - `assets/tablo.js` (`tablo`): küçük hesap tablosu (formül, sıralama, grafik); görevlerde `cozum` cevap anahtarı. Test: `tools/tablo.test.js`.
  - `assets/puanli.js` (`puanli`): her öğrencinin kendi hızında, bireysel oynadığı süreli, dört şıklı puanlı yarışma. Bilgisayarda iki öğrenci varsa ikisinin adı baştan alınır; önce biri bütün soruları çözer, "Sıra: …" ekranından sonra öbürü başlar; sonda iki puan yan yana, öğretmen dolaşıp bakar. Altına "Şimdi gerçek bilgisayarında dene" gelmez. Kayıt `bd:puanli:<id>`. Test: `tools/puanli.test.js`.
  - `assets/arama.js` (`arama`): internetsiz arama motoru; tırnak, eksi, `site:`, `filetype:`, `OR`. Sonuçlar ders dosyasında örnek sayfalardır. `operatorler: false` operatör şeridini gizler, sonuçlara `etiket` ("Sponsorlu") verilebilir. `degerlendir: true` ile öğrenci her sonucu güvenilir ya da güvenilmez diye işaretler, "Sonucu gör" ile doğru sayısını ve nedenleri görür (sonuçlarda `guvenilir`, `neden`). Test: `tools/arama.test.js`.
  - Ses ve video düzenleme haftalarında bilinçli olarak benzetim yok: Etkinlik'te program önerilir (Audacity; OpenShot ya da Shotcut) ve ne yapılacağı adım adım yazılır.
- `assets/gmail.js`: 6. sınıf e-posta dersi için rehberli Gmail benzetimi (ders dosyasında `gmail`). Yazılanlar hiçbir yere gönderilmez. Test: `tools/gmail.test.js`.
- `tools/deste/`: Çizimli sunum slaytları. Her dersin destesi `tools/deste/desteler/<id>.js` içinde (kapak, bolum, kartlar, akis, karsi, yan, oz, serbest türleri ve ILL ikon kitaplığı). `node tools/deste/cek.js <id>` başsız Chrome'la 1600×900 PNG'leri `content/img/<id>/` altına çeker ve ders dosyasındaki `// DESTE-BASLA` ile `// DESTE-BITIR` arasındaki slayt listesini yeniden yazar. Marka logosu çizilmez; yalnızca öğretmenin verdiği gerçek logolar `tools/deste/logolar/` altına konur ve `ill: "logo:<ad>"` ile kullanılır (şu an Word, Paint, Google Dokümanlar).
- `tools/deste/video.html` + `video-cek.js`: Destedeki çizimlerle sesli, altyazılı animasyon videosu. Sahneler `tools/deste/videolar/<ad>.js` (`window.ciz(t)`), ses ve kelime zamanları `<ad>-zaman.js`. Ses bilgisayardaki Ema (ema-lightning) Türkçe ses modeliyle üretilir. `node tools/deste/video-cek.js <ad> <ses.wav> <klasör>` kareleri çekip ffmpeg ile MP4 ve WebM yapar; videolar desteye `{ site: { video, webm, poster, alt } }` slaytı olarak eklenir.
- `assets/sim-core.js`: Sanal masaüstünün mantığı (bellekte dosya sistemi, işlemler, görev kontrolü). DOM'a dokunmaz. Test: `node --test tools/*.test.js`.
- `assets/sim-ui.js`: `SimUI.mount(el, {...})`. Sanal masaüstünün görünümü, fare, dokunma ve klavye. Senaryo ders dosyasındaki `sim` alanındadır, kuralları `ICERIK-REHBERI.md`'de. Tarayıcı testi: `tools/sim-tarayici.test.js` iki senaryoyu başsız Chrome'da fare, klavye ve dokunmayla oynar (yaklaşık 2 dk). Chrome bulunamazsa atlanır, yol `BD_CHROME` ile verilir.
- `tools/ux-test/`: Sentetik kullanılabilirlik testi (persona betiği, iki versiyon, videolu HTML rapor). Görevler `ux-test.config.mjs` içinde, kullanım README'de. Sonuçlar `results/` altında, git dışı.
- `assets/style.css`: Renkler ve ölçüler `:root` içindeki tokenlardan gelir. Kurallar: `TASARIM-SISTEMI.md`, canlı katalog: `tasarim-sistemi.html`.
- `assets/mulish.css`: Gömülü Mulish yazı tipi (data URI, çünkü Firefox `file://` altında ayrı font dosyası yüklemez).
- `content/program.js`: Resmi öğrenme çıktıları.
- `content/plan.js`: Haftalık plan, okul takvimi (`BD.calendar`), varsayılan ayarlar, sınıf ortamları.
- `content/lessons/*.js`: Dersler. Şablon: `_SABLON.js`.
- Ayarlar ve öğrenci ilerlemesi `localStorage` içinde `bd:` önekiyle saklanır.

## Dil

- Arayüz ve içerik Türkçe. Öğrenciye "sen", öğretmene "siz" diye hitap edilir.
- Ses tonu: öğrenciye oyun arkadaşı (görev dili, kutlama), öğretmene yardımcı asistan. Düğme fiil, okusuz; başlıklar cümle düzeninde; site "biz" demez. Ayrıntı ve örnekler: `YAZIM-REHBERI.md`.
- Büyük-küçük harf dönüşümlerinde `toLocaleUpperCase("tr")` ve `toLocaleLowerCase("tr")` kullan (İ/ı sorunu).
- Kod yorumları Türkçe olabilir. Değişken adları İngilizce ya da Türkçe karakter içermeyen Türkçe olabilir.

## Ponytail ile çalışma

- Ponytail'in "az kod" ilkesi bu projede de geçerli. Ama şu özellikler bilinçli gereksinimdir, fazlalık sayılmaz ve kesilmez:
  - üç sınıf ortamı (`lab`, `tahta`, `kagit`)
  - Pardus ve Windows yönergeleri
  - yazdırılabilir çalışma kâğıdı
  - internetsiz çalışma
  - Chrome 84 uyumu
  - kazanım haritası
  - bulmaca oluşturucunun çoklu denemesi
  - erişilebilirlik (alt metin, klavye, büyük yazı modu)
  - `tools/dogrula.js` kontrolleri
- Testler sadece Node'un yerleşik `node:test` modülüyle `tools/` altına yazılır. npm paketi eklenmez.
- `shortcut:` yorumları Türkçe yazılabilir.
- Bir Ponytail önerisi bu dosyadaki değişmez kurallarla çakışırsa bu dosya kazanır.

## Alt ajanlar

`.claude/agents/` altında yedi ajan var. Hepsi rapor verir, dosya değiştirmez ve git komutu çalıştırmaz. Düzeltmeyi ana oturum yapar.

| Ajan | Ne zaman |
|---|---|
| `kazanim-denetcisi` | Yeni ya da değişen bir dersin `program.js` ile uyumu: eksik süreç bileşeni, program dışı içerik, yaşa uygun olmayan ifade |
| `bt-ogretmeni` | Bir dersin 80 dakikada, Pardus laboratuvarında, sadece tahtalı sınıfta ve kâğıtla uygulanabilirliği, çalışma kâğıdı |
| `ogrenci-5-sinif` | Bir sayfa ya da akış 10 yaşında bir çocuk için anlaşılır mı: bilinmeyen kelime, bulunamayan düğme, sıkıcı yer |
| `accessibility-auditor` | Klavye, odak, alt metin, kontrast, büyük yazı modu. Yeni bileşenden ya da arayüz değişikliğinden sonra |
| `ui-finish-gate` | Arayüz değişikliği yayına girmeden önce: katalogla uyum ve ekran ölçüleri (PASS / HOLD) |
| `reality-checker` | "Bitti" denilen büyük bir işin kanıtla son kontrolü (`dogrula.js`, testler, kontrol listeleri) |

- Ajanlar sadece kullanıcı isteyince çalıştırılır. Her ajan sıfırdan başlar ve çok token harcar, kendiliğinden başlatma.
- Son üç ajan `msitarzewski/agency-agents` reposundan alındı (MIT). Başlarındaki "Bu projede" bölümü asıl metinle çakışırsa (npx, localhost, uizze.com) o bölüm ve bu dosya kazanır. Asıl metne dokunulmadı, güncellemek için repodaki yeni sürümle karşılaştırılır.

## Git güvenliği

- Şu komutları benden açıkça izin almadan ASLA çalıştırma: `git reset --hard`, `git checkout -- <dosya>`, `git restore`, `git clean`, `git stash drop`, `git push --force`, `git rebase`, `git branch -D`, `rm -rf`.
- Bir şeyi test etmek için geçici değişiklik gerekiyorsa önce commit at ya da işi `/tmp` altındaki geçici bir kopyada yap.
- Commit edilmemiş değişiklik varken riskli bir işlem yapman gerekiyorsa önce bana sor.

## Bir değişiklikten sonra

- `index.html` dosyasını tarayıcıda `file://` ile aç ve konsolda hata olmadığını kontrol et.
- Ders eklediysen: dersi aç; Sunum, Deftere yaz ve Etkinlik bölümlerini dene (varsa uygulamayı sonuna kadar oyna), konsolda hata olmadığına bak. Kapalı bölümler (bulmaca, test, öğretmen sayfaları) için `dogrula.js` yeterli.
- Testler: `node --test tools/*.test.js` (Windows'ta `node --test tools/` çalışmaz, dosyaları glob ile ver).
- Varsa `node tools/dogrula.js` komutunu çalıştır.
