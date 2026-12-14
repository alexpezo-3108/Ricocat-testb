import { STORES } from './stores.js';

/*
 * Productos del carril "Productos" + sus links de compra. ÚNICO lugar para editarlos.
 * links: { idDeTienda: 'url directa al producto en esa tienda' }.
 *  - Por defecto todas las tiendas en '#' (pendiente). Para cargar links: links: { ...PENDING, 'plaza-vea': 'https://…', tottus: 'https://…' }
 *  - Si una tienda NO vende ese producto, ponla en null: links: { ...PENDING, wong: null } (no aparecerá).
 *  - Si un producto queda sin tiendas (links: {}), "Comprar" abre el modal general.
 * Ids de tienda: ver src/data/stores.js
 */
/* Links directos por producto (fuente: ricocat-links-v3.json). S = seco, H = húmedo. Solo tiendas con link: las demás no aparecen. */
export const LINKS = {
  'S1': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-adultos-atun-sardina-y-trucha-bolsa-1kg/p',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/113366080/ricocat-alimento-de-atun-sardina-y-trucha-para-gatos-de-1-a-mas-anos-40450991/113366081',
    metro: 'https://www.metro.pe/ricocat-adulto-atun-sardina-trucha-1kg/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-adultos-atun-sardina-y-trucha-bolsa-1kg/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-seco/ricocat-adultos-atun-sardina-y-trucha-alimento-seco-gato/AG000144_m.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-adulto-atun-sardina-y-trucha/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-atun-sardina-y-trucha-15-kg-20200322/p'
  },
  'S2': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-adultos-festival-de-sabores-bolsa-1kg/p',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/113366919/ricocat-festival-de-sabores-1kg/113366920',
    metro: 'https://www.metro.pe/ricocat-alimento-para-gatos-adultos-festival-de-sabores-bolsa-1-kg/p',
    wong: 'https://www.wong.pe/ricocat-alimento-para-gatos-adultos-festival-de-sabores-bolsa-1-kg-2/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-seco/ricocat-adultos-festival-de-sabores-alimento-seco-gato/AG000149_m.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-adulto-festival-de-sabores/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-festival-de-sabores-9-kg-20200325/p'
  },
  'S3': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-adultos-esterilizados-bolsa-1kg/p',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/113369340/ricocat-esterilizados-05kg/113369341',
    metro: 'https://www.metro.pe/ricocat-alimento-para-gatos-adultos-esterilizados-bolsa-1-kg/p',
    wong: 'https://www.wong.pe/ricocat-alimento-para-gatos-adultos-esterilizados-bolsa-1-kg-2/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-adultos-esterilizados-bolsa-1kg-42409/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-seco/ricocat-adultos-esterilizados-alimento-seco-gato/AG000152_m.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-adulto-esterilizado/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-esterilizado-9-kg-20200324/p'
  },
  'S4': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-adultos-sabor-pollo-sardina-y-salmon-bolsa-1kg/p',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/113371086/ricocat-croquetas-sabor-pollo-sardina-y-salmon-para-gato-adulto-41876540/113371087',
    metro: 'https://www.metro.pe/ricocat-alimento-para-gatos-adultos-pollo-sardina-y-salmon-bolsa-1-kg/p',
    wong: 'https://www.wong.pe/ricocat-alimento-para-gatos-adultos-pollo-sardina-y-salmon-bolsa-9-kg-2/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-adultos-sabor-pollo-sardina-y-salmon-bolsa-1kg-42437/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-seco/ricocat-adultos-pollo-sardina-y-salmon-1-kg/AG000141.html',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pollo-sardina-y-salmon-9-kg-20200327/p'
  },
  'S5': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-carne-salmon-y-leche-bolsa-1kg/p',
    tottus: 'https://www.tottus.com.pe/tottus-pe/articulo/115845378/RICOCAT%20CARNE%20SALMON%20Y%20LECHE%20X%201KG/115845379',
    metro: 'https://www.metro.pe/ricocat-alimento-para-gatos-adultos-carne-salmon-y-leche-bolsa-1-kg/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-adultos-carne-salmon-y-leche-bolsa-1kg-42410/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-seco/ricocat-adultos-carne-salmon-y-leche-alimento-seco-gato/AG000146_m.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-adulto-carne-salmon-y-leche/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-carne-salmon-y-leche-9-kg-20200323/p'
  },
  'S6': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-gatitos-carne-pescado-y-leche-bolsa-1kg/p',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/113379113/comida-para-gatitos-ricocat-sabor-carne-pescado-y-leche-1-kg/113379114',
    metro: 'https://www.metro.pe/ricocat-gatito-carne-pescado-y-leche-3kg/p',
    wong: 'https://www.wong.pe/alimento-para-gatitos-ricocat-carne-pescado-y-leche-3kg/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-gatitos-carne-pescado-y-leche-bolsa-1kg/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-seco/ricocat-gatitos-carne-pescado-y-leche-alimento-seco-gato/AG000155_m.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-gatitos-carne-pescado-y-leche/',
    gopet: 'https://www.gopet.pe/ricocat-gatitos-15-kg-20200330/p'
  },
  'H1': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-gatitos-pollo-y-carne-lata-180g/p',
    tottus: 'https://www.tottus.com.pe/tottus-pe/articulo/126571947/Ricocat-Pate-Sabor-Pollo-Carne-Gatitos-Lata-180-g',
    promart: 'https://www.promart.pe/alimento-humedo-para-gato-ricocat-gatito-sabor-pollo-y-carne-lata-180g-1001359232/p'
  },
  'H2': {
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-gatitos-trocitos-sabor-carne-190gr/',
    metro: 'https://www.metro.pe/trocitos-en-salsa-ricocat-sabor-carne-190g-1002214/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-cachorro-todas-las-razas-carne-lata-190g/p',
    gopet: 'https://www.gopet.pe/ricocat-carne-gatitos-trocitos-160-gr-20200342/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-trocitos-en-salsa-carne-para-gatitos/'
  },
  'H3': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-trocitos-carne-gatitos-pocuh-85-g/p',
    wong: 'https://www.wong.pe/pouc-ricocat-troz-sals-carne-gatti-x-85gr/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-cachorro-trocitos-salsa-en-carne-pouch-85-g/AG000264.html',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-trocitos-en-salsa-de-carne-para-gatitos/'
  },
  'H4': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-adultos-pate-higado-y-pollo-lata-330g/p',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/113368729/ricocat-higado-y-pollo-latax1164-oz/113368730',
    metro: 'https://www.metro.pe/ricocat-pate-para-gatos-adultos-higado-y-pollo-lata-330-gr/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-adultos-pate-higado-y-pollo-lata-330g/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-adulto-pate-higado-pollo-alimento-humedo-gato/AG000256_m.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-pate-higado-y-pollo-330gr/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pate-higado-y-pollo-lata-330-gr-20170333/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-pate-higado-y-pollo-alimento-para-gatos/'
  },
  'H5': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-adultos-pate-pavo-e-higado-lata-330g/p',
    tottus: 'https://www.tottus.com.pe/tottus-pe/articulo/113368870/pate-para-gatos-adultos-ricocat-sabor-higado-y-pavo-330-g/113368871',
    wong: 'https://www.wong.pe/ricocat-pate-para-gatos-adultos-pavo-e-higado-lata-330-gr-2-2/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-adultos-pate-pavo-e-higado-lata-330g/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-adulto-pate-pavo-higado-330-g/AG000257.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-pate-pavo-e-higado-330gr/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pate-pavo-e-higado-lata-330-gr-20170334/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-pate-higado-y-pavo-alimento-para-gatos/'
  },
  'H6': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-adultos-pate-sardina-y-pollo-lata-330g/p',
    metro: 'https://www.metro.pe/ricocat-pate-para-gatos-adultos-sardina-y-pollo-lata-330-gr/p',
    wong: 'https://www.wong.pe/ricocat-pate-para-gatos-adultos-sardina-y-pollo-lata-330-gr-2-2/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-adultos-pate-sardina-y-pollo-lata-330g/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-adulto-pate-sardina-pollo-330-g/AG000259.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-pate-sardina-y-pollo-330gr/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pate-sardina-y-pollo-lata-330-gr-20170332/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-pate-sardina-y-pollo-alimento-para-gatos/',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/116167881/ricocat-premium-pescado-y-pollo-x-1164oz/116167883'
  },
  'H7': {
    promart: 'https://www.promart.pe/pate-para-gato-adulto-ricocat-atun-y-pescado-180gr-1001132008/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-atun-y-pescado-adulto-pate-lta-5.64-oz-159-g/AG000514.html',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pate-atun-y-pescado-160-gr-20200338/p',
    makro: 'https://www.makro.plazavea.com.pe/alimento-humedo-para-gato-ricocat-adulto-sabor-atun-y-pescado-lata-180g/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-pate-atun-y-pescado-alimento-para-gatos/',
    'mascota-veloz': 'https://mascotaveloz.pe/ricocat-atun-y-pescado-adulto-pate/',
    pikotin: 'https://pikotin.pe/ricocat-lata-adulto-pate-atun-y-pescado-160gr-alimento-humedo-gato/',
    'casa-mascotas': 'https://www.casamascotas.pe/shop/ricocat-lata-pate-atun-y-pescado-160-g-12233',
    petlover: 'https://petlover.pe/products/ricocat-adulto-pate-sabor-atun-y-pescado-lata-x-5-64-oz-160g',
    'vamos-pet-shop': 'https://vamospetshop.pe/gatos/ricocat-pate-de-atun-y-pescado-160gr-pid-51'
  },
  'H8': {
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-salmon-adulto-pate-lta-5.64-oz-159-g/AG000513.html',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-pate-salmon-alimento-para-gatos-adultos/',
    'choco-pet': 'https://choco.pet/producto/ricocat-salmon-adulto-pate-lta-5-64-oznuevo/',
    'vamos-pet-shop': 'https://vamospetshop.pe/gatos/ricocat-pate-de-salmon-160gr-pid-50',
    'real-plaza': 'https://www.realplaza.com/ricocat-pate-salmon-adultos-lta-160-gr-124111/p',
    convet: 'https://tottus-jockey.convet.com.pe/producto/ricocat-adult-pate-salmon-lta-x-5-64-oz/'
  },
  'H9': {
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-adulto-filetitos-de-atun-en-salsa-190gr/',
    vega: 'https://www.vega.pe/comida-para-gatos-ricocat-adulto-todas-las-razas-sabor-a-atun-lata-190gr-650034/p',
    oechsle: 'https://www.oechsle.pe/comida-para-perros-ricocat-adulto-todas-las-razas-atun-lata-190g-1000684589/p'
  },
  'H10': {
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-pavo-adulto%C2%A0filetitos-en-salsa-lta-x-5.64-oz-159-g/AG000515.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-adulto-filetitos-de-pavo-en-salsa-160gr/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pavo-filetitos-en-salsa-5-64-oz/p'
  },
  'H11': {
    falabella: 'https://www.falabella.com.pe/falabella-pe/product/125855709/ricocat-troc-en-salsa-pescado-adulto-190gr/125855711',
    metro: 'https://www.metro.pe/ricocat-trocitos-en-salsa-para-gatos-adultos-sabor-pescado-lata-160-gr/p',
    gopet: 'https://www.gopet.pe/ricocat-pescado-adulto-trocitos-160-gr-20200343/p',
    oechsle: 'https://www.oechsle.pe/comida-humeda-para-gatos-ricocat-trocitos-en-salsa-lata-adultos-sabor-pescado-160-gr-1000557848/p'
  },
  'H12': {
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/125855710/ricocat-troc-en-salsa-sb-pollo-adulto-190gr/125855713',
    metro: 'https://www.metro.pe/trocitos-en-salsa-ricocat-adultos-sabor-pollo-190g-1002216/p',
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-adulto-trocitos-sabor-pollo-190gr/',
    gopet: 'https://www.gopet.pe/ricocat-pollo-adulto-trocitos-160-gr-20200344/p'
  },
  'H13': {
    naricitas: 'https://naricitas.pet/producto/ricocat-pouch-adulto-filetitos-en-salsa-atun-85gr/',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/128489075/ricocat-filetitos-sabor-atun-adulto-pouch-85-g/128489076',
    garuka: 'https://garuka.pe/p/ricocat-filetitos-sabor-atun-adultos-85-g/',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-filetitos-en-salsa-de-atun-gatos-adultos/',
    rappi: 'https://www.rappi.com.pe/p/ricocat-ricocat-filetitos-atun-pouc-1012587'
  },
  'H14': {
    tottus: 'https://www.tottus.com.pe/tottus-pe/articulo/128489059/Ricocat-Filetitos-Sabor-Pavo-Adulto-Pouch-85-g/128489060',
    naricitas: 'https://naricitas.pet/producto/ricocat-pouch-adulto-filetitos-en-salsa-pavo-85gr/',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-filetitos-en-salsa-de-pavo-gatos-adultos/'
  },
  'H15': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-trocitos-marinos-adultos-pouch-85-g/p',
    metro: 'https://www.metro.pe/pouc-ricocat-troz-salsa-sabores-marinos-adult-x-85gr/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-trocitos-marinos-adultos-pouch-85-g-42454/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-adulto-trocitos-marino-en-salsa-pouch-85-g/AG000262.html',
    naricitas: 'https://naricitas.pet/producto/ricocat-pouch-adulto-trocitos-salsa-marinos-85gr/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-marinos-trocitos-pouch-85-gr-20200358/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-trocitos-en-salsa-de-sabores-marinos/'
  },
  'H16': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-trocitos-pollo-adultos-pouch-85-g/p',
    metro: 'https://www.metro.pe/pouc-ricocat-troz-sals-pollo-adult-x-85gr/p',
    wong: 'https://www.wong.pe/pouc-ricocat-troz-sals-pollo-adult-x-85gr/p',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-trocitos-pollo-adultos-pouch-85-g-42436/p',
    superpet: 'https://www.superpet.pe/gato/alimentos-y-snacks/alimento-humedo/ricocat-adulto-trocitos-salsa-pollo-pouch-85-g/AG000263.html',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pollo-trocitos-pouch-85-gr-20200357/p'
  },
  'H17': {
    'plaza-vea': 'https://www.plazavea.com.pe/comida-para-gatos-ricocat-trocitos-salmon-adultos-pouch-85-g/p',
    tottus: 'https://tottus.falabella.com.pe/tottus-pe/product/113369042/ricocat-trocitos-en-salsa-con-salmon-para-gatos-adultos-todas-las-razas-41575413/113369043',
    vivanda: 'https://www.vivanda.com.pe/comida-para-gatos-ricocat-trocitos-salmon-adultos-pouch-85-g-42451/p',
    gopet: 'https://www.gopet.pe/ricocat-adulto-salmon-trocitos-pouch-85-gr-20200359/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-trocitos-en-salsa-de-salmon-gatos-adultos/'
  },
  'H18': {
    metro: 'https://www.metro.pe/ricocat-ricocat-trocitos-pescado-pouch-85g-1006848/p',
    naricitas: 'https://naricitas.pet/producto/ricocat-pouch-adulto-trocitos-en-salsa-pescado-85gr/',
    rappi: 'https://www.rappi.com.pe/p/ricocat-pouch-trocitos-en-salsa-sab-1204928'
  },
  'H19': {
    tottus: 'https://www.tottus.com.pe/tottus-pe/articulo/128642213/pate-esterilizado-ricocat-adulto-lata-180-g/128642214',
    metro: 'https://www.metro.pe/pate-ricocat-esterilizados-adulto-lata-180g-1012267/p',
    naricitas: 'https://naricitas.pet/producto/ricocat-lata-adulto-pate-esterilizado-180gr/',
    gopet: 'https://www.gopet.pe/ricocat-adulto-pate-esterilizado-180-gr/p',
    mascotify: 'https://mascotify.pe/gatos/alimento-gatos/alimento-humedo-gatos/ricocat-pate-adultos-esterilizados-alimento-humedo-para-gatos/'
  }
};

