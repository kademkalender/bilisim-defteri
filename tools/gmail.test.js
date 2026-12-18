/* assets/gmail.js testleri. Çalıştırma: node --test tools/ */
var test = require("node:test"), assert = require("node:assert");
var vm = require("vm"), fs = require("fs"), path = require("path");

var ROOT = path.join(__dirname, ".."), box = { console: console };
box.window = box;
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/gmail.js"), "utf8"), box, { filename: "assets/gmail.js" });
var G = box.BD.gmail;
var O = { ben: "bilisim.ogrencisi@gmail.com", ogretmen: "bilisim.ogretmenim@ornekposta.com", arkadas: "sinif.arkadasim@ornekposta.com", dosyalar: ["iletisim-odevi.pdf", "notlarim.txt"], img: "x/", bugun: new Date(2026, 10, 30, 10, 5) };
var hedef = function (st) { return G.ADIM[st.adim].hedef(st, O); };

test("açılış: Gmail hazır, öğretmenin görevi en üstte, rehber 1. adımda Oluştur'u gösterir", function () {
  var st = G.yeni(O);
  assert.strictEqual(st.kutu[st.kutu.length - 1].kimdenAdres, O.ogretmen);
  assert.strictEqual(st.adim, 0); assert.strictEqual(hedef(st), ".gml-compose");
  var h = G.html(st, O);
  assert.ok(h.indexOf("mail.google.com") > 0 && h.indexOf("gm-rehber") > 0 && h.indexOf("Adım 1 / 11") > 0);
  assert.ok(h.indexOf("accounts.google.com/signup") < 0);
});

test("rehberin bütün adımları sırayla geçilir", function () {
  var st = G.yeni(O);
  G.olustur(st); G.ilerle(st, O); assert.strictEqual(hedef(st), '[data-r="kime"]');
  st.ara.kime = O.ogretmen; G.adresEkle(st, "kime"); G.ilerle(st, O); assert.strictEqual(hedef(st), '[data-a="ccAc"]');
  st.yaz.ccAcik = true; G.ilerle(st, O); assert.strictEqual(hedef(st), '[data-r="cc"]');
  st.ara.cc = O.arkadas + " "; G.adresEkle(st, "cc"); G.ilerle(st, O); assert.strictEqual(hedef(st), '[data-r="konu"]');
  G.devam(st, O); assert.match(st.uyar, /Konu/); assert.strictEqual(hedef(st), '[data-r="konu"]');
  st.yaz.konu = "Ödevim"; G.devam(st, O); assert.strictEqual(hedef(st), ".gmc textarea");
  st.yaz.govde = "Merhaba öğretmenim"; G.devam(st, O); assert.strictEqual(hedef(st), '[data-a="secici"]');
  st.yaz.secici = true; G.ilerle(st, O); assert.strictEqual(hedef(st), '[data-a="ekle"][data-v="iletisim-odevi.pdf"]');
  st.yaz.ekler.push(O.dosyalar[0]); G.ilerle(st, O); assert.strictEqual(hedef(st), ".gmc-send");
  G.gonder(st, O); G.ilerle(st, O); assert.strictEqual(hedef(st), null); assert.ok(!G.bitti(st));
  G.teslim(st); G.ilerle(st, O);
  var c = st.kutu[st.kutu.length - 1]; assert.ok(c.tamam && /Eline sağlık/.test(c.govde));
  assert.strictEqual(hedef(st), '[data-a="ac"][data-v="' + c.id + '"]');
  G.ac(st, c.id); G.ilerle(st, O); assert.ok(G.bitti(st));
  assert.ok(G.html(st, O).indexOf("Tebrikler") > 0);
});

test("yanlış adres yazılınca rehber geçmez, uyarır", function () {
  var st = G.yeni(O); G.olustur(st); G.ilerle(st, O);
  st.ara.kime = "baska@gmail.com"; G.adresEkle(st, "kime"); G.ilerle(st, O);
  assert.strictEqual(st.adim, 1);
  assert.match(G.html(st, O), /öğretmeninin adresi değil/);
});

test("gönderme: alıcı yok, bozuk adres, konusuz onay", function () {
  var st = G.yeni(O); G.olustur(st);
  G.gonder(st, O); assert.strictEqual(st.yaz.hata, "En az bir alıcı belirtin.");
  st.ara.kime = "ogretmen@"; G.gonder(st, O); assert.match(st.yaz.hata, /tanınmadı/);
  st.yaz.kime = [O.ogretmen]; G.gonder(st, O); assert.strictEqual(st.yaz.sor, true);
  G.gonder(st, O, true); assert.strictEqual(st.yaz, null);
  assert.ok(st.bekleyen && !st.bekleyen.tamam && /konu yazmayı/.test(st.bekleyen.govde));
});

test("serbest denemede: öğretmen yalnızca Cc'deyse Kime eksik; hiç yoksa cevap gelmez", function () {
  var st = G.yeni(O); st.rehber = false; G.olustur(st);
  st.yaz.kime = [O.arkadas]; st.yaz.cc = [O.ogretmen]; st.yaz.konu = "a"; st.yaz.govde = "b"; st.yaz.ekler = ["x"];
  G.gonder(st, O); assert.match(st.bekleyen.govde, /Kime kutusuna/);
  G.olustur(st); st.yaz.kime = ["baska@gmail.com"]; st.yaz.konu = "a"; st.yaz.govde = "b";
  G.gonder(st, O); assert.strictEqual(st.bekleyen, null);
});

test("11. hafta dersinde gmail alanı ve üç ortam", function () {
  var L = null, b2 = { console: console };
  b2.window = b2; b2.BD = { lesson: function (x) { L = x; } };
  vm.createContext(b2);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "content/lessons/6-3-2-iletisim-eposta.js"), "utf8"), b2);
  assert.ok(/@gmail\.com$/.test(L.gmail.ben), "ben");
  // Öğretmen ve arkadaş uydurma alan adında: gerçek birinin Gmail adresi olmasın
  ["ogretmen", "arkadas"].forEach(function (k) { assert.ok(/@ornekposta\.com$/.test(L.gmail[k]), k); });
  assert.ok(L.gmail.dosyalar.length);
  ["lab", "tahta", "kagit"].forEach(function (e) { assert.ok(L.activities[e].steps.length, e); });
  assert.ok(fs.existsSync(path.join(ROOT, "content/img", L.id, "gm-gmail.png")));
});
