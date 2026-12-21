/* assets/puanli.js testleri (durum işlemleri) ve derslerdeki yarışma verisinin denetimi. Çalıştırma: node --test tools/puanli.test.js */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
["assets/uyg.js", "assets/puanli.js"].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), box, { filename: f }); });
var P = box.BD.puanli;
var cfg = { sure: 60, sorular: [{ q: "1", opts: ["a", "b", "c", "d"], ok: 1 }, { q: "2", opts: ["a", "b", "c", "d"], ok: 0 }] };

test("hızlı doğru cevap çok puan, yanlış 0; aynı soruya ikinci cevap sayılmaz", function () {
  var st = P.basla(P.yeni(), ["Ada"], 0);
  assert.strictEqual(P.kalan(st, cfg, 10000), 50);
  var c = P.cevapla(st, cfg, 1, 10000);
  assert.strictEqual(c.ok, true); assert.strictEqual(c.puan, 500 + Math.round(500 * 50 / 60));
  assert.strictEqual(P.cevapla(st, cfg, 0, 11000), null);
  P.ileri(st, cfg, 20000); assert.strictEqual(st.q, 1);
  assert.strictEqual(P.cevapla(st, cfg, 3, 21000).puan, 0);
  P.ileri(st, cfg, 22000); assert.strictEqual(st.q, 2);
  assert.strictEqual(P.dogru(st), 1); assert.strictEqual(P.toplam(st), c.puan);
});

test("iki öğrenci: önce biri bütün soruları çözer, sonra sıra öbürüne geçer", function () {
  var st = P.basla(P.yeni(), ["Ada", "Can"], 0), N = cfg.sorular.length;
  P.cevapla(st, cfg, 1, 1000); P.ileri(st, cfg, 2000); P.cevapla(st, cfg, 0, 3000); P.ileri(st, cfg, 4000);
  assert.strictEqual(st.q, N); assert.ok(P.siradaBiri(st, N)); assert.ok(!P.hepsiBitti(st, N));
  assert.strictEqual(st.sonuc[0].ad, "Ada"); assert.strictEqual(st.sonuc[0].dogru, 2);
  P.siraGec(st, N, 10000); assert.strictEqual(st.o, 1); assert.strictEqual(st.q, 0); assert.strictEqual(st.cevap.length, 0);
  assert.strictEqual(P.kalan(st, cfg, 10000), 60, "süre ikinci öğrenci başlayınca işler");
  P.cevapla(st, cfg, 3, 11000); P.ileri(st, cfg, 12000); P.cevapla(st, cfg, 0, 13000); P.ileri(st, cfg, 14000);
  assert.ok(P.hepsiBitti(st, N)); assert.strictEqual(st.sonuc[1].ad, "Can"); assert.strictEqual(st.sonuc[1].dogru, 1);
  assert.strictEqual(st.sonuc[0].dogru, 2, "ilk öğrencinin sonucu korunur");
});

test("2. öğrenci sorular2 varsa onu çözer", function () {
  var c2 = { sure: 60, sorular: cfg.sorular, sorular2: [{ q: "x", opts: ["a", "b", "c", "d"], ok: 3 }, { q: "y", opts: ["a", "b", "c", "d"], ok: 2 }] };
  var st = P.basla(P.yeni(), ["Ada", "Can"], 0);
  assert.strictEqual(P.setOf(c2, 0), c2.sorular);
  P.cevapla(st, c2, 1, 1000); P.ileri(st, c2, 2000); P.cevapla(st, c2, 0, 3000); P.ileri(st, c2, 4000);
  P.siraGec(st, 2, 5000); assert.strictEqual(P.setOf(c2, st.o), c2.sorular2);
  assert.strictEqual(P.cevapla(st, c2, 3, 6000).ok, true, "ikinci setin doğru şıkkı");
  assert.strictEqual(P.setOf(cfg, 1), cfg.sorular, "sorular2 yoksa aynı sorular");
});

