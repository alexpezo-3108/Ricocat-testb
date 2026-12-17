/*
 * Portafolio por etapa de vida (reemplaza el carril "Productos"). Una hoja por etapa, en este orden.
 * Diseño de referencia: Figma "Portafolio · por etapa de vida" (desktop 1440, mobile 440).
 *
 * Por hoja:  name / sub = títulos · palette = escala de color de la web (tokens.css: rosa, azul, guinda, marron)
 *            accent = tono sólido de la etapa (títulos, etiquetas, íconos); el fondo usa -50/-200 de la misma escala · ms = escala de los productos en mobile (alto de la caja / 300)
 *            products = fila centrada; el primero con main: true va más grande (salvo Adultos seco: todos iguales)
 *            benefits = mismos beneficios que tenía "Etapas de vida" (src/data/stages.js)
 *            group = etapas con el mismo group forman UNA hoja de dos caras (Adultos: seco → húmedo).
 *                    Desktop: el contenido se desliza en horizontal con el scroll. Mobile: seco arriba y húmedo abajo.
 *                    Para volver a dos hojas separadas, quitar group.
 * Por producto: img = public/portafolio/ (recortadas al contenido) · h = alto del producto en px de diseño (desktop 1440)
 *            pack = bag | can | pouch (posición de los ingredientes) · tag = etiqueta (null = sin etiqueta, como en Figma)
 *            ing = ingredientes { below?, top } (los mismos del carril anterior, public/productos/)
 *            buy = producto/sabor para "Dónde comprar" (desactivado: ver BUY_ENABLED)
 */

/** "Comprar" en cada producto. Desactivado por ahora (como en Figma). true = muestra el botón y abre "Dónde comprar". */
export const BUY_ENABLED = false;

const bagIng = (n) => ({ below: `/productos/p${n}-a.webp`, top: `/productos/p${n}-b.webp` });
const ING = { trocitos: { top: '/productos/p8-b.webp' }, pate: { top: '/productos/p7-b.webp' }, filetitos: { top: '/productos/p9-b.webp' } };

