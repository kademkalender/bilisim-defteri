#!/usr/bin/env node
/* =====================================================================
   Bilişim Defterim — içerik doğrulama betiği
   Sitenin parçası değildir, npm paketi kullanmaz. Node'un yerleşik
   vm modülüyle program.js, plan.js, crossword.js, shuffle.js, oyun-core.js ve content/lessons/
   altındaki ders dosyalarını tarayıcıdaki gibi sırayla yükler ve
   ICERIK-REHBERI.md kurallarına göre kontrol eder.

   Kullanım: node tools/dogrula.js
   HATA varsa çıkış kodu 1, yoksa 0 döner. _SABLON.js atlanır.
   ===================================================================== */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = path.join(__dirname, "..");
var errors = [];
var warnings = [];

function err(file, msg) { errors.push({ file: file, msg: msg }); }
function warn(file, msg) { warnings.push({ file: file, msg: msg }); }

/* ---------- Sandbox: içerik dosyalarını tarayıcıdaki gibi yükle ---------- */
var sandbox = { console: console };
sandbox.window = sandbox;
vm.createContext(sandbox);

function loadFile(relPath) {
  var full = path.join(ROOT, relPath);
  var code = fs.readFileSync(full, "utf8");
  new vm.Script(code, { filename: relPath }).runInContext(sandbox);
}

loadFile("content/program.js");
loadFile("content/plan.js");
loadFile("assets/crossword.js");
loadFile("assets/shuffle.js");
loadFile("assets/oyun-core.js");
loadFile("assets/sim-core.js");

var lessonsDir = path.join(ROOT, "content/lessons");
var lessonFiles = fs.readdirSync(lessonsDir).filter(function (f) {
  return f.slice(-3) === ".js" && f !== "_SABLON.js";
});

var fileForId = {};
lessonFiles.forEach(function (f) {
  var relPath = "content/lessons/" + f;
  var before = Object.keys(sandbox.BD.lessons || {});
  loadFile(relPath);
  var after = Object.keys(sandbox.BD.lessons);
  var added = after.filter(function (id) { return before.indexOf(id) < 0; });
  var baseName = f.slice(0, -3);
  if (added.length !== 1) {
    err(relPath, "dosya tam olarak bir BD.lesson({...}) çağırmalı (bulunan: " + added.length + ")");
    return;
  }
  var id = added[0];
  fileForId[id] = relPath;
  if (id !== baseName) err(relPath, "ders id'si \"" + id + "\" dosya adıyla eşleşmiyor (beklenen: \"" + baseName + "\")");
});

var BD = sandbox.BD;
var indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

function findOutcome(code) {
  var grades = Object.keys(BD.program || {});
  for (var i = 0; i < grades.length; i++) {
    var themes = BD.program[grades[i]].themes || [];
    for (var j = 0; j < themes.length; j++) {
      var list = themes[j].outcomes;
      if (!list) continue;
      for (var k = 0; k < list.length; k++) if (list[k].code === code) return list[k];
    }
  }
  return null;
}

