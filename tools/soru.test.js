/* assets/soru.js testleri. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/soru.js"), "utf8"), box, { filename: "assets/soru.js" });
var S = box.BD.soru;
var q = { opts: ["Kanal", "Gürültü", "Geri bildirim", "Alıcı"], ok: 1, why: "Gürültü iletişimi bozar." };

test("başta: dört şık düğmesi, harfler A-D, yönerge, gerekçe gizli", function () {
  var h = S.html(q);
  assert.strictEqual((h.match(/<button/g) || []).length, 4);
  assert.deepStrictEqual(h.match(/aria-hidden="true">[A-D]</g).map(function (x) { return x.slice(-2, -1); }), ["A", "B", "C", "D"]);
  assert.ok(h.indexOf(S.START) > 0);
  assert.ok(h.indexOf("Gürültü iletişimi bozar") < 0);
  assert.ok(!/disabled/.test(h));
});

test("yanlış şık: kırmızı ve kapalı, tekrar dene", function () {
  var h = S.html(q, { wrong: [0] });
  assert.ok(/class="sr-opt no" data-i="0" disabled/.test(h));
  assert.ok(h.indexOf(S.WRONG) > 0);
});

test("doğru şık: yeşil, ötekiler soluk, gerekçe doğru harfle", function () {
  var h = S.html(q, { done: true });
  assert.ok(/class="sr-opt ok" data-i="1"/.test(h));
  assert.strictEqual((h.match(/sr-opt dim/g) || []).length, 3);
  assert.ok(h.indexOf("<b>Doğru cevap B.</b> Gürültü iletişimi bozar.") > 0);
});

test("ders soruları: dört şık, doğru şık sınırda, gerekçe dolu", function () {
  var L = [];
  var b2 = { console: console, BD: { lesson: function (x) { L.push(x); } } };
  b2.window = b2;
  vm.createContext(b2);
  fs.readdirSync(path.join(ROOT, "content/lessons")).filter(function (f) { return /\.js$/.test(f) && f[0] !== "_"; }).forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons", f), "utf8"), b2, { filename: f });
  });
  var n = 0;
  L.forEach(function (d) { (d.slides || []).forEach(function (s) {
    if (!s.soru) return; n++;
    assert.strictEqual(s.soru.opts.length, 4, d.id);
    assert.ok(s.soru.ok >= 0 && s.soru.ok < 4, d.id);
    assert.ok(s.soru.why && s.h, d.id);
  }); });
  assert.ok(n >= 3); // 11. hafta: her bölümden bir soru
});
