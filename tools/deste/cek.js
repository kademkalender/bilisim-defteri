/* Slayt destesini PNG'ye çeker ve ders dosyasındaki slayt listesini yazar.
   Kullanım: node tools/deste/cek.js 6-1-1-yenilikci-bt [3]
     - tools/deste/desteler/<id>.js içindeki her görsel slayt başsız Chrome'la 1600×900 çekilir: content/img/<id>/NN-ad.png
     - "site" alanlı slaytlar (soru, eslestir...) çekilmez, ders dosyasına olduğu gibi yazılır.
     - content/lessons/<id>.js içinde "// DESTE-BASLA" ile "// DESTE-BITIR" arası slayt listesiyle değiştirilir (alt metinler slayttaki yazıdan).
     - İkinci argüman verilirse yalnızca o slayt çekilir.
   Yazı tipleri Google Fonts'tan gelir: çekim internet ister, site istemez. Chrome yolu BD_CHROME ile verilebilir. */
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process"), vm = require("vm");
var ROOT = path.join(__dirname, "..", "..");
var id = process.argv[2], yalniz = +process.argv[3] || 0;
if (!id) { console.error("Kullanım: node tools/deste/cek.js <ders-id> [slayt-no]"); process.exit(1); }

var ctx = { window: {}, document: { readyState: "loading", addEventListener: function () {} } };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "desteler", id + ".js"), "utf8"), ctx);
var D = ctx.window.DESTE;

var CHROME = [process.env.BD_CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/usr/bin/chromium"].filter(function (p) { return p && fs.existsSync(p); })[0];
if (!CHROME) { console.error("Chrome bulunamadı (BD_CHROME ile yol verin)"); process.exit(1); }

var dir = path.join(ROOT, "content/img", id);
fs.mkdirSync(dir, { recursive: true });
var iki = function (n) { return (n < 10 ? "0" : "") + n; };
var duz = function (s) { return String(s == null ? "" : s).replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); };
var cumle = function (s) { s = duz(s); return !s ? "" : /[.!?:…]["”]?$/.test(s) ? s : s + "."; };
var ustBuyuk = function (s) { return duz(s).toLocaleUpperCase("tr"); };

function altMetin(s) {
  var a = [];
  if (s.tip === "kapak") a.push((D.sinif || 6) + ". SINIF · BİLİŞİM TEKNOLOJİLERİ VE YAZILIM · " + D.hafta + ". HAFTA.", cumle(s.baslik), cumle(s.alt));
  else if (s.tip === "bolum") a.push(s.no ? s.no + "." : cumle(ustBuyuk(s.ust)), cumle(s.baslik), cumle(s.alt));
  else {
    if (s.ust) a.push(cumle(ustBuyuk(s.ust)));
    if (s.tip === "oz") a.push("ÖZ DEĞERLENDİRME. Bugün neler öğrendim?");
    if (s.baslik) a.push(cumle(s.baslik));
    (s.tanimlar || []).forEach(function (d) { a.push(cumle(d.t)); });
    (s.kartlar || s.adimlar || []).forEach(function (k) { a.push(cumle(k.b), cumle(k.p)); });
    [s.sol, s.sag].forEach(function (o) { if (o) { a.push(cumle(o.b), cumle(o.p)); (o.maddeler || []).forEach(function (m) { a.push(cumle(m)); }); } });
    (s.maddeler || []).forEach(function (m) { a.push(cumle(m)); });
    if (s.altEk) a.push(cumle(s.altEk));
    if (s.not) a.push(cumle(s.not));
  }
  // Düz tırnak çiftleri “…” olur (açılış tırnağı ters kalmasın)
  return a.filter(Boolean).join(" ").replace(/"([^"]*)"/g, "“$1”").replace(/"/g, "”");
}

var satirlar = [], url = "file:///" + path.join(__dirname, "deste.html").replace(/\\/g, "/");
D.slaytlar.forEach(function (s, i) {
  if (s.site) { satirlar.push("    " + JSON.stringify(s.site).replace(/"(\w+)":/g, "$1: ")); return; }
  var ad = iki(i + 1) + "-" + s.ad + ".png", out = path.join(dir, ad);
  var ek = (s.b ? ', b: "' + s.b + '"' : "") + (i === D.slaytlar.length - 1 ? ", end: true" : "");
  satirlar.push('    { img: "' + ad + '", alt: "' + altMetin(s) + '"' + ek + " }");
  if (yalniz && yalniz !== i + 1) return;
  cp.execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1600,900", "--virtual-time-budget=6000", "--screenshot=" + out, url + "?d=" + id + "&s=" + (i + 1)], { stdio: "ignore" });
  console.log(ad, Math.round(fs.statSync(out).size / 1024) + " KB");
});

// Eski numaralı görsellerden artakalanları sil (yalnızca bu destenin klasöründe, bu destede olmayan NN-*.png)
if (!yalniz) {
  var olan = D.slaytlar.map(function (s, i) { return s.site ? null : iki(i + 1) + "-" + s.ad + ".png"; });
  fs.readdirSync(dir).forEach(function (f) { if (/^\d\d-.*\.png$/.test(f) && olan.indexOf(f) < 0) { fs.unlinkSync(path.join(dir, f)); console.log("silindi:", f); } });
}

var ders = path.join(ROOT, "content/lessons", id + ".js");
if (fs.existsSync(ders)) {
  var src = fs.readFileSync(ders, "utf8"), m = /([ \t]*\/\/ DESTE-BASLA[^\n]*)\n[\s\S]*?([ \t]*\/\/ DESTE-BITIR)/.exec(src);
  if (m) { fs.writeFileSync(ders, src.replace(m[0], function () { return m[1] + "\n" + satirlar.join(",\n") + "\n" + m[2]; })); console.log("slayt listesi yazıldı:", path.relative(ROOT, ders)); }
  else console.log("ders dosyasında // DESTE-BASLA ... // DESTE-BITIR yok, liste yazılmadı");
}