/* ---------- Sanal masaüstü senaryosu (lesson.sim) ---------- */
// HATA: eksik alan, bilinmeyen kontrol, çözümü olmayan ya da bitmeyen senaryo. UYARI: görev sayısı 5-8.
function checkSim(f, L, covers) {
  var C = sandbox.SimCore, sim = L.sim, tasks = sim.tasks || [], ids = {};
  if (!sim.start || typeof sim.start !== "object") err(f, "sim.start yok (başlangıç dosyaları)");
  if (tasks.length < 5 || tasks.length > 8) warn(f, "sim görev sayısı " + tasks.length + " (önerilen 5-8)");
  var walk = function (c, where) {
    if (!c || C.KNOWN.indexOf(c.type) < 0) return err(f, where + ": bilinmeyen kontrol türü \"" + (c && c.type) + "\" (geçerli: " + C.KNOWN.join(", ") + ")");
    if (c.type === "all") (c.of || []).forEach(function (x) { walk(x, where); });
    if (c.type === "answer" && (!c.options || typeof c.correct !== "number" || c.correct < 0 || c.correct >= c.options.length)) err(f, where + ": answer kontrolünde options/correct geçersiz");
  };
  tasks.forEach(function (t, i) {
    var where = "sim görev " + (i + 1) + (t.id ? " (" + t.id + ")" : "");
    ["id", "text", "b", "check", "hint"].forEach(function (k) { if (!t[k]) err(f, where + ": " + k + " alanı yok"); });
    if (t.id && ids[t.id]) err(f, where + ": id tekrar ediyor");
    ids[t.id] = true;
    if (t.b && covers.indexOf(t.b) < 0) err(f, where + ": b \"" + t.b + "\" dersin covers alanında yok");
    if (t.check) walk(t.check, where);
  });
  if (!sim.solution || !sim.solution.length) return err(f, "sim senaryosu var ama solution (çözüm adımları) yok");
  ["windows", "pardus"].forEach(function (os) {
    try {
      var r = C.play(sim, os);
      r.errors.forEach(function (e) { err(f, "sim çözümü (" + os + ") " + e); });
      if (r.idx < tasks.length) err(f, "sim çözümü (" + os + ") " + (r.idx + 1) + ". görevde takılıyor (" + tasks[r.idx].id + ")");
    } catch (e) { err(f, "sim çözümü (" + os + ") çalışmadı: " + e.message); }
  });
  if (C.advance(C.create(sim.start, "windows"), tasks, 0).idx > 0) err(f, "sim ilk görevi başlangıçta kendiliğinden tamamlanıyor");
}

