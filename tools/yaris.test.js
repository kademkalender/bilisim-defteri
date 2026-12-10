/* assets/yaris.js testleri. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/yaris.js"), "utf8"), box, { filename: "assets/yaris.js" });
var Y = box.BD.yaris;
var d = { baslik: "Yapmalı mıyım?", sorular: [
  { q: "Bir", opts: ["Doğru", "Yanlış"], ok: 0, why: "Çünkü bir." },
  { q: "İki", opts: ["Yanlış", "Doğru"], ok: 1, why: "Çünkü iki." },
  { q: "Üç", opts: ["Doğru", "Yanlış"], ok: 0, why: "Çünkü üç." }
] };

test("başlangıç: adlar kırpılır, boş ad yerine sıra yazılır", function () {
  var s = Y.start(["  Ayşe  ", ""]);
  assert.strictEqual(s.ph, "soru");
  assert.deepStrictEqual(Array.from(s.ad), ["Ayşe", "2. oyuncu"]);
  assert.strictEqual(s.kalan, Y.SURE);
});

test("sıra: 1. soru 1. oyuncuya, 2. soru 2. oyuncuya; doğru cevap sıradakine puan", function () {
  var s = Y.start(["A", "B"]);
  assert.strictEqual(Y.sira(s), 0);
  s = Y.answer(s, 0, d); // doğru
  assert.deepStrictEqual(Array.from(s.puan), [1, 0]);
  assert.strictEqual(Y.answer(s, 1, d), s, "cevaptan sonra ikinci tıklama sayılmaz");
  s = Y.next(s, d);
  assert.strictEqual(Y.sira(s), 1);
  s = Y.answer(s, 0, d); // yanlış
  assert.deepStrictEqual(Array.from(s.puan), [1, 0]);
  assert.strictEqual(s.sec, 0);
});

test("süre: her tik bir saniye, sıfırda cevap ekranı ve puan yok", function () {
  var s = Y.start(["A", "B"]);
  s = Y.tick(s); assert.strictEqual(s.kalan, Y.SURE - 1);
  for (var i = 0; i < Y.SURE; i++) s = Y.tick(s);
  assert.strictEqual(s.ph, "cevap"); assert.strictEqual(s.sec, -1); assert.strictEqual(s.kalan, 0);
  assert.deepStrictEqual(Array.from(s.puan), [0, 0]);
  assert.ok(Y.html(d, s).indexOf("Süre doldu.") > 0);
});

test("son soru: sonuç ekranı, kazanan ve berabere", function () {
  var s = Y.start(["A", "B"]);
  s = Y.next(Y.answer(s, 0, d), d); s = Y.next(Y.answer(s, 1, d), d); s = Y.answer(s, 1, d);
  assert.ok(Y.html(d, s).indexOf("Sonucu gör") > 0);
  s = Y.next(s, d);
  assert.strictEqual(s.ph, "son");
  assert.strictEqual(Y.winner(s), -1);
  assert.ok(Y.html(d, s).indexOf("Berabere!") > 0);
  s.puan = [2, 1];
  assert.strictEqual(Y.winner(s), 0);
  assert.ok(Y.html(d, s).indexOf("Kazanan: A!") > 0);
});

test("işaretleme: ad kaçırılır, doğru şık yeşil, seçilen yanlış kırmızı, pistte taş doğru karede", function () {
  var s = Y.start(["<b>x</b>", "B"]);
  assert.ok(Y.html(d, s).indexOf("&lt;b&gt;x&lt;/b&gt;") > 0);
  assert.ok(!/<b>x<\/b>/.test(Y.html(d, s)));
  s = Y.answer(Y.next(Y.answer(s, 0, d), d), 0, d);
  var h = Y.html(d, s);
  assert.ok(/yr-opt ok" data-i="1"/.test(h));
  assert.ok(/yr-opt no" data-i="0"/.test(h));
  assert.strictEqual((h.match(/yr-k gecti/g) || []).length, 1); // A bir kare ilerledi
  assert.strictEqual((h.match(/class="yr-tas/g) || []).length, 2);
  assert.strictEqual((h.match(/class="yr-k[ "]/g) || []).length, 2 * 3); // 3 durum: oyuncu başına 2 kare + başlangıç
});

test("ders yarışmaları: her durumda iki seçenek, doğru şık iki yerde de var, gerekçe dolu", function () {
  var L = [];
  var b2 = { console: console, BD: { lesson: function (x) { L.push(x); } } };
  b2.window = b2;
  vm.createContext(b2);
  fs.readdirSync(path.join(ROOT, "content/lessons")).filter(function (f) { return /\.js$/.test(f) && f[0] !== "_"; }).forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons", f), "utf8"), b2, { filename: f });
  });
  var n = 0;
  L.forEach(function (les) {
    (les.slides || []).filter(function (x) { return x.yaris; }).forEach(function (x) {
      var Q = x.yaris.sorular, ok = {};
      assert.ok(Q.length >= 4 && Q.length % 2 === 0, les.id + ": durum sayısı çift olmalı (iki oyuncuya eşit)");
      Q.forEach(function (q, i) {
        n++;
        assert.strictEqual(q.opts.length, 2, les.id + " durum " + (i + 1));
        assert.ok(q.ok === 0 || q.ok === 1, les.id + " durum " + (i + 1) + ": ok");
        assert.ok(q.why && q.q, les.id + " durum " + (i + 1) + ": metin ve gerekçe");
        ok[q.ok] = true;
      });
      assert.ok(ok[0] && ok[1], les.id + ": doğru cevap hep aynı yerde");
    });
  });
  assert.ok(n > 0, "en az bir ders yarışması bulunmalı");
});

test("aynı iki ada \" 2\" eklenir; pistte ilk ad, çakışırsa tam ad", function () {
  var s = Y.start(["Ayşe", "ayşe"]);
  assert.deepStrictEqual(Array.from(s.ad), ["Ayşe", "ayşe 2"]);
  assert.strictEqual(Y.kisaAd(["Gülşen Şükriye", "Mert"], 0), "Gülşen");
  assert.strictEqual(Y.kisaAd(["Ali Can", "Ali Veli"], 1), "Ali Veli");
  assert.strictEqual(Y.kisaAd(["1. oyuncu", "2. oyuncu"], 0), "1. oyuncu");
  assert.strictEqual(Y.kisaAd(Array.from(s.ad), 1), "ayşe 2");
});

test("cevaptan sonra gerekçe kutusu doğruda ok, yanlışta no sınıfıyla", function () {
  var s = Y.start(["A", "B"]);
  assert.ok(Y.html(d, Y.answer(s, 0, d)).indexOf('class="yr-alt ok"') > -1);
  assert.ok(Y.html(d, Y.answer(s, 1, d)).indexOf('class="yr-alt no"') > -1);
  assert.ok(Y.html(d, s).indexOf('class="yr-alt"') > -1);
});
