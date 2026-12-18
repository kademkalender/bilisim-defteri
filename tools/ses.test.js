/* assets/ses.js testleri (klip işlemleri, şartlar) ve derslerdeki ses görevlerinin çözülebilirliği. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
["assets/uyg.js", "assets/ses.js"].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), box, { filename: f }); });
var S = box.BD.ses;
var cfg = { kaynaklar: {
  konusma: { ad: "Konuşma", tur: "ses", sure: 10, gurultu: true, isaretler: [{ kb: 4, ks: 5, ad: "öksürük" }] },
  muzik: { ad: "Müzik", tur: "muzik", sure: 12 },
  zil: { ad: "Zil", tur: "efekt", sure: 2 }
}, baslangic: [{ kaynak: "konusma", bas: 0 }] };

test("bölge silme: klip ikiye ayrılır, sağdaki parça sola kayar, aynı izdeki sonraki klip de kayar", function () {
  var st = S.yeni(cfg);
  var ikinci = S.ekle(st, cfg, "konusma", 10);
  var c = st.k[0];
  S.secimYap(st, c.id, 5, 4); // ters sürükleme de çalışır
  assert.deepStrictEqual(JSON.parse(JSON.stringify(st.secim)), { a: 4, b: 5 });
  assert.ok(S.bolgeSil(st));
  var p = st.k.filter(function (x) { return x !== ikinci; }).sort(function (a, b) { return a.bas - b.bas; });
  assert.strictEqual(p.length, 2);
  assert.deepStrictEqual([p[0].kb, p[0].ks, p[0].bas], [0, 4, 0]);
  assert.deepStrictEqual([p[1].kb, p[1].ks, p[1].bas], [5, 10, 4]);
  assert.strictEqual(ikinci.bas, 9, "sonraki klip 1 sn sola kaydı");
  assert.strictEqual(S.toplamSure(st), 19);
  assert.ok(S.sart(st, { tip: "cikarildi", kaynak: "konusma", kb: 4, ks: 5 }) === false, "ikinci kopyada öksürük duruyor");
});

test("baştan ve sondan silme, bölme ve klip silme", function () {
  var st = S.yeni(cfg), c = st.k[0];
  S.secimYap(st, c.id, 0, 2); S.bolgeSil(st);
  assert.deepStrictEqual([c.kb, c.ks, c.bas], [2, 10, 0]);
  S.secimYap(st, c.id, 7, 8); S.bolgeSil(st);
  assert.deepStrictEqual([c.kb, c.ks], [2, 9]);
  S.sec(st, c.id); assert.ok(S.bol(st, 3)); assert.strictEqual(st.k.length, 2);
  assert.ok(!S.bol(st, 50), "çizgi klibin dışındaysa bölmez");
  S.klipSil(st); assert.strictEqual(st.k.length, 1);
});

test("ekleme: oynatma çizgisi boşsa oraya, doluysa izin sonuna", function () {
  var st = S.yeni(cfg);
  st.bas = 3; var a = S.ekle(st, cfg, "konusma");
  assert.strictEqual(a.bas, 10, "konuşma izi 3. saniyede dolu: sona eklenir");
  var m = S.ekle(st, cfg, "muzik"); assert.strictEqual(m.iz, 1); assert.strictEqual(m.bas, 3);
  var z = S.ekle(st, cfg, "zil"); assert.strictEqual(z.iz, 2);
});

test("şartlar: gürültü, seviye, solma, sıra, süre, dışa aktarma, ölçütler", function () {
  var c2 = JSON.parse(JSON.stringify(cfg));
  c2.olcutler = [{ metin: "Müzik kısık", sart: { tip: "seviye", kaynak: "muzik", enCok: 0.4 } }];
  var st = S.yeni(c2);
  assert.ok(!S.sart(st, { tip: "gurultu", kaynak: "konusma" }, c2));
  S.sec(st, st.k[0].id); S.ayarla(st, "azalt", true);
  assert.ok(S.sart(st, { tip: "gurultu", kaynak: "konusma" }, c2));
  var m = S.ekle(st, c2, "muzik", 0);
  assert.ok(!S.sart(st, { tip: "seviye", kaynak: "muzik", enCok: 0.4 }, c2));
  S.ayarla(st, "seviye", 0.4); S.ayarla(st, "gir", true);
  assert.ok(S.sart(st, { tip: "seviye", kaynak: "muzik", enCok: 0.4 }, c2));
  assert.ok(S.sart(st, { tip: "solma", kaynak: "muzik", yon: "gir" }, c2));
  var z = S.ekle(st, c2, "zil", 0);
  assert.ok(!S.sart(st, { tip: "sira", once: "zil", sonra: "konusma" }, c2));
  S.tasi(st, st.k[0].id, 2);
  assert.ok(S.sart(st, { tip: "sira", once: "zil", sonra: "konusma" }, c2));
  assert.ok(!S.sart(st, { tip: "sure", enCok: 11 }, c2), "müzik 12 sn");
  assert.ok(!S.sart(st, { tip: "degerlendir" }, c2), "ölçütler açılmadan sayılmaz");
  st.degerlendirdi = true; assert.ok(S.sart(st, { tip: "degerlendir" }, c2));
  S.disaAktar(st, "  ", "mp3"); assert.ok(!S.sart(st, { tip: "disa" }, c2), "adsız dosya olmaz");
  S.disaAktar(st, "duyuru", "wav"); assert.ok(!S.sart(st, { tip: "disa", bicim: "mp3" }, c2));
  assert.ok(S.sart(st, { tip: "disa" }, c2));
  assert.ok(z && m);
});

test("dalga biçimi her seferinde aynı ve 0-1 arasında", function () {
  var K = cfg.kaynaklar.konusma;
  for (var t = 0; t < 10; t += 0.1) { var g = S.genlik(K, t, false); assert.ok(g >= 0 && g <= 1); assert.strictEqual(g, S.genlik(K, t, false)); }
  assert.ok(S.genlik(K, 4.5, false) > 0.6, "öksürük yüksek");
});

// Derslerdeki ses görevleri: her görevin şartı, bir öğrencinin yapacağı işlemlerle sırayla sağlanabiliyor mu?
test("derslerdeki ses görevleri: cevap anahtarıyla hepsi sırayla sağlanıyor", function () {
  var dersler = [], TURLER = ["oynat", "secili", "gurultu", "cikarildi", "eklendi", "seviye", "solma", "sira", "disa", "sure", "degerlendir"];
  box.BD.lesson = function (L) { dersler.push(L); };
  fs.readdirSync(path.join(ROOT, "content/lessons")).filter(function (f) { return /^\d.*\.js$/.test(f); }).forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons", f), "utf8"), box, { filename: f });
  });
  var n = 0;
  dersler.forEach(function (L) {
    var u = L.uygulama; if (!u || u.tur !== "ses") return;
    var st = S.yeni(u);
    var bul = function (k, sonuncu) { var l = st.k.filter(function (c) { return c.kaynak === k; }).sort(function (a, b) { return a.bas - b.bas; }); return l[sonuncu ? l.length - 1 : 0]; };
    (u.olcutler || []).forEach(function (o) { assert.ok(TURLER.indexOf(o.sart.tip) >= 0, L.id + ": ölçüt şartı " + o.sart.tip); });
    u.gorevler.forEach(function (g, i) {
      var yer = L.id + " görev " + (i + 1);
      assert.ok(g.metin && g.ipucu && g.sart && g.cozum, yer + ": metin, ipucu, şart, cevap anahtarı");
      assert.ok(TURLER.indexOf(g.sart.tip) >= 0, yer + ": bilinmeyen şart " + g.sart.tip);
      assert.ok(g.metin.length <= 90, yer + ": görev metni kısa olmalı");
      if (g.sart.kaynak) assert.ok(u.kaynaklar[g.sart.kaynak], yer + ": kaynak yok");
      assert.ok(!S.sart(st, g.sart, u), yer + ": başta zaten sağlanmış olmamalı");
      g.cozum.forEach(function (a) {
        if (a.oynat) st.oynatildi = true;
        if (a.sec) S.sec(st, bul(a.sec).id);
        if (a.secSon) S.sec(st, bul(a.secSon, true).id);
        if (a.secim) S.secimYap(st, st.sec, a.secim[0], a.secim[1]);
        if (a.sil) S.bolgeSil(st);
        if (a.klipSil) S.klipSil(st);
        if (a.cizgi != null) st.bas = a.cizgi;
        if (a.bol != null) S.bol(st, a.bol);
        if (a.ekle) S.ekle(st, u, a.ekle);
        if (a.tasi != null) S.tasi(st, st.sec, a.tasi);
        if (a.ayar) S.ayarla(st, a.ayar[0], a.ayar[1]);
        if (a.olcut) st.degerlendirdi = true;
        if (a.disa) S.disaAktar(st, a.disa[0], a.disa[1]);
      });
      assert.ok(S.sart(st, g.sart, u), yer + ": cevap anahtarından sonra şart sağlanmıyor");
      n++;
    });
  });
  assert.ok(n > 0, "en az bir ses görevi");
});
