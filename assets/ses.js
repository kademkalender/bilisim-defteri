/* Ses düzenleme benzetimi (uygulama türü "ses"): üç izli (Konuşma, Müzik, Efekt) basit bir ses düzenleyici. İnternetsiz çalışır;
   sesler tarayıcıda üretilir (WebAudio), dalga biçimleri her seferinde aynı çizilir.
   Ders dosyasında:
     uygulama: { tur: "ses", dosya: "duyuru", sure: 30,
       kaynaklar: { konusma: { ad: "Sunucunun duyurusu", tur: "ses", sure: 10, gurultu: true, isaretler: [{ kb: 4, ks: 5, ad: "öksürük" }] }, muzik: { ad: "Jenerik müziği", tur: "muzik", sure: 12 } },
       baslangic: [{ kaynak: "konusma", bas: 0 }],     // açılışta zaman çizelgesindeki klipler
       senaryo: ["1. Zil çalar", ...],                 // isteğe bağlı: ekranda senaryo kutusu
       olcutler: [{ metin, sart }],                    // isteğe bağlı: Ölçütler düğmesi bunları kontrol eder
       gorevler: [{ metin, ipucu, sart, cozum }] }
   Şartlar: oynat · secili {kaynak} · gurultu {kaynak} · cikarildi {kaynak, kb, ks} · eklendi {kaynak} · seviye {kaynak, enCok | enAz}
     solma {kaynak, yon: "gir"|"cik"} · sira {once, sonra} · disa {bicim?} · degerlendir (Ölçütler açıldı ve hepsi tamam) · sure {enCok}
   Durum işlemleri (BD.ses.*) DOM'a dokunmaz. Test: node --test tools/ses.test.js */
