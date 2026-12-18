# Yazım rehberi: ses tonu ve arayüz metni

Bilişim Defteri'nde ekranda görünen her metin bu rehbere göre yazılır: düğme, başlık, yönerge, geri bildirim, boş durum, uyarı, öğretmen notu. Ders içeriğinin kuralları (kazanım, madde sayısı, slayt) `ICERIK-REHBERI.md`'de; renk, ölçü ve bileşenler `TASARIM-SISTEMI.md` ve `tasarim-sistemi.html`'de.

Her metnin işi aynı: okuyan ne olduğunu anlar ve sıradaki adımı bilir.

## Ses: iki kişi, iki ton

Site iki kişiyle konuşur. İkisi de kısa ve nettir, ama aynı sesle konuşmaz.

| | Öğrenci (10–12 yaş) | Öğretmen |
|---|---|---|
| Karakter | **Oyun arkadaşı.** Enerjik, görev veren, bitince kutlayan. | **Yardımcı asistan.** Ne yapacağını ve nedenini söyleyen, destekleyen. |
| Hitap | "sen" | "siz" |
| Ders dili | Görev: "Görev: Kendi klasörünü oluştur." | Bölüm ve etkinlik: "Etkinlik: Öğrenciler kendi klasörünü oluşturur." |
| Ünlem | Kutlamada ve göreve çağıran tek cümlede | Hiç yok |
| Emoji | Yok. Kutlamayı bitişte maskot ve konfeti taşır (Pardus'ta renkli emoji yazı tipi olmayabilir) | Hiç yok |
| Uzunluk | Bir cümlede bir bilgi | Nedenini de söyleyebilir, en fazla iki cümle |

**Site kendinden "biz" diye söz etmez.** Siteyi farklı kişiler yazıyor, "biz" belirsiz kalır. Durumu söyle, özne okuyan ya da içerik olsun.

✗ Bu haftanın dersi üzerinde çalışıyoruz.
✓ Bu haftanın dersi henüz hazır değil. 7. haftanın dersini kullanabilirsiniz.

### Öğrenci: oyun arkadaşı

Bölümler ve adımlar öğrenciye **görev** olarak anlatılır. Puan, seviye ve rozet yoktur; ilerleme "2 / 6 bölüm bitti" gibi sayıyla görünür; sayının neyi saydığı yazılır, aynı ekrandaki başka sayaçla karışmasın. Oyun havası kelimelerden ve kutlamadan gelir, abartılı ünlemden değil.

| Yer | ✗ | ✓ |
|---|---|---|
| Ders girişi | Bu derste dosya ve klasör işlemleri öğretilecektir. | Dağınık masaüstünü toparla! |
| Etkinlik başlığı | Etkinlik yönergeleri | Görev: Kendi klasörünü oluştur ve dosyaları yerleştir. |
| Bölüm kartı | 8 adım | 8 görev |
| Bölüm bitti | Etkinlik tamamlandı. | Görev tamam! Sırada Etkinlik var. |
| Doğru cevap | Doğru. | ✓ Doğru! |
| Test sonucu | Başarı oranınız %80. | 5 sorudan 4'ü doğru. |

Yapma: çocuksulaştırma ("Hadi bakalım minik dostum"), alay ya da baskı ("Bu kadar kolay soruyu bilemedin mi?"), olmayan bir şeyi vaat etme ("+10 puan").

### Öğretmen: yardımcı asistan

> Öğretmen modülü (ders planı, Kazanım haritası, Çalışma kâğıtları, Sınıf ayarları) sitede kapalı; site hep öğrenci görünümünde açılır. Aşağıdaki kurallar ders dosyalarındaki öğretmen alanları (`flow`, `teacherNotes`, `assessment`) ve modül yeniden açılırsa geçerlidir.

Öğretmen siteye ders arasında, kısa sürede bakar. Ne yapacağını önce söyle, gerekiyorsa nedenini ikinci cümlede ver. Süre, slayt numarası, sayfa adı gibi somut bilgiyle destekle.

| Yer | ✗ | ✓ |
|---|---|---|
| Sunum ipucu | Sunum. | Sunumu tahtaya yansıtın. Öğrenciler aynı sunumu kendi bilgisayarında açıp sizi takip edebilir. |
| Ders planı adımı | Giriş yapılır. | Giriş · 5 dk: 2. slayttaki soruyu sorun. Konuya merak uyandırır. |
| Hazır olmayan ders | Ders bulunamadı. | Bu haftanın dersi henüz hazır değil. 7. haftanın dersini kullanabilirsiniz. |
| Silme onayı | Emin misiniz? | Bu bilgisayarda bu dersin öğrenci ilerlemesi silinecek. Bu işlem geri alınamaz. |
| Ayar açıklaması | ETAP modu | Etkinlik yönergeleri Pardus menülerine göre yazılır. Okul tahtalarının çoğunda Pardus var. |

Yapma: öğretmene ders verme ("Unutmayın, iyi bir öğretmen…"), ünlem, emoji, "lütfen", "rica olunur", "gerçekleştirilmiştir" gibi resmî kalıplar.

## Genel kurallar

1. **Önemli bilgi başta.** İlk üç kelimede ne olduğu anlaşılsın.
2. **Bir cümlede bir bilgi.** Öğrenci metninde yan cümle kurma.
3. **Sıradaki adımı söyle.** Okuyan "şimdi ne yapacağım?" diye kalmasın.
4. **Aynı şeye hep aynı adı ver.** Terimler aşağıdaki sözlükte.
5. **Etken cümle kur.** "Klasör oluşturulur" değil, "Klasör oluştur".
6. **Mecaz ve betimleme yok.** "Dijital dünyanın kapıları" değil, "İnternet".
7. **Somut ol.** Sayı, slayt numarası, süre, dosya adı ver. Bilmiyorsan uydurma.
8. **Renk tek başına bilgi taşımaz.** Doğru ve yanlış yazıyla da söylenir.
9. **Emoji görünmese de cümle anlaşılır.** Emoji süstür (bkz. `ICERIK-REHBERI.md` §3).

## Bileşenlere göre

### Düğme

- Fiille başlar, tıklayınca ne olacağını söyler: "Başla", "Derse git", "Kontrol et", "Yazdır".
- Ok (→) yazılmaz. Ok yalnızca slayt ileri/geri düğmesinde ve hafta oklarında kalır.
- Ünlem ve emoji yok.
- "Tamam", "Devam", "Tıkla", "Gönder" gibi belirsiz kelime yok.
- Geri alınamayan işte düğme işin adını taşır: "Evet, sıfırla", yanında "Vazgeç".

✗ Başla →  ✓ Başla
✗ Tamam  ✓ Kontrol et
✗ TIKLA!  ✓ Cevabı göster
✗ Evet  ✓ Evet, sıfırla

### Başlık ve sayfa adı

- **Cümle düzeni:** yalnız ilk harf büyük. Özel adlar (Bilişim Defteri, Pardus, Windows, MEB) büyük kalır.
- **Resmî adlar MEB'deki gibi kalır.** Ders adları (`title`, `content/plan.js`), tema adları ve kazanım metinleri (`content/program.js`) cümle düzenine çevrilmez; MEB programında nasıl yazıyorsa öyle yazılır.
- Sonunda nokta yok. Ünlem yalnızca öğrenciyi göreve çağıran başlıkta.
- İşlevi söyler, slogan atmaz.

✗ Kazanım Haritası  ✓ Kazanım haritası
✗ Çalışma Kâğıtları  ✓ Çalışma kâğıtları
✗ Haftanın Bulmacası  ✓ Haftanın bulmacası
✗ Bilgi Dünyasına Yolculuk  ✓ Bilgisayar sistemleri
✓ Dosya ve Klasör Yönetimi  (ders adı, MEB'deki gibi kalır)

### Yönerge (öğrenci)

- Emir kipi, sen: "Yaz", "Seç", "Yerleştir".
- Ekranla ilgili fiil **tıkla**: "Yaptım'a tıkla." Fare becerisi öğretilen yerde teknik fiil aynen kalır: "çift tıkla", "sağ tıkla".
- Bilgisayar adımında Pardus ve Windows yönergesi ayrı yazılır.
- Yönerge ünlemsiz; ünlem yalnızca görevi başlatan tek cümlede.

✗ Lütfen maddeleri defterinize yazınız.  ✓ Sadece bu maddeleri defterine geçir. Yazdıkça yanındaki kutuyu işaretle.
✗ Butona basarak cevabı görebilirsin!  ✓ Cevabı görmek için düğmeye tıkla.

### Geri bildirim: doğru ve yanlış

Kalıp: **Sonuç + neden.** Yanlışta öğrenci bir kez daha dener.

| Durum | Metin |
|---|---|
| Doğru | ✓ Doğru! |
| İlk yanlış | Az kaldı! Uzantıya bak: noktadan sonra gelen kısım dosyanın türünü söyler. Bir daha dene. |
| İkinci yanlış | Bu sefer olmadı. .ogg bir ses dosyasıdır. .png resim, .odt yazı dosyasıdır. Doğru cevap: kayit.ogg ✓ |
| Test bitti, hepsi doğru | 5 sorunun 5'i de ilk denemede doğru! |
| Test bitti | Testi bitirdin! 5 sorudan 4'ü ilk denemede doğru. |
| Test bitti, ilk denemede doğru yok | Testi bitirdin! Doğru cevapları gördün. Bir daha çözmek ister misin? |

- İpucu cevabı söylemez, nereye bakacağını söyler.
- Yanlışta suçlama yok: "Yanlış!" değil, "Az kaldı!" ya da "Bu sefer olmadı."
- İpucu (`hint`) ve neden (`why`) ders dosyasında her soru için yazılır; eksikse `dogrula.js` uyarır.
- Test sonucu ilk denemedeki doğruları sayar. Sıfır doğruda sayı verilmez ("0'ı doğru" cesaret kırar).

### Kutlama ve bitirme

Kalıp: **Ne bitti + sırada ne var.**

✗ Tebrikler!!! 🎉🎉🎉 (emoji yok)  ✓ Görev tamam! Sırada Etkinlik var.
✗ Tüm bölümler başarıyla tamamlanmıştır.  ✓ Bu dersin bütün görevlerini bitirdin! Bitirince öğretmenine göster.

### Boş durum

Kalıp: **Neden boş + ilk adım.**

✗ Sonuç bulunamadı.  ✓ "klasor" için sonuç yok. Ders adı ya da hafta numarası yazın.
✗ Ders yok.  ✓ Bu sınıfın hazır dersi henüz yok. Ana sayfadan başka bir sınıf seçebilirsiniz.

### Uyarı ve onay

- Uyarı ne olacağını ve geri alınıp alınamayacağını söyler.
- Onay olanı ve sıradakini söyler; "başarıyla" yazılmaz.

✗ Dikkat! Veriler silinecektir.  ✓ Bu bilgisayarda bu dersin öğrenci ilerlemesi silinecek. Bu işlem geri alınamaz.
✗ Ayarlarınız başarıyla kaydedilmiştir.  ✓ Ayarlar kaydedildi. Dersler artık Pardus yönergeleriyle açılır.

### Kısa etiketler

- Etiket ve rozet tek kelime ya da kısa ifade, noktasız: "Hazır", "Yakında", "Sıradaki", "Bitti ✓".
- Arama kutusu ipucu ne aranabileceğini söyler: "Ders, hafta, kod".

## Yazım mekaniği

| Konu | Kural | Örnek |
|---|---|---|
| Büyük harf | Cümle düzeni; özel adlar ve resmî adlar (ders, tema, kazanım) MEB'deki gibi | Sınıf ayarları · Pardus · Dosya ve Klasör Yönetimi |
| Büyük/küçük dönüşüm | Kodda `toLocaleUpperCase("tr")` | İ, ı doğru çıkar |
| Hafta | Sayı + nokta + "hafta" | 7. hafta (✗ Hafta 7) |
| Sınıf | Sayı + nokta + "sınıf" | 5. sınıf |
| Sayı | Rakamla | 8 görev, 5 sorudan 4'ü |
| Ek | Kesme işaretiyle | 4'ü, 7. haftanın, Pardus'ta |
| Ondalık | Virgül | 4,5:1 |
| Aralık | Uzun tire | 1–7. hafta |
| Dosya adı, uzantı, kod | Olduğu gibi, eş aralıklı yazı tipiyle | kayit.ogg, BTY.5.1.6 |
| Arayüzdeki düğme adı | Çift tırnakla | "Yaptım"a tıkla. |
| Üç nokta | Yalnızca sürüp giden iş ve kısaltma | Yükleniyor… |
| Ünlem | Tek; arka arkaya yok | Görev tamam! |
| Düzeltme işareti | Anlam ayıranda | kâğıt, hâl |

## Terimler

Aynı şeye her yerde bu ad verilir.

| Kullan | Kullanma | Not |
|---|---|---|
| ders | konu, ünite | Bir haftanın içeriği |
| tema | ünite | MEB programındaki 6 tema |
| hafta | — | "7. hafta" |
| bölüm | sekme, kısım | Sunum, Deftere yaz, Etkinlik (Oyun, Mini test, Bulmaca kapalı) |
| görev | bölüm, adım | Öğrenci metninde bölüm ve etkinlik adımı |
| Sunum | slaytlar, PowerPoint | Bölüm adı; içindeki tek sayfa "slayt" |
| Deftere yaz | not al | Bölüm adı |
| Mini test | quiz, sınav | Bölüm adı (bölüm şu an kapalı) |
| Sınav çalışma soruları | sınav hazırlık, soru bankası | Kaldırılan sayfa (`#sinav`). "Sınav" yalnızca okul sınavı için, dersteki test hep "Mini test" |
| kazanım | öğrenme çıktısı (arayüzde) | MEB metninde "öğrenme çıktısı" aynen kalır |
| çalışma kâğıdı | föy, etkinlik kâğıdı | Yazdırılan sayfa |
| Laboratuvar, Etkileşimli tahta, Bilgisayarsız | lab, akıllı tahta, kâğıt modu | Sınıf ortamları (`BD.envs`) |
| tıkla | bas, dokun | Ekranla ilgili fiil |
| düğme | buton | |
| bilgisayar | PC | |

## Yazı tipi

- **Mulish** (siteye gömülü, `assets/mulish.css`). Başka yazı tipi eklenmez.
- Taban 17 px; A+ modunda 20 px. Başlıklar 800, gövde 400 ağırlık.
- Mulish'te I ve l birbirine benzer. Dosya adı, uzantı ve kazanım kodu bu yüzden eş aralıklı yazı tipiyle (`--font-mono`, `.tag.code` ya da `<code>`) yazılır.
- Büyük harfle uzun metin yazılmaz; vurgu kalınla ya da fosforlu kalemle (`<mark>`) yapılır.
- Ölçüler ve canlı örnekler: `tasarim-sistemi.html` → Yazı.

## Kontrol listesi

Her madde "evet" olmalı.

- [ ] Öğrenciye "sen", öğretmene "siz" mi?
- [ ] Site "biz" demiyor mu?
- [ ] En önemli bilgi başta mı, okuyan sıradaki adımı biliyor mu?
- [ ] Düğme fiille mi başlıyor; okta, ünlemde, emojide değil mi?
- [ ] Başlık cümle düzeninde mi?
- [ ] Ünlem yalnızca öğrenci kutlamasında ya da göreve çağıran tek cümlede mi?
- [ ] Emoji yalnızca öğrenci kutlamasında mı, görünmese de cümle anlaşılıyor mu?
- [ ] Yanlış cevap suçlamıyor, nereye bakacağını söylüyor mu?
- [ ] Terimler sözlükteki gibi mi (görev, bölüm, tıkla, düğme)?
- [ ] Dosya adı ve kod eş aralıklı yazı tipiyle mi?
- [ ] "lütfen", "başarıyla", "gerçekleştirilmiştir", mecaz yok mu?
