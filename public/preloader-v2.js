/* Preloader (Hero v2): 0→100% con progreso real (fuentes + imágenes del Hero), mínimo 0.6 s, tope 5 s.
   Al llegar a 100% se desvanece mientras arranca la entrada del Hero (window.__heroGate). Solo 1ª visita de la sesión. */
(function () {
  var FONT_URL = (document.currentScript && document.currentScript.src || '').replace(/preloader-v2\.js.*$/, 'fonts/a2-beckett-regular.otf');
  var KEY = 'ricocat-preloader-v2', MIN = 1400, MAX = 6000, HOLD = 450; // HOLD: ms en 100% antes de salir
  try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, '1'); } catch (e) {}
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gateResolve; window.__heroGate = new Promise(function (r) { gateResolve = r; });
  var el = document.createElement('div');
  el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:radial-gradient(60% 50% at 30% 30%,#3FE0EF 0%,rgba(63,224,239,0) 70%),radial-gradient(55% 55% at 75% 70%,#00B2C6 0%,rgba(0,178,198,0) 70%),#00C8DC;color:#fff;transition:opacity .7s cubic-bezier(.4,0,.2,1),transform .9s cubic-bezier(.22,1,.36,1);will-change:opacity,transform';
  el.innerHTML = '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Cargando</span>'
    + '<div aria-hidden="true" style="display:grid;justify-items:center;gap:14px">'
    + '<span data-pct style="font-family:\'A2 Beckett Preloader\',\'A2 Beckett\',\'Barlow Condensed\',sans-serif;font-size:clamp(40px,5.5vw,84px);line-height:.9;letter-spacing:.01em;font-variant-numeric:tabular-nums">0%</span>'
    + '</div>';
  var html = document.documentElement; html.style.overflow = 'hidden';
  (document.body ? document.body.prepend(el) : document.addEventListener('DOMContentLoaded', function () { document.body.prepend(el); }));
  var pct = el.querySelector('[data-pct]');
  var keep = setInterval(function () { if (!el.isConnected && document.body) document.body.prepend(el); }, 100);
  pct.style.opacity = '0'; pct.style.transition = 'opacity .25s ease';
  // La hoja de estilos aún no cargó: se registra y descarga la fuente aquí mismo, y el número no aparece hasta tenerla
  var fontLoad = Promise.resolve();
  try {
    if (window.FontFace && FONT_URL) {
      var ff = new FontFace('A2 Beckett Preloader', 'url(' + JSON.stringify(FONT_URL) + ')', { weight: '400', display: 'block' });
      document.fonts.add(ff);
      fontLoad = ff.load();
    }
  } catch (e) {}
  var fontReady = Promise.race([fontLoad.catch(function () {}), new Promise(function (r) { setTimeout(r, 3000); })]);
  var fontShown = false; fontReady.then(function () { fontShown = true; pct.style.opacity = '1'; });
  var t0 = performance.now(), shown = 0, real = 0, seen = new Set(), total = 1, done = 1, fontsOk = false;
  document.fonts && document.fonts.ready.then(function () { fontsOk = true; });
  var allFonts = false; document.fonts && document.fonts.ready.then(function () { allFonts = true; });
  function track(img) {
    var key = img.currentSrc || img.src; if (!key || seen.has(key)) return;
    seen.add(key); total++;
    if (img.complete && img.naturalWidth) { done++; return; }
    if (img.loading === 'lazy') img.loading = 'eager';   // se necesita ya: que no espere al scroll
    var f = function () { done++; }; img.addEventListener('load', f, { once: true }); img.addEventListener('error', f, { once: true });
  }
  function scan() {
    document.querySelectorAll('.band img, .food img, .prail__card:nth-child(-n+4) img').forEach(track);
    var root = document.getElementById('hero-v2');
    if (!root) return;
    root.querySelectorAll('img').forEach(function (img) {
      var key = img.currentSrc || img.src || img;
      if (seen.has(key) || !img.offsetParent && img.getClientRects().length === 0) return;
      seen.add(key); total++;
      if (img.complete) done++; else { var f = function () { done++; }; img.addEventListener('load', f, { once: true }); img.addEventListener('error', f, { once: true }); }
    });
  }
  function tick(now) {
    scan();
    var t = now - t0;
    real = Math.min(1, (done / total) * (fontsOk ? 1 : .9) * (allFonts ? 1 : .95));
    if (!document.getElementById('hero-v2')) real = Math.min(real, .3);
    var timeCap = Math.min(1, t / MIN);            // nunca termina antes del mínimo
    var target = t > MAX ? 1 : Math.min(real, timeCap);
    if (!fontShown) target = 0;
    // Nunca retrocede: si el Hero se vuelve a montar y suma imágenes, el número espera en vez de bajar
    if (target > shown) shown += Math.min(target - shown, (reduced ? 1 : .012)); // máx. ~1,2% por cuadro: subida pareja
    if (target >= 1 && shown > .995) shown = 1;
    pct.textContent = Math.round(shown * 100) + '%';
    if (shown < 1) return requestAnimationFrame(tick);
    gateResolve();                                   // el Hero empieza su entrada ya (bajo la capa)
    setTimeout(exit, reduced ? 0 : HOLD);
  }
  function exit() {
    // La capa se va primero; la entrada del Hero arranca cuando ya no la tapa (se ve completa)
    el.style.transition = 'opacity .5s cubic-bezier(.4,0,.2,1)';
    el.style.opacity = '0';
    setTimeout(function () { clearInterval(keep); html.style.overflow = ''; el.remove(); }, reduced ? 0 : 520);
  }
  requestAnimationFrame(tick);
})();
