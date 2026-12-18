/* assets/defter-sayfa.js testleri. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/defter-sayfa.js"), "utf8"), box, { filename: "assets/defter-sayfa.js" });
var D = box.BD.defterSayfa;

test("başlıklar sırayla numaralanır, sütunların içindekiler de sayılır", function () {
  var h = D.govde([{ h: "Bir" }, { cols: [[{ h: "İki" }], [{ alt: "Ara" }]] }, { h: "Üç" }]);
  assert.deepStrictEqual(h.match(/a4-no">\d+\./g).map(function (x) { return x.slice(-2, -1); }), ["1", "2", "3"]);
  assert.ok(h.indexOf("<h4>Ara</h4>") > 0);
});

test("sayfa: başlık kaçışlı, article.a4", function () {
  var h = D.html("E-posta <ve> iletişim", [{ p: "x" }]);
  assert.ok(/^<article class="a4"><h2 class="a4-title">E-posta &lt;ve&gt; iletişim<\/h2>/.test(h));
});

test("terim listesi, adres ve tablo", function () {
  var h = D.govde([{ dl: [["Kanal", "Yol"]] }, { adres: [["ali", "kullanıcı adı"], ["@", ""]] }, { tablo: { bas: ["Bölüm", "Görevi"], satir: [["Kime", "Asıl alıcı"]] } }]);
  assert.ok(h.indexOf("<dt>Kanal:</dt> <dd>Yol</dd>") > 0);
  assert.ok(h.indexOf("<b>ali</b><small>kullanıcı adı</small>") > 0);
  assert.ok(h.indexOf('<th scope="row">Kime</th><td>Asıl alıcı</td>') > 0);
});

test("11. hafta dersinin defter sayfası çizilir", function () {
  var L = null, b2 = { console: console };
  b2.window = b2; b2.BD = { lesson: function (o) { L = o; } };
  vm.createContext(b2);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons/6-3-2-iletisim-eposta.js"), "utf8"), b2);
  var h = D.html(L.title, L.defterSayfa);
  assert.strictEqual((h.match(/<h3>/g) || []).length, 5);
  assert.ok(h.indexOf("gmail") > 0 && h.indexOf("ornekposta") < 0);
});

test("metin sütunu başlık ve madde listesi olarak çizilir", function () {
  var h = D.govde([{ cols: [["<b>Olumlu</b>", "Hızlı iletişim"], ["<b>Olumsuz</b>", "Bağımlılık"]] }]);
  assert.ok(h.indexOf("<h4><b>Olumlu</b></h4><ul><li>Hızlı iletişim</li></ul>") > 0);
  assert.ok(h.indexOf("<li>Bağımlılık</li>") > 0);
});
