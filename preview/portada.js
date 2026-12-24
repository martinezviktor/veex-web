const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lim = v => Math.min(1, Math.max(0, v));
const suave = t => t * t * (3 - 2 * t);                       // entra y sale despacio
const io = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const $ = id => document.getElementById(id);

// títulos: cada palabra en su cajita para que suba
document.querySelectorAll('.titulo').forEach(h => {
  const p = h.querySelector('.p'); if (p) p.remove();
  const palabras = h.textContent.trim().split(/\s+/);
  h.innerHTML = palabras.map((w, i) => `<span class="pal"><span style="transition-delay:${i * .07}s">${w}${i === palabras.length - 1 ? '<span class="p"></span>' : ''}</span></span>`).join(' ');
});
const verTitulos = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('ve'); }), { threshold: .4 });
document.querySelectorAll('.titulo').forEach(h => verTitulos.observe(h));

// color de fondo: cambia según la sección que está en el medio de la pantalla
const secciones = [...document.querySelectorAll('[data-tema]:not(body)')];
// el fondo se mezcla de un color al otro según lo que bajas (pegado a la pantalla)
const RGB = { negro: [10, 10, 10], morado: [124, 58, 237] };
let topes = [];
function pintar(){
  const zona = innerHeight * .7, medio = y + innerHeight * .5;
  let c = RGB[secciones[0].dataset.tema], tema = secciones[0].dataset.tema;
  for (let i = 1; i < secciones.length; i++) {
    const t = io(lim((medio - (topes[i] - zona / 2)) / zona));
    if (t <= 0) break;
    const a = c, b = RGB[secciones[i].dataset.tema];
    c = a.map((v, k) => v + (b[k] - v) * t);
    if (t > .5) tema = secciones[i].dataset.tema;
  }
  document.body.style.backgroundColor = `rgb(${c.map(Math.round).join(',')})`;
  if (document.body.dataset.tema !== tema) document.body.dataset.tema = tema;
}

// portada: la tarjeta se arma
const hero = $('hero');
hero.querySelectorAll('.anim').forEach((p, i) => p.style.transitionDelay = (.2 + i * .08) + 's');
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(() => hero.classList.add('armada')));
setTimeout(() => hero.classList.add('armada'), 2000);
const inp = $('nombre'), nt = $('nomTj');
const inp2 = $('nombre2');
const ponerNombre = (v, otro) => { otro.value = v; nt.textContent = v.replace(/[^a-z0-9_.]/gi, '') || 'yourname'; };
inp.addEventListener('input', () => ponerNombre(inp.value, inp2));
inp2.addEventListener('input', () => ponerNombre(inp2.value, inp));

// ----- movimiento suave: todo sigue a un "scroll suavizado" -----
let yObj = scrollY, y = scrollY, mx = 0, my = 0, mxObj = 0, myObj = 0;
addEventListener('scroll', () => { yObj = scrollY; arrancar(); }, { passive: true });
addEventListener('mousemove', e => { mxObj = e.clientX / innerWidth - .5; myObj = e.clientY / innerHeight - .5; arrancar(); });
addEventListener('resize', () => { medir(); arrancar(); });
let medidas = {}, hRollo = 72, hQuien = 28, ladoW = 230;
const movil = () => innerWidth <= 760;
function medir(){
  panel.style.zoom = '';
  if (movil()) { const libre = innerHeight - panel.offsetTop - 24; panel.style.zoom = Math.max(.4, Math.min((innerWidth - 2 * 16 - 10) / 540, libre / 470)).toFixed(3); }
  hRollo = rollo.firstElementChild.offsetHeight || 72; hQuien = quien.firstElementChild.offsetHeight || 28;
  ladoW = cambio.querySelector('.lado').offsetWidth || 230;
  topes = secciones.map(s => s.getBoundingClientRect().top + scrollY); ['venta','prot','cambio','cats','hero'].forEach(id => { const el = $(id); const r = el.getBoundingClientRect(); medidas[id] = { top: r.top + scrollY, h: el.offsetHeight }; });
}
const progFija = id => { const m = medidas[id]; return lim((y - m.top) / (m.h - innerHeight)); };

// vender
const pasos = [...document.querySelectorAll('.paso')], carril = $('carril'), precio = $('precio'), pago = $('pago'), etiq = $('etiq'), panel = $('panel');
let pasoAct = -1;
function vender(){
  const p = progFija('venta'), seg = p * 3, k = Math.min(2, Math.floor(seg)), fr = seg - k;
  // se queda en cada vista y luego pasa a la siguiente
  const f = k + (k < 2 ? io(lim((fr - .62) / .38)) : 0);
  carril.style.transform = `translateY(${-f * 470}px)`;
  const i = Math.min(2, Math.round(f));
  if (i !== pasoAct) { pasoAct = i; pasos.forEach((x, n) => x.classList.toggle('on', n === i)); }
  precio.textContent = '$120'.slice(0, Math.max(1, Math.round(lim(seg / .45) * 4)));
  const s = io(lim((seg - 1.05) / .4));
  etiq.style.transform = `translateY(${(1 - s) * 140}px) rotate(${-2 * s + (1 - s) * 8}deg)`;
  const g = io(lim((seg - 2.05) / .5));
  pago.textContent = '$' + (104.22 * g).toFixed(2);
  panel.style.transform = `rotate(${(f - 1) * -1.2}deg)`;
}

