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
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  sheets.forEach((s) => io.observe(s));

  // La hoja de abajo se achica y oscurece apenas mientras la siguiente sube (--under 0 → 1)
  const cards = sheets.map((s) => s.querySelector('.pstage__card'));
  let visible = false;
  let tick = () => {
    if (!visible) return;
    const vh = innerHeight;
    // la última hoja la tapa la sección siguiente ("Tipos de alimento"), que sube encima
    const after = document.querySelector('.food-stack + .types');
    for (let i = 0; i < sheets.length; i++) {
      const nextEl = i < sheets.length - 1 ? sheets[i + 1] : after;
      if (!nextEl) continue;
      const top = nextEl.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, 1 - top / vh));
      const v = p.toFixed(3);
      if (cards[i].dataset.under !== v) { cards[i].dataset.under = v; cards[i].style.setProperty('--under', v); }
    }
  };
  // Sección anterior ("La comida N°1"): queda fija con su final a la vista mientras sube la primera hoja
  const food = sec.parentElement?.matches('.food-stack') ? sec.parentElement.querySelector(':scope > .food') : null;
  const fit = () => { if (food) food.style.setProperty('--food-top', Math.min(0, innerHeight - food.offsetHeight) + 'px'); };
  if (food) { fit(); new ResizeObserver(fit).observe(food); addEventListener('resize', fit); }
  const coverFood = () => {
    if (!food) return;
    const p = Math.min(1, Math.max(0, 1 - sheets[0].getBoundingClientRect().top / innerHeight)).toFixed(3);
    if (food.dataset.covered !== p) { food.dataset.covered = p; food.style.setProperty('--covered', p); }
  };
  const tick0 = tick;
  tick = () => { coverFood(); tick0(); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; tick(); }).observe(sec);
  addEventListener('scroll', tick, { passive: true });
  const hookLenis = () => { if (window.__lenis) { window.__lenis.on('scroll', tick); return true; } };
  if (!hookLenis()) { let tries = 0; const iv = setInterval(() => { if (hookLenis() || ++tries > 40) clearInterval(iv); }, 250); }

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
