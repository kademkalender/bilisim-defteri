/* assets/eslestir.js testleri. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
["assets/shuffle.js", "assets/eslestir.js"].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), box, { filename: f }); });
var E = box.BD.eslestir;
var ex = { text: "Durum", pairs: [["Gönderen", "Elif"], ["Alıcı", "Teyzesi"], ["Mesaj", "Teşekkür"], ["Kanal", "İnternet"]] };

test("kart sırası karışık ama aynı tohumla hep aynı", function () {
  var a = Array.from(E.order(4, "x")), b = Array.from(E.order(4, "x"));
  assert.deepStrictEqual(a, b);
  assert.deepStrictEqual(a.slice().sort(), [0, 1, 2, 3]);
  assert.notDeepStrictEqual(a, [0, 1, 2, 3]); // cevaplar etiketlerle aynı sırada gelmez
});

test("bilgi satırı: başta yönerge, arada sayı, sonda kutlama, mesaj öncelikli", function () {
  assert.strictEqual(E.info(4, 0), E.START);
  assert.strictEqual(E.info(4, 2), "4 kutudan 2 tanesi doldu.");
  assert.strictEqual(E.info(4, 4), E.DONE);
  assert.strictEqual(E.info(4, 2, E.WRONG), E.WRONG);
});

test("işaretleme: her etiket için bir kutu, her cevap için bir kart, iç içe düğme yok", function () {
  var h = E.html(ex, "x");
  assert.strictEqual((h.match(/class="em-slot/g) || []).length, 4);
  assert.strictEqual((h.match(/class="em-chip/g) || []).length, 4);
  assert.ok(!/<button[^>]*>[^<]*<button/.test(h));
  assert.ok(/aria-live="polite"/.test(h));
  assert.ok(/class="em-reset" hidden/.test(h)); // başta Baştan başla yok
});

test("dolu kutu: cevap kutuda, kart havuzda yok, hepsi dolunca all sınıfı", function () {
  var h = E.html(ex, "x", { done: [0] });
  assert.ok(/class="em-slot ok" data-i="0" aria-label="Gönderen: Elif" disabled>Elif<\/button>/.test(h));
  assert.strictEqual((h.match(/class="em-chip/g) || []).length, 3);
  assert.ok(/class="eslestir all"/.test(E.html(ex, "x", { done: [0, 1, 2, 3] })));
});
