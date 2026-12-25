# Çalışma günlüğü

Her oturumun sonunda bir kayıt eklenir. **En yeni kayıt en üstte.**

Kayıt şablonu:

```
## YYYY-AA-GG · Kim çalıştı
**Ne yapıldı**
- <kısa hash> Açıklama
**Kararlar**
- ...
**Yarım kalan işler**
- [ ] ...
```

---

## 2026-12-25 · 14. hafta: hocanın plan yorumları (Efe, Claude ile)
**Ne yapıldı**
- Hoca bilgi yarışması için "ayrı ayrı 8 farklı soru yerine grup olarak birlikte çözsünler" dedi. `puanli` ikili takıma döndü: iki ad, aynı 8 soru, ortak cevap, tek puan ("Takım: Ada ve Can"). Sıra geçişi ekranı ve `sorular2` kaldırıldı (eski hâli a56c5df). 21. slayt "Takım olun". Ders metinleri, katalog ve testler güncel.
- Word plan yeni dosyada: `Downloads/BTY.6.5.1_GunlukPlan_hoca-yorumlari.docx`. Eski plan ve hocanın yorumladığı dosya değişmedi.
- Girişte iki öğrenci adı yerine tek "Takımınızın adı" kutusu (Efe: "tek takım ismi istesin").
**Kararlar** (Efe)
- Yarışma ikili birlikte; Bireysel Öğrenme satırı ve bireysel ölçme plandan kalktı; Gözden Geçirme bağlantısı "fotoğraf, ses ve yazılarımız yapay zekâ için birer girdidir"; site de planla aynı olsun.

## 2026-12-21 · 14. hafta: arama etkinliği kaldırıldı (Efe, Claude ile)
**Ne yapıldı**
- Yarışmadan önceki internetsiz arama görevi (Etkinlik 1, sesli asistanlar, güvenilir/güvenilmez işaretleme) Efe'nin isteğiyle dersten kaldırıldı. Ders dosyası ve deste aramadan önceki hâline döndü: Etkinlik yine yalnızca 8 soruluk bilgi yarışması, sunum 21 slayt. Word plan da geri alındı.
- Kod yerinde kaldı, başka derslerde kullanılabilir: çok parçalı `uygulama` dizisi, `arama` türünde `operatorler: false`, `etiket`, `acildi { ids, en }` ve `degerlendir: true` (işaretleme ve sonuç ekranı). Katalog ve testleri duruyor.

