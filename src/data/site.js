// Publicación: versión de muestra (no indexable). Pasar a false en el lanzamiento real.
export const IS_PREVIEW = true;
// URL pública del sitio (canonical y Open Graph). Provisoria hasta tener el dominio.
export const SITE_URL = 'https://ricocat-muestra.example.com';
// Archivos para compartir y favicon (en public/). Provisorios: reemplazar por los del cliente.
export const SHARE_IMAGE = '/og-image.jpg'; // 1200×630
export const FAVICON = '/favicon.svg'; // isotipo blanco sobre azul de marca
export const APPLE_TOUCH_ICON = '/apple-touch-icon.png'; // 180×180, a sangre (iOS redondea)

// Sección "Etapas de vida": oculta mientras el portafolio por etapa la reemplaza. true = vuelve a mostrarse.
export const SHOW_LIFE_STAGES = false;

export const adoptLink = { label: 'Adopta un gatito', href: '#adopta' };
export const buyLink = { label: 'Dónde comprar', href: '#productos' }; // "Elige tu Ricocat" (#tienda) ya no está

// 12 · Adopta un gatito: links del aliado de adopciones (pendientes del cliente, por ahora "#").
export const adoptPartner = { adoptUrl: '#', partnerUrl: '#' };

export const navLinks = [
  { label: 'Alimentos', href: '#alimentos' },
  { label: 'Etapas de vida', href: '#productos' }, // Etapas de vida oculta: lleva al portafolio por etapa
  { label: 'Productos', href: '#productos' },
];

// Navegación del footer (scroll suave a cada sección).
export const footerLinks = [
  { label: 'Alimentos', href: '#tipos' },
  { label: 'Etapas de vida', href: '#productos' }, // Etapas de vida oculta: lleva al portafolio por etapa
  { label: 'Productos', href: '#productos' },
  { label: 'Adopta', href: '#adopta' },
];

// Links legales: pendientes. Cuando lleguen, agrégalos aquí ({ label, href }) y aparecen en la barra final.
export const legalLinks = [];

// TODO: URLs pendientes del cliente.
export const socialLinks = [
  { label: 'Facebook', icon: 'red-facebook', href: 'https://www.facebook.com/RICOCATPERU/' },
  { label: 'TikTok', icon: 'red-tiktok', href: 'https://www.tiktok.com/@ricocatperu' },
  { label: 'Instagram', icon: 'red-instagram', href: 'https://www.instagram.com/ricocatoficial/' },
  { label: 'YouTube', icon: 'red-youtube', href: 'https://www.youtube.com/@ricocatperu6879' },
];

export const benefits = [
  { icon: 'icono-previene-calculos-urinarios', lines: ['Previene cálculos', 'urinarios'] },
  { icon: 'icono-corazon-sano', lines: ['Corazón', 'sano y fuerte'] },
  { icon: 'icono-control-bolas-de-pelo', lines: ['Control de bolas', 'de pelo'] },
];

// Milisegundos por beneficio en el carrusel mobile.
export const benefitsInterval = 3000;
