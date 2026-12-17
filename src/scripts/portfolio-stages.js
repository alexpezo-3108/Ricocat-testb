import { track as trackEv } from './track.js';
// Portafolio por etapa: las hojas son sticky (CSS). Aquí: entrada de productos/íconos, oscurecido de la hoja tapada
// y "Comprar" (solo si BUY_ENABLED en src/data/portfolio-stages.js).

export function initPortfolioStages(root = document) {
  root.querySelectorAll('[data-pstage]').forEach(setup);
}

function setup(sec) {
  if (sec.dataset.pstageReady) return; sec.dataset.pstageReady = '1';
  const sheets = [...sec.querySelectorAll('[data-pstage-sheet]')];

  // Entrada: cuando la hoja ya casi llegó (60% en pantalla), productos y luego beneficios (una sola vez)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.closest('[data-pstage-sheet]').classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  // la hoja de Adultos mide 2 pantallas: se observa su cara seca (una pantalla), como las demás hojas
  sheets.forEach((s) => io.observe(s.querySelector('.pstage__face[data-face="0"]') || s));

  // La hoja de abajo se achica y oscurece apenas mientras la siguiente sube. Rendimiento: se escribe directo
  // scale (tarjeta) y opacity (capa oscura propia), sin variables CSS heredadas → no recalcula todo el contenido.
  const cards = sheets.map((s) => s.querySelector('.pstage__card'));
  const dims = cards.map((c) => { const d = document.createElement('span'); d.className = 'pstage__dim'; d.setAttribute('aria-hidden', 'true'); c.append(d); return d; });
  const last = new Array(sheets.length).fill(-1);
  const after = document.querySelector('.food-stack + .types'); // la última hoja la tapa "Tipos de alimento"
  const food = sec.parentElement?.matches('.food-stack') ? sec.parentElement.querySelector(':scope > .food') : null;
  let foodWash = null, lastWash = -1;
  if (food) { foodWash = document.createElement('span'); foodWash.className = 'food__wash'; foodWash.setAttribute('aria-hidden', 'true'); food.append(foodWash); }
  // Hoja de dos caras (Adultos). Desktop: con la 2.ª pantalla de scroll el contenido se desliza en horizontal.
  // Mobile: seco arriba / húmedo abajo con scroll normal (la entrada del húmedo la dispara un observer).
  const desk = matchMedia('(min-width: 48em)');
  const duos = sheets.filter((el) => el.hasAttribute('data-duo')).map((el) => ({
    el, faces: [...el.querySelectorAll('.pstage__face')], title: el.querySelector('[data-duo-title]'),
    bgb: el.querySelector('.pstage__bgb'), faceB: el.querySelector('.pstage__face[data-face="1"]'), last: -1,
    // Piezas de cada cara para la escala en cadena: k = posición de izquierda (0) a derecha (1) en su fila
    items: [...el.querySelectorAll('.pstage__face')].map((f) => ['.pstage__product', '.pstage__benefit'].flatMap((sel) => {
      const row = [...f.querySelectorAll(sel)];
      return row.map((node, i) => ({ node, k: row.length > 1 ? i / (row.length - 1) : 0 }));
    })),
  }));
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const easeIn = (t) => t * t * t;                  // arranca lento y acelera al salir
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);    // entra rápido y frena al llegar
  const runDuo = (d) => {
    if (!desk.matches) {
      if (d.last !== -1) { d.last = -1; d.faces.forEach((f) => { f.style.translate = ''; f.style.scale = ''; }); d.items.flat().forEach((it) => { it.node.style.scale = ''; }); d.title.style.removeProperty('--p'); d.bgb.style.opacity = ''; }
      return;
    }
    const p = Math.round(clamp01(-d.el.getBoundingClientRect().top / innerHeight) * 1000) / 1000;
    if (p === d.last) return;
    d.last = p;
    // Seco sale entre 0 y 0,6 del avance; húmedo entra entre 0,4 y 1 (nunca se pisan)
    const out = easeIn(clamp01(p / 0.6));
    const inn = easeOut(clamp01((p - 0.4) / 0.6));
    d.faces[0].style.translate = `${-112 * out}% 0`;
    d.faces[0].style.scale = String(1 - 0.1 * out);
    d.faces[1].style.translate = `${112 * (1 - inn)}% 0`;
    d.faces[1].style.scale = String(0.9 + 0.1 * inn);
    // Escala en cadena: cada bolsa y cada beneficio se encoge uno tras otro (el de la izquierda primero)
    // al salir, y al entrar crecen en el mismo orden hasta su tamaño.
    for (const it of d.items[0]) {
      const t = clamp01((p - 0.04 - it.k * 0.22) / 0.34);
      it.node.style.scale = (1 - 0.42 * t * t).toFixed(4);
    }
    for (const it of d.items[1]) {
      const t = easeOut(clamp01((p - 0.42 - it.k * 0.16) / 0.42));
      it.node.style.scale = (0.6 + 0.4 * t).toFixed(4);
    }
    const c = easeOut(clamp01((p - 0.2) / 0.6)); // color del título y fondo
    d.title.style.setProperty('--p', c.toFixed(3));
    d.bgb.style.opacity = c.toFixed(3);
    if (p > 0.4) d.faceB.classList.add('is-in');
  };
  duos.forEach((d) => {
    const fio = new IntersectionObserver(([e]) => {
      if (!desk.matches && e.isIntersecting) { d.faceB.classList.add('is-in'); fio.disconnect(); }
    }, { threshold: 0.45 });
    fio.observe(d.faceB);
  });
  let visible = false, raf = 0;
  const run = () => {
    raf = 0;
    const vh = innerHeight;
    // "La comida N°1": se aclara a blanco en la segunda mitad de la subida de Gatitos
    if (foodWash) {
      const p = Math.min(1, Math.max(0, 1 - sheets[0].getBoundingClientRect().top / vh));
      const w = Math.round(Math.min(1, Math.max(0, (p - 0.5) * 2)) * 100) / 100;
      if (w !== lastWash) { lastWash = w; foodWash.style.opacity = w; }
    }
    if (!visible) return;
    duos.forEach(runDuo);
    for (let i = 0; i < sheets.length; i++) {
      const nextEl = i < sheets.length - 1 ? sheets[i + 1] : after;
      if (!nextEl) continue;
      const p = Math.round(Math.min(1, Math.max(0, 1 - nextEl.getBoundingClientRect().top / vh)) * 100) / 100;
      if (p === last[i]) continue;
      last[i] = p;
      cards[i].style.scale = p ? String(1 - 0.04 * p) : '';
      dims[i].style.opacity = p;
    }
  };
  const tick = () => { if (!raf) raf = requestAnimationFrame(run); }; // una sola lectura/escritura por cuadro
  // Sección anterior ("La comida N°1"): queda fija con su final a la vista mientras sube la primera hoja
  const fit = () => { if (food) food.style.setProperty('--food-top', Math.min(0, innerHeight - food.offsetHeight) + 'px'); };
  if (food) { fit(); new ResizeObserver(fit).observe(food); addEventListener('resize', fit); }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; tick(); }).observe(sec);
  addEventListener('scroll', tick, { passive: true }); // con Lenis el scroll nativo también dispara: no hace falta engancharse dos veces

  // Paso automático suave: si el scroll se detiene muy cerca del cambio de hoja (< 15% de pantalla),
  // completa el paso (o vuelve) en ~0,6 s. Solo con el scroll quieto; cualquier gesto del usuario lo cancela.
  const SNAP = { near: 0.15, idle: 220, duration: 0.6 };
  let idleT = 0, touching = false, snapping = false;
  const snapTargets = () => {
    let y = sec.getBoundingClientRect().top + scrollY; // inicio del portafolio (llegada de Gatitos)
    const out = [];
    sheets.forEach((el) => {
      out.push(Math.round(y));
      if (el.hasAttribute('data-duo')) out.push(Math.round(y + innerHeight)); // cara húmeda de Adultos
      y += el.offsetHeight;
    });
    return out;
  };
  const trySnap = () => {
    if (touching || !visible || !window.__lenis || window.__pstageNoSnap || document.documentElement.classList.contains('is-locked')) return;
    const y = scrollY, vh = innerHeight;
    let best = null;
    // Adultos en desktop: a medio deslizamiento siempre se pega a la cara más cercana (seco o húmedo)
    if (desk.matches) {
      for (const d of duos) {
        const start = d.el.getBoundingClientRect().top + y;
        if (y > start + 2 && y < start + vh - 2) best = (y - start) < vh / 2 ? start : start + vh;
      }
    }
    if (best === null) for (const t of snapTargets()) { const d = t - y; if (Math.abs(d) > 2 && Math.abs(d) < vh * SNAP.near && (!best || Math.abs(d) < Math.abs(best - y))) best = t; }
    if (best === null) return;
    snapping = true;
    window.__lenis.scrollTo(best, { duration: SNAP.duration, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: () => { snapping = false; } });
  };
  const armSnap = () => { if (snapping) return; clearTimeout(idleT); idleT = setTimeout(trySnap, SNAP.idle); };
  addEventListener('scroll', armSnap, { passive: true });
  addEventListener('touchstart', () => { touching = true; clearTimeout(idleT); }, { passive: true });
  addEventListener('touchend', () => { touching = false; armSnap(); }, { passive: true });
  addEventListener('wheel', () => { if (snapping) { snapping = false; } }, { passive: true });

  // "Comprar" desactivado: los productos no abren "Dónde comprar" mientras data-buy = off
  if (sec.dataset.buy !== 'on') return;
  sec.addEventListener('click', (e) => {
    const buy = e.target.closest('[data-pstage-buy]');
    if (!buy) return;
    const item = buy.closest('.pstage__product');
    trackEv('pstage_buy_click', { product_id: buy.dataset.id, variant: buy.dataset.variant || '' });
    document.dispatchEvent(new CustomEvent('ricocat:buy', {
      detail: { id: buy.dataset.id, variant: buy.dataset.variant, option: buy.dataset.option, trigger: buy, sourceImg: item?.querySelector('.pstage__img') },
    }));
  });
}
