/* assets/gmail.js testleri. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/gmail.js"), "utf8"), box, { filename: "assets/gmail.js" });
var G = box.BD.gmail;
var O = { ogretmen: "bilisim.ogretmenim@gmail.com", arkadas: "sinif.arkadasim@gmail.com", dosyalar: ["iletisim-odevi.pdf", "notlarim.txt"], bugun: new Date(2026, 10, 30, 10, 5) };

// Kayıt ekranlarını doldurup Gmail'e kadar götürür
var hesapAc = function (yil) {
  var st = G.yeni(), f = st.f;
  f.ad = "Elif"; f.soyad = "Kaya"; G.ileri(st, O);
  f.gun = "5"; f.ay = "3"; f.yil = String(yil); f.cins = "k"; G.ileri(st, O);
  if (st.ekran === "veli") { f.veli = "annem@gmail.com"; G.ileri(st, O); G.ileri(st, O); }
  f.secim = "ozel"; f.kadi = "elif.kaya.bt"; G.ileri(st, O);
  f.sifre = f.sifre2 = "Mavi-Kedi42"; G.ileri(st, O);
  G.ileri(st, O, true); G.ileri(st, O); G.ileri(st, O);
  return st;
};

test("ad boşsa ilerlemez, Google'ın iletisi çıkar", function () {
  var st = G.ileri(G.yeni(), O);
  assert.strictEqual(st.ekran, "ad");
  assert.strictEqual(st.err.ad, "Adınızı girin");
});

test("tarih: eksik ve geçersiz tarih, 13 yaş altında veli ekranı", function () {
  var st = G.yeni(); st.ekran = "bilgi"; st.f.cins = "k";
  G.ileri(st, O); assert.strictEqual(st.err.tarih, "Lütfen doğum tarihinizi eksiksiz girin");
  st.f.gun = "31"; st.f.ay = "2"; st.f.yil = "2014"; G.ileri(st, O); assert.strictEqual(st.err.tarih, "Lütfen geçerli bir tarih girin");
  st.f.gun = "5"; G.ileri(st, O); assert.strictEqual(st.ekran, "veli");
  var st2 = G.yeni(); st2.ekran = "bilgi"; st2.f.gun = "5"; st2.f.ay = "3"; st2.f.yil = "2010"; st2.f.cins = "e";
  G.ileri(st2, O); assert.strictEqual(st2.ekran, "adres");
});

test("kullanıcı adı kuralları: Türkçe harf, uzunluk, nokta, alınmış, doğum yılı", function () {
  var f = { ad: "Elif", soyad: "Kaya", yil: "2014" };
  assert.match(G.kadiHata("elifçiçek", f)[0], /Yalnızca harflere/);
  assert.match(G.kadiHata("elif", f)[0], /6 ile 30/);
  assert.match(G.kadiHata(".elifkaya1", f)[0], /ilk ve son karakteri/);
  assert.match(G.kadiHata("elif..kaya", f)[0], /art arda/);
  assert.match(G.kadiHata("elif.kaya", f)[0], /alınmış/);
  var y = G.kadiHata("elifkaya2014", f); assert.match(y[0], /doğum yılın/); assert.strictEqual(y[1], true);
  assert.strictEqual(G.kadiHata("elif.kaya.bt", f), null);
  G.oneriler(f).forEach(function (o) { assert.strictEqual(G.kadiHata(o, f), null, o); });
});

test("şifre: kısa, zayıf, adı içeren, eşleşmeyen", function () {
  var f = { ad: "Elif", sifre: "abc", sifre2: "" };
  assert.match(G.sifreHata(f).sifre, /8 veya daha fazla/);
  f.sifre = "kedikedi"; assert.match(G.sifreHata(f).sifre, /Daha güçlü/);
  f.sifre = "elif12345"; assert.match(G.sifreHata(f).sifre, /Daha güçlü/);
  f.sifre = "Mavi-Kedi42"; f.sifre2 = "Mavi-Kedi4"; assert.match(G.sifreHata(f).sifre2, /eşleşmedi/);
  f.sifre2 = "Mavi-Kedi42"; assert.deepStrictEqual(Object.keys(G.sifreHata(f)), []);
});

test("hesap açılınca Gmail: iki ileti, öğretmeninki en üstte, ilk beş görev tamam", function () {
  var st = hesapAc(2014);
  assert.strictEqual(st.ekran, "gmail");
  assert.strictEqual(st.hesap.adres, "elif.kaya.bt@gmail.com");
  assert.strictEqual(st.kutu[st.kutu.length - 1].kimden, "Bilişim öğretmenin");
  assert.deepStrictEqual(Array.prototype.slice.call(st.gorev), [1, 1, 1, 1, 1, 0, 0]);
  assert.ok(G.html(st, O).indexOf("mail.google.com") > 0);
});

test("gönderme: alıcı yok, bozuk adres, konusuz onay", function () {
  var st = hesapAc(2010); G.olustur(st);
  G.gonder(st, O); assert.strictEqual(st.yaz.hata, "En az bir alıcı belirtin.");
  st.ara.kime = "ogretmen@"; G.gonder(st, O); assert.match(st.yaz.hata, /tanınmadı/);
  st.yaz.kime = [O.ogretmen]; G.gonder(st, O); assert.strictEqual(st.yaz.sor, true);
  G.gonder(st, O, true); assert.strictEqual(st.yaz, null);
  assert.ok(st.bekleyen && !st.bekleyen.tamam && /konu yazmayı/.test(st.bekleyen.govde));
});

test("eksik e-posta: öğretmen eksikleri söyler, görev bitmez; tam e-posta: biter", function () {
  var st = hesapAc(2014); G.olustur(st);
  st.ara.kime = O.ogretmen + ","; st.yaz.konu = "Ödevim"; st.yaz.govde = "Merhaba";
  G.gonder(st, O); G.teslim(st);
  var c = st.kutu[st.kutu.length - 1];
  assert.match(c.govde, /arkadaşını Cc'ye eklemeyi, ödevini eklemeyi/);
  assert.strictEqual(st.gorev[5], 0);
  G.olustur(st); st.yaz.kime = [O.ogretmen]; st.yaz.cc = [O.arkadas]; st.yaz.konu = "Ödevim"; st.yaz.govde = "Merhaba"; st.yaz.ekler = ["iletisim-odevi.pdf"];
  G.gonder(st, O); assert.strictEqual(st.gorev[5], 1); G.teslim(st);
  var t = st.kutu[st.kutu.length - 1];
  assert.ok(t.tamam && /Eline sağlık/.test(t.govde));
  G.ac(st, t.id); assert.ok(G.bitti(st));
});

test("öğretmen yalnızca Cc'de: Kime eksik; hiç yoksa cevap gelmez, uyarı çıkar", function () {
  var st = hesapAc(2014); G.olustur(st);
  st.yaz.kime = [O.arkadas]; st.yaz.cc = [O.ogretmen]; st.yaz.konu = "a"; st.yaz.govde = "b"; st.yaz.ekler = ["x"];
  G.gonder(st, O); assert.match(st.bekleyen.govde, /Kime kutusuna/);
  G.olustur(st); st.yaz.kime = ["baska@gmail.com"]; st.yaz.konu = "a"; st.yaz.govde = "b";
  G.gonder(st, O); assert.strictEqual(st.bekleyen, null); assert.match(st.uyari, /öğretmenine gitmedi/);
});

test("11. hafta dersinde gmail alanı ve üç ortam", function () {
  var L = null, b2 = { console: console };
  b2.window = b2; b2.BD = { lesson: function (x) { L = x; } };
  vm.createContext(b2);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons/6-3-2-iletisim-eposta.js"), "utf8"), b2);
  assert.ok(/@gmail\.com$/.test(L.gmail.ogretmen) && /@gmail\.com$/.test(L.gmail.arkadas) && L.gmail.dosyalar.length);
  ["lab", "tahta", "kagit"].forEach(function (e) { assert.ok(L.activities[e].steps.length, e); });
  ["gm-google-g.png", "gm-gmail.png"].forEach(function (f) { assert.ok(fs.existsSync(path.join(ROOT, "content/img", L.id, f)), f); });
});
