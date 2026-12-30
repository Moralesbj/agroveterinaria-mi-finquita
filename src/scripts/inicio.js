import { coincide, comoSuena } from '../lib/buscar.js';

/* ---------- Buscador y filtros ---------- */
const $ = (s) => document.querySelector(s);
const filtros = $('[data-filtros]');
const tarjetas = [...document.querySelectorAll('[data-producto]')].map((el) => ({
  el,
  indice: comoSuena(el.dataset.texto),
  marca: el.dataset.marca,
  categoria: el.dataset.categoria,
}));
const conteo = $('[data-conteo]');
const vacio = $('[data-vacio]');
const vacioWA = $('[data-vacio-wa]');
const limpiar = $('[data-limpiar]');
const verMas = $('[data-ver-mas]');
// Sin filtros se muestran unos pocos, para no alargar la página en el celular.
let limite = matchMedia('(min-width: 700px)').matches ? 24 : 8;
const { q, categoria, marca } = filtros.elements;
filtros.hidden = false;

function filtrar(guardar = true) {
  const texto = q.value.trim();
  const activos = Boolean(texto || categoria.value || marca.value);
  let n = 0;
  for (const t of tarjetas) {
    const ver =
      (!categoria.value || t.categoria === categoria.value) &&
      (!marca.value || t.marca === marca.value) &&
      (!texto || coincide(t.indice, texto));
    if (ver) n++;
    t.el.hidden = !ver || (!activos && n > limite);
  }
  verMas.hidden = activos || n <= limite;
  $('[data-lista]').classList.toggle('filtrada', activos);
  conteo.textContent = n === 1 ? '1 producto' : `${n} productos`;
  limpiar.hidden = !activos;
  vacio.hidden = n > 0;
  if (!n && texto) {
    vacioWA.href = vacioWA.dataset.base + encodeURIComponent(`Hola, MI FINQUITA. Estoy buscando ${texto}. ¿Lo tienen disponible?`);
  } else if (!n) {
    vacioWA.href = vacioWA.dataset.base + encodeURIComponent('Hola, MI FINQUITA. Necesito ayuda para escoger un producto.');
  }
  if (guardar) {
    const p = new URLSearchParams();
    if (texto) p.set('q', texto);
    if (categoria.value) p.set('categoria', categoria.value);
    if (marca.value) p.set('marca', marca.value);
    history.replaceState(null, '', (p.size ? `?${p}` : location.pathname) + (activos ? '#catalogo' : ''));
  }
}

function irAlCatalogo() {
  $('#catalogo').scrollIntoView();
}
function poner(valores) {
  q.value = valores.q ?? '';
  categoria.value = valores.categoria ?? '';
  marca.value = valores.marca ?? '';
  // Un valor desconocido en la dirección deja el filtro en "Todas".
  if (categoria.selectedIndex < 0) categoria.value = '';
  if (marca.selectedIndex < 0) marca.value = '';
}

filtros.addEventListener('input', () => filtrar());
filtros.addEventListener('submit', (e) => {
  e.preventDefault();
  q.blur();
});
limpiar.addEventListener('click', () => {
  poner({});
  filtrar();
  q.focus();
});
for (const f of document.querySelectorAll('[data-buscador]')) {
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    poner({ q: f.elements.q.value });
    filtrar();
    f.closest('details')?.removeAttribute('open');
    f.elements.q.blur();
    irAlCatalogo();
  });
}
for (const a of document.querySelectorAll('[data-marca-ir]')) {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    poner({ marca: a.dataset.marcaIr });
    filtrar();
    irAlCatalogo();
  });
}
verMas.addEventListener('click', () => {
  const primero = tarjetas[limite];
  limite = Infinity;
  filtrar();
  primero.el.querySelector('a').focus();
});
const inicial = Object.fromEntries(new URLSearchParams(location.search));
if (inicial.q || inicial.categoria || inicial.marca) {
  poner(inicial);
  filtrar(false);
  irAlCatalogo();
} else {
  filtrar(false);
}

/* ---------- Efectos: solo si la persona no pidió menos movimiento ---------- */
if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  // Aparición suave, una sola vez, y solo de lo que todavía no se ve.
  const ojo = new IntersectionObserver(
    (vistos) => vistos.forEach((v) => {
      if (!v.isIntersecting) return;
      v.target.classList.remove('espera');
      ojo.unobserve(v.target);
    }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  for (const el of document.querySelectorAll('[data-aparece]')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('espera');
    ojo.observe(el);
  }

  // GSAP pesa más que el resto del sitio: solo se descarga en computador.
  if (matchMedia('(min-width: 1080px) and (hover: hover)').matches) {
    const cargar = () => import('./efectos-pc.js').catch(() => {});
    'requestIdleCallback' in window ? requestIdleCallback(cargar, { timeout: 2500 }) : setTimeout(cargar, 1200);
  }
}