// pago protegido: número gigante, la frase de abajo va pasando
const rollo = $('rollo'), quien = $('quien'), grande = $('grande'), candado = $('candado'), escudo = $('escudo'), chulo = $('chulo');
const barras = [...document.querySelectorAll('#barras5 div')];
function proteger(){
  const p = progFija('prot'), seg = p * 5, k = Math.min(4, Math.floor(seg)), fr = seg - k;
  const f = k + (k < 4 ? io(lim((fr - .6) / .4)) : 0);           // se queda y luego pasa
  rollo.style.transform = `translateY(${-f * hRollo}px)`;
  rollo.querySelectorAll('span').forEach((sp, n) => { sp.style.opacity = lim(1 - Math.abs(n - f) * 1.6); });
  barras.forEach((b, n) => { const v = lim(f - n + 1); b.querySelector('i').style.setProperty('--f', v.toFixed(3)); b.classList.toggle('on', v > .5); });
  const fin = lim(f - 3);                                          // del 4.º al 5.º estado
  quien.style.transform = `translateY(${-fin * hQuien}px)`;
  escudo.style.opacity = 1 - fin; escudo.style.transform = `scale(${1 - fin * .4}) rotate(${fin * -40}deg)`;
  chulo.style.opacity = fin; chulo.style.transform = `scale(${.6 + fin * .4}) rotate(${(1 - fin) * 40}deg)`;
  const entra = lim(p / .12);
  grande.style.transform = `scale(${.85 + io(entra) * .15})`;
  candado.style.transform = `rotate(${Math.sin(f * Math.PI) * 6}deg) translateY(${-Math.abs(Math.sin(f * Math.PI)) * 10}px)`;
}

// trade
const cambio = $('cambio'), vx = $('vx'), vy = $('vy'), ok = $('ok'), flecha = $('flecha');
function cruzar(){
  const m = medidas.cambio, top = m.top - y, t = io(lim((innerHeight * .85 - top) / (innerHeight * .55)));
  const d = cambio.offsetWidth - ladoW, arco = Math.sin(t * Math.PI) * (movil() ? 70 : 120);
  vx.style.transform = `translate(${t * d}px,${-arco}px) rotate(${t * 360}deg)`;
  vy.style.transform = `translate(${-t * d}px,${arco}px) rotate(${-t * 360}deg)`;
  flecha.style.transform = `rotate(${t * 180}deg) scale(${1 + Math.sin(t * Math.PI) * .4})`;
  ok.style.opacity = lim((t - .85) / .15);
}

// categorías: columnas a distinta velocidad
const stickers = [...document.querySelectorAll('.sticker')];
stickers.forEach((s, i) => { s.style.transitionDelay = (i * .05) + 's'; });
function flotar(){
  const m = medidas.cats, c = (y + innerHeight / 2 - (m.top + m.h / 2)) / innerHeight;
  const nc = movil() ? 3 : 6, fz = movil() ? .5 : 1;
  stickers.forEach((s, i) => { const col = i % nc; s.style.translate = `0 ${c * (col % 2 ? -60 : 40) * (1 + col * .15) * fz}px`; s.style.rotate = `${((i * 37) % 9 - 4) + c * (col - (nc - 1) / 2) * 3 * fz}deg`; });
}

// portada: la tarjeta sigue al mouse y se va al bajar
const mesa = $('mesa');
function portada(){
  const h = lim(y / innerHeight);
  const baja = movil() ? 40 : 180;
  mesa.style.transform = `translate(${mx * 24}px,${my * 18 + h * baja}px) rotate(${mx * 4 + h * 10}deg) scale(${1 - h * .15})`;
}

const visto = (id, cls) => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $(id).classList.add(cls); }), { threshold: .25 }).observe($(id));
visto('cats', 'vista-ya'); visto('planes', 'vista-ya');

// tarjetitas que cuelgan: se balancean con el scroll y con el mouse
const colg = [...document.querySelectorAll('.cuelga')];
const giro = [-3, 2, -1.5, 3, -2];                             // cómo cuelga cada una en reposo
const pend = colg.map(() => ({ a: 0, v: 0 }));
colg.forEach((el, i) => {
  el.addEventListener('mouseenter', () => { pend[i].v += (i % 2 ? -1 : 1) * 1.6; arrancar(); });
  el.addEventListener('click', () => { pend[i].v += 3; arrancar(); });
});
const destinos = ['venta', 'prot', 'trade', 'planes', 'final'];
function colgar(){
  const vel = yObj - y;                                         // qué tan rápido estás bajando
  pend.forEach((p, i) => {
    p.v += -p.a * .05 - p.v * .09 + lim2(vel * .0035 * (1 + i * .15), .35);
    p.a = lim2(p.a + p.v, 14);
    colg[i].style.transform = `rotate(${giro[i] + p.a}deg)`;
  });
  const medio = innerHeight * .5;
  const act = destinos.findIndex(id => { const r = $(id).getBoundingClientRect(); return r.top < medio && r.bottom > medio; });
  colg.forEach((el, i) => el.classList.toggle('on', i === act));
}
const lim2 = (v, m) => Math.max(-m, Math.min(m, v));
const quieto2 = () => pend.every(p => Math.abs(p.a) < .02 && Math.abs(p.v) < .02);

let andando = false;
function arrancar(){ if (!andando) { andando = true; requestAnimationFrame(paso); } }
function paso(){
  const k = quieto ? 1 : .09;
  y += (yObj - y) * k; mx += (mxObj - mx) * k; my += (myObj - my) * k;
  if (Math.abs(yObj - y) < .3) y = yObj;
  pintar(); vender(); proteger(); cruzar(); flotar(); portada(); colgar();
  if (y !== yObj || Math.abs(mxObj - mx) > .001 || Math.abs(myObj - my) > .001 || !quieto2()) requestAnimationFrame(paso); else andando = false;
}
medir(); arrancar();
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { medir(); arrancar(); });
