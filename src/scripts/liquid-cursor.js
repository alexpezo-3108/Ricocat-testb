// Punto que acompaña al mouse: círculo plano azul oscuro (Cuberto Mouse Follower, MIT, usa GSAP). El puntero del sistema sigue visible.
// Con movimientos rápidos se estira (efecto líquido); lento casi no se deforma.
// Se vuelve blanco sobre fondos oscuros (azul del plato, franja, footer) para no perder contraste.
// Solo en desktop con mouse y sin "reducir movimiento". Estilos en src/styles/components/liquid-cursor.css.
import gsap from 'gsap';
import MouseFollower from 'mouse-follower';
import 'mouse-follower/dist/mouse-follower.min.css';
import '../styles/components/liquid-cursor.css';

export const CURSOR = { enabled: true, speed: 0.45, skewing: 2.5 };

// ¿Fondo oscuro bajo el puntero? Algunas capas (escenario del plato) no reciben el puntero, así que primero se busca
// la sección bajo el punto (la última en el DOM queda encima) y luego el primer color de fondo opaco dentro de ella.
const lum = (bg) => {
  const c = bg.match(/[\d.]+/g);
  if (!c || (c.length >= 4 && +c[3] <= 0.5)) return null; // transparente
  const [r, g, b] = c.map(Number);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
let secList = null;
const sections = () => secList || (secList = [...document.querySelectorAll('main > *, body > footer, [data-footer]')]);
const isDarkAt = (x, y) => {
  const sec = sections().filter((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y && r.left <= x && r.right >= x; }).pop();
  // Footer: su fondo es un degradado cortado (claro arriba, azul desde la mitad del bodegón)
  if (sec?.matches('[data-footer]')) {
    const art = sec.querySelector('.footer__bodegon')?.getBoundingClientRect();
    return art ? y > art.top + art.height / 2 : true;
  }
  let el = document.elementFromPoint(x, y);
  if (el?.closest('.food__card--ig') && matchMedia('(hover: hover)').matches) return true; // foto de Instagram con el hover oscuro
  if (sec && (!el || !sec.contains(el))) el = sec; // la capa visible no recibe el puntero: se usa la sección
  while (el && el !== document.documentElement) {
    const L = lum(getComputedStyle(el).backgroundColor);
    if (L !== null) return L < 110;
    if (el === sec) break;
    el = el.parentElement;
  }
  return false;
};

export function initLiquidCursor() {
  if (!CURSOR.enabled || window.__siteCursor) return;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!matchMedia('(min-width: 48em)').matches || matchMedia('(any-pointer: coarse)').matches) return; // nunca en mobile ni en pantallas táctiles
  MouseFollower.registerGSAP(gsap);
  const cursor = new MouseFollower({
    className: 'mf-cursor site-cursor',
    skewing: CURSOR.skewing, skewingText: 0, skewingIcon: 0, skewingMedia: 0, // se estira según la velocidad: casi nada lento, efecto líquido rápido
    speed: CURSOR.speed,
    ease: 'expo.out',
    stateDetection: { '-pointer': 'a, button, [role="button"], label, select' },
    hideOnLeave: true,
  });
  window.__siteCursor = cursor;

  // Contraste: blanco sobre fondos oscuros, azul sobre claros (se revisa una vez por cuadro)
  let x = 0, y = 0, raf = 0, inv = false;
  const check = () => {
    raf = 0;
    const d = isDarkAt(x, y);
    if (d !== inv) { inv = d; cursor.el.classList.toggle('-inverse', d); }
  };
  addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  let st = 0;
  addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { if (!raf) raf = requestAnimationFrame(check); }, 120); }, { passive: true }); // tras el scroll, no en cada cuadro
}