export const PORTFOLIO_STAGES = [
  {
    id: 'gatitos', name: 'Gatitos', sub: 'Alimento seco y húmedo',
    age: 'De 1 a 12 meses', // rango de edad (se muestra bajo el subtítulo; las demás etapas pueden llevar el suyo)
    palette: 'rosa', accent: 600, ms: 0.62, // mobile: un pelo más chico para dar lugar al rango de edad
    products: [
      { main: true, name: 'Carne, pescado y leche', tag: 'Seco', pack: 'bag', img: '/portafolio/g-bolsa.webp', h: 290, ing: bagIng(1), buy: { id: 'p1' } },
      { name: 'Trocitos en salsa', tag: 'Húmedo · Lata', pack: 'can', img: '/portafolio/g-trocitos-lata.webp', h: 120, ing: ING.trocitos, buy: { id: 'p8', variant: 'carne-gatitos', option: 'lata' } },
      { name: 'Trocitos en salsa', tag: 'Húmedo · Pouch', pack: 'pouch', img: '/portafolio/g-pouch.webp', h: 226, ing: ING.trocitos, buy: { id: 'p8', variant: 'carne-gatitos', option: 'pouch' } },
      { name: 'Paté', tag: 'Húmedo · Lata', pack: 'can', img: '/portafolio/g-pate.webp', h: 106, ing: ING.pate, buy: { id: 'p7', variant: 'pollo-carne-gatitos', option: 'lata' } },
    ],
    benefits: [
      { icon: 'icono-formacion-osea-muscular', bold: 'Formación', rest: 'ósea y muscular' },
      { icon: 'icono-desarrollo-cerebro-vision', bold: 'Desarrollo', rest: 'cerebro y visión' },
      { icon: 'icono-optima-digestion', bold: 'Óptima', rest: 'digestión' },
      { icon: 'icono-sistema-inmunologico', bold: 'Sistema', rest: 'inmunológico reforzado' },
    ],
  },
  {
    id: 'adultos-seco', group: 'adultos', name: 'Adultos', sub: 'Alimento seco',
    age: 'De 1 año a más', // catálogo Ricocat
    palette: 'azul', accent: 600, ms: 0.683, even: true,
    products: [
      { name: 'Atún, sardina y trucha', tag: null, pack: 'bag', img: '/portafolio/a-atun.webp', h: 290, ing: bagIng(2), buy: { id: 'p2' } },
      { name: 'Festival de sabores', tag: null, pack: 'bag', img: '/portafolio/a-festival.webp', h: 290, ing: bagIng(3), buy: { id: 'p3' } },
      { name: 'Pollo, sardina y salmón', tag: null, pack: 'bag', img: '/portafolio/a-pollo.webp', h: 290, ing: bagIng(4), buy: { id: 'p4' } },
      { name: 'Carne, salmón y leche', tag: null, pack: 'bag', img: '/portafolio/a-carne.webp', h: 290, ing: bagIng(5), buy: { id: 'p5' } },
    ],
    benefits: [
      { icon: 'icono-tipos-optima-vision', bold: 'Óptima', rest: 'visión' },
      { icon: 'icono-tipos-piel-sana', bold: 'Piel sana', rest: 'y pelo brillante' },
      { icon: 'icono-tipos-control-bolas-de-pelo', bold: 'Control', rest: 'de bolas de pelo' },
      { icon: 'icono-tipos-previene-calculos', bold: 'Previene', rest: 'cálculos urinarios' },
    ],
  },
  {
    id: 'adultos-humedo', group: 'adultos', name: 'Adultos', sub: 'Alimento húmedo',
    age: 'De 1 año a más', // catálogo Ricocat
    palette: 'guinda', accent: 400, ms: 0.683,
    products: [
      { main: true, name: 'Paté', tag: 'Lata', pack: 'can', img: '/portafolio/h-pate.webp', h: 220, ing: ING.pate, buy: { id: 'p7', variant: 'higado-pollo', option: 'lata' } },
      { name: 'Trocitos en salsa', tag: 'Pouch', pack: 'pouch', img: '/portafolio/h-trocitos-pouch.webp', h: 226, ing: ING.trocitos, buy: { id: 'p8', variant: 'pollo', option: 'pouch' } },
      { name: 'Filetitos en salsa', tag: 'Pouch', pack: 'pouch', img: '/portafolio/h-filetitos-pouch.webp', h: 226, ing: ING.filetitos, buy: { id: 'p9' } },
      { name: 'Trocitos en salsa', tag: 'Lata', pack: 'can', img: '/portafolio/h-trocitos-lata.webp', h: 135, ing: ING.trocitos, buy: { id: 'p8', variant: 'pescado', option: 'lata' } },
    ],
    benefits: [
      { icon: 'icono-hidratacion', bold: 'Complementa', rest: 'su hidratación' },
      { icon: 'icono-rico-en-nutrientes', bold: 'Rico en', rest: 'nutrientes' },
      { icon: 'icono-facil-digestion', bold: 'Fácil', rest: 'digestión' },
      { icon: 'icono-coccion-al-vapor', bold: 'Cocción', rest: 'al vapor' },
    ],
  },
  {
    id: 'esterilizados', name: 'Esterilizados', sub: 'Alimento seco y húmedo',
    age: 'De 1 año a más', // catálogo Ricocat
    palette: 'marron', accent: 600, ms: 0.78,
    products: [
      { main: true, name: 'Receta única', tag: 'Seco', pack: 'bag', img: '/portafolio/e-bolsa.webp', h: 290, ing: bagIng(6), buy: { id: 'p6' } },
      { name: 'Paté esterilizados', tag: 'Húmedo · Lata', pack: 'can', img: '/portafolio/e-pate.webp', h: 140, ing: ING.pate, buy: { id: 'p7', variant: 'esterilizados', option: 'lata' } },
    ],
    benefits: [
      { icon: 'icono-tipos-peso-optimo', bold: 'Peso', rest: 'óptimo' },
      { icon: 'icono-tipos-optima-vision', bold: 'Óptima', rest: 'visión' },
      { icon: 'icono-tipos-control-bolas-de-pelo', bold: 'Control', rest: 'de bolas de pelo' },
      { icon: 'icono-tipos-previene-calculos', bold: 'Previene', rest: 'cálculos urinarios' },
    ],
  },
];
export const IMG_SIZES = {
  '/portafolio/a-atun.webp': [399, 640],
  '/portafolio/a-carne.webp': [399, 640],
  '/portafolio/a-festival.webp': [399, 640],
  '/portafolio/a-pollo.webp': [399, 640],
  '/portafolio/e-bolsa.webp': [399, 640],
  '/portafolio/e-pate.webp': [318, 264],
  '/portafolio/g-bolsa.webp': [399, 640],
  '/portafolio/g-pate.webp': [223, 186],
  '/portafolio/g-pouch.webp': [432, 640],
  '/portafolio/g-trocitos-lata.webp': [367, 305],
  '/portafolio/h-filetitos-pouch.webp': [432, 640],
  '/portafolio/h-pate.webp': [457, 577],
  '/portafolio/h-trocitos-lata.webp': [367, 305],
  '/portafolio/h-trocitos-pouch.webp': [432, 640],
};