/* ---------- Ders bazlı kontroller ---------- */
function checkLesson(f, L) {
  // HATA: outcome kodu program.js'te var mı
  if (!findOutcome(L.outcome)) err(f, "outcome kodu \"" + L.outcome + "\" program.js'te bulunamadı");

  var covers = L.covers || [];
  // yakinda: true -> yalnızca Sunum ve Deftere yaz hazır; etkinlik, test, bulmaca ve akış kontrolleri ders tamamlanınca açılır
  var soon = !!L.yakinda, only = !!L.sadeceSunum; // sadeceSunum: yalnızca Sunum, defter ve slayt sayısı kontrolleri yok
  if (soon && !L.testYok) warn(f, "yakinda: true, ders yarım (" + (L.activities ? "Mini test" : "Etkinlik ve Mini test") + " yok). Tamamlanınca bu alanı silin");

  // HATA: covers'taki her bileşen için en az bir slayt, bir defter maddesi, bir test sorusu
  var slideB = {}, nbB = {}, quizB = {};
  (L.slides || []).forEach(function (s) { if (s.b) slideB[s.b] = true; });
  (L.notebook || []).forEach(function (n) { if (n.b) nbB[n.b] = true; });
  (L.quiz || []).forEach(function (q) { if (q.b) quizB[q.b] = true; });
  covers.forEach(function (k) {
    if (!slideB[k]) err(f, "süreç bileşeni \"" + k + "\" için slayt (b alanı) yok");
    if (!nbB[k] && !only) err(f, "süreç bileşeni \"" + k + "\" için defter maddesi (b alanı) yok");
    if (!quizB[k] && !soon) err(f, "süreç bileşeni \"" + k + "\" için test sorusu (b alanı) yok");
  });

  // HATA/UYARI: slayt görselleri ve videosu (img/side/video) — alt metni zorunlu, dosya var mı, boyut
  (L.slides || []).forEach(function (s, i) {
    var file = s.img || s.side || s.video;
    if (!file) return;
    if (s.webm && !fs.existsSync(path.join(ROOT, "content/img", L.id, s.webm))) err(f, "slayt " + (i + 1) + ": WebM videosu bulunamadı (" + s.webm + ")");
    if (s.poster && !fs.existsSync(path.join(ROOT, "content/img", L.id, s.poster))) err(f, "slayt " + (i + 1) + ": video kapak görseli bulunamadı (" + s.poster + ")");
    if (!s.alt || !String(s.alt).trim()) {
      err(f, "slayt " + (i + 1) + ": img/side kullanılıyor ama alt metni yok");
    }
    var imgPath = path.join(ROOT, "content/img", L.id, file);
    if (!fs.existsSync(imgPath)) {
      err(f, "slayt " + (i + 1) + ": görsel dosyası bulunamadı (content/img/" + L.id + "/" + file + ")");
    } else {
      var size = fs.statSync(imgPath).size;
      if (size > 300 * 1024 && !s.video) { // video bu sınıra girmez
        warn(f, "slayt " + (i + 1) + ": görsel \"" + file + "\" " + Math.round(size / 1024) + " KB (önerilen ≤300 KB)");
      }
    }
  });

  // HATA: activities.lab/tahta/kagit dolu mu + b kapsamı + kagit.sheet
  // UYARI: adım sayısı 5-9, lab'da program/menü adımlarında pardus/windows
  var A = L.activities || {};
  (soon ? [] : ["lab", "tahta", "kagit"]).forEach(function (envKey) {
    var a = A[envKey];
    if (!a || !a.title || !a.goal || !a.steps || !a.steps.length) {
      err(f, "activities." + envKey + " dolu değil (title/goal/steps gerekli)");
      return;
    }
    var b = a.b || [];
    var missing = covers.filter(function (k) { return b.indexOf(k) < 0; });
    if (missing.length) err(f, "activities." + envKey + ".b şu bileşenleri kapsamıyor: " + missing.join(", "));

    if (envKey === "kagit" && (!a.sheet || !a.sheet.length)) err(f, "activities.kagit.sheet alanı yok");

    if (a.steps.length < 5 || a.steps.length > 9) warn(f, "activities." + envKey + " adım sayısı " + a.steps.length + " (önerilen 5-9)");

    if (envKey === "lab") {
      a.steps.forEach(function (st, i) {
        var text = typeof st === "string" ? st : (st.t || "");
        var hasOS = typeof st === "object" && st !== null && (st.pardus || st.windows);
        if (!hasOS && /program|menü|menu/i.test(text)) {
          warn(f, "activities.lab adım " + (i + 1) + ": program/menü açma geçiyor ama pardus/windows yönergesi yok (kontrol edin)");
        }
      });
    }
  });

  if (L.sim) checkSim(f, L, covers);

  // HATA: test sorularında cevap indeksi geçerli mi
  (L.quiz || []).forEach(function (q, i) {
    if (typeof q.a !== "number" || q.a < 0 || q.a >= (q.o || []).length) {
      err(f, "quiz sorusu " + (i + 1) + ": cevap indeksi (a: " + q.a + ") geçersiz");
    }
    // UYARI: ilk yanlışta ipucu, ikincide neden gösterilir (YAZIM-REHBERI.md)
    if (!q.hint) warn(f, "quiz sorusu " + (i + 1) + ": ipucu (hint) yok");
    if (!q.why) warn(f, "quiz sorusu " + (i + 1) + ": neden (why) yok");
  });

  // HATA: oyun kurulamıyor (assets/oyun-core.js, kurallar ICERIK-REHBERI.md)
  if (L.sort && L.story) err(f, "sort ve story birlikte olamaz: dersin tek oyunu olur");
  if (L.sort && !L.story) {
    var kind = L.sort.oyun || "balon";
    if (sandbox.GAME_KINDS.indexOf(kind) < 0) err(f, "sort.oyun bilinmiyor: " + kind + " (balon, yakala ya da bant)");
    L.sort.items.forEach(function (x, i) { if (!L.sort.cats[x.c]) err(f, "sort kartı " + (i + 1) + ": c grubu yok (" + x.c + ")"); });
    if (kind !== "bant" && sandbox.gameRounds(L.sort, L.id).length === 0) err(f, "oyun turu kurulamıyor: en az iki grupta 2'şer kart olmalı");
  }
  if (L.story) {
    var sc = L.story.scenes || [];
    if (!L.story.title || !L.story.intro || !L.story.end) err(f, "story: title, intro ve end dolu olmalı");
    if (sc.length < 3) err(f, "story: en az 3 sahne olmalı");
    sc.forEach(function (s, i) {
      var ch = s.choices || [], ok = ch.filter(function (c) { return c.ok; }).length;
      if (!s.text || !s.yer) err(f, "story sahne " + (i + 1) + ": text ve yer dolu olmalı");
      if (ch.length < 2 || ok !== 1) err(f, "story sahne " + (i + 1) + ": en az 2 seçenek ve tam 1 uygun seçim (ok: true) olmalı");
      ch.forEach(function (c, j) { if (!c.t || !c.res) err(f, "story sahne " + (i + 1) + " seçenek " + (j + 1) + ": t ve res dolu olmalı"); });
      if (ch.length && ch[0].ok && i > 0 && sc[i - 1].choices && sc[i - 1].choices[0].ok) warn(f, "story sahne " + (i + 1) + ": uygun seçim üst üste ilk sırada, yerini değiştir");
    });
  }

  if (L.crossword && L.crossword.length) {
    // HATA: temizlenince harf kaybeden kelime (boşluk, tire, tanınmayan harf)
    L.crossword.forEach(function (e) {
      var raw = String(e.a).normalize("NFC"), clean = sandbox.cwClean(raw);
      if (clean.length !== raw.length) {
        err(f, "bulmaca kelimesi \"" + e.a + "\" bulmacaya \"" + clean + "\" olarak giriyor (boşluk, tire ya da tanınmayan harf var)");
      }
    });

    // HATA: bulmacada yerleşmeyen kelime var mı
    var built = sandbox.buildCrossword(L.crossword);
    if (built.skipped && built.skipped.length) {
      err(f, "bulmacaya yerleşmeyen kelime(ler): " + built.skipped.map(function (w) { return w.a; }).join(", "));
    }

    // HATA: ızgaradaki 2+ harflik her dizi yerleştirilmiş bir kelime olmalı (ipucusuz harf dizisi olmasın)
    var placedKeys = built.words.map(function (w) { return w.dir + ":" + w.r + "," + w.c + ":" + w.a; });
    ["a", "d"].forEach(function (dir) {
      var dr = dir === "d" ? 1 : 0, dc = dir === "a" ? 1 : 0;
      for (var r = 0; r < built.rows; r++) for (var c = 0; c < built.cols; c++) {
        if (!built.cells[r + "," + c] || built.cells[(r - dr) + "," + (c - dc)]) continue;
        var run = "", rr = r, cc = c;
        while (built.cells[rr + "," + cc]) { run += built.cells[rr + "," + cc]; rr += dr; cc += dc; }
        if (run.length > 1 && placedKeys.indexOf(dir + ":" + r + "," + c + ":" + run) < 0) {
          err(f, "bulmaca ızgarasında ipucusuz harf dizisi: " + run + " (" + (dir === "a" ? "soldan sağa" : "yukarıdan aşağıya") + ", satır " + (r + 1) + " sütun " + (c + 1) + ")");
        }
      }
    });
  }

  // UYARI: ICERIK-REHBERI.md §4 ölçüleri
  var slideCount = (L.slides || []).length;
  if (!only && (slideCount < 7 || slideCount > 11)) warn(f, "slayt sayısı " + slideCount + " (önerilen 7-11)");
  var nbCount = (L.notebook || []).length;
  if (!only && (nbCount < 3 || nbCount > 5)) warn(f, "defter madde sayısı " + nbCount + " (önerilen 3-5)");
  var quizCount = (L.quiz || []).length;
  if (!soon && (quizCount < 3 || quizCount > 5)) warn(f, "test soru sayısı " + quizCount + " (önerilen 3-5)");
  var cwCount = (L.crossword || []).length;
  if (!soon && (cwCount < 6 || cwCount > 8)) warn(f, "bulmaca kelime sayısı " + cwCount + " (önerilen 6-8)");

  // UYARI: ders akışı toplamı 80 dk
  var total = 0;
  (L.flow || []).forEach(function (step) { if (typeof step.m === "number") total += step.m; });
  if (!soon && total !== 80) warn(f, "ders akışı toplamı " + total + " dk (beklenen 80 dk)");

  // UYARI: U+1F900 ve sonrası yeni emojiler (2015+), eski Windows ve Pardus'ta kutu görünebilir
  var newEmoji = JSON.stringify(L).match(/[\u{1F900}-\u{1FAFF}]/gu);
  if (newEmoji) warn(f, "eski sistemlerde görünmeyebilecek emoji: " + newEmoji.join(" ") + " (ICERIK-REHBERI.md §3)");
}

