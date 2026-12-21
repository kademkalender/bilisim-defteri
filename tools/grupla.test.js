/* assets/grupla.js testleri (durum işlemleri) ve derslerdeki gruplama verisinin denetimi. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
["assets/uyg.js", "assets/grupla.js"].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), box, { filename: f }); });
var G = box.BD.grupla;
var cfg = { turlar: [
  { baslik: "1", gruplar: ["A", "B"], kartlar: [["x", 0, "x ipucu"], ["y", 1, "y ipucu"]] },
  { baslik: "2", gruplar: ["A", "B"], kartlar: [["z", 1, "z ipucu"]] }
] };

test("doğru gruba koyunca kart yerleşir, yanlışta yerinde kalır ve kartın ipucu çıkar", function () {
  var st = G.yeni();
  assert.strictEqual(G.koy(st, cfg, 0, 1).ok, false);
  assert.strictEqual(st.yer[0], undefined);
  assert.ok(/x ipucu/.test(st.geri.metin));
  assert.strictEqual(G.koy(st, cfg, 0, 0).ok, true);
  assert.strictEqual(st.yer[0], 0);
  assert.strictEqual(G.koy(st, cfg, 0, 0).ok, false, "yerleşmiş kart ikinci kez konmaz");
});

test("tur bitince biten sayısı artar, ileri yeni tura geçer, son turda kalır", function () {
  var st = G.yeni();
  G.koy(st, cfg, 0, 0); assert.strictEqual(G.turBitti(st, cfg), false);
  G.ileri(st, cfg); assert.strictEqual(st.tur, 0, "bitmemiş turda ilerlemez");
  G.koy(st, cfg, 1, 1); assert.strictEqual(st.biten, 1);
  G.ileri(st, cfg); assert.strictEqual(st.tur, 1); assert.deepStrictEqual(Object.keys(st.yer), []);
  G.koy(st, cfg, 0, 1); assert.strictEqual(st.biten, 2);
  G.ileri(st, cfg); assert.strictEqual(st.tur, 1);
});

test("derslerdeki gruplama verisi: her kartın grubu var, ipucu var, metin kısa", function () {
  var dersler = [];
  box.BD.lesson = function (L) { dersler.push(L); };
  fs.readdirSync(path.join(ROOT, "content/lessons")).filter(function (f) { return /^\d.*\.js$/.test(f); }).forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons", f), "utf8"), box, { filename: f });
  });
  var n = 0;
  dersler.forEach(function (L) {
    [].concat(L.uygulama || []).forEach(function (U) { if (U.tur !== "grupla") return;
    U.turlar.forEach(function (T, i) {
      var yer = L.id + " tur " + (i + 1);
      assert.ok(T.baslik && T.ipucu, yer + ": başlık ve ipucu");
      assert.ok(T.gruplar.length >= 2 && T.gruplar.length <= 5, yer + ": 2-5 grup");
      T.gruplar.forEach(function (g, gi) { assert.ok(T.kartlar.some(function (k) { return k[1] === gi; }), yer + ": boş grup " + g); });
      T.kartlar.forEach(function (k) {
        assert.ok(k[1] >= 0 && k[1] < T.gruplar.length, yer + ": grup sırası " + k[0]);
        assert.ok(k[2], yer + ": ipucu yok " + k[0]);
        assert.ok(k[0].length <= 45, yer + ": kart metni uzun " + k[0]);
      });
      n++;
    });
    });
  });
  assert.ok(n > 0, "en az bir gruplama turu");
});
