/** Smooth scroll global (Lenis). Se desactiva con prefers-reduced-motion y se pausa con el scroll bloqueado (modales). */
async function loadLenis() {
  try { return (await import('lenis')).default; } catch { return (await import('https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.mjs')).default; }
}

import { initAnchorJump } from './anchor-jump.js';
import { initBackToTop } from './back-to-top.js';

export async function initSmoothScroll() {
  initAnchorJump();
  initBackToTop();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  let Lenis;
  try { Lenis = await loadLenis(); } catch { return null; }
  const css = getComputedStyle(document.documentElement);
  const lerp = parseFloat(css.getPropertyValue('--scroll-lerp')) || 0.1;
  const lenis = new Lenis({ lerp, smoothWheel: true, anchors: false });
  window.__lenis = lenis;
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  // Modales/menú bloquean el scroll de la página: Lenis se detiene mientras tanto
  const sync = () => {
    const locked = document.documentElement.classList.contains('is-locked') || !!document.querySelector('dialog[open]');
    if (locked) lenis.stop(); else lenis.start();
  };
  // Solo se observa lo necesario: la clase de <html> (is-locked) y el atributo open de los <dialog>.
  // (Antes se observaban todas las clases de la página, que cambian a cada rato con animaciones y cursor.)
  const mo = new MutationObserver(sync);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  document.querySelectorAll('dialog').forEach((d) => mo.observe(d, { attributes: true, attributeFilter: ['open'] }));
  return lenis;
}
