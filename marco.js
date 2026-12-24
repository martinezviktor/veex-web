// veexapp.com: si otro sitio mete esta página dentro de un marco, no se muestra (S5-03, 23 dic 2026).
// GitHub Pages no deja mandar X-Frame-Options y en <meta> no funciona. index, about y contact ya lo hacen en site.js.
if (window.top !== window.self) {
  document.documentElement.style.display = 'none'
  try { window.top.location = window.location.href } catch (e) { /* el otro sitio no deja: queda en blanco */ }
}
