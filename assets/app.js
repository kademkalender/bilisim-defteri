/* =====================================================================
   Bilişim Defterim — uygulama
   - İnternetsiz çalışır: tüm içerik content/ klasöründeki .js dosyalarından gelir (fetch yok).
   - Sayfalar adres çubuğundaki # ile seçilir: #home, #sinif-5, #ders-<id>, #hakkimizda, #sinav, #kazanimlar, #kagitlar, #ogretmen, #yazdir-<id>
   - Ayarlar (rol, sınıf, sınıf ortamı, işletim sistemi, internet) tarayıcıda saklanır.
   - Rol: öğretmen ve öğrenci aynı siteyi farklı görür. Şifre yok, bu bir güvenlik değil düzen ayrımıdır.
   ===================================================================== */
(function () {
  "use strict";
  var BD = window.BD;

  /* ---------- Yardımcılar ---------- */
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("bd:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("bd:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var S = Object.assign({}, BD.defaults, store.get("settings", {}));
  // Öğretmen rolü siteden kapatıldı: rol seçimi ve Öğretmen düğmesi yok, site hep öğrenci olarak açılır.
  // Öğretmen sayfaları (ders planı, kazanım haritası, kâğıtlar, sınıf ayarları) kodda duruyor; geri açmak için bu satırı kaldırın.
  S.role = "ogrenci";
  // Oyun, Mini test ve Bulmaca bölümleri derste işlevsiz bulundu, kapalı: derste yalnızca Sunum, Deftere yaz ve Etkinlik.
  // Kodları ve ders dosyalarındaki içerikleri duruyor; geri açmak için true yapın.
  var EK_BOLUM = false;
  var saveSettings = function () { store.set("settings", S); };
  var isStudent = function () { return S.role === "ogrenci"; };
  // Öğrenci kendi bilgisayarındadır: ortam hep laboratuvar, işletim sistemi bilgisayarın kendisinden.
  // Öğretmenin ayarları öğrencinin bilgisayarına ulaşmaz.
  var envNow = function () { return isStudent() ? "lab" : S.env; };
  // Öğretmen ayarı öğrenci bilgisayarına ulaşmaz. Okul bilgisayarları Windows, Linux ise Pardus (tahta).
  var osNow = function () { return !isStudent() ? S.os : /linux/i.test(navigator.platform) && !/android/i.test(navigator.userAgent) ? "pardus" : "windows"; };
  // Hareket açık mı: Sınıf ayarları'ndaki ayar ve sistemin "hareketi azalt" tercihi. CSS aynı iki koşula ayrıca bakar.
  var motionOn = function () { return S.motion !== "reduced" && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };
  var applyMotion = function () { document.documentElement.classList.toggle("anim", S.motion !== "reduced"); };
  // Sınıfı kaldırıp yeniden ekler ki CSS animasyonu baştan oynasın. Sadece kullanıcı bir şeye basınca çağrılır.
  var flash = function (el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  // Kutlama: öğenin ortasından 12 parça konfeti, 1 sn sonra silinir. Ekran okuyucudan gizli.
  var CONFETTI = ["#1E4FA3", "#B8480A", "#FFD23F", "#157A4C", "#5B3FB5", "#0B7169"];
  var celebrate = function (el) {
    if (!motionOn()) return;
    var c = document.createElement("span"), h = "";
    for (var i = 0; i < 12; i++) h += '<i style="transform:rotate(' + i * 30 + 'deg)"><b style="background:' + CONFETTI[i % 6] + '"></b></i>';
    c.className = "confetti"; c.setAttribute("aria-hidden", "true"); c.innerHTML = h; el.appendChild(c);
    setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 1000);
  };
  var norm = function (s) { return String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, ""); };

  // Öğrenci ilerlemesini siler: act:<id>:<ortam>, nb:<id>, cw:<id>, quiz:<id>, quiz:<id>:t, sinav:<id>, sim:<id>, oyun:<id>, sort:<id> (eski sınıflandırma oyunu), uyg:<id>, uyg:<id>:<parça> (çok parçalı etkinlik), puanli:<id> (puanlı yarışma), puanli-gorev:<id> (araştırmacı görevi), son açılan ders (last). lessonId yoksa tüm dersler.
  // Ayarlar (settings, big, printOpts) bu öneklerle başlamadığı için hiç dokunulmaz.
  function clearProgress(lessonId) {
    var keys = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "", m = /^bd:(act|nb|nbA4|gm|cw|quiz|sinav|sim|oyun|sort|uyg|puanli|puanli-gorev):(.+)$/.exec(k);
        if (k === "bd:last" && (!lessonId || store.get("last") === lessonId)) keys.push(k);
        if (!m) continue;
        var id = m[1] === "act" || /:t$/.test(m[2]) || (m[1] === "uyg" && /:\d+$/.test(m[2])) ? m[2].replace(/:[^:]*$/, "") : m[2]; // quiz:<id>:t sayacın bitiş anı
        if (!lessonId || id === lessonId) keys.push(k);
      }
      keys.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
    return keys.length;
  }

  function outcome(code) {
    var g = code.split(".")[1];
    var th = (BD.program[g] || { themes: [] }).themes;
    for (var i = 0; i < th.length; i++) {
      var list = th[i].outcomes || [];
      for (var j = 0; j < list.length; j++) if (list[j].code === code) return list[j];
    }
    return null;
  }
  function lessonById(id) { return Object.prototype.hasOwnProperty.call(BD.lessons, id) ? BD.lessons[id] : null; }
  function theme(g, no) { return BD.program[g].themes[no - 1]; }
  function lessonsFor(code) { return Object.keys(BD.lessons).map(function (k) { return BD.lessons[k]; }).filter(function (l) { return l.outcome === code; }); }
  var ICON = BD.icons; // assets/ikonlar.js
  var sq = function (k, color) { return '<span class="sq-sm" style="background:' + color + '">' + icon(k) + '</span>'; };
  var icon = function (k) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + '</svg>'; };
  var envLabel = function () { var e = BD.envs[S.env]; return icon(e.icon) + " " + e.short; };
  var osLabel = function () { return osNow() === "pardus" ? "Pardus" : "Windows"; };

  /* ---------- Ana sayfa: sınıf seçimi ve temalara bölünmüş hafta listesi ---------- */
  var WEEKS = 37; // plandaki en büyük hafta numarası: 5. sınıfta programın 34 haftası ve 3 etkinlik haftası (6. sınıf 36)
  function lastLesson() { var id = store.get("last", null); return id ? lessonById(id) : null; }
  function planCodes(p) { return p.outcome ? [p.outcome].concat(p.also || []) : []; } // etkinlik haftasında kod yok
  // Satır açılınca: öğrenci derse giriş düğmesini, öğretmen kazanım, düğmeler ve ders akışını görür
  function weekDetail(p) {
    var L = p.lesson ? lessonById(p.lesson) : null;
    if (isStudent()) return '<div class="row"><a class="btn primary" href="#ders-' + L.id + '">Derse gir</a></div>';
    var head = planCodes(p).map(function (c) { var o = outcome(c); return '<p><span class="tag code">' + c + '</span> ' + esc(o ? o.title : "") + '</p>'; }).join("");
    if (!L) return head + '<p class="hint">Bu haftanın dersi henüz hazır değil.</p>';
    if (L.yakinda) return head + '<div class="row"><a class="btn primary" href="#ders-' + L.id + '">Derse git</a></div><p class="hint">' + (L.testYok ? 'Bu derste Sunum, Deftere yaz ve Etkinlik var.' : 'Bu derste şimdilik Sunum, Deftere yaz' + (L.activities ? ' ve Etkinlik' : '') + ' hazır.') + '</p>';
    return head + '<div class="row"><a class="btn primary" href="#ders-' + L.id + '">Derse git</a><a class="btn" href="#yazdir-' + L.id + '">' + icon("yazdir") + ' Çalışma kâğıdı</a></div>' +
      '<details class="wk-flow"><summary>Ders akışı (' + esc(L.duration) + ')</summary>' + flowHtml(L) + '</details>';
  }
  // Hazır satır açılır. Öğrencide hazır olmayan satırda açılacak bir şey yoktur.
  function weekRow(x) {
    var name = '<span><b class="wk">' + x.w + '. hafta</b> · ' + esc(x.title) + '</span>';
    if (x.event) return '<li data-w="' + x.w + '"><div class="week soon">' + name + '<span class="row"><span class="tag">Özel hafta</span></span></div></li>';
    var tags = '<span class="row">' + (isStudent() ? "" : planCodes(x).map(function (c) { return '<span class="tag code">' + c + '</span>'; }).join("")) + (x.lesson ? '<span class="tag ready">Hazır</span>' : '<span class="tag soon">Yakında</span>') + '</span>';
    if (isStudent() && !x.lesson) return '<li data-w="' + x.w + '"><div class="week soon">' + name + tags + '</div></li>';
    var SL = x.lesson && lessonById(x.lesson);
    if (SL && SL.sadeceSunum) return '<li data-w="' + x.w + '"><a class="week" href="#ders-' + SL.id + '">' + name + tags.replace(/<\/span>$/, '<span aria-hidden="true">→</span></span>') + '</a></li>'; // açılacak bir şey yok: satır doğrudan sunumu açar
    return '<li data-w="' + x.w + '"><details class="week-d"><summary class="week' + (x.lesson ? "" : " soon") + '">' + name + tags + '</summary><div class="week-body">' + weekDetail(x) + '</div></details></li>';
  }
  var CHEV = '<span class="chev" aria-hidden="true"></span>';
  // Aramadan seçilen hafta: kapalı tema ya da dönem açılır, satır ekrana gelir
  function showWeek(w) {
    var li = $('#wkList li[data-w="' + w + '"]'); if (!li) return;
    li.closest("details.unit").open = true;
    var d = $("details.week-d", li), row = $(".week", li);
    if (d) d.open = true; else if (row.tagName !== "A") row.tabIndex = -1; // bağlantı satırı zaten odaklanır
    row.classList.add("week-hit");
    row.focus({ preventScroll: true });
    row.scrollIntoView({ block: "center" });
  }
  /* Öğrenci: "Bu hafta" kartı. Hafta MEB takviminden (content/plan.js → BD.calendar, assets/hafta.js) hesaplanır,
     öğretmen "7. haftayı açın" deyince öğrenci oklarla önceki ya da sonraki haftaya geçer. */
  var shownWeek = {}; // sınıf → şeritte seçilen hafta. Bellekte durur, sayfa yenilenince bu haftaya döner.
  var stripAt = {}, STRIP = 11; // sınıf → şeritte görünen ilk haftanın sırası; şeritte aynı anda 11 hafta, dar ekranda (560 px ve altı) 5
  function stripSize() { return window.innerWidth <= 560 ? 5 : 11; }
  // 2. dönemin ilk öğretim haftası (takvimde term2 yoksa 0: dönem ayrımı yapılmaz)
  function term2Week() {
    var c = BD.calendar; if (!c || !c.term2 || !window.schoolWeek) return 0;
    var p = c.term2.split("-"); return window.schoolWeek(new Date(+p[0], +p[1] - 1, +p[2]), c).w;
  }
  // Hafta şeridi: ilk açılışta ve hafta şerit dışından seçilince (Son hazır ders) seçili hafta ortalanır.
  // Bir sayfa dönem sınırını geçmez; ‹ › dönem içinde 11 hafta, dönemin ucunda öbür döneme geçer.
  // Şeritteki sıranın dönemi: [ilk sıra, son sıra + 1, ad]. Takvimde 2. dönem yoksa tek parça.
  function stripTerm(plan, at) {
    var b = plan.map(function (x) { return x.w; }).indexOf(term2Week());
    return b <= 0 ? [0, plan.length, ""] : at < b ? [0, b, "1. dönem"] : [b, plan.length, "2. dönem"];
  }
  function stripMove(plan, at, dir) {
    STRIP = stripSize();
    var t = stripTerm(plan, at);
    if (dir > 0) return at + STRIP < t[1] ? Math.min(at + STRIP, t[1] - STRIP) : t[1];
    return at > t[0] ? Math.max(at - STRIP, t[0]) : Math.max(0, t[0] - STRIP);
  }
  function weekStrip(g, plan, sel, nowW) {
    STRIP = stripSize();
    var n = plan.length, idx = plan.map(function (x) { return x.w; }).indexOf(sel), at = stripAt[g];
    var t = stripTerm(plan, at == null ? idx : at);
    if (at == null) at = idx - Math.floor(STRIP / 2);
    at = stripAt[g] = Math.max(t[0], Math.min(at, t[1] - STRIP));
    var term = t[2];
    // Dönemin ucundaki ok öbür döneme geçer (yalnızca ‹ ›; dönem adı üstteki düğmelerde)
    var page = function (dir) {
      var off = dir < 0 ? at === 0 : at + STRIP >= n, cross = dir < 0 ? at === t[0] && t[0] > 0 : at + STRIP >= t[1] && t[1] < n, to = dir < 0 ? "1. dönem" : "2. dönem";
      return '<button type="button" class="wk-page" data-page="' + dir + '" aria-label="' + (cross ? to + 'e geç' : (dir < 0 ? "Önceki" : "Sonraki") + ' haftalar') + '"' + (off ? " disabled" : "") + '><b>' + (dir < 0 ? "‹" : "›") + '</b></button>';
    };
    // Dönem düğmeleri (katalog: Seçim düğmesi): basınca şerit o dönemin ilk haftasına gider
    var b2 = plan.map(function (x) { return x.w; }).indexOf(term2Week());
    var terms = term ? '<div class="wk-term" role="group" aria-label="Dönem">' + [["1. dönem", 0], ["2. dönem", b2]].map(function (d) {
      return '<button type="button" class="chip-btn" data-term="' + d[1] + '" aria-pressed="' + (term === d[0]) + '">' + d[0] + '</button>';
    }).join("") + '</div>' : "";
    return terms + '<div class="wk-strip" role="group" aria-label="' + (term ? term + " haftaları" : "Haftalar") + '">' + page(-1) + plan.slice(at, Math.min(at + STRIP, t[1])).map(function (x) {
      var ready = x.lesson && lessonById(x.lesson), now = x.w === nowW;
      return '<button type="button" class="wk-chip' + (ready ? "" : x.event ? " event" : " soon") + (now ? " now" : "") + '" data-wk="' + x.w + '" aria-pressed="' + (x.w === sel) + '"' + (ready ? ' style="--c:var(--theme-' + x.theme + ')"' : "") +
        ' aria-label="' + x.w + '. hafta: ' + esc(x.title) + (now ? ", takvime göre bu hafta" : "") + (ready ? "" : x.event ? ", özel hafta" : ", sunumu ders haftasından önce eklenecek") + '">' + (now ? '<span class="wk-maskot" aria-hidden="true"><img src="assets/maskot.webp" alt=""></span>' : "") + '<b>' + x.w + '</b><small>' + (now ? "bu hafta" : x.event ? "özel" : "hafta") + '</small></button>';
    }).join("") + page(1) + '</div>';
  }
  function nowWeek() { return BD.calendar && window.schoolWeek ? window.schoolWeek(new Date(), BD.calendar) : { w: 1, state: "once" }; }
  // Maskot (logodaki defter): selam, kutlama ve boş durumda. Süs, ekran okuyucuya okunmaz.
  function mascot(cls) { return '<img class="mascot' + (cls ? " " + cls : "") + '" src="assets/maskot.webp" alt="">'; }
  // Bitiş mesajı: solda küçük maskot, sağda metin (metin güvenli, kodun içinden gelir)
  function endMsg(t) { return mascot() + '<span>' + t + '</span>'; }
  function weekHero(g) {
    var plan = (BD.plan[g] || []).slice().sort(function (a, b) { return a.w - b.w; });
    if (!plan.length) return '<div class="empty">' + mascot() + 'Bu sınıfın dersleri henüz eklenmedi.</div>';
    var now = nowWeek(), nowW = Math.min(now.w, plan[plan.length - 1].w);
    var ws = plan.map(function (x) { return x.w; }), i = ws.indexOf(shownWeek[g] || nowW);
    // Planda olmayan hafta (#sinif-5-99) sessizce 1. haftaya düşmesin: takvim haftası gösterilir
    if (i < 0) { shownWeek[g] = null; i = Math.max(0, ws.indexOf(nowW)); }
    var p = plan[i], L = p.lesson ? lessonById(p.lesson) : null;
    var T = !isStudent();
    // Ders hazır değilse önce geriye, yoksa ileriye doğru en yakın hazır hafta
    var ready = function (x) { return x.lesson && lessonById(x.lesson); };
    var fb = L ? null : plan.slice(0, i).reverse().filter(ready)[0] || plan.slice(i + 1).filter(ready)[0];
    var label = p.w !== now.w ? (T ? "Seçtiğiniz hafta" : "Seçtiğin hafta") : { ders: now.w === term2Week() ? "Takvime göre 2. dönemin ilk haftası" : "Takvime göre bu hafta", tatil: "Tatilden sonraki ilk hafta", once: "Okulun ilk haftası", sonra: "Yılın son haftası" }[now.state];
    // Kart ve hafta şeridi tek panel; kartın ne olduğunu söyleyen etiket kartın içinde, ders adının üstünde
    return '<div class="wk-panel">' +
      '<div class="wk-hero" style="background:var(' + (p.event ? "--text-primary" : "--theme-" + p.theme) + ')"><div class="wk-no" aria-hidden="true"><b>' + p.w + '</b><small>hafta</small></div><div>' +
        '<p class="wk-label">' + label + '</p>' +
        '<h2><span class="sr">' + p.w + '. hafta: </span>' + esc(p.title) + '</h2>' +
        (T && !p.event ? '<p class="wk-codes">' + planCodes(p).map(function (c) { return '<span class="tag">' + c + '</span>'; }).join(" ") + '</p>' : "") +
        (L ? '<div class="row"><a class="btn on-color" href="#ders-' + L.id + '">' + (T ? "Derse git" : "Başla") + '</a>' + (T && !L.yakinda ? '<a class="btn on-color-line" href="#yazdir-' + L.id + '">' + icon("yazdir") + ' Çalışma kâğıdı</a>' : "") + '</div>' : '<p>' + (p.event ? esc(p.note) : "Bu haftanın sunumu, ders haftasından önce buraya eklenecek.") + '</p>' + (fb ? '<div class="row"><button type="button" class="btn on-color" data-wk="' + fb.w + '">' + (fb.w < p.w ? "Son hazır ders: " : "İlk hazır ders: ") + fb.w + '. hafta</button></div>' : "")) +
      '</div>' + mascot("wk-mascot") + '</div>' + '<div class="wk-nav">' + weekStrip(g, plan, p.w, nowW) + '</div></div>';
  }
  function weekList(g) {
    var last = lastLesson();
    if (isStudent()) return weekHero(g);
    var hero = weekHero(g);
    var plan = (BD.plan[g] || []).slice().sort(function (a, b) { return a.w - b.w; });
    var themeBefore = function (w) { var p = plan.filter(function (x) { return x.w < w && !x.event; }).pop(); return p ? p.theme : 1; };
    // Açık tema: şeritte seçilen haftanınki, seçim yoksa son açılan dersinki
    var sw = plan.filter(function (x) { return x.w === shownWeek[g]; })[0];
    var openNo = sw ? (sw.event ? themeBefore(sw.w) : sw.theme) : last && String(last.grade) === g ? last.theme : 1;
    var units = BD.program[g].themes.map(function (t) {
      // Etkinlik haftası bir önceki haftanın temasında listelenir (5. hafta 1. temada, 18. hafta 3. temada); hafta aralığına girmez
      var weeks = plan.filter(function (x) { return x.event ? themeBefore(x.w) === t.no : x.theme === t.no; });
      var tw = weeks.filter(function (x) { return !x.event; });
      var ready = weeks.filter(function (x) { return x.lesson; }).length;
      var span = tw.length ? (tw.length > 1 ? tw[0].w + "–" + tw[tw.length - 1].w : tw[0].w) + ". hafta" : "";
      var info = [span, t.hours ? t.hours + " ders saati" : "", ready ? ready + " ders hazır" : ""].filter(Boolean).join(" · ");
      var body = '<ul class="weeks">' + weeks.map(weekRow).join("") + '</ul>';
      return '<details class="unit"' + (t.no === openNo ? " open" : "") + '>' +
        '<summary><div class="unit-h"><h2><span class="tn-sq" aria-hidden="true" style="background:var(--theme-' + t.no + ')">' + t.no + '</span><span class="sr">Tema ' + t.no + ': </span>' + esc(t.name) + '</h2><small>' + info + CHEV + '</small></div></summary>' + body + '</details>';
    }).join("");
    return hero + '<div class="label-h all-h">Bütün haftalar <span class="hint">Hafta adları ve dağılımı örnektir, MEB programından gelmez. Bir haftaya tıklayınca kazanım ve ders akışı açılır.</span></div>' + units;
  }
  // Sınıf bir kez seçilince (S.gradeSet) kartlar küçülür ve başlığın yanına geçer
  function gradeCards(small) {
    return '<div class="grade-cards' + (small ? " compact" : "") + '" id="wkGrades" role="group" aria-label="Sınıf seçimi">' + ["5", "6"].map(function (g) { return '<button type="button" class="grade-card' + (g === "6" ? " g6" : "") + '" data-g="' + g + '" aria-pressed="' + (S.grade === g) + '"><b>' + g + '</b><span>Sınıf</span></button>'; }).join("") + '</div>';
  }
  function viewHome() {
    var last = lastLesson();
    // Selam küçük, sayfanın en büyük yazısı hafta kartındaki ders adı; sınıf seçimi etiketli bir alan
    var title = isStudent() ? "Merhaba!" : "Hangi dersi işleyeceksiniz?";
    var head = S.gradeSet
      ? '<div class="hello hello-row"><h1>' + title + '</h1><div class="grade-pick"><span class="label-h">' + (isStudent() ? "Sınıfın" : "Sınıf") + '</span>' + gradeCards(true) + '</div></div>'
      : '<div class="hello"><h1>' + title + '</h1></div>' + (isStudent() ? '<div class="label-h">Sınıfın</div>' : "") + gradeCards();
    if (isStudent()) return head + '<div id="wkList">' + weekList(S.grade) + '</div>';
    return head +
      '<div id="wkList">' + weekList(S.grade) + '</div>' +
      '<div class="env-banner"><span><b>Sınıf ortamı:</b> ' + envLabel() + ' · ' + osLabel() + ' · ' + (S.internet ? "İnternet var" : "İnternet yok") + '</span><span class="hint">Etkinlikler okulunuzun şartlarına göre gösterilir.</span><a class="btn" href="#ogretmen">Değiştir</a></div>';
  }
  function bindHome() {
    $("#wkGrades").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      S.grade = b.getAttribute("data-g");
      // İlk seçimde sayfa küçük seçiciyle yeniden çizilir, odak seçilen sınıfta kalır
      if (!S.gradeSet) { S.gradeSet = true; saveSettings(); render(true); var sel = $('#wkGrades [aria-pressed="true"]'); if (sel) sel.focus(); return; }
      saveSettings();
      $$("button", this).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      $("#wkList").innerHTML = weekList(S.grade);
    };
    // Hafta şeridi ve "Bu haftaya dön": kart yenilenir, odak şeritte aynı yerdeki düğmede kalır
    $("#wkList").onclick = function (e) {
      var b = e.target.closest("[data-wk], [data-page], [data-term]"); if (!b) return;
      var nav = $$(".wk-strip button"), k = nav.indexOf(b);
      if (b.hasAttribute("data-term")) { stripAt[S.grade] = +b.getAttribute("data-term"); this.innerHTML = weekList(S.grade); var tb = $('.wk-term [aria-pressed="true"]', this); if (tb) tb.focus(); return; }
      if (b.hasAttribute("data-page")) stripAt[S.grade] = stripMove((BD.plan[S.grade] || []).slice().sort(function (x, y) { return x.w - y.w; }), stripAt[S.grade], +b.getAttribute("data-page"));
      else { shownWeek[S.grade] = +b.getAttribute("data-wk"); if (k < 0) stripAt[S.grade] = null; }
      this.innerHTML = weekList(S.grade);
      var f = k >= 0 && !$$(".wk-strip button")[k].disabled ? $$(".wk-strip button")[k] : $(".wk-hero a, .wk-hero h2", this);
      if (f.tagName === "H2") f.tabIndex = -1;
      f.focus();
    };
  }

  /* Öğrenci: Bütün dersler (yalnızca hazır olanlar, renkli kartlar) */
  function viewAll() {
    var g = S.grade, plan = (BD.plan[g] || []).slice().sort(function (a, b) { return a.w - b.w; });
    var ready = plan.filter(function (x) { return x.lesson && lessonById(x.lesson); });
    return '<div class="hello"><h1>Bütün dersler</h1><p>' + g + '. sınıfın hazır dersleri. Öğretmeninin söylediği haftaya tıkla.</p></div>' +
      (ready.length ? '<div class="all-cards">' + ready.map(function (x) {
        return '<a href="#ders-' + x.lesson + '" style="background:var(--theme-' + x.theme + ')"><span class="wk-no" aria-hidden="true"><b>' + x.w + '</b><small>hafta</small></span><span><span class="sr">' + x.w + '. hafta: </span>' + esc(x.title) + '</span></a>';
      }).join("") + '</div>' : '<div class="empty">' + mascot() + 'Bu sınıfın hazır dersi henüz yok.</div>') +
      (plan.length > ready.length ? '<p class="hint">' + (plan.length - ready.length) + ' ders daha hazırlanıyor.</p>' : "") +
      '<div class="row"><a class="btn" href="#home">← Ana sayfa</a></div>';
  }

  /* Sınav çalışma soruları: hazır derslerin mini test soruları, dönemlere göre. Her zaman açık.
     Çözümler sinav:<id> anahtarında, dersteki testten (quiz:<id>) ayrı saklanır. */
  function viewExam() {
    var g = S.grade, t2 = term2Week() || 99;
    var ready = (BD.plan[g] || []).filter(function (x) { var L = x.lesson && lessonById(x.lesson); return L && L.quiz && L.quiz.length; }).sort(function (a, b) { return a.w - b.w; });
    var terms = [["1. dönem", ready.filter(function (x) { return x.w < t2; })], ["2. dönem", ready.filter(function (x) { return x.w >= t2; })]].filter(function (t) { return t[1].length; });
    var intro = isStudent() ? "Sınavdan önce çalışmak istediğin dersi aç. Önce bilgi kartlarını oku, sonra soruları çöz." : g + ". sınıfın hazır derslerindeki defter maddeleri ve mini test soruları, dönemlere göre. Öğrencinin buradaki çözümleri dersteki testten ayrı saklanır.";
    var pdfHint = isStudent() ? "Açılan pencerede Hedef olarak \"PDF olarak kaydet\"i seç." : "Açılan pencerede Hedef olarak \"PDF olarak kaydet\"i seçin.";
    var pdfBtn = function (id, label) { return '<button type="button" class="btn" data-pdf="' + (id || "") + '">' + icon("yazdir") + ' ' + label + '</button>'; };
    return '<div class="hello"><h1>Sınav çalışma soruları</h1><p>' + intro + '</p></div>' +
      (terms.length ? '<div class="row">' + pdfBtn("", "Bütün dersleri PDF olarak kaydet") + '<span class="hint">' + pdfHint + '</span></div>' + terms.map(function (t) {
        return '<h2 class="label-h exam-term">' + t[0] + '</h2>' + t[1].map(function (x) {
          var L = lessonById(x.lesson);
          return '<details class="unit" data-id="' + L.id + '"><summary><div class="unit-h"><h3><span class="tn-sq" aria-hidden="true" style="background:var(--theme-' + x.theme + ')">' + x.w + '</span><span class="sr">' + x.w + '. hafta: </span>' + esc(L.title) + '</h3><small>' + L.quiz.length + ' soru' + CHEV + '</small></div></summary>' +
            '<div class="exam-body"><h4 class="label-h">Hatırla</h4><div class="info-cards exam-cards">' + L.notebook.map(function (n) { return '<div class="info-card"><p>' + n.t + '</p></div>'; }).join("") + '</div>' +
            '<h4 class="label-h">Sorular</h4>' + quizHtml(L.quiz) + '<div class="row exam-pdf">' + pdfBtn(L.id, "Bu dersi PDF olarak kaydet") + '</div></div></details>';
        }).join("");
      }).join("") + '<div class="sheet exam-sheet" id="examSheet"></div>' : '<div class="empty">' + mascot() + 'Bu sınıfın soruları henüz hazır değil.</div>');
  }
  // Yazdırılacak kâğıt: kartlar, sorular, en altta cevap anahtarı. Ekranda görünmez, yalnızca html.print-exam iken yazdırılır.
  function examSheet(ids) {
    return '<div class="row" style="justify-content:space-between"><b>Bilişim Teknolojileri ve Yazılım · ' + S.grade + '. sınıf</b><span>Sınav çalışma soruları</span></div>' +
      ids.map(function (id) {
        var L = lessonById(id);
        return '<h1 style="margin-top:16px">' + L.week + '. hafta · ' + esc(L.title) + '</h1><h2>Hatırla</h2><ul>' + L.notebook.map(function (n) { return '<li>' + n.t + '</li>'; }).join("") + '</ul>' +
          '<h2>Sorular</h2>' + L.quiz.map(function (q, i) { return '<div class="q-print keep"><b>' + (i + 1) + '. ' + esc(q.q) + '</b><br>' + q.o.map(function (o, oi) { return '<span>' + String.fromCharCode(65 + oi) + ') ' + esc(o) + '</span>'; }).join("") + '</div>'; }).join("") +
          '<p class="exam-key"><b>Cevaplar:</b> ' + L.quiz.map(function (q, i) { return (i + 1) + ") " + String.fromCharCode(65 + q.a); }).join(" · ") + '</p>';
      }).join("");
  }
  function bindExam() {
    $$("#app details.unit[data-id]").forEach(function (d) { var id = d.getAttribute("data-id"); bindQuiz(d, BD.lessons[id].quiz, "sinav:" + id); });
    $("#app").onclick = function (e) {
      var b = e.target.closest("[data-pdf]"); if (!b) return;
      var id = b.getAttribute("data-pdf");
      $("#examSheet").innerHTML = examSheet(id ? [id] : $$("#app details.unit[data-id]").map(function (d) { return d.getAttribute("data-id"); }));
      document.documentElement.classList.add("print-exam");
      window.print();
    };
  }
  window.addEventListener("afterprint", function () { document.documentElement.classList.remove("print-exam"); });

  /* ---------- Ders sayfası ---------- */
  var imgSrc = function (id, file) { return "content/img/" + id + "/" + file; };
  var imgBlock = function (id, file, alt, imgClass) {
    return '<img' + (imgClass ? ' class="' + imgClass + '"' : "") + ' src="' + imgSrc(id, file) + '" alt="' + esc(alt) + '" data-imgfallback>' +
      '<div class="img-fallback" role="img" aria-label="' + esc(alt) + '">' + esc(alt) + '</div>';
  };
  function slideHtml(id, s, i) {
    var num = '<span class="num">' + (i + 1) + '</span>' + (s.b ? '<span class="bil t-only">süreç bileşeni ' + esc(s.b) + '</span>' : "");
    if (s.type === "title") return '<div class="slide title-slide' + (i === 0 ? " on" : "") + '"><span class="pill">' + esc(s.pill) + '</span><h3>' + esc(s.h) + '</h3><p>' + esc(s.p) + '</p>' + num + '</div>';
    if (s.iletisim) return '<div class="slide slide-sim' + (i === 0 ? " on" : "") + '"><h3>' + esc(s.h) + '</h3>' + BD.iletisim.html() + num + '</div>'; // assets/iletisim.js
    if (s.soru) return '<div class="slide slide-em slide-soru' + (i === 0 ? " on" : "") + '" data-i="' + i + '">' + (s.soru.ust ? '<p class="em-ust">' + esc(s.soru.ust) + '</p>' : "") + '<h3>' + esc(s.h) + '</h3>' + BD.soru.html(s.soru) + num + '</div>'; // assets/soru.js
    if (s.yaris) return '<div class="slide slide-em slide-yaris' + (i === 0 ? " on" : "") + '" data-i="' + i + '"><div class="yaris-yer">' + BD.yaris.html(s.yaris) + '</div>' + num + '</div>'; // assets/yaris.js: iki kişilik yarışma, slaytın tamamında
    if (s.eslestir) return '<div class="slide slide-em' + (i === 0 ? " on" : "") + '" data-i="' + i + '">' + (s.eslestir.ust ? '<p class="em-ust">' + esc(s.eslestir.ust) + '</p>' : "") + '<h3>' + esc(s.h) + '</h3>' + BD.eslestir.html(s.eslestir, id + ":" + i, null, "content/img/" + id + "/") + num + '</div>'; // assets/eslestir.js
    if (s.video) return '<div class="slide slide-img slide-video' + (i === 0 ? " on" : "") + '"><div class="slide-img-wrap"><video' + (s.poster ? ' poster="' + imgSrc(id, s.poster) + '"' : "") + ' controls preload="metadata" aria-label="' + esc(s.alt) + '">' + (s.webm ? '<source src="' + imgSrc(id, s.webm) + '" type="video/webm">' : "") + '<source src="' + imgSrc(id, s.video) + '" type="video/mp4"></video></div>' + num + '</div>'; // videonun kendi denetimleri var, tıklama slaytı geçirmez. Önce WebM: Pardus'ta Firefox H.264 için sistem kitaplığı ister, WebM'i kendisi oynatır
    if (s.img) return '<div class="slide slide-img' + (i === 0 ? " on" : "") + '"><div class="slide-img-wrap">' + imgBlock(id, s.img, s.alt) + '</div>' + num + '</div>';
    var body = (s.emoji ? '<div class="big-emoji" aria-hidden="true">' + s.emoji + '</div>' : "") +
      '<h3>' + esc(s.h) + '</h3>' +
      (s.p ? '<p>' + esc(s.p) + '</p>' : "") +
      (s.list ? '<ul>' + s.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : "") +
      (s.cols ? '<div class="cols">' + s.cols.map(function (c) { return '<div><b>' + esc(c.h) + '</b>' + esc(c.p) + '</div>'; }).join("") + '</div>' : "") +
      (s.tree ? '<div class="tree">' + esc(s.tree) + '</div>' : "") +
      (s.reveal ? '<button type="button" class="reveal">Cevabı göster</button><p class="reveal-ans" tabindex="-1" hidden>' + esc(s.reveal) + '</p>' : "");
    if (s.side) return '<div class="slide slide-split' + (i === 0 ? " on" : "") + '"><div class="slide-text">' + body + '</div><div class="slide-side-img">' + imgBlock(id, s.side, s.alt) + '</div>' + num + '</div>';
    return '<div class="slide' + (i === 0 ? " on" : "") + '">' + body + num + '</div>';
  }
  function bindSlideImages(root) {
    $$("img[data-imgfallback]", root).forEach(function (img) {
      img.addEventListener("error", function () {
        var wrap = img.closest(".slide-img-wrap, .slide-side-img, .print-img-wrap");
        if (wrap) wrap.classList.add("err");
      });
    });
  }

  function stepHtml(st, i, done, key, noBtn) {
    var t = typeof st === "string" ? { t: st } : st;
    var os = "";
    if (t.pardus || t.windows) {
      var txt = osNow() === "pardus" ? (t.pardus || t.windows) : (t.windows || t.pardus);
      os = '<span class="os"><b>' + osLabel() + ':</b> ' + esc(txt) + '</span>';
    }
    if (noBtn) return '<li><span>' + esc(t.t) + os + '</span></li>';
    return '<li class="' + (done ? "done" : "") + '"><span>' + esc(t.t) + os + '</span><button type="button" data-i="' + i + '" data-key="' + key + '">' + (done ? "Yaptım ✓" : "Yaptım") + '</button></li>';
  }

  // Sanal masaüstü: lab'da ana etkinlik, tahtada tam genişlikte. Gerçek bilgisayar adımları altta düğmesiz kalır.
  // Gmail simülasyonu (L.gmail, assets/gmail.js) da aynı yerde: rehberli ilk e-posta; altında gerçek bilgisayar adımları yok
  // Etkinlik uygulamaları (L.uygulama, assets/uyg.js): tablo, arama, ses, video, gruplama benzetimleri; altında gerçek bilgisayar adımları kalır (puanlı yarışmada kalmaz).
  // L.uygulama bir dizi de olabilir: parçalar aşama aşama, ayrı sayfalarda gelir; sıradaki aşama öncekisi bitince açılır.
  var uygList = function (L) { return L.uygulama ? [].concat(L.uygulama) : []; };
  var uygOf = function (L) { var u = uygList(L); return u.length && BD.uyg && u.every(function (x) { return BD.uyg.al(x.tur); }) ? BD.uyg.al(u[0].tur) : null; };
  var uygPuanli = function (L) { return uygList(L).some(function (x) { return x.tur === "puanli"; }); };
  var hasSim = function (L) { return !!((L.sim && window.SimUI) || (L.gmail && BD.gmail) || uygOf(L)) && envNow() !== "kagit"; };
  function simHtml(L) {
    var env = envNow(), A = L.activities.lab;
    var h = '<div id="sim"></div>';
    // Puanlı yarışmanın altına gerçek bilgisayar adımları gelmez
    if (env === "lab" && !L.gmail && !uygPuanli(L)) h += '<div class="card activity" style="margin-top:20px"><h3>Şimdi gerçek bilgisayarında dene</h3>' +
      '<div class="goal"><b>' + (isStudent() ? "Görev:" : "Hedef:") + '</b> ' + esc(A.goal) + '</div>' +
      '<ol class="act-steps">' + A.steps.map(function (st, i) { return stepHtml(st, i, false, "", true); }).join("") + '</ol>' +
      '<p class="hint" style="margin:0">' + (isStudent() ? "Bitirince öğretmenine göster." : L.yakinda ? "Sınıfı dolaşırken bakın." : "Kontrol listesi Ders planı bölümünde.") + '</p></div>';
    return h;
  }

  function activityHtml(L) {
    var env = envNow(), A = L.activities[env];
    if (hasSim(L) && env === "lab") return simHtml(L);
    var key = "act:" + L.id + ":" + env;
    var done = store.get(key, []);
    var html = '<div class="card activity">' +
      '<div class="row t-only"><span class="tag">' + icon(BD.envs[env].icon) + ' ' + BD.envs[env].short + '</span>' + (A.b || []).map(function (b) { return '<span class="tag code t-only">' + (A.kod || L.outcome) + '.' + b + '</span>'; }).join("") + '</div>' +
      '<h3>' + esc(A.title) + '</h3>' +
      '<div class="goal"><b>' + (isStudent() ? "Görev:" : "Hedef:") + '</b> ' + esc(A.goal) + '</div>' +
      (A.needs ? '<div class="needs">' + A.needs.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join("") + '</div>' : "") +
      '<ol class="act-steps" data-key="' + key + '" data-total="' + A.steps.length + '">' + A.steps.map(function (st, i) { return stepHtml(st, i, done.indexOf(i) >= 0, key); }).join("") + '</ol>' +
      '<div class="finish' + (done.length === A.steps.length ? " show" : "") + ' end-msg">' + endMsg("Görev tamam! Etkinliği bitirdin.") + '</div>';
    if (A.online) html += S.internet
      ? '<div class="goal"><b>İnternet varsa:</b> ' + esc(A.online) + '</div>'
      : '<div class="goal"><b>İnternet yok:</b> Bu etkinlik için internete gerek yok. ' + (isStudent() ? "Araştırma için yukarıdaki bilgi kartlarını kullan." : "Öğrenciler araştırma için yukarıdaki bilgi kartlarını kullanır.") + '</div>';
    if (env === "kagit") html += '<div class="row"><a class="btn primary" href="#yazdir-' + L.id + '">' + icon("yazdir") + ' Çalışma kâğıdını aç ve yazdır</a><span class="hint">Kâğıtta konu özeti, etkinlik, test ve boş bulmaca var.</span></div>';
    html += '</div>';
    if (hasSim(L)) html = simHtml(L) + '<div style="margin-top:20px">' + html + '</div>';
    return html;
  }

  // Oyun bölümü. Türü dersin verisinden gelir (gameKind, assets/oyun-core.js): balon, yakala, bant ya da macera.
  // [başlık, öğretmene açıklama, öğrenciye açıklama]
  var GAME_INFO = {
    balon: ["Balon patlat", "Balonlar aşağıdan yükselir; öğrenci yalnızca istenen gruptakileri patlatır, ötekiler uçup gider.", "İstenen balonları patlat, ötekiler uçup gitsin!"],
    yakala: ["Maskotla yakala", "Kartlar yukarıdan düşer; öğrenci maskotu ok tuşlarıyla ya da düğmelerle yürütür, istenen gruptakileri yakalar, ötekilerden kaçar.", "Maskotu yürüt, istenen kartları yakala, ötekilerden kaç!"],
    bant: ["Kargo bandı", "Paketler bantta akar; öğrenci paketi tutar, sonra doğru kutuya koyar. Bandın sonuna kaçan paket birazdan yeniden gelir.", "Banttan bir paket tut, doğru kutuya koy!"]
  };
  function gameInfo(L) {
    var k = window.gameKind(L);
    if (k === "macera") return [L.story.title, "Öğrenci bir günün " + L.story.scenes.length + " durumunda seçim yapar. Uygun olmayan seçimin sonucunu okur ve başka yolu dener. Tahtada sınıfça oylayarak da oynanabilir.", L.story.intro, L.story.scenes.length + " sahne"];
    var g = GAME_INFO[k], n = k === "bant" ? L.sort.items.length + " paket" : window.gameRounds(L.sort, L.id).length + " tur";
    return [g[0], g[1] + " " + n + ". Tahtada sınıfça da oynanabilir.", g[2], n];
  }
  function gameHtml(L) {
    var k = window.gameKind(L), s = L.sort;
    var tag = '<span class="tag code t-only">' + L.outcome + (s && s.b ? "." + s.b : "") + '</span>';
    var end = '<div class="game-end" hidden><div class="fb r end-msg" role="status"></div><div class="row"><button type="button" class="btn g-again">' + icon("tekrar") + ' Baştan oyna</button></div></div>';
    if (k === "macera") return '<div class="card game g-macera" id="game">' + tag +
      '<div class="g-play"><div class="q-head"><span class="q-count"></span><span class="mac-yer"></span></div>' +
      '<p class="mac-text"></p>' +
      '<div class="opts mac-opts"></div><div class="fb" id="gMsg" role="status"></div>' +
      '<div class="row q-nextrow"><button type="button" class="btn primary mac-next" hidden>Devam et →</button></div></div>' + end + '</div>';
    var bins = k === "bant" ? '<div class="g-bins">' + s.cats.map(function (c, i) { return '<button type="button" class="g-bin" data-c="' + i + '"><b>' + esc(c) + '</b><small>0</small></button>'; }).join("") + '</div>' : "";
    var ctrl = k === "yakala" ? '<div class="row g-ctrl"><button type="button" class="btn" data-mv="-1">← Sola</button><button type="button" class="btn" data-mv="1">Sağa →</button></div>' : "";
    return '<div class="card game g-' + k + '" id="game">' + tag +
      '<div class="g-play"><div class="g-head"><p class="g-goal"></p><button type="button" class="btn g-pause" hidden>Durdur</button></div>' +
      '<div class="g-field"' + (k === "yakala" ? ' tabindex="0" aria-label="Oyun alanı. Maskotu sol ve sağ ok tuşlarıyla yürüt."' : "") + '>' +
      (k === "yakala" ? '<div class="g-catcher">' + mascot() + '</div>' : "") +
      '<div class="g-cover"><p></p><button type="button" class="btn primary g-go">Başla</button></div></div>' + bins + ctrl +
      '<div class="fb" id="gMsg" role="status"></div></div>' + end + '</div>';
  }

  function flowHtml(L) {
    return '<ol class="flow">' + L.flow.map(function (f) {
      return f.part ? '<li><span></span><span class="part">' + esc(f.part) + '</span></li>' : '<li><span class="min">' + f.m + ' dk</span><span><b>' + esc(f.h) + ':</b> ' + esc(f.d) + '</span></li>';
    }).join("") + '</ol>';
  }

  // Biten bölümün sekmesinde numara yerine ✓ görünür.
  function setTabDone(key, on) {
    var t = $("#t-" + key); if (!t) return;
    t.classList.toggle("done", on);
    $("span", t).textContent = on ? "✓" : t.getAttribute("data-n");
    if (on) t.setAttribute("aria-label", t.getAttribute("data-name") + ", tamamlandı"); else t.removeAttribute("aria-label");
    updateHub();
  }
  // Öğrencinin bölüm kartları: biten "Bitti ✓", ilk bitmeyen "Sıradaki", alttaki düğme sıradaki bölümü açar
  function updateHub() {
    var cards = $$(".sec-card[data-tab]"); if (!cards.length) return; // .soon (Yakında) kartları sayılmaz
    var done = 0, next = null;
    cards.forEach(function (c) {
      var key = c.getAttribute("data-tab"), d = $("#t-" + key).classList.contains("done"), b = $(".badge", c);
      if (d) done++;
      var isNext = !d && !next; if (isNext) next = c;
      c.classList.toggle("done", d); c.classList.toggle("next", isNext);
      b.textContent = d ? "Bitti ✓" : isNext ? "Sıradaki" : b.getAttribute("data-n");
      c.setAttribute("aria-label", $("b", c).textContent + ", " + $("small", c).textContent + (d ? ", tamamlandı" : isNext ? ", sıradaki" : ""));
    });
    var cta = $("#secNext");
    cta.hidden = !next; $("#secDone").hidden = !!next;
    if (next) {
      var nk = next.getAttribute("data-tab");
      cta.setAttribute("data-tab", nk);
      cta.innerHTML = '<span class="cta-sq sec-' + nk + '">' + icon(nk) + '</span><span></span>';
      cta.lastChild.textContent = "Başla: " + $("b", next).textContent;
    }
    $$(".band-prog").forEach(function (bp) { $("span", bp).textContent = done + " / " + cards.length + " bölüm bitti"; $(".bar span", bp).style.width = Math.round(done / cards.length * 100) + "%"; }); // bantta ve her bölüm şeridinde
  }

  // Açık sekme bellekte durur: ortam değişince yerinde kalır, sayfa yenilenince (sonraki sınıf) ilk sekmeye döner.
  function firstTab(id) { var L = lessonById(id); return L && L.sadeceSunum ? "slayt" : isStudent() ? "hub" : L && L.yakinda && !L.flow ? "slayt" : "akis"; } // yakında dersinde Ders planı yalnızca flow varsa
  var lessonTab = {}, tabBack = null; // tabBack: ekrandaki dersin sekmesini geçmişten değiştirir
  function viewLesson(id) {
    var L = lessonById(id);
    if (!L) return viewNotFound();
    var oc = outcome(L.outcome), Th = theme(L.grade, L.theme);
    var nbDone = store.get("nb:" + id, []), T = !isStudent();
    var envBtns = Object.keys(BD.envs).map(function (k) { return '<button type="button" class="chip-btn" data-env="' + k + '" aria-pressed="' + (S.env === k) + '">' + icon(BD.envs[k].icon) + ' ' + BD.envs[k].short + '</button>'; }).join("");
    var hasCw = EK_BOLUM && L.crossword && L.crossword.length;
    var hasSort = EK_BOLUM && !!window.gameKind(L) && envNow() !== "kagit", GI = hasSort ? gameInfo(L) : null; // oyun etkinlikten sonra kendi bölümünde, altta gözden kaçmasın

    // yakinda: true olan derste yalnızca Sunum ve Deftere yaz hazır; Etkinlik ve Mini test öğrencide "Yakında" kartı, öğretmende Ders planı yok
    var soon = !!L.yakinda, only = !!L.sadeceSunum; // only: yalnızca Sunum, sekme şeridi ve Bölümler yok
    var YR = only ? L.slides.filter(function (x) { return x.yaris; })[0] : null; // yalnızca sunumlu derste etkinlik: 20. slayttaki düğme açar
    var tabs = only ? [["slayt", "Sunum"]].concat(YR ? [["etkinlik", "Etkinlik"]] : []) : soon ? (T ? (L.flow ? [["akis", "Ders planı"]] : []) : [["hub", "Bölümler"]]).concat([["slayt", "Sunum"]], L.activities ? [["etkinlik", "Etkinlik"]] : [], [["defter", "Deftere yaz"]]) // yarım derste etkinlik hazırsa açılır, sunumdan hemen sonra gelir
      : (T ? [["akis", "Ders planı"]] : [["hub", "Bölümler"]]).concat([["slayt", "Sunum"], ["defter", "Deftere yaz"], ["etkinlik", "Etkinlik"]], hasSort ? [["oyun", "Oyun"]] : [], EK_BOLUM ? [["test", "Mini test"]] : [], hasCw ? [["bulmaca", "Bulmaca"]] : []);
    var active = tabs.some(function (t) { return t[0] === lessonTab[id]; }) ? lessonTab[id] : tabs[0][0];
    var panel = function (key, title, text, body) {
      var i = tabs.map(function (t) { return t[0]; }).indexOf(key), nx = key === "hub" || only ? null : tabs[i + 1];
      var head = key === "hub" ? '<h2 class="label-h hub-h">' + title + '</h2>'
        // Yalnızca sunumlu derste Etkinlik: iki rolde de bölüm şeridi, tek geri yolu "Sunuma dön"
        : only && key !== "slayt" ? '<div class="block-h"><span class="sq sec-' + key + '">' + icon(key) + '</span><div><small class="bh-ctx">' + L.grade + '. sınıf · ' + L.week + '. hafta · ' + esc(L.title) + '</small><h2>' + title + '</h2><p>' + text + '</p></div>' +
          '<button type="button" class="btn sec-back" data-tab="slayt">' + icon("back") + ' Sunuma dön</button></div>'
        : T || only ? '<h2 class="sr">' + title + '</h2>' + (text ? '<p class="hint block-hint">' + text + '</p>' : "")
        // Öğrenci: ders bandı bölüm açıkken gizlenir, ders bilgisi ve ilerleme bu tek şeritte
        : '<div class="block-h"><span class="sq sec-' + key + '">' + icon(key) + '</span><div><small class="bh-ctx">' + L.grade + '. sınıf · ' + L.week + '. hafta · ' + esc(L.title) + '</small><h2>' + title + '</h2><p>' + text + '</p></div>' +
          '<div class="band-prog" aria-hidden="true"><span></span><div class="bar"><span></span></div></div>' +
          '<button type="button" class="btn sec-back" data-tab="hub">' + icon("back") + ' Bölümler</button></div>';
      return '<section class="block"' + (key === "hub" ? "" : ' data-sec="' + key + '" style="--c:var(--sec-' + key + ')"') + ' id="b-' + key + '" role="tabpanel" aria-labelledby="t-' + key + '"' + (key === active ? "" : " hidden") + '>' +
        head + body +
        (nx ? '<div class="tab-next"><button type="button" class="btn primary" data-tab="' + nx[0] + '">Sonraki bölüm: ' + nx[1] + '</button></div>' : "") +
      '</section>';
    };

    return '' +
      '<div class="lesson-band' + (!T && !only && active !== "hub" ? " in-sec" : "") + '" style="background:var(--theme-' + L.theme + ')"><a class="back" href="#home" aria-label="Ana sayfa">' + icon("back") + '</a><div><small>' + L.grade + '. sınıf · ' + L.week + '. hafta' + (T ? ' · Tema ' + L.theme + ': ' + esc(Th.name) + ' · ' + esc(L.duration) : "") + '</small><h1>' + esc(L.title) + '</h1></div>' +
        (T ? '<span class="band-code">' + L.outcome + '</span></div>' : only ? '</div>' : '<div class="band-prog" id="bandProg"><span></span><div class="bar"><span></span></div></div>' +
        '<div class="band-cta" id="bandCta"' + (active === "hub" ? "" : " hidden") + '><button type="button" class="btn on-color" id="secNext" data-tab="slayt">Başla: Sunum</button></div></div>' +
        panel("hub", "Bölümler", "", '<div class="sec-cards">' + tabs.slice(1).map(function (t, i) {
          var n = { slayt: function () { return L.slides.length + " slayt"; }, defter: function () { return L.defterSayfa ? "1 sayfa" : L.notebook.length + " madde"; }, etkinlik: function () { return (L.sim ? L.sim.tasks.length : L.gmail ? BD.gmail.ADIM.length - 1 : uygOf(L) ? uygList(L).reduce(function (t, x) { return t + BD.uyg.al(x.tur).sayi(x); }, 0) : L.activities.lab.steps.length) + " görev"; }, oyun: function () { return GI[3]; }, test: function () { return L.quiz.length + " soru"; }, bulmaca: function () { return L.crossword.length + " kelime"; } }[t[0]](); // yalnızca var olan bölüm sayılır (yakında dersinde etkinlik ve test yok)
          return '<button type="button" class="sec-card sec-' + t[0] + '" data-tab="' + t[0] + '"><span class="sq">' + icon(t[0]) + '</span><span class="badge" aria-hidden="true" data-n="' + (i + 1) + '">' + (i + 1) + '</span><b>' + t[1] + '</b><small>' + n + '</small></button>';
        }).join("") + (soon ? [["etkinlik", "Etkinlik"], ["test", "Mini test"]].filter(function (t) { return !(t[0] === "etkinlik" && L.activities) && !(t[0] === "test" && (L.testYok || !EK_BOLUM)); }).map(function (t) {
          return '<div class="sec-card soon" role="img" aria-label="' + t[1] + ', yakında"><span class="sq">' + icon(t[0]) + '</span><span class="badge" aria-hidden="true">Yakında</span><b>' + t[1] + '</b><small>Hazırlanıyor</small></div>';
        }).join("") : "") + '</div>' + (L.hook ? '<div class="hook"><b>Düşün</b>' + esc(L.hook) + '</div>' : "") + '<div class="sec-cta"><div id="secDone" class="sec-done" hidden>' + mascot() + '<p class="progress full">Bu dersin bütün görevlerini bitirdin! İstediğin bölüme tekrar bakabilirsin.</p></div></div>')) +

      '<div class="tabs" id="tabs" role="tablist" aria-label="Ders bölümleri"' + (only ? " hidden" : "") + '>' + tabs.map(function (t, i) {
        var on = t[0] === active;
        return '<button type="button" class="tab" role="tab" id="t-' + t[0] + '" data-tab="' + t[0] + '" data-n="' + (i + 1) + '" data-name="' + t[1] + '" aria-controls="b-' + t[0] + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '"><span>' + (i + 1) + '</span>' + t[1] + '</button>';
      }).join("") + '</div>' +

      panel("slayt", "Sunum", T ? "Sunumu tahtaya yansıtın. Öğrenciler aynı sunumu kendi bilgisayarında açıp sizi takip edebilir." : "Öğretmeninle birlikte ilerle. O slaytı değiştirince sen de Sonraki'ye tıkla.",
        '<div class="deck" id="deck"><div class="stage" tabindex="0" role="group" aria-label="Ders slaytları">' + L.slides.map(function (s, i) { return slideHtml(id, s, i); }).join("") + '</div>' +
        '<div class="deck-bar"><button type="button" id="prev" aria-label="Önceki slayt">← <span class="w">Önceki</span></button><span class="count" id="count" aria-live="polite">1 / ' + L.slides.length + '</span><button type="button" id="next" aria-label="Sonraki slayt"><span class="w">Sonraki</span> →</button>' +
        '<div class="dots" id="dots">' + L.slides.map(function (_, i) { return '<button type="button" aria-label="' + (i + 1) + '. slayt" class="' + (i === 0 ? "on" : "") + '" data-i="' + i + '"></button>'; }).join("") + '</div>' +
        '<button type="button" id="fs" class="fs-go">Tam ekran</button></div></div>' +
        '<div class="hint">' + (T ? "Slayta tıklayıp ← → ok tuşlarıyla geçebilirsiniz. Tam ekrandan Esc ile çıkılır." : "Slayta tıklayıp ← → ok tuşlarıyla geçebilirsin. Tam ekrandan Esc ile çıkılır.") + '</div>' +
        (T && L.hook ? '<div class="hook"><b>Derse başlarken</b>' + esc(L.hook) + '</div>' : "")) +

      (T && (!soon || L.flow) ? panel("akis", "Ders planı", "Dersin 80 dakikalık akışı, ölçme aracı ve notlar. Bu bölümü öğrenciler görmez.",
        '<div class="card outcome"><div class="title">Kazanım: <code>' + L.outcome + '</code> ' + esc(oc ? oc.title : "") + '</div>' +
        '<ul class="bil-list">' + (oc ? oc.parts : []).map(function (p) {
          var on = L.covers.indexOf(p.k) >= 0;
          return '<li><span class="tick ' + (on ? "" : "no") + '">' + (on ? "✓" : p.k) + '</span><span><b>' + p.k + ')</b> ' + esc(p.t) + (on ? "" : ' <span class="hint">(başka derste)</span>') + '</span></li>';
        }).join("") + '</ul></div>' +
        '<div class="card teach-card"><h3>Ders akışı (' + esc(L.duration) + ')</h3>' + flowHtml(L) +
        '<h3>Ölçme ve değerlendirme: ' + esc(L.assessment.tool) + '</h3><ul>' + L.assessment.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' +
        (L.sim ? '<h3>Gerçek bilgisayarda kontrol listesi</h3><p class="hint" style="margin:0">Öğrenciler sanal masaüstünü bitirince aynı işleri kendi bilgisayarında yapar. Sınıfı dolaşırken bakın. Yazdırma sayfasında öğrenci adlı gözlem tablosu var.</p><ol class="check-list">' +
          L.activities.lab.steps.map(function (st) { return '<li>' + esc(typeof st === "string" ? st : st.t) + '</li>'; }).join("") + '</ol>' : "") +
        '<h3>Notlar</h3><ul>' + L.teacherNotes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' +
        '<div class="row">' + (soon ? "" : '<a class="btn" href="#yazdir-' + id + '">' + icon("yazdir") + ' Yazdırılacak kâğıt ve cevap anahtarı</a>') + '<button type="button" class="btn" id="resetLesson">' + icon("sil") + ' Bu dersin ilerlemesini sıfırla</button><span class="hint" id="resetMsg" role="status"></span></div>' +
        '<div class="confirm-box" id="resetBox" style="margin-top:8px" hidden><p style="margin:0 0 8px"><b>Emin misiniz?</b> Bu bilgisayarda bu dersin öğrenci ilerlemesi silinecek. Bu işlem geri alınamaz.</p>' +
        '<div class="row"><button type="button" class="btn primary" id="resetYes">Evet, sıfırla</button><button type="button" class="btn" id="resetNo">Vazgeç</button></div></div></div>') : "") +

      // defterSayfa varsa öğretmenin ders notu düz beyaz A4 sayfa olarak gelir (assets/defter-sayfa.js); öğrenci bitirince tek düğmeye basar
      (only ? "" : L.defterSayfa ? panel("defter", "Deftere yaz", T ? "Öğrenciler bu sayfayı defterine geçirir. Tahtaya yansıtabilir ya da yazdırabilirsiniz." : "Bu sayfayı defterine geçir. Bitirince alttaki düğmeye bas.",
        BD.defterSayfa.html(L.title, L.defterSayfa) +
        (T ? "" : '<div class="nb-foot a4-foot"><span class="progress" id="a4Prog" role="status"></span><button type="button" class="btn primary" id="a4Done"></button></div>')) :
      panel("defter", "Deftere yaz", T ? "Öğrenciler yalnızca bu maddeleri defterine geçirir. Kısa tutulduğu için derste yazmaya zaman kalır." : "Sadece bu maddeleri defterine geçir. Yazdıkça yanındaki kutuyu işaretle.",
        // Öğretmen maddeleri tahtaya yansıtır: kutu ve sayaç yok, numaralı liste. İşaretler öğrencinin (nb:<id>), öğretmen görmez ve değiştirmez.
        (T ? '<div class="notebook"><h3>' + esc(L.title) + '</h3><ol class="nb-list nb-plain">' + L.notebook.map(function (n) { return '<li>' + n.t + '</li>'; }).join("") + '</ol></div>'
          : '<div class="notebook"><h3>' + esc(L.title) + '</h3><ul class="nb-list" id="nb">' +
        L.notebook.map(function (n, i) { var d = nbDone.indexOf(i) >= 0; return '<li class="' + (d ? "done" : "") + '"><input type="checkbox" id="nb-' + i + '" data-i="' + i + '"' + (d ? " checked" : "") + '><label for="nb-' + i + '">' + n.t + '</label></li>'; }).join("") +
        '</ul><div class="nb-foot"><span class="progress" id="nbProg" role="status"></span></div></div>'))) +

      (YR ? panel("etkinlik", "Etkinlik", T ? "Öğrenciler ikili oynar: adlarını yazar, durumları sırayla cevaplar. Her durumda 60 saniye var." : "Arkadaşınla adlarınızı yazın, durumları sırayla cevaplayın.",
        '<div class="deck yr-deck"><div class="stage"><div class="slide slide-em slide-yaris on"><div class="yaris-yer"></div></div></div></div>') : "") +
      (only || (soon && !L.activities) ? "" : panel("etkinlik", "Etkinlik", L.gmail && envNow() !== "kagit" ? (T ? "Öğrenciler öğretmene ilk e-postayı simülasyonda gönderir. Rehber ekranı karartıp sıradaki adımı aydınlatır. Yazılanlar hiçbir yere gönderilmez." : "Öğretmenine ilk e-postanı gönder. Aydınlanan yere bak, balondakini yap.") : T ? ((L.sim || uygOf(L)) && envNow() === "lab" ? "Öğrenciler görevleri önce sanal masaüstünde yapar, site her adımı kontrol eder. Ardından aynı adımları gerçek bilgisayarda dener." : "Yönergeler seçtiğiniz sınıf ortamına göre değişir. Ortamı Sınıf ayarları'ndan değiştirebilirsiniz.") : uygOf(L) && envNow() === "lab" ? (uygList(L)[0].aciklama || "Görevleri sırayla yap, site her adımı kontrol eder. Sonra gerçek bilgisayarında dene.") : L.sim && envNow() === "lab" ? "Sanal masaüstünde görevleri sırayla yap, site her adımı kontrol eder. Sonra gerçek bilgisayarında dene." : 'Görevleri sırayla yap. Bitirdiğin adımda "Yaptım"a tıkla.',
        (T ? '<div class="env-switch"><span class="lbl">Sınıf ortamı:</span>' + envBtns + '<span class="hint">Seçime göre etkinlik değişir.</span></div>' +
          (S.env === "kagit" ? '<div class="hook"><b>Bilgisayarsız sınıf</b>Bu dersin tamamını çalışma kâğıdıyla yapabilirsiniz. <a href="#yazdir-' + id + '">Çalışma kâğıdını aç</a></div>' : "") : "") +
        (L.infoCards ? '<h3 style="font-size:var(--fs-lg)">Bilgi kartları <span class="hint" style="font-weight:400">internet olmadan araştırma için</span></h3><div class="info-cards">' + L.infoCards.map(function (c) { return '<div class="info-card"><h3>' + esc(c.h) + '</h3><p>' + esc(c.p) + '</p></div>'; }).join("") + '</div>' : "") +
        '<div id="actWrap">' + activityHtml(L) + '</div>')) +

      (hasSort ? panel("oyun", GI[0], T ? GI[1] : GI[2], gameHtml(L)) : "") +

      (soon || !EK_BOLUM ? "" : panel("test", "Mini test", T ? L.quiz.length + " soru, tek tek gelir" + (quizSecs() ? ", her soruda " + quizSecs() + " saniye (Sınıf ayarlarından kapatılabilir)" : "") + ". Yanlış cevapta öğrenci önce ipucu görür, ikinci yanlışta" + (quizSecs() ? " ya da süre dolunca" : "") + " doğru cevabı ve nedenini."
          : L.quiz.length + " soru" + (quizSecs() ? ", her biri için " + quizSecs() + " saniyen var" : "") + ". Ne kadar öğrendiğini kontrol et.",
        quizHtml(L.quiz, true))) +

      (hasCw ? panel("bulmaca", "Haftanın bulmacası", T ? "Bulmaca dersin anahtar kelimeleriyle kurulur. Boş hâli çalışma kâğıdında da var." : "Bir kutuya tıkla ve yaz. Aynı kutuya tekrar tıklarsan yön değişir. İpucuna tıklayınca o kelimeye gidersin.", '<div class="cw" id="cw"></div>') : "") +

      (T ? '<div class="pager"><a class="btn" href="#sinif-' + L.grade + '">' + L.grade + '. sınıf dersleri</a></div>' : "");
  }

  /* ---------- Test ----------
     Her soruda iki deneme. İlk yanlışta ipucu (hint), ikincide doğru cevap ve neden (why).
     Ders sayfası ve Sınav çalışma soruları aynı kodu kullanır. Bir sayfada birden çok test olabilir, bu yüzden her şey root içinde aranır. */
  // Ders sayfasındaki Mini test sıralıdır: soru soru gelir, her soruda sayaç (Sınıf ayarlarından kapatılabilir). Sınav çalışma soruları liste ve süresiz kalır.
  var quizSecs = function () { return S.quizTimer === "off" ? 0 : 45; };
  function quizHtml(qs, step) {
    return (step ? '<div class="q-head" hidden><span class="q-count"></span><span class="q-timer" role="timer"></span><span class="sr q-sr" role="status"></span></div><div class="q-time" aria-hidden="true" hidden><span></span></div>' : "") +
      '<div class="quiz">' + qs.map(function (q, qi) {
      return '<div class="q" data-q="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p><div class="opts">' +
        q.o.map(function (o, oi) { return '<button type="button" data-o="' + oi + '">' + String.fromCharCode(65 + oi) + ') ' + esc(o) + '</button>'; }).join("") + '</div><div class="fb"></div></div>';
    }).join("") + '</div>' + (step ? '<div class="row q-nextrow"><button type="button" class="btn primary q-next" hidden>Sonraki soru →</button></div>' : "") +
      '<div class="score" aria-live="polite" tabindex="-1"></div><div class="row"><button type="button" class="btn quiz-again" hidden>' + icon("tekrar") + ' Testi yeniden çöz</button></div>';
  }
  // "4'ü", "2'si": sayıdan sonra gelen iyelik eki (yalnızca 0-10, test en fazla 5 soru)
  var ek = function (n) { return n + "'" + ["ı", "i", "si", "ü", "ü", "i", "sı", "si", "i", "u", "u"][n]; };
  // picks[soru] = seçilen şıklar dizisi; eski kayıtlardaki tek sayı diziye çevrilir. -1: süre doldu. onState(bitti mi) her değişiklikte çağrılır.
  // step varsa ({ secs }) sorular tek tek gelir; secs 0 ise sayaç yok.
  function bindQuiz(root, qs, key, onState, step) {
    var picks = store.get(key, {}), sc = $(".score", root), again = $(".quiz-again", root);
    Object.keys(picks).forEach(function (k) { if (typeof picks[k] === "number") picks[k] = [picks[k]]; });
    var finished = function (qi) { var p = picks[qi] || [], l = p[p.length - 1]; return p.length > 0 && (l === qs[qi].a || l === -1 || p.length >= 2); };
    var showAnswer = function (qEl, live) {
      var qi = +qEl.getAttribute("data-q"), q = qs[qi], p = picks[qi] || [], btns = $$(".opts button", qEl), fb = $(".fb", qEl), last = p[p.length - 1], b = btns[last];
      p.forEach(function (o) { if (o >= 0 && o !== q.a) { btns[o].classList.add("wrong"); btns[o].disabled = true; } });
      if (last === -1) {
        btns.forEach(function (x) { x.disabled = true; }); btns[q.a].classList.add("right");
        fb.textContent = "Süre doldu. " + (q.why ? q.why + " " : "") + "Doğru cevap: " + q.o[q.a] + " ✓"; fb.className = "fb w";
      } else if (last === q.a) {
        btns.forEach(function (x) { x.disabled = true; }); b.classList.add("right");
        fb.textContent = "✓ Doğru!"; fb.className = "fb r"; if (live) flash(b, "hop");
      } else if (p.length < 2) {
        fb.textContent = "Az kaldı! " + (q.hint || "Soruyu bir daha oku.") + " Bir daha dene."; fb.className = "fb h"; if (live) flash(b, "shake");
      } else {
        btns.forEach(function (x) { x.disabled = true; }); btns[q.a].classList.add("right");
        fb.textContent = "Bu sefer olmadı. " + (q.why ? q.why + " " : "") + "Doğru cevap: " + q.o[q.a] + " ✓"; fb.className = "fb w"; if (live) flash(b, "shake");
      }
    };
    var quizState = function (live) {
      var n = qs.length, done = qs.filter(function (q, i) { return finished(i); }).length, all = done === n;
      var first = qs.filter(function (q, i) { return picks[i] && picks[i][0] === q.a; }).length;
      sc.classList.toggle("end-msg", all);
      sc.innerHTML = !all ? "" : endMsg(first === n ? n + " sorunun " + ek(n) + " de ilk denemede doğru!" : first ? "Testi bitirdin! " + n + " sorudan " + ek(first) + " ilk denemede doğru." : "Testi bitirdin! Doğru cevapları gördün. Bir daha çözmek ister misin?");
      again.hidden = step ? !all : !Object.keys(picks).length; // sıralı testte yarıda baştan başlatma yok, test bitince çıkar
      // Sıralı testte "Sonraki bölüm" test bitene dek gizli: "Sonraki soru" ile karışıp test yarıda kalmasın
      if (step) { var tn = $(".tab-next", root); if (tn) tn.hidden = !all; }
      if (onState) onState(all);
      if (live && all && first === n) celebrate(sc);
    };
    $$(".q", root).forEach(function (qEl) {
      var qi = qEl.getAttribute("data-q");
      if (picks[qi] && picks[qi].length) showAnswer(qEl, false);
      $(".opts", qEl).addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b || b.disabled) return;
        (picks[qi] = picks[qi] || []).push(+b.getAttribute("data-o")); store.set(key, picks);
        showAnswer(qEl, true); quizState(true);
        if (step) { afterStep(e.detail === 0); return; }
        // Klavyeyle seçildiyse (detail 0) kilitlenen şıkta odak kaybolmasın: aynı sorunun, sonra sıradaki sorunun şıkkına, test bittiyse sonuca
        if (e.detail === 0) {
          var open = $$(".q .opts button", root).filter(function (x) { return !x.disabled; });
          var nx = open.filter(function (x) { return qEl.contains(x); })[0] || open.filter(function (x) { return qEl.compareDocumentPosition(x) & 4; })[0] || open[0];
          if (nx) nx.focus(); else sc.focus();
        }
      });
    });
    again.onclick = function () {
      picks = {}; store.set(key, picks); if (step) store.set(tKey, null);
      $$(".q", root).forEach(function (qEl) {
        $$(".opts button", qEl).forEach(function (x) { x.disabled = false; x.classList.remove("right", "wrong", "hop", "shake"); });
        var fb = $(".fb", qEl); fb.textContent = ""; fb.className = "fb";
      });
      quizState(false);
      if (step) showStep(0);
      $(".q .opts button", root).focus();
    };

    // Sıralı düzen: bir anda tek soru, sayaç sorunun süresini gösterir.
    // Süre soru ekranda ilk göründüğünde başlar ve saate bağlıdır (bitiş anı tKey'de): bölümden çıkmak ya da sayfayı yenilemek süreyi durdurmaz, baştan başlatmaz.
    var qEls = $$(".q", root), cur = 0, left = 0, end = 0, tick = null, tKey = key + ":t";
    var allDone = function () { return qs.every(function (q, i) { return finished(i); }); };
    var stopTimer = function () { if (tick) { clearInterval(tick); tick = null; } };
    var drawTime = function () {
      var low = left <= 10;
      $(".q-timer", root).innerHTML = icon("clock") + " " + left + " sn";
      $(".q-timer", root).classList.toggle("low", low); $(".q-time", root).classList.toggle("low", low);
      $(".q-time span", root).style.width = (left / step.secs * 100) + "%";
    };
    var timeUp = function () {
      stopTimer();
      (picks[cur] = picks[cur] || []).push(-1); store.set(key, picks);
      showAnswer(qEls[cur], root.offsetParent !== null); quizState(true); afterStep(false);
    };
    var startTimer = function () {
      stopTimer(); if (!step.secs) return;
      var t = store.get(tKey, null);
      end = t && t.q === cur ? t.end : 0; // yenilenen sayfada aynı sorunun bitiş anı sürer
      left = end ? Math.max(0, Math.ceil((end - Date.now()) / 1000)) : step.secs;
      $(".q-sr", root).textContent = ""; drawTime();
      tick = setInterval(function () {
        if (!document.body.contains(root)) return stopTimer(); // başka sayfaya geçildi; dönünce bitiş anından sürer
        if (!end) { // süre, soru öğrencinin önüne ilk geldiğinde başlar
          if (document.hidden || !root.offsetParent) return;
          end = Date.now() + step.secs * 1000; store.set(tKey, { q: cur, end: end });
        }
        var l = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        if (l === left && l > 0) return;
        if (left > 10 && l <= 10) $(".q-sr", root).textContent = l + " saniye kaldı.";
        left = l; drawTime(); if (left <= 0) timeUp();
      }, 250);
    };
    var nextOpen = function () {
      for (var k = 1; k <= qs.length; k++) { var i = (cur + k) % qs.length; if (!finished(i)) return i; }
      return -1;
    };
    var showStep = function (i) {
      cur = i;
      qEls.forEach(function (q, k) { q.hidden = k !== i; });
      $(".q-head", root).hidden = false; $(".q-time", root).hidden = !step.secs; $(".q-timer", root).hidden = !step.secs;
      $(".q-count", root).textContent = "Soru " + (i + 1) + " / " + qs.length;
      $(".q-next", root).hidden = true;
      startTimer();
    };
    var review = function () { // hepsi bitti: bütün sorular cevaplarıyla alt alta
      stopTimer();
      qEls.forEach(function (q) { q.hidden = false; });
      $(".q-head", root).hidden = true; $(".q-time", root).hidden = true; $(".q-next", root).hidden = true;
    };
    // Soru bittiyse süre durur; sırada soru varsa "Sonraki soru", yoksa bütün test görünür
    var afterStep = function (kbd) {
      if (!finished(cur)) { if (kbd) { var o = $$(".opts button", qEls[cur]).filter(function (x) { return !x.disabled; })[0]; if (o) o.focus(); } return; }
      stopTimer(); store.set(tKey, null);
      if (allDone()) { review(); if (kbd || document.activeElement === document.body) sc.focus(); return; }
      var nb = $(".q-next", root); nb.hidden = false;
      // Büyütülmüş ekranda açıklama uzayınca düğme ekranın altında kalmasın
      if (root.offsetParent) nb.scrollIntoView({ block: "nearest", behavior: motionOn() ? "smooth" : "auto" });
      if (kbd) nb.focus({ preventScroll: true });
    };
    if (step) {
      $(".q-next", root).onclick = function () { var i = nextOpen(); if (i < 0) return review(); showStep(i); $(".opts button", qEls[i]).focus(); };
      if (allDone()) review(); else showStep(Math.max(0, qs.map(function (q, i) { return finished(i); }).indexOf(false)));
    }
    quizState(false);
  }

  function bindLesson(id) {
    var L = BD.lessons[id];
    store.set("last", id); // ana sayfadaki "Kaldığın yer"
    // Ortam değiştirme
    $$("[data-env]").forEach(function (b) { b.onclick = function () { S.env = b.getAttribute("data-env"); saveSettings(); var y = window.scrollY; render(true); window.scrollTo(0, y); }; });

    // Slaytlar
    var deck = $("#deck"), stage = $(".stage", deck), slides = $$(".slide", deck), dots = $$("#dots button"), cur = 0;
    // Öğrencide son slaytta "Sonraki" düğmesi sonraki bölümü açar; alttaki "Sonraki bölüm" düğmesi dizüstünde ekranın altında kalır
    var nxSec = isStudent() ? $("#b-slayt .tab-next [data-tab]") : null;
    bindSlideImages(deck);
    // Küçük ekranda sahne kareye yakındır (style.css), yazı da oranla büyür.
    var fit = function () { var w = stage.clientWidth; stage.style.fontSize = (window.innerWidth <= 560 ? Math.max(11, w / 30) : Math.max(9, w / 46)) + "px"; };
    fit(); window.onresize = function () { fit(); fitY(); };
    $$(".isim", stage).forEach(function (el) { BD.iletisim.mount(el); });
    $$(".slide-soru", stage).forEach(function (sl) { BD.soru.mount($(".soru", sl), L.slides[+sl.getAttribute("data-i")].soru); });
    $$(".slide-em:not(.slide-soru):not(.slide-yaris)", stage).forEach(function (sl) { var k = +sl.getAttribute("data-i"); BD.eslestir.mount($(".eslestir", sl), L.slides[k].eslestir, id + ":" + k, "content/img/" + id + "/"); });
    var go = function (i) {
      var n = Math.max(0, Math.min(slides.length - 1, i));
      if (n !== cur) { slides[n].classList.remove("in-l", "in-r"); slides[n].classList.add(n > cur ? "in-r" : "in-l"); } // ileri sağdan, geri soldan
      if (n !== cur) $$("video", stage).forEach(function (v) { v.pause(); }); // slayt değişince video susar
      cur = n;
      slides.forEach(function (s, k) { s.classList.toggle("on", k === cur); });
      dots.forEach(function (d, k) { d.classList.toggle("on", k === cur); });
      $("#count").textContent = (cur + 1) + " / " + slides.length;
      // disabled değil: uçta düğme odağı kaybetmesin, ok tuşları çalışmaya devam etsin
      $("#prev").setAttribute("aria-disabled", cur === 0);
      var last = cur === slides.length - 1, nb = $("#next"), toSec = last && !!nxSec;
      nb.setAttribute("aria-disabled", last && !toSec);
      nb.classList.toggle("go-sec", toSec); nb.parentNode.classList.toggle("to-sec", toSec); // telefonda düğme alt satıra iner
      if (toSec) { nb.setAttribute("data-sec-next", nxSec.getAttribute("data-tab")); nb.setAttribute("aria-label", nxSec.textContent); nb.innerHTML = '<span class="w">Sonraki bölüm: </span>' + esc(nxSec.textContent.replace("Sonraki bölüm: ", "")) + ' →'; }
      else if (nb.hasAttribute("data-sec-next")) { nb.removeAttribute("data-sec-next"); nb.setAttribute("aria-label", "Sonraki slayt"); nb.innerHTML = '<span class="w">Sonraki</span> →'; }
      if (last) setTabDone("slayt", true);
    };
    go(0);
    // Yarışma Etkinlik bölümünde; "Sunuma dön" yarışma slaytından sonraki slaytı açar
    var yrEl = $("#b-etkinlik .yaris-yer"), yrSt = yrEl && yrEl.closest(".stage");
    var fitY = function () { if (yrSt) yrSt.style.fontSize = Math.max(9, Math.min(20, yrSt.clientWidth / 46)) + "px"; };
    var yrM = null;
    if (yrEl) { var yk = L.slides.map(function (x) { return !!x.yaris; }).indexOf(true); yrM = BD.yaris.mount(yrEl, L.slides[yk].yaris, { giris: true, key: id, onDon: function () { showTab("slayt", false); go(yk + 1); stage.focus({ preventScroll: true }); } }); }
    $("#prev").onclick = function () { go(cur - 1); };
    $("#next").onclick = function () {
      var k = this.getAttribute("data-sec-next"); // data-tab değil: son slayta geçiren tıklama #app'e varınca bölümü de açmasın
      if (!k) return go(cur + 1);
      if (deck.classList.contains("fs")) setFs(false);
      showTab(k, true);
    };
    dots.forEach(function (d) { d.onclick = function () { go(+d.getAttribute("data-i")); }; });
    stage.addEventListener("click", function (e) {
      var rv = e.target.closest(".reveal");
      if (rv) { rv.nextSibling.hidden = false; rv.nextSibling.focus(); rv.hidden = true; return; } // "Tahmin et" slaytı: tıklama slaytı geçirmez
      if (e.target.closest(".yr-ac")) { if (deck.classList.contains("fs")) setFs(false); showTab("etkinlik", true); var inp = $("#b-etkinlik .yr-ad input, #b-etkinlik .yr-opt:not(:disabled), #b-etkinlik .yr-next, #b-etkinlik .yr-tekrar"); if (inp) inp.focus({ preventScroll: true }); return; } // yarıda kaldıysa odak sıradaki düğmede // 20. slayt: yarışma Etkinlik bölümünde
      if (e.target.closest(".isim, .eslestir, .soru, .yaris, video")) return; // İletişim simülasyonu, eşleştirme ve soru: kendi düğmeleri var
      var r = stage.getBoundingClientRect(); go(e.clientX - r.left > r.width / 2 ? cur + 1 : cur - 1); });
    var setFs = function (on) {
      deck.classList.toggle("fs", on); $("#fs").textContent = on ? "✕ Slayttan çık" : "Tam ekran";
      $("#fs").classList.toggle("fs-exit", on); $("#fs").classList.toggle("fs-go", !on); deck.querySelector(".deck-bar").classList.toggle("fs-bar", on); // tam ekranda çıkış ortada kırmızı, Sonraki en sağda
      try { if (on && deck.requestFullscreen) deck.requestFullscreen().catch(function () {}); else if (!on && document.fullscreenElement) document.exitFullscreen().catch(function () {}); } catch (e) {}
      setTimeout(fit, 60);
    };
    $("#fs").onclick = function () { setFs(!deck.classList.contains("fs")); };
    document.onfullscreenchange = function () { if (!document.fullscreenElement && deck.classList.contains("fs")) setFs(false); };
    deck.addEventListener("keydown", function (e) {
      if ((e.key === " " && e.target.tagName === "BUTTON") || ((e.target.tagName === "VIDEO" || e.target.closest(".yaris")) && e.key !== "Escape")) return; // videoda ve yarışmada (ad kutusu) tuşlar kendi işini yapar // videoda Boşluk ve oklar videoyu yönetir // Boşluk düğmenin kendisine bassın; oklar ve Esc çalışmaya devam etsin
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
      if (e.key === "Escape" && deck.classList.contains("fs")) setFs(false);
    });

    // Sekmeler: aynı anda tek bölüm görünür
    var tabBtns = $$("#tabs .tab");
    // Her sekme değişimi geçmişe yazılır, geri tuşu önceki sekmeye döner. Adres değişmez, yenileyince yine ilk sekme açılır.
    var setHistory = function (fn, key) { try { history[fn]({ tab: key }, ""); } catch (e) {} };
    var showTab = function (key, focus, fromHistory) {
      if (!fromHistory && key !== lessonTab[id]) setHistory("pushState", key);
      lessonTab[id] = key;
      tabBtns.forEach(function (t) {
        var on = t.getAttribute("data-tab") === key;
        t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
        if (on && focus && !isStudent()) t.focus();
        $("#b-" + t.getAttribute("data-tab")).hidden = !on;
      });
      if (focus && isStudent()) { var hd = $("#b-" + key + " h2"); hd.tabIndex = -1; hd.focus({ preventScroll: true }); }
      if (key === "slayt") fit(); // gizliyken genişliği sıfırdı
      if (key === "etkinlik") fitY();
      var bc = $("#bandCta"); if (bc) bc.hidden = key !== "hub"; // bölümün içinde kendi Sonraki bölüm düğmesi var
      // Öğrenci bölümün içindeyken ders bandı görünmez (başlığı ekran okuyucuya kalır); tek şerit bölüm şeridi, tek geri yolu "Bölümler"
      if (isStudent()) $(".lesson-band").classList.toggle("in-sec", L.sadeceSunum ? key === "etkinlik" : key !== "hub"); // yalnızca sunumlu derste bant sunumda görünür, Etkinlik'te gizlenir
      var bar = $(".top"), top = $(isStudent() || L.sadeceSunum ? (key === "hub" ? ".lesson-band" : "#b-" + key) : "#tabs").getBoundingClientRect().top - (getComputedStyle(bar).position === "sticky" ? bar.offsetHeight : 0) - 12;
      if (top < 0 || (key === "slayt" && !isStudent())) window.scrollBy(0, top);
    };
    lessonTab[id] = $('#tabs .tab[aria-selected="true"]').getAttribute("data-tab");
    setHistory("replaceState", lessonTab[id]);
    tabBack = { id: id, show: function (key) { showTab(key, false, true); } };
    if (yrM && yrM.oyunda()) showTab("etkinlik", false, true); // sayfa yenilendi, yarışma yarıdaydı: kaldığı yerden
    $("#app").onclick = function (e) {
      var b = e.target.closest("[data-tab]");
      if (b) showTab(b.getAttribute("data-tab"), b.classList.contains("tab-next") || !b.classList.contains("tab"));
    };
    $("#tabs").addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
      var i = tabBtns.indexOf(document.activeElement), n = tabBtns[(i + d + tabBtns.length) % tabBtns.length];
      e.preventDefault(); showTab(n.getAttribute("data-tab"), true);
    });

    // Defter
    var nbKey = "nb:" + id;
    var nbProg = function () { var n = store.get(nbKey, []).length, t = L.notebook.length, el = $("#nbProg"); el.textContent = n === t ? "✓ Hepsini yazdın (" + n + "/" + t + ")" : "Yazılan: " + n + " / " + t; el.classList.toggle("full", n === t); setTabDone("defter", n === t); };
    if ($("#nb")) $("#nb").addEventListener("change", function (e) {
      var i = +e.target.getAttribute("data-i"), arr = store.get(nbKey, []).filter(function (x) { return x !== i; });
      if (e.target.checked) arr.push(i);
      store.set(nbKey, arr); e.target.parentNode.classList.toggle("done", e.target.checked); nbProg();
      if (e.target.checked) { flash(e.target, "pop"); if (arr.length === L.notebook.length) flash($("#nbProg"), "pop"); }
    });
    if ($("#nbProg")) nbProg();
    // A4 defter sayfası: tek işaret (nbA4:<id>)
    var a4Key = "nbA4:" + id;
    var a4Show = function () { var d = store.get(a4Key, false), p = $("#a4Prog"); p.textContent = d ? "✓ Sayfayı defterine yazdın" : ""; p.classList.toggle("full", d); var b = $("#a4Done"); b.textContent = d ? "Geri al" : "Defterime yazdım"; b.className = "btn" + (d ? "" : " primary"); setTabDone("defter", d); };
    if ($("#a4Done")) { a4Show(); $("#a4Done").onclick = function () { var d = !store.get(a4Key, false); store.set(a4Key, d); a4Show(); if (d) flash($("#a4Prog"), "pop"); }; }

    if (!L.yakinda || L.activities) bindActivity(L);

    if (!L.yakinda && EK_BOLUM) bindQuiz($("#b-test"), L.quiz, "quiz:" + id, function (all) { setTabDone("test", all); }, { secs: quizSecs() });

    if (EK_BOLUM && L.crossword && L.crossword.length) bindCrossword(L);

    if ($("#resetLesson")) $("#resetLesson").onclick = function () { $("#resetBox").hidden = false; $("#resetMsg").textContent = ""; $("#resetNo").focus(); };
    if ($("#resetNo")) $("#resetNo").onclick = function () { $("#resetBox").hidden = true; $("#resetLesson").focus(); };
    if ($("#resetYes")) $("#resetYes").onclick = function () {
      var n = clearProgress(id), y = window.scrollY;
      render(true); window.scrollTo(0, y);
      $("#resetMsg").textContent = n + " kayıt silindi.";
      $("#resetLesson").focus();
    };
  }

  function bindActivity(L) {
    var simEl = $("#sim"), simLab = simEl && envNow() === "lab";
    if (simEl && L.gmail) { // bitti işareti saklanır, yazılanlar saklanmaz
      if (simLab) setTabDone("etkinlik", !!store.get("gm:" + L.id, false));
      BD.gmail.mount(simEl, { img: "content/img/" + L.id + "/", ben: L.gmail.ben, ogretmen: L.gmail.ogretmen, arkadas: L.gmail.arkadas, dosyalar: L.gmail.dosyalar, onDone: function (d) { if (d) { store.set("gm:" + L.id, true); if (simLab) setTabDone("etkinlik", true); } } });
    } else if (simEl && uygOf(L)) { // bitti işareti saklanır
      if (simLab) setTabDone("etkinlik", !!store.get("uyg:" + L.id, false));
      var parca = uygList(L);
      if (parca.length === 1) uygOf(L).mount(simEl, parca[0], { id: L.id, img: "content/img/" + L.id + "/", wide: envNow() === "tahta", onDone: function (d) { if (d) { store.set("uyg:" + L.id, true); if (simLab) setTabDone("etkinlik", true); } } });
      else { // birden çok parça: aşamalar. Üstte aşama sekmeleri, altta yalnızca açık aşama; sıradaki aşama öncekisi bitince açılır
        var bitti = function (i) { return !!store.get("uyg:" + L.id + ":" + i, false); };
        var acilabilir = function (i) { return i === 0 || bitti(i - 1); };
        var simdi = 0; while (simdi < parca.length - 1 && bitti(simdi)) simdi++;
        simEl.innerHTML = '<div class="tabs uy-asamalar" role="tablist" aria-label="Etkinlik aşamaları"></div>' + parca.map(function (x, i) {
          return '<div class="uy-asama" id="uya' + i + '" role="tabpanel" aria-labelledby="uyt' + i + '" hidden><div class="uy-yer"></div><div class="uy-gec"></div></div>'; }).join("");
        var bar = simEl.querySelector(".uy-asamalar"), pano = simEl.querySelectorAll(".uy-asama");
        var cizBar = function () {
          bar.innerHTML = parca.map(function (x, i) { var on = i === simdi, ok = acilabilir(i);
            return '<button type="button" class="tab' + (bitti(i) ? " done" : "") + '" role="tab" id="uyt' + i + '" aria-controls="uya' + i + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '"' + (ok ? "" : ' disabled title="Önceki aşamayı bitirince açılır"') + ' data-asama="' + i + '" aria-label="' + (i + 1) + ". aşama: " + esc(x.baslik || "") + (bitti(i) ? ", bitti" : ok ? "" : ", önceki aşamayı bitirince açılır") + '"><span>' + (bitti(i) ? "✓" : ok ? i + 1 : icon("lock")) + "</span>" + esc(x.baslik || "") + "</button>"; }).join("");
        };
        var gecDugmesi = function (i) {
          var g = pano[i].querySelector(".uy-gec");
          g.innerHTML = i < parca.length - 1 && bitti(i) ? '<p><b>✓ ' + (i + 1) + '. aşama tamam!</b> Sırada: ' + esc(parca[i + 1].baslik || "") + '</p><button type="button" class="btn primary uy-sonraki" data-asama="' + (i + 1) + '">' + (i + 2) + ". aşamaya geç →</button>" : "";
          // tek birincil düğme: aşamalar bitene dek alttaki "Sonraki bölüm" ikincil görünür
          var nb = simEl.closest(".block"); nb = nb && nb.querySelector(".tab-next .btn"); if (nb) nb.classList.toggle("primary", bitti(parca.length - 1));
        };
        var goster = function (i, odak) {
          simdi = i; cizBar();
          for (var k = 0; k < pano.length; k++) pano[k].hidden = k !== i;
          var yer = pano[i].querySelector(".uy-yer");
          if (!yer.getAttribute("data-acik")) {
            yer.setAttribute("data-acik", "1");
            BD.uyg.al(parca[i].tur).mount(yer, parca[i], { id: L.id, img: "content/img/" + L.id + "/", wide: envNow() === "tahta", onDone: function (d) {
              if (!d) return;
              store.set("uyg:" + L.id + ":" + i, true);
              if (i === parca.length - 1) { store.set("uyg:" + L.id, true); if (simLab) setTabDone("etkinlik", true); }
              cizBar(); gecDugmesi(i);
            } });
          }
          gecDugmesi(i);
          if (odak) { var t = bar.querySelector('[data-asama="' + i + '"]'); if (t) t.focus(); }
        };
        simEl.addEventListener("click", function (e) {
          var b = e.target.closest("[data-asama]"); if (!b || b.disabled) return;
          var i = +b.getAttribute("data-asama");
          goster(i, true); if (b.classList.contains("uy-sonraki")) simEl.scrollIntoView({ block: "start" });
        });
        bar.addEventListener("keydown", function (e) { // sekmelerde sağ/sol ok
          var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
          var n = simdi + d; if (n < 0 || n >= parca.length || !acilabilir(n)) return;
          e.preventDefault(); goster(n, true);
        });
        goster(simdi);
      }
    } else if (simEl) window.SimUI.mount(simEl, { lesson: L, os: osNow(), wide: envNow() === "tahta", store: store, onDone: function (d) { if (simLab) setTabDone("etkinlik", d); } });
    var ol = simLab ? null : $(".act-steps");
    if (ol) ol.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var key = ol.getAttribute("data-key"), i = +b.getAttribute("data-i"), arr = store.get(key, []);
      var on = arr.indexOf(i) < 0;
      arr = arr.filter(function (x) { return x !== i; }); if (on) arr.push(i);
      store.set(key, arr);
      b.parentNode.classList.toggle("done", on); b.textContent = on ? "Yaptım ✓" : "Yaptım";
      if (on) flash(b.parentNode, "pop");
      var all = arr.length === +ol.getAttribute("data-total");
      $(".finish").classList.toggle("show", all);
      setTabDone("etkinlik", all);
      if (on && all) celebrate($(".finish"));
    });
    if (ol) setTabDone("etkinlik", store.get(ol.getAttribute("data-key"), []).length === +ol.getAttribute("data-total"));
    if ($("#game")) bindGame(L);
  }

  // Ekrandaki oyunu durdurur: sekme ya da pencere arka plana geçince (tek dinleyici, her derste yenilenir)
  var gamePause = null;
  document.addEventListener("visibilitychange", function () { if (document.hidden && gamePause) gamePause(); });

  // Balon, yakala ve kargo bandı aynı iskeleti kullanır: kapak (Başla / Devam et), saat, yanlışta açıklama, bitiş.
  // Puan ve süre yok; yanlış seçimin cezası yok, kart ya da balon yoluna devam eder.
  // Kayıt oyun:<id>. Balon ve yakalada biten tur sayısı, bantta doğru kutuya giren paketler.
  function bindGame(L) {
    var root = $("#game"), k = window.gameKind(L), key = "oyun:" + L.id;
    var msg = $("#gMsg"), play = $(".g-play", root), endEl = $(".game-end", root);
    var tn = function (on) { var t = $("#b-oyun .tab-next"); if (t) t.hidden = !on; }; // "Sonraki bölüm" oyun bitene dek gizli
    var say = function (h, cls) { msg.innerHTML = h; msg.className = "fb" + (cls ? " " + cls : ""); };
    var finish = function (text, live) {
      play.hidden = true; endEl.hidden = false;
      var m = $(".fb", endEl); m.innerHTML = endMsg(text);
      if (live) { celebrate(m); $(".g-again", root).focus({ preventScroll: true }); }
      setTabDone("oyun", true); tn(true);
    };
    var again = function (reset, start) {
      $(".g-again", root).onclick = function () {
        reset(); setTabDone("oyun", false); tn(false);
        play.hidden = false; endEl.hidden = true; say("");
        start();
      };
    };
    if (k === "macera") return bindStory(L, root, key, say, finish, again, tn);

    var s = L.sort, field = $(".g-field", root), cover = $(".g-cover", root), goal = $(".g-goal", root), pauseB = $(".g-pause", root);
    var cat = function (c) { return esc(s.cats[c]); };
    var slow = !motionOn(); // hareket azaltılmışsa her şey daha yavaş akar
    var objs = [], run = false, raf = 0, last = 0, spawnIn = 0, G;
    var clearObjs = function () { objs.forEach(function (o) { if (o.el.parentNode) o.el.parentNode.removeChild(o.el); }); objs = []; };
    var drop = function (o) { objs.splice(objs.indexOf(o), 1); };
    var showCover = function (h, btn) { $("p", cover).innerHTML = h; $(".g-go", cover).textContent = btn; cover.hidden = false; pauseB.hidden = true; };
    var go = function () {
      cover.hidden = true; pauseB.hidden = false; run = true; last = 0;
      if (k === "yakala") field.focus({ preventScroll: true });
      if (!raf) raf = requestAnimationFrame(frame);
    };
    var pause = function () { if (!run) return; run = false; showCover("Oyun durdu.", "Devam et"); };
    var stop = function () { run = false; clearObjs(); };
    gamePause = pause;
    var frame = function (t) {
      raf = 0;
      if (!run || !document.body.contains(root)) return;
      if (!root.offsetParent || document.hidden) return pause(); // bölümden çıkıldı
      var dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t;
      G.step(dt);
      if (run) raf = requestAnimationFrame(frame);
    };
    $(".g-go", cover).onclick = function () { go(); };
    pauseB.onclick = function () { pause(); $(".g-go", cover).focus(); };

    // Balon ve yakala: turlar. Her turda bir grubun kartları aranır.
    var R = window.gameRounds(s, L.id), r = 0, caught = [];
    var lanesFree = function (n, test) { var f = []; for (var i = 0; i < n; i++) if (!objs.some(function (o) { return o.lane === i && test(o); })) f.push(i); return f; };
    var drawGoal = function () {
      var q = R[r];
      goal.innerHTML = '<span class="tag">Tur ' + (r + 1) + ' / ' + R.length + '</span> <span><b>' + cat(q.cat) + '</b> ' + (k === "balon" ? "olanları patlat" : "olanları yakala") + '</span> <span class="g-n">' + caught.length + ' / ' + q.need + '</span>';
    };
    var roundStart = function (first) {
      caught = []; clearObjs(); drawGoal(); spawnIn = 0;
      showCover((first ? "" : "Tur tamam! ") + "<b>" + (r + 1) + ". tur:</b> " + cat(R[r].cat) + (k === "balon" ? " olan balonları patlat." : " olan kartları yakala, ötekilerden kaç."), first ? "Başla" : "Sonraki tur");
    };
    var good = function (o) {
      caught.push(o.i); drawGoal();
      say("✓ <b>" + esc(s.items[o.i].t) + "</b>: " + cat(s.items[o.i].c) + ".", "r");
      if (caught.length < R[r].need) return;
      stop(); r++; store.set(key, r);
      if (r === R.length) finish(G.end(), true); else { roundStart(false); $(".g-go", cover).focus({ preventScroll: true }); }
    };
    var bad = function (o) { say("<b>" + esc(s.items[o.i].t) + "</b>: " + cat(s.items[o.i].c) + (k === "yakala" ? ". Bundan kaç, sen <b>" : ". Sen <b>") + cat(R[r].cat) + "</b> arıyorsun.", "h"); };
    var next = function () { return window.gamePick(s.items, R[r].cat, caught, objs.map(function (o) { return o.i; }), Math.random); };
    var total = function () { return R.reduce(function (t, q) { return t + q.need; }, 0); };

    if (k === "balon") G = {
      end: function () { return "Bütün balonlar tamam! " + R.length + " turda " + total() + " doğru balonu patlattın."; },
      step: function (dt) {
        var H = field.clientHeight, n = field.clientWidth < 520 ? 2 : 4, v = H / (slow ? 11 : 7.5);
        objs.slice().forEach(function (o) {
          o.y -= v * dt; o.el.style.top = o.y + "px";
          if (o.y < -o.el.offsetHeight) { drop(o); o.el.parentNode.removeChild(o.el); } // uçup gitti
        });
        spawnIn -= dt;
        var free = lanesFree(n, function (o) { return o.y > H - o.el.offsetHeight * 1.6; });
        if (spawnIn > 0 || !free.length) return;
        var i = next(); if (i < 0) return;
        var lane = free[Math.floor(Math.random() * free.length)], b = document.createElement("button");
        b.type = "button"; b.className = "g-balloon c" + (i % 4); b.textContent = s.items[i].t;
        b.style.left = "calc(" + (lane / n * 100) + "% + 8px)"; b.style.width = "calc(" + (100 / n) + "% - 16px)"; b.style.top = H + "px";
        field.insertBefore(b, cover); objs.push({ i: i, el: b, y: H, lane: lane });
        spawnIn = slow ? 1.8 : 1.2;
      }
    };
    if (k === "balon") field.addEventListener("click", function (e) {
      var b = e.target.closest(".g-balloon"); if (!b || b.disabled || !run) return;
      var o = objs.filter(function (x) { return x.el === b; })[0]; if (!o) return;
      b.disabled = true;
      if (s.items[o.i].c === R[r].cat) {
        drop(o); b.classList.add("pop"); setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 250);
        good(o);
      } else { b.classList.add("wrong"); flash(b, "shake"); bad(o); }
    });

    if (k === "yakala") {
      var lane = 1, catcher = $(".g-catcher", root);
      var move = function (d) { lane = Math.max(0, Math.min(2, lane + d)); catcher.style.left = (lane + 0.5) / 3 * 100 + "%"; };
      move(0);
      G = {
        end: function () { return "Bütün turlar tamam! Maskot " + total() + " doğru kartı yakaladı."; },
        step: function (dt) {
          var H = field.clientHeight, v = H / (slow ? 8 : 5.5), line = H - catcher.offsetHeight;
          objs.slice().forEach(function (o) {
            if (!run) return; // tur bu karede bitti, kartlar silindi
            o.y += v * dt; o.el.style.top = o.y + "px";
            var h = o.el.offsetHeight;
            if (!o.done && o.y + h >= line + h / 2) {
              o.done = true;
              if (o.lane === lane) { // sepete düştü
                drop(o); o.el.parentNode.removeChild(o.el);
                if (s.items[o.i].c === R[r].cat) { flash(catcher, "hop"); good(o); } else { flash(catcher, "shake"); bad(o); }
                return;
              }
            }
            if (o.y > H) { drop(o); o.el.parentNode.removeChild(o.el); }
          });
          if (!run) return;
          spawnIn -= dt;
          var free = lanesFree(3, function (o) { return o.y < o.el.offsetHeight * 1.3; });
          if (spawnIn > 0 || !free.length) return;
          var i = next(); if (i < 0) return;
          var ln = free[Math.floor(Math.random() * free.length)], d = document.createElement("div");
          d.className = "g-drop c" + (i % 4); d.textContent = s.items[i].t; d.setAttribute("aria-hidden", "true");
          d.style.left = "calc(" + (ln / 3 * 100) + "% + 8px)"; field.insertBefore(d, catcher);
          var o = { i: i, el: d, y: 0, lane: ln }; o.y = -d.offsetHeight; d.style.top = o.y + "px"; objs.push(o);
          spawnIn = slow ? 2.4 : 1.6;
        }
      };
      field.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
        if (d && run) { e.preventDefault(); move(d); }
      });
      field.addEventListener("click", function (e) {
        if (!run || e.target.closest(".g-cover")) return;
        var x = e.clientX - field.getBoundingClientRect().left; move(Math.floor(x / field.clientWidth * 3) - lane);
      });
      $$(".g-ctrl button", root).forEach(function (b) { b.onclick = function () { if (run) move(+b.getAttribute("data-mv")); }; });
    }

    if (k === "balon" || k === "yakala") {
      r = Math.min(store.get(key, 0), R.length);
      again(function () { r = 0; store.set(key, 0); }, function () { roundStart(true); });
      if (r === R.length) { finish(G.end(), false); return; }
      tn(false); roundStart(true);
      return;
    }

    // Kargo bandı: tek tur, her paket bir kez doğru kutuya girer. Tutulan paket bantta durur.
    var sorted = store.get(key, []), queue = [], sel = null;
    var bins = $$(".g-bin", root);
    var drawBant = function () {
      goal.innerHTML = '<span>Paketleri doğru kutuya koy.</span> <span class="g-n">' + sorted.length + ' / ' + s.items.length + '</span>';
      bins.forEach(function (b, c) { $("small", b).textContent = sorted.filter(function (i) { return s.items[i].c === c; }).length; });
    };
    var fillQueue = function () { queue = window.shuffleOrder(s.items.length, L.id).filter(function (i) { return sorted.indexOf(i) < 0; }); };
    var hold = function (o) {
      if (sel) { sel.el.classList.remove("sel"); sel.el.setAttribute("aria-pressed", "false"); }
      sel = o === sel ? null : o;
      if (sel) { sel.el.classList.add("sel"); sel.el.setAttribute("aria-pressed", "true"); say("<b>" + esc(s.items[sel.i].t) + "</b> elinde. Şimdi doğru kutuya bas."); }
    };
    G = {
      end: function () { return "Kargo tamam! " + s.items.length + " paketin hepsi doğru kutuda."; },
      step: function (dt) {
        var W = field.clientWidth, v = W / (slow ? 16 : 11);
        objs.slice().forEach(function (o) {
          if (o === sel) return;
          o.x += v * dt; o.el.style.left = o.x + "px";
          if (o.x > W) { drop(o); o.el.parentNode.removeChild(o.el); queue.push(o.i); say("<b>" + esc(s.items[o.i].t) + "</b> bandın sonuna kaçtı, birazdan yine gelecek."); }
        });
        spawnIn -= dt;
        var lastO = objs[objs.length - 1];
        if (spawnIn > 0 || !queue.length || objs.length >= 4 || (lastO && lastO.x < 16)) return;
        var i = queue.shift(), b = document.createElement("button");
        b.type = "button"; b.className = "g-pack"; b.textContent = s.items[i].t; b.setAttribute("aria-pressed", "false");
        field.insertBefore(b, cover);
        var o = { i: i, el: b, x: -b.offsetWidth }; b.style.left = o.x + "px"; objs.push(o);
        spawnIn = slow ? 3.2 : 2.3;
      }
    };
    field.addEventListener("click", function (e) {
      var b = e.target.closest(".g-pack"); if (!b || !run) return;
      hold(objs.filter(function (x) { return x.el === b; })[0]);
      if (sel && e.detail === 0) bins[0].focus();
    });
    bins.forEach(function (b, c) {
      b.onclick = function () {
        if (!run) return;
        if (!sel) { say("Önce banttan bir paket tut."); return; }
        var it = s.items[sel.i];
        if (it.c !== c) { flash(b, "shake"); say("<b>" + esc(it.t) + "</b> bu kutuya girmez. O, <b>" + cat(it.c) + "</b>.", "h"); return; }
        var o = sel; hold(o); drop(o); o.el.parentNode.removeChild(o.el);
        sorted.push(o.i); store.set(key, sorted); drawBant(); flash(b, "hop");
        say("✓ <b>" + esc(it.t) + "</b> kutusunda: " + cat(c) + ".", "r");
        if (sorted.length === s.items.length) { stop(); finish(G.end(), true); }
      };
    });
    var bantStart = function () { sel = null; clearObjs(); fillQueue(); drawBant(); spawnIn = 0; showCover("Paketler banttan gelecek. Birine bas, sonra doğru kutuya koy.", "Başla"); };
    again(function () { sorted = []; store.set(key, sorted); }, bantStart);
    if (sorted.length === s.items.length) { drawBant(); finish(G.end(), false); return; }
    tn(false); bantStart();
  }

  // Hikâyeli macera: her sahnede bir durum ve seçenekler. Uygun seçim hikâyeyi sürdürür;
  // öteki seçimde sonucu okunur, seçenek kapanır ve öğrenci başka yolu dener. Kayıt oyun:<id> = biten sahne sayısı.
  function bindStory(L, root, key, say, finish, again, tn) {
    var st = L.story, n = st.scenes.length, cur = 0, opts = $(".mac-opts", root), next = $(".mac-next", root);
    var show = function (i) {
      cur = i; var sc = st.scenes[i];
      $(".q-count", root).textContent = "Sahne " + (i + 1) + " / " + n;
      $(".mac-yer", root).textContent = sc.yer;
      $(".mac-text", root).textContent = sc.text;
      opts.innerHTML = sc.choices.map(function (c, j) { return '<button type="button" data-j="' + j + '">' + esc(c.t) + '</button>'; }).join("");
      say(""); next.hidden = true;
    };
    opts.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      var c = st.scenes[cur].choices[+b.getAttribute("data-j")], kbd = e.detail === 0;
      if (c.ok) {
        b.classList.add("right"); $$("button", opts).forEach(function (x) { x.disabled = true; });
        say("✓ " + esc(c.res), "r"); flash(b, "hop"); next.hidden = false;
        if (root.offsetParent) next.scrollIntoView({ block: "nearest", behavior: motionOn() ? "smooth" : "auto" });
        if (kbd) next.focus({ preventScroll: true });
      } else {
        b.classList.add("tried"); b.disabled = true;
        say(esc(c.res) + " Başka bir yol seç.", "h");
        if (kbd) { var o = $$("button", opts).filter(function (x) { return !x.disabled; })[0]; if (o) o.focus(); }
      }
    });
    next.onclick = function () {
      store.set(key, cur + 1);
      if (cur + 1 === n) return finish(esc(st.end), true);
      show(cur + 1); $("button", opts).focus();
    };
    again(function () { store.set(key, 0); }, function () { show(0); $("button", opts).focus(); });
    var at = Math.min(store.get(key, 0), n);
    if (at === n) { show(n - 1); finish(esc(st.end), false); } else { tn(false); show(at); }
  }

  /* ---------- Bulmaca ---------- */
  function bindCrossword(L) {
    var X = window.buildCrossword(L.crossword), K = function (r, c) { return r + "," + c; }, root = $("#cw");
    var nums = {}; X.words.forEach(function (w) { nums[K(w.r, w.c)] = w.n; });
    var board = "";
    for (var r = 0; r < X.rows; r++) for (var c = 0; c < X.cols; c++) {
      var k = K(r, c);
      board += X.cells[k] ? '<div class="cw-cell" data-k="' + k + '">' + (nums[k] ? '<span class="cw-num">' + nums[k] + '</span>' : "") + '<input maxlength="2" aria-label="Satır ' + (r + 1) + ' sütun ' + (c + 1) + '" autocomplete="off" spellcheck="false"></div>' : "<div></div>";
    }
    var list = function (dir) { return X.words.filter(function (w) { return w.dir === dir; }).sort(function (a, b) { return a.n - b.n; }).map(function (w) { return '<li data-w="' + X.words.indexOf(w) + '"><b>' + w.n + '.</b> ' + esc(w.clue) + ' <small>(' + w.a.length + ')</small></li>'; }).join(""); };
    root.innerHTML = '<div class="cw-board-wrap"><div class="cw-board" style="--cols:' + X.cols + ';grid-template-columns:repeat(' + X.cols + ',var(--cell))">' + board + '</div></div>' +
      '<div class="cw-clues"><div><h3>Soldan sağa</h3><ol>' + list("a") + '</ol></div><div><h3>Yukarıdan aşağıya</h3><ol>' + list("d") + '</ol></div>' +
      '<div class="row"><button type="button" class="btn primary" id="cwCheck">Kontrol et</button><button type="button" class="btn" id="cwHint">Bir harf göster</button><button type="button" class="btn" id="cwClear">Temizle</button></div><div class="cw-msg" id="cwMsg" aria-live="polite"></div></div>';

    var cellEl = function (k) { return $('.cw-cell[data-k="' + k + '"]', root); };
    var inp = function (k) { var el = cellEl(k); return el && $("input", el); };
    var cellsOf = function (w) { var out = []; for (var i = 0; i < w.a.length; i++) out.push(K(w.r + (w.dir === "d" ? i : 0), w.c + (w.dir === "a" ? i : 0))); return out; };
    var wordsAt = function (k) { return X.words.filter(function (w) { return cellsOf(w).indexOf(k) >= 0; }); };
    var saveKey = "cw:" + L.id, saved = store.get(saveKey, {});
    Object.keys(saved).forEach(function (k) { var i = inp(k); if (i) i.value = saved[k]; });
    var persist = function () { var o = {}; $$(".cw-cell", root).forEach(function (el) { var v = $("input", el).value; if (v) o[el.getAttribute("data-k")] = v; }); store.set(saveKey, o); };
    var msg = function (t, good, end) { var m = $("#cwMsg"); if (end) m.innerHTML = endMsg(t); else m.textContent = t; m.className = "cw-msg " + (good ? "r" : "w") + (end ? " end-msg" : ""); };
    var cur = null, curWord = null;
    function select(k, w) {
      var opts = wordsAt(k);
      curWord = w && opts.indexOf(w) >= 0 ? w : (curWord && opts.indexOf(curWord) >= 0 ? curWord : opts[0]);
      cur = k;
      $$(".cw-cell", root).forEach(function (el) { el.classList.remove("hl", "active"); });
      cellsOf(curWord).forEach(function (x) { cellEl(x).classList.add("hl"); });
      cellEl(k).classList.add("active");
      $$(".cw-clues li", root).forEach(function (li) { li.classList.toggle("on", +li.getAttribute("data-w") === X.words.indexOf(curWord)); });
      var i = inp(k); if (document.activeElement !== i) i.focus();
    }
    function step(d) { var cs = cellsOf(curWord), i = cs.indexOf(cur) + d; if (i >= 0 && i < cs.length) select(cs[i], curWord); }
    var wasSolved = {}, wasAll = false, ready = false; // ready: açılıştaki kayıtlı çözümler dalga yapmasın
    function solved() {
      var all = true;
      X.words.forEach(function (w, wi) {
        var ok = cellsOf(w).every(function (k, i) { return inp(k).value === w.a[i]; });
        $('.cw-clues li[data-w="' + wi + '"]', root).classList.toggle("solved", ok);
        if (ok) cellsOf(w).forEach(function (k, i) {
          var el = cellEl(k); el.classList.add("ok");
          if (ready && !wasSolved[wi]) { el.style.animationDelay = Math.min(i * 50, 600) + "ms"; flash(el, "wave"); }
        });
        wasSolved[wi] = ok;
        if (!ok) all = false;
      });
      if (all && ready && !wasAll) celebrate(root); // mesaj metni değişince silinmesin diye bulmaca kutusuna
      wasAll = all;
      setTabDone("bulmaca", all);
      return all;
    }
    $$(".cw-cell", root).forEach(function (el) {
      var k = el.getAttribute("data-k"), i = $("input", el);
      i.addEventListener("mousedown", function (e) { if (cur === k) { e.preventDefault(); var o = wordsAt(k); if (o.length > 1) select(k, o.filter(function (w) { return w !== curWord; })[0]); } });
      i.addEventListener("focus", function () { if (cur !== k) select(k); });
      i.addEventListener("input", function () {
        var ch = window.cwClean(i.value).slice(-1);
        i.value = ch; el.classList.remove("ok", "bad"); persist(); $("#cwMsg").textContent = "";
        if (solved()) msg("Harika! Bulmacayı tamamen çözdün.", true, true);
        if (ch) { flash(i, "pop"); step(1); }
      });
      i.addEventListener("keydown", function (e) {
        var p = k.split(",").map(Number);
        var mv = function (dr, dc, dir) { var n = K(p[0] + dr, p[1] + dc); if (X.cells[n]) select(n, wordsAt(n).filter(function (x) { return x.dir === dir; })[0]); e.preventDefault(); };
        if (e.key === "Backspace" && !i.value) { e.preventDefault(); step(-1); inp(cur).value = ""; persist(); }
        else if (e.key === "ArrowRight") mv(0, 1, "a"); else if (e.key === "ArrowLeft") mv(0, -1, "a");
        else if (e.key === "ArrowDown") mv(1, 0, "d"); else if (e.key === "ArrowUp") mv(-1, 0, "d");
      });
    });
    $$(".cw-clues li", root).forEach(function (li) { li.onclick = function () { var w = X.words[+li.getAttribute("data-w")]; select(cellsOf(w)[0], w); }; });
    $("#cwCheck").onclick = function () {
      var filled = 0, wrong = 0, total = Object.keys(X.cells).length;
      $$(".cw-cell", root).forEach(function (el) {
        var v = $("input", el).value; el.classList.remove("ok", "bad"); if (!v) return; filled++;
        if (v === X.cells[el.getAttribute("data-k")]) el.classList.add("ok"); else { el.classList.add("bad"); wrong++; }
      });
      if (solved()) msg("Harika! Bulmacayı tamamen çözdün.", true, true);
      else if (!filled) msg("Önce birkaç kutuyu doldur.", false);
      else if (wrong) msg(wrong + " harf yanlış, ✕ işaretli kutulara tekrar bak.", false);
      else msg("Şimdiye kadar hepsi doğru! " + (total - filled) + " kutu kaldı.", true);
    };
    $("#cwHint").onclick = function () {
      var t = cur && inp(cur).value !== X.cells[cur] ? cur : Object.keys(X.cells).filter(function (k) { return inp(k).value !== X.cells[k]; })[0];
      if (!t) return; inp(t).value = X.cells[t]; cellEl(t).classList.add("ok"); persist(); select(t);
      if (solved()) msg("Harika! Bulmacayı tamamen çözdün.", true, true);
    };
    $("#cwClear").onclick = function () { $$(".cw-cell", root).forEach(function (el) { $("input", el).value = ""; el.classList.remove("ok", "bad"); }); persist(); solved(); $("#cwMsg").textContent = ""; };
    solved(); ready = true;
  }

  /* ---------- Kazanım haritası ---------- */
  function viewMap() {
    var html = '<nav class="crumbs"><a href="#home">Ana sayfa</a> › Kazanım haritası</nav>' +
      '<div class="section-h"><h1>Kazanım haritası</h1><p>Her kazanımın süreç bileşenleri ve onları işleyen dersler. Yeşil: hazır bir derste işleniyor. Boş: henüz ders yok. Hazır dersi olan temalar açık gelir.</p></div>';
    ["5", "6"].forEach(function (g) {
      var total = 0, covered = 0, units = "";
      BD.program[g].themes.forEach(function (t) {
        var tHead = '<div class="unit-h"><h3><span class="tn-sq" aria-hidden="true" style="background:var(--theme-' + t.no + ')">' + t.no + '</span><span class="sr">Tema ' + t.no + ': </span>' + esc(t.name) + '</h3><small>';
        if (!t.outcomes) { units += '<div class="unit">' + tHead + 'Kazanımlar eklenecek</small></div></div>'; return; }
        var rows = "", tTotal = 0, tCovered = 0;
        t.outcomes.forEach(function (o) {
          var ls = lessonsFor(o.code);
          var weeks = (BD.plan[g] || []).filter(function (x) { return planCodes(x).indexOf(o.code) >= 0; }).map(function (x) { return x.w; });
          rows += '<tr class="oc"><td><code>' + o.code + '</code></td><td colspan="2">' + esc(o.title) + (weeks.length ? ' <span class="hint">· ' + weeks.join(", ") + '. hafta</span>' : "") + '</td></tr>';
          o.parts.forEach(function (p) {
            tTotal++;
            var by = ls.filter(function (l) { return l.covers.indexOf(p.k) >= 0; });
            if (by.length) tCovered++;
            rows += '<tr><td style="padding-left:24px"><span class="tag ' + (by.length ? "ready" : "soon") + '">' + p.k + '</span></td><td>' + esc(p.t) + '</td><td>' +
              (by.length ? by.map(function (l) { return '<a href="#ders-' + l.id + '">' + esc(l.title) + '</a>'; }).join("<br>") : '<span class="hint">Ders yok</span>') + '</td></tr>';
          });
        });
        total += tTotal; covered += tCovered;
        units += '<details class="unit"' + (tCovered ? " open" : "") + '><summary>' + tHead + (t.hours ? t.hours + " ders saati · " : "") + tCovered + '/' + tTotal + ' süreç bileşeni' + CHEV + '</small></div></summary>' +
          '<div class="cov-wrap"><table class="cov-table"><thead><tr><th style="width:120px">Kod</th><th>Kazanım / süreç bileşeni</th><th style="width:220px">Ders</th></tr></thead><tbody>' + rows + '</tbody></table></div></details>';
      });
      var pct = total ? Math.round(covered / total * 100) : 0;
      html += '<section><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2>' + g + '. sınıf</h2><div><span class="stat">' + covered + '/' + total + '</span> <span class="hint">süreç bileşeni hazır (%' + pct + ')</span><div class="cov-bar" style="width:220px"><span style="width:' + pct + '%"></span></div></div></div>' +
        units + '</section>';
    });
    return html;
  }

  /* ---------- Çalışma kâğıtları ---------- */
  function viewSheets() {
    var lessons = Object.keys(BD.lessons).map(function (k) { return BD.lessons[k]; }).sort(function (a, b) { return a.week - b.week; });
    return '<nav class="crumbs"><a href="#home">Ana sayfa</a> › Çalışma kâğıtları</nav>' +
      '<div class="section-h"><h1>Çalışma kâğıtları</h1><p>Her ders için yazdırılabilir sayfa: konu özeti, deftere yaz, bilgisayarsız etkinlik, test, boş bulmaca ve isteğe bağlı cevap anahtarı. Yalnızca hazır dersler listelenir.</p></div>' +
      ["5", "6"].map(function (g) {
        var rows = lessons.filter(function (l) { return String(l.grade) === g && !l.yakinda; }).map(function (l) {
          return '<li><a class="week" href="#yazdir-' + l.id + '"><span><b class="wk">' + l.week + '. hafta</b> · ' + esc(l.title) + '</span><span class="row"><span class="tag code">' + l.outcome + '</span><span aria-hidden="true">→</span></span></a></li>';
        }).join("");
        return '<section class="unit"><div class="unit-h"><h2><span class="tn-sq" aria-hidden="true" style="background:var(' + (g === "6" ? "--grade-6" : "--action-primary") + ')">' + g + '</span>' + g + '. sınıf</h2></div>' + (rows ? '<ul class="weeks">' + rows + '</ul>' : '<div class="unit-note">Bu sınıfın hazır dersi henüz yok.</div>') + '</section>';
      }).join("");
  }

  /* ---------- Sınıf ayarları (#ogretmen) ---------- */
  function viewTeacher() {
    var optBtn = function (key, val, label, small) { return '<button type="button" data-set="' + key + '" data-val="' + val + '" aria-pressed="' + (String(S[key]) === String(val)) + '">' + label + (small ? '<small>' + esc(small) + '</small>' : "") + '</button>'; };
    return '<nav class="crumbs"><a href="#home">Ana sayfa</a> › Sınıf ayarları</nav>' +
      '<div class="section-h"><h1>Sınıf ayarları</h1><p>Okulunuzun şartlarını bir kez ayarlayın. Ders sayfalarındaki etkinlikler ve yönergeler buna göre değişir. Ayarlar bu bilgisayarda saklanır.</p></div>' +
      '<div class="settings">' +
        '<div class="setting card"><h3>' + sq("okul", "var(--theme-1)") + 'Sınıf ortamı</h3><div class="opt-group">' + Object.keys(BD.envs).map(function (k) { return optBtn("env", k, icon(BD.envs[k].icon) + " " + BD.envs[k].name, BD.envs[k].desc); }).join("") + '</div></div>' +
        '<div class="setting card"><h3>' + sq("ekran", "var(--theme-3)") + 'Bilgisayarlardaki işletim sistemi</h3><div class="opt-group">' + optBtn("os", "pardus", "Pardus", "MEB okullarında ve etkileşimli tahtalarda (ETAP) yaygın") + optBtn("os", "windows", "Windows", "Etkinlik yönergeleri Windows menülerine göre yazılır") + '</div></div>' +
        '<div class="setting card"><h3>' + sq("wifi", "var(--theme-2)") + 'İnternet bağlantısı</h3><div class="opt-group">' + optBtn("internet", "true", "İnternet var", "İsteğe bağlı çevrim içi araştırma önerileri gösterilir") + optBtn("internet", "false", "İnternet yok / çok yavaş", "Sadece site içindeki bilgi kartları kullanılır") + '</div></div>' +
        '<div class="setting card"><h3>' + sq("hareket", "var(--theme-5)") + 'Animasyonlar</h3><div class="opt-group">' + optBtn("motion", "full", "Açık", "Sayfa geçişleri, düğme hissi ve kutlamalar") + optBtn("motion", "reduced", "Azaltılmış", "Yavaş tahtalar için: hareket yok, sadece renk değişir") + '</div></div>' +
        '<div class="setting card"><h3>' + sq("clock", "var(--theme-6)") + 'Mini test süresi</h3><div class="opt-group">' + optBtn("quizTimer", "on", "Her soruda 45 saniye", "Süre dolunca doğru cevap ve nedeni gösterilir") + optBtn("quizTimer", "off", "Süresiz", "Sorular yine tek tek gelir. Yavaş okuyan ya da özel gereksinimli öğrenciler için") + '</div></div>' +
        '<div class="setting card"><h3>' + sq("sil", "var(--theme-4)") + 'Öğrenci ilerlemesi</h3><p class="hint" style="margin:0">Bu bilgisayarda kayıtlı "Yaptım" işaretleri, sanal masaüstü görevleri, defter kutuları, test cevapları, bulmaca harfleri ve son açılan ders. Bilgisayarı başka bir sınıf kullanacaksa silin. Ayarlarınız silinmez.</p>' +
          '<div class="row"><button type="button" class="btn" id="clrAsk">Bu bilgisayardaki öğrenci ilerlemesini sil</button><span class="hint" id="clrMsg" role="status"></span></div>' +
          '<div class="confirm-box" id="clrBox" hidden><p style="margin:0 0 8px"><b>Emin misiniz?</b> Bu bilgisayardaki bütün derslerin öğrenci ilerlemesi silinecek. Bu işlem geri alınamaz.</p>' +
          '<div class="row"><button type="button" class="btn primary" id="clrYes">Evet, sil</button><button type="button" class="btn" id="clrNo">Vazgeç</button></div></div></div>' +
      '</div>';
  }
  function bindTeacher() {
    var box = $("#clrBox"), ask = $("#clrAsk"), clrMsg = $("#clrMsg");
    ask.onclick = function () { box.hidden = false; clrMsg.textContent = ""; $("#clrNo").focus(); };
    $("#clrNo").onclick = function () { box.hidden = true; ask.focus(); };
    $("#clrYes").onclick = function () { var n = clearProgress(); box.hidden = true; clrMsg.textContent = n + " kayıt silindi."; ask.focus(); };
    $$("[data-set]").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-set"), v = b.getAttribute("data-val");
        S[k] = k === "internet" ? v === "true" : v; saveSettings(); applyMotion();
        $$('[data-set="' + k + '"]').forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      };
    });
  }

  /* ---------- Yazdırılabilir çalışma kâğıdı ---------- */
  var printOpts = store.get("printOpts", { konu: true, defter: true, etkinlik: true, test: true, bulmaca: true, cevap: false, gorsel: false });
  function viewPrint(id) {
    var L = lessonById(id); if (!L || L.yakinda) return viewNotFound();
    var oc = outcome(L.outcome), A = L.activities.kagit;
    var box = function (k, label) { return '<label><input type="checkbox" data-po="' + k + '"' + (printOpts[k] ? " checked" : "") + '> ' + label + '</label>'; };
    var h = '<div class="print-bar no-print"><a class="btn" href="#ders-' + id + '">← Derse dön</a><button type="button" class="btn primary" id="doPrint">' + icon("yazdir") + ' Yazdır</button>' +
      box("konu", "Konu özeti") + box("defter", "Deftere yaz") + box("etkinlik", "Etkinlik") + box("test", "Test") + box("bulmaca", "Bulmaca") + box("cevap", "Cevap anahtarı") + box("gorsel", "Slayt görselleri") + (L.sim ? box("gozlem", "Gözlem tablosu") : "") +
      '<span class="hint" id="printMsg"></span></div>';
    h += '<div class="sheet">';
    h += '<div class="row" style="justify-content:space-between"><b>Bilişim Teknolojileri ve Yazılım · ' + L.grade + '. sınıf · ' + L.week + '. hafta</b><span>' + L.outcome + '</span></div>';
    h += '<h1 style="margin-top:8px">' + esc(L.title) + '</h1><div class="who"><div>Ad Soyad:</div><div>Sınıf/Şube:</div><div>No:</div></div>';
    h += '<p style="margin:0;font-size:.9rem"><b>Kazanım:</b> ' + L.outcome + ' ' + esc(oc ? oc.title : "") + '</p>';
    if (printOpts.konu) {
      h += '<h2>Konu özeti</h2>' + L.slides.filter(function (s) { return s.type !== "title" && !s.end && (!s.img || printOpts.gorsel); }).map(function (s) {
        return '<div class="keep" style="margin-bottom:8px"><b>' + esc(s.h || "") + '</b>' + (s.p ? ' ' + esc(s.p) : "") +
          (s.list ? '<ul>' + s.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : "") +
          (s.cols ? '<ul>' + s.cols.map(function (c) { return '<li><b>' + esc(c.h) + ':</b> ' + esc(c.p) + '</li>'; }).join("") + '</ul>' : "") +
          (s.tree ? '<pre style="margin:4px 0;font-family:var(--font-mono);font-size:.85rem">' + esc(s.tree) + '</pre>' : "") +
          (s.reveal ? '<div><i>Cevap:</i> ' + esc(s.reveal) + '</div>' : "") +
          (printOpts.gorsel && (s.img || s.side) ? '<div class="print-img-wrap">' + imgBlock(L.id, s.img || s.side, s.alt, "print-slide-img") + '</div>' : "") +
          '</div>';
      }).join("");
      if (L.infoCards) h += '<div class="keep"><b>Bilgi kartları</b><ul>' + L.infoCards.map(function (c) { return '<li><b>' + esc(c.h) + ':</b> ' + esc(c.p) + '</li>'; }).join("") + '</ul></div>';
    }
    if (printOpts.defter) h += '<h2>Defterime yazıyorum</h2>' + (L.defterSayfa ? '<div class="a4-print">' + BD.defterSayfa.govde(L.defterSayfa).replace(/<\/?mark>/g, "") + '</div>' : '<ol>' + L.notebook.map(function (n) { return '<li>' + n.t.replace(/<\/?mark>/g, "") + '</li>'; }).join("") + '</ol>');
    if (printOpts.etkinlik) {
      h += '<h2>Etkinlik: ' + esc(A.title) + '</h2><p style="margin:0 0 6px"><b>Hedef:</b> ' + esc(A.goal) + '</p>';
      if (A.needs) h += '<p style="margin:0 0 6px;font-size:.9rem"><b>Gerekenler:</b> ' + A.needs.map(esc).join(", ") + '</p>';
      h += '<ol>' + A.steps.map(function (s) { return '<li>' + esc(typeof s === "string" ? s : s.t) + '</li>'; }).join("") + '</ol>';
      (A.sheet || []).forEach(function (t) {
        h += '<div class="keep" style="margin-top:12px"><b>' + esc(t.h) + '</b>';
        if (t.type === "table") h += '<table style="margin-top:6px"><tr>' + t.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join("") + '</tr>' + t.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + (x ? esc(x) : "&nbsp;") + '</td>'; }).join("") + '</tr>'; }).join("") + '</table>';
        if (t.type === "lines") { h += '<div class="lines">'; for (var i = 0; i < (t.n || 3); i++) h += '<div></div>'; h += '</div>'; }
        if (t.type === "box") h += '<div style="border:1.5px dashed #555;height:' + (t.height || 160) + 'px;margin-top:6px;border-radius:8px"></div>';
        h += '</div>';
      });
    }
    if (printOpts.test) h += '<h2>Kendimi değerlendiriyorum</h2>' + L.quiz.map(function (q, i) { return '<div class="q-print keep"><b>' + (i + 1) + '. ' + esc(q.q) + '</b><br>' + q.o.map(function (o, oi) { return '<span>' + String.fromCharCode(65 + oi) + ') ' + esc(o) + '</span>'; }).join("") + '</div>'; }).join("");
    var X = L.crossword && L.crossword.length ? window.buildCrossword(L.crossword) : null;
    if (printOpts.bulmaca && X) {
      var nums = {}, grid = "";
      X.words.forEach(function (w) { nums[w.r + "," + w.c] = w.n; });
      for (var r = 0; r < X.rows; r++) for (var c = 0; c < X.cols; c++) { var k = r + "," + c; grid += X.cells[k] ? '<div class="c">' + (nums[k] ? '<small>' + nums[k] + '</small>' : "") + '</div>' : "<div></div>"; }
      var cl = function (d) { return X.words.filter(function (w) { return w.dir === d; }).sort(function (a, b) { return a.n - b.n; }).map(function (w) { return '<li>' + w.n + '. ' + esc(w.clue) + ' (' + w.a.length + ')</li>'; }).join(""); };
      h += '<h2>Bulmaca</h2><div class="keep"><div class="print-cw" style="grid-template-columns:repeat(' + X.cols + ',30px)">' + grid + '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:.9rem"><div><b>Soldan sağa</b><ul style="list-style:none;padding:0">' + cl("a") + '</ul></div><div><b>Yukarıdan aşağıya</b><ul style="list-style:none;padding:0">' + cl("d") + '</ul></div></div></div>';
    }
    if (printOpts.cevap) {
      h += '<h2>Cevap anahtarı (öğretmen için)</h2><p style="margin:0">' + L.quiz.map(function (q, i) { return (i + 1) + ") " + String.fromCharCode(65 + q.a); }).join(" · ") + '</p>';
      if (X) { h += '<p style="margin:6px 0 0">Bulmaca: ' + X.words.slice().sort(function (a, b) { return a.n - b.n || (a.dir > b.dir ? 1 : -1); }).map(function (w) { return w.n + (w.dir === "a" ? "→" : "↓") + " " + w.a; }).join(", ") + '</p>'; }
      if (L.sort) h += '<p style="margin:6px 0 0">Oyun grupları: ' + L.sort.cats.map(function (c, ci) { return '<b>' + esc(c) + ':</b> ' + L.sort.items.filter(function (x) { return x.c === ci; }).map(function (x) { return esc(x.t); }).join(", "); }).join(" · ") + '</p>';
    }
    if (printOpts.gozlem && L.sim) {
      var LS = L.activities.lab.steps, rows = "";
      for (var gi = 0; gi < 15; gi++) rows += '<tr><td>&nbsp;</td>' + LS.map(function () { return "<td></td>"; }).join("") + '</tr>';
      h += '<h2>Gözlem tablosu (öğretmen için): gerçek bilgisayarda</h2><div class="keep"><table class="obs"><tr><th>Ad Soyad</th>' + LS.map(function (x, i) { return '<th>' + (i + 1) + '</th>'; }).join("") + '</tr>' + rows + '</table>' +
        '<ol style="font-size:.85rem;margin-top:6px">' + LS.map(function (st) { return '<li>' + esc(typeof st === "string" ? st : st.t) + '</li>'; }).join("") + '</ol></div>';
    }
    h += '<div class="foot">Bilişim Defterim · MEB Türkiye Yüzyılı Maarif Modeli BTY programına göre hazırlanmıştır.</div></div>';
    return h;
  }
  function bindPrint(id) {
    bindSlideImages($(".sheet"));
    $("#doPrint").onclick = function () { try { window.print(); } catch (e) {} setTimeout(function () { $("#printMsg").textContent = "Yazdırma penceresi açılmadıysa: Ctrl + P"; }, 600); };
    $$("[data-po]").forEach(function (c) { c.onchange = function () { printOpts[c.getAttribute("data-po")] = c.checked; store.set("printOpts", printOpts); render(true); }; });
  }

  /* ---------- Rol ---------- */
  function applyRole() {
    var c = document.documentElement.classList;
    c.toggle("role-ogrenci", isStudent());
    c.toggle("big", !isStudent() && store.get("big", false)); // A+ tahta için: öğrenci kendi bilgisayarında, düğmesi de yok
    $("#q").placeholder = isStudent() ? "Ders ya da hafta ara" : "Ders, hafta, kod";
  }

  // Hakkımızda: sitenin ne olduğu ve kimlerin hazırladığı
  function viewAbout() {
    return '<nav class="crumbs"><a href="#home">Ana sayfa</a> › Hakkımızda</nav>' +
      '<div class="hello about"><h1>Hakkımızda</h1>' +
      '<p>Bilişim Defterim, 5. ve 6. sınıf Bilişim Teknolojileri ve Yazılım dersinin sitesidir. Dersler MEB Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanır.</p>' +
      '<p>Siteyi Yıldız Teknik Üniversitesi Bilgisayar ve Öğretim Teknolojileri Öğretmenliği öğrencileri <b>Efe Erman</b>, <b>Cem Gedikoğlu</b> ve <b>Kadem Kalender</b> hazırladı. Öğretmenlik uygulamasında sınıfta kullanılıyor.</p></div>' +
      '<div class="row"><a class="btn" href="#home">← Ana sayfa</a></div>';
  }
  function viewNotFound() { return '<div class="empty">' + mascot() + '<h2>Bu sayfa bulunamadı</h2><p>' + (isStudent() ? "Ana sayfaya dönüp sınıfını seçebilirsin." : "Ana sayfadan sınıf ve hafta seçebilirsiniz.") + '</p><a class="btn" href="#home">Ana sayfaya dön</a></div>'; }

  /* ---------- Arama ---------- */
  function initSearch() {
    var qIn = $("#q"), res = $("#results"), status = $("#searchStatus");
    var items = [];
    // Hazır derslerde defter maddeleri, slayt başlıkları ve bulmaca kelimeleri de aranır.
    var lessonWords = function (id) {
      var L = id ? lessonById(id) : null; if (!L) return "";
      return L.notebook.map(function (n) { return n.t.replace(/<[^>]+>/g, ""); }).concat(L.slides.map(function (s) { return s.h || ""; }), (L.crossword || []).map(function (c) { return c.a + " " + c.c; })).join(" ");
    };
    ["5", "6"].forEach(function (g) { (BD.plan[g] || []).forEach(function (p) { var cs = planCodes(p), ts = cs.map(function (c) { var o = outcome(c); return c + " " + (o ? o.title : ""); }).join(" "); items.push({ g: g, t: p.title, w: p.w, ev: p.event, code: cs.join(", "), lesson: p.lesson, nt: norm(p.title), ots: cs.map(function (c) { var o = outcome(c); return o ? o.title : ""; }), hay: norm(p.title + " " + ts + " " + (p.note || "") + " " + lessonWords(p.lesson)) }); }); });
    // Kısa sorgu kelime başından eşleşir: "ağ" "Sağlık"ı bulmasın.
    var matchWord = function (hay, v) { return v.length > 3 ? hay.indexOf(v) >= 0 : (" " + hay.replace(/[^a-z0-9.]+/g, " ")).indexOf(" " + v) >= 0; };
    // Öğretmenin kullanabileceği başka adlar (norm() edilmiş): kelime ya da karşılığından biri geçmeli
    var SYN = { kodlama: ["programlama", "algoritma"], programlama: ["kodlama"], zip: ["sikistir"], rar: ["sikistir"], word: ["kelime islem"], writer: ["kelime islem"], powerpoint: ["sunu"], impress: ["sunu"], slayt: ["sunu"], sifre: ["parola"], parola: ["sifre"], virus: ["zararli"], photoshop: ["gorsel duzen"], gimp: ["gorsel duzen"], scratch: ["blok"] };
    // Birden çok kelime sırası ve aradaki kelimeler önemsiz, hepsi geçmeli
    var matches = function (hay, v) { return v.split(/\s+/).every(function (w) { return [w].concat(SYN[w] || []).some(function (s) { return matchWord(hay, s); }); }); };
    qIn.addEventListener("input", function () {
      var v = norm(qIn.value.trim());
      // "7", "7. hafta", "7.hafta", "hafta 7": hafta numarasıyla arama
      var wm = /^(?:hafta\s*)?(\d{1,2})(?:\s*\.?\s*(?:hafta)?)?$/.exec(v), wk = wm ? +wm[1] : 0;
      if (v.length < 2 && !wk) { res.classList.remove("show"); status.textContent = ""; return; }
      // Başlığında geçenler önce gelir; başlıkta geçmeyen sonuçta nedeni (kazanım adı) yazar
      var inTitle = function (x) { return wk || matches(x.nt, v); };
      var all = items.filter(function (x) { return wk ? x.w === wk : matches(x.hay, v); }).sort(function (a, b) { return (inTitle(a) ? 0 : 1) - (inTitle(b) ? 0 : 1); }), hits = all.slice(0, 8);
      res.innerHTML = hits.length ? hits.map(function (x) { var why = inTitle(x) ? "" : x.ots.filter(function (o) { return matches(norm(o), v); })[0]; return '<a href="' + (x.lesson ? "#ders-" + x.lesson : "#sinif-" + x.g + "-" + x.w) + '">' + esc(x.t) + '<small>' + x.g + '. sınıf · ' + x.w + '. hafta · ' + (x.ev ? "Özel hafta" : (isStudent() ? "" : x.code + ' · ') + (x.lesson ? "Hazır" : "Yakında")) + '</small>' + (why ? '<small>' + esc(why) + '</small>' : "") + '</a>'; }).join("") + (all.length > hits.length ? '<div class="more">İlk ' + hits.length + ' sonuç. Daha fazlası için aramayı daraltın.</div>' : "") : wk >= 1 && wk <= WEEKS ? "<div>" + wk + ". hafta için plan henüz girilmedi.</div>" : "<div>\"" + esc(qIn.value.trim()) + "\" için sonuç yok. Ders adı ya da hafta numarası yazın.</div>";
      status.textContent = hits.length ? all.length + " sonuç bulundu" : res.textContent;
      res.classList.add("show");
    });
    res.addEventListener("click", function (e) { if (e.target.closest("a")) { res.classList.remove("show"); qIn.value = ""; } });
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) res.classList.remove("show"); });
    qIn.addEventListener("keydown", function (e) { if (e.key === "Escape") res.classList.remove("show"); if (e.key === "Enter") { var a = $("a", res); if (a) { location.hash = a.getAttribute("href"); res.classList.remove("show"); qIn.value = ""; } } });
  }

  /* ---------- Yönlendirme ---------- */
  function render(keepScroll) {
    var h = (location.hash || "#home").slice(1), app = $("#app"), m;
    app.onclick = null; tabBack = null;
    app.classList.toggle("enter", !keepScroll); // yerinde yenilemede (ortam, yazdırma seçeneği) geçiş yok
    // Öğrenci öğretmen sayfalarına adresle gelirse ana sayfayı görür (cevap anahtarı yazdırma sayfasında)
    if (isStudent() && /^(kazanimlar$|kagitlar$|ogretmen$|yazdir-)/.test(h)) h = "home";
    // #sinif-5: dersteki yol bilgisinden gelinir, ana sayfayı o sınıfla açar. #sinif-5-8: aramadan gelinir, 8. haftayı da gösterir
    var showW = 0;
    if ((m = h.match(/^sinif-(5|6)(?:-(\d+))?$/))) { S.grade = m[1]; S.gradeSet = true; showW = +m[2] || 0; saveSettings(); h = "home"; try { history.replaceState(null, "", "#home"); } catch (e) {} }
    if (showW) { shownWeek[S.grade] = showW; if (isStudent()) showW = 0; }
    if (h === "home" || h === "") { app.innerHTML = viewHome(); bindHome(); }
    else if ((m = h.match(/^ders-(.+)$/))) { app.innerHTML = viewLesson(m[1]); if (lessonById(m[1])) bindLesson(m[1]); }
    else if ((m = h.match(/^yazdir-(.+)$/))) { app.innerHTML = viewPrint(m[1]); if (lessonById(m[1]) && !lessonById(m[1]).yakinda) bindPrint(m[1]); }
    else if (h === "kazanimlar") app.innerHTML = viewMap();
    else if (h === "kagitlar") app.innerHTML = viewSheets();
    else if (h === "dersler") app.innerHTML = viewAll();
    else if (h === "hakkimizda") app.innerHTML = viewAbout();
    else if (h === "sinav") { app.innerHTML = viewExam(); bindExam(); }
    else if (h === "ogretmen") { app.innerHTML = viewTeacher(); bindTeacher(); }
    else app.innerHTML = viewNotFound();
    $$(".top nav a").forEach(function (a) { if (a.getAttribute("href") === "#" + h) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (!keepScroll) window.scrollTo(0, 0);
    var head = $("#app h1, #app h2");
    document.title = head && h !== "home" && h !== "" ? head.textContent + " · Bilişim Defterim" : "Bilişim Defterim";
    // Sayfa değişince odak başlığa geçer, ekran okuyucu yeni sayfayı okur. İlk açılışta ve yerinde yenilemede odak değişmez.
    if (!keepScroll && rendered) focusHead();
    if (showW) showWeek(showW);
    rendered = true;
  }
  var rendered = false;
  function focusHead() {
    var head = $("#app h1, #app h2");
    if (head) { head.tabIndex = -1; head.focus({ preventScroll: true }); }
  }

  window.addEventListener("hashchange", function () { render(false); });
  window.addEventListener("popstate", function (e) {
    var m = /^#ders-(.+)$/.exec(location.hash); if (!m) return;
    var key = e.state && e.state.tab || firstTab(m[1]);
    lessonTab[m[1]] = key;
    if (tabBack && tabBack.id === m[1]) tabBack.show(key);
  });
  var bigBtn = $("#bigText");
  var setBig = function (on) { document.documentElement.classList.toggle("big", on); bigBtn.setAttribute("aria-pressed", on); store.set("big", on); };
  bigBtn.onclick = function () { setBig(!document.documentElement.classList.contains("big")); };
  setBig(store.get("big", false));
  applyMotion();
  applyRole();
  $("#skip").onclick = function (e) { e.preventDefault(); focusHead(); };
  initSearch();
  render(false);
})();
