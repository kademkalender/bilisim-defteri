/* assets/tablo.js testleri (durum işlemleri, formül, şartlar) ve derslerdeki tablo görevlerinin çözülebilirliği. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
["assets/uyg.js", "assets/tablo.js"].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), box, { filename: f }); });
var T = box.BD.tablo;
var cfg = { veri: { A1: "Spor", B1: "Kişi", A2: "Futbol", B2: "12", A3: "Voleybol", B3: "7", A4: "Yüzme", B4: "5", A5: "Basketbol", B5: "9" } };

test("formüller: TOPLA, ORTALAMA, MAK, MİN, BAĞ_DEĞ_SAY, dört işlem, küçük harf ve İngilizce adlar", function () {
  var st = T.yeni(cfg);
  T.yaz(st, "B7", "=TOPLA(B2:B5)"); assert.strictEqual(T.deger(st, "B7"), 33);
  T.yaz(st, "B8", "=ortalama(b2:b5)"); assert.strictEqual(T.metin(st, "B8"), "8,25");
  T.yaz(st, "B9", "=mak(B2:B5)"); assert.strictEqual(T.deger(st, "B9"), 12);
  T.yaz(st, "C2", "=min(B2:B5)"); assert.strictEqual(T.deger(st, "C2"), 5, "küçük harf min → MİN");
  T.yaz(st, "C3", "=SUM(B2;B3)"); assert.strictEqual(T.deger(st, "C3"), 19);
  T.yaz(st, "C4", "=BAĞ_DEĞ_SAY(A1:B5)"); assert.strictEqual(T.deger(st, "C4"), 4, "yalnızca sayılar sayılır");
  T.yaz(st, "C5", "=(B2+B3)*2-B4/5"); assert.strictEqual(T.deger(st, "C5"), 37);
});

test("ondalık virgül ve hatalar", function () {
  var st = T.yeni({ veri: { A1: "2,5", A2: "0" } });
  T.yaz(st, "B1", "=A1*2"); assert.strictEqual(T.deger(st, "B1"), 5);
  T.yaz(st, "B2", "=A1/A2"); assert.strictEqual(T.deger(st, "B2"), "#BÖL/0!");
  T.yaz(st, "B3", "=TOPLAM(A1:A2)"); assert.strictEqual(T.deger(st, "B3"), "#AD?");
  T.yaz(st, "B4", "=A1+"); assert.strictEqual(T.deger(st, "B4"), "#DEĞER!");
  T.yaz(st, "C1", "=C2"); T.yaz(st, "C2", "=C1"); assert.ok(/^#/.test(T.deger(st, "C1")), "döngü hata verir");
});

test("sıralama satırları birlikte taşır, toplam satırına dokunmaz", function () {
  var st = T.yeni(cfg); T.yaz(st, "B7", "=TOPLA(B2:B5)");
  T.sirala(st, 1, true);
  assert.deepStrictEqual(["A2", "A3", "A4", "A5"].map(function (a) { return T.metin(st, a); }), ["Futbol", "Basketbol", "Voleybol", "Yüzme"]);
  assert.deepStrictEqual(["B2", "B3", "B4", "B5"].map(function (a) { return T.deger(st, a); }), [12, 9, 7, 5]);
  assert.strictEqual(T.deger(st, "B7"), 33);
  assert.ok(T.sart(st, { tip: "sirali", sutun: "B", azalan: true }));
  assert.ok(!T.sart(st, { tip: "sirali", sutun: "B", azalan: false }));
  T.sirala(st, 0, false); assert.strictEqual(T.metin(st, "A2"), "Basketbol", "Türkçe alfabe sırası");
});

test("grafik verisi: varsayılan A-B, seçili iki sütunlu alan başlığıyla", function () {
  var st = T.yeni(cfg);
  var g = T.grafikVerisi(st); assert.deepStrictEqual(Array.from(g.deger), [12, 7, 5, 9]); assert.strictEqual(g.baslik, "Kişi");
  st.bas = "A1"; st.sec = "B3"; g = T.grafikVerisi(st);
  assert.deepStrictEqual(Array.from(g.etiket), ["Futbol", "Voleybol"]); assert.strictEqual(g.baslik, "Kişi");
  T.grafikEkle(st, "pasta"); assert.ok(T.sart(st, { tip: "grafik", grafik: "pasta" })); assert.ok(!T.sart(st, { tip: "grafik", grafik: "sutun" }));
});

test("şartlar: sec, deger, dolu, formul, kalin", function () {
  var st = T.yeni(cfg);
  st.sec = "C3"; assert.ok(T.sart(st, { tip: "sec", hucre: "c3" }));
  assert.ok(T.sart(st, { tip: "deger", hucre: "A2", esit: "futbol" }));
  assert.ok(T.sart(st, { tip: "dolu", alan: "B2:B5" })); assert.ok(!T.sart(st, { tip: "dolu", alan: "C2:C3" }));
  T.yaz(st, "B6", "=B2+B3+B4+B5"); assert.ok(!T.sart(st, { tip: "formul", hucre: "B6", fonk: "TOPLA", deger: 33 }), "TOPLA kullanılmadı");
  T.yaz(st, "B6", "=TOPLA(B2:B5)"); assert.ok(T.sart(st, { tip: "formul", hucre: "B6", fonk: "TOPLA", deger: 33 }));
  T.yaz(st, "B6", "33"); assert.ok(!T.sart(st, { tip: "formul", hucre: "B6", fonk: "TOPLA" }), "elle yazılan sayı formül değil");
  T.kalinYap(st, ["A1", "B1"]); assert.ok(T.sart(st, { tip: "kalin", alan: "A1:B1" }));
  T.kalinYap(st, ["A1", "B1"]); assert.ok(!T.sart(st, { tip: "kalin", hucre: "A1" }), "ikinci kez basınca kalın kalkar");
});

// Derslerdeki tablo görevleri: her görevin şartı, bir öğrencinin yapacağı işlemlerle sırayla sağlanabiliyor mu?
test("derslerdeki tablo görevleri: şart türleri geçerli, cevap anahtarıyla hepsi sırayla sağlanıyor", function () {
  var dersler = [];
  box.BD.lesson = function (L) { dersler.push(L); };
  fs.readdirSync(path.join(ROOT, "content/lessons")).filter(function (f) { return /^\d.*\.js$/.test(f); }).forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons", f), "utf8"), box, { filename: f });
  });
  var n = 0;
  dersler.forEach(function (L) {
    var u = L.uygulama; if (!u || u.tur !== "tablo") return;
    var st = T.yeni(u);
    u.gorevler.forEach(function (g, i) {
      var yer = L.id + " görev " + (i + 1);
      assert.ok(g.metin && g.ipucu && g.sart, yer + ": metin, ipucu, şart");
      assert.ok(!T.sart(st, g.sart), yer + ": başta zaten sağlanmış olmamalı");
      assert.ok(g.cozum, yer + ": cevap anahtarı (cozum) yok");
      g.cozum.forEach(function (a) {
        if (a.sec) { var p = a.sec.split(":"); st.bas = p[0]; st.sec = p[1] || p[0]; }
        if (a.yaz) Object.keys(a.yaz).forEach(function (h) { T.yaz(st, h, a.yaz[h]); });
        if (a.kalin) T.kalinYap(st, T.alan(a.kalin));
        if (a.sirala) T.sirala(st, T.ayir(a.sirala + "1").c, !!a.azalan);
        if (a.grafik) T.grafikEkle(st, a.grafik);
      });
      assert.ok(T.sart(st, g.sart), yer + ": cevap anahtarından sonra şart sağlanmıyor");
      n++;
    });
  });
  assert.ok(n > 0, "en az bir tablo görevi");
});
