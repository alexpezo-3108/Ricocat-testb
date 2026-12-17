/* Preloader (Hero v2) · solo 1.ª visita de la sesión.
   - El porcentaje NO aparece hasta que la fuente A2 Beckett está cargada (nunca se ve con otra letra).
     Si la fuente falla o tarda más de FONT_MAX, la capa se retira sin mostrar texto.
   - Progreso real: fuentes del sitio (A2 Beckett + Barlow), imágenes del Hero, banda, Alimentos, Productos,
     pasos del mix, Etapas, Adopta, footer y los primeros frames de la animación del plato.
   - Al llegar a 100% libera la entrada del Hero (window.__heroGate) y se retira. */
(function () {
  var FONT_URL = (document.currentScript && document.currentScript.src || '').replace(/preloader-v2\.js.*$/, 'fonts/a2-beckett-regular.otf');
  // MAX = límite máximo: pase lo que pase, a los 8 s el preloader termina (la web sigue cargando detrás)
  var KEY = 'ricocat-preloader-v2', MIN = 1400, MAX = 8000, FONT_MAX = 8000, HOLD = 180;
  var PLATE_WARM = 60; // frames del plato que deben estar listos (inicio de la animación)
  try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, '1'); } catch (e) {}
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gateResolve; window.__heroGate = new Promise(function (r) { gateResolve = r; });
  var el = document.createElement('div');
  el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:radial-gradient(60% 50% at 30% 30%,#3FE0EF 0%,rgba(63,224,239,0) 70%),radial-gradient(55% 55% at 75% 70%,#00B2C6 0%,rgba(0,178,198,0) 70%),#00C8DC;color:#fff;will-change:opacity,translate';
  el.innerHTML = '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Cargando</span>'
    + '<span data-pct aria-hidden="true" style="visibility:hidden;font-family:\'A2 Beckett Preloader\';font-size:clamp(40px,5.5vw,84px);line-height:.9;letter-spacing:.01em;font-variant-numeric:tabular-nums;translate:0 .4em;transition:translate .5s cubic-bezier(.22,1,.36,1)">0%</span>';
  var html = document.documentElement; html.style.overflow = 'hidden';
  (document.body ? document.body.prepend(el) : document.addEventListener('DOMContentLoaded', function () { document.body.prepend(el); }));
  var pct = el.querySelector('[data-pct]');
  var keep = setInterval(function () { if (!el.isConnected && document.body) document.body.prepend(el); }, 100);

  // Fuente del número: se carga aquí mismo (la hoja de estilos aún no llegó). Sin respaldo: o A2 Beckett o nada.
  var fontOk = false, fontFailed = false;
  try {
    var ff = new FontFace('A2 Beckett Preloader', 'url(' + JSON.stringify(FONT_URL) + ')', { weight: '400', display: 'block' });
    document.fonts.add(ff);
    ff.load().then(function () {
      fontOk = true; pct.style.visibility = 'visible'; requestAnimationFrame(function () { pct.style.translate = '0 0'; }); // entra deslizándose
    }, function () { fontFailed = true; });
  } catch (e) { fontFailed = true; }

  var t0 = performance.now(), shown = 0, seen = new Set(), total = 0, done = 0;
  function track(img) {
    var key = img.currentSrc || img.src; if (!key || seen.has(key)) return;
    seen.add(key); total++;
    if (img.complete && img.naturalWidth) { done++; return; }
    if (img.loading === 'lazy') img.loading = 'eager';   // se necesita ya: que no espere al scroll
    var f = function () { done++; }; img.addEventListener('load', f, { once: true }); img.addEventListener('error', f, { once: true });
  }
  // Imágenes que se esperan: hero, franja, "La comida N°1", las 4 hojas del portafolio (productos e ingredientes), pasos del plato, Adopta y footer
  var SEL = '#hero-v2 img, .band img, .food img, .pstage img, .mixs img, .adopt img, .footer img';
  function scan() { document.querySelectorAll(SEL).forEach(track); }
  // Fuentes del sitio (las declara la hoja de estilos): A2 Beckett y Barlow en los pesos que se usan
  var FACES = ['400 1em "A2 Beckett"', '300 1em "A2 Beckett"', '400 1em Barlow', '500 1em Barlow', '700 1em Barlow'];
  var siteFonts = 0, fontsAsked = false;
  function askFonts() {
    if (fontsAsked || !document.styleSheets.length) return;
    fontsAsked = true;
    FACES.forEach(function (f) { document.fonts.load(f).then(function () { siteFonts++; }, function () { siteFonts++; }); });
  }

  function progress() {
    var plate = typeof window.__plateLoaded === 'number' ? Math.min(PLATE_WARM, window.__plateLoaded) : 0;
    var plateTotal = typeof window.__plateLoaded === 'number' ? PLATE_WARM : 0;
    var num = done + siteFonts + plate, den = total + FACES.length + plateTotal;
    var p = den ? num / den : 0;
    if (!document.getElementById('hero-v2')) p = Math.min(p, .3);
    return Math.min(1, p);
  }
  function tick(now) {
    scan(); askFonts();
    var t = now - t0;
    if (!fontOk) {
      if (fontFailed || t > FONT_MAX) return exit(true); // sin su letra, el preloader no se muestra
      return requestAnimationFrame(tick);
    }
    var target = t > MAX ? 1 : Math.min(progress(), Math.min(1, t / MIN));
    if (target > shown) shown += Math.min(target - shown, reduced ? 1 : (t > MAX ? .05 : .012)); // nunca retrocede; al llegar al límite completa rápido
    if (target >= 1 && shown > .995) shown = 1;
    pct.textContent = Math.round(shown * 100) + '%';
    if (shown < 1) return requestAnimationFrame(tick);
    exit(false);
  }
  function exit(silent) {
    if (silent || reduced) { gateResolve(); el.style.opacity = '0'; clearInterval(keep); html.style.overflow = ''; el.remove(); return; }
    setTimeout(function () {
      // Salida: el 100% sale disparado hacia arriba y la capa sube y se funde mientras entra el hero
      gateResolve();
      pct.style.transition = 'translate .38s cubic-bezier(.6,0,.4,1), scale .38s cubic-bezier(.6,0,.4,1)';
      pct.style.translate = '0 -0.9em'; pct.style.scale = '0.86';
      el.style.transition = 'opacity .42s cubic-bezier(.55,0,.45,1) .06s, translate .5s cubic-bezier(.7,0,.25,1)';
      el.style.translate = '0 -7vh';
      el.style.opacity = '0';
      setTimeout(function () { clearInterval(keep); html.style.overflow = ''; el.remove(); }, 520);
    }, HOLD);
  }
  requestAnimationFrame(tick);
})();
