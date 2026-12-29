// Enlace corto de las tiendas (Vic, 29 dic 2026): veexapp.com/@usuario abre su tienda en la app.
// GitHub Pages manda a 404.html todo lo que no existe; si la dirección es un @usuario, se pasa a app.veexapp.com.
// Solo letras, números, punto, guion y _: no se puede usar para mandar a la gente a otra página.
(function () {
  var m = window.location.pathname.match(/^\/@([A-Za-z0-9_.-]{1,40})\/?$/)
  if (!m) return
  document.documentElement.style.visibility = 'hidden'
  window.location.replace('https://app.veexapp.com/?shop=' + encodeURIComponent(m[1]))
})()