(function () {
  "use strict";
  var BD = window.BD = window.BD || {};
  var IZ = ["Konuşma", "Müzik", "Efekt"], IZNO = { ses: 0, muzik: 1, efekt: 2 };
  var yuv = function (x) { return Math.round(x * 10) / 10; };

  // ---- Durum ----
  var yeni = function (cfg) {
    var st = { k: [], n: 0, sec: null, secim: null, oynatildi: false, disa: null, degerlendirdi: false, bas: 0, islem: 0 };
    (cfg.baslangic || []).forEach(function (b) { ekle(st, cfg, b.kaynak, b.bas); });
    st.sec = null; st.islem = 0;
    return st;
  };
  var klip = function (st, id) { for (var i = 0; i < st.k.length; i++) if (st.k[i].id === id) return st.k[i]; return null; };
  var son = function (c) { return c.bas + (c.ks - c.kb); };
  var izKlipleri = function (st, iz) { return st.k.filter(function (c) { return c.iz === iz; }).sort(function (a, b) { return a.bas - b.bas; }); };
  var toplamSure = function (st) { return st.k.reduce(function (m, c) { return Math.max(m, son(c)); }, 0); };
  // Kütüphaneden klip ekle: kendi izine; bas verilmezse oynatma çizgisine, orası doluysa izin sonuna
  function ekle(st, cfg, kaynak, bas) {
    var K = cfg.kaynaklar[kaynak]; if (!K) return null;
    var iz = IZNO[K.tur] != null ? IZNO[K.tur] : 0, b = bas;
    if (b == null) {
      b = st.bas;
      var dolu = izKlipleri(st, iz).some(function (c) { return b >= c.bas - 0.01 && b < son(c) - 0.01; });
      if (dolu) b = izKlipleri(st, iz).reduce(function (m, c) { return Math.max(m, son(c)); }, 0);
    }
    var c = { id: "c" + (++st.n), kaynak: kaynak, iz: iz, kb: 0, ks: K.sure, bas: yuv(b), seviye: 1, gir: false, cik: false, azalt: false };
    st.k.push(c); st.sec = c.id; st.secim = null; st.islem++;
    return c;
  }
  var sec = function (st, id) { st.sec = id; st.secim = null; return st; };
  var secimYap = function (st, id, x, y) {
    var c = klip(st, id); if (!c) return st;
    var a = Math.max(c.bas, Math.min(x, y)), b = Math.min(son(c), Math.max(x, y));
    st.sec = id; st.secim = b - a >= 0.1 ? { a: yuv(a), b: yuv(b) } : null; return st;
  };
  // Seçili bölgeyi sil: klip ikiye ayrılır, sağdaki parça ve izdeki sonraki klipler sola kayar
  var bolgeSil = function (st) {
    var c = klip(st, st.sec), s = st.secim; if (!c || !s) return false;
    var s1 = c.kb + (s.a - c.bas), s2 = c.kb + (s.b - c.bas), fark = s2 - s1, eskiSon = son(c);
    st.k.forEach(function (d) { if (d.iz === c.iz && d !== c && d.bas >= eskiSon - 0.01) d.bas = yuv(d.bas - fark); });
    if (s1 - c.kb >= 0.05 && c.ks - s2 >= 0.05) {
      var sag = { id: "c" + (++st.n), kaynak: c.kaynak, iz: c.iz, kb: yuv(s2), ks: c.ks, bas: yuv(c.bas + (s1 - c.kb)), seviye: c.seviye, gir: false, cik: c.cik, azalt: c.azalt };
      c.ks = yuv(s1); c.cik = false; st.k.push(sag);
    } else if (s1 - c.kb < 0.05) { c.kb = yuv(s2); } else { c.ks = yuv(s1); }
    if (c.ks - c.kb < 0.05) st.k = st.k.filter(function (d) { return d !== c; });
    st.secim = null; st.islem++;
    return true;
  };
  var klipSil = function (st) { var c = klip(st, st.sec); if (!c) return false; st.k = st.k.filter(function (d) { return d !== c; }); st.sec = null; st.secim = null; st.islem++; return true; };
  var bol = function (st, t) {
    var c = klip(st, st.sec); if (!c || t <= c.bas + 0.05 || t >= son(c) - 0.05) return false;
    var o = c.kb + (t - c.bas), sag = { id: "c" + (++st.n), kaynak: c.kaynak, iz: c.iz, kb: yuv(o), ks: c.ks, bas: yuv(t), seviye: c.seviye, gir: false, cik: c.cik, azalt: c.azalt };
    c.ks = yuv(o); c.cik = false; st.k.push(sag); st.islem++;
    return true;
  };
  var tasi = function (st, id, bas) { var c = klip(st, id); if (!c) return st; c.bas = Math.max(0, yuv(bas)); st.secim = null; st.islem++; return st; };
  var ayarla = function (st, alan, deger) { var c = klip(st, st.sec); if (!c) return false; c[alan] = deger; st.islem++; return true; };
  var disaAktar = function (st, ad, bicim) { st.disa = { ad: String(ad || "").trim(), bicim: bicim, sure: yuv(toplamSure(st)) }; st.islem++; return st; };

  // ---- Şartlar ----
  var kaynakKlip = function (st, k) { return st.k.filter(function (c) { return c.kaynak === k; }); };
  function sart(st, s, cfg) {
    var l = s.kaynak ? kaynakKlip(st, s.kaynak) : [];
    switch (s.tip) {
      case "oynat": return st.oynatildi;
      case "secili": var c = klip(st, st.sec); return !!c && c.kaynak === s.kaynak;
      case "gurultu": return l.length > 0 && l.every(function (c) { return c.azalt; });
      case "cikarildi": return l.length > 0 && l.every(function (c) { return Math.min(c.ks, s.ks) - Math.max(c.kb, s.kb) < 0.15; });
      case "eklendi": return l.length > 0;
      case "seviye": return l.length > 0 && l.every(function (c) { return (s.enCok == null || c.seviye <= s.enCok + 0.001) && (s.enAz == null || c.seviye >= s.enAz - 0.001); });
      case "solma": return l.length > 0 && l.some(function (c) { return c[s.yon]; });
      case "sira":
        var a = kaynakKlip(st, s.once), b = kaynakKlip(st, s.sonra); if (!a.length || !b.length) return false;
        return Math.max.apply(null, a.map(son)) <= Math.min.apply(null, b.map(function (c) { return c.bas; })) + 0.15;
      case "disa": return !!st.disa && !!st.disa.ad && (!s.bicim || st.disa.bicim === s.bicim);
      case "sure": return st.k.length > 0 && toplamSure(st) <= s.enCok;
      case "degerlendir": return st.degerlendirdi && (cfg.olcutler || []).every(function (o) { return sart(st, o.sart, cfg); });
    }
    return false;
  }

  // ---- Dalga biçimi: kaynağın t saniyesindeki genlik (0-1), her seferinde aynı ----
  var gurul = function (i) { var x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  function genlik(K, t, azalt) {
    var g, i = Math.floor(t * 10);
    if (K.tur === "ses") {
      var hece = (Math.sin(t * Math.PI * 2 * 2.6) + 1) / 2, ara = Math.floor(t * 1.4) % 4 === 3 ? 0.12 : 1;
      g = (0.25 + 0.6 * hece) * ara * (0.75 + 0.25 * gurul(i));
      (K.isaretler || []).forEach(function (m) { if (t >= m.kb && t < m.ks) g = m.ad === "öksürük" ? 0.95 * (0.7 + 0.3 * gurul(i + 7)) : 0.3 + 0.1 * gurul(i); });
    } else if (K.tur === "muzik") g = 0.45 + 0.2 * Math.abs(Math.sin(t * Math.PI * 2)) + 0.15 * gurul(i);
    else g = Math.max(0.1, 0.9 * Math.exp(-((t % 1) * 3))) * (0.8 + 0.2 * gurul(i));
    if (K.gurultu && !azalt) g = Math.max(g, 0.14 + 0.06 * gurul(i + 3));
    return Math.min(1, g);
  }

  // ---- Çalma (WebAudio). Desteklenmezse yalnızca oynatma çizgisi ilerler. ----
  var ac = null;
  function cal(st, cfg) {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    if (!ac) ac = new AC();
    if (ac.state === "suspended" && ac.resume) ac.resume();
    var t0 = ac.currentTime + 0.05, dugum = [], ana = ac.createGain(); ana.gain.value = 0.5; ana.connect(ac.destination);
    var gurultuTampon = function () { var b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
    var gur = gurultuTampon();
    st.k.forEach(function (c) {
      var K = cfg.kaynaklar[c.kaynak], bas = t0 + c.bas, uz = c.ks - c.kb, g = ac.createGain(), v = c.seviye * (K.tur === "muzik" ? 0.5 : 0.8);
      g.connect(ana);
      g.gain.setValueAtTime(c.gir ? 0.0001 : v, bas);
      if (c.gir) g.gain.linearRampToValueAtTime(v, bas + Math.min(2, uz / 2));
      if (c.cik) { g.gain.setValueAtTime(v, bas + Math.max(0, uz - 2)); g.gain.linearRampToValueAtTime(0.0001, bas + uz); }
      var nota = function (f, a, b, tip, ses) { var o = ac.createOscillator(), e = ac.createGain(); o.type = tip; o.frequency.value = f; e.gain.setValueAtTime(0.0001, a); e.gain.linearRampToValueAtTime(ses, a + 0.03); e.gain.linearRampToValueAtTime(0.0001, b); o.connect(e); e.connect(g); o.start(a); o.stop(b + 0.05); dugum.push(o); };
      var parazit = function (a, b, ses) { var s = ac.createBufferSource(), e = ac.createGain(); s.buffer = gur; s.loop = true; e.gain.value = ses; s.connect(e); e.connect(g); s.start(a); s.stop(b); dugum.push(s); };
      if (K.tur === "ses") {
        for (var t = c.kb; t < c.ks; t += 0.19) {
          var ic = (K.isaretler || []).filter(function (m) { return t >= m.kb && t < m.ks; })[0], at = bas + (t - c.kb);
          if (ic && ic.ad === "öksürük") parazit(at, at + 0.15, 0.6);
          else if (genlik(K, t, true) > 0.2) nota(ic ? 140 : 170 + 70 * gurul(Math.floor(t * 10)), at, at + 0.16, "triangle", ic ? 0.25 : 0.35);
        }
        if (K.gurultu && !c.azalt) parazit(bas, bas + uz, 0.05);
      } else if (K.tur === "muzik") {
        var notalar = [262, 330, 392, 523, 392, 330];
        for (var j = 0, tm = c.kb; tm < c.ks; tm += 0.35, j++) nota(notalar[Math.floor(tm / 0.35) % 6], bas + (tm - c.kb), bas + (tm - c.kb) + 0.3, "sine", 0.3);
      } else if (K.ses === "alkis") { for (var a = 0; a < uz; a += 0.12) parazit(bas + a, bas + a + 0.05, 0.4 * Math.random()); }
      else if (K.ses === "sayfa") parazit(bas, bas + Math.min(uz, 0.4), 0.25);
      else { for (var z = 0; z < uz; z += 0.5) nota(z % 1 < 0.5 ? 880 : 660, bas + z, bas + z + 0.45, "square", 0.12); }
    });
    return { bitir: function () { dugum.forEach(function (o) { try { o.stop(); } catch (e) { /* zaten durdu */ } }); try { ana.disconnect(); } catch (e) { /* yok */ } }, t0: t0 };
  }

  // ---- Görünüm ----
  var sn = function (x) { var m = Math.floor(x / 60), s = Math.round(x - m * 60); return m + ":" + (s < 10 ? "0" : "") + s; };
  function mount(el, cfg, o) {
    var U = BD.uyg, esc = U.esc, st = yeni(cfg), P, oynayan = null, raf = 0, dlg = null, olcAcik = false, surukle = null, SURE = cfg.sure || 30;
    el.innerHTML = '<div class="uy uy-ses"><div class="uy-alan"></div><aside class="uy-panel" aria-label="Görevler"></aside></div>';
    var alan = el.querySelector(".uy-alan");
    P = U.panel(el.querySelector(".uy-panel"), cfg.gorevler.map(function (g) { return { metin: g.metin, ipucu: g.ipucu, tamam: function (s) { return sart(s, g.sart, cfg); } }; }), {
      onDone: o.onDone, bitisMetni: cfg.bitis || "Görev tamam! Ses dosyan hazır.",
      onReset: function () { dur(); st = yeni(cfg); dlg = null; olcAcik = false; ciz(); }
    });
    var yuzde = function (t) { return (100 * t / SURE).toFixed(3) + "%"; };
    var dalga = function (c) {
      var K = cfg.kaynaklar[c.kaynak], n = Math.max(2, Math.round((c.ks - c.kb) * 10)), h = "";
      for (var i = 0; i < n; i++) { var t = c.kb + i / 10, g = genlik(K, t, c.azalt), f = 1; if (c.gir) f = Math.min(f, (t - c.kb) / Math.min(2, (c.ks - c.kb) / 2)); if (c.cik) f = Math.min(f, (c.ks - t) / 2); g *= Math.max(0.05, Math.min(1, f)) * Math.min(1.5, c.seviye); h += '<rect x="' + i + '" y="' + (20 - g * 19).toFixed(1) + '" width="0.7" height="' + (g * 38).toFixed(1) + '"/>'; }
      var isaret = (K.isaretler || []).filter(function (m) { return m.ks > c.kb && m.kb < c.ks; }).map(function (m) { var a = Math.max(m.kb, c.kb) - c.kb, b = Math.min(m.ks, c.ks) - c.kb; return '<span class="se-isaret" style="left:' + (100 * a / (c.ks - c.kb)) + "%;width:" + (100 * (b - a) / (c.ks - c.kb)) + '%">' + esc(m.ad) + "</span>"; }).join("");
      return isaret + '<svg class="se-dalga" viewBox="0 0 ' + n + ' 40" preserveAspectRatio="none" aria-hidden="true">' + h + "</svg>";
    };
    var ciz = function (odak) {
      var c = klip(st, st.sec), K = c ? cfg.kaynaklar[c.kaynak] : null, toplam = toplamSure(st);
      // Ölçek içeriğe göre büyür: ayarlanan süre en az, klipler taşarsa 5 sn'lik adımlarla uzar
      SURE = Math.max(cfg.sure || 30, Math.ceil((toplam + 1) / 5) * 5);
      var adim = SURE <= 20 ? 2 : 5;
      var h = '<div class="se">' +
        '<div class="se-baslik">' + esc(cfg.dosya || "ses") + ' - Ses düzenleyici</div>' +
        '<div class="se-arac" role="toolbar" aria-label="Araç çubuğu">' +
          '<button type="button" class="tb-btn se-oynat" data-k="oynat">' + (oynayan ? "■ Durdur" : "▶ Oynat") + '</button>' +
          '<button type="button" class="tb-btn" data-k="basa">⏮ Başa</button><span class="se-zaman" aria-live="off">' + sn(st.bas) + " / " + sn(toplam) + "</span>" +
          '<span class="tb-ayrac"></span>' +
          '<button type="button" class="tb-btn" data-k="sil"' + (c ? "" : " disabled") + '>✂ ' + (st.secim ? "Seçimi sil" : "Klibi sil") + "</button>" +
          '<button type="button" class="tb-btn" data-k="bol"' + (c ? "" : " disabled") + ">Çizgiden böl</button>" +
          '<span class="tb-ayrac"></span>' +
          (cfg.olcutler ? '<button type="button" class="tb-btn" data-k="olcut">☑ Ölçütler</button>' : "") +
          '<button type="button" class="tb-btn se-disa" data-k="disa">↓ Dışa aktar</button>' +
        "</div>" +
        '<div class="se-govde"><div class="se-kut"><b>Kütüphane</b><ul>' + Object.keys(cfg.kaynaklar).map(function (k) {
          var X = cfg.kaynaklar[k]; return '<li><span><span class="se-tur t-' + X.tur + '">' + { ses: "Konuşma", muzik: "Müzik", efekt: "Efekt" }[X.tur] + "</span>" + esc(X.ad) + " <small>" + sn(X.sure) + '</small></span><button type="button" class="tb-btn" data-ekle="' + k + '" aria-label="' + esc(X.ad) + ' ekle">+ Ekle</button></li>';
        }).join("") + "</ul>" + (cfg.senaryo ? '<div class="se-senaryo"><b>Senaryo</b><ol>' + cfg.senaryo.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></div>" : "") + "</div>" +
        '<div class="se-cizelge"><div class="se-cetvel" data-cetvel="1" title="Oynatma çizgisini taşımak için tıkla">';
      for (var t = 0; t <= SURE; t += adim) h += '<span style="left:' + yuzde(t) + '">' + t + " sn</span>";
      h += '<i class="se-cizgi" style="left:' + yuzde(st.bas) + '"></i></div>';
      IZ.forEach(function (ad, iz) {
        h += '<div class="se-iz" data-iz="' + iz + '"><span class="se-izad">' + ad + "</span><div class=\"se-izalan\">" + izKlipleri(st, iz).map(function (d) {
          var X = cfg.kaynaklar[d.kaynak], s = st.secim && d.id === st.sec ? st.secim : null;
          return '<div class="se-klip t-' + X.tur + (d.id === st.sec ? " sec" : "") + '" data-id="' + d.id + '" tabindex="0" role="button" aria-pressed="' + (d.id === st.sec) + '" aria-label="' + esc(X.ad) + ", " + d.bas + ". saniyede başlıyor, " + yuv(d.ks - d.kb) + ' saniye. Ok tuşlarıyla taşı." style="left:' + yuzde(d.bas) + ";width:" + yuzde(d.ks - d.kb) + '">' +
            '<span class="se-kbas" data-tasi="1">' + esc(X.ad) + (d.azalt ? " · gürültü azaltıldı" : "") + (d.seviye !== 1 ? " · %" + Math.round(d.seviye * 100) : "") + "</span>" + dalga(d) +
            (s ? '<span class="se-secim" style="left:' + (100 * (s.a - d.bas) / (d.ks - d.kb)) + "%;width:" + (100 * (s.b - s.a) / (d.ks - d.kb)) + '%"></span>' : "") + "</div>";
        }).join("") + '<i class="se-cizgi" style="left:' + yuzde(st.bas) + '"></i></div></div>';
      });
      h += "</div></div>";
      // Seçili klibin ayarları
      h += '<div class="se-ozellik">' + (c ? '<b>' + esc(K.ad) + "</b>" +
        '<label>Başlangıç <input type="number" class="se-num" data-o="bas" min="0" max="' + SURE + '" step="0.5" value="' + c.bas + '"> sn</label>' +
        '<label>Ses seviyesi <input type="range" data-o="seviye" min="0" max="150" step="10" value="' + Math.round(c.seviye * 100) + '"> <output>%' + Math.round(c.seviye * 100) + "</output></label>" +
        '<label><input type="checkbox" data-o="gir"' + (c.gir ? " checked" : "") + "> Yavaşça aç</label>" +
        '<label><input type="checkbox" data-o="cik"' + (c.cik ? " checked" : "") + "> Yavaşça kapat</label>" +
        (K.gurultu ? '<button type="button" class="tb-btn" data-k="azalt"' + (c.azalt ? " disabled" : "") + ">" + (c.azalt ? "Gürültü azaltıldı" : "Gürültüyü azalt") + "</button>" : "") +
        '<span class="se-secgir">Seçim: <input type="number" class="se-num" data-s="a" step="0.1" value="' + (st.secim ? st.secim.a : "") + '" aria-label="Seçim başlangıcı (sn)"> – <input type="number" class="se-num" data-s="b" step="0.1" value="' + (st.secim ? st.secim.b : "") + '" aria-label="Seçim bitişi (sn)"> sn</span>'
        : '<span class="se-yok">Bir klibe tıkla: ayarları burada görünür. Dalganın üstünde sürükleyerek bölge seçersin, klibin başlığından tutup taşırsın.</span>') + "</div>";
      if (olcAcik && cfg.olcutler) h += '<div class="se-olcut" role="region" aria-label="Ölçütler"><b>Ölçütlere göre değerlendirme</b><ul>' + cfg.olcutler.map(function (x) { var ok = sart(st, x.sart, cfg); return '<li class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓ " : "✗ ") + esc(x.metin) + "</li>"; }).join("") + "</ul></div>";
      if (st.disa && !dlg) h += '<div class="se-cikti end-msg">✓ ' + esc(st.disa.ad + "." + st.disa.bicim) + " oluşturuldu · " + sn(st.disa.sure) + "</div>";
      if (dlg) h += '<div class="se-dlg" role="dialog" aria-label="Dışa aktar"><h4>Dışa aktar</h4><label>Dosya adı <input class="se-dad" value="' + esc(dlg.ad) + '"></label>' +
        '<label>Biçim <select class="se-dbic"><option value="mp3">MP3 (küçük, her yerde çalar)</option><option value="wav">WAV (büyük, kayıpsız)</option><option value="ogg">OGG (küçük, özgür biçim)</option></select></label>' +
        '<div class="sim-row"><button type="button" class="btn primary" data-k="kaydet">Kaydet</button><button type="button" class="btn" data-k="vazgec">Vazgeç</button></div></div>';
      h += "</div>";
      alan.innerHTML = h;
      if (dlg) { var sl = alan.querySelector(".se-dbic"); sl.value = dlg.bicim; }
      if (odak) { var x = alan.querySelector(odak); if (x) x.focus({ preventScroll: true }); }
    };
    var islendi = function (odak) { ciz(odak); P.bak(st); };
    var cizgi = function () { [].forEach.call(alan.querySelectorAll(".se-cizgi"), function (i) { i.style.left = yuzde(st.bas); }); var z = alan.querySelector(".se-zaman"); if (z) z.textContent = sn(st.bas) + " / " + sn(toplamSure(st)); };
    function dur() { if (oynayan) { oynayan.bitir(); oynayan = null; } if (raf) cancelAnimationFrame(raf); raf = 0; }
    function oynat() {
      dur(); var toplam = toplamSure(st); if (!toplam) { P.mesaj("Zaman çizelgesi boş. Kütüphaneden bir ses ekle."); return; }
      var s = cal(st, cfg), basla = Date.now();
      oynayan = s || { bitir: function () {} };
      st.oynatildi = true; st.bas = 0;
      var adim = function () {
        st.bas = Math.min(toplam, (Date.now() - basla) / 1000); cizgi();
        if (st.bas >= toplam) { dur(); st.bas = 0; ciz(".se-oynat"); return; }
        raf = requestAnimationFrame(adim);
      };
      raf = requestAnimationFrame(adim);
      islendi(".se-oynat");
    }
    var zamanX = function (e, kap) { var r = kap.getBoundingClientRect(); return Math.max(0, Math.min(SURE, SURE * (e.clientX - r.left) / r.width)); };
    ciz();

    alan.addEventListener("click", function (e) {
      var b = e.target.closest("[data-k], [data-ekle]"); if (!b || b.disabled) return;
      var k = b.getAttribute("data-k"), ek = b.getAttribute("data-ekle");
      if (ek) { var c = ekle(st, cfg, ek); islendi(c ? '.se-klip[data-id="' + c.id + '"]' : null); return; }
      if (k === "oynat") { if (oynayan) { dur(); ciz(".se-oynat"); } else oynat(); return; }
      if (k === "basa") { dur(); st.bas = 0; ciz('[data-k="basa"]'); return; }
      if (k === "sil") { dur(); if (st.secim) bolgeSil(st); else klipSil(st); islendi('[data-k="sil"]'); return; }
      if (k === "bol") { if (!bol(st, st.bas)) P.mesaj("Önce oynatma çizgisini klibin üstüne getir: cetvele tıkla."); islendi('[data-k="bol"]'); return; }
      if (k === "azalt") { ayarla(st, "azalt", true); islendi('[data-o="gir"]'); return; }
      if (k === "olcut") { olcAcik = true; st.degerlendirdi = true; st.islem++; islendi(".se-olcut"); return; }
      if (k === "disa") { dur(); dlg = { ad: st.disa ? st.disa.ad : (cfg.dosya || "ses"), bicim: st.disa ? st.disa.bicim : "mp3" }; ciz(".se-dad"); return; }
      if (k === "kaydet") { var ad = alan.querySelector(".se-dad").value, bc = alan.querySelector(".se-dbic").value; if (!ad.trim()) { P.mesaj("Dosyaya bir ad yaz."); return; } dlg = null; disaAktar(st, ad, bc); islendi(".se-disa"); return; }
      if (k === "vazgec") { dlg = null; ciz(".se-disa"); }
    });
    // Fare, dokunma ve kalem: pointer olayları. Çizim her harekette yenilendiği için iz her seferinde yeniden bulunur.
    var izAlani = function (iz) { return alan.querySelector('.se-iz[data-iz="' + iz + '"] .se-izalan'); };
    alan.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".se-dlg") || e.button > 0) return;
      var cet = e.target.closest("[data-cetvel]");
      if (cet) { st.bas = yuv(zamanX(e, cet)); cizgi(); return; }
      var kl = e.target.closest(".se-klip"); if (!kl) return;
      var id = kl.getAttribute("data-id"), c = klip(st, id), t = zamanX(e, izAlani(c.iz));
      e.preventDefault();
      surukle = e.target.closest("[data-tasi]") ? { tur: "tasi", id: id, iz: c.iz, t0: t, b0: c.bas } : { tur: "secim", id: id, iz: c.iz, t0: t, oldu: false };
      if (st.sec !== id) { sec(st, id); ciz(); P.bak(st); }
    });
    document.addEventListener("pointermove", function (e) {
      if (!surukle) return;
      if (!alan.isConnected) { surukle = null; return; }
      var t = zamanX(e, izAlani(surukle.iz));
      if (surukle.tur === "tasi") { tasi(st, surukle.id, surukle.b0 + (t - surukle.t0)); var d = alan.querySelector('.se-klip[data-id="' + surukle.id + '"]'); if (d) d.style.left = yuzde(klip(st, surukle.id).bas); surukle.oldu = true; }
      else if (Math.abs(t - surukle.t0) > 0.1) { secimYap(st, surukle.id, surukle.t0, t); surukle.oldu = true; ciz(); }
    });
    document.addEventListener("pointerup", function () { if (!surukle) return; var s = surukle; surukle = null; if (s.oldu) islendi('.se-klip[data-id="' + s.id + '"]'); else { st.secim = null; ciz('.se-klip[data-id="' + s.id + '"]'); } });
    alan.addEventListener("keydown", function (e) {
      var kl = e.target.closest(".se-klip");
      if (kl) {
        var id = kl.getAttribute("data-id"), c = klip(st, id);
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sec(st, id); islendi('.se-klip[data-id="' + id + '"]'); }
        else if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); sec(st, id); tasi(st, id, c.bas + (e.key === "ArrowLeft" ? -0.5 : 0.5)); islendi('.se-klip[data-id="' + id + '"]'); }
        else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); sec(st, id); klipSil(st); islendi('[data-k="oynat"]'); }
        return;
      }
      if (e.key === "Enter" && e.target.classList.contains("se-dad")) { e.preventDefault(); alan.querySelector('[data-k="kaydet"]').click(); }
      if (e.key === "Escape" && dlg) { dlg = null; ciz(".se-disa"); }
    });
    alan.addEventListener("change", function (e) {
      var t = e.target, o2 = t.getAttribute("data-o"), s = t.getAttribute("data-s");
      if (o2 === "bas") { tasi(st, st.sec, +t.value || 0); islendi('[data-o="bas"]'); }
      else if (o2 === "seviye") { ayarla(st, "seviye", (+t.value) / 100); islendi('[data-o="seviye"]'); }
      else if (o2 === "gir" || o2 === "cik") { ayarla(st, o2, t.checked); islendi('[data-o="' + o2 + '"]'); }
      else if (s) { var a = parseFloat(alan.querySelector('[data-s="a"]').value), b = parseFloat(alan.querySelector('[data-s="b"]').value); if (!isNaN(a) && !isNaN(b)) { secimYap(st, st.sec, a, b); islendi('[data-s="' + s + '"]'); } }
    });
    alan.addEventListener("input", function (e) { if (e.target.getAttribute("data-o") === "seviye") { var out = e.target.parentNode.querySelector("output"); if (out) out.textContent = "%" + e.target.value; } });
  }

  BD.ses = { yeni: yeni, ekle: ekle, sec: sec, secimYap: secimYap, bolgeSil: bolgeSil, klipSil: klipSil, bol: bol, tasi: tasi, ayarla: ayarla, disaAktar: disaAktar, sart: sart, toplamSure: toplamSure, genlik: genlik, mount: mount };
  if (BD.uyg) BD.uyg.kayit("ses", { mount: mount, sayi: function (cfg) { return cfg.gorevler.length; } });
})();