- Etkinlik'e yarışmadan önce ikili "Hangi girdi türü?" eklendi (Efe seçti): gruplama uygulamasında 10 yeni durum (9. slayttakilerden farklı) beş girdi türüne yerleştirilir, yanlışta ipucu çıkar; bitince yarışma açılır. Sunuma slayt eklenmedi (Efe: "sunuma etkinlikle ilgili bir şey eklemene gerek yok"). Akışta 2. derse 7 dk, tahta etkinliğinde sınıfça parmakla 1-5. Word plan 6. adım olarak güncellendi. Gruplama artık 5 gruba kadar (katalog ve test).
- Etkinlik aşamalara ayrıldı (Efe: "farklı sayfalarda olsun, aşama gibi"): üstte "1. aşama: Hangi girdi türü?" ve "2. aşama: Bilgi yarışması" sekmeleri, altta yalnızca açık aşama. 2. aşama 1. bitene kadar kapalı; bitince "2. aşamaya geç" düğmesi çıkar, geri dönülebilir, yenilenince ilk bitmemiş aşama açılır. Katalog (uyg-panel, "Aşamalar" çeşidi) ve CLAUDE.md güncellendi.
- Bilgi yarışmasında ad kutusu kaldırıldı (Efe: "ikili için ad girmeye gerek yok, Başla der başlar"): `puanli` artık ad sormaz, sonuçta "Yarışma bitti!" yazar. 21. slayttaki "Adını yaz" kartı "Başla" oldu; ders metinleri, katalog ve Word plan güncellendi.
- Etkinlik outsider-design-review ile incelendi, bulgular doğrudan uygulandı (Efe: "bana sormadan"): gruplama havuzu ızgara oldu (592→436 px; gruplar 768 px ekranda aşama sekmeleriyle aynı ekranda), yarışmada yanlış seçilen şık kırmızı ve ✗ (önceden yalnız kesik kenar), doğru şıkta ✓; aşama sekmesinde numara iki kez yazılmıyor, kapalı aşamada kilit simgesi ve ekran okuyucu adı; tek görevli panelde görev metni ikinci kez listelenmiyor; yarışma gerekçesindeki "bulmamızı" → "bulmanı". Kontrast ve dokunma alanı ölçümünde sorun çıkmadı. Katalog (grupla, puanli, uyg-panel) güncellendi.
- Aşama bitince çıkan "2. aşamaya geç" ile alttaki "Sonraki bölüm" aynı görünüyordu (Efe: "saçma olmuş, farklı renk ve boyut"): geçiş artık yeşil şeritte ("✓ 1. aşama tamam! Sırada: …") büyük birincil düğme; aşamalar bitene dek "Sonraki bölüm" ikincil (çizgili), hepsi bitince yeniden birincil.
- "Deftere yaz" sayfası Efe'nin verdiği "Yapay Zekâda Verinin Rolü" defter notu (PDF) esas alınarak yeniden yazıldı: 4 bölüm (yapay zekâ ve girdi, girdi türleri tablosu, etkili girdinin özellikleri, bilgi toplama). Sadeleştirmeler: "insan gibi davranabilir" çıkarıldı (abartılı), "His ve koşullar" → "Durum bilgisi", "attığımız" → "attığın" (site "biz" demez), "Dikkat" → "Anket yaparken". Tabloda PDF'teki Video satırı var; sunum ve etkinlik beş türle kalıyor.
- Bilgi yarışması bireysel etkinlik sayıldı (Efe: "öğrenciler sıra sıra girer isimlerini girerek, sonra puanları belli olur"): ad kutusu geri geldi ("Adın"), sonuçta ad ve puan; "Yeniden oyna" yerine "Sıradaki öğrenci" adı boşaltıp baştan açar. 21. slayt yeniden "Adını yaz". Word planda (Efe'nin düzenlediği dosya, yerinde) Bireysel Öğrenme Etkinlikleri satırı yarışmayla geri geldi, Grupla satırında yalnız "Hangi girdi türü?" kaldı; ölçmede bireysel kısım yarışma puanı gözlemiyle geri geldi. Planda ayrıca slayt numaraları, tahtaya yazma ve baştaki soruya dönme çıkarıldı. Dikkat: iki öğrenci sırayla oynayınca yarışma 13 dk'ya sığmayabilir (8 soru × en çok 1 dk × 2).
- Yarışma iki öğrencili oldu (Efe: "ikisinin de ismini al, sorular sıra sıra değil, 8 sorusu bitince diğeri başlayacak"; outsider-design-review ile denendi): girişte "1. öğrencinin adı" zorunlu, "2. öğrencinin adı" isteğe bağlı, aynı ad uyarısı; oyunda "Sıra: Ada (1. öğrenci)" etiketi; 1. öğrenci bitince sıra geçişi ekranı (onun puanı + "Can, başla"; süre ancak o zaman işler, odak başlıkta); sonda iki puan kartı yan yana; "Yeni oyuncularla baştan başla" silme onayı ister; bölüm ikisi bitince biter. "Sıradaki öğrenci" kaldırıldı. 21. slayt "Adları yaz". Katalog "Sıra geçişi" çeşidi.
- 2. öğrencinin soruları farklı (Efe: "sorular farklı olsun ama düzey aynı, konuyla alakalı"): derste `sorular2`, 8 soru; her biri aynı sıradaki ilk set sorusuyla aynı süreç bileşenini (a araç, a kaynak, b girdi türü + arama, girdi kavramı, c doğrulama, c karşılaştırma, ç kaydetme, ç kaynak adı) aynı düzeyde sorar, doğru şık harfleri farklı. `puanli.js` `setOf`; test ve katalog güncel. Word plan yerinde güncellendi.

**Kararlar**
- 14. haftada öğrenciler derste bilgi toplamıyor; kazanımın uygulaması yarışma sorularıyla sınırlı kalıyor (Efe'nin kararı).

**Yarım kalan işler**
- [ ] Değerlendirmenin diğer önerileri (çeldiriciler, hız puanı, 3. ve 4. sorular, 1. ders kavram yükü, Girdi avcıları cümleleri) yapılmadı.

---

## 2026-12-20 · 6. sınıf 14. hafta: Yapay Zekâ Girdileri (Efe, Claude ile)
**Ne yapıldı**
- a0f6020 6. sınıf 14. hafta (BTY.6.5.1 a-ç) eklendi: ders dosyası `content/lessons/6-5-1-yapay-zeka-girdileri.js`, deste `tools/deste/desteler/6-5-1-yapay-zeka-girdileri.js`, `content/plan.js` ve `index.html` bağlandı.
- 231bd7b, 5e2c8e8 "Yapay zekâ neyle öğrenir?" videosu (71 sn, Ema sesiyle, altyazılı) destedeki çizimlerle üretildi, 7. slayta kondu.
- 069a0bf "Hangi girdi türü?" slaytı yeniden çizildi (durumlar A-E, tür anahtarı 1-5); cevap slaytı yok, cevapları öğretmen söyler.
- 749651a Müzik önerisi örneği (kardeş senin hesabından çocuk şarkısı dinlerse); Girdi avcıları cevap slaytı ve "Parmağınla göster" ifadeleri kaldırıldı.
- 665ed4f Kaydet adımı "Bulduklarımı düzenli bir şekilde kaydederim".
- cb0820c "İyi girdi" her yerde "Doğru ve güvenilir girdi" oldu.
- 2b4870b → 2aebfdc Etkinlik birkaç kez değişti: tablo araştırması → "Doğru mu, yanlış mı? Kanıtla!" grup yarışması (iddia slaytları, `doldur` boşluk doldurma kartı) → puanlı bilgi yarışması (4f16533) → yarışmadan sonra araştırmacı görevi (0794d60). Sonunda grup yarışması, iddia slaytları, `doldur` türü ve araştırmacı görevi kaldırıldı.
- 4f16533 Yeni uygulama türü `puanli` (assets/puanli.js, katalogda "Puanlı bilgi yarışması", test tools/puanli.test.js): her öğrenci kendi bilgisayarında adını yazar, soru başına 1 dk, 4 şık; doğru cevap 500 + kalan süreye göre en çok 500 puan; sonda puan ve doğru sayısı. İnternet gerekmez. İsteğe bağlı `gorev` (araştırmacı görevi) kodu ve katalog örneği başka dersler için duruyor, bu derste kullanılmıyor.
- b8e7fc6 Yarışmada Efe'nin 8 soruluk BTY.6.5.1 seti var (a, b, c, ç için ikişer soru); şıkları ve gerekçeleri Claude yazdı, doğru şıklar A-D'ye ikişer dağıldı.
- a6b123a, 4986b73 Sunum sonundaki 4 soru ve öz değerlendirme slaytı kaldırıldı; ders yarışmayla biter.
- 2aebfdc Video oynamıyordu: WebM tam renk aralığıyla (color_range=pc) kodlanmıştı, Chrome "video decode error" veriyordu. MP4 ve WebM TV aralığında yeniden kodlandı; `tools/deste/video-cek.js` artık iki çıktıyı da TV aralığına çeviriyor.
- Son durum: sunum 21 slayt (21. slayt bilgi yarışması kuralları); lab etkinliği bilgi yarışması, tahta etkinliği "Bilgi yarışması sınıfça" (cevaplar parmakla 1-4), kâğıt etkinliği değişmedi.
- Ders ve sunum education-agent skill'leriyle (ölçme geçerliliği, bilişsel yük) değerlendirildi. En büyük bulgu: öğrenciler derste hiç bilgi toplamıyordu, yarışma yalnızca "ne yapardın?" diye soruyordu. Efe'nin kararıyla Etkinlik'e yarışmadan önce internetsiz arama görevi eklendi: "Sesli asistanlar hangi girdiyi kullanır?" Sonuçlarda sponsorlu reklam, sosyal medya gönderisi, 2009 tarihli yazı, ilgisiz sayfa ve iki güvenilir sayfa var; tek görev (Efe: "1 görev yeter"), iki güvenilir sayfa açılınca biter ve yarışmayı açar. Kaydetme defterde. Sunuma 21. slayt "Etkinlik 1" eklendi (sunum 22 slayt), akış, lab/tahta etkinliği ve Word plan güncellendi.
- Araştırma görevi değişti (Efe: "bana söylemeden seçsin, güvenilir mi güvenilmez mi diye işaretlesin, sonra sonucunu alsın"): öğrenci altı sonucun her birini Güvenilir / Güvenilmez diye işaretler, site önceden ipucu vermez; "Sonucu gör" doğru sayısını ve her sonucun nedenini gösterir, sonra yarışma açılır. Sayfa metinlerinden cevabı veren cümleler çıkarıldı. 21. slayt Ara, İncele, İşaretle, Sonucu gör ve kaydet oldu.
- Kod: `uygulama` artık dizi olabilir (parçalar sırayla açılır, `bd:uyg:<id>:<parça>`); `arama` türüne `operatorler: false`, sonuç `etiket` ("Sponsorlu") ve `acildi { ids, en }` şartı eklendi. Katalog ve CLAUDE.md güncellendi.
- Günlük plan Word şablonuyla yazıldı: İndirilenler/BTY.6.5.1_GunlukPlan.docx (repoda değil, betik scratchpad'de). Planda 1. ders / 2. ders ayrımı ve dakika yok (cf7b083).

**Kararlar**
- Grup çalışması bu derste denendi ama "sınıfta zor olur" diye vazgeçildi; etkinlik bireysel ya da bilgisayarda ikili.
- Ortak liderlik tablosu ve kodla başlatma konuşuldu: internetsiz sitede bilgisayarlar birbirini göremez; kodsuz, kendi hızında yarışma seçildi. Öğretmen puanlara dolaşarak bakar.
- Yarışma soruları kazanımın süreç bileşenlerine (a-ç) bağlı olmalı; 1. dersin konu soruları (girdi türleri, kişisel görüş) yarışmaya konmaz.
- Arama örnekleri konunun adıyla ("… nedir"); gündelik soru cümlesi sosyal medyaya götürüyor.
- 2. dersin kısa kalması kabul edildi (Efe: "öyle kalsın").

**Yarım kalan işler**
- [ ] Sitedeki (kapalı) Ders planı akışında hâlâ 1. ders / 2. ders ayrımı ve dakikalar var; Word planla aynı olsun mu, sorulmadı.
- [ ] Değerlendirmenin diğer önerileri yapılmadı: yarışmanın saçma çeldiricileri, hız puanının ağırlığı, 3. ve 4. sorular, 1. dersteki kavram yükü ve biyoloji cümleli Girdi avcıları.
- [ ] Deftere yaz için ders içinde süre yok; evde ya da sonraki ders başında (planda yazılı).
---

## 2026-12-18 · 5. sınıf 12. hafta (Kadem, Claude ile)
**Ne yapıldı**
- 12. hafta Kelime İşlemci Dosyası Geliştirme (BTY.5.2.5, a ve b) kaynak sunum olmadan kazanımdan ve yıllık plandan yazıldı: deste (tools/deste/desteler/5-2-5-kelime-islemci-dosyasi.js), ders dosyası, plan.js bağlantısı. PowerPoint ile "Damla Damla Tasarruf" dört slaytlık dosya uygulaması (Pardus'ta LibreOffice Impress), kart gruplama (sekmeler, ölçütler, .pptx/.pdf), A4 defter sayfası, üç ortam etkinliği, akran değerlendirmesi (2 yıldız 1 dilek).
- dogrula.js 0 hata; birim testleri 80/80.

**Kararlar**
- İlk sürüm Word ileydi; Kadem "word değil power point olsun" dedi. Deste ve ders PowerPoint'e çevrildi (23. slayt PowerPoint/Impress karşılaştırması). Kazanım etiketi BTY.5.2.5 ve plan başlığı aynı kaldı, öğretmen notunda yazıyor.

**Yarım kalan işler**
- [ ] Kadem'in 12. hafta onayı. 14. hafta kaynağı bekleniyor.

---

## 2026-12-18 · 5. sınıf 7-11. hafta sunumları (Kadem, Claude ile)
**Ne yapıldı**
- Kadem'in eski sunumlarının içeriğiyle tools/deste düzeninde yeni desteler: 7. hafta Yazılım (5-1-5-isletim-sistemi-sorunlar), 8. hafta Dosya ve Klasör Yönetimi (5-1-6-dosya-klasor), 9. hafta Görsel Düzenleme (5-2-1-gorsel-duzenleme), 10. hafta Görsel Kurgu (5-2-2-gorsel-kurgu), 11. hafta Kelime İşlemci (5-2-4-kelime-islemci). Commit'ler: a3905b3, 14aa0d7, 13867c3, 88da552, c92f2c2, e738c49.
- 06b039e Kadem'in verdiği Word, Paint ve Google Dokümanlar logoları (tools/deste/logolar/, `ill: "logo:ad"`); CLAUDE.md'deki logo kuralı buna göre değişti.
- Kadem onayından sonra siteye eklendi: 9-11 yeni sadeceSunum dersleri ve plan.js bağlantıları; 7 ve 8'de yalnızca slides DESTE-BASLA/BITIR ile değişti, etkinlik ve defter aynı kaldı.
- 1-6. haftalar örnek alınarak 7-11. haftalara Etkinlik ve Deftere yaz eklendi: 9, 10, 11 tam derse çevrildi (sadeceSunum kalktı; grupla uygulaması, A4 defter sayfası, lab/tahta/kâğıt etkinlikleri, akış, öğretmen notları). 7'ye grupla ve defter sayfası, 8'e defter sayfası; ikisinin akışı yeni slaytlara göre yazıldı.
- assets/defter-sayfa.js: metin sütunlu `cols` (["<b>Başlık</b>", "madde"...]) hiç çizilmiyordu, 5-1-2, 5-1-4 ve 6. sınıfın bazı derslerinde boş kalıyordu. Artık başlık + madde listesi çizilir (test eklendi).
- dogrula.js 0 hata; birim testleri 80/80. Önceki: 79/79. tools/sim-tarayici.test.js 7/8 başarısız ("Menüde yok: Sil"), bu değişiklikten önce de aynı şekilde başarısız.

**Kararlar**
- Kadem'in kaynak PDF numaraları siteden 2 eksik (PDF 7 = site 9).
- Uygulama bölümü sunumun en sonunda, hemen öncesinde internetli/internetsiz, ücretli/ücretsiz program karşılaştırması. Kelime işlemci uygulaması Word ile.
- Yalnızca Kadem'in verdiği logolar kullanılır.

**Yarım kalan işler**
- [ ] 12. hafta (Kelime İşlemci Dosyası Geliştirme) ve 14. hafta için kaynak bekleniyor.
- [ ] sim-tarayici testindeki menü hatası incelenmeli.

---

## 2026-12-18 · GitHub'dan güncelleme alındı (3) (Claude ile)
**Ne yapıldı**
- Gelen commit'ler: Muhammet Kadem Kalender, PR #2 (bed6d8c): 5. sınıf 12. hafta Kelime İşlemci Dosyası Geliştirme (0ede70e), uygulama Word yerine PowerPoint (decdd4c)
- Değişen dosyalar: 25 dosya; başlıcaları content/lessons/5-2-5-kelime-islemci-dosyasi.js, tools/deste/desteler/5-2-5-kelime-islemci-dosyasi.js, content/img/5-2-5-kelime-islemci-dosyasi/, content/plan.js, index.html
- `git pull --no-rebase` çakışmasız birleşti; telefon notu korundu
- `node tools/dogrula.js`: 0 hata, 22 uyarı (slayt sayısı uyarıları); testler 80/80

---

## 2026-12-18 · GitHub'dan güncelleme alındı (2) (Claude ile)
**Ne yapıldı**
- Gelen commit'ler: Muhammet Kadem Kalender, PR #1 (d432430): 5. sınıf 7-11. hafta sunum desteleri, Etkinlik ve Deftere yaz bölümleri, Word, Paint ve Google Dokümanlar logoları (a3905b3, 14aa0d7, 13867c3, 88da552, c92f2c2, e738c49, 06b039e, b8e8b77, 9095d08). cemgedikoglu 7c4756c: 5. sınıf 3. hafta örnek kullanıcı adı "GokkusagiKalem" yerine "MerakliBaykus".
- Değişen dosyalar: 125 dosya; başlıcaları content/lessons/5-1-5-isletim-sistemi-sorunlar.js, 5-1-6-dosya-klasor.js, 5-2-1-gorsel-duzenleme.js, 5-2-2-gorsel-kurgu.js, 5-2-4-kelime-islemci.js, content/plan.js, index.html, tools/deste/ (deste.js, deste.css, cek.js, yeni desteler, logolar/)
- `git pull --no-rebase` çakışmasız birleşti; yerel "Bilişim Defterim" adı ve cek.js tırnak düzeltmesi korundu
- `node tools/dogrula.js`: 0 hata, 21 uyarı (slayt sayısı uyarıları); testler 80/80

**Yarım kalan işler**
- [ ] Yeni 5. sınıf destelerinde Word, Paint ve Google Dokümanlar logoları var; CLAUDE.md'de "Marka logosu çizilmez" kuralı duruyor. Ekip karar vermeli: kural mı değişecek, logolar mı çıkacak?

---

## 2026-12-18 · GitHub'dan güncelleme alındı (Claude ile)
**Ne yapıldı**
- Gelen commit: a638019 cemgedikoglu, "5. sınıf 3. hafta: örnek kullanıcı adı \"MaviBalina\" yerine \"GokkusagiKalem\""
- Değişen dosyalar: content/lessons/5-1-3-dijital-vatandaslik.js, content/img/5-1-3-dijital-vatandaslik/06-kullanici-adi.png
- `git pull --no-rebase` çakışmasız birleşti; yereldeki 5-1-3 düzeltmesi ("Oyun şifresini saklamak") korundu
- `node tools/dogrula.js`: 0 hata, 16 uyarı (slayt sayısı uyarıları)

---

## 2026-12-18 · Belgeler, dönem düğmeleri, Hakkımızda (Claude ile)
**Ne yapıldı**
- ea5b3d2 GitHub'dan cemgedikoglu'nun 4f5e506 commit'i (5. sınıf 1, 2, 3, 4 ve 6. haftalar yeniden) alındı. NOTLAR.md'de çakışma çıktı, kullanıcının onayıyla iki kayıt da tutuldu. 6. sınıf 1-10. haftalar push edildi.
- 205ef7d CLAUDE.md ve README sitenin şu anki hâline göre güncellendi (kapalı bölümler, yeni dosyalar, durum tablosu)
- 1707865 f933c16 geri alındı: 1. dönem / 2. dönem düğmeleri kaldırıldı, şeridin sonundaki "2. dönem" düğmesi zaten aynı işi yapıyor
- Hakkımızda sayfası (`#hakkimizda`, üst bantta düğme): ilk sürüm, ardından kullanıcı isteğiyle sadeleştirildi. Son hâli 90c293e: yol, başlık ve iki kısa paragraf (site ne, kimler hazırladı: YTÜ BÖTE öğrencileri Efe Erman, Cem Gedikoğlu, Kadem Kalender)
- README, ICERIK-REHBERI, YAZIM-REHBERI ve TASARIM-SISTEMI'nde öğretmen modülü, Sınıf ayarları, Kazanım haritası, çalışma kâğıdı, Oyun, Mini test, Bulmaca ve Sınav artık sitede yokmuş gibi düzeltildi; kapalı olduklarını ve kodda durduklarını belirten notlar eklendi
- Telefonda (760 px'ten dar ekran) üst bandın altında bilgi notu: "En iyi görünüm için bilgisayar ya da akıllı tahta kullanın." Açılır pencere değil, site kullanılabilir kalır; katalogda Bilgi kutusu çeşidi (`.hook.tel-not`).
- Sitenin adı "Bilişim Defterim" oldu (kullanıcı istedi): üst bant, sekme başlıkları, Hakkımızda, alt bilgi, tasarım kataloğu, belgeler ve araç yorumları. `mockups/` eski taslaklar ve NOTLAR'daki geçmiş kayıtlar değiştirilmedi; repo klasörü ve `bd:` anahtarları aynı.
- Yayındaki 20 dersin (5. sınıf 8, 6. sınıf 12) sunum, defter ve etkinlik metni tek tek okundu. Düzeltilenler: slayt alt metinlerinde ters açılış tırnağı ve `&nbsp;` (`tools/deste/cek.js` artık “…” ve düz boşluk yazıyor); 6-1-2 varsayım sorusu telefondan bilgisayara (telefonlar son yıllarda büyüdü); 6-3-2 Elif örneğinde WhatsApp yerine annesinin telefonundan mesaj (yaş sınırı slaytıyla çelişiyordu); Gmail benzetiminde öğretmen ve arkadaş adresleri @ornekposta.com (gerçek birinin adresi olmasın); Audacity yeni sürüm menüleri, Shotcut menü yolları; ses ve video senaryo değerlendirme slaytında süre "en fazla 30/60 saniye" (örnek senaryolar 19 ve 22 saniyeydi); 5-1-3 eşleştirmede "Oyun şifresini saklamak"; 5-1-6 alt metinlerinden "geçici örnek görsel" kaldırıldı, kopya artık Sesler yerine masaüstüne taşınıyor

**Kararlar**
- Hakkımızda sayfası kutusuz, düz metin: kullanıcı kartlı sürümü beğenmedi. Başlık "Hakkımızda" (yazım rehberindeki "biz demez" kuralına bilinçli istisna; metinde "biz" yok). "Site internet olmadan da çalışır" cümlesi yazılmaz.
- Dönem geçişi şeridin üstündeki 1. dönem / 2. dönem düğmeleriyle (kullanıcı geri istedi); şeridin ucundaki oklarda dönem adı yazmaz, yalnızca ‹ ›.
- `tahta` ve `kagit` etkinlikleri sitede görünmese de yazılmaya devam eder (CLAUDE.md değişmez kuralı).

**Yarım kalan işler**
- [ ] Kullanıcının 6. sınıf 1-10. haftalara geri bildirimi
- [x] 5. sınıf 13. hafta yapay zekâ araçları slaytında Tome (2025'te sunum ürününü kapattı) yerine Prezi yazıldı; kaynak dosya repoda olmadığı için PNG üzerinde düzenlendi (kullanıcı istedi)
- [ ] ICERIK-REHBERI'ndeki slayt ölçüsü (7-11) çizimli destelerle (18-24) uyuşmuyor; kural değiştirilsin mi, karar verilmedi

---

## 2026-12-18 · 6. sınıf 1-10. haftalar yeniden (Claude ile)
**Ne yapıldı**
- 6. sınıfın 1-10. haftaları 11. hafta düzeninde sıfırdan hazırlandı (5. hafta Code Week). Her derste çizimli sunum (tools/deste ile 1600×900), sitede eşleştirme ve 4 tıklanabilir soru, A4 ders notu, lab/tahta/kâğıt etkinlikleri (Pardus ve Windows ayrı), akış, değerlendirme, öğretmen notları. Hepsi `yakinda: true, testYok: true`.
- a61bf7d 1. hafta Yenilikçi Bilişim Teknolojileri · 7faf4d0 2. hafta Bilişim Teknolojilerinin Geleceği (kart gruplama, assets/grupla.js)
- 86d9153 3. hafta Tablolama Programları · ff0682f 4. hafta Veri Toplama ve Tablolarla Analiz (sitede çalışan hesap tablosu, assets/tablo.js: formül, sıralama, grafik)
- 72a05d8 6. hafta Ses Düzenleme ve Kurgu · c78e8b2 7. hafta Ses Dosyamızı Oluşturalım
- 8f6b21e 8. hafta Video Düzenleme ve Kurgu · 2f3df5c 9. hafta Video Dosyamızı Oluşturalım
- 296ca28 10. hafta İleri Düzey İnternet Araması (internetsiz arama benzetimi, assets/arama.js: tırnak, eksi, site:, filetype:, OR)
- f933c16 Ana sayfa: hafta şeridinin üstünde 1. dönem / 2. dönem düğmeleri
- Ortak altyapı: assets/uyg.js (Etkinlik uygulaması ve görev paneli), tools/deste (sunum çizici ve cek.js), katalogda uyg-panel, grupla, tablo, arama-benzetimi girdileri; testler grupla, tablo, arama (87/87 geçiyor)

**Kararlar**
- Kullanıcı: ses ve video haftalarında benzetim yok; Etkinlik'te program önerilir (Audacity; OpenShot ya da Shotcut, ücretsiz ve üyeliksiz) ve ne yapılacağı adım adım yazılır. Yazılan ses benzetimi kaldırıldı (c78e8b2).
- Arama benzetiminde sonuçlar örnek sayfalardır; gov.tr adresleri gerçek alan adlarını gösterir, öğretmen notunda belirtildi.
- Slayt sayıları 18-24 (dogrula 7-11 önerir, uyarı); 11. hafta da 23 slayt olduğu için böyle bırakıldı.

**Yarım kalan işler**
- [ ] Kullanıcının 1-10. haftalara geri bildirimi
- [x] Push
- [x] CLAUDE.md ve README güncellemesi (bkz. üstteki kayıt)

---
## 2026-12-18 · Kullanıcı + Claude Code (Opus 5.5) · 5. sınıf 1, 2, 3, 4 ve 6. haftalar yeniden
**Ne yapıldı**
- 5. sınıfın 1, 2, 3, 4 ve 6. hafta dersleri 13. hafta ve 6. sınıf 11. hafta düzenine getirildi: 1600×900 çizimli görsel slaytlar (`content/img/<ders-id>/`), her derste bir eşleştirme ve sonda 3-4 tıklanabilir soru, öz değerlendirme slaytı, A4 ders notu (`defterSayfa`), üç ortam için etkinlik ve yeni ders akışı (`flow`).
- 2, 3 ve 4. haftalarda laboratuvar etkinliğine sitede kart gruplama (`uygulama: { tur: "grupla" }`, 3 tur) eklendi. 6. haftada mevcut sanal masaüstü kaldı.
- Ders adları yıllık plana göre: "Bilişim Teknolojilerinin Sınıflandırılması", "Dijital Vatandaşlık Uygulamaları", "Yapay Zekâda Temel Kavram ve Özellikler", "Bilgisayar Sistemlerinin Kullanımı: Donanım".
- 1. hafta yalnızca BTY.5.1.1 a ve b. c (kullanım alanları) 2. haftada: 1. bölüm, eşleştirme, gruplamanın 1. turu ve ders notunun ilk başlığı. BTY.5.1.1'e ait oldukları için b etiketi yok.
- 6. hafta yalnızca Donanım: işletim sistemi slaytı ve ilgili maddeler 7. haftaya bırakıldı.
- Doğrulama: dogrula.js 0 hata; yeni uyarılar yalnızca slayt sayısı (21-25, önerilen 7-11; 6-3-2'deki gibi). Testler 74/74. Tarayıcıda 5 ders açıldı: görseller, eşleştirme, sorular, ders notu ve gruplama çalışıyor.

**Kararlar**
- Slayt çizimleri telifsiz, elle çizilmiş SVG ikonlarla (fotoğraf yok), Mulish yazı tipiyle başsız Chrome'da çekildi. Çizim betikleri repoda değil.
- Görsel slayt sayısı 7-11 kuralını aşıyor; kurala dokunulmadı.

**Yarım kalan işler**
- [ ] 5. sınıf 7. hafta (İşletim sistemi) ve 8. hafta (Dosya ve klasör) aynı düzene getirilebilir.
- [ ] README.md hâlâ "2. dönem (19–36)" yazıyor; 5. sınıf için 37 hafta.

## 2026-12-18 · GitHub'dan güncelleme alındı (2)
**Gelen commit'ler**
- 765f981 cemgedikoglu: 5. sınıf haftalık planı okulun 2026-2027 yıllık planına göre düzeltildi

**Değişen dosyalar:** NOTLAR.md, assets/app.js (`WEEKS = 37`), content/lessons/5-2-6-sunum-programlarina-giris.js (13. haftaya taşındı), content/plan.js (5. sınıf satırları)

**Birleştirme:** 88518c4, çakışma yok (yereldeki 6. sınıf 1-3. hafta commit'leriyle).
**dogrula.js:** 0 hata, 5 uyarı (6. sınıf slayt sayıları, 6-2-1 defter madde sayısı). Testler 74/74 (tarayıcı testi hariç).

## 2026-12-18 · Kullanıcı + Claude Code (Opus 5.5) · 5. sınıf haftalık plan
**Ne yapıldı**
- 5. sınıf haftaları okulun 2026-2027 yıllık planına göre düzeltildi (`content/plan.js`). Başlıklar plandaki "İçerik çerçevesi" adlarıyla yazıldı, öğrenme çıktıları plandaki haftalara taşındı (2, 9 ve 10. haftalara `also` eklendi). Plan 37 hafta: 30. hafta Bilişim Haftası etkinlik haftası olarak eklendi, blok tabanlı yazılım 32–37. haftalar. `app.js` içinde `WEEKS = 37`.
- Sunum Programlarına Giriş dersi 11. haftadan 13. haftaya taşındı; 11–12. haftalar kelime işlemci, 14. hafta Sunum Dosyası Oluşturma.
- Doğrulama: dogrula.js 0 hata, 1 eski uyarı (6. sınıf slayt sayısı; "BTY.5.2.3 hiçbir haftada yok" uyarısı kalktı), testler 65/65. Takvimle 18 Aralık 13. hafta, 8 Şubat 19. hafta, 22 Haziran 37. hafta çıkıyor.

**Kararlar**
- Kaynak, öğretmenin verdiği yıllık plan PDF'i (5_Sinif_Yillik_Plan). Aynı adın tekrarlandığı haftalar "1, 2, 3" diye numaralandı; 6–7. haftalar plandaki gibi Donanım / Yazılım.
- Daha önce sunum dersinin 11. haftada kalması istenmişti; yıllık plan 13. haftayı gösterdiği için 13. haftaya alındı.
- Hazır derslerin içindeki başlıklar (ilk slayttaki ad, "x. hafta" etiketleri) değiştirilmedi.

**Yarım kalan işler**
- [ ] README.md hâlâ "2. dönem (19–36)" yazıyor; 5. sınıf için 37 hafta.

## 2026-12-18 · Kullanıcı + Claude Code (Opus 5.5)
**Ne yapıldı**
- 92154bc GitHub'dan cemgedikoglu'nun 6. sınıf 13. hafta commit'leri çekildi, kayıt eklendi (aşağıda).
- 6ecf52c Üst banttan "Sınav çalışma soruları" bağlantısı ve "Öğretmen" düğmesi kaldırıldı. İlk açılıştaki rol seçimi ekranı da kalktı: site hep öğrenci olarak açılır (`app.js` başında `S.role = "ogrenci"`). Önceden öğretmen kaydı olan bilgisayar da öğrenci açılır; öğretmen sayfalarına adresle gelen ana sayfaya düşer. Rol kartı CSS'ten ve katalogdan çıktı, katalogdaki Üst bant güncellendi.
- 481882f Derslerden Oyun, Mini test ve Bulmaca bölümleri kaldırıldı; derste yalnızca Sunum, Deftere yaz ve Etkinlik (`app.js` başında `EK_BOLUM = false`). Katalogdaki Bölüm kartı açıklaması güncellendi.
- Doğrulama: dogrula.js 0 hata (2 eski uyarı), testler 65/65. Tarayıcıda 12 dersin hepsi açıldı, bölümler doğru, konsol temiz. Üç commit push edildi.

**Kararlar**
- Öğretmen tarafı yalnızca arayüzden kapatıldı, silinmedi: ders planı, kazanım haritası, çalışma kâğıtları, sınıf ayarları kodda duruyor. Geri açmak için `S.role = "ogrenci"` satırı kaldırılır ve üst banda düğme geri konur.
- Oyun, Mini test ve Bulmaca derste işlevsiz bulundu. Kodları ve ders dosyalarındaki içerik (quiz, crossword, sort) duruyor; `EK_BOLUM = true` ile geri açılır. dogrula.js bu içerikleri hâlâ denetliyor.
- `#sinav` sayfası kodda duruyor ama siteden bağlantı yok.

**Yarım kalan işler**
- [ ] CLAUDE.md ve README.md hâlâ öğretmen rolünü, Sınav çalışma sorularını, Oyun/Mini test/Bulmaca bölümlerini anlatıyor; güncellenmeli.
- [x] 5. sınıf: BTY.5.2.3 hiçbir haftada yok, 13. hafta da BTY.5.2.6 gösteriyor (takvime göre bu hafta 13.). Yıllık planla düzeltildi.

## 2026-12-18 · GitHub'dan güncelleme alındı
**Gelen commit'ler**
- d6e68ce (cemgedikoglu) 6. sınıf 13. hafta: Güvenli Siber Ortam ve Lisans Türleri sunumu (BTY.6.4.3, BTY.6.4.4)
- 55e2e6a (cemgedikoglu) README.md (NOTLAR.md'ye 2026-12-14 kaydı)

**Değişen dosyalar**
- `content/lessons/6-4-3-siber-guvenlik-lisans.js` (yeni), `content/img/6-4-3-siber-guvenlik-lisans/` (36 görsel), `content/plan.js`, `index.html`, `NOTLAR.md`

**dogrula.js:** 0 hata, 2 uyarı (6-3-2 slayt sayısı; BTY.5.2.3 hiçbir haftada yok).

## 2026-12-14 · Kullanıcı + Claude Code (Opus 5.5)
**Ne yapıldı**
- 508418c 5. sınıf 11. hafta "Sunum Programlarına Giriş" (BTY.5.2.6) yalnızca sunumla eklendi: `content/lessons/5-2-6-sunum-programlarina-giris.js`, öğretmenin PowerPoint dosyasından 18 slayt.
- df8f76e Sunum öğretmenin görselli PDF'iyle değiştirildi (22 slayt, bölüm geçiş slaytlarıyla).

**Kararlar**
- 11. haftanın kazanımı sunum kapağına göre BTY.5.2.6 yapıldı; covers a, b, ç (c sunumda yok).
- PDF kapağında "13. HAFTA" yazıyor; öğretmen sunumun 11. haftada kalmasını istedi.

**Yarım kalan işler**
- [ ] BTY.5.2.3 (Görsel dosyası geliştirebilme) hiçbir haftada yok; 13. hafta da BTY.5.2.6 gösteriyor. Okulun yıllık planına göre düzeltilecek.

## 2026-12-14 · Kullanıcı + Claude Code (Opus 5.5)
**Ne yapıldı**
- 6. sınıf 13. hafta (BTY.6.4.3, BTY.6.4.4) siteye 12. haftadaki gibi yalnızca sunumla girdi: `content/lessons/6-4-3-siber-guvenlik-lisans.js`, `sadeceSunum: true`, 36 slayt (1600×900 PNG, `content/img/6-4-3-siber-guvenlik-lisans/`, toplam 3,3 MB). plan.js 13. hafta ve index.html bağlandı.
- Kaynak: öğretmenin elindeki 45 slaytlık "Güvenli Siber Ortam ve Lisans Türleri" PDF'i. İçerik yeniden yazıldı, 12. haftanın tasarımıyla (lacivert kapak, renkli bölüm kapakları, açık zeminde renkli kartlar, Fredoka/Nunito) yeni bir deste olarak çizildi. Hazır görseller ve karakter çizimleri alınmadı.
- Öğretmenin sınıftaki akışına göre: eski 18-19 ve 23 (bilgi güvenliğinin bileşenleri: gizlilik, bütünlük, erişilebilirlik) ile 34, 35, 37, 40, 44, 45 çıkarıldı. Eski 21 bileşen adları kullanılmadan "Zararlı yazılımlar bize nasıl zarar verir?" oldu. 3. bölümün adı "Zararlı Yazılımlar". Eski 33 (deneme ve tanıtım sürümü farkı) 30. slaytta "Mutlaka bil!" olarak en vurgulu slayt; lisans türleri (2) slaytına ücretsiz yazılım ile açık kaynak farkı notu eklendi.
- Kazanım etiketleri: covers a, b, ç (c sunumda yok). Doğrulama: dogrula.js 0 hata (2 uyarı önceden vardı), testler 65/65. Başsız Chrome'da `file://` ile öğretmen rolünde hafta satırı ve ders açıldı, 36 görsel yüklendi, konsol temiz.

**Kararlar**
- Slayt dosya adları kısa tutuldu: çok derin bir klasörde Windows'un 260 karakter yol sınırını aşan görseli Chrome açamıyor.
- Destenin kaynağı (deste.html ve görselleri çeken cek.sh) repoya konmadı, 11. ve 12. haftadaki gibi site dışında.

**Yarım kalan işler**
- [ ] Öğretmen deneme/tanıtım farkını kendi çalışma sorusuna ekledi; sitenin sınav çalışma sorularına (notebook) eklenip eklenmeyeceği kullanıcıya soruldu.
- [ ] Öğrenci rolünde ve tam ekranda gözle bakılmadı.

## 2026-12-10 · Kullanıcı + Claude Code (gün özeti)
**Ne yapıldı** (ayrıntılar aşağıdaki 2026-12-10 kayıtlarında)
- 4c8576c 12. haftanın 20. slaytına iki kişilik "Yapmalı mıyım, yapmamalı mıyım?" yarışması eklendi: 8 durum, 60 sn, sırayla iki oyuncu (assets/yaris.js, tools/yaris.test.js, katalogda "Yarışma slaytı").
- 43a2cd1 Yarışma slaytın içinden çıkarıldı, dersin Etkinlik bölümüne taşındı; 20. slayttaki düğme bölümü açar, "Sunuma dön" 21. slayta getirir.
- 9c75a3b Dış göz incelemesi (outsider-design-review, 6. sınıf gözüyle) bulgularının hepsi düzeltildi: yazılar büyüdü, gerekçe kutusu, büyük sıra ve süre, kontrast (--deck-coral-d), sayfa yenilenince kaldığı yerden devam.
- 64044bf Merdiven yerine yarış pisti.
- 8f10ebb Kapakta yalnızca üst yazı, başlık ve büyük "Etkinliğe başla" düğmesi.
- Her adımdan sonra dogrula.js 0 hata (1 uyarı: 11. haftanın slayt sayısı), testler 65/65, tarayıcıda denendi. Hepsi push edildi.

**Kararlar**
- Yarışma bilgisayarda ikili oynanır; durumlar ikilem gibi, iki seçenek de akla yatkın, dil 6. sınıfa göre sade; doğru seçeneğin yeri A B B A B A A B sırasıyla değişir. Durum metinleri kullanıcı onayıyla yazıldı.
- Yarışma her haftadaki gibi Etkinlik bölümünde oynanır; sunumdaki 20. slayt yalnızca giriş kapağıdır.
- Skor görünümü: yarış pisti (kullanıcı dört seçenek arasından seçti).
- Kapakta kurallar yok; kurallar Etkinlik bölümündeki ad ekranında.

**Yarım kalan işler**
- [ ] İncelemeden kalan iki soru kullanıcıda: 60 saniye yavaş okuyan öğrenciye yetiyor mu; sonuç ekranında ikilinin ortak puanı da gösterilsin mi.
- [ ] Yarışma laboratuvarda (Pardus Firefox) gerçek ikililerle bir kez denenmeli.
- [ ] Laboratuvarda Pardus Firefox'ta video bir kez açılıp bakılmalı (2026-12-07'den kalan).

## 2026-12-10 (Claude Code): 12. hafta yarışması: sade kapak

- Kullanıcı isteği: 20. slayttaki kapakta kurallar ve pist gösterilmesin, üst yazı ve başlık kalsın, "Etkinliğe başla" büyük olsun.
- Kapak artık yalnızca üst yazı, başlık ve ortada büyük düğme (1366×768'de 242×60 px). Kurallar Etkinlik bölümündeki ad ekranında duruyor.
- Katalog güncellendi. dogrula.js 0 hata, testler 65/65; tarayıcıda düğme Etkinlik bölümünü açıyor, konsol temiz.

## 2026-12-10 (Claude Code): 12. hafta yarışması: merdiven yerine yarış pisti

- Kullanıcı merdiveni beğenmedi; dört seçenekten (yarış pisti, cevap kutucukları, maç skoru, merdiveni güzelleştir) yarış pistini seçti.
- Pist: iki şerit, solda ad, kesikli başlangıç karesi + oyuncu başına durum sayısı kadar kare (8 durumda 4), sonda 🏁. Taş oyuncunun renginde, üstünde doğru sayısı; doğru cevapta bir kare ilerler (kısa büyüme animasyonu). Sırası gelenin (sonuçta kazananın) taşı sarı halkalı.
- Yerleşim: kapakta kuralların yanında; durum ve sonuç ekranlarında yarışmanın altında, tam genişlikte. Sağdaki merdiven sütunu kalktı, soru metni daha geniş.
- Kural ve geri bildirim metni: "bir basamak yukarı çıkarır" → "taşını bir kare ileri götürür", "bir basamak çıktı" → "bir kare ilerledi".
- 1366×768'de sahne ekrana sığsın diye yazı tavanı 21 → 20 px.
- Katalog, CLAUDE.md ve testler güncellendi. dogrula.js 0 hata, testler 65/65; tarayıcıda kapak, durum, cevap, sonuç ve katalog çeşitleri denendi, konsol temiz.

## 2026-12-10 (Claude Code): 12. hafta yarışması: dış göz incelemesi düzeltmeleri

- Kullanıcı yarışma için outsider-design-review istedi (6. sınıf öğrencisi gözüyle, 1366×768). Kullanıcı "Hepsini düzelt" dedi.
- Etkinlik bölümünde sahne artık 16:9'a sıkışmıyor, bölüm genişliğine yayılıyor (yazı tabanı en çok 21 px). Seçenek metni 12,7 px'ten 17 px'e, gerekçe 10,4 px'ten 17 px'e çıktı.
- Cevaptan sonraki gerekçe seçeneklerin hemen altında renkli kutuda (doğruda yeşil, yanlışta mercan).
- Sıra ve süre büyüdü; süre son 10 saniyede mercan zemine dönüyor.
- Kontrast: yeni `--deck-coral-d` (#B03A1E) üst etikette (bütün düzenli slaytlarda), "Bu sefer olmadı", sıra rozeti ve 1. oyuncu etiketinde; B rozeti #8A5F00. Ölçümde 4,5:1 altında yazı kalmadı.
- Ad ekranı: alttaki küçük not kaldırıldı ("ilk durum onun" 1. oyuncu etiketinde), kurallar ad kutularının altında tekrar yazıyor.
- Merdivendeki çipte ilk ad görünüyor; aynı iki ad yazılırsa ikincisine " 2" ekleniyor.
- Yarışma durumu sessionStorage'da (`bd:yaris:<ders id>`): sayfa yenilenince Etkinlik bölümü kaldığı yerden açılıyor. Yarıda kalmış oyuna dönünce odak sıradaki düğmede.
- Katalog kuralları güncellendi, testler 8'e çıktı. dogrula.js 0 hata, testler 65/65. Tarayıcıda öğrenci rolünde oynandı, yenileme ve "Sunuma dön" denendi, konsol temiz.
- Açık sorular (kullanıcıya): 60 saniye yeterli mi, sonuçta ortak puan da gösterilsin mi.

## 2026-12-10 (Claude Code): 12. hafta: 20. slaytta ikili yarışma

- Kullanıcı: 19. slayttan sonra, Telif Hakkı'na geçmeden, işlenen konularla ilgili iki seçenekli bir etkinlik olsun; 20. slayttaki düğme açsın. Kararlar birlikte verildi: bilgisayarda ikili oynar, iki ad girilir, 8 durum sırayla (biri bir oyuncuya, biri öbürüne), her durumda 60 sn, doğru cevap merdivende bir basamak çıkarır, sonunda kazanan. Seçenekler "yerim / yemem" gibi değil, ikisi de akla yatkın; dil 6. sınıfa göre sade; doğru seçenek A B B A B A A B sırasıyla değişir. 8 durumun metni kullanıcı onayından sonra yazıldı (etik 2, riskler ve önlemler 2, suçlar 2, siber zorbalık 2).
- Yeni: assets/yaris.js (BD.yaris: durum fonksiyonları, html, mount), tools/yaris.test.js (6 test), style.css "Yarışma slaytı" (destenin paleti, em ölçüleri, flex gap yok), katalogda "Yarışma slaytı" (6 çeşit), CLAUDE.md yapı listesi.
- Ders: 20. slayt { yaris }, Telif Hakkı kapağı ve sonrası birer kaydı; sunum 28 slayt. app.js: yarışma slaytında tıklama ve tuşlar (ad yazarken Boşluk, oklar) slaytı geçirmez; "Sunuma dön" 21. slayta geçer. Sayaç slayt görünmüyorken durur.
- Düzeltme (kullanıcı: "sayfa içinde yapmayacaktın"): yarışma artık slaytın içinde değil, diğer haftalardaki gibi dersin Etkinlik bölümünde. 20. slayt kapak olarak kaldı; "Etkinliğe başla" düğmesi (sunum tam ekrandaysa önce çıkıp) Etkinlik bölümünü açar, yarışma adlarla başlar. Bölüm iki rolde de Etkinlik şeridiyle ve "Sunuma dön" düğmesiyle açılır, sekme şeridi yine gizli; öğrencide ders bandı Etkinlik'te gizlenir. Sonuçtaki "Sunuma dön" 21. slaytı açar. Katalog açıklamaları ve Bölüm başlığı kuralı güncellendi. Tarayıcıda iki rolde denendi.
- Doğrulama: dogrula.js 0 hata, testler 63/63. Tarayıcıda öğrenci rolünde baştan sona oynandı (Enter ile ad geçişi, yanlış ve doğru cevap, berabere sonucu, Sunuma dön, tam ekran), konsol temiz. Uzun adlar merdivende "…" ile kısalır.

## 2026-12-07 (Claude Code): 12. hafta sunumu: iki slayt düzeltmesi

- Kullanıcı isteğiyle sitedeki 26. slayt ("Kim ne yapmalıydı?" sorusunun boş hâli) kaldırıldı; cevaplı hâli kaldı. Sunum 27 slayt.
- Son slayttan (Öz değerlendirme) "Yapabiliyorsan başparmağını kaldır!" silindi, görsel yeniden üretildi. Claude Slaytlar destesinin kendisi değişmedi.
- dogrula.js 0 hata; tarayıcıda 27 slayt ve görseller yükleniyor. Kullanıcı sormadan push istedi.

## 2026-12-07 (Claude Code): 12. hafta: yalnızca sunum, video sunumun içinde

- Kullanıcı: 12. hafta (BTY.6.4.1, BTY.6.4.2) siteye yalnızca sunumla girsin; haftaya tıklayınca Bölümler, Deftere yaz, Etkinlik, Mini test görünmesin, doğrudan sunum açılsın; siber zorbalık videosu sunumun içinde olsun.
- content/lessons/6-4-1-bilisim-etigi-telif.js: Claude Slaytlar destesinin 27 slaytı 1600×900 görsel (content/img/6-4-1-bilisim-etigi-telif/). "Kim ne yapmalıydı?" önce boş, sonra cevaplı iki slayt; tam ekran video slaytı (17. slayt) gerçek video: siber-zorbalik-dort-hamle.mp4 (60 sn, 2,5 MB, sesli ve altyazılı), kapak karesi video-kapak.jpg. Toplam 28 slayt. Yeni alan sadeceSunum: true. plan.js 12. hafta bu derse bağlandı, index.html'e eklendi.
- app.js: sadeceSunum derste tek sekme Sunum (iki rolde), sekme şeridi gizli, Bölümler/Deftere yaz yok, öğrencide ders bandı açık kalır. Öğretmenin hafta listesinde satır açılmaz, doğrudan dersi açan bağlantıdır (→). Yeni slayt türü { video, poster, alt }: videoya tıklamak ve videodayken Boşluk/oklar slaytı geçirmez, slayt değişince video durur.
- style.css: .slide-video (video slaytı doldurur, numara üst köşede). Katalog: Slayt bileşenine "Video" türü ve kuralı, Hafta listesine "Yalnızca sunum" çeşidi.
- dogrula.js: sadeceSunum derste defter maddesi ve slayt sayısı kontrolü yok; video ve kapak dosyası var mı bakılır, video boyut uyarısına girmez. Sonuç 0 hata, 1 uyarı (11. haftanın slayt sayısı). Testler 57/57.
- Tarayıcıda (localhost) öğretmen ve öğrenci rolünde bakıldı: hafta satırı ve "Bu hafta" kartı doğrudan sunumu açıyor, video oynuyor, tam ekranda slaytı dolduruyor, konsol temiz.
- Sonradan: Pardus'taki Firefox H.264 için sistem kitaplığı istediğinden videonun WebM (VP9 + Opus, 2,2 MB) kopyası eklendi. Slaytta önce WebM, oynatamayan tarayıcı MP4'e geçer (alan: webm). dogrula.js WebM dosyasına da bakar. Tarayıcıda WebM'in seçilip oynadığı görüldü.
**Yarım kalan işler**
- [ ] Laboratuvarda Pardus Firefox'ta video bir kez açılıp bakılmalı (WebM ile sorun beklenmiyor).

## 2026-11-30 (Claude Code): 11. hafta: öğretmene Ders planı

- Kullanıcı: Öğretmen kısmında Ders planı yok. Ders dosyasına flow (80 dk: 1. ders dikkat çekme, iletişim süreci, araçlar; 2. ders yazılımlar, değerlendirme, Etkinlik, Deftere yaz), assessment (kontrol listesi ve öz değerlendirme, (a)(b)(c) ve BTY.6.3.3 b) ve teacherNotes eklendi. Akış slayt numaralarıyla ve sunumdaki içerikle yazıldı.
- app.js: yakinda dersinde flow varsa öğretmende Ders planı sekmesi açılır ve ilk sekme olur. Yarım derste "Yazdırılacak kâğıt" düğmesi gösterilmez (yazdırma sayfası yok). "Bu dersin ilerlemesini sıfırla" artık Gmail (gm) ve A4 defter (nbA4) kayıtlarını da siler.
- dogrula.js 0 hata, 1 uyarı (slayt sayısı). Tarayıcıda öğretmen rolünde bakıldı: Ders planı → Sunum → Etkinlik → Deftere yaz.

## 2026-11-30 (Claude Code): 11. hafta: bölüm sırası Sunum → Etkinlik → Deftere yaz

- Kullanıcı isteği: Sunumdan sonra Etkinlik, en son Deftere yaz. Yarım (yakinda) derste Etkinlik varsa sunumdan hemen sonra gelir; Bölümler kartları, numaralar ve "Sonraki bölüm" düğmeleri bu sırayı izler. Tam derslerin sırası değişmedi. Tarayıcıda bakıldı; dogrula.js 0 hata.

## 2026-11-30 (Claude Code): 11. hafta son düzenleme: Mini test yok, gerçek bilgisayar bölümü kalktı

- Kullanıcı: Etkinlik'in altındaki "Şimdi gerçek bilgisayarında dene" yazısı kalksın, Mini test kalksın, öğretmen kısmı güncellensin. 11. hafta dersi bu hâliyle bitti.
- Ders dosyasına testYok: true eklendi (bilinçli: Mini test olmayacak). Öğrencinin Bölümler sayfasında Mini test "Yakında" kartı çıkmaz.
- Gmail simülasyonlu derste lab ortamında simülasyonun altındaki gerçek bilgisayar kartı gösterilmez (iki rolde de).
- Öğretmenin hafta listesinde "Bu derste şimdilik ... hazır" yerine "Bu derste Sunum, Deftere yaz ve Etkinlik var."
- dogrula.js: testYok olan derste "ders yarım" uyarısı verilmez. Sonuç: 0 hata, 1 uyarı (slayt sayısı 23). Testler geçti. Tarayıcıda öğrenci ve öğretmen rolünde bakıldı.
- Not: Ders hâlâ yakinda: true; Ders planı (flow), oyun ve bulmaca yok, öğretmende Ders planı sekmesi ve çalışma kâğıdı açılmaz.

## 2026-11-30 (Claude Code): Gmail simülasyonu: yalnızca e-posta, rehberli

- Kullanıcı hesap açma kısmının çıkarılmasını, e-posta göndermenin uygulamaların ilk açılış rehberi gibi tek yere odaklanıp adım adım ilerlemesini istedi.
- assets/gmail.js baştan yazıldı: Google kayıt ekranları, kullanıcı adı/şifre kuralları ve Görevler paneli çıkarıldı. Simülasyon doğrudan Gmail'de açılır (hesap: dersteki gmail.ben).
- Rehber (BD.gmail.ADIM, 11 adım): Oluştur → Kime → Cc → Cc adresi → Konu → ileti → ataş → dosya → Gönder → cevabı bekle → cevabı aç, sonra "Tebrikler" (Baştan başla / Serbest dene). Ekran kararır, hedef sarı çerçeveyle aydınlanır, balon altına/üstüne/yanına yerleşir. Rehberde yalnızca hedef tıklanır. Yanlış adres ve boş konu/iletide balonda uyarı. Son adımda karartma kalkar, cevap okunur.
- CSS: .gs* ve .gm-tasks kuralları silindi; .gm-spot, .gm-balon, .gm-rehber eklendi. gm-google-g.png silindi.
- Ders: gmail.ben eklendi; lab (gerçek gmail.com sayfasına bakma, giriş yapmadan), tahta ve kagit adımları yalnızca e-postaya göre yeniden yazıldı. Katalog bileşeni 6 çeşitle güncellendi.
- tools/gmail.test.js yeniden yazıldı (6 test), toplam 57/57. dogrula.js: 0 hata, 2 uyarı. Tarayıcıda baştan sona oynandı (yanlış adres, boş konu, klavyeyle Cc, cevap, Serbest dene), telefon genişliğinde ve katalogda bakıldı.
- [ ] Tahta ortamında bakılmadı. 15. slayt görseli hâlâ ornekposta.com örneğini gösteriyor.

## 2026-11-30 (Claude Code): 11. hafta Etkinlik: Gmail simülasyonu

- Kullanıcı Etkinlik bölümünü Gmail hesabı oluşturma simülasyonu olarak istedi. Kararlar (kullanıcı): hesap aç + e-posta gönder; öğrenci kendi adıyla; süreçler ve görünüm gerçeğiyle aynı, gerçek Google ve Gmail logoları, "simülasyon" diye belirtilir.
- Yeni: assets/gmail.js (BD.gmail). Gerçek kayıt akışı: ad → temel bilgiler (13 yaş altı veli e-postası ve onay) → Gmail adresi (iki öneri ya da kendi adresi) → şifre → kurtarma (Atla) → inceleme → Gizlilik ve Şartlar → Gmail. Google'ın Türkçe hata iletileri; Gmail'de olmayan tek kural (kullanıcı adında doğum yılı) sarı ipucu.
- Gmail: gelen kutusu, Gönderilmiş, ileti okuma, Yanıtla, Yeni İleti (Kime/Cc/Bcc kutucukları, Konu, ileti, ek seçici, konusuz onay). Öğretmenin cevabı 2,5 sn sonra gelir, eksikleri söyler (Cc, konu, ileti, ek, Kime). 7 görevlik panel. Yazılanlar bellekte kalır; yalnızca bitti işareti saklanır (gm:<id>).
- Ders dosyası: gmail alanı (uydurma öğretmen ve arkadaş adresleri, 3 dosya) ve activities (lab, tahta, kagit; kod BTY.6.3.3 b). Yarım derste activities varsa Etkinlik açılır, Mini test hâlâ Yakında. Etkinlik etiketinde A.kod desteği.
- Logolar: content/img/6-3-2-iletisim-eposta/gm-google-g.png, gm-gmail.png (Wikimedia Commons). Katalogda "Gmail simülasyonu" (5 çeşit). Test: tools/gmail.test.js (9/9), toplam 60/60. dogrula.js: 0 hata. Tarayıcıda baştan sona oynandı (13 yaş altı yol, hatalar, eksik ve tam e-posta, 7/7 görev).
- [ ] Telefon genişliğinde ve tahta ortamında tarayıcıda bakılmadı. 15. slayt görseli (E-postanın bölümleri) hâlâ ornekposta.com örneğini gösteriyor.

## 2026-11-30 (Claude Code): Deftere yaz: başlıklar mavi

- A4 defter sayfasında sayfa başlığı, numaralı bölüm başlıkları (alt çizgisiyle) ve ara başlıklar mavi (--action-primary). Katalog kuralı güncellendi.

## 2026-11-30 (Claude Code): 11. hafta: Deftere yaz düz beyaz A4 sayfa

- Kullanıcı Deftere yaz bölümünü madde listesinden çıkarıp öğretmenin verdiği Word notunu (İLETİŞİM ARAÇLARI 11. HAFTA.docx) düz beyaz A4 sayfa olarak istedi. Dosya düzensizdi; sıralandı ve temizlendi: 1. İletişim sürecinin bileşenleri, 2. Araçların türleri, 3. Kullanım zamanı (eş zamanlı / farklı zamanlı iki sütun), 4. E-posta (adres parçaları kutularda, bölümler tablosu), 5. Nelere dikkat etmeliyiz.
- Düzeltmeler: örnek adres ornekposta.com yerine gmail.com; "meet" yerine Google Meet; görsel araçlarda "görsel" yerine "resim". Dosyanın başındaki "BİLGE BT (EKRAN PAYLAŞIMI İLE)" notu sayfaya konmadı.
- Yeni: assets/defter-sayfa.js (BD.defterSayfa, DOM'a dokunmaz), ders dosyasında isteğe bağlı defterSayfa alanı. Alan varsa Deftere yaz A4 sayfa gösterir, öğrencide altta "Defterime yazdım" (nbA4:<id>), bölüm kartında "1 sayfa"; yazdırma kâğıdında da aynı içerik. Diğer dersler eski madde listesiyle aynı.
- notebook maddeleri sınav çalışma soruları için duruyor. Katalogda "Defter sayfası (A4)" bileşeni. Test: tools/defter-sayfa.test.js (4/4). dogrula.js: 0 hata. Telefonda (375 px) taşma yok, sütunlar alt alta.
- [ ] Yazdırma sayfası (#yazdir) öğretmen rolünde denenmedi.

## 2026-11-30 (Claude Code): Sunum: Tam ekran düğmesi yeşil

- Sunum çubuğundaki "Tam ekran" düğmesi yeşil (--feedback-success, .fs-go). Tam ekrandayken kırmızı "Slayttan çık" olur, çıkınca yeniden yeşil. Katalog güncellendi. dogrula.js: 0 hata.

## 2026-11-30 (Claude Code): 11. hafta: forum slaytında yeni Reddit logosu

- Kullanıcının istediği 2023 Reddit logosu (Snoo balonlu, turuncu yazı) kondu; Wikipedia'daki Reddit_logo_2023.svg'den. Sunum sürüm 30, 16-forum.jpg yenilendi.

## 2026-11-30 (Claude Code): Sunum tam ekran çubuğu: Slayttan çık ortada

- Kullanıcı tam ekrandaki alt çubuğu büyük buldu. Tam ekranda (.fs-bar) düğmeler 40 px (öğrencide de), noktalar gizli; Önceki ve sayaç solda, Sonraki en sağda.
- "✕ Kapat" düğmesinin adı "✕ Slayttan çık" oldu; ortada, kırmızı (--feedback-error, .fs-exit). Esc yine çıkarır.
- Katalogda Slayt bileşenine "Tam ekran" çeşidi ve kuralı eklendi. 1536×864'te ölçüldü: çık düğmesi tam ortada, Sonraki sağ kenarda. dogrula.js: 0 hata.

## 2026-11-30 (Claude Code): 11. hafta: forum slaytında sade logo satırı

- Forum slaytının alttaki logo bandı dikkat dağıtıyordu. Beyaz kart kaldırıldı; yerine tek satırlık, küçük logolu "Örnek:" satırı geldi.
- Scratch Forumları çıkarıldı. Örnekler: DonanımHaber Forum, Technopat Sosyal, Reddit.
- Sunum sürüm 29. dogrula.js: 0 hata, 2 uyarı.

## 2026-11-30 (Claude Code): 11. hafta: forum slaytı logolarla, gelişim slaytı geri

- Forum siteleri slaytı yetersiz bulundu. Yeni hali: tanım, nasıl çalıştığını anlatan dört kart (konu açılır, cevaplar farklı zamanlarda gelir, kategoriler, moderatör), fotoğraf ve örnek forum logoları (Scratch Forumları, DonanımHaber, Technopat Sosyal, Reddit). Logolar Wikimedia Commons.
- "İletişim teknolojileri nasıl gelişti" zaman çizelgesi slaytı 2. bölümün başına geri alındı (08-gelisim.jpg). 2. bölüm kapağı "Gelişim, türler ve kullanım zamanı" oldu.
- Sunum sürüm 28. Ders 23 slayt. dogrula.js: 0 hata, 2 uyarı (yakinda, slayt sayısı).

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: gmail.com örneği, anlık mesajlaşma logoları
**Ne yapıldı**
- "E-posta nedir?" slaytında örnek adres zeynep.yilmaz@gmail.com oldu ("ornekposta" yerine gerçek servis). "E-postanın bölümleri" slaytındaki ornekposta adresleri değişmedi.
- "Anlık mesajlaşma ve görüşme uygulamaları" üç karta indi (yazılı, sesli, görüntülü); üstte "Mesajlaşma, dosya paylaşımı, grup sohbeti, sesli ve görüntülü görüşme gibi özellikler sunar" cümlesi; altta WhatsApp, Telegram, Signal, BiP, Microsoft Teams, Zoom, Google Meet logoları (Wikimedia Commons). Sunum sürüm 27.
- Sitede `12-eposta.jpg`, `17-anlik.jpg` ve alt metinleri yenilendi.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: değerlendirme 3 soru
**Ne yapıldı**
- Değerlendirme dört sorudan üçe indi, her bölümden bir soru: iletişim süreci (gürültü), iletişim araçları (farklı zamanlı), iletişim yazılımları (kullanıcı adı). CC/BCC sorusu çıktı (sunum sürüm 26, sitede soru slaytı silindi).
- Kullanıcı adı sorusundaki ve "Kullanıcı adı seçerken dikkat!" slaytındaki "cilginkiz_2015_06" örneği yerine "ali.kaya.12.05.2014" (yanlış: doğum tarihi) kondu.
- Kullanıcının sunumda yaptığı iki düzenleme korundu: değerlendirme alt başlığı, e-posta slaytındaki @ işaretinin yazı tipi. Sitede `12-eposta.jpg`, `13-kullanici.jpg`, `19-degerlendirme.png` yenilendi.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: 3. bölüme gerçek fotoğraflar
**Ne yapıldı**
- 3. bölümde (İletişim Yazılımları) çizimlerin yerine Unsplash'ten 11 fotoğraf kondu (sunum sürüm 21): bölüm kapağı (laptopta kız), E-posta nedir (üç kart büyük fotoğraflı: Gmail açık laptop, klavyede eller, gelen kutusu), Kullanıcı adı (klavye), Hesap açma (anne ve kızı laptopta), Forum (laptop başında konuşan gençler), Anlık mesajlaşma (yazılı, sesli, görüntülü, dosya paylaşımı fotoğrafları). Konuşmacı notlarına "Fotoğraflar: Unsplash." eklendi. "Nelere dikkat etmeliyiz?" ve "E-postanın bölümleri" olduğu gibi kaldı.
- Sitede bu altı slayt JPEG oldu (`11-b3.jpg` … `17-anlik.jpg`), eski PNG'ler silindi.
**Kararlar**
- Kullanıcı: Commons'taki görseller kötü, genel arama yapılsın; lisans şimdilik sorun değil. Unsplash'in ücretsiz (Unsplash+ olmayan) fotoğrafları seçildi.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: türler slaytı beş türle
**Ne yapıldı**
- Kullanıcının verdiği şemaya göre Türler slaytı yeniden kuruldu (sunum sürüm 20): yazılı, sesli, görsel, sesli ve görüntülü dört kart; altta bireysel ve kitlesel şeridi. "Görsel" kartında mağara resmi. Önceki "Görsel-işitsel" ve "Kişisel ve kitle" adları kaynaktaki adlarla değişti.
- Sitede `09-turler.jpg` ve alt metni yenilendi.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: bir kişiye / herkese görselleri
**Ne yapıldı**
- Türler slaytının "Kişisel ve kitle" kartında kullanıcının verdiği iki görsel kondu: "Bir kişiye" için tek kişi silueti, "Herkese" için konuşma balonlu renkli insan figürleri (sunum sürüm 18). Mesaj fotoğrafının lisans satırı konuşmacı notundan çıktı.
- Sitede `09-turler.jpg` yenilendi.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: e-posta görseli Gmail logosu
**Ne yapıldı**
- Kullanıcı isteğiyle Türler ve Eş zamanlı slaytlarındaki e-posta fotoğrafı yerine kullanıcının verdiği Gmail logosu kondu (sunum sürüm 17). E-posta fotoğrafının lisans satırı konuşmacı notlarından çıktı.
- Sitede `09-turler.jpg` ve `10-zaman.jpg` yenilendi.
**Kararlar**
- Sunumda marka logosu kullanmama kuralını kullanıcı bu slaytlar için kaldırdı; logoyu kullanıcı verdi.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: 2. bölüm yalnızca türler ve eş zamanlı
**Ne yapıldı**
- Öğretmen isteği: 2. bölümde (İletişim Araçları) yalnızca "Türler ve örnekler" ile "Eş zamanlı mı, farklı zamanlı mı?" kalsın. Claude Slaytlar sunumunda (sürüm 16) gelişim slaytları sıradan çıkarıldı (dosyaları sunumda duruyor, sırada yok). Bölüm kapağının alt başlığı "Türler ve kullanım zamanı" oldu.
- Türler slaytı: dört kartın her birinde iki gerçek fotoğraf (mektup/e-posta, telefon/radyo, televizyon/görüntülü görüşme, bir kişiye/herkese) ve "Bir araç birden çok türde olabilir" notu.
- Eş zamanlı slaytı: iki sütunda ikişer fotoğraf (telefon, görüntülü görüşme / e-posta, mektup), tanım ve örnekler; not şeridinde ölçüt (cevap hemen mi, sonra mı).
- Fotoğraf lisansları slaytta değil, konuşmacı notunda.
- Sitede: `08-gelisim*.jpg` silindi, `09-turler.jpg` ve `10-zaman.jpg` (PNG yerine) ve `07-b2.png` yenilendi; "b" süreç bileşeni Türler slaytına taşındı. Sunum 23 slayt. `dogrula.js`: 0 hata.
**Kararlar**
- Gelişim slaytlarındaki açık sorular (güvercin fotoğrafı, mektup) bu bölüm çıkınca konu dışı kaldı.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: gelişim slaytları gerçek fotoğraflarla
**Ne yapıldı**
- Claude Slaytlar sunumunda (sürüm 12) "İletişim teknolojileri nasıl gelişti?" iki slayta çıktı: fotoğraflı zaman çizelgesi (mağara resimleri, güvercin, mektup, telgraf 1844, telefon 1876, radyo 1895, televizyon 1926, bilgisayar ve internet 1991, akıllı telefon 2007; duraklar tıkladıkça açılır) ve "Geleneksel mi, dijital mi?" (dörder fotoğraflı iki sütun, tartışma notu).
- 14 fotoğraf Wikimedia Commons'tan (kamu malı, CC0, CC BY, CC BY-SA); sunumun dosya deposuna yüklendi. Lisans isteyenlerin adı slaytın altında. Görüntülü görüşme fotoğrafı dizüstündeki marka logosu görünmeyecek şekilde kırpıldı.
- Sitede: `08-gelisim.jpg` ve `08-gelisim2.jpg` (eski `08-gelisim.png` yerine), sunum 25 slayt. JPEG, çünkü PNG 300 KB sınırını aşıyordu.
**Kararlar**
- Kullanıcı isteği: bölüm çok basit görünüyordu; iki slayt ve gerçek fotoğraf. Başka sitenin (bilgebt) görseli kopyalanmadı, yalnızca içerik fikri alındı.
**Yarım kalan işler**
- [ ] Fotoğrafların yerel kopyaları ve kaynak listesi yalnızca scratchpad'de (foto/kaynak.json); sunum yeniden çekilecekse cek.py bu klasörü kullanır.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: tıklanabilir değerlendirme soruları
**Ne yapıldı**
- Yeni bileşen `assets/soru.js` (`BD.soru`): dört şıklı, tıklanabilir soru slaytı. Yanlış şık kırmızı ve kapanır ("Bu değil. Tekrar dene."), doğru şık yeşil ve ✓, ötekiler soluk, gerekçe aynı slaytta. Deste görünümü (`.slide-em` kabuğu, `--deck-*`). Test: `tools/soru.test.js`. Katalogda "Soru slaytı".
- 11. hafta sunumu: 4 soru ve 4 cevap görseli (20-27) yerine 4 soru slaytı. Sunum 24 slayt.
- Tarayıcıda denendi (yanlış, doğru, slayt ilerlemiyor); unit testler 47/47, `dogrula.js` 0 hata.
**Kararlar**
- Kullanıcı isteği: son 4 soru tıklanabilir olsun, soru ve cevap tek slayta düşsün.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 11. hafta: sürükle-bırak eşleştirme slaytı
**Ne yapıldı**
- Yeni bileşen `assets/eslestir.js` (`BD.eslestir`): slaytta sürükle-bırak eşleştirme. Kart doğru kutuya sürüklenir (fare, dokunma) ya da önce karta sonra kutuya basılır (etkileşimli tahta, klavye). Doğruda kutu yeşil ve ✓, yanlışta kutu kısa süre kırmızı. Test: `tools/eslestir.test.js`. Katalogda "Eşleştirme slaytı".
- Görünümü Claude Slaytlar destesiyle aynı (açık zemin, renkli satırlar, sarı not kutusu, telefon çizimi `elif-mesaj.svg`); renkler `:root` içinde `--deck-*` tokenları.
- 11. hafta sunumu: iletişim simülasyonu slaytı kaldırıldı; Elif'in mesajı (soru ve cevap görselleri) yerine eşleştirme slaytı geldi. Sunum 28 slayt.
- Tarayıcıda fare, dokunma, tıklama ve klavyeyle denendi; konsol temiz. Testler 51/51, `dogrula.js` 0 hata.
**Kararlar**
- Kullanıcı isteği: ders içindeki etkileşimli slayt sitenin mavi slayt görünümünü değil, destenin görünümünü kullanır (komşu görsel slaytlarla uyumlu).
- Yazı tipi Mulish (destedeki Fredoka/Nunito internetsiz çalışma kuralı yüzünden yüklenmedi).
**Yarım kalan işler**
- [ ] 11. hafta: Etkinlik, Mini test, bulmaca, ders planı; bitince `yakinda` satırını sil.

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · 6. sınıf 11. hafta: Sunum ve Deftere yaz
**Ne yapıldı**
- `content/lessons/6-3-2-iletisim-eposta.js`: Sunum, 11. hafta Claude Slaytlar sunumunun kendisi (28 slayt) görsel olarak: `content/img/6-3-2-iletisim-eposta/` (1600x900 PNG, toplam 2,4 MB). Senaryo önce soru, sonra cevaplar yerinde; bileşen slaydından sonra etkileşimli iletişim simülasyonu (toplam 30). 5 defter maddesi. plan.js 11. hafta bağlandı.
- Görseller sunumun dosyalarından (deck.css, Google yazı tipleri, sunumun simge yazı tipi) başsız Chrome ile çekildi; betik scratchpad'de (cek.py), sunum değişirse yeniden çekilir.
- Yarım ders desteği (`yakinda: true`): öğrencide Etkinlik ve Mini test gri "Yakında" kartı (`.sec-card.soon`, katalogda); öğretmende yalnızca Sunum ve Deftere yaz, yazdırma sayfası ve Çalışma kâğıtları listesi dersi göstermez. `dogrula.js` bu derste etkinlik/test/bulmaca/akış kontrollerini atlar, uyarı verir.
- Bölüm kartlarındaki sayılar yalnızca var olan bölüm için hesaplanıyor (önceden yarım derste hata veriyordu).
- Tarayıcıda öğrenci ve öğretmen rolünde denendi, konsol temiz; mevcut dersler değişmedi.
**Kararlar**
- Kullanıcı isteği: 11. haftada şimdilik yalnızca öğrenci tarafı (Sunum + Deftere yaz), diğer bölümler pasif.
- E-posta slaytları BTY.6.3.3 ile ilgili; ders kazanımı BTY.6.3.2 olduğu için b alanı verilmedi.
**Yarım kalan işler**
- [ ] 11. hafta: Etkinlik (lab, tahta, kâğıt), Mini test, bulmaca, ders planı; bitince `yakinda` satırını sil. Slayt sayısı 30 (önerilen 7-11), sunum olduğu gibi alındığı için dogrula uyarı veriyor.

---

## 2026-11-30 · efee7946-cmd + Claude Code (Opus 5.5) · İletişim süreci simülasyonu
**Ne yapıldı**
- 6. sınıf 11. hafta Claude Slaytlar sunumu (İletişim Teknolojileri ve E-Posta, 1. ders) hazırlandı; site dışında.
- `assets/iletisim.js` (BD.iletisim): slaytta oynayan iletişim süreci. Başlat / Durdur / Devam et / Tekrar izle, Gürültü ekle, altı bileşen düğmesi. Slayt alanı `{ iletisim: true, h }`.
- `app.js` slideHtml ve mount, `style.css` İletişim simülasyonu bloğu, `index.html` script satırı.
- Katalog: İletişim simülasyonu (Ders içeriği). Test: `tools/iletisim.test.js`. Belgeler: CLAUDE.md, README, ICERIK-REHBERI, TASARIM-SISTEMI, _SABLON.
- Tarayıcıda 1366×768'de denendi: normal ve gürültülü akış, konsol temiz. `node --test` ve `dogrula.js` temiz.
**Kararlar**
- Önce sadece simülasyon; 6. sınıf iletişim dersi dosyası sonra yazılacak ve bu slaytı kullanacak.
**Yarım kalan işler**
- [ ] 6. sınıf iletişim teknolojileri ders dosyası (etkinlikler önce sorulacak).
- [ ] 2. ders çalışma kâğıdı (docx) yazdırma işi.

---

## 2026-11-21 · efee7946-cmd + Claude Code (Opus 5.5) · Oyun: dört oyun, konuya göre

**Ne yapıldı**
- Sınıflandırma oyunu kaldırıldı (kullanıcı: öğrencinin ilgisini çekmiyor). Yerine önce "Maskotun yolculuğu" (Hangisi farklı?) yazıldı; kullanıcı onu da "test gibi" buldu, commit edilmeden kaldırıldı.
- Yerine dört oyun geldi, her derse konusuna uyan atandı (`sort.oyun`):
  - Balon patlat (5-1-1, 5-1-2, 6-1-1): balonlar aşağıdan yükselir, istenen gruptakiler patlatılır. 3 tur, her tur başka grup.
  - Maskotla yakala (5-1-4, 5-1-5 işletim sistemi): kartlar 3 şeritte düşer, maskot sepettir; ok tuşları, "Sola / Sağa" düğmeleri ya da alana dokunma. 2 tur, 4'er kart.
  - Kargo bandı (5-1-6, 5-1-5 bilgisayar sistemleri): paketler bantta akar, tutulan paket durur, doğru kutuya konur; kaçan paket yeniden gelir.
  - Hikâyeli macera (5-1-3): "Ece'nin dijital günü", 6 sahne (dijital kimlik, sosyal medya, oyun x2, alışveriş, eğitim). 5-1-3'ün `sort` verisi yerine `story` yazıldı.
- Ortak: "Başla" kapağı, "Durdur / Devam et", bölümden çıkınca ya da sekme arka plana geçince durur. Puan ve süre yok, yanlışın cezası yok; yanlışta kartın grubu söylenir. Hareket azaltılmışsa yavaş akar. Oyun bitene dek "Sonraki bölüm" gizli. Kayıt `oyun:<id>`.
- Yeni: `assets/oyun-core.js` (`gameKind`, `gameRounds`, `gamePick`), `tools/oyun-core.test.js` (9 test). `shuffle.js`'e `seededRand` eklendi (karıştırma sonucu değişmedi). `dogrula.js` oyun türünü ve hikâyeyi denetler.
- Kaldırılan: sürükle-bırak kodu, `.chip`/`.sort-*` stilleri, `bd-land` animasyonu, katalogdaki "Sınıflandırma kartı".
- Katalog: "Oyun" bileşeni (9 çeşit: dört oyun, yanlış, kapak, bitti); maskot kuralına yakala istisnası. `where` alanı düz metin basıldığı için üç bileşendeki `<code>` etiketleri kaldırıldı.
- README, CLAUDE.md, ICERIK-REHBERI, TASARIM-SISTEMI, `_SABLON.js` güncel. Çalışma kâğıdının cevap anahtarında "Sınıflandırma" satırı "Oyun grupları" oldu.
**Kararlar**
- Oyun türü konuya göre seçilir (kullanıcı: "konuya göre belirlenmiş olsun"). Kurallar ICERIK-REHBERI'de.
- Macera hikâyesinin metnini kullanıcı onayladı.
- Öğretmen de aynı oyunu görür ve oynar (tahtada sınıfça); ilerleme öğrencinin kaydıyla ortak.
**Yarım kalan işler**
- [ ] Hareketli oyunlar ekran okuyucuyla oynanamaz (balonlar düğme ama akıyor). Gerekirse `accessibility-auditor` ile bakılır.

---

## 2026-11-21 · efee7946-cmd + Claude Code (Opus 5.5) · Deftere yaz incelemesi

**Ne yapıldı**
- Deftere yaz bölümü dışarıdan gözle incelendi (Nielsen heuristic'leri, 1366 px, 375 px, büyük yazı; iki rol). Kontrast geçiyor (en düşük 7,77:1). İlk üç bulgu düzeltildi:
  - Öğretmen ekranında öğrencinin işaret kutuları ve "Yazılan: 2 / 5" görünüyordu, tahtaya yansıyordu ve öğretmen tıklarsa öğrencinin ilerlemesi değişiyordu. Öğretmende artık kutusuz, numaralı liste (`ol.nb-plain`); öğrenci işaretleri (`nb:<id>`) korunur.
  - İşaretlenen madde üstü çizili ve soluk oluyordu (defterde "sil" anlamı). Artık yalnızca kutu dolar, metin tam koyulukta.
  - Şeritteki "0 / 6 bitti" ile alttaki "Yazılan: 0 / 5" karışıyordu. Bant ve şerit sayacı "0 / 6 bölüm bitti" oldu (375 px'te tek satır).
  - Defter sayacına `role="status"`: "Hepsini yazdın" ekran okuyucuya duyurulur.
- Katalog (Defter: öğretmen görünümü, işaretli madde kuralı; Ders bandı ve Bölüm başlığı sayacı), TASARIM-SISTEMI ve YAZIM-REHBERI güncel.
- Deneme: Windows'un Türkçe sesi (Tolga) ve canvas ile 15 saniyelik örnek ders videosu üretildi (scratchpad, repoya girmedi). Panel gizliyken tarayıcı animasyonu durduruyor; kayıt panel görünürken yapılmalı.
**Yarım kalan işler (Deftere yaz incelemesinden)**
- [ ] Çizgiler 40 px, metin satırı 27,2 px: metin çizgilere oturmuyor (en çok 375 px'te).
- [ ] Sarı vurgunun (`mark`) ne istediği yazmıyor.
- [ ] 1. madde iki kavram (Dosya, Klasör) tek kutuda; içerik kararı.
- [ ] `.claude/launch.json` içinde geçici `video-ornek` girdisi duruyor (dosya repoda değil).

---

## 2026-11-18 · efee7946-cmd + Claude Code (Opus 5.5) · Ana sayfa bütünleşik görünüm

**Ne yapıldı**
- Ana sayfada üst bant ile hafta şeridi arasındaki bölüm bütünleşti (kullanıcı üç öneriyi de seçti):
  - Kartın üstündeki ayrı başlık ("Takvime göre bu hafta", "Tatilden sonraki ilk hafta", "Seçtiğin hafta") kartın içine, ders adının üstüne taşındı (`.wk-label`).
  - Hafta kartı ve hafta şeridi tek panel (`.wk-panel`): beyaz zemin, ince kenarlık; kart üstte, şerit altındaki beyaz alanda (`.wk-nav`). Seçili haftanın üçgeni karta bakar.
  - Sınıf seçildikten sonra selam ve sınıf seçici tek beyaz şerit (`.hello-row`); panelle arasındaki boşluk azaldı.
  - 560 px ve altında şerit kenar boşluğu ve aralığı küçüldü; "takvim" yazısı 375 px'te kutuya sığar.
- İki rolde 1366×768, 375 px, 1880×900 ve ilk açılış (büyük sınıf kartları) denendi; yatay taşma yok, monitörde panel 827/900 px.
- Katalog (Bu hafta kartı: panel, etiket, selam şeridi; "Etkinlik haftası" kuralı "Özel hafta" oldu) ve TASARIM-SISTEMI güncel. dogrula 0 hata.
- Ders girişi bölüm kartları (örnek: 5-1-6):
  - Kart 260 → 210 px (monitörde 195 px × `--k`, yaklaşık 254 px); ikon ile başlık arası kısaldı, sayfa 1366×768'e boşlukla sığar.
  - "Sıradaki" kartın siyah 4 px çerçevesi yerine 3 px lacivert dış çizgi (`--action-primary`) ve hafif gölge.
  - Üst bant tema renginde kaldı (kullanıcı kararı).
  - Bölüm kartı durumları kataloğa yazıldı: Bekliyor, Sıradaki, Bitti; kilit yok; yeniden açınca iş korunur, sıfırlama bölümün kendi düğmesiyle.
  - 1366×768, 1880×900 ve 375 px'te denendi, taşma yok.
- Sunum bölümü (öğrenci gözüyle inceleme, kullanıcı 2, 4 ve 5'i seçti):
  - Öğrenci bir bölümü açınca ders bandı görünmez (`.lesson-band.in-sec`, h1 ekran okuyucuya kalır); iki renkli blok üst üste durmasın diye ders adı, hafta ve ilerleme bölüm şeridine geçti (`.bh-ctx`, `.band-prog`). 1366×768'de slayt 687 px'te, alttaki "Sonraki bölüm" 755 px'te biter.
  - Öğrencide son slaytta "Sonraki" düğmesi mavi dolu "Sonraki bölüm: Deftere yaz →" olur ve sonraki bölümü açar (`.go-sec`); tam ekrandaysa önce çıkar. Telefonda alt satırda tam genişlik. Öğretmende değişmedi.
  - Bölüm açıklaması yönerge oldu: "Öğretmeninle birlikte ilerle. O slaytı değiştirince sen de Sonraki'ye tıkla."
  - Bölüm açıkken tek geri yolu "Bölümler" (ana sayfa logoda).
  - Katalog: Bölüm başlığı tek şerit (ders satırı, ilerleme), Ders bandına gizlenme kuralı, Slayta "Öğrenci, son slayt" çeşidi, Bölüm başlığına geri yolu ve yönerge kuralı.
- Mini test sıralı oldu (kullanıcı kararları: süre dolunca cevabı göster, "Sonraki soru" düğmesi, öğrenci ve öğretmen, Sınıf ayarlarında aç/kapa):
  - Sorular tek tek gelir; üstte "Soru 2 / 5" ve 45 saniyelik sayaç, altında süre çubuğu, son 10 saniye kırmızı ve ekran okuyucuya duyuru.
  - Süre dolunca şıklar kilitlenir, doğru cevap ve neden görünür ("Süre doldu. …"), ilk denemede doğru sayılmaz (`picks` içinde -1).
  - Bitince bütün sorular alt alta, sonuç ve "Testi yeniden çöz" (test bitmeden gizli).
  - Sınıf ayarlarına "Mini test süresi" kartı (`quizTimer`: on / off, varsayılan on).
  - Sınav çalışma soruları değişmedi (liste, süresiz).
  - Katalog (Test sorusu: sıralı düzen, süre doldu, son 10 saniye, süresiz çeşitleri; Ayar kartı), TASARIM-SISTEMI ve README güncel.
- Üç öğrenci personasıyla kullanılabilirlik yürüyüşü (9 bulgu). İlk üçü düzeltildi:
  - Testte "Sonraki soru" ile "Sonraki bölüm" aynı mavi düğme olarak alt alta duruyordu; "Sonraki bölüm" test bitene dek gizli.
  - Bölümden çıkınca sayaç duruyor, yenileyince 45 saniyeye dönüyordu (cevaba bakma fırsatı). Sayaç artık saatle işler, bitiş anı `bd:quiz:<id>:t` içinde; dışarıdayken süre dolduysa dönünce "Süre doldu". Öğrenci ilerlemesini silmek bu anahtarı da siler.
  - %150 yakınlaştırmada açıklama çıkınca "Sonraki soru" ekranın altında kalıyordu (519 / 512 px); düğme artık görünür alana kayar.
  - Katalog (Test sorusu kuralları) ve TASARIM-SISTEMI güncel.
**Yarım kalan işler (persona yürüyüşünden)**
- [ ] İpucu ve açıklama metni 14 px; açıklama kırmızı.
- [ ] Ana sayfada "Kaldığın yer" yok (`bd:last` saklanıyor ama gösterilmiyor).
- [ ] Sınıflandırma oyununda kart havuzu yeniden diziliyor, yanlış tıklamaya yol açıyor.
- [ ] İlk açılışta 5. sınıf önceden seçili.
- [ ] Sanal masaüstünde ikonların sırası değişiyor; alt görev sayacı yok.
- [ ] 6. sınıf içeriği az; Sınav sayfası sınıfı söylemiyor.
**Yarım kalan işler (Sunum incelemesinden)**
- [ ] Öğrenci slayt numarasına atlayamıyor (noktalar öğrencide gizli); numara düğmeleri düşünülebilir.
- [ ] Ders adı ve hafta hem bantta hem kapak slaytında tekrar ediyor.
- [ ] 5-1-6'nın 2. slaytında geçici görsel; 10. slaytta "Deftere Yaz" büyük harf.
- [ ] Telefonda ilk slaytta slayt çubuğu 9 px taşıyor (önceden de vardı).

---

## 2026-11-18 · efee7946-cmd + Claude Code (Opus 5.5) · GitHub'dan güncelleme alındı

**Ne yapıldı**
- `git pull --no-rebase` ile 7 commit çekildi (hepsi Kadem Kalender, 2026-11-08), çakışma yok:
  - `480dcaf` NOTLAR: GitHub'dan güncelleme alındı
  - `cef98e3` Öğrenciye Sınav çalışma soruları sayfası (#sinav)
  - `a3581d2` NOTLAR: Sınav çalışma soruları
  - `ffab9db` Sınav çalışma sorularına Hatırla kartları ve PDF olarak kaydet
  - `08ef193` Alt ajanlar: üç dış ajan ve projeye özel üç ajan
  - `c567b3a` 5-1-6: beş cümle kısaldı, (b) için işlem sorusu
  - `395e09d` Klasör adı örneği her yerde 5A_Ayse
- Değişen dosyalar (23): `.claude/agents/` altında 6 yeni ajan, CLAUDE.md, ICERIK-REHBERI.md, NOTLAR.md, README.md, YAZIM-REHBERI.md, assets/app.js, assets/sim-core.js, assets/style.css, tasarim-sistemi.html, index.html, content/lessons (5-1-1 … 5-1-6, _SABLON.js).
- `node tools/dogrula.js`: 0 hata, 0 uyarı.

---

## 2026-11-08 · Kadem Kalender + Claude Code (Opus 5.5) · Alt ajanlar

**Ne yapıldı**
- `msitarzewski/agency-agents` (commit `b859c51`, MIT) `/tmp` altına klonlandı, `install.sh` çalıştırılmadı. Dört ajan okundu ve gizli karakter, HTML yorumu, base64 ve dış komut için tarandı. Gizli talimat çıkmadı.
- Üçü `.claude/agents/` altına alındı: `reality-checker`, `accessibility-auditor`, `ui-finish-gate`. Asıl metin değişmedi. Frontmatter'da `name` kısa ada çevrildi, `tools: Read, Grep, Glob, Bash` eklendi (Edit ve Write yok), uizze.com `services` satırı çıkarıldı. Her birinin başına "Bu projede" bölümü kondu: CLAUDE.md önceliği, hedef kitle, dosya değiştirmez, npx/localhost/Playwright yerine `file://`, başsız Chrome ve `tools/` testleri, kaynak ve lisans.
- Projeye özel üç yeni ajan yazıldı: `ogrenci-5-sinif` (10 yaş, rapor), `bt-ogretmeni` (80 dk, Pardus laboratuvarı, tahta, kâğıt, çalışma kâğıdı), `kazanim-denetcisi` (`program.js` ile bileşen izleme, program dışı içerik, yaş uyumu; sadece okuma araçları).
- CLAUDE.md'ye "Alt ajanlar" bölümü: hangi ajan ne zaman, sadece istenince çalıştırılır, rapor veren ajanlar kod değiştirmez.
- `node tools/dogrula.js`: 0 hata, 0 uyarı.

**Kararlar**
- Persona Walkthrough Specialist alınmadı (kullanıcı kararı): satış dönüşümü (LIFT, Cialdini, kıtlık/aciliyet) odaklı, çocuk gözü işini `ogrenci-5-sinif` yapıyor.
- Ajanlar sadece kullanıcı isteyince çalışır (token tasarrufu).

**Yarım kalan işler**
- [ ] Ajanlar henüz gerçek bir derste denenmedi.

## 2026-11-08 · Kadem Kalender + Claude Code (Opus 5.5)

**Ne yapıldı**
- GitHub'dan güncelleme alındı: efee7946-cmd'nin 44 commit'i (`ab39f28` … `214347b`, 2026-11-06 ve 2026-11-07), `git pull --no-rebase` ile çakışmasız ileri sarıldı. 29 dosya, +2461 / −457 satır.
- Gelenler: site review düzeltmeleri ve SVG ikonlar (`assets/ikonlar.js`), tasarım sistemi kataloğu (`tasarim-sistemi.html`), yazım rehberi (`YAZIM-REHBERI.md`), sentetik kullanılabilirlik testi (`tools/ux-test/`), hafta şeridi, dönemler ve özel haftalar (`content/plan.js`), telefon ve okul monitörü düzeni, maskot (`assets/maskot.webp`, `assets/maskot-64.png`), yazı/boşluk/köşe tokenları, emojisiz arayüz, oyunda sürükle-bırak, "Sınıf ayarları" adı, aramada eş anlamlılar. CLAUDE.md'ye 7. kural (arayüz katalogdan yapılır).
- Değişen dosyalar: `assets/app.js`, `assets/style.css`, `assets/sim-ui.js`, `content/plan.js`, 8 ders dosyası ve `_SABLON.js`, `index.html`, `tools/dogrula.js`, README, CLAUDE.md, ICERIK-REHBERI, TASARIM-SISTEMI, NOTLAR, `.gitignore`; yeniler yukarıda.
- `node tools/dogrula.js`: 0 hata, 0 uyarı. `node --test tools/*.test.js`: 33/33.
- `cef98e3` Öğrenciye "Sınav çalışma soruları" sayfası (`#sinav`, öğrenci menüsünde). Sınıfın hazır derslerindeki mini test soruları dönemlere göre (2. dönem `BD.calendar.term2` haftasından başlar), her ders bir `details.unit` kutusunda. İki deneme, ipucu ve sonuç dersteki testle aynı: test kodu `quizHtml()` / `bindQuiz(root, sorular, anahtar, onState)` olarak ortaklaştı, ders sayfası da bunu kullanıyor (`#quiz`, `#score`, `#quizAgain` kimlikleri kalktı, yerine `.quiz`, `.score`, `.quiz-again`). Çözümler `bd:sinav:<id>`, dersteki testten ayrı; `clearProgress` bunu da siler. Katalog (Üst bant, Test sorusu, Hafta listesi), README, CLAUDE.md ve YAZIM-REHBERI sözlüğü güncel.
- Başsız Chrome'da denendi: öğrenci 1366 ve 375 px (yatay taşma yok), yanlış şıkta ipucu, sonuç cümlesi, ders sayfasındaki test etkilenmiyor, "Testi yeniden çöz" odağı. Konsol ve katalog hatasız. Testler 33/33, dogrula 0.

**Kararlar**
- Sayfa her zaman açık, takvimde sınav haftası tanımlanmadı (kullanıcı kararı). MEB'in Bilişim için sabit sınav haftası olup olmadığı doğrulanmadı.
- Sorular yeni yazılmadı, derslerin `quiz` alanından geliyor. Ayrı soru havuzu ancak öğretmen onayıyla eklenir.
- Bağlantı yalnızca öğrenci menüsünde (`.s-only`): öğretmen bandına eklenince 1024 px'te iki satıra çıkıyordu (73 → 133 px). Öğretmen sayfayı adresle (`#sinav`) açabilir.

- Sınav çalışma sorularına "Hatırla" bilgi kartları ve PDF: her dersin kutusunda soruların üstünde dersin 5 defter maddesi (`notebook`) başlıksız Bilgi kartı olarak (yeni içerik yazılmadı). "Bütün dersleri PDF olarak kaydet" ve her derste "Bu dersi PDF olarak kaydet" düğmesi tarayıcının yazdırma penceresini açar (kütüphane yok, internetsiz). Kâğıt (`#examSheet`, `html.print-exam` iken basılır): kartlar madde listesi, vurgular kalın, sorular, en altta "Cevaplar". Her ders ayrı sayfada; 5. sınıfta bütün dersler 7 sayfa. Chrome'da PDF üretilip okundu, 375 px taşma yok, konsol temiz.

**Yarım kalan işler**
- [x] Sınav çalışma soruları için yazdırılabilir kâğıt (PDF düğmesi).
- [ ] PDF düğmesi Firefox'ta ve gerçek Pardus'ta denenmedi.
- [ ] Açılır kutunun başlığında dersin soruları bitince ✓ görünmüyor.
- [ ] Ders başına 4-5 soru var; sınav çalışması için az kalabilir. Daha fazla soru istenirse önce öğretmen onayı.

---

## 2026-11-07 · efee7946-cmd + Claude Code (Opus 5.5)

**Ne yapıldı**
- Öğrencinin bölüm seçme sayfasına (ders girişi) outsider-design-review (1880×900, 1366×657, 375×740). Kontrast ve dokunma alanında sorun yok. Bulgular: okul monitöründe altta 312 px (%35) boşluk, biten kart bitmeyenden ayırt edilmiyor, "Başla" düğmesi sıradaki kartın hizasında değil, telefonda Başla düğmesi ekranın 345 px altında.
- Bölüm kartları: geniş monitörde kart (230 px), ikon karesi (64 px) ve Başla düğmesi (60 px) `--k` ile büyür; alt boşluk 312 → 225 px. Biten kart beyaz zeminli, kenarı, ikon karesi ve etiketi bölüm renginde (`--c`); yazı kontrastı en az 5,36:1.
- Telefon (560 px ve altı): üst çubuk iki satır (logo ve arama, altında kaydırılan menü), ders sekmeleri tek satır kaydırılır, bölüm başlığı sarar, defter başlığı uzarsa alta iner, sınıf kartındaki ✓ küçüldü, hafta şeridi ve kazanım tablosu 375 px'e sığar, bölüm kartları 140 px (Başla 1145 → 875 px). 375 px'te ana sayfa, ders girişi, defter, kazanımlar ve öğretmen ders sayfası yatay kaymadan denendi; 1366 px değişmedi.
- Katalogdaki "Ekran" notunda kaçırılmamış kesme işareti (`px'ten`, a244162) katalog betiğini kırıyordu, düzeltildi.
- Testler 33/33, dogrula 0 hata, konsol temiz.
- Kalan bulgular: "Başla" düğmesi ders bandına, ilerlemenin yanına taşındı (`.band-cta`, beyaz `.btn.on-color`, yalnız Bölümler açıkken; telefonda bandın altında tam genişlik, 315. pikselde, ilk ekranda). Okul monitöründe kartlar 3×2 (260 px), alt boşluk kalmadı. Kartın ekran okuyucu adı "Sunum, 11 slayt, sıradaki"; numara `aria-hidden`. Bant başlığı kalan yeri alır, dar ekranda kendi satırında. Testler 33/33, dogrula 0, sentetik G1/G3 yeni sürüm OK.

- Bölüm sayfasına Gestalt değerlendirmesi ve düzeltmeleri: Başla düğmesinde sıradaki bölümün renkli ikon karesi (`.cta-sq`, kartla bağ); kartların üstünde görünür "Bölümler" başlığı (bant ile kartlar iki grup; her temanın bant rengi bir bölüm rengine yakın olduğu için renk değiştirilmedi); kart numarası 1.1rem ve tam opak (en az 5,29:1); monitörde ders adı 1.7rem ve ilerleme çubuğu 140 px, ad tek satır, sayfa ekrana sığar (901/900); dizüstünde kart 260 px, alt boşluk 167 → 104 px. Testler 33/33, dogrula 0.

- Siteye bütüncül outsider-design-review: eksik his görsel kimlik yokluğu ve ana sayfada ilerleme izi olmamasından geliyor.
- Görsel kimlik: kullanıcının uygulama logosu (mavi defter karakteri) maskot oldu. Beyaz arka plan saydam yapıldı, `assets/maskot.webp` (420 px, 34 KB) ve sekme simgesi `assets/maskot-64.png`. Logoda 46 px, hafta kartının sağında 150 px (760 px ve altında gizli), ders bitti mesajında ve boş durumlarda 110 px. Katalogda Maskot bileşeni. Testler 33/33, dogrula 0.

- Ana sayfa başlığı: öğrencide "Merhaba! Sınıfını seç" yerine "Merhaba!" (1.5rem, eskiden 2.2rem) ve sınıf kartlarının üstünde "Sınıfın" etiketi. Sayfanın en büyük yazısı artık hafta kartındaki ders adı (1.9rem). Öğretmen başlığı da 1.5rem. Sentetik G1/G3 OK, dogrula 0.
- Sınıf seçici küçülür (Gestalt 1): sınıf bir kez seçilince (`S.gradeSet`, `BD.defaults`'ta false) kartlar 52 px'e iner ve başlıkla aynı satırda sağa geçer ("Sınıfın" etiketiyle); telefonda başlığın altında. İlk açılışta büyük kartlar. 1366×768'de şerit 689 → 534 px, telefonda ana sayfa tek ekrana sığar. İki rol, 5/6 geçişi ve odak denendi. Testler 33/33, G1/G3 OK.
- Kullanıcı küçük seçiciden sonra altın boş kaldığını söyledi: öğrencide açılan yeri Bu hafta kartı alıyor (761 px ve üstü: 310 px, ders adı 2.5rem, maskot 250 px, büyük Başla). 1366×768'de sayfa 648 px'te biter, 1880×900'de ekrana tam oturur.
- Marka kimliği tamamlama: maskot ders sonlarında 64 px (`.end-msg`, `endMsg()`): etkinlik bitti, test sonucu, oyun "Hepsi doğru!", bulmaca tamam, sanal masaüstü "Tebrikler!". Maskotun açık mavisi token oldu (`--accent-light: #5BC2F7`, görselden ölçüldü) ve "Sıradaki" etiketinde kullanıldı (koyu yazıyla 7,8:1). İlerleme çubuğunda kullanılmadı: tema bantlarının üstünde 2,7–3,9:1, beyaz dolgu daha net. Katalogda Maskot "Bitiş mesajı" çeşidi, Geri bildirim "Bitti" çeşidi ve Renkler güncel.
- Üst bant beyaz oldu (`--surface-default`, altta ince çizgi ve `--shadow-sm`); gri sayfa zemininden ayrılır. Açık mavi (`#E3F4FD`, altta `--accent-light` çizgi) denendi, kullanıcı beğenmedi; lacivertte maskot zeminde kayboldu. Rol ve A+ bej zeminde kaldı.
- Yeni skill'ler: `cognitive-walkthrough` projeye göre yeniden yazıldı (dört soru, persona, adım tablosu); mastepanoski/claude-skills deposundan `ui-design-review`, `wcag-accessibility-audit`, `don-norman-principles-audit`, `information-architecture-audit`, `ux-audit-rethink` okunup kuruldu. Walkthrough (öğrenci, bu haftanın testi): görev 4 adımda tamamlanıyor; bulgular "Testi yeniden çöz" test bitmeden çıkıyor, Sunum'a çeken "Sıradaki", sonuç cümlesi "bitti" demiyor.
- UI tasarım incelemesi (ui-design-review, 69/100) ve altı önerinin hepsi:
  1. Yazı ölçeği: `--fs-xs` … `--fs-4xl` (8 basamak); CSS'teki ~50 farklı rem boyutu bu basamaklara bağlandı. Kalınlık 400/700/900 (600 ve 800 kalktı). Slayt, sanal masaüstü, yazdırma, bulmaca hücresi ve ikon kareleri kendi ölçüsünde.
  2. Bölüm içi: öğrencide bölüm başlığı bölüm renginde dolu şerit (`section.block[data-sec]`, `--c`; defterde koyu yazı). Kullanıcı ince çizgi ile dolu şerit arasından dolu şeridi seçti. Test sorusu `--fs-lg`, şıklar beyaz, 2 px `--border-strong`, 400 kalınlık. Şerit yükselttiği için sunum `100vh - 24rem`'e göre boyutlanır, 1366×768'de düğmeler ekranda (765/768).
  3. Boşluk: margin, padding ve gap'teki ham px değerleri `--space-*` tokenlarına (yaklaşık 45 yer); ortalama için kullanılan eksi değerler px kaldı.
  4. Emoji kaldırıldı (kullanıcı onayı): "✓ Doğru!", bitişte kutlamayı maskot ve konfeti taşır; YAZIM-REHBERI güncellendi. İkonlar zaten 2,2 çizgi ve yuvarlak uç, değişmedi.
  5. Köşe: `--radius-lg` (14 px) kalktı, yerine `--radius-md` (12); içerikteki 6 px köşeler `--radius-sm`.
  6. Ders girişinde kartların altında dersin `hook` sorusu "Düşün" kutusunda (var olan Bilgi kutusu bileşeni, `--fs-lg`). 1366×768'de alt boşluk 252 → yaklaşık 90 px. Okul monitöründe kartlar yeniden tek sıra (312 px), sayfa ekrana sığar.
  Telefon (375) ve monitör (1880×900) denendi, yatay taşma yok.
- Don Norman ilkeleri denetimi (don-norman-principles-audit, 7,5/10; öğrenci testi, oyun, sanal masaüstü ve öğretmen araması 1366×768'de denendi). Dokuz bulgudan kullanıcının seçtiği dördü yapıldı:
  - Sınıflandırma oyununa sürükle-bırak (pointer olayları, fare ve dokunma; 6 px altı kayma tıklama sayılır). Dokunarak taşıma kaldı. Kart alanı da hedef: kart sürükleyerek ya da dokunarak geri konabilir (kullanıcı seçimi). Yönerge: "Kartı doğru kutuya sürükle ya da önce karta, sonra kutuya dokun."
  - Kart taşınınca eski "Kontrol et" mesajı silinir.
  - Testte klavyeyle seçilen şık kilitlenince odak aynı sorunun açık şıkkına, sonra sıradaki soruya, test bitince sonuç kutusuna geçer (fareyle seçimde odak değişmez).
  - Sonuç cümlesi "Testi bitirdin! 4 sorudan 2'si ilk denemede doğru."; sıfır doğruda "Testi bitirdin! Doğru cevapları gördün. Bir daha çözmek ister misin?" (kullanıcı seçimi). Hepsi doğru cümlesi değişmedi.
  Katalog (Sınıflandırma kartı, Test sorusu) ve YAZIM-REHBERI güncel. Testler 33/33, dogrula 0.
- Bilgi mimarisi denetimi (information-architecture-audit, 72/100: düzen 4, gezinme 4, etiketler 3, arama 3). Sekiz bulgudan kullanıcının seçtiği dördü yapıldı:
  - "Etkinlik" kelimesi ders bölümüne ayrıldı: Code Week ve dönem sonu haftası artık "Özel hafta" (çipte "özel", listede ve aramada "Özel hafta"; kullanıcı seçimi). Haftanın kendi adı değişmedi.
  - "Öğretmen masası" → "Sınıf ayarları" (kullanıcı seçimi). Adres `#ogretmen` aynı kaldı; menü, sayfa başlığı, ders içi yönergeler, katalog, README ve rehberler güncel.
  - Arama: eş anlamlılar (`SYN`: kodlama → programlama/algoritma, zip/rar → sıkıştır, word/writer → kelime işlemci, powerpoint/impress/slayt → sunu, şifre ↔ parola, virüs → zararlı, photoshop/gimp → görsel düzenleme, scratch → blok). Sonuç yoksa "\"zip\" için sonuç yok. Ders adı ya da hafta numarası yazın." 8'den fazla sonuçta altta "İlk 8 sonuç. Daha fazlası için aramayı daraltın.", ekran okuyucu toplam sayıyı duyar.
  - Tema ve sınıf başlıklarındaki numara kutusu `aria-hidden`; tema başlığında gizli "Tema 1: " (önceden "1Bilişim…", "55. sınıf" okunuyordu).
  Testler 33/33, dogrula 0.

**Kararlar**
- Bölüm içi renk: dolu şerit (kullanıcı seçimi). Arayüzde emoji yok (kullanıcı seçimi). Ders girişi boşluğu "Düşün" sorusuyla doldu (kullanıcı seçimi).
- Görsel kimlik için maskot yönü seçildi (desen ve konu çizimi yerine).
- Maskot ders içinde yalnızca sonda çıkar (bitiş ve sonuç mesajları); çalışırken görünmez. Selam balonu ve maskot adı şimdilik yok (kullanıcı kararı).
- Maskotun tek pozu var; sevinen, düşünen gibi pozlar raster görselden üretilemez, çizerden gelirse eklenir.
- Ana sayfada ilerleme izi yapılmayacak (kullanıcı: öğrenciler geriye bakmak isteyebilir, öğretmenler plandan geride olabilir).
- Başla düğmesi kaldırılmadı, banda taşındı (kullanıcı "tüm bulguları çöz" dedi, yer kararı Claude'un).

**Yarım kalan işler**
- [x] Dizüstünde kartların altındaki boşluk: "Düşün" kutusuyla doldu.
- [ ] Walkthrough bulgusu: "Testi yeniden çöz" yalnızca test bitince ya da onayla. ("Testi bitirdin!" yapıldı.)
- [ ] Bilgi mimarisi bulguları (yapılmadı): kâğıt başlıkları sekme adlarıyla aynı değil ("Kendimi değerlendiriyorum" / Mini test, "Defterime yazıyorum" / Deftere yaz); `#dersler` sayfasına hiçbir yerden bağlantı yok (kaldırılsın mı, bağlansın mı?); öğretmen ders sayfasında önceki/sonraki hafta yok; "Yazdırılacak kâğıt ve cevap anahtarı" → "Çalışma kâğıdı".
- [ ] Norman bulguları (yapılmadı): öğretmende "Ders planı" 1 numara olduğu için bölüm numaraları öğrenciyle kayıyor; sanal masaüstünde yeni klasörde simgeler yer değiştiriyor; ders başlığındaki "‹" ile "‹ Bölümler" farklı yere gidiyor; öğrencide "Öğretmen" düğmesindeki kilit simgesi; ilk açılışta sınıf seçilmeden 5 işaretli.
- [ ] Mavi temada (Tema 3) maskot zemine yakın; istenirse beyaz hale.
- [ ] Pencere daraltılıp genişletilince hafta şeridi 5 haftada kalıyor (yenileyince düzelir).
- [x] Gestalt 1 (sınıf seçimi seçildikten sonra küçülsün) ve 4 (hafta kartının boş sağ tarafı): yapıldı.

---

## 2026-11-06 · efee7946-cmd + Claude Code (Opus 5.5)

**Ne yapıldı**
- GitHub'dan güncelleme alındı: Kadem Kalender'in 27 commit'i (`3c44016` … `995abb4`, 2026-11-03 ile 2026-11-06 arası), çakışma olmadan ileri sarıldı. 55 dosya, +3650 / −109 satır.
- Gelenler: oturum başı hook'u (`3c44016`), üç tasarım seçeneği mockup'ı (`c01470d`), okul takvimi (`2382ff7`), öğrenci ve öğretmen görünümünde renkli kart tasarımı (`59f6793`, `b8388bc`), sanal masaüstü ve testleri (`6dc3954` … `54fba73`), Oyun bölümü (`fa9221a`), emoji taraması (`5892da3`), 5. sınıf 1-6. hafta dersleri (`ad519b3`, `d953bd7`, `06ccb1f`).
- Testler: `node tools/dogrula.js` 0 hata, 0 uyarı. `file://` açılışı CDP ile denendi, konsol hatası yok. `node --test tools/*.test.js` ilk çalıştırmada 32/33 ("dersin görevleri değişince eski kayıt baştan başlar" testi tüm testlerle birlikte çalışırken düştü). Tek başına geçti, ikinci tam çalıştırmada 33/33.
- Siteye /outsider-design-review yapıldı (1366×768, 1024×768): 1 yüksek, 6 orta, 3 düşük bulgu. En büyük sorun 768 px yükseklikte önemli düğmelerin ekran dışında kalmasıydı.
- `38e90c7` Review düzeltmelerinin hepsi: bölüm kartları geniş ekranda tek sıra (Başla 790 → 536 px), sanal masaüstü görev çubuğu ekranda (962 → 726 px), öğretmen slaytı 597 → 853 px ve çubuğu tek satır, öğretmende bölüm başlığı yerine tek satır açıklama, hazır olmayan hafta kartında "Son hazır ders" düğmesi, bölüm numarası kontrastı 2,88 → en az 4,26:1, öğretmen sınıf kartları 104 → 64 px, öğretmen üst bandı 1024 px'te tek satır. İkonlar `assets/ikonlar.js`'e taşındı; ortam, yazdır ve tekrar düğmeleri emoji değil SVG. `--surface-setting` token'ı eklendi. Testler 33/33, `file://` konsolu temiz.
- `0c27acc` Tasarım sistemi kataloğu `tasarim-sistemi.html` (Senin UI örnek alındı): Renkler (canlı değer ve kontrast), Yazı, Ölçüler, İkonlar ve 6 grupta 32 bileşen. Her bileşende Önizleme / Çeşitler / Kod sekmesi, Özellikler paneli, kullanım kuralları; üstte Öğretmen/Öğrenci görünümü. Bileşenler sitenin `style.css`'iyle ve 5-1-6 dersinin verisiyle çizilir. CLAUDE.md'ye 7. kural, README ve TASARIM-SISTEMI.md'ye bağlantı. `file://` altında 36 sayfa konsol hatasız, 375 px'te taşma yok, testler 33/33, dogrula 0.
- `5b924ee` Yazım rehberi `YAZIM-REHBERI.md` (ses tonu ve arayüz metni, Senin UI ses tonu rehberi örnek alındı) ve katalogda "Ses ve yazım" sayfası. Kararlar kullanıcıya örnekli sorularla soruldu. CLAUDE.md, README, ICERIK-REHBERI ve TASARIM-SISTEMI rehbere bağlandı.
- `a8f081d` Yazım rehberi siteye uygulandı: düğmelerde ok yok, sayfa adları cümle düzeninde, öğrenciye görev dili, kutlama dışında emoji yok, "tıkla", öğretmene ayrı bölüm açıklamaları. Mini testte iki deneme: ilk yanlışta ipucu (`hint`), ikincide neden (`why`) ve doğru cevap; sonuç ilk denemedeki doğruları sayar. 8 dersteki 37 soruya `hint`/`why` yazıldı, `dogrula.js` eksikte uyarır, eski test kayıtları okunur. Testler 33/33, dogrula 0, `file://` konsolu temiz.
- `99da9d9` Sentetik kullanılabilirlik testi `tools/ux-test/` (paketsiz: başsız Chrome + Node). Betiklenmiş persona 4 görevi 768 px düzeltmeleri öncesinde (`995abb4`) ve sonrasında yaptı, 1366×657, tarih 8. haftaya sabit. 8/8 koşu başarılı. Tıklama eşit (14 ve 14); eski sürümde 4 kaydırma adımı ve 1 dolayım vardı, yenide yok (Sunum'da "Sonraki" düğmesi ve sanal masaüstündeki boş yer artık ekranda). "Son hazır ders" düğmesi bu testte tıklama kazandırmadı, çünkü hazır ders bir hafta gerideydi. Rapor `tools/ux-test/results/report.html`, git dışı.
- Öğrencinin 3. hafta görevi için sentetik replay (3 persona, tahmin) ve benchmark (Code.org, Khan Academy, takvim uygulamaları). HMW: "Öğretmenin tahtada söylediği hafta numarasıyla dersi arayan öğrencinin, o haftanın dersini haftaları tek tek gezmeden açma ihtiyacını, site öğrenciyi her zaman takvimin haftasında karşılıyor, sınıf ise çoğu zaman başka bir haftayı işliyor gerçeğine rağmen nasıl karşılayabiliriz?" İçgörünün ikinci yarısı varsayım, görüşmeyle doğrulanmadı.
- Code.org tarzı hafta listesi (tema başlığı + bölüm baloncukları) denendi, kullanıcı beğenmedi, geri alındı (commit yok).
- `cb0aafc` Ana sayfada hafta okları yerine 11 haftalık hafta şeridi: ‹ › kaydırmadan sayfa geçer, açılışta takvim haftası seçili ve "takvim" yazar, kart başlığı "Takvime göre bu hafta". 8'den 3. haftanın dersine 6 tık yerine 2 tık. Yan kartlar kaldırıldı (öğrenci ve öğretmen). Katalogda Hafta okları ve Yan kart yerine Hafta şeridi. Testler 33/33, dogrula 0, `file://` sentetik koşular hatasız.
- `2530f00` Takvime 2. dönem başlangıcı (`term2`, 19. hafta); hafta şeridi dönem sınırını geçmez, üstünde "1. dönem"/"2. dönem" yazar. İki sınıfta 5. hafta Code Week, 18. hafta dönem sonu etkinlik haftası (`event: true`, tema/kazanım/ders yok, `note` gösterilir); sonraki haftalar kaydı, plan 36 hafta. Hazır 5. sınıf dersleri 6, 7, 8. haftaya geçti. Şeritte "etkinlik", kartta koyu zemin; dogrula etkinlik haftasını denetler. Sentetik test tarihi 13 Kasım (9. hafta). Testler 33/33, dogrula 0.
- Dönem geçişi belli olsun diye şeritte dönemin ucundaki ‹ › mavi dolu ve öbür dönemin adını taşır ("2. dönem", "1. dönem"); şeridin üstündeki dönem adı büyüdü ve koyulaştı. Katalogda "1. dönemin son sayfası" çeşidi.
- Ana sayfaya outsider-design-review (öğrenci ve öğretmen, 1280 ve 375 px). Kontrast, dokunma alanı ve erişilebilir adlarda sorun yok. Bulgular düzeltildi: aramada etkinlik haftası etiketi, kelime kelime arama ve not araması, öğretmen listesinde etkinlik haftaları, şeritte seçilen haftanın temasının açılması, geçersiz hafta adresinde takvim haftası, şerit altı boşluk, 560 px ve altında 5 haftalık şerit. Testler 33/33, dogrula 0, sentetik G1/G3 OK.
- Öğrenci ana sayfasına Gestalt değerlendirmesi. Seçili durum tek renk dilinde: sınıf kartı iki sınıfta da seçiliyken dolu mavi (hafta şeridi gibi), sınıfın rengi yalnızca seçili olmayan kartın numarasında. Kalan öneriler: tamamlanmış sınıf seçimini küçültmek (katalogda bileşen gerekir), etkinlik haftası ve ‹ › düğmelerini ayrıştırmak, hafta kartının yarı boş sağ tarafı.
- Hafta şeridi: takvim haftası kesikli mavi çerçeveli, seçili haftanın üstünde karta bakan mavi üçgen (kutu ile kart bağı), ‹ › çerçevesiz. Etkinlik haftaları eski görünümünde (kullanıcı kararı).
- Okul monitörü: 1500 px'ten geniş ve 880 px'ten yüksek ekranda içerik 1440 px, yazı 22 px, boşluklar ve px bileşen ölçüleri `--k` ile %30 büyük. Dizüstü (1366×768) ve 1280×1024 değişmez. Sunum slaytı monitörde 861 px (dizüstünde 528 px); üst kısım büyüdüğü için ölçeksiz hâlden küçük.
- Sayfa altındaki alt bilgi (YTÜ BÖTE, MEB kaynağı) kaldırıldı (kullanıcı isteği).

**Kararlar**
- 2. dönem 19. haftada başlar; 5. hafta Code Week, 18. hafta dönem sonu etkinlik haftası, iki sınıfta da (kullanıcı kararı). Plandaki ders başlıkları ve kazanım dağılımı yine örnek.
- Oturum başında GitHub'daki yeni commit'ler çekilir (CLAUDE.md "Oturum başı").
- Önce site düzeltilir, sonra tasarım sistemi kataloğu (`tasarim-sistemi.html`, repoda, sitenin `style.css`'ini kullanan, açık tema) yazılır ve "yeni arayüz katalogdan yapılır" kuralı CLAUDE.md'ye eklenir.
- Ekran ölçüsü olarak 1366×768 esas alındı; okul bilgisayarlarının çözünürlüğü doğrulanmadı.
- Öğretmen Sunum sekmesini açınca sayfa sekmeleri üste getirecek kadar kayar; slaytın büyümesi buna bağlı.
- Katalog ayarları (sekme, zemin, görünüm) `bdds:` önekiyle saklanır, sitenin `bd:` kayıtlarına karışmaz.
- Sitede bir bileşenin işaretlemesi değişirse katalog aynı commit'te güncellenir (CLAUDE.md kural 7).
- Ses tonu: öğrenciye oyun arkadaşı (görev dili; puan, seviye, rozet yok), öğretmene yardımcı asistan (ne ve neden, en fazla iki cümle). Site "biz" demez.
- Ünlem öğrenci kutlamasında ve göreve çağıran tek cümlede; emoji yalnızca öğrenci kutlamasında. Öğretmen metninde ikisi de yok.
- Yanlış cevapta ilk seferde ipucu ve bir hak daha, ikincide doğru cevap ve neden.
- Başlık ve sayfa adları cümle düzeninde; düğme fiil ve okusuz; ekranla ilgili fiil "tıkla".
- Ders, tema ve kazanım adları gibi resmî adlar cümle düzenine çevrilmez, MEB'deki gibi kalır (kullanıcı kararı).
- Yazı tipi Mulish kalır (Atkinson Hyperlegible ve Lexend ile karşılaştırıldı); dosya adı ve kod eş aralıklı yazılır.
- Site sınıfın hangi haftada olduğunu bilmez (internet ve ortak kayıt yok); şerit takvim haftasını "takvim" diye işaretler, "bu hafta" demez. Asıl kaynak öğretmenin söylediği hafta.
- Ana sayfada yan kart yok; şerit "Bu haftaya dön" ve "Bütün dersler"in işini görüyor (kullanıcı kararı).
- Sentetik test sonuçları kullanıcı araştırması diye sunulmaz; aracın çıktıları (`results/`) git'e girmez, `package.json` eklenmez.
- Geri bildirim ve etkinlik etiketlerindeki emoji (🎉 👏 🌟 🎯 📋 🌐 📇) süs olarak kaldı; yalnızca ikon görevindekiler SVG oldu.

**Yarım kalan işler**
- [ ] Katalog `app.js`'teki işaretlemenin elle kopyası; ikisi otomatik karşılaştırılmıyor.
- [ ] Kadem kataloğu ve 7. kuralı görmedi.
- [ ] 37 test sorusunun ipucu ve neden metinleri Claude'un yazdığı ilk taslak; ekipte biri içerik olarak gözden geçirmeli.
- [ ] Kadem yazım rehberini ve test değişikliğini görmedi.
- [ ] Kadem bölüm kartı dizilişi ve öğretmen bölüm başlığı değişikliklerini görmedi.
- [ ] Öğretmen ana sayfasında "Kaldığınız yer" kartı da kalktı; öğretmen isterse geri eklenebilir.
- [ ] `#dersler` (Bütün dersler) sayfasına ana sayfadan bağlantı kalmadı; sayfa kaldırılmalı mı karar verilmeli.
- [ ] Sentetik testin eski versiyonu (995abb4) yeni hafta numaralarıyla koşmuyor (ders orada 7. haftada); karşılaştırma tarihî.
- [ ] "Öğretmen takvimden ne sıklıkla sapıyor" ve "haftayı öğrenciye nasıl söylüyor" soruları bir öğretmene sorulmalı.
- [ ] İnceleme soruları: öğrencide arama ve A+ gizli (büyük yazıya ihtiyacı olan öğrenci?), "Öğretmen" düğmesindeki kilit ikonu, hazır olmayan haftanın kartı tam tema renginde.
- [ ] Pardus ayarında sanal masaüstünün sağ tık menüsü "Yeni › Klasör" gösteriyor; ders yönergesi Pardus için "Klasör Oluştur…" diyor. Hangisinin doğru olduğuna bakılmalı.
- [ ] Sentetik test yalnızca bir haftalık boşlukla denendi; hazır derse uzak bir haftada (ör. 12. hafta) "Son hazır ders" düğmesi ölçülmedi.
- [ ] `tools/sim-tarayici.test.js` içindeki "eski kayıt baştan başlar" testi tüm testlerle birlikte koşunca ara sıra düşüyor. Süre sınırına ya da bekleme süresine bakılmalı.

---

## 2026-11-06 · Kadem Kalender + Claude Code (Opus 5.5)

**Ne yapıldı**
- GitHub kontrol edildi: gelen ya da giden commit yok.
- `5892da3` Emoji taraması. Eski Windows ve Pardus'ta kutu görünebilecek yeni emojiler (U+1F900 sonrası) değiştirildi: 🧩 🧠 → ⚙️, 🥽 → 👓, 🤖 → ☁️, 🧰 → 📋. Tam ekran düğmesindeki ⛶ kaldırıldı. `dogrula.js` yeni emojide uyarıyor, kural ICERIK-REHBERI.md §3'te.
- `ad519b3` 5-1-1 Bilişim Teknolojilerini Tanıyalım (BTY.5.1.1, a-b-c). 11 slayt, 7 bilgi kartı. Etkinlikler: lab'da dün-bugün sunusu, tahtada kavram kavanozu, kâğıtta zaman tüneli afişi. Ayrıca "Teknoloji hangi alanda?" oyunu, 5 soru, 8 kelimelik bulmaca ve dereceli puanlama anahtarı var. Etkinlikler programdaki öğrenme-öğretme uygulamalarından alındı.
- `ad519b3` Yeni slayt alanı `reveal` ("Tahmin et" slaytı): önce soru görünür, "Cevabı göster" düğmesi cevabı açar. Şablona ve rehbere eklendi.
- `d953bd7` 5-1-2 Bilişim Teknolojilerinin Etkileri ve Dijital Sağlık (BTY.5.1.2, a-b-c). Programdan: olumlu-olumsuz tartışması, hatalı kullanımı bulma (tahtada canlandırma), ergonomi, cihaza göre güvenlik önlemleri, dijital sağlığın üç boyutu, öz değerlendirme formu. Ekran süresi günlüğü isteğe bağlı ve kişisel (ICERIK-REHBERI.md §6). Aynı tarayıcı kontrolleri yapıldı, çalışma kâğıdı 4 sayfa.
- `06ccb1f` 5-1-3 Dijital Vatandaşlık, 5-1-4 Yapay Zekâ ile Tanışalım (beş süreç bileşeni a-b-c-ç-d), 6. hafta 5-1-5-isletim-sistemi-sorunlar (BTY.5.1.5'in ikinci dersi). 5-1-5'e bankamatik ve bit-bayt Tahmin et slaytları eklendi. Etkinlikler programdaki öğrenme-öğretme uygulamalarından alındı. İnternet gerektirenler (ad-soyad araması, yapay zekâ araçları) yalnızca `online` alanında ve öğretmen notunda.
- 5. sınıf 1-7. haftaların hepsinin dersi var.
- Başsız Chrome'da denendi: üç ortam, cevap düğmesi (fare ve ok tuşu), 11 slaytın ekran görüntüsü, kazanım haritası, yazdırma (4 sayfa). Konsolda hata yok. `node --test tools/*.test.js` 33/33.

**Kararlar**
- Dört kutulu (`cols`) slaytlarda büyük emoji kullanılmaz, 1366 px'te slayt taşıyor. Emoji başlığın sonuna konur.
- Emoji süs olarak kalır. Görünmezse de metin anlaşılır olmalı.

**Yarım kalan işler**
- [ ] Emojiler ve yeni ders gerçek Pardus ve Windows bilgisayarında denenmedi. Pardus'ta renkli emoji yazı tipi olup olmadığı bilinmiyor.
- [ ] 5-1-1, 5-1-2, 5-1-3, 5-1-4 ve 6. hafta dersi ekipten biri tarafından okunup onaylanmadı.
- [ ] 6. hafta laboratuvar adımlarındaki Pardus menü adları (Hakkında, Görev Yöneticisi / Sistem Gözlemcisi) gerçek Pardus'ta denenmedi.
- [ ] Tarayıcı testi bir kez 20 dakikadan uzun takıldı (bilgisayarda başka bir oturumun çok sayıda Chrome'u açıktı). Tek başına yeniden çalıştırınca 2 dakikada 8/8 geçti. Tekrar ederse `tools/sim-tarayici.test.js`'te Chrome açılışına süre sınırı gerekebilir. (ICERIK-REHBERI.md §7).
- [ ] Slayt taşmasını otomatik yakalayan bir kontrol yok. Şimdilik ekran görüntüsüyle bakılıyor.

---

## 2026-11-05 · Kadem Kalender + Claude Code (Opus 5.5)

**Ne yapıldı**
- GitHub kontrol edildi: gelen ya da giden commit yok.
- `6dc3954` Sanal masaüstü mantık katmanı `assets/sim-core.js` ve `tools/sim.test.js`. Dosya sistemi bellekte, işlemler saf fonksiyon, görev kontrolleri bildirimsel (`exists`, `allIn`, `inTrash`, `ui`, `typed`, `answer`, `all`).
- `41d9d50` Arayüz `assets/sim-ui.js`: masaüstü, Dosya Yöneticisi, çöp, zip tablosu, yazı programı, Farklı Kaydet. Fare, dokunma (uzun basış, ⋯ düğmesi) ve klavye (oklar, Enter, F2, Delete, Ctrl+C/X/V/Z, Shift+F10). İpucu iki aşamalı, geri al, baştan başla, özet ekranı. İlerleme `bd:sim:<ders>`.
- `06ae88c` 5-1-6 senaryosu (8 görev), `9eda7db` 5-1-5 senaryosu (6 görev). 6-1-1'e simülasyon eklenmedi.
- `102c965` Ortamlar: lab'da simülasyon ana etkinlik, altında "Şimdi gerçek bilgisayarında dene" düğmesiz. Tahtada tam genişlik. Ders planında kontrol listesi, yazdırmada gözlem tablosu.
- `e6b9926` `dogrula.js` çözümü Windows ve Pardus için oynatır. ICERIK-REHBERI.md ve _SABLON.js'e `sim` kuralları yazıldı.
- `0014aad` /ponytail-review'un 1. ve 2. bulgusu: taşıma görevi dosya silinerek geçilemez, boş dosyada %NaN yok.
- `fa9221a` Sınıflandırma oyunu etkinliğin altından kendi bölümüne taşındı: Etkinlik → Oyun → Mini test (oyunu olan bütün derslerde).
- İki senaryo başsız Chrome'da fare, sadece klavye ve 390 px dokunmayla baştan sona oynatıldı. Her birinde yanlış işlem ve ipucu denendi, konsolda hata yok.

**Kararlar**
- Öğrenci bilgisayarları Windows: öğrenci görünümü Windows varsayar, Linux'ta (Pardus tahta) Pardus. Öğretmen görünümü Öğretmen Masası ayarını kullanır.
- Windows'ta çöpün adı "Geri Dönüşüm Kutusu", Pardus'ta "Çöp Kutusu".
- Klavyeyle yeni klasör: Shift+F10 menüsü. Ctrl+Shift+N tarayıcıya ayrılmış, sayfaya ulaşmıyor.
- Sıkıştırma oranları gerçekçi: .txt çok küçülür, .odt/.docx/resim/ses az. 5-1-6 öğretmen notu buna göre düzeltildi.
- Öğretmen kontrol listesi ekranda işaretlenmez (tek bilgisayarda 30 öğrenci), yazdırılan gözlem tablosu kullanılır.

**Yarım kalan işler**
- [x] Review 3: `54fba73` `tools/sim-tarayici.test.js` (8 test, yaklaşık 2 dk, Chrome yoksa atlanır).
- [x] Review 4 ve 5: `46d192d` görevler değişince eski kayıt baştan başlar. Ad kutusu açıkken basılan düğme ilk basışta çalışır. İkisi de düzeltme geri alınınca kırmızıya dönen testlerle doğrulandı.
- [ ] Gerçek tablette yazarken sanal klavyenin kapanıp kapanmadığı, Firefox 78 ve Pardus tahtada deneme.

---

## 2026-11-03 · Kadem Kalender + Claude Code (Opus 5.5)

**Ne yapıldı**
- GitHub'dan güncelleme alındı: efee7946-cmd'nin 2026-11-01 tarihli 36 commit'i (`7baaacb`..`da9f446`) ileri sarmayla çekildi, çakışma yok. `dogrula.js`: 0 hata, 0 uyarı.
- Oturum başı kontrolü kuruldu: `tools/hooks/oturum-basi.js` (SessionStart hook'u, `.claude/settings.json`). Gelen commit'leri, push edilmemiş commit'leri ve commit edilmemiş değişiklikleri bildiriyor. Sadece fetch yapıyor, pull yapmıyor.
- CLAUDE.md'ye "Oturum başı" bölümü eklendi. README'ye hook izni notu eklendi. `.claude/settings.local.json` `.gitignore`'a eklendi.
- `2382ff7` Okul takvimi: `BD.calendar` (2026-2027 MEB takvimi) ve `assets/hafta.js`. Tatil haftaları sayılmıyor, 1. dönem 18, yıl 37 öğretim haftası. Test: `tools/hafta.test.js` (10 kontrol).
- `b8388bc` Öğretmen görünümü de B tasarımına geçti: açık üst bant, "Bu hafta" kartı, renkli tema kareleri, ders bandı, bölüm renginde sekmeler, kart kart Öğretmen Masası.
- `59f6793` Öğrenci görünümü B tasarımına geçti: sınıf kartları, "Bu hafta" kartı ve hafta okları, `#dersler`, ders bandı ve 5 bölüm kartı. Öğretmen görünümünün yerleşimi aynı.
- `c01470d` Tasarım seçenekleri: `mockups/` altında üç yön (A sade, B renkli kartlar, C uygulama gibi). Her yön için ana sayfa ve ders sayfası, 1366 ve 1920 px ekran görüntüleri var. Mevcut tasarımın değerlendirmesi `mockups/README.md` dosyasında. Siteye dokunulmadı.

**Kararlar**
- Öğretmen derste sık bölüm değiştirdiği için bölüm kartlarını kullanmıyor, renkli sekmelerle her bölüm tek tıkla açılıyor. 1366×768'de öğretmenin slaytı biraz kayıyor (slayt en az 520 px), 1920'de sığıyor.
- Kullanıcı B (renkli kartlar) yönünü seçti. Bu turda yalnızca öğrenci görünümü değişti, öğretmen yerleşimi sonraki iş.
- "Bu hafta" MEB takviminden hesaplanıyor, çünkü öğretmenin ayarı öğrenci bilgisayarına ulaşmıyor. Hoca "x. haftayı açın" diyor: öğrenci ‹ › oklarıyla önceki ve sonraki haftaya tek tıkla geçiyor. Oklarla seçilen hafta bellekte, sayfa yenilenince bu haftaya dönüyor.
- Plandaki hafta adları hâlâ örnek. Hafta numarası takvimden doğru gelse de o haftanın konusu rehber öğretmenin planıyla tutmayabilir.
- Öğrenci derse bölüm kartlarıyla giriyor (her bölüm için bir tık fazla). Alttaki düğme sıradaki bölümü açıyor, bölüm sonundaki "Sonraki bölüm" düğmesi duruyor.
- Sunum'un ✓'i önceki karar gereği saklanmıyor; yenilenince bölüm kartında da "Bitti" gidiyor.
- Betik dal adını sabit yazmıyor, takip edilen uzak dalı (`@{u}`) kullanıyor (dal şu an `master`).
- fetch 15 sn içinde biterse sonuç güncel. İnternet yoksa uyarı verip eski bilgiyi gösteriyor, oturum engellenmiyor.

**Yarım kalan işler**
- [ ] Gelen `program.js` metni MEB programıyla elle karşılaştırılmadı.
- [ ] `BD.calendar` her yıl yeni MEB takvimiyle güncellenmeli. Okul bilgisayarlarının saati yanlışsa takvim haftası yanlış çıkar, hafta şeridi yedek yol.
- [ ] İçerikteki emojiler (etkinlikte 🎯 🧰, ortam seçiminde 💻 🖥️ ✏️, bulmaca ve oyun mesajları) Pardus'ta kutu olarak görünebilir, denenmedi.
- [ ] Yeni tasarım Firefox 78 ve gerçek Pardus makinesinde denenmedi (sadece macOS'ta Chrome 156).

---

## 2026-11-01 · efee7946-cmd + Claude Code (Opus 5.5)

**Ne yapıldı**
- `7baaacb` Ana sayfa hafta numarasıyla ders seçimine çevrildi: sınıf seçimi, 36 haftalık ızgara, seçilen haftanın kartı. Arama kutusu hafta numarasını anlıyor (`7`, `7. hafta`).
- `b1ae8d9` Tasarım sistemi kuruldu: Senin UI omurgası, lacivert ana renk, gömülü Mulish. Kurallar `TASARIM-SISTEMI.md` dosyasında.
- `3c5e41b` Rol ayrımı: site ilk açılışta rol soruyor. Öğrenci sunum ve ekranda doldurulan çalışma kâğıdını görüyor, öğretmen ayrıca ders akışı, ölçme, notlar ve yazdırmayı görüyor.
- `bb52df6` Ders sayfası sekmeli oldu: aynı anda tek bölüm görünüyor, bölüm sonunda "Sonraki bölüm" düğmesi var.
- `c8d46eb` Design review (`/outsider-design-review`, 4 yüksek, 11 orta, 7 düşük bulgu) sonrası yüksek önemli 4 bulgu düzeltildi: "Bu hafta" ayrımı, A+ tüm yazıları büyütüyor, sayfa başlığı ve odak değişiyor, "İçeriğe geç" bağlantısı, geri bildirimde ✓ ve ✕ işaretleri.
- `9cd7b8e` Kalan 18 bulgu ele alındı: test kaydı ve yeniden çözme, sekmede ✓, geri tuşuyla sekme geçmişi, açılır oyun ve destekleme bölümleri, boş haftada en yakın ders, geniş arama, slayt ve bulmacanın küçük ekran düzeni, kâğıtta alt metnin kalkması, ders sıfırlama onayı, role göre metinler.
- `b893861` Destekleme ve zenginleştirme bölümü ders sayfasından kaldırıldı.
- `ce2ca92` Gestalt değerlendirmesinin öncelikli 4 düzeltmesi: hafta ızgarası, üst menü, alt çizgili sekmeler, Rol ve A+ ayrımı.
- `8e8b04d` Ana sayfa hafta listesine çevrildi: öğretmen temalara bölünmüş `7. hafta · Ders adı` satırları, öğrenci 1. ve 2. dönem altında aynı satırlar. Hafta ızgarası ve "Bu hafta" ayarı kalktı, son açılan ders üstte (`bd:last`). `#sinif-N` sınıfı seçip ana sayfayı açıyor.
- `8fb11e8` `content/program.js` iki sınıfın altı temasıyla MEB ünite sayfalarından birebir dolduruldu (5. sınıf 24 çıktı, 79 bileşen; 6. sınıf 25 çıktı, 88 bileşen). 1. temadaki kısaltılmış ifadeler düzeltildi.
- `eaa95f3` Plan iki sınıfta 34 haftaya tamamlandı. "Ders akışı" sekmesi "Ders planı" oldu ve öğretmende ilk sekme. Hafta satırından süreç bileşenleri ve "Derse başlarken" kalktı. `tools/dogrula.js` hafta sayısını ve haftasız çıktıyı da denetliyor.
- `7e7c78d` A+ düğmesi öğrenci görünümünden kalktı.
- `c819166` Öğrenci dönem başlığından hazır ders sayısı kalktı, yalnızca açma oku var. Öğretmen başlığındaki saat, hafta ve hazır ders sayısı duruyor.
- `af9a59c` İkinci design review (2 yüksek, 7 orta, 8 düşük bulgu) sonrası kalan 13 bulgu düzeltildi: aramadan seçilen hafta açılıp ekrana geliyor (`#sinif-5-8`), arama sonucu ekran okuyucuya bildiriliyor, tema başlığında hafta aralığı, öğrenciden kod ve tema kalktı, Kazanım Haritası temalara bölündü (1280 px'te 11.898 px'ten 3.186 px'e).
- `6b46472` İkinci Gestalt taramasının 6 düzeltmesi: hafta satırında kodlar aynı sütunda, öğretmende soluk satır yok, ana sayfanın alt kartları kalktı, haritada hafta kazanımın yanına geçti, tek kod etiketi biçimi, sekme boşlukları (blok arası 24 px).
- `a634751` Çalışma Kâğıtları ayrı sayfa oldu (`#kagitlar`), üst menüye eklendi. Öğretmen Masası'nda yalnızca ayarlar kaldı.
- `b49c18c` Öğrenciye "Bu sayfa açılmadı" uyarısı gösterilmiyor.
- `27ef16e` Üst bant düzeltmeleri: öğretmen arama yazısı "Ders, hafta, kod", marka-arama-menü boşluğu 16 px, menüde "Kazanım Haritası", A+ için ekran okuyucu adı "Yazıyı büyüt".
- Testler: `node tools/dogrula.js` 0 hata, 0 uyarı. `file://` açılışı headless Chrome ile denendi, konsol hatası yok. Tıklamalı akışlar localhost'ta denendi. 375 px genişlikte altı sayfada yatay taşma yok. A+ açıkken 375 ve 882 px'te taşma yok. Sekme geçmişi, test kaydı ve yenileme `file://` altında gerçek Chrome'da (CDP) denendi, konsol hatası yok. 375 px'te üç dersin hiçbir slaytı taşmıyor.

**Kararlar**
- Ana renk lacivert `#1E4FA3`, 6. sınıf kiremit `#B8480A`. Üst başlık lacivert dolu bant.
- Defter hissi kalıyor (çizgili kâğıt, kırmızı kenar), Comic Sans kalktı. Sarı yalnızca vurguda kullanılıyor.
- Mulish `assets/mulish.css` içine data URI olarak gömüldü, çünkü Firefox `file://` altında ayrı font dosyası yüklemiyor. Site yaklaşık 76 KB büyüdü.
- Destekleme ve zenginleştirme şimdilik gereksiz bulundu, ekrandan kalktı. İçerik ders dosyalarındaki `diff` alanında ve `_SABLON.js` içinde duruyor, geri açmak için metin yazmak gerekmez. Renk değişkenleri (`--support`, `--enrich`) de silindi.
- Sınıfta öğretmen sunumu tahtada, öğrenciler kendi bilgisayarında açıyor. Rol seçimi `S.role` ile bilgisayarda saklanıyor. Şifre yok, bu güvenlik değil düzen ayrımı: öğrenci rol düğmesinden öğretmen görünümüne geçebilir.
- Öğrencide ortam hep `lab`, işletim sistemi `navigator.platform` ile seçiliyor, çünkü öğretmenin ayarı öğrencinin bilgisayarına ulaşmıyor.
- Öğretmenin arama yazısı haftayı söylemeli, çünkü öğretmen dersi hafta numarasıyla arıyor. Üst bant yaklaşık 1100 px altında iki satıra iniyor (112 px); okul ekranlarının genişliği doğrulanmadı.
- Öğrenci görünümünde `#kazanimlar`, `#kagitlar`, `#ogretmen` ve `#yazdir-<id>` adresleri uyarı göstermeden ana sayfayı açıyor. Adres çubuğu yazılan adreste kalıyor.
- Test cevapları `bd:quiz:<id>` içinde saklanıyor ve ilerleme silmeye dahil. Sunum sekmesinin ✓'i saklanmıyor, sayfa yenilenince gidiyor, çünkü sunumu öğretmen yönetiyor.
- Sekme değişimi `history.pushState` ile geçmişe yazılıyor, adres değişmiyor. Yenilemede Sunum'a dönme kuralı korundu.
- Slayt düğmeleri uçlarda `disabled` değil `aria-disabled`: odak kaybolmasın, ok tuşları çalışsın.
- 760 px altında üst bant sabit değil. Öğretmende yüksekliği 258 px olarak kaldı, ama sayfayla kayıyor.
- Ders sıfırlama artık onay soruyor (10-31 inceleme bulgusu 2'nin onay kısmı). Düğme yine yalnızca öğretmen görünümünde, şifre yok.
- Üst menüden 5. ve 6. Sınıf kalktı, çünkü ana sayfadaki sınıf seçiciyle aynı görünüp farklı iş yapıyordu. Sınıf sayfası da ana sayfayla birleşti.
- Ders sekmeleri hap yerine ortak alt çizgide. Rol ve A+ ayar olduğu için ayraçla ayrılıyor, 760 px altında ayraç yok.
- Alt alta uzun ders sayfası öğrenciyi yorduğu için sekmelere geçildi. Açık sekme bellekte tutuluyor, sayfa yenilenince Sunum'a dönüyor: sonraki sınıf önceki öğrencinin yerinden başlamıyor.
- "Derse başlarken" kutusu slaytların altına, bilgi kartları Etkinlik sekmesine, ortam seçimi Etkinlik sekmesinin başına taşındı.
- Öğretmen görüşmesi yapılamadığı için research benchmark ve netnografiyle yürütüldü. Bulgular doğrulanmış kullanıcı araştırması sayılmaz.
- Asıl problem altyapı değil, öğrenciye ait resmî bilişim ders kitabının olmaması. Altyapı bir kısıt.
- Öğretmen dersi tarihle değil hafta numarasıyla arıyor. Bu bilginin kaynağı netleşmedi.
- Izgara yetmedi, çünkü öğretmen de haftayı kaçırabiliyor: hafta numarası ders adıyla birlikte yazılıyor. Sitede "gerçek hafta" bilgisi tutulmuyor.
- Öğrenci tema adlarından bir şey anlamadığı için listesi temaya değil döneme bölünüyor. Dönem sınırı `TERM1 = 18` varsayımı. Hazır satır öğretmeninki gibi açılıyor.
- Program metni elle değil, ünite sayfalarından betikle çekildi. Kaynaktaki yazım yanlışları korundu ("Bilişim suçların türlerini" gibi). Tek istisna: kaynaktaki `BTY6.6.3` kodu `BTY.6.6.3` yazıldı. Tema adlarındaki "Ve" başlık biçimi sayıldı, "ve" yazıldı.
- Kullanıcı tüm temaların 1. tema gibi hafta satırlarıyla görünmesini istedi. Temanın hafta sayısı ders saatinin yarısı. Hafta adları ve kazanım dağılımı MEB'den gelmiyor, Claude'un örneği.
- Saatin yetmediği haftalarda iki çıktı birlikte işleniyor (`also` alanı). `plan.js`'teki hafta başlıkları `program.js` kuralına tabi değil, kazanım metinleri öyle.
- Öğretmen derse önce plana bakıyor, sonra sunuma geçiyor. Öğrenci yine Sunum ile başlıyor. Sayfa yenilenince her rol kendi ilk sekmesine dönüyor.
- A+ tahta için, öğrenci kendi bilgisayarından açıyor: düğme yalnızca öğretmende. Öğrenci rolünde büyük yazı kapalı, öğretmene dönünce ayar geri geliyor. Görme güçlüğü olan öğrenci tarayıcının Ctrl + `+` kısayolunu kullanabilir. `CLAUDE.md` büyük yazı modunu gereksinim sayıyor, kullanıcı öğrenci için kaldırılmasını istedi.
- Ekranlarda ortak ad "Kazanım". Sayfa altındaki kaynak cümlesinde ve `<meta>` açıklamasında MEB'in "öğrenme çıktıları" adı kaldı.
- Site bilgisayardan açılıyor, telefon hedef değil. Öğrencinin iki tıkla derse girmesi, rol düğmesiyle öğretmen görünümüne geçebilmesi ve hazır olmayan haftaları "Yakında" ile görmesi bilinçli: bu review'da kullanıcı onayladı, bulgu sayılmadı.
- Ana sayfada Kazanım Haritası, Çalışma Kâğıtları ve Öğretmen Masası kartları yok: hepsi üst menüde ya da hafta satırında var. Çalışma Kâğıtları ve Kazanım Haritası Öğretmen Masası'nda da yok, ikisi de ayrı sayfa. Yeni sayfa yeni bileşen yazmadan `.unit` ve `.week` ile kuruldu.
- Süreç bileşenleri ana sayfada tekrar edilmiyor, Ders planı sekmesinde duruyor. "Derse başlarken" metni yalnızca Sunum sekmesinde kaldı. Öğrenci satırı açılır kaldı, açılınca yalnızca "Derse gir" var.

**Yarım kalan işler**
- [ ] Hafta adları ve kazanım dağılımı örnek, rehber öğretmenin yıllık planıyla karşılaştırılmalı. 6. sınıf 2. temada 6 haftaya 10 çıktı düşüyor.
- [ ] Site 36 hafta ve `TERM1 = 18` varsayıyor, program 34 haftalık saat veriyor. Aradaki 2 hafta ve dönem sınırı yıllık planla netleşmeli. 2. dönemin açık gelmesi denenmedi.
- [ ] 375 px'te sekmeler üç satıra sarılıyor, etkin sekmenin çizgisi ortak çizginin üstünde kalıyor. İlk kullanımda gözlenmeli.
- [ ] Odak, başlık, slayt sayacı ve arama sonucu bildirimi gerçek ekran okuyucuyla denenmedi.
- [ ] Bulmaca tamamen çözülünce sekmeye ✓ gelmesi ve dokunmatikte 40 px slayt noktaları denenmedi.
- [ ] Önizleme panelinde, geçmişi 50 kayıt sınırına dayanmış sekmede `history.back()` önceki sayfa yüklemesine atladı. Temiz sekmede ve `file://` altında sorun yok. Uzun süreli kullanımda gerçek Chrome'da denenmeli.
- [ ] Yeni ana sayfa ve tasarım sistemi Chrome 84 ve Firefox 78'de denenmedi. Gömülü fontun Firefox `file://` altında çalıştığı doğrulanmalı.
- [ ] Yeni tasarımda gerçek yazdırma önizlemesi ile tahta ve bilgisayarsız ortamların etkinlik görünümü denenmedi.
- [ ] İşletim sistemi algılama gerçek bir Pardus bilgisayarında denenmedi. Öğretmen sekmelerinde mobil genişlik denenmedi.
- [ ] Etkinlik sekmesi kısaldı ama 375 px'te hâlâ 3.530 px. İlk kullanımda gözlenmeli.

---

## 2026-10-31 · Kadem Kalender + Claude Code (Opus 5.5)

**Ne yapıldı**
- `0d383ce` Ponytail eklentisi kuruldu ve hook'ları incelendi. CLAUDE.md'ye "Ponytail ile çalışma" bölümü eklendi.
- Tüm repo denetlendi (`/ponytail-audit`), 10 bulgu çıktı. Uygulanan düzeltmeler:
  - `224a165`, `f2f9ff6` Erişilebilirlik: slayt düğmelerinde Boşluk tuşu düğmeye basıyor (oklar ve Esc çalışmaya devam ediyor). `main` üzerindeki `aria-live` kaldırıldı.
  - `5332aef` Tarayıcı uyumu: tam ekranda `inset` yerine `top/right/bottom/left`. Hedef Chrome 84+ ve Firefox 78+ oldu.
  - `b9f5511` Sınıflandırma kartları ders id'sinden tohum alan Fisher–Yates ile karışıyor (`assets/shuffle.js`). Bulmacada Â→A, Î→İ, Û→U dönüşümü tek yerde yapılıyor (`cwClean`, `assets/crossword.js`).
  - `a067aa8` Öğrenci ilerlemesini silme. Öğretmen Masası'nda tüm bilgisayar için (site içi onay kutusuyla), ders sayfasında sadece o ders için.
  - `59038f1` `dogrula.js`'e üç HATA kontrolü: karışmayan kartlar, temizlenince harf kaybeden bulmaca kelimesi, ızgarada ipucusuz harf dizisi.
  - `5d25ffb` Temizlik: biriken `resize` ve `fullscreenchange` dinleyicileri, `#ders-constructor` gibi adresler, boş bulmacada yazdırma sayfasının çökmesi, ölü kod.
- Testler headless Chrome 156 ile `file://` üzerinden yapıldı ve 40 kontrolün 40'ı geçti: klavyeyle slaytlar, 7 kartlı sınıflandırma ve "Zekâ" bulmacası (geçici kopyada), ilerleme silme. `/ponytail-review` çalıştırıldı.
- NOTLAR.md (bu dosya) eklendi, CLAUDE.md'ye günlük kuralı yazıldı.

**Kararlar**
- Ponytail'in "az kod" ilkesi geçerli, ama CLAUDE.md'deki bilinçli gereksinimler kesilmez. Çakışırsa CLAUDE.md kazanır.
- Ponytail incelemesi: hook'lar ağa bağlanmıyor, webhook sadece adres girilirse çalışıyor. "Ledger" seçeneği açık ve `~/.config/ponytail/band/` altına görev kaydı yazıyor.
- Hedef tarayıcı Chrome 84+, çünkü flex `gap` kalıyor. Okul bilgisayarlarında 84'ün altı çıkarsa `gap` yerine `margin` kullanılacak.
- Kart karıştırma tekrarlanabilir: aynı ders hep aynı sırayı verir. Sıra orijinalle aynı çıkarsa bir kez daha karıştırılır, yine aynıysa `dogrula.js` HATA verir.
- İlerleme silme sadece `bd:act:`, `bd:nb:`, `bd:cw:` kayıtlarını siliyor. Ayarlar (`bd:settings`, `bd:big`, `bd:printOpts`) hiç silinmiyor. `confirm()` kullanılmıyor.
- "Bu dersin ilerlemesini sıfırla" bir bağlantı değil düğme (bir işlem yaptığı için) ve onay sormuyor.
- Testler sadece Node'un yerleşik `node:test` modülüyle `tools/` altına yazılacak, npm paketi eklenmeyecek.

**Yarım kalan işler**
- [ ] Okul bilgisayarlarındaki Chrome ve Firefox sürümleri doğrulanmalı.
- [ ] İnceleme bulgusu 1: Ders sıfırlandıktan sonra "N kayıt silindi" mesajını ekran okuyucu okumayabilir. Önerilen çözüm, mesajı `setTimeout` ile 100 ms sonra yazmak. Karar bekliyor.
- [ ] İnceleme bulgusu 2: Ders sıfırlama düğmesi öğrencinin de açabildiği öğretmen panelinde ve onay sormuyor. Karar bekliyor.
- [ ] 40 kontrollü tarayıcı test betiği repoda değil, oturumun scratchpad klasöründe kaldı. Kalıcı olması isteniyorsa `tools/` altına taşınmalı (çalışması için Chrome ve Node 22 gerekir).
- [ ] Gerçek ekran okuyucuyla ve gerçek Chrome 84'te deneme yapılmadı.
- [ ] README yol haritasına eklendi: ders içeriği değişince kayıtlı "Yaptım" ve defter işaretleri kayabilir.

---

## 2026-10-30 · Kadem Kalender

*Bu kayıt git geçmişinden sonradan özetlendi.*

**Ne yapıldı**
- `25c300c` İlk demo: kazanım merkezli yapı ve 3 ders (5-1-5, 5-1-6, 6-1-1).
- `f66c715` Hassas konular kuralı netleştirildi. `hours` alanının nasıl doldurulacağı belgelendi.
- `219fb35` `tools/dogrula.js` içerik doğrulama betiği eklendi.
- `ae4b600` Doğrulayıcı git pre-commit hook'una bağlandı. Kurulum `tools/kur.sh` ve `tools/kur.bat` ile yapılıyor.
- `774bede` Slaytlara görsel desteği: tam görsel (`img`) ve metin + yan görsel (`side`).
- `de82fb5` CLAUDE.md'ye Git güvenliği bölümü eklendi.

**Kararlar**
- Hassas konularda yasak, ticari marka ve uygulama adlarıyla sınırlı. Bilim ve teknoloji tarihindeki kişiler anılabilir (örneğin Ada Lovelace).
- `hours` alanı sadece MEB kaynağından doğrulanmışsa yazılır.
- Doğrulayıcı npm paketi kullanmıyor, Node'un `vm` modülüyle çalışıyor. HATA commit'i durduruyor. Bilgisayarda Node yoksa hook commit'i engellemiyor, sadece uyarıyor.
- Slayt görselleri 1600×900 PNG olacak, tercihen 300 KB altında. Telifsiz olacak ve `alt` metni zorunlu.
- Bir oturumda `git reset --hard` commit edilmemiş işi sildi. O yüzden riskli git komutları artık açık izin olmadan çalıştırılmıyor.

**Yarım kalan işler**
- [ ] `content/img/5-1-6-dosya-klasor/ornek-01.png` ve `ornek-02.png` geçici görseller. Gerçek görsellerle değiştirilmeli.
- [ ] Diğer yarım işler git geçmişinden çıkarılamadı. Bkz. README "Yol haritası".