const PENDING = Object.fromEntries(STORES.map((s) => [s.id, '#'])); // pendiente del cliente: todas en '#'

// Modal general ("Dónde comprar" sin producto)
export const GENERAL_WTB = { id: 'general', general: true, name: 'Encuentra Ricocat en tu tienda favorita', tagLabel: 'Ricocat', color: 'azul', img: '/productos/p3.webp', links: { ...PENDING } };

// UTM que se agregan a todo link saliente de tienda
export const UTM = { utm_source: 'ricocat-landing', utm_medium: 'referral', utm_campaign: 'donde-comprar' };

// below = comida de abajo (detrás del producto), top = comida de arriba (delante). Imágenes en public/productos/.
export const PORTFOLIO = [
  { id: 'p1', desc: 'Nutrición completa para su crecimiento.', links: LINKS.S6, name: 'Carne, pescado y leche', tag: 'Gatitos', color: 'rosa', kind: 'bag', img: '/productos/p1.webp', below: '/productos/p1-a.webp', top: '/productos/p1-b.webp' },
  { id: 'p2', desc: 'Previene cálculos urinarios y bolas de pelo.', links: LINKS.S1, name: 'Atún, sardina y trucha', tag: 'Adultos', color: 'azul', kind: 'bag', img: '/productos/p2.webp', below: '/productos/p2-a.webp', top: '/productos/p2-b.webp' },
  { id: 'p3', desc: 'Variedad de sabores en cada plato.', links: LINKS.S2, name: 'Festival de sabores', tag: 'Adultos', color: 'morado', kind: 'bag', img: '/productos/p3.webp', below: '/productos/p3-a.webp', top: '/productos/p3-b.webp' },
  { id: 'p4', desc: 'Corazón sano y pelaje brillante.', links: LINKS.S4, name: 'Pollo, sardina y salmón', tag: 'Adultos', color: 'naranja', kind: 'bag', img: '/productos/p4.webp', below: '/productos/p4-a.webp', top: '/productos/p4-b.webp' },
  { id: 'p5', desc: 'Proteínas de calidad y sabor irresistible.', links: LINKS.S5, name: 'Carne, salmón y leche', tag: 'Adultos', color: 'guinda', kind: 'bag', img: '/productos/p5.webp', below: '/productos/p5-a.webp', top: '/productos/p5-b.webp' },
  { id: 'p6', desc: 'Fibra y grasa en su justa medida para ayudar a mantener su peso ideal.', links: LINKS.S3, name: 'Receta para esterilizados', tag: 'Esterilizados', color: 'marron', kind: 'bag', img: '/productos/p6.webp', below: '/productos/p6-a.webp', top: '/productos/p6-b.webp' },
  { id: 'p7', desc: 'Textura suave que complementa su hidratación.', links: { ...PENDING }, name: 'Paté', tag: 'Adultos', color: 'naranja', kind: 'can', img: '/productos/p7.webp', below: null, top: '/productos/p7-b.webp' },
  { id: 'p8', desc: 'Cubitos de carne en jugosa salsa gravy.', links: { ...PENDING }, name: 'Trocitos en salsa', tag: 'Gatitos', color: 'naranja', kind: 'pouch', img: '/productos/p8.webp', below: null, top: '/productos/p8-b.webp' },
  { id: 'p9', desc: 'Cortes delgados en abundante salsa gravy.', links: { ...PENDING }, name: 'Filetitos en salsa', tag: 'Adultos', color: 'naranja', kind: 'pouch', img: '/productos/p9.webp', below: null, top: '/productos/p9-b.webp' },
];

