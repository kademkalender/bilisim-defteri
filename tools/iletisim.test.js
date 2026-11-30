/* assets/iletisim.js testleri. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var box = { console: console };
box.window = box;
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "assets/iletisim.js"), "utf8"), box, { filename: "assets/iletisim.js" });
var I = box.BD.iletisim;

test("her adımın bileşeni tanımlı, altı bileşen var", function () {
  var ids = I.PARTS.map(function (p) { return p[0]; });
  assert.strictEqual(ids.length, 6);
  I.STEPS.forEach(function (st) { assert.ok(ids.indexOf(st[0]) >= 0, st[0]); });
});

test("mesaj metni: başta boş, gürültüde kanaldan sonra bozuk", function () {
  assert.strictEqual(I.msgText(-1, false), "…");
  assert.strictEqual(I.msgText(1, true), I.msgText(1, false)); // gürültü kanalda başlar
  assert.notStrictEqual(I.msgText(2, true), I.msgText(2, false));
  assert.notStrictEqual(I.replyText(true), I.replyText(false));
});

test("bilgi satırı: başta yönerge, seçili bileşende tanım, gürültüde ayrı açıklama", function () {
  assert.ok(/Başlat/.test(I.info({ step: -1, noise: false, sel: "" })));
  assert.ok(/^Kanal: /.test(I.info({ step: 0, noise: false, sel: "kanal" })));
  assert.strictEqual(I.info({ step: 0, noise: true, sel: "" }), I.STEPS[0][1]); // gürültü 0. adımı değiştirmez
  assert.strictEqual(I.info({ step: 3, noise: true, sel: "" }), I.STEPS[3][2]);
});

test("oynat düğmesi: Başlat, Durdur, Devam et, Tekrar izle", function () {
  assert.strictEqual(I.playLabel({ step: -1, playing: false }), "Başlat");
  assert.strictEqual(I.playLabel({ step: 2, playing: true }), "Durdur");
  assert.strictEqual(I.playLabel({ step: 2, playing: false }), "Devam et");
  assert.strictEqual(I.playLabel({ step: I.STEPS.length - 1, playing: false }), "Tekrar izle");
});

test("işaretleme: durum öznitelikleri, altı bileşen düğmesi, seçili olan basılı", function () {
  var h = I.html({ step: 3, noise: true, sel: "alici" });
  assert.ok(/data-step="3" data-noise="1" data-sel="alici"/.test(h));
  assert.strictEqual((h.match(/class="is-part"/g) || []).length, 6);
  assert.ok(/data-part="alici" aria-pressed="true"/.test(h));
  assert.ok(/aria-pressed="true">Gürültüyü kaldır/.test(h));
  assert.ok(/aria-live="polite"/.test(h));
  assert.ok(/data-step="-1"/.test(I.html())); // durum verilmezse başta
});
