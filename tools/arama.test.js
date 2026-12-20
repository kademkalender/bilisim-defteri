/* assets/arama.js testleri (sorgu çözme, operatörler, şartlar) ve derslerdeki arama görevlerinin çözülebilirliği. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
["assets/uyg.js", "assets/arama.js"].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), box, { filename: f }); });
var A = box.BD.arama;
var S = [
  { id: "a", baslik: "Güneş Enerjisi Nedir", url: "www.bilim.ornek.org/a", ozet: "güneş panelleri" },
  { id: "b", baslik: "Güneş Gözlüğü Fiyatları", url: "www.dukkan.com/b", ozet: "uygun fiyat" },
  { id: "c", baslik: "Güneş Enerjisi Ders Notu", url: "www.meb.gov.tr/c.pdf", tur: "pdf", ozet: "ders notu" },
  { id: "d", baslik: "Rüzgâr Enerjisi", url: "www.bilim.ornek.org/d", ozet: "türbin" },
  { id: "e", baslik: "Enerji Haberi", url: "www.haber.com/e", ozet: "GÜNEŞ ENERJİSİ santrali" }
];
var ids = function (q) { return JSON.parse(JSON.stringify(A.ara(S, q).liste)); };

test("kelimeler: en az biri geçmeli, çok geçen önce gelir; Türkçe büyük harf ve şapka", function () {
  assert.deepStrictEqual(ids("güneş enerjisi"), ["a", "c", "e", "b", "d"]);
  assert.deepStrictEqual(ids("rüzgar"), ["d"], "şapkasız yazınca da bulur");
  assert.deepStrictEqual(ids("RÜZGÂR"), ["d"]);
  assert.deepStrictEqual(ids("   "), []);
});

test("operatörler: tırnak, eksi, site:, filetype:, OR", function () {
  assert.deepStrictEqual(ids('"güneş enerjisi"'), ["a", "c", "e"]);
  assert.deepStrictEqual(ids('"güneş enerjisi" -haber'), ["a", "c"]);
  assert.deepStrictEqual(ids("güneş -fiyat"), ["a", "c", "e"]);
  assert.deepStrictEqual(ids("güneş site:gov.tr"), ["c"]);
  assert.deepStrictEqual(ids("güneş site:meb.gov.tr"), ["c"], "alt alan adı");
  assert.deepStrictEqual(ids("güneş site:v.tr"), [], "alan adının yarısı uymaz");
  assert.deepStrictEqual(ids("enerji filetype:pdf"), ["c"]);
  assert.deepStrictEqual(ids('"güneş enerjisi" OR "rüzgar enerjisi"'), ["a", "c", "d", "e"]);
  assert.deepStrictEqual(ids("site:bilim.ornek.org"), ["a", "d"], "yalnız süzgeç");
  assert.deepStrictEqual(ids("-güneş"), ["d"], "yalnız eksi");
  var op = A.coz('"x" -y site:z filetype:pdf a OR b').op;
  assert.deepStrictEqual(JSON.parse(JSON.stringify(op)), { tirnak: true, eksi: true, site: true, filetype: true, or: true });
  assert.ok(!A.coz("a or b").op.or, "küçük harf or operatör değil");
});

test("güvenilir mi işaretleme: hepsi işaretlenmeden sonuç yok, sonra işaret kilitlenir", function () {
  var cfg = { sonuclar: [{ id: "x", guvenilir: true }, { id: "y", guvenilir: false }] }, st = A.yeni();
  A.isaretle(st, "x", true);
  assert.deepStrictEqual(A.isaretsiz(st, cfg), ["y"]);
  assert.strictEqual(A.degerlendir(st, cfg), null);
  assert.ok(!A.sart(st, { tip: "degerlendirildi" }));
  A.isaretle(st, "y", true);
  var r = A.degerlendir(st, cfg);
  assert.strictEqual(r.dogru, 1); assert.strictEqual(r.toplam, 2);
  assert.ok(A.sart(st, { tip: "degerlendirildi" }));
  A.isaretle(st, "y", false); assert.strictEqual(st.isaret.y, true, "sonuçtan sonra değişmez");
});

test("şartlar: sonuç ve açma", function () {
  var cfg = { sonuclar: S }, st = A.yeni();
  assert.ok(!A.sart(st, { tip: "sonuc" }), "aramadan önce sağlanmaz");
  A.sorgula(st, cfg, "güneş site:gov.tr");
  assert.ok(A.sart(st, { tip: "sonuc", op: ["site"], icerir: ["c"], icermez: ["a"], enCok: 1 }));
  assert.ok(!A.sart(st, { tip: "sonuc", op: ["tirnak"] }));
  A.sorgula(st, cfg, "yokböylebirşey");
  assert.ok(!A.sart(st, { tip: "sonuc", icermez: ["a"] }), "boş sonuç sayılmaz");
  A.ac(st, "c"); assert.ok(A.sart(st, { tip: "acildi", id: "c" }));
  var iki = { tip: "acildi", ids: ["c", "d", "e"], en: 2 };
  assert.ok(!A.sart(st, iki), "üçünden yalnızca biri açıldı");
  A.ac(st, "e"); assert.ok(A.sart(st, iki), "üçünden ikisi açıldı");
});

var dersler = [];
box.BD.lesson = function (L) { dersler.push(L); };
fs.readdirSync(path.join(ROOT, "content/lessons")).filter(function (f) { return /^\d.*\.js$/.test(f); }).forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons", f), "utf8"), box, { filename: f });
});

test("derslerdeki arama görevleri: cevap anahtarıyla hepsi sırayla sağlanıyor", function () {
  var n = 0;
  dersler.forEach(function (L) {
    [].concat(L.uygulama || []).forEach(function (u) { if (u.tur !== "arama") return;
    var st = A.yeni(), idler = u.sonuclar.map(function (r) { return r.id; });
    u.gorevler.forEach(function (g, i) {
      var yer = L.id + " görev " + (i + 1);
      assert.ok(g.metin && g.ipucu && g.sart && g.cozum, yer + ": metin, ipucu, şart, cevap anahtarı");
      (g.sart.icerir || []).concat(g.sart.icermez || [], g.sart.id ? [g.sart.id] : [], g.sart.ids || []).forEach(function (id) { assert.ok(idler.indexOf(id) >= 0, yer + ": sonuç yok " + id); });
      assert.ok(!A.sart(st, g.sart), yer + ": başta zaten sağlanmış olmamalı");
      g.cozum.forEach(function (a) {
        if (a.ara) A.sorgula(st, u, a.ara); if (a.ac) A.ac(st, a.ac);
        if (a.isaret) Object.keys(a.isaret).forEach(function (id) { A.isaretle(st, id, a.isaret[id]); });
        if (a.degerlendir) assert.strictEqual(A.degerlendir(st, u).dogru, u.sonuclar.length, yer + ": cevap anahtarı hepsini doğru işaretlemeli");
      });
      assert.ok(A.sart(st, g.sart), yer + ": cevap anahtarından sonra şart sağlanmıyor (" + JSON.stringify(st.liste) + ")");
      n++;
    });
    if (u.degerlendir) u.sonuclar.forEach(function (r) { assert.strictEqual(typeof r.guvenilir, "boolean", L.id + " " + r.id + ": guvenilir"); assert.ok(r.neden, L.id + " " + r.id + ": neden"); });
    });
  });
  assert.ok(n > 0, "en az bir arama görevi");
});

test("10. hafta destesindeki sonuç sayıları benzetimle aynı", function () {
  var L = dersler.filter(function (x) { return x.id === "6-3-1-ileri-arama"; })[0]; if (!L) return;
  var say = function (q) { return A.ara(L.uygulama.sonuclar, q).liste.length; };
  assert.deepStrictEqual([say("güneş enerjisi"), say('"güneş enerjisi"'), say('"güneş enerjisi" -fiyat'), say('"güneş enerjisi" site:gov.tr'), say('"güneş enerjisi" filetype:pdf')], [13, 10, 8, 4, 2]);
});