/*
 * Sabores (y presentación) de los productos con varias versiones. "Comprar" primero pide elegir sabor
 * (y lata/pouch si hay ambas) y luego muestra las tiendas con el link de esa versión. Mismo formato de links.
 * stage = etiqueta de etapa en el popup. img = imagen de esa versión (public/productos/sabores/);
 * img: null = IMAGEN PENDIENTE → el popup usa la imagen general del producto hasta que se cargue.
 */
export const VARIANTS = {
  p7: [ // Paté
    { id: 'higado-pollo', name: 'Hígado y pollo', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 330 g', img: '/productos/sabores/pate-higado-pollo-330g.png', links: LINKS.H4 }] },
    { id: 'sardina-pollo', name: 'Sardina y pollo', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 330 g', img: '/productos/sabores/pate-sardina-pollo-330g.png', links: LINKS.H6 }] },
    { id: 'pavo-higado', name: 'Pavo e hígado', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 330 g', img: '/productos/sabores/pate-pavo-higado-330g.png', links: LINKS.H5 }] },
    { id: 'atun-pescado', name: 'Atún y pescado', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 180 g', img: '/productos/sabores/pate-atun-pescado-180g.png', links: LINKS.H7 }] },
    { id: 'salmon', name: 'Salmón', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 180 g', img: '/productos/sabores/pate-salmon-180g.png', links: LINKS.H8 }] },
    { id: 'pollo-carne-gatitos', name: 'Pollo y carne (gatitos)', stage: 'Gatitos', options: [{ id: 'lata', label: 'Lata 180 g', img: null, links: LINKS.H1 }] }, // IMAGEN PENDIENTE (usa la imagen general de Paté)
    { id: 'esterilizados', name: 'Esterilizados', stage: 'Esterilizados', options: [{ id: 'lata', label: 'Lata 180 g', img: '/productos/sabores/pate-esterilizados-180g.png', links: LINKS.H19 }] },
  ],
  p8: [ // Trocitos en salsa
    { id: 'carne-gatitos', name: 'Carne (gatitos)', stage: 'Gatitos', options: [{ id: 'lata', label: 'Lata 190 g', img: '/productos/sabores/trocitos-carne-lata-190g.png', links: LINKS.H2 }, { id: 'pouch', label: 'Pouch 85 g', img: '/productos/sabores/trocitos-carne-pouch-85g.png', links: LINKS.H3 }] },
    { id: 'pollo', name: 'Pollo', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 190 g', img: '/productos/sabores/trocitos-pollo-lata-190g.png', links: LINKS.H12 }, { id: 'pouch', label: 'Pouch 85 g', img: '/productos/sabores/trocitos-pollo-pouch-85g.png', links: LINKS.H16 }] },
    { id: 'pescado', name: 'Pescado', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 190 g', img: '/productos/sabores/trocitos-pescado-lata-190g.png', links: LINKS.H11 }, { id: 'pouch', label: 'Pouch 85 g', img: '/productos/sabores/trocitos-pescado-pouch-85g.png', links: LINKS.H18 }] },
    { id: 'marinos', name: 'Sabores marinos', stage: 'Adultos', options: [{ id: 'pouch', label: 'Pouch 85 g', img: '/productos/sabores/trocitos-marinos-pouch-85g.png', links: LINKS.H15 }] },
    { id: 'salmon', name: 'Salmón', stage: 'Adultos', options: [{ id: 'pouch', label: 'Pouch 85 g', img: '/productos/sabores/trocitos-salmon-pouch-85g.png', links: LINKS.H17 }] },
  ],
  p9: [ // Filetitos en salsa
    { id: 'atun', name: 'Atún', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 190 g', img: '/productos/sabores/filetitos-atun-lata-190g.png', links: LINKS.H9 }, { id: 'pouch', label: 'Pouch 85 g', img: '/productos/sabores/filetitos-atun-pouch-85g.png', links: LINKS.H13 }] },
    { id: 'pavo', name: 'Pavo', stage: 'Adultos', options: [{ id: 'lata', label: 'Lata 190 g', img: '/productos/sabores/filetitos-pavo-lata-190g.png', links: LINKS.H10 }, { id: 'pouch', label: 'Pouch 85 g', img: '/productos/sabores/filetitos-pavo-pouch-85g.png', links: LINKS.H14 }] },
  ],
};
