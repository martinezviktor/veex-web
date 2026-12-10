// veexapp.com — interacción de la portada (1 dic 2026). Sin librerías.
(function () {
  // Auditoría 11 dic (R5-05): GitHub Pages no deja mandar X-Frame-Options. Si otra página mete esta dentro de un
  // marco (para engañar con la lista de espera o el formulario de contacto), no se muestra y se abre sola afuera.
  if (window.top !== window.self) {
    document.documentElement.style.display = 'none'
    try { window.top.location = window.location.href } catch (e) { /* el otro sitio no deja: queda en blanco */ }
    return
  }
  var SUPA = 'https://btnrudwrkaaawvimpcqm.supabase.co/rest/v1/'
  var LLAVE = 'sb_publishable__uzP0kRmHqjKtB4Pj9F59g_wF1PcLzt'   // llave pública (la misma que usa la app)

  document.querySelectorAll('.anio').forEach(function (e) { e.textContent = new Date().getFullYear() })

  // ---------- menú del celular ----------
  var boton = document.querySelector('.nav-menu'), menu = document.getElementById('menu')
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto')
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false')
    })
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('abierto') }) })
  }

  // ---------- menú: marca la sección que se ve ----------
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'))
  if (enlaces.length && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return
        enlaces.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('href') === '#' + en.target.id) })
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    enlaces.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) obs.observe(s) })
  }

  // ---------- aparecer al bajar ----------
  var revela = document.querySelectorAll('.revela')
  if ('IntersectionObserver' in window) {
    var obsR = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visto'); obsR.unobserve(en.target) } })
    }, { threshold: 0.12 })
    revela.forEach(function (e, i) { e.style.transitionDelay = ((i % 4) * 70) + 'ms'; obsR.observe(e) })
  } else revela.forEach(function (e) { e.classList.add('visto') })

  // ---------- cinta de categorías (se repite para que corra sin cortes) ----------
  var cinta = document.getElementById('cinta')
  if (cinta) {
    // Solo servicios y extras, en desorden (Vic, 1 dic)
    var items = [['shield', 'Protected payments'], ['globe', 'International trades'], ['chest', 'Your Vault'], ['truck', 'Shipping labels'],
      ['check', 'Verified sellers'], ['target', 'Wishlist alerts'], ['trade', 'Trades'], ['chart', 'Seller stats'], ['chat', 'Chat & groups'],
      ['bolt', 'Drops & preorders'], ['gallery', 'Gallery'], ['fire', 'Bumps'], ['medalPlus', 'Medals'], ['market', 'Pro stores']]
    var html = items.map(function (x) { return '<div class="cinta-item"><img src="img/px-' + x[0] + '.svg" alt="">' + x[1] + '</div>' }).join('')
    cinta.innerHTML = html + html
  }

  // ---------- How it works: pestañas ----------
  var fotos = { buy: ['img/cap-compra.jpg?v=3', 'VEEX app: checkout with shipping options'], sell: ['img/cap-tienda.jpg?v=3', 'VEEX app: a seller store'], trade: ['img/cap-entrada.jpg?v=3', 'VEEX app: trades worldwide'] }
  var pest = document.querySelectorAll('.pestanas button'), img = document.getElementById('como-img')
  pest.forEach(function (b) {
    b.addEventListener('click', function () {
      var p = b.getAttribute('data-panel')
      pest.forEach(function (o) { o.classList.toggle('is-on', o === b); o.setAttribute('aria-selected', o === b ? 'true' : 'false') })
      document.querySelectorAll('.panel').forEach(function (el) {
        var on = el.getAttribute('data-panel') === p
        el.hidden = !on
        if (on) { el.classList.remove('aparece'); void el.offsetWidth; el.classList.add('aparece') }
      })
      if (img && fotos[p]) { img.style.opacity = 0; setTimeout(function () { img.src = fotos[p][0]; img.alt = fotos[p][1]; img.style.opacity = 1 }, 180) }
    })
  })

  // ---------- planes: mensual / anual ----------
  document.querySelectorAll('.interruptor button').forEach(function (b) {
    b.addEventListener('click', function () {
      var anual = b.getAttribute('data-periodo') === 'yearly'
      document.querySelectorAll('.interruptor button').forEach(function (o) { o.classList.toggle('is-on', o === b) })
      document.querySelectorAll('.precio[data-anual]').forEach(function (p) {
        p.querySelector('.monto').textContent = p.getAttribute(anual ? 'data-anual' : 'data-mensual')
        p.querySelector('.unidad').textContent = anual ? '/ year' : '/ month'
      })
      document.querySelectorAll('.precio-nota[data-anual]').forEach(function (n) { n.textContent = n.getAttribute(anual ? 'data-anual' : 'data-mensual') })
    })
  })

  // ---------- carrusel de capturas (pasa solo cada 5 s; se detiene si la persona toca) ----------
  var diapos = document.querySelectorAll('.diapo'), botonesD = document.querySelectorAll('.carrusel-lista button'), barra = document.getElementById('barra')
  if (diapos.length) {
    var actual = 0, tiempo = null, quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    var ir = function (n) {
      actual = (n + diapos.length) % diapos.length
      diapos.forEach(function (d, i) { d.classList.toggle('is-on', i === actual) })
      botonesD.forEach(function (b, i) { b.classList.toggle('is-on', i === actual) })
      if (barra) { barra.style.transition = 'none'; barra.style.width = '0'; void barra.offsetWidth; if (tiempo) { barra.style.transition = 'width 5s linear'; barra.style.width = '100%' } }
    }
    var parar = function () { clearInterval(tiempo); tiempo = null; if (barra) { barra.style.transition = 'none'; barra.style.width = '0' } }
    botonesD.forEach(function (b) { b.addEventListener('click', function () { parar(); ir(Number(b.getAttribute('data-diapo'))) }) })
    document.querySelectorAll('.diapo-flechas button').forEach(function (b) { b.addEventListener('click', function () { parar(); ir(actual + Number(b.getAttribute('data-paso'))) }) })
    if (!quieto) { tiempo = setInterval(function () { ir(actual + 1) }, 5000); ir(0) }
  }

  // ---------- guardar en Supabase (solo insertar; la tabla no se puede leer desde aquí) ----------
  function guardar(tabla, datos) {
    return fetch(SUPA + tabla, {
      method: 'POST',
      headers: { apikey: LLAVE, Authorization: 'Bearer ' + LLAVE, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(datos)
    }).then(function (r) {
      if (r.ok || r.status === 409) return true
      return r.json().catch(function () { return {} }).then(function (j) { if (j && j.code === '23505') return true; throw new Error('save') })
    })
  }
  var correoOk = function (c) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c) }

  // ---------- lista de espera ----------
  var fE = document.getElementById('form-espera'), mE = document.getElementById('msg-espera')
  if (fE) {
    fE.addEventListener('submit', function (e) {
      e.preventDefault()
      var correo = fE.email.value.trim().toLowerCase(), btn = fE.querySelector('button')
      mE.className = 'form-msg'
      if (fE.sitio.value) { mE.textContent = 'You are on the list.'; return }
      if (!correoOk(correo)) { mE.className = 'form-msg error'; mE.textContent = 'Please enter a valid email.'; return }
      btn.disabled = true; btn.textContent = 'Saving...'
      guardar('ListaEspera', { email: correo, origen: 'web' })
        .then(function () { fE.reset(); mE.textContent = 'You are on the list. We will email you on launch day.' })
        .catch(function () { mE.className = 'form-msg error'; mE.textContent = 'Something went wrong. Try again or write to support@veexapp.com.' })
        .then(function () { btn.disabled = false; btn.textContent = 'Notify me' })
    })
  }

  // ---------- contacto ----------
  var fC = document.getElementById('form-contacto'), mC = document.getElementById('msg-contacto')
  if (fC) {
    fC.addEventListener('submit', function (e) {
      e.preventDefault()
      var d = { nombre: fC.nombre.value.trim(), email: fC.email.value.trim().toLowerCase(), tema: fC.tema.value, mensaje: fC.mensaje.value.trim() }
      var btn = fC.querySelector('button[type=submit]')
      mC.className = 'form-msg'
      if (fC.sitio.value) { mC.textContent = 'Thanks! Your message was sent.'; return }
      if (!d.nombre || !correoOk(d.email) || d.mensaje.length < 10) { mC.className = 'form-msg error'; mC.textContent = 'Please add your name, a valid email and a message (at least 10 characters).'; return }
      btn.disabled = true; btn.textContent = 'Sending...'
      guardar('MensajesContacto', d)
        .then(function () { fC.reset(); mC.textContent = 'Thanks! Your message was sent. We usually reply within 2 business days.' })
        .catch(function () { mC.className = 'form-msg error'; mC.textContent = 'Something went wrong. Please email support@veexapp.com.' })
        .then(function () { btn.disabled = false; btn.textContent = 'Send message' })
    })
  }
})()
