/* Animasyonlu videoyu karelere çeker, sesle birleştirip MP4 ve WebM yapar.
   Kullanım: node tools/deste/video-cek.js <video-ad> <ses.wav> <cikti-klasoru> [--dene 3,12.5,40]
     - tools/deste/video.html?v=<video-ad> sayfası başsız Chrome'da açılır, window.ciz(t) her kare için çağrılır (25 kare/sn, 1280×720).
     - Kareler <cikti-klasoru>/kareler altına yazılır; ffmpeg ile <ad>.mp4 (H.264 + AAC) ve <ad>.webm (VP9 + Opus) üretilir.
     - --dene verilirse yalnızca o saniyelerin kareleri çekilir (video yapılmaz).
   Chrome DevTools protokolü Node'un kendi WebSocket'iyle konuşur (Node 22+), paket gerekmez. ffmpeg PATH'te olmalı. */
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process");
var ad = process.argv[2], ses = process.argv[3], cikti = process.argv[4];
var di = process.argv.indexOf("--dene"), dene = di > 0 ? process.argv[di + 1].split(",").map(Number) : null;
if (!ad || !cikti || (!ses && !dene)) { console.error("Kullanım: node tools/deste/video-cek.js <video-ad> <ses.wav> <cikti-klasoru> [--dene 3,12.5]"); process.exit(1); }
var FPS = 25, PORT = 9339;
var CHROME = [process.env.BD_CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/usr/bin/chromium"].filter(function (p) { return p && fs.existsSync(p); })[0];
var kareDir = path.join(cikti, "kareler");
fs.mkdirSync(kareDir, { recursive: true });
var url = "file:///" + path.join(__dirname, "video.html").replace(/\\/g, "/") + "?v=" + ad + "&t=0";
var profil = path.join(cikti, "chrome-profil");
var ch = cp.spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1600,900", "--remote-debugging-port=" + PORT, "--user-data-dir=" + profil, "--allow-file-access-from-files", url], { stdio: "ignore" });
var bekle = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

(async function () {
  var hedef;
  for (var i = 0; i < 50 && !hedef; i++) {
    await bekle(200);
    try { hedef = (await (await fetch("http://127.0.0.1:" + PORT + "/json")).json()).filter(function (x) { return x.type === "page"; })[0]; } catch (e) {}
  }
  var ws = new WebSocket(hedef.webSocketDebuggerUrl), no = 0, bek = {};
  await new Promise(function (r) { ws.onopen = r; });
  ws.onmessage = function (m) { var d = JSON.parse(m.data); if (d.id && bek[d.id]) { bek[d.id](d); delete bek[d.id]; } };
  var gonder = function (method, params) { return new Promise(function (r) { var id = ++no; bek[id] = r; ws.send(JSON.stringify({ id: id, method: method, params: params || {} })); }); };
  var calistir = async function (ifade) { var d = await gonder("Runtime.evaluate", { expression: ifade, awaitPromise: true, returnByValue: true }); if (d.result.exceptionDetails) throw new Error(JSON.stringify(d.result.exceptionDetails)); return d.result.result.value; };
  await gonder("Emulation.setDeviceMetricsOverride", { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
  for (var j = 0; j < 100 && !(await calistir("document.readyState === 'complete' && !!window.ciz && document.fonts.status === 'loaded'")); j++) await bekle(100);
  await calistir("Promise.all(['500 40px Fredoka','600 40px Fredoka','700 40px Fredoka','700 40px Nunito','800 40px Nunito'].map(function (f) { return document.fonts.load(f, 'ĞğÜüŞşİıÖöÇçâ?'); })).then(function () { return true; })"); // yazı tipleri ilk karede hazır olsun
  var sure = await calistir("window.SURE");
  var zamanlar = dene || Array.from({ length: Math.ceil(sure * FPS) }, function (_, n) { return n / FPS; });
  for (var n = 0; n < zamanlar.length; n++) {
    await calistir("window.ciz(" + zamanlar[n] + ")");
    var shot = await gonder("Page.captureScreenshot", { format: "jpeg", quality: 92, clip: { x: 0, y: 0, width: 1600, height: 900, scale: 0.8 } });
    var dosya = dene ? "dene-" + zamanlar[n] + ".jpg" : "k" + String(n).padStart(5, "0") + ".jpg";
    fs.writeFileSync(path.join(kareDir, dosya), Buffer.from(shot.result.data, "base64"));
    if (!dene && n % 250 === 0) console.log(n + "/" + zamanlar.length);
  }
  ws.close(); ch.kill();
  if (dene) return console.log("Kareler: " + kareDir);
  var kare = path.join(kareDir, "k%05d.jpg"), mp4 = path.join(cikti, ad + ".mp4"), webm = path.join(cikti, ad + ".webm");
  // Kareler JPEG: renk aralığı "tam" (pc) gelir. Chrome tam aralıklı VP9'u çözemiyor (video görünür ama oynamaz), bu yüzden iki çıktı da TV aralığına çevrilir.
  var ARALIK = "scale=in_range=pc:out_range=tv,format=yuv420p";
  cp.execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", kare, "-i", ses, "-vf", ARALIK, "-color_range", "tv", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart", mp4], { stdio: "inherit" });
  cp.execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", kare, "-i", ses, "-vf", ARALIK, "-color_range", "tv", "-c:v", "libvpx-vp9", "-crf", "38", "-b:v", "0", "-row-mt", "1", "-c:a", "libopus", "-b:a", "64k", "-shortest", webm], { stdio: "inherit" });
  cp.execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(kareDir, "k" + String(Math.round(4 * FPS)).padStart(5, "0") + ".jpg"), "-q:v", "4", path.join(cikti, "video-kapak.jpg")]);
  console.log("Hazır: " + mp4 + " (" + Math.round(fs.statSync(mp4).size / 1024) + " KB), " + webm + " (" + Math.round(fs.statSync(webm).size / 1024) + " KB)");
})().catch(function (e) { console.error(e); ch.kill(); process.exit(1); });