test("ad denetimi: ilk ad zorunlu, ikinci boş olabilir, aynı ad olmaz", function () {
  assert.strictEqual(P.adHata("", "").alan, 0);
  assert.strictEqual(P.adHata("Ada", ""), null);
  assert.strictEqual(P.adHata("Ada", "Can"), null);
  assert.strictEqual(P.adHata("İrem", "irem").alan, 1);
});

test("süre dolunca cevap 0 puan sayılır, cevapsız soruda ilerlenmez", function () {
  var st = P.basla(P.yeni(), ["Can"], 0);
  P.ileri(st, cfg, 5000); assert.strictEqual(st.q, 0, "cevap yokken ilerlemez");
  var c = P.cevapla(st, cfg, 1, 61000);
  assert.strictEqual(c.ok, false); assert.strictEqual(c.sec, null); assert.strictEqual(c.puan, 0);
});

test("araştırmacı görevi: konu rastgele, son adım iki kutu dolunca sayılır", function () {
  var g = { konular: [{ t: "a", ara: "x" }, { t: "b", ara: "y" }], adimlar: [{ t: "1" }, { t: "2" }, { t: "3" }] };
  assert.strictEqual(P.gorevYeni(g, 0).i, 0); assert.strictEqual(P.gorevYeni(g, 0.99).i, 1); assert.strictEqual(P.gorevYeni(g, 1).i, 1);
  var gs = P.gorevYeni(g, 0); gs.tik = [true, true];
  assert.strictEqual(P.gorevBitti(gs, g), false);
  gs.bilgi = "Kamera yüzün görüntüsünü alır."; gs.site = "  ";
  assert.strictEqual(P.gorevBitti(gs, g), false, "site adı boş");
  gs.site = "Vikipedi"; assert.strictEqual(P.gorevBitti(gs, g), true);
});

test("derslerdeki puanli verisi: dört şık, geçerli ok, soru metni", function () {
  var dir = path.join(ROOT, "content/lessons"), n = 0;
  fs.readdirSync(dir).filter(function (f) { return /\.js$/.test(f) && f[0] !== "_"; }).forEach(function (f) {
    var L; var b2 = { BD: { lesson: function (x) { L = x; } } }; vm.createContext(b2);
    try { vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), b2); } catch (e) { return; }
    var U = L && [].concat(L.uygulama || []).filter(function (u) { return u.tur === "puanli"; })[0];
    if (!U) return;
    n++;
    U.sorular.forEach(function (Q, i) {
      assert.ok(Q.q, f + " " + i + ": soru"); assert.strictEqual(Q.opts.length, 4, f + " " + i + ": dört şık");
      assert.ok(Q.ok >= 0 && Q.ok < 4, f + " " + i + ": ok");
    });
    if (U.sorular2) {
      assert.strictEqual(U.sorular2.length, U.sorular.length, f + ": sorular2 aynı sayıda");
      U.sorular2.forEach(function (Q, i) {
        assert.ok(Q.q, f + " 2." + i + ": soru"); assert.strictEqual(Q.opts.length, 4, f + " 2." + i + ": dört şık");
        assert.ok(Q.ok >= 0 && Q.ok < 4, f + " 2." + i + ": ok");
        assert.notStrictEqual(Q.q, U.sorular[i].q, f + " 2." + i + ": ilk setten farklı");
      });
    }
    var G = U.gorev;
    if (G) {
      assert.ok(G.konular.length >= 2, f + ": görevde en az iki konu");
      G.konular.forEach(function (K, i) { assert.ok(K.t && K.ara, f + " konu " + i + ": t ve ara"); });
      assert.ok(G.adimlar.length >= 2 && G.adimlar.every(function (A) { return A.t; }), f + ": görev adımları");
    }
  });
  assert.ok(n >= 1, "en az bir ders puanli kullanıyor");
});
