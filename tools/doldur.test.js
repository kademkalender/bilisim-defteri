/* assets/doldur.js testleri (durum işlemleri) ve derslerdeki boşluk doldurma verisinin denetimi. Çalıştırma: node --test tools/doldur.test.js */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
["assets/uyg.js", "assets/doldur.js"].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), box, { filename: f }); });
var D = box.BD.doldur;
var cfg = { alanlar: [{ id: "a", etiket: "A" }, { id: "k", etiket: "Karar", sec: ["Doğru", "Yanlış"] }] };

test("boşluklar dolunca bitti; boşluk ya da seçenek dışı değer dolu sayılmaz", function () {
  var st = D.yeni(cfg);
  assert.strictEqual(D.bitti(st, cfg), false);
  D.yaz(st, "a", "   "); assert.strictEqual(D.dolu(st, cfg.alanlar[0]), false);
  D.yaz(st, "a", "site"); D.yaz(st, "k", "Belki"); assert.strictEqual(D.bitti(st, cfg), false);
  D.yaz(st, "k", "Yanlış"); assert.strictEqual(D.bitti(st, cfg), true);
  D.yaz(st, "yok", "x"); assert.strictEqual("yok" in st.v, false, "tanımsız alan eklenmez");
});

test("eski kayıt yüklenir, bozuk değerler boş sayılır", function () {
  var st = D.yeni(cfg, { a: "kayıtlı", k: 5 });
  assert.strictEqual(st.v.a, "kayıtlı"); assert.strictEqual(st.v.k, "");
});

test("derslerdeki doldur verisi: benzersiz id, etiket, en çok 6 boşluk, sec en az 2 seçenek", function () {
  var dir = path.join(ROOT, "content/lessons"), n = 0;
  fs.readdirSync(dir).filter(function (f) { return /\.js$/.test(f) && f[0] !== "_"; }).forEach(function (f) {
    var L; var b2 = { BD: { lesson: function (x) { L = x; } } }; vm.createContext(b2);
    try { vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), b2); } catch (e) { return; }
    if (!L || !L.uygulama || L.uygulama.tur !== "doldur") return;
    n++; var A = L.uygulama.alanlar, ids = {};
    assert.ok(A.length > 0 && A.length <= 6, f + ": 1-6 boşluk");
    A.forEach(function (a) { assert.ok(a.id && !ids[a.id], f + ": id benzersiz"); ids[a.id] = 1; assert.ok(a.etiket, f + ": etiket"); if (a.sec) assert.ok(a.sec.length >= 2, f + ": sec"); });
  });
  assert.ok(n >= 1, "en az bir ders doldur kullanıyor");
});