Object.keys(BD.lessons).forEach(function (id) {
  checkLesson(fileForId[id] || (id + ".js"), BD.lessons[id]);
});

/* ---------- plan.js kontrolleri ---------- */
Object.keys(BD.plan || {}).forEach(function (grade) {
  var f = "content/plan.js", planned = {};
  BD.plan[grade].forEach(function (entry) {
    // Etkinlik haftası (Code Week, dönem sonu): tema, kazanım ve ders yok, öğrenciye not gösterilir
    if (entry.event) {
      if (entry.outcome || entry.theme || entry.lesson) err(f, grade + ". sınıf " + entry.w + ". hafta: etkinlik haftasında theme, outcome ve lesson olmaz");
      if (!entry.note) err(f, grade + ". sınıf " + entry.w + ". hafta: etkinlik haftasının note alanı boş");
      return;
    }
    [entry.outcome].concat(entry.also || []).forEach(function (code) {
      planned[code] = true;
      if (!findOutcome(code)) err(f, grade + ". sınıf " + entry.w + ". hafta: outcome kodu \"" + code + "\" program.js'te bulunamadı");
      else if (code.split(".")[2] !== String(entry.theme)) err(f, grade + ". sınıf " + entry.w + ". hafta: " + code + " kodu " + entry.theme + ". temaya ait değil");
    });
  });
  // Temanın hafta sayısı = ders saati / 2, her öğrenme çıktısı bir haftada
  BD.program[grade].themes.forEach(function (t) {
    var n = BD.plan[grade].filter(function (x) { return x.theme === t.no; }).length;
    if (t.hours && n * 2 !== t.hours) warn(f, grade + ". sınıf " + t.no + ". tema: " + t.hours + " ders saati ama " + n + " hafta");
    (t.outcomes || []).forEach(function (o) { if (!planned[o.code]) warn(f, grade + ". sınıf: " + o.code + " hiçbir haftada yok"); });
  });
  BD.plan[grade].forEach(function (entry) {
    if (!entry.lesson) return;
    if (!BD.lessons[entry.lesson]) {
      err(f, grade + ". sınıf " + entry.w + ". hafta: lesson id \"" + entry.lesson + "\" bulunamadı");
      return;
    }
    var scriptTag = "content/lessons/" + entry.lesson + ".js";
    if (indexHtml.indexOf(scriptTag) < 0) {
      err(f, grade + ". sınıf " + entry.w + ". hafta: \"" + scriptTag + "\" index.html'e <script> olarak eklenmemiş");
    }
  });
});

/* ---------- Sonuçlar ---------- */
console.log("Bilişim Defterim doğrulama\n");
if (errors.length) {
  console.log("HATA (" + errors.length + "):");
  errors.forEach(function (e) { console.log("  ✗ " + e.file + ": " + e.msg); });
}
if (warnings.length) {
  console.log((errors.length ? "\n" : "") + "UYARI (" + warnings.length + "):");
  warnings.forEach(function (w) { console.log("  ⚠ " + w.file + ": " + w.msg); });
}
if (!errors.length && !warnings.length) console.log("Hata ya da uyarı yok, her şey tamam.");
console.log("\nToplam: " + errors.length + " hata, " + warnings.length + " uyarı.");
process.exit(errors.length ? 1 : 0);
