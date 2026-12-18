/* Defter sayfası: "Deftere yaz" bölümünde düz beyaz A4 sayfa. Öğretmenin verdiği ders notu, öğrenci defterine geçirir.
   Ders dosyasında isteğe bağlı alan: defterSayfa: [blok, ...]. Yoksa bölüm eski madde listesini (notebook) gösterir.
   Bloklar (metinlerde <b>, <mark> kullanılabilir):
     { h: "Başlık" }                        numaralı bölüm başlığı (1., 2., ...)
     { alt: "Ara başlık" }                  numarasız küçük başlık
     { p: "Paragraf" }
     { dl: [["Terim", "Açıklama"], ...] }   terim: açıklama satırları
     { ul: ["Madde", ...] }
     { cols: [[blok, ...], [blok, ...]] }   yan yana iki sütun (telefonda alt alta)
     { cols: [["<b>Başlık</b>", "Madde", ...], [...]] }   kısa yol: sütun metinse ilki ara başlık, kalanı madde listesi olur
     { adres: [["zeynep.yilmaz", "kullanıcı adı"], ["@", ""], ...] }   parçalara ayrılmış e-posta adresi
     { tablo: { bas: ["Bölüm", "Görevi"], satir: [["Kime", "..."], ...] } }
   BD.defterSayfa.html(baslik, bloklar): bütün sayfa (article.a4). BD.defterSayfa.govde(bloklar): yalnızca içerik (yazdırma kâğıdı).
   DOM'a dokunmaz; site ve katalog aynı işaretlemeyi buradan alır. Test: node --test tools/defter-sayfa.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var blok = function (b, say) {
    if (b.h) { say.n++; return '<h3><span class="a4-no">' + say.n + '.</span> ' + b.h + '</h3>'; }
    if (b.alt) return '<h4>' + b.alt + '</h4>';
    if (b.p) return '<p>' + b.p + '</p>';
    if (b.dl) return '<dl class="a4-dl">' + b.dl.map(function (d) { return '<div><dt>' + d[0] + ':</dt> <dd>' + d[1] + '</dd></div>'; }).join("") + '</dl>';
    if (b.ul) return '<ul>' + b.ul.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>';
    if (b.cols) return '<div class="a4-cols">' + b.cols.map(function (c) {
      if (typeof c[0] === "string") c = [{ alt: c[0] }, { ul: c.slice(1) }]; // metin sütunu: başlık + maddeler
      return '<div>' + c.map(function (x) { return blok(x, say); }).join("") + '</div>';
    }).join("") + '</div>';
    if (b.adres) return '<p class="a4-adres">' + b.adres.map(function (a) { return '<span><b>' + esc(a[0]) + '</b><small>' + esc(a[1] || " ") + '</small></span>'; }).join("") + '</p>';
    if (b.tablo) return '<table class="a4-tablo"><thead><tr>' + b.tablo.bas.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join("") + '</tr></thead><tbody>' +
      b.tablo.satir.map(function (r) { return '<tr>' + r.map(function (x, i) { return i ? '<td>' + x + '</td>' : '<th scope="row">' + x + '</th>'; }).join("") + '</tr>'; }).join("") + '</tbody></table>';
    return "";
  };
  var govde = function (bloklar) { var say = { n: 0 }; return bloklar.map(function (b) { return blok(b, say); }).join(""); };

  BD.defterSayfa = {
    govde: govde,
    html: function (baslik, bloklar) { return '<article class="a4"><h2 class="a4-title">' + esc(baslik) + '</h2>' + govde(bloklar) + '</article>'; }
  };
})();
