/* Slayt destesi çizici. Deste dosyası window.DESTE = { id, hafta, slaytlar: [...] } tanımlar, bu betik slaytları kurar.
   ?s=3 yalnızca 3. slaytı gösterir (cek.js her slaytı böyle çeker), parametresiz bütün slaytlar alt alta görünür.
   Slayt tipleri: kapak, bolum, kartlar, akis, karsi, yan, oz, serbest. Çizimler aşağıdaki ILL kütüphanesinde (120×120 düz renkli SVG). */
(function () {
  "use strict";
  var C = { navy: "#1B2440", coral: "#D94A2B", coralL: "#FBE3DC", teal: "#0E7C7C", tealL: "#D7EFEE", yellow: "#FFC23D", yellowD: "#E5A100", yellowL: "#FFF1CC",
    purple: "#6448D1", purpleL: "#E6E0FA", green: "#2F7F45", greenL: "#DCEFE0", blue: "#2F6FD6", blueL: "#DCE8FB", skin: "#F2C29B", skin2: "#C98B5E", hair: "#3B2A20", gray: "#C9D1DC", grayD: "#8A94A6", white: "#FFFFFF", sky: "#BFE0F5" };
  var svg = function (body) { return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>'; };
  var r = function (x, y, w, h, rx, f, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (extra || "") + '/>'; };
  var c = function (x, y, rr, f, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" fill="' + f + '"' + (extra || "") + '/>'; };
  var p = function (d, f, extra) { return '<path d="' + d + '" fill="' + (f || "none") + '"' + (extra || "") + '/>'; };
  var ln = function (d, s, w) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var t = function (x, y, s, f, size, w) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka,Nunito,sans-serif" font-weight="' + (w || 700) + '" font-size="' + size + '" fill="' + f + '" text-anchor="middle">' + s + '</text>'; };
  var kisi = function (x, y, renk, sac) { // omuzdan yukarı çocuk figürü
    return p("M" + (x - 16) + " " + (y + 34) + " q0 -20 16 -20 q16 0 16 20z", renk) + c(x, y, 11, C.skin) + p("M" + (x - 11) + " " + (y - 1) + " q0 -13 11 -13 q11 0 11 13 q-6 -6 -11 -5 q-5 -1 -11 5z", sac || C.hair);
  };

  var ILL = {
    // Genel
    ampul: function () { return svg(c(60, 50, 30, C.yellow) + r(48, 76, 24, 16, 4, C.grayD) + r(51, 92, 18, 6, 3, C.navy) + ln("M52 56 l8 -10 l8 10", C.yellowD, 4) + ln("M60 14v-8 M28 26l-6 -6 M92 26l6 -6 M20 50h-8 M100 50h8", C.yellowD, 4)); },
    soru: function () { return svg(c(60, 60, 44, C.purple) + t(60, 82, "?", "#fff", 64)); },
    tamam: function () { return svg(c(60, 60, 44, C.green) + ln("M38 62l15 15l30 -32", "#fff", 10)); },
    yanlis: function () { return svg(c(60, 60, 44, C.coral) + ln("M42 42l36 36M78 42l-36 36", "#fff", 10)); },
    kupa: function () { return svg(p("M32 22h56v20c0 18 -12 30 -28 30s-28 -12 -28 -30z", C.yellow) + p("M32 28h-12c0 16 8 22 16 22M88 28h12c0 16 -8 22 -16 22", "none", ' stroke="' + C.yellowD + '" stroke-width="5"') + r(53, 72, 14, 16, 2, C.yellowD) + r(38, 88, 44, 12, 4, C.navy) + p("M60 32l5 10l11 1l-8 7l3 11l-11 -6l-10 6l3 -11l-8 -7l11 -1z", "#fff")); },
    sinif: function () { return svg(r(10, 14, 100, 52, 6, C.green) + r(14, 18, 92, 44, 4, "#2E6B44") + ln("M24 32h40M24 44h28", "#fff", 3) + kisi(30, 80, C.coral) + kisi(60, 80, C.purple, "#6B3B1F") + kisi(90, 80, C.teal, C.yellowD)); },
    cocuklar: function () { return svg(kisi(34, 56, C.coral) + kisi(60, 50, C.purple, "#6B3B1F") + kisi(86, 56, C.teal, C.yellowD) + r(10, 90, 100, 8, 4, C.gray)); },
    dusunce: function () { return svg(c(70, 44, 30, "#fff", ' stroke="' + C.purple + '" stroke-width="4"') + c(38, 82, 8, "#fff", ' stroke="' + C.purple + '" stroke-width="4"') + c(26, 100, 5, "#fff", ' stroke="' + C.purple + '" stroke-width="4"') + t(70, 56, "?", C.purple, 36)); },
    takvim: function () { return svg(r(16, 22, 88, 80, 10, "#fff") + r(16, 22, 88, 22, 10, C.coral) + r(16, 34, 88, 10, 0, C.coral) + ln("M36 14v16M84 14v16", C.navy, 6) + [0, 1, 2, 3].map(function (i) { return r(26 + i * 18, 54, 12, 12, 3, i === 2 ? C.coral : C.gray) + r(26 + i * 18, 74, 12, 12, 3, C.gray); }).join("")); },
    liste: function () { return svg(r(24, 12, 72, 96, 8, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + r(44, 6, 32, 14, 5, C.navy) + [0, 1, 2].map(function (i) { return r(34, 32 + i * 24, 14, 14, 3, i < 2 ? C.green : "#fff", ' stroke="' + C.green + '" stroke-width="3"') + (i < 2 ? ln("M37 " + (39 + i * 24) + "l3 4l6 -7", "#fff", 3) : "") + r(54, 36 + i * 24, 32, 6, 3, C.gray); }).join("")); },
    terazi: function () { return svg(r(57, 22, 6, 74, 3, C.navy) + r(36, 96, 48, 8, 4, C.navy) + ln("M22 34h76", C.navy, 5) + ln("M22 34l-12 30h24z M98 34l-12 30h24z", C.grayD, 3) + p("M8 64a14 7 0 0 0 28 0z", C.green) + p("M84 64a14 7 0 0 0 28 0z", C.coral) + c(60, 22, 7, C.yellow)); },
    buyutec: function () { return svg(c(50, 50, 30, C.sky, ' stroke="' + C.navy + '" stroke-width="8"') + ln("M72 72l30 30", C.navy, 12) + p("M36 40a18 18 0 0 1 14 -10", "none", ' stroke="#fff" stroke-width="5" stroke-linecap="round"')); },
    dunya: function () { return svg(c(60, 60, 44, C.blue) + p("M30 40q10 -8 22 -2q6 10 -4 16q-10 2 -8 12q-8 4 -14 -6q-4 -12 4 -20z M66 28q14 0 22 12q-8 6 -16 2q-8 -6 -6 -14z M70 70q12 -4 18 6q-4 14 -16 16q-6 -10 -2 -22z", C.green)); },
    kilit: function () { return svg(p("M40 52v-14a20 20 0 0 1 40 0v14", "none", ' stroke="' + C.grayD + '" stroke-width="9"') + r(28, 52, 64, 52, 10, C.yellow) + c(60, 74, 7, C.navy) + r(57, 76, 6, 14, 3, C.navy)); },
    // 1. hafta: yenilikçi bilişim teknolojileri
    vr: function () { return svg(kisi(60, 60, C.teal) + r(32, 48, 56, 22, 10, C.purple) + r(38, 52, 18, 14, 6, "#8E7CE6") + r(64, 52, 18, 14, 6, "#8E7CE6") + ln("M28 58h-6M92 58h6", C.navy, 4)); },
    ar: function () { return svg(r(30, 10, 60, 100, 12, C.navy) + r(35, 20, 50, 78, 4, C.sky) + r(35, 74, 50, 24, 0, "#D8C3A5") + r(46, 56, 28, 18, 4, C.coral) + r(44, 50, 32, 10, 5, "#E8664A") + r(48, 74, 4, 8, 1, C.navy) + r(68, 74, 4, 8, 1, C.navy) + ln("M40 30l6 6M80 30l-6 6", C.yellow, 3) + c(60, 104, 3, C.gray)); },
    saat: function () { return svg(r(46, 4, 28, 28, 6, C.navy) + r(46, 88, 28, 28, 6, C.navy) + r(30, 26, 60, 68, 18, C.navy) + r(36, 32, 48, 56, 13, "#0F1730") + ln("M42 62h10l5 -12l7 22l5 -10h9", C.coral, 4) + t(60, 50, "", "#fff", 10)); },
    robot: function () { return svg(r(56, 8, 8, 14, 3, C.grayD) + c(60, 8, 6, C.coral) + r(26, 22, 68, 50, 16, C.blue) + r(34, 32, 52, 30, 10, "#0F1730") + c(48, 47, 6, C.yellow) + c(72, 47, 6, C.yellow) + r(36, 78, 48, 32, 10, C.blue) + r(50, 86, 20, 8, 4, C.yellow) + r(16, 38, 10, 22, 5, C.grayD) + r(94, 38, 10, 22, 5, C.grayD)); },
    bulut: function () { return svg(p("M30 84a20 20 0 0 1 2 -40a26 26 0 0 1 50 -6a22 22 0 0 1 8 46z", C.sky) + r(46, 58, 28, 30, 4, "#fff") + ln("M60 82v-18M52 70l8 -8l8 8", C.blue, 4)); },
    drone: function () { return svg(ln("M28 34l64 0", C.navy, 6) + r(46, 34, 28, 22, 8, C.coral) + c(60, 60, 6, C.navy) + ln("M14 28h28M78 28h28", C.grayD, 5) + ln("M28 34v-6M92 34v-6", C.navy, 4) + r(52, 66, 16, 12, 3, C.yellow) + ln("M60 56v10", C.navy, 3)); },
    yazici3d: function () { return svg(r(18, 16, 84, 90, 8, C.navy) + r(26, 24, 68, 70, 4, "#E9EEF5") + r(30, 28, 60, 8, 3, C.grayD) + r(52, 34, 16, 10, 2, C.coral) + ln("M60 44v6", C.coral, 3) + p("M44 86h32l-6 -26h-20z", C.purple) + r(30, 86, 60, 6, 2, C.gray)); },
    akilliev: function () { return svg(p("M60 20l42 34v52h-84v-52z", C.coral) + r(28, 58, 64, 48, 0, C.coralL) + r(50, 76, 20, 30, 3, C.navy) + r(34, 64, 14, 14, 2, C.sky) + r(72, 64, 14, 14, 2, C.sky) + ln("M48 14a18 18 0 0 1 24 0M42 8a28 28 0 0 1 36 0", C.teal, 4) + c(60, 20, 3, C.teal)); },
    otonom: function () { return svg(p("M16 76l8 -24q4 -10 14 -10h44q10 0 14 10l8 24z", C.teal) + r(12, 72, 96, 20, 8, C.teal) + r(30, 46, 26, 22, 4, C.sky) + r(64, 46, 26, 22, 4, C.sky) + c(34, 94, 11, C.navy) + c(86, 94, 11, C.navy) + c(34, 94, 4, C.gray) + c(86, 94, 4, C.gray) + ln("M44 22a22 22 0 0 1 32 0M50 30a12 12 0 0 1 20 0", C.yellowD, 4)); },
    nesneler: function () { return svg(c(60, 60, 14, C.purple) + [[20, 24], [100, 24], [20, 96], [100, 96], [60, 12]].map(function (q) { return ln("M60 60L" + q[0] + " " + q[1], C.grayD, 3) + c(q[0], q[1], 10, C.yellow); }).join("") + ln("M54 60h12M60 54v12", "#fff", 3)); },
    saglik: function () { return svg(p("M60 102s-44 -26 -44 -56a22 22 0 0 1 44 -8a22 22 0 0 1 44 8c0 30 -44 56 -44 56z", C.coral) + ln("M24 58h22l6 -14l10 26l6 -12h28", "#fff", 5)); },
    egitim: function () { return svg(p("M60 26l50 20l-50 20l-50 -20z", C.navy) + p("M32 56v22q28 16 56 0v-22l-28 11z", C.purple) + ln("M100 50v26", C.yellowD, 4) + c(100, 80, 5, C.yellow)); },
    ulasim: function () { return svg(r(22, 20, 76, 70, 12, C.yellow) + r(30, 30, 60, 30, 4, C.sky) + r(30, 66, 16, 8, 3, "#fff") + r(74, 66, 16, 8, 3, "#fff") + c(38, 94, 9, C.navy) + c(82, 94, 9, C.navy) + ln("M60 30v30", C.yellowD, 3)); },
    sanayi: function () { return svg(p("M10 104v-50l24 14v-14l24 14v-14l24 14v-40h18v76z", C.grayD) + r(22, 80, 12, 12, 2, C.yellow) + r(46, 80, 12, 12, 2, C.yellow) + r(70, 80, 12, 12, 2, C.yellow) + c(91, 22, 8, C.gray) + c(100, 12, 6, C.gray)); },
    eglence: function () { return svg(p("M22 46q2 -12 16 -12h44q14 0 16 12l8 36q2 14 -10 14q-8 0 -14 -12h-44q-6 12 -14 12q-12 0 -10 -14z", C.purple) + ln("M40 52v16M32 60h16", "#fff", 5) + c(78, 54, 5, C.yellow) + c(88, 64, 5, C.coral) + c(68, 64, 5, C.teal)); },
    iletisim: function () { return svg(r(12, 18, 62, 40, 12, C.teal) + p("M24 58l-4 14l16 -14z", C.teal) + r(46, 50, 62, 40, 12, C.coral) + p("M96 90l4 14l-16 -14z", C.coral) + ln("M24 32h36M24 44h24", "#fff", 4) + ln("M58 64h36M58 76h24", "#fff", 4)); },
    yapayzeka: function () { return svg(r(28, 28, 64, 64, 12, C.navy) + r(40, 40, 40, 40, 6, C.purple) + t(60, 68, "YZ", "#fff", 22) + [36, 52, 68, 84].map(function (x) { return ln("M" + x + " 28v-12M" + x + " 92v12", C.grayD, 4); }).join("") + [36, 52, 68, 84].map(function (y) { return ln("M28 " + y + "h-12M92 " + y + "h12", C.grayD, 4); }).join("")); },
    // 2. hafta: gelecek
    kumsaati: function () { return svg(r(26, 10, 68, 10, 4, C.navy) + r(26, 100, 68, 10, 4, C.navy) + p("M34 20h52q0 26 -22 40q22 14 22 40h-52q0 -26 22 -40q-22 -14 -22 -40z", C.sky) + p("M44 34h32q-4 12 -16 20q-12 -8 -16 -20z", C.yellow) + p("M40 98h40q-4 -14 -20 -20q-16 6 -20 20z", C.yellow)); },
    eskipc: function () { return svg(r(14, 14, 92, 68, 10, "#D9CBB0") + r(24, 22, 72, 50, 6, "#1E3B2B") + ln("M32 36h30M32 48h20M32 60h36", "#6BE38D", 3) + r(30, 86, 60, 20, 4, "#D9CBB0") + r(38, 92, 44, 6, 2, C.grayD)); },
    eskitelefon: function () { return svg(r(28, 40, 64, 56, 12, C.coral) + p("M18 40q0 -20 42 -20q42 0 42 20v8h-20v-8h-44v8h-20z", C.navy) + c(60, 70, 16, "#fff") + c(60, 70, 5, C.navy)); },
    telefon: function () { return svg(r(34, 8, 52, 104, 12, C.navy) + r(39, 18, 42, 80, 5, C.blue) + [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return r(44 + j * 12, 26 + i * 14, 9, 9, 3, ["#fff", C.yellow, C.coral][(i + j) % 3]); }).join(""); }).join("") + c(60, 104, 3, C.gray)); },
    roket: function () { return svg(p("M60 6q24 18 24 56v24h-48v-24q0 -38 24 -56z", "#fff") + c(60, 46, 10, C.blue) + p("M36 70l-16 22v8l16 -8z M84 70l16 22v8l-16 -8z", C.coral) + p("M46 86h28l-6 24l-8 -10l-8 10z", C.yellow)); },
    sehir: function () { return svg(r(8, 50, 26, 58, 2, C.blue) + r(38, 24, 26, 84, 2, C.purple) + r(68, 40, 22, 68, 2, C.teal) + r(92, 60, 20, 48, 2, C.coral) + [0, 1, 2, 3, 4].map(function (i) { return r(44, 32 + i * 14, 6, 8, 1, C.yellow) + r(54, 32 + i * 14, 6, 8, 1, C.yellow); }).join("") + c(100, 22, 8, C.yellow) + ln("M14 60h14M14 72h14M74 50h10M74 62h10", "#fff", 3)); },
    grafik: function () { return svg(r(14, 14, 92, 92, 10, "#fff") + r(26, 70, 14, 26, 3, C.teal) + r(46, 56, 14, 40, 3, C.yellow) + r(66, 42, 14, 54, 3, C.coral) + r(86, 26, 12, 70, 3, C.purple) + ln("M24 96h78", C.navy, 3)); },
    cevre: function () { return svg(c(60, 60, 44, C.greenL) + p("M60 100c0 -30 0 -50 30 -70c-4 36 -14 52 -30 56", C.green) + p("M58 100c0 -20 -4 -36 -26 -46c2 26 10 38 26 40", "#5BAA6B") + ln("M60 104v-30", C.green, 4)); },
    is: function () { return svg(r(14, 36, 92, 64, 10, C.coral) + p("M44 36v-10q0 -6 6 -6h20q6 0 6 6v10", "none", ' stroke="' + C.navy + '" stroke-width="6"') + r(14, 56, 92, 8, 0, "#B03A1E") + r(52, 52, 16, 16, 3, C.yellow)); },
    oneri: function () { return svg(r(14, 16, 92, 64, 12, C.yellow) + p("M34 80l-6 22l26 -22z", C.yellow) + ln("M30 36h60M30 50h48M30 64h34", C.navy, 5)); },
    // 3-4. hafta: tablolama
    tablo: function () { var g = ""; for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) g += r(16 + j * 23, 24 + i * 17, 21, 15, 2, i === 0 ? C.green : (i === 2 && j === 1 ? C.yellow : "#fff"), i === 0 ? "" : ' stroke="' + C.gray + '" stroke-width="1"'); return svg(r(10, 12, 100, 100, 8, C.greenL) + g + r(16, 112 - 18, 0, 0, 0, "#fff")); },
    hucre: function () { return svg(r(14, 20, 92, 80, 6, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + ln("M14 46h92M14 72h92M44 20v80M76 20v80", C.gray, 3) + r(44, 46, 32, 26, 0, C.yellowL, ' stroke="' + C.green + '" stroke-width="5"') + t(29, 40, "A", C.grayD, 16) + t(60, 40, "B", C.navy, 16) + t(29, 66, "2", C.navy, 16) + c(76, 72, 5, C.green)); },
    formul: function () { return svg(r(10, 40, 100, 40, 8, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + r(10, 40, 30, 40, 8, C.green) + t(25, 68, "fx", "#fff", 22) + t(74, 67, "=TOPLA", C.navy, 17)); },
    pasta: function () { return svg(c(60, 60, 44, C.teal) + p("M60 60v-44a44 44 0 0 1 41 28z", C.yellow) + p("M60 60l41 -16a44 44 0 0 1 -18 54z", C.coral) + p("M60 60l23 38a44 44 0 0 1 -50 -4z", C.purple)); },
    cizgi: function () { return svg(r(14, 14, 92, 92, 10, "#fff") + ln("M24 92h76M24 92v-70", C.navy, 3) + ln("M28 80l18 -14l16 8l18 -28l18 -10", C.coral, 5) + [[28, 80], [46, 66], [62, 74], [80, 46], [98, 36]].map(function (q) { return c(q[0], q[1], 4, C.coral); }).join("")); },
    anket: function () { return svg(r(22, 12, 76, 98, 8, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + r(42, 6, 36, 14, 5, C.teal) + t(60, 40, "Anket", C.teal, 13) + [0, 1, 2].map(function (i) { return c(36, 56 + i * 18, 6, i === 1 ? C.teal : "#fff", ' stroke="' + C.teal + '" stroke-width="3"') + r(48, 53 + i * 18, 38, 6, 3, C.gray); }).join("")); },
    sayma: function () { return svg(r(14, 22, 92, 76, 10, "#fff") + [0, 1, 2, 3].map(function (i) { return ln("M" + (28 + i * 12) + " 38v44", C.navy, 5); }).join("") + ln("M22 76l56 -32", C.coral, 5) + ln("M90 38v44", C.navy, 5)); },
    temizle: function () { return svg(ln("M84 14l-30 54", C.skin2, 8) + p("M40 62l26 14l-12 30q-26 -4 -36 -18z", C.yellow) + ln("M30 92l10 -10M40 98l8 -12M50 102l4 -12", C.yellowD, 3) + c(92, 92, 6, C.gray) + c(102, 80, 4, C.gray)); },
    sirala: function () { return svg(r(18, 18, 30, 14, 4, C.teal) + r(18, 42, 48, 14, 4, C.teal) + r(18, 66, 66, 14, 4, C.teal) + r(18, 90, 84, 14, 4, C.teal) + ln("M100 20v52M92 62l8 10l8 -10", C.coral, 5)); },
    toplam: function () { return svg(c(60, 60, 46, C.green) + t(60, 82, "Σ", "#fff", 62)); },
    kumbara: function () { return svg(p("M20 64q0 -30 40 -30q34 0 40 22l10 2v18l-10 2q-4 10 -12 14v12h-14v-8h-28v8h-14v-14q-12 -8 -12 -26z", C.coral) + r(50, 28, 20, 6, 3, C.navy) + c(84, 56, 4, C.navy) + c(62, 18, 10, C.yellow) + t(62, 23, "₺", C.yellowD, 14)); },
    termometre: function () { return svg(r(50, 10, 20, 76, 10, "#fff", ' stroke="' + C.grayD + '" stroke-width="4"') + c(60, 92, 16, C.coral) + r(56, 40, 8, 52, 4, C.coral) + ln("M74 24h10M74 40h10M74 56h10M74 72h10", C.grayD, 3) + c(26, 30, 12, C.yellow)); },
    plan: function () { return svg(r(20, 14, 80, 92, 8, C.yellowL) + ln("M32 34h56M32 52h56M32 70h40M32 88h30", C.yellowD, 5) + c(90, 88, 14, C.green) + ln("M84 88l5 5l8 -9", "#fff", 4)); },
    // 6-7. hafta: ses
    mikrofon: function () { return svg(r(44, 10, 32, 58, 16, C.navy) + ln("M52 26h16M52 36h16M52 46h16", "#4A5570", 3) + p("M32 52q0 26 28 26q28 0 28 -26", "none", ' stroke="' + C.grayD + '" stroke-width="6"') + r(56, 78, 8, 18, 2, C.grayD) + r(38, 96, 44, 10, 5, C.coral)); },
    kulaklik: function () { return svg(p("M22 70v-12a38 38 0 0 1 76 0v12", "none", ' stroke="' + C.navy + '" stroke-width="9"') + r(14, 64, 24, 40, 10, C.purple) + r(82, 64, 24, 40, 10, C.purple)); },
    dalga: function () { var b = [10, 22, 34, 18, 44, 28, 50, 20, 38, 14, 30, 42, 24, 12, 36, 20, 8]; return svg(r(6, 22, 108, 76, 10, C.navy) + b.map(function (h, i) { return r(12 + i * 6, 60 - h / 2 * .9, 4, h * .9, 2, i > 5 && i < 11 ? C.yellow : C.teal); }).join("") + r(42, 26, 28, 68, 0, "rgba(255,194,61,.18)")); },
    makas: function () { return svg(c(34, 86, 14, "none", ' stroke="' + C.coral + '" stroke-width="7"') + c(86, 86, 14, "none", ' stroke="' + C.coral + '" stroke-width="7"') + p("M44 76l36 -66l6 4l-30 64z", C.grayD) + p("M76 76l-36 -66l-6 4l30 64z", C.gray) + c(60, 48, 4, C.navy)); },
    hoparlor: function () { return svg(p("M18 46h20l28 -24v76l-28 -24h-20z", C.navy) + ln("M78 44a22 22 0 0 1 0 32M88 34a36 36 0 0 1 0 52", C.teal, 6)); },
    nota: function () { return svg(p("M48 24l46 -12v62", "none", ' stroke="' + C.purple + '" stroke-width="7"') + ln("M48 24v62", C.purple, 7) + c(38, 88, 13, C.purple) + c(84, 76, 13, C.purple)); },
    senaryo: function () { return svg(r(24, 10, 72, 100, 6, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + r(34, 22, 36, 7, 3, C.coral) + ln("M34 40h52M34 52h44M34 70h52M34 82h36M34 94h44", C.gray, 4) + r(34, 60, 22, 6, 3, C.teal)); },
    podcast: function () { return svg(c(60, 50, 34, C.purple) + c(60, 50, 22, "#8E7CE6") + r(52, 30, 16, 30, 8, C.navy) + p("M60 74v30M46 106h28", "none", ' stroke="' + C.navy + '" stroke-width="6" stroke-linecap="round"')); },
    radyo: function () { return svg(ln("M30 34l64 -22", C.grayD, 4) + r(12, 34, 96, 70, 12, C.coral) + c(40, 70, 20, C.navy) + c(40, 70, 8, C.grayD) + r(70, 50, 28, 12, 4, C.yellowL) + c(78, 82, 6, C.yellow) + c(94, 82, 6, C.yellow)); },
    kayit: function () { return svg(c(60, 60, 44, "#fff", ' stroke="' + C.gray + '" stroke-width="4"') + c(60, 60, 24, C.coral)); },
    efekt: function () { return svg(p("M60 14q30 0 30 34v26l10 12h-80l10 -12v-26q0 -34 30 -34z", C.yellow) + c(60, 96, 9, C.yellowD) + ln("M18 40q-6 10 0 20M102 40q6 10 0 20", C.coral, 5)); },
    sessiz: function () { return svg(p("M18 46h20l28 -24v76l-28 -24h-20z", C.grayD) + ln("M80 46l24 28M104 46l-24 28", C.coral, 7)); },
    sesseviye: function () { return svg([0, 1, 2, 3, 4].map(function (i) { return r(16 + i * 20, 90 - i * 16, 14, 16 + i * 16, 3, i < 3 ? C.green : i < 4 ? C.yellow : C.coral); }).join("")); },
    // 8-9. hafta: video
    kamera: function () { return svg(r(10, 34, 72, 54, 10, C.navy) + p("M82 52l28 -16v50l-28 -16z", C.navy) + c(32, 22, 12, C.grayD) + c(60, 22, 12, C.grayD) + c(46, 61, 14, C.blue) + c(46, 61, 6, C.sky) + c(70, 44, 4, C.coral)); },
    klaket: function () { return svg(r(14, 46, 92, 58, 6, C.navy) + p("M14 30l88 -16l4 20l-88 16z", C.navy) + [0, 1, 2, 3].map(function (i) { return p("M" + (26 + i * 22) + " " + (28 - i * 4) + "l14 -2l-8 18l-14 2z", "#fff"); }).join("") + ln("M26 66h68M26 82h40", "#4A5570", 4)); },
    film: function () { return svg(r(8, 26, 104, 68, 6, C.navy) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return r(14 + i * 14, 30, 8, 7, 1, "#fff") + r(14 + i * 14, 83, 8, 7, 1, "#fff"); }).join("") + r(16, 42, 26, 36, 3, C.sky) + r(47, 42, 26, 36, 3, C.yellowL) + r(78, 42, 26, 36, 3, C.coralL)); },
    zamancizelgesi: function () { return svg(r(8, 18, 104, 84, 10, C.navy) + r(16, 30, 40, 18, 4, C.blue) + r(58, 30, 46, 18, 4, C.purple) + r(16, 54, 60, 18, 4, C.teal) + r(16, 78, 88, 14, 4, C.yellow) + ln("M66 24v74", C.coral, 4) + p("M60 22h12l-6 8z", C.coral)); },
    hikayetahtasi: function () { return svg([0, 1, 2].map(function (i) { return [0, 1].map(function (j) { var x = 10 + i * 35, y = 14 + j * 50; return r(x, y, 30, 30, 4, "#fff", ' stroke="' + C.navy + '" stroke-width="3"') + c(x + 15, y + 15, 7, [C.coral, C.teal, C.purple, C.yellow, C.green, C.blue][i + j * 3]) + r(x, y + 34, 30, 5, 2, C.gray); }).join(""); }).join("")); },
    yazi: function () { return svg(r(14, 22, 92, 76, 10, C.purple) + t(60, 82, "T", "#fff", 64)); },
    gecis: function () { return svg(r(10, 30, 50, 60, 6, C.sky) + r(60, 30, 50, 60, 6, C.coralL) + p("M60 30l-14 30l14 30z", C.sky) + p("M60 30l14 30l-14 30z", C.coralL) + ln("M44 60h32M68 52l8 8l-8 8", C.navy, 5)); },
    oynat: function () { return svg(c(60, 60, 46, C.coral) + p("M48 38l32 22l-32 22z", "#fff")); },
    ekran: function () { return svg(r(10, 16, 100, 66, 8, C.navy) + r(16, 22, 88, 54, 4, C.sky) + r(50, 82, 20, 14, 0, C.grayD) + r(34, 96, 52, 8, 4, C.navy) + p("M52 36l20 13l-20 13z", C.coral)); },
    // 10. hafta: arama
    arama: function () { return svg(r(8, 40, 104, 40, 20, "#fff", ' stroke="' + C.blue + '" stroke-width="4"') + c(28, 60, 9, "none", ' stroke="' + C.grayD + '" stroke-width="4"') + ln("M35 67l6 6", C.grayD, 4) + r(46, 56, 44, 8, 4, C.gray)); },
    tirnak: function () { return svg(c(60, 60, 46, C.blue) + t(60, 92, "“ ”", "#fff", 64)); },
    eksi: function () { return svg(c(60, 60, 46, C.coral) + ln("M36 60h48", "#fff", 12)); },
    site: function () { return svg(r(10, 20, 100, 80, 10, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + r(10, 20, 100, 18, 10, C.teal) + r(10, 30, 100, 8, 0, C.teal) + r(20, 26, 60, 8, 4, "#fff") + c(40, 66, 18, C.blue) + p("M30 58q8 -6 14 0q-2 8 -10 10zM46 70q6 -2 10 4q-4 6 -10 4z", C.green) + ln("M66 56h34M66 68h28M66 80h20", C.gray, 4)); },
    pdf: function () { return svg(p("M26 8h48l22 22v82h-70z", "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + p("M74 8v22h22", C.gray) + r(18, 48, 60, 26, 6, C.coral) + t(48, 68, "PDF", "#fff", 18) + ln("M36 86h44M36 96h30", C.gray, 4)); },
    filtre: function () { return svg(p("M14 18h92l-34 40v36l-24 14v-50z", C.purple)); },
    kitaplik: function () { return svg(r(10, 12, 100, 96, 6, "#B8865B") + r(16, 18, 88, 40, 2, "#7A5232") + r(16, 62, 88, 40, 2, "#7A5232") + [C.coral, C.teal, C.yellow, C.purple, C.blue, C.green].map(function (f, i) { return r(20 + i * 14, 24, 11, 34, 2, f); }).join("") + [C.green, C.coral, C.blue, C.yellow, C.teal].map(function (f, i) { return r(22 + i * 16, 68, 12, 34, 2, f); }).join("")); },
    guvenilir: function () { return svg(p("M60 10l40 14v30q0 34 -40 56q-40 -22 -40 -56v-30z", C.green) + ln("M40 60l14 14l28 -30", "#fff", 9)); },
    hizli: function () { return svg(c(60, 66, 42, "#fff", ' stroke="' + C.navy + '" stroke-width="6"') + ln("M60 66l20 -22", C.coral, 7) + c(60, 66, 7, C.navy) + r(50, 12, 20, 10, 3, C.navy) + ln("M24 40l-8 -6M96 40l8 -6", C.navy, 5)); },
    // 5. sınıf 9-10. hafta: görsel düzenleme ve kurgu
    resim: function () { return svg(r(10, 20, 100, 80, 8, "#fff", ' stroke="' + C.navy + '" stroke-width="5"') + r(18, 28, 84, 64, 4, C.sky) + c(80, 44, 9, C.yellow) + p("M18 92l26 -34l18 20l12 -12l28 26z", C.green)); },
    palet: function () { return svg(p("M60 12c-30 0 -50 22 -50 46c0 26 20 46 44 46c8 0 10 -6 8 -12c-3 -8 2 -14 10 -14h12c14 0 26 -8 26 -26c0 -22 -22 -40 -50 -40z", "#F3D9B1") + c(36, 46, 9, C.coral) + c(58, 32, 9, C.yellow) + c(82, 40, 9, C.blue) + c(34, 72, 9, C.green) + c(76, 82, 8, "#fff")); },
    piksel: function () { var g = "", m = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"]; m.forEach(function (row, i) { row.split("").forEach(function (v, j) { g += r(14 + j * 13, 24 + i * 13, 12, 12, 1, v === "1" ? C.coral : "#E9EEF5"); }); }); return svg(r(8, 18, 104, 90, 6, "#fff") + g + c(96, 30, 12, "none", ' stroke="' + C.navy + '" stroke-width="4"') + ln("M104 38l8 8", C.navy, 5)); },
    tablet: function () { return svg(r(10, 26, 100, 70, 10, C.navy) + r(18, 34, 84, 54, 4, "#E9EEF5") + ln("M28 74q14 -30 28 -10q12 16 30 -18", C.purple, 4) + p("M86 14l12 6l-30 54l-8 4l-2 -9z", C.coral) + p("M60 78l-2 -9l8 4z", C.navy)); },
    firca: function () { return svg(r(54, 8, 12, 56, 5, C.yellowD) + r(50, 62, 20, 12, 2, C.grayD) + p("M50 74h20q4 18 -10 34q-14 -16 -10 -34z", C.purple)); },
    kirp: function () { return svg(r(22, 22, 76, 76, 2, C.sky) + ln("M34 10v76h76", C.navy, 7) + ln("M10 34h76v76", C.coral, 7)); },
    dondur: function () { return svg(r(34, 34, 52, 52, 6, C.teal) + p("M60 12a48 48 0 1 1 -44 30", "none", ' stroke="' + C.coral + '" stroke-width="7" stroke-linecap="round"') + p("M6 40l12 -12l8 16z", C.coral)); },
    boyut: function () { return svg(r(14, 46, 40, 40, 4, C.sky) + r(46, 14, 60, 60, 4, "none", ' stroke="' + C.purple + '" stroke-width="5" stroke-dasharray="8 6"') + ln("M40 60l50 -36M90 24h-16M90 24v16", C.purple, 6)); },
    afis: function () { return svg(r(22, 8, 76, 104, 6, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + r(30, 16, 60, 14, 3, C.coral) + c(60, 56, 18, C.green) + p("M60 42c-10 6 -10 20 0 28c10 -8 10 -22 0 -28z", "#7BC48A") + ln("M34 86h52M40 98h40", C.navy, 5)); },
    hikaye: function () { return svg(p("M10 24q24 -10 50 4v84q-26 -14 -50 -4z", C.coral) + p("M110 24q-24 -10 -50 4v84q26 -14 50 -4z", C.purple) + ln("M20 44q16 -4 30 2M20 60q16 -4 30 2M70 46q16 -6 30 -2M70 62q16 -6 30 -2", "#fff", 4)); },
    yer: function () { return svg(p("M60 108s-34 -36 -34 -62a34 34 0 0 1 68 0c0 26 -34 62 -34 62z", C.coral) + c(60, 46, 13, "#fff")); },
    hedef: function () { return svg(c(60, 60, 46, C.coral) + c(60, 60, 32, "#fff") + c(60, 60, 18, C.coral) + c(60, 60, 6, "#fff") + ln("M60 60l40 -40", C.navy, 6) + p("M92 14l14 0l0 14l-10 -4z", C.navy)); },
    olay: function () { return svg(p("M66 8l-40 58h28l-8 46l46 -64h-30z", C.yellow)); },
    flas: function () { return svg(r(36, 40, 48, 70, 10, C.blue) + r(44, 10, 32, 32, 4, C.grayD) + r(50, 18, 7, 7, 1, C.navy) + r(63, 18, 7, 7, 1, C.navy) + r(46, 60, 28, 6, 3, "#fff")); },
    // 11. hafta: kelime işlemci
    belge: function () { return svg(p("M24 8h50l22 22v82h-72z", "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + p("M74 8v22h22", C.gray) + r(34, 28, 30, 8, 3, C.blue) + ln("M34 50h52M34 62h52M34 74h40M34 86h48", C.grayD, 4)); },
    daktilo: function () { return svg(r(34, 8, 52, 34, 3, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + ln("M42 20h36M42 30h28", C.grayD, 3) + r(14, 40, 92, 18, 6, C.navy) + p("M10 58h100l-6 44h-88z", C.teal) + [0, 1, 2].map(function (i) { return [0, 1, 2, 3, 4, 5].map(function (j) { return c(26 + j * 14, 70 + i * 11, 4, "#fff"); }).join(""); }).join("")); },
    kalem: function () { return svg(p("M84 10l26 26l-62 62l-30 4l4 -30z", C.yellow) + p("M22 72l26 26l-30 4z", C.skin) + p("M18 94l6 8l-10 2z", C.navy) + p("M84 10l26 26l-10 10l-26 -26z", C.coral)); },
    mektup: function () { return svg(r(10, 26, 100, 70, 8, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + ln("M14 30l46 36l46 -36", C.coral, 5)); },
    davetiye: function () { return svg(r(18, 16, 84, 90, 8, C.purpleL) + r(28, 26, 64, 70, 4, "#fff") + p("M60 40l5 10l11 2l-8 8l2 11l-10 -5l-10 5l2 -11l-8 -8l11 -2z", C.yellow) + ln("M40 84h40", C.purple, 4)); },
    bicim: function () { return svg(r(10, 30, 100, 60, 10, "#fff", ' stroke="' + C.gray + '" stroke-width="3"') + t(32, 74, "K", C.navy, 34, 800) + '<text x="60" y="74" font-family="Georgia,serif" font-style="italic" font-size="34" fill="' + C.navy + '" text-anchor="middle">T</text>' + t(88, 74, "A", C.navy, 34) + ln("M78 80h20", C.coral, 4)); },
  };
  window.ILL = ILL;
  var ill = function (ad) { if (!ad) return ""; if (ad.indexOf("logo:") === 0) return '<img class="logo" src="logolar/' + ad.slice(5) + '.png" alt="">'; if (!ILL[ad]) throw new Error("Çizim yok: " + ad); return ILL[ad](); };
  var esc = function (s) { return String(s == null ? "" : s); }; // deste metni bizim yazdığımız HTML, kaçırılmaz

  var RENK = { coral: C.coral, teal: C.teal, purple: C.purple, green: C.green, blue: C.blue, yellow: "#C98A00", navy: C.navy };
  var kart = function (k, cls) {
    return '<div class="k r-' + (k.renk || "beyaz") + (cls ? " " + cls : "") + '">' + (k.ill ? '<div class="ic">' + ill(k.ill) + '</div>' : "") +
      (cls && cls.indexOf("yatay") >= 0 ? '<div>' : "") + (k.b ? '<b>' + esc(k.b) + '</b>' : "") + (k.p ? '<span>' + esc(k.p) + '</span>' : "") + (cls && cls.indexOf("yatay") >= 0 ? '</div>' : "") + '</div>';
  };
  var bas = function (s) { return (s.ust ? '<div class="ust">' + esc(s.ust) + '</div>' : "") + (s.baslik ? '<h2>' + esc(s.baslik) + '</h2>' : ""); };
  var not = function (s) { return s.not ? '<div class="not' + (s.notRenk ? " " + s.notRenk : "") + '">' + esc(s.not) + '</div>' : ""; };

  var TIP = {
    kapak: function (s, D) {
      return '<div class="sol"><div class="ust">' + (D.sinif || 6) + '. sınıf · Bilişim Teknolojileri ve Yazılım · ' + D.hafta + '. hafta</div><h1>' + esc(s.baslik) + '</h1><p>' + esc(s.alt) + '</p></div><div class="daire">' + ill(s.ill) + '</div>';
    },
    bolum: function (s) {
      return '<div class="sol">' + (s.no ? '<div class="num">' + s.no + '</div>' : '<div class="ust">' + esc(s.ust || "") + '</div>') + '<h1>' + esc(s.baslik) + '</h1><p>' + esc(s.alt || "") + '</p></div><div class="daire">' + ill(s.ill) + '</div>';
    },
    kartlar: function (s) {
      var n = s.kolon || Math.min(s.kartlar.length, 4), cls = s.yatay ? "yatay" : s.orta ? "orta" : "";
      return bas(s) + '<div class="govde"><div class="kartlar" style="grid-template-columns:repeat(' + n + ',1fr)">' + s.kartlar.map(function (k) { return kart(k, cls); }).join("") + '</div>' + not(s) + '</div>';
    },
    akis: function (s) {
      return bas(s) + '<div class="govde"><div class="akis">' + s.adimlar.map(function (k, i) { return (i ? '<div class="ok">→</div>' : "") + kart(k, "orta"); }).join("") + '</div>' + not(s) + '</div>';
    },
    karsi: function (s) {
      var yan = function (o) {
        return '<div class="k r-' + o.renk + '"><div class="bas">' + (o.ill ? '<div class="ic">' + ill(o.ill) + '</div>' : "") + '<b style="font-size:38px">' + esc(o.b) + '</b></div>' +
          (o.p ? '<span>' + esc(o.p) + '</span>' : "") + '<ul>' + (o.maddeler || []).map(function (m) { return '<li>' + (o.isaret ? ill(o.isaret) : "") + esc(m) + '</li>'; }).join("") + '</ul></div>';
      };
      return bas(s) + '<div class="govde"><div class="karsi">' + yan(s.sol) + yan(s.sag) + '</div>' + not(s) + '</div>';
    },
    yan: function (s) {
      return bas(s) + '<div class="govde"><div class="yan"><div class="metin">' + (s.tanimlar || []).map(function (d) { return '<div class="tanim ' + (d.renk || "") + '">' + esc(d.t) + '</div>'; }).join("") + (s.html || "") + '</div><div class="cizim">' + ill(s.ill) + '</div></div>' + not(s) + '</div>';
    },
    oz: function (s) {
      var renk = ["coral", "teal", "purple", "green", "blue"];
      return '<div class="ust">Öz değerlendirme</div><h2>Bugün neler öğrendim?</h2><div class="govde"><div class="oz"><ul>' + s.maddeler.map(function (m, i) { return '<li class="r-' + renk[i % 5] + '" style="color:' + RENK[renk[i % 5]] + '"><span style="color:' + C.navy + '">' + esc(m) + '</span></li>'; }).join("") + '</ul><div class="kupa">' + ill("kupa") + '</div></div></div>';
    },
    serbest: function (s) { return bas(s) + '<div class="govde">' + s.html + not(s) + '</div>'; }
  };

  function kur() {
    var D = window.DESTE, q = /[?&]s=(\d+)/.exec(location.search), tek = q ? +q[1] : 0, out = "";
    D.slaytlar.forEach(function (s, i) {
      if (s.site) return; // sitenin kendi slaytı (soru, eslestir): çekilmez
      var koyu = s.tip === "kapak" || s.tip === "bolum";
      var bg = s.tip === "bolum" ? ' style="background:' + (RENK[s.renk] || C.navy) + '"' : "";
      out += '<section class="s ' + (s.tip === "kapak" ? "kapak " : s.tip === "bolum" ? "bolum " : "") + (koyu ? "koyu " : "") + (tek === i + 1 ? "on" : "") + '"' + bg + ' data-ad="' + s.ad + '">' + TIP[s.tip](s, D) + '<div class="no">' + (i + 1) + '</div></section>';
    });
    document.body.innerHTML = out;
    if (!tek) document.body.className = "hepsi";
    document.title = D.id + " · " + D.slaytlar.length + " slayt";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur();
})();
